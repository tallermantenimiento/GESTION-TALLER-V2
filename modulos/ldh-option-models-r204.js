/* LDH R203: additional Fusion evidence on an existing standard variable. Never adds a recipe to purchasing. */
(function(root){
 const norm=x=>String(x??'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const clone=x=>JSON.parse(JSON.stringify(x));
 const parse=x=>{if(typeof x==='object'&&x)return {name:String(x.name||x.nombre||x.material||x.mat||x.perfil||'').trim(),qty:Number(x.qty??x.cantidad??x.mm??x.total??x.valor),key:String(x.var||x.variable||x.multVar||'cantidad').trim()};const m=/^([^=]+)=\s*(\d+(?:[.,]\d+)?)\s*(?:\*\s*([^*]+))?$/.exec(String(x||'').trim());return m?{name:m[1].trim(),qty:Number(m[2].replace(',','.')),key:(m[3]||'cantidad').trim()}:null;};
 const safeKey=k=>typeof k==='string'&&k.length<=100&&!['__proto__','prototype','constructor','cantidad','color'].includes(norm(k))&&!!k.trim();
 const keys=c=>[...new Set((c?.vars||[]).filter(safeKey))];
 const models=c=>(Array.isArray(c?.optionModelsV1)?c.optionModelsV1:[]).filter(m=>safeKey(m?.variable)&&keys(c).includes(m.variable)&&m.recipe&&typeof m.recipe==='object');
 const modelFor=(c,key)=>models(c).find(m=>m.variable===key);
 const optionKeys=c=>models(c).map(m=>m.variable);
 const qtyMap=raw=>{if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;const xs=Object.entries(raw);if(!xs.length||xs.length>51||!Object.hasOwn(raw,'cantidad')||xs.some(([k,v])=>(k!=='cantidad'&&!safeKey(k))||!Number.isSafeInteger(v)||v<0||v>100000))return null;return Object.fromEntries(xs);};
 function matching(c,variable,recipe,allowNew=false){
  const origin=(c.lines||[]).map((x,i)=>({raw:x,i,p:parse(x)})).filter(x=>x.p?.key===variable);
  const sent=(recipe.lines||[]).map(x=>parse(x));
  const links=c.stockLinks?.lines||{},remote=recipe.stockLinks?.lines||{};
  if(!sent.length||sent.some(x=>!x||x.key!=='cantidad'||!x.name||!(x.qty>0)))throw Error('Fusion debe enviar una receta por unidad con perfiles válidos.');
  if(!origin.length){
   if(!allowNew)throw Error('La variable no tiene perfiles configurados.');
   // No profiles were assigned to this option: add only the measured Fusion rows.
   // Preserve the main recipe and every accessory; use the existing material label
   // when it is the same stock material.
   const seen=new Set(),existing=(c.lines||[]).map(parse).filter(Boolean);
   return sent.map(p=>{
    const incomingId=remote[p.name];if(!incomingId)throw Error('El perfil importado no está vinculado a Stock: '+p.name);
    const hits=[...new Set(existing.filter(o=>norm(o.name)===norm(p.name)||(links[o.name]&&links[o.name]===incomingId)).map(o=>o.name))];
    if(hits.length>1)throw Error('Varias fichas existentes coinciden con '+p.name+'.');
    const name=hits[0]||p.name;
    if(links[name]&&links[name]!==incomingId)throw Error('Stock distinto para '+name);
    if(seen.has(name))throw Error('Perfil repetido: '+name);seen.add(name);
    return {index:-1,original:{name,qty:0,key:variable},imported:p,add:true,stockId:incomingId};
   });
  }
  const used=new Set(),pairs=[];
  for(const p of sent){
   const hits=origin.filter(o=>norm(o.p.name)===norm(p.name)||(links[o.p.name]&&remote[p.name]&&links[o.p.name]===remote[p.name]));
   if(hits.length!==1||used.has(hits[0].i))throw Error('No hay una coincidencia única para '+p.name+' en la variable '+variable+'. Revisa sus fórmulas.');
   const o=hits[0];if(links[o.p.name]&&remote[p.name]&&links[o.p.name]!==remote[p.name])throw Error('Stock distinto para '+p.name);
   used.add(o.i);pairs.push({index:o.i,original:o.p,imported:p});
  }
  if(used.size!==origin.length)throw Error('Hay perfiles configurados para '+variable+' que Fusion no ha enviado. Revisa antes de vincular.');
  return pairs;
 }
 function linked(c,variable,recipe,refs,name,allowUpdate=false){
  if(!keys(c).includes(variable))throw Error('Selecciona una variable existente del estándar.');
  const pairs=matching(c,variable,recipe,true);const differences=pairs.filter(p=>p.add||Math.abs(p.original.qty-p.imported.qty)>.005);
  if(differences.length&&!allowUpdate)throw Error('Longitudes diferentes: '+differences.map(p=>p.original.name+': '+p.original.qty+' → '+p.imported.qty+' mm').join(', '));
  const next=clone(c);for(const p of differences){const formula=p.original.name+'='+p.imported.qty+'*'+variable;if(p.add){next.lines.push(formula);next.stockLinks={...(next.stockLinks||{}),lines:{...(next.stockLinks?.lines||{}),[p.original.name]:p.stockId}};}else next.lines[p.index]=formula;}
  const entry={variable,name:String(name||recipe.name||variable),recipe:clone(recipe),refs:clone(refs||[])};
  next.optionModelsV1=[...models(c).filter(m=>m.variable!==variable),entry];
  return {next,differences};
 }
 function sourceFor(c,p){
  const model=modelFor(c,p.multVar||p.key);
  if(!model)return {recipe:c,line:p,option:false,invalid:false};
  try{
   const pairs=matching(c,model.variable,model.recipe);
   const match=pairs.find(x=>x.original.name===p.name);
   if(!match||Math.abs(match.original.qty-match.imported.qty)>.005)return {option:true,invalid:true};
   return {recipe:model.recipe,line:{...p,name:match.imported.name,qty:match.imported.qty},option:true,invalid:false,variable:model.variable};
  }catch(_){return {option:true,invalid:true};}
 }
 // Preserve original accessories, but use per-option quantities for the fabrication estimator.
 function estimateParts(c,inputs,api){
  const ms=models(c),selected=new Set(ms.map(m=>m.variable)),out=[];
  const base={...c,lines:(c.lines||[]).filter(x=>!selected.has(parse(x)?.key)),units:(c.units||[]).filter(x=>!selected.has(parse(x)?.key))};
  // Legacy metrics might describe the whole historic standard, never rebind arbitrary metrics.
  if(api?.read(c)&&!api.read(base)){const m=api.read(c);if(JSON.stringify(base.lines)===JSON.stringify(c.lines))base.fabricationMetricsV1=api.bind(m,base);}
  if(inputs.cantidad>0)out.push({recipe:base,variables:inputs,calibrationName:c.name,displayName:c.name});
  for(const model of ms){
   const q=inputs[model.variable]||0;if(q<=0)continue;
   const r=clone(model.recipe);
   let valid=true;try{valid=matching(c,model.variable,r).every(p=>Math.abs(p.original.qty-p.imported.qty)<=.005);}catch(_){valid=false;}
   const metric=valid?api?.read(r):null;
   if(!valid){r.lines=(c.lines||[]).map(parse).filter(x=>x?.key===model.variable).map(x=>x.name+'='+x.qty+'*cantidad');delete r.cutsV1;delete r.cutGeometryV1;delete r.assemblyPreviewV1;}
   r.units=(c.units||[]).map(parse).filter(x=>x?.key===model.variable).map(x=>x.name+'='+x.qty+'*cantidad');
   // Prefabricated bodies remain accounted for even when Fusion omitted their stock assignment.
   r.fabricationMetricsV1=metric?api.bind(metric,r):null;
   out.push({recipe:r,variables:{cantidad:q},calibrationName:model.name,displayName:model.name,calibrationKey:'std:'+c.name+':option:'+model.variable});
  }
  return out;
 }
 root.LDHOptionModelsR203={parse,keys,models,modelFor,optionKeys,qtyMap,matching,linked,sourceFor,estimateParts};
})(window);
