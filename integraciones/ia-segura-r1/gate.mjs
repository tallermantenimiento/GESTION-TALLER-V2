// LDH IA segura R1 - CANDIDATO. No autoriza lecturas/escrituras directas de Firestore.
// La identidad procede exclusivamente de un ID token firmado de Firebase.
const PROJECT = 'gestion-taller-v2';
const GOOGLE_KEYS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const ORIGIN = 'https://tallermantenimiento.github.io';
const SCOPES = Object.freeze(['gestion','direccion_enlace_ot','direccion_vehiculos','direccion_compras']);
const LOCAL_SCOPES = SCOPES.slice(1);
const ROUTES = new Set(['/v2/session','/chat','/chat-workers-ai','/transcribe']);
const CHAT_FIELDS = new Set(['scope','messages','temperature','reasoning_effort','max_completion_tokens','max_tokens','response_format']);
const VOICE_FIELDS = new Set(['scope','audioBase64','mimeType','prompt','temperature','language']);
class Denied extends Error {
  constructor(status, message){super(message);this.status=status;}
}
let keysCache=null;
function decode(part) {
  if(typeof part!=='string'||!part||!/^[A-Za-z0-9_-]+$/.test(part))throw new Denied(401,'Token no valido.');
  const binary=atob(part.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-part.length%4)%4));
  return Uint8Array.from(binary,c=>c.charCodeAt(0));
}
function jsonPart(part){return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(decode(part)));}
async function publicKey(kid){
  const now=Date.now();
  if(!keysCache||keysCache.until<=now){
    const res=await fetch(GOOGLE_KEYS,{redirect:'error',headers:{Accept:'application/json'},signal:AbortSignal.timeout(8000)});
    if(!res.ok)throw new Denied(503,'No se pudo verificar la identidad.');
    const data=await res.json();
    if(!Array.isArray(data.keys))throw new Denied(503,'No se pudo verificar la identidad.');
    const ttl=Number((res.headers.get('cache-control')||'').match(/(?:^|,|\s)max-age=(\d+)/i)?.[1]||0);
    keysCache={keys:data.keys,until:now+Math.max(0,Math.min(ttl,3600))*1000};
  }
  const key=keysCache.keys.find(k=>k.kid===kid&&k.kty==='RSA'&&(!k.alg||k.alg==='RS256')&&(!k.use||k.use==='sig'));
  if(!key)throw new Denied(401,'Token no valido; vuelve a iniciar sesion.');
  return crypto.subtle.importKey('jwk',key,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
}
export async function verifyFirebaseToken(token,{resolveKey=publicKey,now=Math.floor(Date.now()/1000)}={}){
  try{
    if(typeof token!=='string'||token.length>12000)throw new Denied(401,'Token no valido.');
    const parts=token.split('.');
    if(parts.length!==3)throw new Denied(401,'Token no valido.');
    const [headerPart,payloadPart,signature]=parts;
    const header=jsonPart(headerPart),claims=jsonPart(payloadPart);
    if(header.alg!=='RS256'||typeof header.kid!=='string'||!header.kid||header.kid.length>128||header.crit)
      throw new Denied(401,'Token no valido.');
    if(claims.aud!==PROJECT||claims.iss!=='https://securetoken.google.com/'+PROJECT||
       typeof claims.sub!=='string'||!claims.sub||claims.sub.length>128||
       !Number.isInteger(claims.exp)||claims.exp<=now||!Number.isInteger(claims.iat)||claims.iat>now||
       !Number.isInteger(claims.auth_time)||claims.auth_time>now||claims.auth_time>claims.iat||
       claims.exp<=claims.iat||claims.exp-claims.iat>3700)
      throw new Denied(401,'Token caducado o no valido.');
    const key=await resolveKey(header.kid);
    const valid=await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(signature),new TextEncoder().encode(headerPart+'.'+payloadPart));
    if(!valid)throw new Denied(401,'Firma no valida.');
    return claims;
  }catch(e){if(e instanceof Denied)throw e;throw new Denied(401,'No se pudo verificar la identidad.');}
}
export function authorizeScope(claims,scope){
  if(!SCOPES.includes(scope))throw new Denied(400,'Ambito obligatorio y valido.');
  const provider=claims?.firebase?.sign_in_provider;
  if(typeof provider!=='string'||!provider||provider==='anonymous')
    throw new Denied(403,'Se requiere una identidad autorizada.');
  if(claims.ldh_role==='central'&&claims.email_verified===true)
    return {scope,mode:scope==='gestion'?'global':'restringido',canOpenLDH:scope==='gestion'};
  if(claims.ldh_role==='direccion'&&LOCAL_SCOPES.includes(scope)&&Array.isArray(claims.ldh_scopes)&&claims.ldh_scopes.includes(scope))
    return {scope,mode:'restringido',canOpenLDH:false};
  throw new Denied(403,'No tienes permiso para este ambito.');
}
function headers(origin){
  const h=new Headers({'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Vary':'Origin'});
  if(origin===ORIGIN)h.set('Access-Control-Allow-Origin',origin);
  h.set('Access-Control-Allow-Methods','POST, GET, OPTIONS');
  h.set('Access-Control-Allow-Headers','Content-Type, Authorization');
  return h;
}
function json(body,status,origin){return new Response(JSON.stringify(body),{status,headers:headers(origin)});}
async function readJSON(request,max){
  if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type')||''))throw new Denied(415,'Se requiere JSON.');
  if(Number(request.headers.get('content-length')||0)>max)throw new Denied(413,'Solicitud demasiado grande.');
  const reader=request.body?.getReader();
  if(!reader)throw new Denied(400,'Solicitud vacia.');
  const chunks=[];let total=0;
  try{
    for(;;){const {value,done}=await reader.read();if(done)break;total+=value.byteLength;if(total>max){await reader.cancel();throw new Denied(413,'Solicitud demasiado grande.');}chunks.push(value);}
  }finally{reader.releaseLock();}
  const bytes=new Uint8Array(total);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.byteLength;}
  let body;try{body=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));}catch{throw new Denied(400,'JSON no valido.');}
  if(!body||typeof body!=='object'||Array.isArray(body))throw new Denied(400,'JSON no valido.');
  return body;
}
function safeBody(body,path,scope){
  const fields=path==='/transcribe'?VOICE_FIELDS:CHAT_FIELDS;
  if(Object.keys(body).some(k=>!fields.has(k)))throw new Denied(400,'Campo de solicitud no permitido.');
  if(path==='/transcribe'){
    if(typeof body.audioBase64!=='string'||!body.audioBase64)throw new Denied(400,'Falta audio.');
  }else{
    if(!Array.isArray(body.messages)||!body.messages.length||body.messages.length>40||
       body.messages.some(m=>!m||!['system','assistant','user'].includes(m.role)||typeof m.content!=='string'||Object.keys(m).some(k=>!['role','content'].includes(k)))||
       !body.messages.some(m=>m.role==='user'))throw new Denied(400,'Mensajes no validos.');
  }
  // No se aceptan credenciales, herramientas, roles ni acciones declaradas por el cliente.
  return {...body,scope};
}
export function createSecureWorker(legacy,{verifyToken=verifyFirebaseToken}={}){
  if(typeof legacy?.fetch!=='function')throw new Error('Worker anterior no compatible.');
  return {async fetch(request,env,ctx){
    const origin=request.headers.get('origin')||'',path=new URL(request.url).pathname;
    try{
      if(request.method==='GET'&&(path==='/'||path==='/health'))return json({ok:true,service:'gestion-taller-ia',security:'LDH-IA-SEGURA-R1-CANDIDATO',production:false},200,origin);
      if(!ROUTES.has(path))throw new Denied(404,'Ruta no disponible.');
      if(origin!==ORIGIN)throw new Denied(403,'Origen no autorizado.');
      if(request.method==='OPTIONS')return new Response(null,{status:204,headers:headers(origin)});
      if(request.method!=='POST')throw new Denied(405,'Metodo no permitido.');
      const match=(request.headers.get('authorization')||'').match(/^Bearer ([A-Za-z0-9_.-]+)$/);
      if(!match)throw new Denied(401,'Inicia sesion para utilizar la IA.');
      const claims=await verifyToken(match[1]);
      const body=await readJSON(request,path==='/transcribe'?16*1024*1024:2*1024*1024);
      const access=authorizeScope(claims,body.scope);
      if(path==='/v2/session'){
        if(Object.keys(body).some(k=>k!=='scope'))throw new Denied(400,'Solicitud de sesion no valida.');
        return json(access,200,origin);
      }
      const payload=safeBody(body,path,access.scope);
      const forwarded=new Request(request.url,{method:'POST',headers:{'Content-Type':'application/json','Origin':ORIGIN},body:JSON.stringify(payload)});
      const result=await legacy.fetch(forwarded,env,ctx);
      const out=new Headers(result.headers);
      out.set('Cache-Control','no-store');out.set('Access-Control-Allow-Origin',origin);out.set('Vary','Origin');
      out.delete('Access-Control-Allow-Credentials');
      return new Response(result.body,{status:result.status,headers:out});
    }catch(e){return json({error:e instanceof Denied?e.message:'No se pudo procesar la solicitud.'},e instanceof Denied?e.status:502,origin);}
  }};
}
