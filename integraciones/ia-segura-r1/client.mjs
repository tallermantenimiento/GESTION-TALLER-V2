// Adaptador comun de inferencia. CANDIDATO: no sustituye aun los clientes actuales.
const SCOPES=new Set(['gestion','direccion_enlace_ot','direccion_vehiculos','direccion_compras']);
export function createIAClient({endpoint,scope,getIdToken}){
  if(!SCOPES.has(scope)||typeof getIdToken!=='function')throw new Error('Configuracion IA no valida.');
  const url=new URL(endpoint);
  if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||url.pathname!=='/'||
    !url.hostname.endsWith('.taller-mantenimiento.workers.dev'))throw new Error('Endpoint IA no autorizado.');
  async function send(path,body){
    const token=await getIdToken();
    if(typeof token!=='string'||!token)throw new Error('Inicia sesion para utilizar la IA.');
    const response=await fetch(new URL(path,url),{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({...body,scope}),credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(60000)});
    const result=await response.json();
    if(!response.ok)throw new Error(result.error||'No se pudo utilizar la IA.');
    return result;
  }
  return Object.freeze({session:()=>send('/v2/session',{}),chat:(body,provider='groq')=>send(provider==='cloudflare'?'/chat-workers-ai':'/chat',body),transcribe:body=>send('/transcribe',body)});
}
