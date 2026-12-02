"""Upload a candidate VERSION ONLY, never a deployment. Source and binding values stay in runner memory."""
import email, email.policy, hashlib, json, os, re, sys, urllib.request, urllib.error, uuid
from pathlib import Path
account=os.environ.get("CLOUDFLARE_ACCOUNT_ID","")
token=os.environ.get("CLOUDFLARE_DEPLOY_TOKEN","")
if not re.fullmatch(r"[a-fA-F0-9]{32}",account) or not token:
    sys.exit("Faltan secretos de Cloudflare.")
base="https://api.cloudflare.com/client/v4/accounts/"+account+"/workers/scripts/gestion-taller-ia"
def call(path,method="GET",body=None,content_type=None):
    headers={"Authorization":"Bearer "+token}
    if content_type: headers["Content-Type"]=content_type
    try:
        req=urllib.request.Request(base+path,data=body,headers=headers,method=method)
        with urllib.request.urlopen(req,timeout=60) as response:
            return response.headers,response.read()
    except urllib.error.HTTPError as e:
        try: codes=[x.get("code") for x in json.loads(e.read()).get("errors",[]) if isinstance(x.get("code"),int)]
        except Exception: codes=[]
        sys.exit("API Cloudflare HTTP "+str(e.code)+"; codigos "+str(codes)+". No se mostrara contenido privado.")
    except (urllib.error.URLError,TimeoutError): sys.exit("Error de conexion.")
def result(path):
    _,raw=call(path)
    obj=json.loads(raw)
    if obj.get("success") is not True: sys.exit("API no confirmo la lectura.")
    return obj["result"]
def version_id(s):
    if not isinstance(s,str) or not re.fullmatch(r"[a-fA-F0-9-]{36}",s): sys.exit("ID de version invalido.")
    return s
def live():
    dep=result("/deployments").get("deployments",[])
    if not dep: sys.exit("No hay despliegue activo verificable.")
    versions=dep[0].get("versions",[])
    if len(versions)!=1 or versions[0].get("percentage")!=100: sys.exit("Despliegue gradual: detener.")
    return version_id(versions[0].get("version_id"))
active=live()
latest=version_id(result("/versions?per_page=1")["items"][0]["id"])
if active!=latest: sys.exit("La ultima version no es la activa. No se heredaran bindings de otra version.")
resources=result("/versions/"+active).get("resources",{})
script=resources.get("script") or {}
runtime=resources.get("script_runtime") or {}
if script.get("handlers")!=["fetch"] or script.get("named_handlers"): sys.exit("Worker con handlers no previstos: revisar manualmente.")
exports=runtime.get("exports") or {}
if any(k!="default" for k in exports): sys.exit("Worker con exports adicionales: revisar manualmente.")
settings=result("/settings")
bindings=settings.get("bindings")
if not isinstance(bindings,list): sys.exit("No se pudieron confirmar bindings.")
names=[]
for b in bindings:
    n=b.get("name")
    if not isinstance(n,str) or not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*",n): sys.exit("Binding no reconocido.")
    if b.get("type") not in {"ai","secret_text","plain_text","json","inherit"}: sys.exit("Binding con recursos adicionales: revisar manualmente.")
    names.append(n)
if len(names)!=len(set(names)) or "AI" not in names: sys.exit("Bindings no confirmados.")
headers,raw=call("/content/v2")
content_type=headers.get("Content-Type","")
modules=[]
if content_type.lower().startswith("multipart/"):
    msg=email.message_from_bytes(("Content-Type: "+content_type+"\r\nMIME-Version: 1.0\r\n\r\n").encode()+raw,policy=email.policy.default)
    if not msg.is_multipart(): sys.exit("Formato multipart no valido.")
    for part in msg.iter_parts():
        if part.get_content_type() in ("application/javascript+module","text/javascript+module","application/javascript","text/javascript"):
            modules.append(part.get_payload(decode=True))
        elif part.get_content_disposition()=="form-data" and part.get_param("name",header="content-disposition")=="metadata":
            continue
        else: sys.exit("Contenido adicional no previsto.")
elif content_type.split(";")[0].strip().lower() in ("application/javascript","text/javascript","application/javascript+module","text/javascript+module"):
    modules=[raw]
else: sys.exit("Formato de codigo no reconocido; no se subira una version.")
if len(modules)!=1: sys.exit("Se necesita revisar el Worker multimodulo.")
legacy=modules[0]
if not legacy or len(legacy)>2_000_000: sys.exit("Codigo original no compatible.")
source=legacy.decode("utf-8")
if not re.search(r"\bexport\s+default\b",source) or re.search(r"(?m)^\s*import\s|(?:\bimport\s*\()",source):
    sys.exit("No se confirmo un modulo autonomo.")
for route in ("/chat","/transcribe","/chat-workers-ai"):
    if route not in source: sys.exit("Falta una ruta operativa conocida; detener.")
date=runtime.get("compatibility_date") or settings.get("compatibility_date")
if not isinstance(date,str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}",date): sys.exit("Fecha de compatibilidad no disponible.")
flags=runtime.get("compatibility_flags") or []
if not isinstance(flags,list) or not all(isinstance(f,str) for f in flags): sys.exit("Flags no confirmados.")
gate=Path("integraciones/ia-segura-r1/gate.mjs").read_bytes()
print("Version operativa verificada: "+active)
print("Huella del modulo operativo: "+hashlib.sha256(legacy).hexdigest())
print("Bindings conservados mediante herencia estricta: "+str(len(names)))
if os.environ.get("UPLOAD_CANDIDATE")!="yes":
    print("Solo comprobacion; no se ha creado una version.")
    sys.exit(0)
if live()!=active or version_id(result("/versions?per_page=1")["items"][0]["id"])!=active:
    sys.exit("La version cambio durante la preparacion; detener.")
metadata={"main_module":"candidate.mjs","compatibility_date":date,"compatibility_flags":flags,
          "bindings":[{"name":n,"type":"inherit"} for n in names],
          "annotations":{"workers/message":"LDH IA segura R1 - candidato sin trafico, requiere identidad Firebase"}}
boundary="LDH"+uuid.uuid4().hex
parts=[]
def add(name,content,ctype,filename=None):
    disp='Content-Disposition: form-data; name="'+name+'"'
    if filename: disp+='; filename="'+filename+'"'
    parts.append(("--"+boundary+"\r\n"+disp+"\r\nContent-Type: "+ctype+"\r\n\r\n").encode()+content+b"\r\n")
add("metadata",json.dumps(metadata).encode(),"application/json")
entry=b"import legacy from './legacy.mjs'; import {createSecureWorker} from './gate.mjs'; export default createSecureWorker(legacy);"
add("candidate.mjs",entry,"application/javascript+module","candidate.mjs")
add("legacy.mjs",legacy,"application/javascript+module","legacy.mjs")
add("gate.mjs",gate,"application/javascript+module","gate.mjs")
payload=b"".join(parts)+("--"+boundary+"--\r\n").encode()
_,response=call("/versions?bindings_inherit=strict","POST",payload,"multipart/form-data; boundary="+boundary)
obj=json.loads(response)
if obj.get("success") is not True: sys.exit("No se confirmo la carga de la version.")
candidate=version_id(obj["result"]["id"])
print("VERSION CANDIDATA CREADA: "+candidate)
if live()!=active: sys.exit("ATENCION: cambio externo en el despliegue; revisar Cloudflare.")
print("PRODUCCION SIN CAMBIOS: "+active)
print("No se han llamado endpoints de despliegue ni modificado Firebase.")
