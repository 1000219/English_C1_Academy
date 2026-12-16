"use strict";
/* English C1 Academy v4.25 · incremental improvements to word-bank interaction.
   Does not change task IDs, answers, storage keys, layout or assessment policy.
   Optional banks are explicit practice aids; official banks remain labelled. */
(()=>{
 const isU2=document.body.classList.contains('u2-academy');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const unique=a=>[...new Set(a.map(x=>String(x).trim()).filter(x=>x&&x.length<75))];
 const base=(isU2?window.UNIT2_DATA:window.COURSE_DATA);
 // Top-level const script declarations are not window properties; use global lexical access safely.
 const course=isU2?(typeof UNIT2_DATA!=='undefined'?UNIT2_DATA:base):(typeof COURSE_DATA!=='undefined'?COURSE_DATA:base);
 let selected=null,lastView='';
 const answersRoot=()=>document.querySelector('#view');
 const inputs=()=>[...document.querySelectorAll(isU2?'.u2-answer:not([type="hidden"]),.u2-exam-answer:not([type="hidden"])':'.answer:not([type="radio"]):not([type="hidden"])')]
  .filter(x=>x.matches('input[type="text"],textarea'));
 const val=x=>String(x??'').trim().toLocaleLowerCase('en');
 const asWords=t=>{
  const out=[];
  for(const q of t.qs||[]){
   const list=Array.isArray(q.answer)?q.answer:[q.answer];
   for(const ans of list||[]){if(ans==null)continue;
    for(const part of String(ans).split(/\s*;\s*/)){
     const w=part.trim();if(w&&w.length<=62&&w.split(/\s+/).length<=7)out.push(w);
    }
   }
  }
  return unique(out);
 };
 const practiceWords=t=>{
  if(t.c1SupportBank)return unique(t.c1SupportBank);
  const direct=asWords(t);
  const seeds=direct.slice(0,44);
  if(!seeds.length)return [];
  // Plausible competing words from the same lesson (never from a later unit).
  const other=course.tasks.filter(q=>q.lesson===t.lesson&&q.id!==t.id&&q.kind==='fields').flatMap(asWords);
  const maxLen=seeds.reduce((s,v)=>s+v.split(' ').length,0)/seeds.length;
  const distractors=other.filter(w=>!seeds.includes(w)&&Math.abs(w.split(' ').length-maxLen)<2).slice(0,Math.max(4,Math.min(9,Math.ceil(seeds.length/3))));
  if(!distractors.length&&seeds.length<5){distractors.push(...['might','would','have','although','despite','rather','unless'].filter(w=>!seeds.includes(w)).slice(0,5));}
  return unique([...seeds,...distractors]).sort((a,b)=>a.localeCompare(b,'en'));
 };
 function task(){
  if(!course)return null;
  const h=decodeURIComponent(location.hash||'');
  if(isU2){
   const m=h.match(/^#task\/(.*)$/);if(m)return course.tasks.find(t=>t.id===m[1])||null;
   if(h==='#final'&&document.querySelector('.exam-status')){
    const title=document.querySelector('.page-head h1')?.textContent?.trim();
    return course.tasks.find(t=>t.lesson==='review'&&t.title===title)||null;
   }
   return null;
  }
  // U1 is served by index.html, not a unit1.html page. Identify the currently displayed exercise.
  if(!document.querySelector('.page-head.exercise-top'))return null;
  const title=document.querySelector('.page-head.exercise-top h1')?.textContent?.trim();
  return course.tasks.find(t=>t.title===title&&['fields','choices'].includes(t.kind))||null;
 }
 const button=(word,group,part)=>`<button type="button" class="c1-bank-chip" data-c1-bank="${esc(word)}" data-c1-bank-group="${esc(group)}" ${part!=null?`data-c1-part="${part}"`:''} aria-label="Insertar ${esc(word)} en el hueco seleccionado">${esc(word)}<span aria-hidden="true" class="c1-bank-usage"></span></button>`;
 function createBank(t,words,{official=false,always=false,part=null,title=null}={}){
  if(!words.length)return null;
  const el=document.createElement('details');el.className='c1-assist-bank';el.dataset.c1BankReady='1';if(official||always)el.open=true;
  el.innerHTML=`<summary>${esc(title||(official?'Banco de palabras del libro · pulsa para introducir':'Mostrar opciones para los huecos · ayuda opcional'))}</summary><p class="c1-bank-copy">${official?'Selecciona un hueco y pulsa una palabra. Las utilizadas se marcan automáticamente.':'Opciones de práctica añadidas para facilitar la cumplimentación; no son un banco oficial del libro. Puedes escribir libremente en cualquier momento.'} Las opciones no desaparecen al usarlas.</p><div class="c1-bank-grid" role="group" aria-label="Palabras disponibles para completar el ejercicio">${words.map(word=>button(word,official?'official':'practice',part)).join('')}</div><p class="c1-bank-legend" role="status" aria-live="polite">Selecciona el hueco y elige una palabra.</p>`;
  return el;
 }
 function getOriginalBank(t){
  if(t.wordBank?.length)return t.wordBank.filter(w=>!/ejemplo/i.test(w));
  if(!isU2&&t.id==='sb-19-Review-modals')return ['at least','can','chance','could have','hardly','manage','may','might','succeeded','unlikely','well'];
  return [];
 }
 function addU2(t){
  const card=document.querySelector('#u2-answer-area')?.closest('.card');if(!card||card.dataset.c1BanksEnhanced)return;
  card.dataset.c1BanksEnhanced='1';
  if(t.kind!=='fields'&&t.layout!=='open-inline-sentences')return;
  const original=getOriginalBank(t);
  const before=card.querySelector('.u2-interactive-cloze,.u2-questions,.u2-original-inline,.u2-source-verb-exercise,.u2-personal-memory')||card.querySelector('#u2-answer-area')?.nextElementSibling;
  if(!before)return;
  // Preserve the original official bank but turn inert text into usable buttons.
  const existing=card.querySelector('.u2-word-bank');
  if(existing)existing.remove();
  if(original.length){const part=t.id==='u2-sb-34-review-language-focus'?0:null;const bank=createBank(t,original,{official:true,part,title:part===0?'Banco original de auxiliares · primer hueco de cada oración':'Banco del libro · introduce palabras en los huecos'});before.before(bank);}
  const isReview=t.lesson==='review';
  if(!isReview || t.c1SupportBank){
   const words=practiceWords(t).filter(w=>!original.map(val).includes(val(w)));
   if(words.length){const extra=createBank(t,words,{always:t.id==='u2-wb-17-formal-nouns-in-formal-english-1',title:t.id==='u2-wb-17-formal-nouns-in-formal-english-1'?'Banco de ayuda para formar nombres · incluye distractores':'Mostrar banco de apoyo para introducir palabras'});before.before(extra);}
  }
 }
 function addU1(t){
  const wrap=document.querySelector('.original-exercise');if(!wrap||wrap.dataset.c1BanksEnhanced)return;
  wrap.dataset.c1BanksEnhanced='1';
  if(t.kind!=='fields')return;
  const original=getOriginalBank(t);
  // For the Review's actual book-provided word list, replace only the inert word box.
  const native=wrap.querySelector('.u1-word-bank');
  if(native&&original.length){native.innerHTML=`<strong>Banco del libro · selecciona un hueco y pulsa una palabra:</strong><div class="c1-original-bank-grid">${original.map(w=>button(w,'official')).join('')}</div>`;}
  const answers=practiceWords(t).filter(w=>!original.map(val).includes(val(w)));
  if(!answers.length||t.lesson==='review')return; // Do not reveal added answer lists in an unseen exam.
  const bank=createBank(t,answers,{title:'Mostrar posibles palabras y expresiones · ayuda opcional'});
  const first=wrap.querySelector('.question,.u1-word-passage,.u1-worksheet,.u1-inline-question');
  if(first)first.before(bank);else wrap.prepend(bank);
 }
 function sync(){
  const fields=inputs(),existing=selected&&document.body.contains(selected)?selected:null;
  if(existing)selected=existing;
  document.querySelectorAll('.c1-bank-chip').forEach(b=>{
   const w=val(b.dataset.c1Bank),part=b.dataset.c1Part;
   const used=fields.filter(f=>(part==null||f.dataset.part===part)&&val(f.value)===w).length;
   b.classList.toggle('c1-bank-used',used>0);
   b.setAttribute('aria-pressed',String(used>0));
   const stat=b.querySelector('.c1-bank-usage');if(stat){const label=used>0?`· Usada${used>1?` ×${used}`:''}`:'';if(stat.textContent!==label)stat.textContent=label;}
  });
  fields.forEach(f=>f.classList.toggle('c1-gap-selected',f===selected));
 }
 function enhance(){
  const t=task();if(!t){selected=null;return;}
  if(isU2)addU2(t);else addU1(t);
  if(selected&&!document.contains(selected))selected=null;
  sync();
 }
 // Hitting a bank button doesn't give focus to a different input; last selected answer survives.
 document.addEventListener('focusin',e=>{if(inputs().includes(e.target)){selected=e.target;sync();}});
 document.addEventListener('click',e=>{
  const b=e.target.closest('.c1-bank-chip');if(!b)return;
  const all=inputs();if(!all.length)return;
  const part=b.dataset.c1Part;
  let available=all.filter(f=>part==null||f.dataset.part===part);
  if(!available.length)available=all;
  let target=selected&&available.includes(selected)?selected:null;
  if(!target)target=available.find(f=>!f.value.trim())||available[0];
  if(!target)return;
  target.value=b.dataset.c1Bank;
  selected=target;
  target.dispatchEvent(new Event('input',{bubbles:true}));
  target.dispatchEvent(new Event('change',{bubbles:true}));
  target.focus({preventScroll:true});
  sync();
  const legend=b.closest('.c1-assist-bank')?.querySelector('.c1-bank-legend');
  if(legend)legend.textContent=`«${b.dataset.c1Bank}» añadida al hueco ${Number(target.dataset.i??target.dataset.q)+1}. Puedes cambiarla o comprobar las respuestas contestadas.`;
 });
 document.addEventListener('input',e=>{if(inputs().includes(e.target)){selected=e.target;sync();}});
 document.addEventListener('change',e=>{if(inputs().includes(e.target))sync()});
 const root=answersRoot();if(root){
  let pending=false;const observer=new MutationObserver(changes=>{
   if(!changes.some(x=>x.addedNodes.length))return;
   if(pending)return;pending=true;
   queueMicrotask(()=>{pending=false;enhance();});
  });
  observer.observe(root,{childList:true,subtree:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance,{once:true});else enhance();
 window.addEventListener('hashchange',()=>{selected=null;queueMicrotask(enhance)});
})();
