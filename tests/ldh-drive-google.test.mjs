import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readGoogleDrive} from '../modulos/ldh-drive-google.mjs';

const bytes=Buffer.from('test-private-design');
const hash=createHash('sha256').update(bytes).digest('hex');
const folder='lote-'+'a'.repeat(64),name='modelo-'+hash+'.glb',folderType='application/vnd.google-apps.folder';
const ref={version:1,folder,assets:[{kind:'model',name:'test.glb',file:name,sha256:hash,size:bytes.length}]};
const lot={id:'lot1',name:folder,mimeType:folderType,parents:['root1']};
const file={id:'file1',name,parents:['lot1'],size:String(bytes.length)};
const root={id:'root1',name:'LDH_ESKALA',mimeType:folderType,trashed:false};
const json=x=>new Response(JSON.stringify(x),{headers:{'Content-Type':'application/json'}});
function mock({parent=root,files=[file],body=bytes,fail=0,sharedOnly=false,incomplete=false,duplicate=false}={}){
 const calls=[];
 const fn=async(raw,options)=>{
   const u=new URL(raw);calls.push({u,options});
   assert.equal(u.origin,'https://www.googleapis.com');assert.equal(options.method,'GET');assert.equal(options.credentials,'omit');assert.equal(options.headers.Authorization,'Bearer mock-token');
   const path=u.pathname,alt=u.searchParams.get('alt'),q=u.searchParams.get('q')||'',corpora=u.searchParams.get('corpora');
   if(fail)return new Response('',{status:fail});
   if(path.endsWith('/drives'))return json({drives:[{id:'drive1'}]});
   if(path.endsWith('/files')&&q.includes(folder)){
     if(sharedOnly&&corpora==='user')return json({files:[]});
     if(incomplete&&corpora==='allDrives')return json({files:[],incompleteSearch:true});
     return json({files:[sharedOnly?{...lot,driveId:'drive1'}:lot]});
   }
   if(path.endsWith('/files/root1'))return json(parent);
   if(path.endsWith('/files')&&q.includes(name)){
     if(sharedOnly)assert.equal(corpora,'drive');
     assert.ok(q.includes("'lot1' in parents"));
     return json({files:duplicate?[...files,{...file,id:'file2'}]:files});
   }
   if(path.endsWith('/files/file1')&&alt==='media')return new Response(body);
   if(path.endsWith('/files/file2')&&alt==='media')return new Response(bytes);
   throw Error('unexpected path '+raw);
 };
 return {fn,calls};
}
async function verify(blob,asset){
 const b=Buffer.from(await blob.arrayBuffer());
 if(b.length!==asset.size||createHash('sha256').update(b).digest('hex')!==asset.sha256)throw Error('El archivo no coincide.');
 return blob;
}
const load=(m)=>readGoogleDrive(ref,'mock-token',()=>{},verify,m.fn);
test('reads only exact private file; all calls are GET',async()=>{
 const m=mock();const blob=await load(m);
 assert.deepEqual(Buffer.from(await blob.arrayBuffer()),bytes);
 assert.equal(m.calls.length,4);
 assert.equal(m.calls.at(-1).u.searchParams.get('alt'),'media');
});
test('refuses folder outside LDH_ESKALA',async()=>{
 const m=mock({parent:{...root,name:'Otra carpeta'}});
 await assert.rejects(load(m),/No se encuentra el archivo exacto/);
 assert.equal(m.calls.some(x=>x.u.searchParams.get('alt')==='media'),false);
});
test('does not download different name or size',async()=>{
 const m=mock({files:[{...file,size:'999'},{...file,id:'wrong1',name:'other.glb'}]});
 await assert.rejects(load(m),/No se encuentra el archivo exacto/);
 assert.equal(m.calls.some(x=>x.u.searchParams.get('alt')==='media'),false);
});
test('checks digest after download and rejects wrong bytes',async()=>{
 const m=mock({body:Buffer.alloc(bytes.length)});
 await assert.rejects(load(m),/no coincide/);
});
test('rejects larger streamed response',async()=>{
 const m=mock({body:Buffer.alloc(bytes.length+1)});
 await assert.rejects(load(m),/supera el tamaño/);
});
test('recovers exact file in a shared drive after incomplete search',async()=>{
 const m=mock({sharedOnly:true,incomplete:true});
 await load(m);assert.ok(m.calls.some(x=>x.u.pathname.endsWith('/drives')));
});
test('tries a second duplicate only if first does not verify',async()=>{
 const m=mock({duplicate:true,body:Buffer.alloc(bytes.length)});
 await load(m);
 assert.equal(m.calls.filter(x=>x.u.searchParams.get('alt')==='media').length,2);
});
test('authorization errors are reported without token leakage',async()=>{
 const m=mock({fail:403});
 await assert.rejects(load(m),e=>/administrador/.test(e.message)&&!e.message.includes('mock-token'));
});
