// Memory-only plan manager. Identity, revision and logical order are distinct
// from SHA-256; trash retains objects for restoration until the draft closes.
const ASSET_MIB=1024**2, ASSET_MAX=100_000_000;
const PDF_MIME='application/pdf';
const assetHash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
function planName(value){
  const n=String(value??'').trim();
  if(!n||n.length>160||/[\x00-\x1f]/.test(n))throw Error('Nombre de plano no válido.');
  return n;
}
export class AssetDraft {
  constructor(bundle){
    this.files=new Map(bundle.files);
    this.recipe=bundle.manifest.recipe;
    this.model=bundle.manifest.model?structuredClone(bundle.manifest.model):null;
    this.active=bundle.manifest.plans.map(p=>structuredClone(p));
    this.trash=[];
    this.urls=new Map();
    this.closed=false;
  }
  ensureOpen(){if(this.closed)throw Error('El borrador ya está cerrado.');}
  find(id,list=this.active){this.ensureOpen();const p=list.find(p=>p.id===id);if(!p)throw Error('Plano no encontrado.');return p;}
  reorder(){this.active.forEach((p,i)=>p.order=i);}
  rename(id,name){this.find(id).name=planName(name);}
  move(id,delta){
    const p=this.find(id),i=this.active.indexOf(p),j=i+delta;
    if(![-1,1].includes(delta)||j<0||j>=this.active.length)return false;
    [this.active[i],this.active[j]]=[this.active[j],this.active[i]];this.reorder();return true;
  }
  remove(id){const p=this.find(id);this.active.splice(this.active.indexOf(p),1);this.trash.push(p);this.reorder();}
  restore(id){const p=this.find(id,this.trash);this.trash.splice(this.trash.indexOf(p),1);this.active.splice(Math.min(p.order,this.active.length),0,p);this.reorder();}
  async addPdf(file){
    this.ensureOpen();
    if(!file||!Number.isSafeInteger(file.size)||file.size<6||file.size>12*ASSET_MIB)throw Error('El PDF debe ocupar entre 6 bytes y 12 MiB.');
    const name=planName(String(file.name||'').replace(/\.pdf$/i,''));
    const bytes=new Uint8Array(await file.arrayBuffer());
    if(bytes.length!==file.size||String.fromCharCode(...bytes.slice(0,5))!=='%PDF-')throw Error('El archivo no es un PDF válido.');
    const sha256=await assetHash(bytes);
    this.ensureOpen();
    const retained=[...this.active,...this.trash];
    if(retained.length>=12)throw Error('Máximo de 12 planos, incluida la papelera.');
    if(retained.reduce((n,p)=>n+p.asset.size,0)+bytes.length>40*ASSET_MIB)throw Error('Los planos superan 40 MiB.');
    const prior=this.files.get(sha256);
    if(prior&&prior.length!==bytes.length)throw Error('Conflicto de contenido.');
    if(!prior&&[...this.files.values()].reduce((n,b)=>n+b.length,0)+bytes.length>ASSET_MAX)throw Error('El paquete supera 100 MB.');
    if(!prior)this.files.set(sha256,bytes);
    const id=crypto.randomUUID().replace(/-/g,'');
    const p={id,name,revision:1,order:this.active.length,asset:{sha256,size:bytes.length,mime:PDF_MIME}};
    this.active.push(p);return p;
  }
  pdfUrl(id){
    const p=this.find(id),hash=p.asset.sha256;
    if(!this.urls.has(hash))this.urls.set(hash,URL.createObjectURL(new Blob([this.files.get(hash)],{type:PDF_MIME})));
    return this.urls.get(hash);
  }
  dispose(){
    if(this.closed)return;
    for(const url of this.urls.values())URL.revokeObjectURL(url);
    this.urls.clear();this.files.clear();this.active=[];this.trash=[];this.model=null;this.closed=true;
  }
}
