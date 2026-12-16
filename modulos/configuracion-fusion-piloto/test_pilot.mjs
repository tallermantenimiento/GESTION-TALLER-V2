import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {AssetDraft,makeLoader,makeApp,receiveIntoEditor} from './generated/pilot.mjs';

function fakeEditor(){
  const nodes=Object.fromEntries(['cfgListSel','cfgName','cfgVars','cfgFusionDraftStatus','cfgTableEditor','cfgTextEditor'].map(k=>[k,{value:'',dataset:{},style:{},textContent:'',focus(){},dispatchEvent(){}}]));
  const rows=[];
  const doc={getElementById:id=>nodes[id]||null,querySelector:()=>null};
  const App={state:{concepts:[],variableConceptsV1:[]},addConfigRow:(...args)=>rows.push(args),tableToText(){}};
  const win={confirm:()=>true};
  return {nodes,rows,win,loader:makeLoader(win,doc,App)};
}
function simple(){
  return {format:'ldh_concepts_v2',concepts:[{name:'Prueba',vars:['cantidad'],lines:['Perfil=200*cantidad'],units:['Tornillo=4*cantidad'],stockLinks:{lines:{Perfil:'stock-1'},units:{Tornillo:'stock-2'}},commercialBarMmV1:6000,cutsV1:{Perfil:[{mm:100,qty:2}]},cutGeometryV1:{Perfil:[{ref:'P001',mm:100,qty:2,section:'rect',widthMm:40,heightMm:40,endA:{offsetMm:-50,slopeY:0,slopeZ:0,angleDeg:90},endB:{offsetMm:50,slopeY:0,slopeZ:0,angleDeg:90}}]}}],variableConceptsV1:[]};
}
test('real Configuracion loader applies materials, links and verified geometry',()=>{
  const e=fakeEditor();assert.equal(e.loader(simple()),true);
  assert.equal(e.nodes.cfgName.value,'Prueba');
  assert.deepEqual(e.rows,[['cfgTblLines','Perfil','200','cantidad','stock-1'],['cfgTblUnits','Tornillo','4','cantidad','stock-2']]);
  assert.equal(JSON.parse(e.nodes.cfgListSel.dataset.fusionCutGeometry).Perfil[0].qty,2);
  assert.match(e.nodes.cfgFusionDraftStatus.textContent,/2 de 2 tramos/);
});
test('existing draft rejected if user declines; no rows changed',()=>{
  const e=fakeEditor();e.nodes.cfgName.value='Anterior';e.win.confirm=()=>false;
  assert.equal(e.loader(simple()),false);assert.equal(e.nodes.cfgName.value,'Anterior');assert.equal(e.rows.length,0);
});
test('compound path uses actual validator, preserves two models; malformed rejected',()=>{
  const e=fakeEditor();let captured;
  e.win.LDH_VariableConceptConfigV2={loadFusionDraft:d=>{captured=d;return true;}};
  const compound={format:'ldh_concepts_v2',fusionCompoundV1:true,fusionCatalogV1:true,concepts:[],variableConceptsV1:[{name:'Conjunto',type:'compound',parts:['a','b'].map((key,i)=>({id:'vp_'+key.repeat(32),name:'Modelo '+i,recipe:{...simple().concepts[0],fusionCatalogV1:true,fusionOriginIdV1:key.repeat(32)}}))}]};
  assert.equal(e.loader(compound),true);assert.equal(captured.parts.length,2);
  compound.variableConceptsV1[0].parts[0].recipe.cutsV1.Perfil[0].qty=1;
  assert.throws(()=>e.loader(compound),/Despiece/);
});
const pdf=new TextEncoder().encode('%PDF-1.4\n%%EOF\n');
const file=(name='Plano.pdf',bytes=pdf)=>({name,size:bytes.length,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)});
function empty(){return new AssetDraft({files:new Map(),manifest:{recipe:{},model:null,plans:[]}});}
test('manual PDF: separate identity, dedup by hash, rename, order, trash restore and cleanup',async()=>{
  const d=empty(),a=await d.addPdf(file('A.pdf')),b=await d.addPdf(file('B.pdf'));
  assert.notEqual(a.id,b.id);assert.equal(a.asset.sha256,b.asset.sha256);assert.equal(d.files.size,1);
  assert.equal(d.pdfUrl(a.id),d.pdfUrl(b.id));
  d.rename(a.id,'Otro');assert.equal(d.active[0].name,'Otro');
  assert.equal(d.move(b.id,-1),true);assert.deepEqual(d.active.map(p=>p.name),['B','Otro']);
  d.remove(b.id);assert.equal(d.trash.length,1);d.restore(b.id);assert.deepEqual(d.active.map(p=>p.name),['B','Otro']);
  assert.equal(d.active[0].revision,1);d.dispose();assert.equal(d.files.size,0);assert.equal(d.urls.size,0);assert.throws(()=>d.rename(a.id,'X'));
});
test('reject invalid manual files and plan quota including trash',async()=>{
  const d=empty();
  await assert.rejects(d.addPdf(file('bad.pdf',new TextEncoder().encode('not a PDF'))),/PDF válido/);
  await assert.rejects(d.addPdf({name:'big.pdf',size:13*1024**2,arrayBuffer:()=>{throw Error('must not read')}}),/12 MiB/);
  for(let i=0;i<12;i++)await d.addPdf(file());
  d.remove(d.active[0].id);
  await assert.rejects(d.addPdf(file()),/Máximo/);assert.equal(d.files.size,1);d.dispose();
});
async function serve(t,opts=[]){
  const child=spawn('python3',['pilot-fixture.py',...opts],{cwd:process.env.LDH_TRANSFER_DIR||new URL('../transferencia/',import.meta.url),stdio:['pipe','pipe','inherit']});
  const line=createInterface({input:child.stdout});const [first]=await once(line,'line');const data=JSON.parse(first);
  let result;
  const finish=async()=>{if(result)return result;const answer=once(line,'line');child.stdin.end('\n');result=JSON.parse((await answer)[0]);if(child.exitCode===null)await once(child,'exit');line.close();return result;};
  t.after(finish);
  return {...data,finish,fetchImpl:(u,o)=>fetch(u,{...o,headers:{Origin:data.origin}})};
}
for(const noModel of [false,true])test('HTTP → real editor loader → plans → ACK '+(noModel?'without GLB':'with GLB'),async t=>{
  const props=await serve(t,noModel?['--no-model']:[]),e=fakeEditor();let rendered=false;
  const d=await receiveIntoEditor(props,{load:e.loader,render:d=>{assert.equal(d.active.length,2);assert.equal(d.files.size,noModel?2:3);rendered=true;}});
  assert.equal(e.nodes.cfgName.value,'Prueba ficticia');assert.equal(rendered,true);assert.equal(d.model===null,noModel);
  assert.deepEqual(await props.finish(),{received:true});d.dispose();
});
test('failed editor application no ACK',async t=>{
  const props=await serve(t);await assert.rejects(receiveIntoEditor(props,{load:()=>false,render:()=>assert.fail()}),/cancelada/);assert.deepEqual(await props.finish(),{received:false});
});
test('invalid HTTP recipe rejected before editor and no ACK',async t=>{
  const props=await serve(t,['--invalid']);
  await assert.rejects(receiveIntoEditor(props,{load:()=>assert.fail(),render:()=>assert.fail()}),/despiece/);
  assert.deepEqual(await props.finish(),{received:false});
});
test('real row and tableToText methods preserve values and stock ID',()=>{
  const inputs=[{value:''},{value:''},{value:''}];
  const pill={textContent:''},tr={dataset:{},querySelectorAll:()=>inputs,querySelector:()=>pill};
  const txt={cfgTxtLines:{value:''},cfgTxtUnits:{value:''}},rows=[];
  const doc={querySelector:()=>({appendChild:r=>rows.push(r)}),createElement:()=>tr,querySelectorAll:s=>s.includes('cfgTblLines')?rows:[],getElementById:id=>txt[id]};
  const app=makeApp(doc);app.addConfigRow('cfgTblLines','Perfil',200,'cantidad','stock-1');app.tableToText();
  assert.equal(tr.dataset.stockMatId,'stock-1');assert.equal(txt.cfgTxtLines.value,'Perfil=200*cantidad');
  assert.match(pill.textContent,/Stock no consultado/);
});
test('generated markup has actual field IDs and no remote code/legacy save actions',async()=>{
  const html=await readFile(new URL('./generated/pilot.html',import.meta.url),'utf8');
  for(const id of ['cfgName','cfgTblLines','cfgTblUnits','conceptPlanManager','conceptPlanList','pilotPdfFile'])assert.match(html,new RegExp('id="'+id+'"'));
  assert.match(html,/id="btnSaveCfg" disabled/);assert.doesNotMatch(html,/firebase|https?:|onclick=|onchange=/i);
});
