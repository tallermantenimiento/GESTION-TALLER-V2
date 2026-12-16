import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {once} from 'node:events';
import {receiveIntoConfiguration,mountCommonPlans,startCommonPreview} from './configuration-integration.mjs';

const html=await readFile(new URL('../configuracion.html',import.meta.url),'utf8');
const scripts=[...html.matchAll(/<script\b([^>]*)>(.*?)<\/script\s*>/gs)];
const loader=scripts.find(m=>m[1].includes('id="ldhFusionDraft"'))[2];
const main=scripts.find(m=>m[2].includes('window.App = App;')&&m[2].includes('App.init();'))[2];
const simple={format:'ldh_concepts_v2',variableConceptsV1:[],concepts:[{name:'Modelo ficticio',vars:['cantidad'],lines:['Perfil=200*cantidad'],units:['Tornillo=4*cantidad'],stockLinks:{lines:{Perfil:'stock-1'},units:{Tornillo:'stock-2'}},commercialBarMmV1:6000,fusionCutsRequiredV1:true,cutsV1:{Perfil:[{mm:100,qty:2}]}}]};
class FakeNode{
  constructor(tag='DIV'){this.tagName=tag.toUpperCase();this.value='';this.dataset={};this.style={};this.children=[];this.handlers={};this.attributes={};this.textContent='';}
  append(...nodes){for(const node of nodes){node.parent=this;this.children.push(node);}}
  replaceChildren(...nodes){this.children=[];this.append(...nodes);}
  before(node){const i=this.parent.children.indexOf(this);this.parent.children.splice(i,0,node);node.parent=this.parent;}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);}
  focus(){}
  dispatchEvent(e){for(const fn of this.handlers[e.type]||[])fn(e);}
  addEventListener(type,fn){(this.handlers[type]??=[]).push(fn);}
  setAttribute(k,v){this.attributes[k]=v;}
  getAttribute(k){return this.attributes[k]??null;}
  querySelector(sel){return sel==='.ldh-plan-upload'?this.children.find(e=>e.className===sel.slice(1)):null;}
  querySelectorAll(){return [];}
}
function appContext(local=true){
  const nodes=Object.fromEntries(['cfgListSel','cfgName','cfgVars','cfgFusionDraftStatus','cfgTableEditor','cfgTextEditor','ldhVariableConceptPanel'].map(k=>[k,new FakeNode()]));
  const rows=[];
  const doc={documentElement:{dataset:local?{ldhCommonPreview:'1'}:{}},getElementById:id=>nodes[id]||null,querySelector:()=>null,addEventListener(){}};
  const App={state:{concepts:[],variableConceptsV1:[]},addConfigRow:(...args)=>rows.push(args),tableToText(){}};
  const win={confirm:()=>true};
  const location={hostname:local?'127.0.0.1':'example.com',protocol:local?'http:':'https:',hash:''};
  const c=vm.createContext({window:win,document:doc,location,App,Event,console,sessionStorage:{getItem:()=>null,removeItem(){}}});
  vm.runInContext(loader,c);
  return {nodes,rows,win,doc,c,App};
}
test('real Configuración closure exposes the real loader only in marked loopback mode',()=>{
  const e=appContext();assert.equal(e.win.__LDH_COMMON_PREVIEW_R1,true);
  assert.equal(e.win.LDHCommonR1LoadRecipe(simple),true);
  assert.equal(e.nodes.cfgName.value,'Modelo ficticio');
  assert.deepEqual(e.rows,[['cfgTblLines','Perfil','200','cantidad','stock-1'],['cfgTblUnits','Tornillo','4','cantidad','stock-2']]);
  const normal=appContext(false);
  assert.equal(normal.win.__LDH_COMMON_PREVIEW_R1,undefined);
  assert.equal(normal.win.LDHCommonR1LoadRecipe,undefined);
});
test('real loader delegates compound to existing variable editor, not pilot model selector',()=>{
  const e=appContext();let received;
  e.win.LDH_VariableConceptConfigV2={loadFusionDraft(x){received=x;return true;}};
  const compound={format:'ldh_concepts_v2',fusionCompoundV1:true,fusionCatalogV1:true,concepts:[],variableConceptsV1:[{name:'Conjunto',type:'compound',parts:['a','b'].map((key,i)=>({id:'vp_'+key.repeat(32),name:'Modelo '+i,recipe:{...simple.concepts[0],fusionCatalogV1:true,fusionOriginIdV1:key.repeat(32)}}))}]};
  assert.equal(e.win.LDHCommonR1LoadRecipe(compound),true);
  assert.equal(received.parts.length,2);
  assert.equal(received.parts[1].recipe.stockLinks.lines.Perfil,'stock-1');
});
test('real App preview boot bypasses storage and blocks all standard save/delete operations',async()=>{
  const e=appContext();
  // Execute actual App source, but no DOMContentLoaded or unrelated scripts.
  e.c.localStorage=new Proxy({}, {get(){throw Error('Storage access in preview');}});
  vm.runInContext(main,e.c);
  const a=e.win.App;let refresh=0;
  a.refreshConceptSelects=()=>refresh++;a.refreshCompanySelects=()=>refresh++;
  a.loadData();
  assert.equal(refresh,2);assert.equal(a.state.concepts.length,0);
  assert.equal(a.saveData(),false);await a.saveConfig();await a.delConfig();
  assert.equal(a.state.concepts.length,0);
});
async function serve(t,opts=[]){
  const child=spawn('python3',['pilot-fixture.py',...opts],{cwd:process.env.LDH_TRANSFER_DIR,stdio:['pipe','pipe','inherit']});
  const line=createInterface({input:child.stdout});const [first]=await once(line,'line');const data=JSON.parse(first);
  let result;
  const finish=async()=>{if(result)return result;const answer=once(line,'line');child.stdin.end('\n');result=JSON.parse((await answer)[0]);if(child.exitCode===null)await once(child,'exit');line.close();return result;};
  t.after(finish);
  return {...data,finish,fetchImpl:(u,o)=>fetch(u,{...o,headers:{Origin:data.origin}})};
}
for(const noModel of [false,true])test('loopback → actual HTML loader → existing plans → ACK '+(noModel?'without GLB':'with GLB'),async t=>{
  const props=await serve(t,noModel?['--no-model']:[]),e=appContext();
  let rendered=false;
  const d=await receiveIntoConfiguration(props,{load:e.win.LDHCommonR1LoadRecipe,render:(draft,v)=>{assert.equal(v.kind,'simple');assert.equal(draft.active.length,2);assert.equal(draft.model===null,noModel);rendered=true;}});
  assert.equal(e.nodes.cfgName.value,'Prueba ficticia');assert.equal(rendered,true);
  assert.deepEqual(await props.finish(),{received:true});d.dispose();
});
test('reject invalid recipe before actual editor and without ACK',async t=>{
  const props=await serve(t,['--invalid']);
  await assert.rejects(receiveIntoConfiguration(props,{load:()=>assert.fail(),render:()=>assert.fail()}),/despiece/);
  assert.deepEqual(await props.finish(),{received:false});
});
test('cancelled recipe or failed panel mount never ACKs and discards bytes',async t=>{
  const props=await serve(t);let d;
  await assert.rejects(receiveIntoConfiguration(props,{load:()=>true,render:x=>{d=x;throw Error('panel no disponible');}}),/panel/);
  assert.equal(d.closed,true);assert.equal(d.files.size,0);
  assert.deepEqual(await props.finish(),{received:false});
});
test('declined editor load never ACKs',async t=>{
  const props=await serve(t);
  await assert.rejects(receiveIntoConfiguration(props,{load:()=>false,render:()=>assert.fail()}),/no aceptó/);
  assert.deepEqual(await props.finish(),{received:false});
});
function fakePlans(){
  const nodes=Object.fromEntries(['conceptPlanManager','conceptPlanProgress','conceptPlanCount','conceptPlanTrashCount','conceptPlanStatus','conceptPlanList','conceptPlanTrashList','ldhVariableConceptPanel'].map(k=>[k,new FakeNode()]));
  nodes.conceptPlanManager.append(nodes.conceptPlanStatus,nodes.conceptPlanProgress,nodes.conceptPlanList,nodes.conceptPlanTrashList);
  const old=new FakeNode();old.className='ldh-plan-upload';nodes.conceptPlanManager.append(old);
  const doc={getElementById:id=>nodes[id],createElement:tag=>new FakeNode(tag)};
  const win={prompt:()=> 'Plano renombrado',addEventListener(){}};
  return {nodes,doc,win,old};
}
test('reuse existing Planos section, compound attachment, actions and same hash dedup',async t=>{
  const props=await serve(t);
  const ui=fakePlans();
  const draft=await receiveIntoConfiguration(props,{load:()=>true,render:d=>mountCommonPlans(d,{kind:'compound'},ui.doc,ui.win)});
  assert.equal(ui.nodes.conceptPlanManager.parent,ui.nodes.ldhVariableConceptPanel);
  assert.equal(ui.nodes.conceptPlanCount.textContent,'2 planos');
  assert.equal(ui.nodes.conceptPlanList.children.length,2);
  assert.equal(draft.active[0].asset.sha256,draft.active[1].asset.sha256);
  const actions=()=>ui.nodes.conceptPlanList.children[0].children[1].children;
  actions()[1].dispatchEvent(new Event('click'));assert.equal(draft.active[0].name,'Plano renombrado');
  actions()[4].dispatchEvent(new Event('click'));assert.equal(draft.trash.length,1);assert.equal(ui.nodes.conceptPlanCount.textContent,'1 planos');
  ui.nodes.conceptPlanTrashList.children[0].children[1].children[0].dispatchEvent(new Event('click'));
  assert.equal(draft.active.length,2);assert.equal(draft.trash.length,0);
  draft.dispose();
});
test('preview bootstrap refuses non-loopback origin',async()=>{
  await assert.rejects(startCommonPreview({}, {__LDH_COMMON_PREVIEW_R1:true,location:{hostname:'example.com',protocol:'https:'}}),/local/);
});
