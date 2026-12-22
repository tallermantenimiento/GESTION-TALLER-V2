/* LDH: exact, read-only lookup in Google Drive. No uploads, public links, or persisted OAuth tokens. */
const base='https://www.googleapis.com/drive/v3/';
const folderType='application/vnd.google-apps.folder';
const safeId=value=>typeof value==='string'&&/^[A-Za-z0-9_-]{1,250}$/.test(value);
const quoted=value=>"'"+String(value).replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"'";
const folderQuery=name=>'trashed = false and mimeType = '+quoted(folderType)+' and name = '+quoted(name);
const unique=items=>Array.from(new Map(items.filter(x=>safeId(x?.id)).map(x=>[x.id,x])).values());

export function requestDriveToken(){
  const nonce=crypto.randomUUID();
  const url=new URL('./ldh-drive-auth.html',import.meta.url);
  url.hash=nonce;
  const popup=window.open(url.href,'_blank','popup,width=520,height=640');
  if(!popup)return Promise.reject(Error('El navegador bloqueó la ventana de Google. Permite ventanas emergentes para LDH.'));
  return new Promise((resolve,reject)=>{
    let settled=false;
    const finish=(error,token)=>{
      if(settled)return;settled=true;clearInterval(poll);clearTimeout(timeout);
      window.removeEventListener('message',onMessage);
      try{popup.close();}catch{}
      error?reject(error):resolve(token);
    };
    function onMessage(e){
      if(e.origin!==location.origin||e.source!==popup||e.data?.type!=='ldh-drive-auth-v1'||e.data?.nonce!==nonce)return;
      if(typeof e.data.token==='string'&&e.data.token.length>0&&e.data.token.length<8192)finish(null,e.data.token);
      else finish(Error('No se autorizó el acceso a Google Drive.'));
    }
    const poll=setInterval(()=>{
      // Allow a queued postMessage to be delivered before treating a closed popup as cancellation.
      if(popup.closed)setTimeout(()=>{if(!settled)finish(Error('Autorización cancelada. Puedes volver a intentarlo.'));},300);
    },500);
    const timeout=setTimeout(()=>finish(Error('Se agotó el tiempo de autorización de Google.')),5*60*1000);
    window.addEventListener('message',onMessage);
  });
}

function googleClient(token,fetcher){
  if(typeof token!=='string'||!token)throw Error('Conecta tu cuenta de Google Drive.');
  async function get(path,params={},resourceKey){
    const url=new URL(path,base);
    if(url.origin!=='https://www.googleapis.com'||!url.pathname.startsWith('/drive/v3/'))throw Error('Ruta Drive no válida.');
    for(const [k,v] of Object.entries(params))if(v!==undefined&&v!==null)url.searchParams.set(k,String(v));
    const headers={Authorization:'Bearer '+token};
    if(resourceKey)headers['X-Goog-Drive-Resource-Keys']=resourceKey;
    const response=await fetcher(url.href,{method:'GET',headers,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
    if(!response.ok){
      if(response.status===401)throw Error('La autorización de Google ha caducado. Vuelve a conectar Drive.');
      if(response.status===403)throw Error('Google no permite leer este archivo o la API de Drive no está habilitada. Consulta al administrador de la empresa.');
      if(response.status===404){const e=Error('El archivo no está disponible en Drive.');e.code=404;throw e;}
      throw Error('Google Drive no responde correctamente (HTTP '+response.status+').');
    }
    return response;
  }
  async function list(path,params,key){
    let pageToken,items=[],incomplete=false;
    const seen=new Set();
    do{
      const data=await (await get(path,{...params,pageToken})).json();
      if(!Array.isArray(data[key]))throw Error('Respuesta inesperada de Google Drive.');
      items.push(...data[key]);incomplete=incomplete||!!data.incompleteSearch;
      pageToken=data.nextPageToken;
      if(pageToken&&(seen.has(pageToken)||seen.size>=50))throw Error('Búsqueda de Drive demasiado extensa. Usa la carpeta sincronizada como alternativa.');
      if(pageToken)seen.add(pageToken);
    }while(pageToken);
    return {items,incomplete};
  }
  return {get,list};
}

export async function readGoogleDrive(ref,token,status,verify,fetcher=globalThis.fetch){
  const asset=ref.assets[0];
  const api=googleClient(token,fetcher);
  const fields='nextPageToken,incompleteSearch,files(id,name,mimeType,parents,size,resourceKey,driveId)';
  const shared={supportsAllDrives:true,includeItemsFromAllDrives:true,spaces:'drive',pageSize:100,fields};
  const q=folderQuery(ref.folder);
  status('Buscando el lote vinculado en Google Drive…');
  // Search exact lot name, not the contents of the user's Drive. Recover incomplete shared-drive results.
  const forward=await api.list('files',{...shared,corpora:'user',q},'files');
  let lots=unique(forward.items);
  if(!lots.length||forward.incomplete){
    const all=await api.list('files',{...shared,corpora:'allDrives',q},'files');
    lots=unique([...lots,...all.items]);
    if(all.incomplete){
      const drives=await api.list('drives',{pageSize:100,fields:'nextPageToken,drives(id)'},'drives');
      if(drives.items.length>100)throw Error('Hay demasiadas unidades compartidas. Usa la carpeta sincronizada como alternativa.');
      for(const drive of unique(drives.items)){
        const result=await api.list('files',{...shared,corpora:'drive',driveId:drive.id,q},'files');
        lots=unique([...lots,...result.items]);
      }
    }
  }
  if(!lots.length)throw Error('No se encuentra el lote vinculado. Comprueba que se ha sincronizado y que has elegido la cuenta de empresa.');
  if(lots.length>20)throw Error('Hay demasiadas copias del mismo lote en Drive.');
  const candidates=[];
  for(const lot of lots){
    if(lot.name!==ref.folder||lot.mimeType!==folderType)continue;
    let validParent=false;
    for(const parent of (lot.parents||[]).filter(safeId)){
      try{
        const p=await (await api.get('files/'+encodeURIComponent(parent),{supportsAllDrives:true,fields:'id,name,mimeType,trashed'})).json();
        if(p.name==='LDH_ESKALA'&&p.mimeType===folderType&&!p.trashed){validParent=true;break;}
      }catch(e){if(e.code!==404)throw e;}
    }
    if(!validParent)continue;
    const matches=await api.list('files',{...shared,corpora:safeId(lot.driveId)?'drive':'user',driveId:safeId(lot.driveId)?lot.driveId:undefined,q:"trashed = false and "+quoted(lot.id)+" in parents and name = "+quoted(asset.file)},'files');
    for(const file of matches.items){
      if(file.name===asset.file&&Array.isArray(file.parents)&&file.parents.includes(lot.id)&&String(file.size)===String(asset.size)&&safeId(file.id))candidates.push(file);
    }
  }
  const exact=unique(candidates);
  if(!exact.length)throw Error('No se encuentra el archivo exacto dentro de LDH_ESKALA. Comprueba la sincronización y permisos de la carpeta.');
  if(exact.length>5)throw Error('Hay demasiadas copias del archivo vinculado.');
  let lastError;
  for(const file of exact){
    try{
      status('Descargando y verificando el archivo privado de Drive…');
      const resourceKey=safeId(file.resourceKey)?file.id+'/'+file.resourceKey:undefined;
      const response=await api.get('files/'+encodeURIComponent(file.id),{alt:'media',supportsAllDrives:true},resourceKey);
      const sizeHeader=response.headers.get('Content-Length');
      if(sizeHeader!==null&&Number(sizeHeader)>asset.size)throw Error('El archivo supera el tamaño vinculado.');
      // Enforce the linked size even if the server response is streamed or lacks Content-Length.
      let blob;
      if(response.body?.getReader){
        const reader=response.body.getReader(),chunks=[];
        let size=0;
        try{
          for(;;){
            const {done,value}=await reader.read();if(done)break;
            size+=value.byteLength;
            if(size>asset.size){await reader.cancel();throw Error('El archivo supera el tamaño vinculado.');}
            chunks.push(value);
          }
        }finally{reader.releaseLock();}
        blob=new Blob(chunks);
      }else blob=await response.blob();
      return await verify(blob,asset);
    }catch(error){lastError=error;}
  }
  throw lastError||Error('No se pudo verificar el archivo privado de Drive.');
}
