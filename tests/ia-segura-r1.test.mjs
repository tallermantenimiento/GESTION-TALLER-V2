import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyFirebaseToken, authorizeScope, createSecureWorker } from '../integraciones/ia-segura-r1/gate.mjs';
const now=Math.floor(Date.now()/1000),project='gestion-taller-v2';
const kp=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},false,['sign','verify']);
const b64=x=>Buffer.from(x).toString('base64url');
const base={aud:project,iss:'https://securetoken.google.com/'+project,sub:'uid-test',exp:now+3600,iat:now-1,auth_time:now-20,email_verified:true,firebase:{sign_in_provider:'password'}};
const central={...base,ldh_role:'central'};
const direction={...base,ldh_role:'direccion',ldh_scopes:['direccion_enlace_ot']};
async function token(claims,header={alg:'RS256',kid:'test-key'}){
  const data=b64(JSON.stringify(header))+'.'+b64(JSON.stringify(claims));
  return data+'.'+b64(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',kp.privateKey,new TextEncoder().encode(data)));
}
const verify=t=>verifyFirebaseToken(t,{now,resolveKey:async kid=>{assert.equal(kid,'test-key');return kp.publicKey;}});
test('firma real y ambito Central',async()=>{const c=await verify(await token(central));assert.equal(authorizeScope(c,'gestion').mode,'global');assert.equal(authorizeScope(c,'direccion_enlace_ot').canOpenLDH,false);});
test('Direccion solo puede usar ambito asignado',async()=>{const c=await verify(await token(direction));assert.equal(authorizeScope(c,'direccion_enlace_ot').mode,'restringido');for(const s of ['gestion','direccion_vehiculos','direccion_compras'])assert.throws(()=>authorizeScope(c,s),{status:403});});
test('ambito explicito y usuarios sin rol o anonimos rechazados',()=>{assert.throws(()=>authorizeScope(central,undefined),{status:400});assert.throws(()=>authorizeScope(base,'gestion'),{status:403});assert.throws(()=>authorizeScope({...central,firebase:{sign_in_provider:'anonymous'}},'gestion'),{status:403});assert.throws(()=>authorizeScope({...central,email_verified:false},'gestion'),{status:403});});
test('firma manipulada, algoritmo falso, emisor ajeno y expirado',async()=>{let t=await token(direction),p=t.split('.');p[1]=b64(JSON.stringify(central));await assert.rejects(verify(p.join('.')),{status:401});await assert.rejects(verify(await token(central,{alg:'none',kid:'test-key'})),{status:401});await assert.rejects(verify(await token({...central,iss:'https://otro.example'})),{status:401});await assert.rejects(verify(await token({...central,exp:now-1})),{status:401});await assert.rejects(verify(await token({...central,aud:'otro'})),{status:401});});
test('API: sin token, escalada, herramientas arbitrarias y origen falso no llegan al motor',async()=>{
  let calls=0;
  const worker=createSecureWorker({async fetch(r){calls++;assert.equal(r.headers.get('authorization'),null);return Response.json({scope:(await r.json()).scope});}},{verifyToken:verify});
  const dt=await token(direction),ct=await token(central);
  const post=async(path,body,tok,origin='https://tallermantenimiento.github.io')=>{
    const headers={'Content-Type':'application/json',Origin:origin};if(tok)headers.Authorization='Bearer '+tok;
    return worker.fetch(new Request('https://worker.example'+path,{method:'POST',headers,body:JSON.stringify(body)}),{},{});
  };
  const msg=[{role:'user',content:'consulta'}];
  assert.equal((await post('/chat',{scope:'gestion',messages:msg})).status,401);
  assert.equal((await post('/chat',{scope:'gestion',messages:msg},dt)).status,403);
  assert.equal((await post('/chat',{scope:'direccion_compras',messages:msg},dt)).status,403);
  assert.equal((await post('/transcribe',{scope:'gestion',audioBase64:'AA=='},dt)).status,403);
  assert.equal((await post('/chat',{scope:'direccion_enlace_ot',messages:msg,tools:[]},dt)).status,400);
  assert.equal((await post('/chat',{scope:'gestion',messages:msg},ct,'https://otro.example')).status,403);
  assert.equal((await post('/chat',{messages:msg},ct)).status,400);
  assert.equal((await post('/admin',{scope:'gestion'},ct)).status,404);
  assert.equal(calls,0);
  const session=await post('/v2/session',{scope:'direccion_enlace_ot'},dt);assert.equal(session.status,200);assert.equal((await session.json()).canOpenLDH,false);
  const ok=await post('/chat',{scope:'direccion_enlace_ot',messages:msg},dt);assert.equal(ok.status,200);assert.equal((await ok.json()).scope,'direccion_enlace_ot');
  assert.equal((await post('/chat',{scope:'gestion',messages:msg},ct)).status,200);assert.equal(calls,2);
});
