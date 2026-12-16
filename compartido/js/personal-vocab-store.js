/* English C1 Academy · Mi vocabulario personal. Datos locales independientes. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.C1PersonalVocabStore=api;
})(typeof window==='undefined'?null:window,function(){
 'use strict';
 const KEY='english-c1-academy.personal-vocab.v1';
 const FORMAT='english-c1-academy.personal-vocab';
 const DAY=86400000, MAX=5000, STEPS=[1,3,7,14,30,60];
 const categories=[['word','Palabra'],['expression','Expresión'],['collocation','Collocation'],['phrasal','Phrasal verb'],['grammar','Grammar'],['other','Otro']];
 const text=(x,max)=>typeof x==='string'?x.trim().slice(0,max):'';
 const norm=x=>String(x||'').normalize('NFKC').toLocaleLowerCase('en').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();
 const unit=x=>Number.isInteger(Number(x))&&Number(x)>=1&&Number(x)<=12?Number(x):null;
 const number=(x,fallback=0)=>Number.isFinite(Number(x))?Math.max(0,Number(x)):fallback;
 const int=(x,max)=>Math.min(max,Math.floor(number(x)));
 const timestamp=(x,d)=>Number.isFinite(Number(x))&&Number(x)>0&&Number(x)<8.64e15?Number(x):d;
 const category=x=>categories.some(([k])=>k===x)?x:'other';
 const safeSource=x=>{
  const raw=text(x,1200);
  // Solo rutas del curso, sin protocolos, traversal ni enlaces externos/importados.
  if(!/^(?:index\.html|unidades\/(?:0[1-9]|1[0-2])\/unit(?:[1-9]|1[0-2])(?:-resources)?\.html|compartido\/(?:estudio|collocations|vocab-c1|exam-practice|mi-vocabulario)\.html)(?:\?[^#\s]*)?(?:#[^\s]*)?$/.test(raw))return '';
  return raw;
 };
 const uid=()=>typeof crypto!=='undefined'&&typeof crypto.randomUUID==='function'?crypto.randomUUID():'pv-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 function fields(input={}){
  return {term:text(input.term,180).replace(/\s+/g,' '),translation:text(input.translation,500),context:text(input.context,800),notes:text(input.notes,500),unit:unit(input.unit),category:category(input.category),source:safeSource(input.source),sourceTitle:text(input.sourceTitle,180)};
 }
 function clean(raw,now=Date.now()){
  const f=fields(raw);
  if(!f.term||typeof raw.id!=='string'||!/^[-\w]{1,100}$/.test(raw.id))throw Error('Tarjeta no válida.');
  return {...f,id:raw.id,createdAt:timestamp(raw.createdAt,now),updatedAt:timestamp(raw.updatedAt,now),dueAt:timestamp(raw.dueAt,now),level:int(raw.level,STEPS.length),reviews:int(raw.reviews,1000000),lapses:int(raw.lapses,1000000),lastReviewedAt:raw.lastReviewedAt?timestamp(raw.lastReviewedAt,now):null,lastRating:['again','hard','good'].includes(raw.lastRating)?raw.lastRating:null};
 }
 function validateCards(cards,now=Date.now()){
  if(!Array.isArray(cards)||cards.length>MAX)throw Error('El archivo no contiene una lista de tarjetas válida (máximo '+MAX+').');
  const ids=new Set();
  return cards.map(c=>{if(!c||typeof c!=='object'||Array.isArray(c))throw Error('Tarjeta no válida.');const n=clean(c,now);if(ids.has(n.id))throw Error('El archivo contiene identificadores repetidos.');ids.add(n.id);return n;});
 }
 function load(storage,now=Date.now()){
  let raw;
  try{raw=storage.getItem(KEY)}catch{throw Error('El navegador no permite leer el vocabulario guardado. Comprueba los permisos de almacenamiento.');}
  if(raw==null)return [];
  try{const parsed=JSON.parse(raw);if(parsed.format!==FORMAT||parsed.version!==1)throw Error();return validateCards(parsed.cards,now);}
  catch{throw Error('No se puede leer tu vocabulario guardado. No se ha modificado ningún dato.');}
 }
 function write(storage,cards){
  if(cards.length>MAX)throw Error('Has alcanzado el límite de '+MAX+' tarjetas. Exporta una copia antes de reducir la biblioteca.');
  try{storage.setItem(KEY,JSON.stringify({format:FORMAT,version:1,cards}));}
  catch{throw Error('No se ha podido guardar. Comprueba el espacio del navegador o exporta tus tarjetas.');}
  return cards;
 }
 const duplicate=(cards,f,ignore)=>cards.find(c=>c.id!==ignore&&norm(c.term)===norm(f.term)&&(!norm(c.translation)||!norm(f.translation)||norm(c.translation)===norm(f.translation)));
 function add(cards,input,now=Date.now(),id=uid()){
  const f=fields(input);
  if(!f.term)throw Error('Escribe una palabra o expresión.');
  const match=duplicate(cards,f);
  if(match)return {cards,duplicate:match};
  if(cards.length>=MAX)throw Error('Has alcanzado el límite de tarjetas.');
  const card={...f,id,createdAt:now,updatedAt:now,dueAt:now,level:0,reviews:0,lapses:0,lastReviewedAt:null,lastRating:null};
  return {cards:[...cards,card],card};
 }
 function edit(cards,id,input,now=Date.now()){
  const f=fields(input);if(!f.term)throw Error('Escribe una palabra o expresión.');
  const current=cards.find(c=>c.id===id);if(!current)throw Error('La tarjeta ya no existe.');
  const match=duplicate(cards,f,id);if(match)return {cards,duplicate:match};
  const card={...current,...f,updatedAt:now};
  return {cards:cards.map(c=>c.id===id?card:c),card};
 }
 function rate(cards,id,rating,now=Date.now()){
  if(!['again','hard','good'].includes(rating))throw Error('Valoración no válida.');
  const old=cards.find(c=>c.id===id);if(!old)throw Error('La tarjeta ya no existe.');
  let level=old.level,delay;
  if(rating==='again'){level=0;delay=10*60000;}
  else if(rating==='hard'){level=Math.max(0,level-1);delay=DAY;}
  else {delay=STEPS[Math.min(level,STEPS.length-1)]*DAY;level=Math.min(level+1,STEPS.length);}
  const card={...old,level,dueAt:now+delay,updatedAt:now,lastReviewedAt:now,lastRating:rating,reviews:old.reviews+1,lapses:old.lapses+(rating==='again'?1:0)};
  return {card,cards:cards.map(c=>c.id===id?card:c)};
 }
 const status=c=>c.translation?(c.level>=3?'learned':c.reviews?'learning':'new'):'untranslated';
 const due=(c,now=Date.now())=>c.dueAt<=now;
 function stats(cards,now=Date.now()){
  return {total:cards.length,due:cards.filter(c=>due(c,now)&&c.translation).length,new:cards.filter(c=>status(c)==='new').length,untranslated:cards.filter(c=>status(c)==='untranslated').length,learning:cards.filter(c=>status(c)==='learning').length,learned:cards.filter(c=>status(c)==='learned').length,reviews:cards.reduce((n,c)=>n+c.reviews,0)};
 }
 function filter(cards,f={},now=Date.now()){
  const q=norm(f.search);
  return cards.filter(c=>(!q||norm([c.term,c.translation,c.context,c.notes].join(' ')).includes(q))&&(!f.unit||f.unit==='all'||(f.unit==='general'?c.unit===null:c.unit===unit(f.unit)))&&(!f.category||f.category==='all'||c.category===f.category)&&(!f.status||f.status==='all'||(f.status==='due'?due(c,now)&&!!c.translation:status(c)===f.status)));
 }
 function exportData(cards,now=Date.now()){return {format:FORMAT,version:1,exportedAt:new Date(now).toISOString(),cards};}
 function importData(raw,now=Date.now()){
  if(!raw||raw.format!==FORMAT||raw.version!==1)throw Error('Selecciona un JSON exportado desde Mi vocabulario personal.');
  return validateCards(raw.cards,now);
 }
 function merge(local,incoming){
  let cards=[...local],added=0,updated=0,skipped=0;
  for(const c of incoming){
   const existing=cards.find(x=>x.id===c.id)||duplicate(cards,c);
   if(existing){
    // Para el mismo ID prevalece la revisión/edición más reciente. Una tarjeta
    // independiente con igual significado no sobreescribe otra ni su historial.
    if(existing.id===c.id&&c.updatedAt>existing.updatedAt){
     const conflict=duplicate(cards,c,existing.id);
     if(conflict){skipped++;continue;}
     cards=cards.map(x=>x.id===existing.id?c:x);updated++;
    }else if(!existing.translation&&c.translation){
     cards=cards.map(x=>x.id===existing.id?{...existing,translation:c.translation,updatedAt:Math.max(c.updatedAt,existing.updatedAt)}:x);updated++;
    }else skipped++;
   }else{cards.push(c);added++;}
   if(cards.length>MAX)throw Error('La importación supera el límite de '+MAX+' tarjetas. No se ha cambiado nada.');
  }
  return {cards,added,updated,skipped};
 }
 function parseBulk(raw){
  const lines=String(raw||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  if(lines.length>100)throw Error('Añade hasta 100 palabras por operación.');
  return lines.map(line=>{
   // Separador explícito: tabulación o raya larga con espacios.
   const parts=line.includes('\t')?line.split('\t'):line.split(/\s+—\s+/);
   return {term:parts.shift(),translation:parts.join(' — ')};
  });
 }
 return {KEY,FORMAT,MAX,DAY,STEPS,categories,norm,unit,fields,safeSource,load,write,add,edit,rate,status,due,stats,filter,duplicate,exportData,importData,merge,parseBulk};
});
