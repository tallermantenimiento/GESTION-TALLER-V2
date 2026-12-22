/* Local file verification and optional, explicitly authorized private Google Drive read. */
import {requestDriveToken,readGoogleDrive} from './ldh-drive-google.mjs';
const dbName='LDHDriveLocalPCV1';
function db(){return new Promise((ok,fail)=>{const req=indexedDB.open(dbName,1);req.onupgradeneeded=()=>req.result.createObjectStore('handles');req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error);});}
async function stored(){const d=await db();try{return await new Promise((ok,fail)=>{const q=d.transaction('handles').objectStore('handles').get('root');q.onsuccess=()=>ok(q.result);q.onerror=()=>fail(q.error);});}finally{d.close();}}
async function remember(handle){const d=await db();try{await new Promise((ok,fail)=>{const t=d.transaction('handles','readwrite');t.objectStore('handles').put(handle,'root');t.oncomplete=ok;t.onerror=()=>fail(t.error);t.onabort=()=>fail(t.error);});}finally{d.close();}}
export function parseReference(kind){
 const r=window.LDHDriveLocalV1.normalize(JSON.parse(decodeURIComponent(location.hash.slice(1))));
 if(r.assets.length!==1||r.assets[0].kind!==kind)throw Error('Referencia incorrecta.');
 return r;
}
async function verify(file,a){
 if(file.size!==a.size)throw Error('El tamaño del archivo no coincide.');
 const bytes=await file.arrayBuffer();const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
 if(digest!==a.sha256)throw Error('El archivo no coincide con el diseño vinculado.');
 if(a.kind==='model'){
   const v=new DataView(bytes);if(bytes.byteLength<20||v.getUint32(0,true)!==0x46546c67||v.getUint32(4,true)!==2||v.getUint32(8,true)!==bytes.byteLength||v.getUint32(16,true)!==0x4e4f534a)throw Error('GLB no válido.');
   const doc=JSON.parse(new TextDecoder().decode(bytes.slice(20,20+v.getUint32(12,true))));
   for(const item of [...(doc.buffers||[]),...(doc.images||[])])if(item.uri&&!/^data:/.test(item.uri))throw Error('El GLB requiere archivos externos.');
 }else if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')throw Error('PDF no válido.');
 return new Blob([bytes],{type:a.kind==='model'?'model/gltf-binary':'application/pdf'});
}
async function read(handle,ref){
 if(handle?.kind!=='directory'||handle.name!=='LDH_ESKALA')throw Error('Selecciona únicamente la carpeta LDH_ESKALA.');
 const sub=await handle.getDirectoryHandle(ref.folder);const f=await sub.getFileHandle(ref.assets[0].file);return verify(await f.getFile(),ref.assets[0]);
}
export async function getPrivateFile(ref,button,status){
 const asset=ref.assets[0];
 status('Buscando el archivo privado en este equipo…');
 let handle;
 try{handle=await stored();if(handle&&await handle.queryPermission({mode:'read'})==='granted')return await read(handle,ref);}catch{}
 return new Promise(resolve=>{
   button.hidden=!window.showDirectoryPicker;button.textContent='Conectar carpeta LDH_ESKALA';
   const cloud=document.createElement('button');cloud.type='button';cloud.textContent='Abrir desde Google Drive';cloud.style.cssText='display:block;margin:8px auto';
   button.before(cloud);
   const manual=document.createElement('button');manual.type='button';manual.textContent='Seleccionar archivo manualmente';manual.style.marginLeft='8px';button.after(manual);
   status('El archivo no está disponible localmente. Conecta tu Drive de empresa o elige la carpeta sincronizada.');
   let busy=false,finished=false;
   const setBusy=value=>{busy=value;cloud.disabled=button.disabled=manual.disabled=value;};
   function finish(blob){
     if(finished)return;finished=true;button.hidden=true;cloud.remove();manual.remove();resolve(blob);
   }
   function pickFile(){
     if(busy||finished)return;
     const input=document.createElement('input');input.type='file';input.accept=asset.kind==='model'?'.glb':'.pdf';
     input.addEventListener('change',async()=>{
       if(!input.files[0]||busy||finished)return;
       setBusy(true);
       try{finish(await verify(input.files[0],asset));}catch(e){status(String(e.message||e));}finally{if(!finished)setBusy(false);}
     });
     input.click();
   }
   manual.onclick=pickFile;
   cloud.onclick=async()=>{
     if(busy||finished)return;
     setBusy(true);
     try{
       status('Autoriza tu cuenta de empresa en la ventana de Google…');
       const token=await requestDriveToken();
       const blob=await readGoogleDrive(ref,token,status,verify);
       finish(blob);
     }catch(e){status(String(e.message||e)+' También puedes conectar la carpeta sincronizada.');}
     finally{if(!finished)setBusy(false);}
   };
   button.onclick=async()=>{
     if(busy||finished)return;
     if(!window.showDirectoryPicker){pickFile();return;}
     setBusy(true);
     try{
       const selected=await window.showDirectoryPicker({mode:'read',id:'ldh-eskala-private'});
       const blob=await read(selected,ref);
       try{await remember(selected)}catch{}
       finish(blob);
     }catch(e){status(e.name==='AbortError'?'Selección cancelada. Puedes elegir Google Drive o volver a conectar la carpeta.':String(e.message||e));}
     finally{if(!finished)setBusy(false);}
   };
 });
}
