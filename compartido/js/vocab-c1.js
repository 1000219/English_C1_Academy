"use strict";
(()=>{
 const D=window.C1_VOCABULARY?.cards; if(!Array.isArray(D))return;
 const KEY='EnglishC1Academy.vocabGroups.v1';const $=s=>document.querySelector(s);
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const normalize=s=>String(s??'').toLocaleLowerCase('en').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{}
 const allowed=['collocation','phrase','pattern'];const u=new URLSearchParams(location.search);let group=allowed.includes(u.get('group'))?u.get('group'):allowed.includes(saved.group)?saved.group:'collocation';
 let S={group,view:['list','cards','quiz'].includes(saved.view)?saved.view:'list',topic:'all',unit:'all',search:'',index:0,page:0,known:{},seen:{},answers:{},checked:{},showMeaning:false,...saved,group};
 const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
 const count=arr=>arr.filter(c=>S.known[c.id]).length;
 const sameGroup=()=>D.filter(c=>c.kind===S.group);
 function filtered(){return sameGroup().filter(c=>(S.topic==='all'||c.topic===S.topic)&&(S.unit==='all'||String(c.unit)===S.unit)&&(!S.search||[c.term,c.meaning,c.example,c.topic].some(v=>normalize(v).includes(normalize(S.search))))) }
 function meta(c){return (c.unit?'Unidad '+c.unit+' · ':'')+c.reference}
 function options(){const all=sameGroup();const topics=[...new Set(all.map(c=>c.topic))].sort((a,b)=>a.localeCompare(b,'es'));const unitValues=[...new Set(all.filter(c=>c.unit).map(c=>c.unit))].sort((a,b)=>a-b);
  $('#vocab-topic').innerHTML='<option value="all">Todos los temas</option>'+topics.map(t=>`<option value="${escape(t)}">${escape(t)}</option>`).join('');
  $('#vocab-unit').innerHTML='<option value="all">Todas las unidades</option>'+unitValues.map(n=>`<option value="${n}">Unidad ${n}</option>`).join('');
  if(S.topic!=='all'&&!topics.includes(S.topic))S.topic='all';if(S.unit!=='all'&&!unitValues.includes(Number(S.unit)))S.unit='all';
  $('#vocab-topic').value=S.topic;$('#vocab-unit').value=S.unit;
 }
 function stats(arr){const all=sameGroup(),seen=all.filter(c=>S.seen[c.id]).length;$('#vocab-stats').innerHTML=`<span class="colloc-stat"><b>${arr.length}</b> expresiones filtradas</span><span class="colloc-stat"><b>${all.length}</b> en esta colección</span><span class="colloc-stat"><b>${seen}</b> estudiadas</span><span class="colloc-stat"><b>${count(all)}</b> recordadas</span>`}
 function cardActions(c){return `<button type="button" data-open="${escape(c.id)}">Estudiar →</button><button type="button" data-known="${escape(c.id)}" class="${S.known[c.id]?'vocab-learned':''}" aria-pressed="${Boolean(S.known[c.id])}">${S.known[c.id]?'✓ Aprendida':'Marcar aprendida'}</button>`}
 function listView(arr){if(!arr.length)return '<p class="vocab-empty">No hay expresiones para estos filtros.</p>';
  let topics=[...new Set(arr.map(c=>c.topic))].sort((a,b)=>a.localeCompare(b,'es'));
  return topics.map(topic=>`<section class="colloc-section"><h2>${escape(topic)}</h2><p class="vocab-origin">${arr.filter(c=>c.topic===topic).length} expresiones · Ejemplos didácticos</p><div class="colloc-table">${arr.filter(c=>c.topic===topic).map(c=>`<article class="colloc-row"><div><span class="vocab-type">${escape(c.type)}</span><div class="colloc-en" lang="en">${escape(c.term)}</div><small class="vocab-meta">${escape(meta(c))}</small></div><div class="colloc-es" lang="es">${escape(c.meaning)}</div><div class="colloc-example" lang="en">${escape(c.example)}</div><div class="vocab-list-actions">${cardActions(c)}</div></article>`).join('')}</div></section>`).join('');
 }
 function cardsView(arr){if(!arr.length)return '<p class="vocab-empty">No hay tarjetas con este filtro.</p>';
  S.index=Math.max(0,Math.min(arr.length-1,S.index));const c=arr[S.index];S.seen[c.id]=true;store();
  return `<article class="card vocab-detail"><div class="colloc-card-nav"><button type="button" data-go="-1" ${S.index===0?'disabled':''}>← Anterior</button><strong aria-live="polite">${S.index+1} de ${arr.length}</strong><button type="button" data-go="1" ${S.index===arr.length-1?'disabled':''}>Siguiente →</button></div><p class="vocab-topic">${escape(c.topic)} · ${escape(c.type)}</p><h2 lang="en" class="vocab-card-text">${escape(c.term)}</h2><div class="vocab-reveal" ${S.showMeaning?'':'hidden'}><h3>Traducción y contexto</h3><p lang="es">${escape(c.meaning)}</p><p lang="en"><em>${escape(c.example)}</em></p></div><div class="vocab-actions"><button type="button" data-reveal>${S.showMeaning?'Ocultar':'Mostrar'} traducción y ejemplo</button><button type="button" data-known="${escape(c.id)}" class="${S.known[c.id]?'vocab-learned':''}" aria-pressed="${!!S.known[c.id]}">${S.known[c.id]?'✓ Aprendida':'Ya la recuerdo'}</button><button type="button" data-speak="${escape(c.term)}">🔊 Escuchar término</button></div><p class="vocab-origin">${escape(meta(c))} · Pronunciación del navegador, no un audio del libro.</p></article>`;
 }
 function sampleOpts(c,arr){const pool=arr.filter(x=>x.id!==c.id&&x.meaning!==c.meaning);let take=[];for(let k=0;k<pool.length&&take.length<3;k++){const idx=(D.indexOf(c)*7+k*11+3)%pool.length;let x=pool[idx];if(!take.some(z=>z.id===x.id))take.push(x)}for(let x of pool){if(take.length>=3)break;if(!take.some(z=>z.id===x.id))take.push(x)}let opts=[c,...take];const shift=D.indexOf(c)%opts.length;return opts.slice(shift).concat(opts.slice(0,shift))}
 function quizView(arr){if(!arr.length)return '<p class="vocab-empty">No hay tarjetas para practicar.</p>';const n=Math.ceil(arr.length/12);S.page=Math.min(n-1,Math.max(0,S.page));const begin=S.page*12;const block=arr.slice(begin,begin+12);const correct=block.filter(c=>S.checked[c.id]===true).length;const checked=block.filter(c=>S.checked[c.id]!==undefined).length;
  return `<div class="vocab-quiz-tools"><span class="vocab-quiz-page">Preguntas ${begin+1}–${begin+block.length} de ${arr.length} · ${checked} comprobadas · ${correct} correctas</span><div class="vocab-actions"><button type="button" data-page="-1" ${S.page===0?'disabled':''}>← Anteriores 12</button><button type="button" data-page="1" ${S.page===n-1?'disabled':''}>Siguientes 12 →</button><button type="button" data-check>Comprobar respuestas contestadas</button></div></div><div class="vocab-quiz-list">${block.map((c,i)=>{const opts=sampleOpts(c,sameGroup()),selected=S.answers[c.id],result=S.checked[c.id];return `<article class="card vocab-quiz-card"><span class="vocab-topic">${escape(c.topic)}</span><h3>${begin+i+1}. ¿Qué expresión corresponde a «${escape(c.meaning)}»?</h3><div class="vocab-answer-grid" role="group" aria-label="Opciones de la pregunta ${begin+i+1}">${opts.map((op,j)=>`<button type="button" class="vocab-quiz-answer ${selected===op.id?'selected':''}" aria-pressed="${selected===op.id}" data-answer="${escape(c.id)}" data-value="${escape(op.id)}">${'ABCD'[j]}. ${escape(op.term)}</button>`).join('')}</div><div class="vocab-feedback ${result===true?'good':result===false?'bad':''}" id="feedback-${escape(c.id)}" role="status">${result===true?'✓ Correcto':result===false?'Revisa la opción seleccionada':selected?'Respondida, pendiente de comprobar':'Sin contestar · no cuenta como error'}</div><details><summary>Ejemplo en contexto (ayuda opcional)</summary><p lang="en">${escape(c.example)}</p></details></article>`}).join('')}</div>`
 }
 function render(refreshFilters=false){if(refreshFilters)options();document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===S.group)));document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===S.view)));const arr=filtered();stats(arr);$('#vocab-search').value=S.search;$('#vocab-content').innerHTML=S.view==='list'?listView(arr):S.view==='cards'?cardsView(arr):quizView(arr);store()}
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.group){S.group=b.dataset.group;S.topic='all';S.unit='all';S.search='';S.index=0;S.page=0;S.showMeaning=false;render(true);return}
 if(b.dataset.view){S.view=b.dataset.view;S.index=0;S.page=0;S.showMeaning=false;render();return}
 if(b.dataset.open){const c=D.find(c=>c.id===b.dataset.open);if(!c)return;S.group=c.kind;S.topic='all';S.unit='all';S.search='';S.index=D.filter(x=>x.kind===S.group).findIndex(x=>x.id===c.id);S.showMeaning=false;S.view='cards';render(true);$('#vocab-content').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(b.dataset.known){S.known[b.dataset.known]=!S.known[b.dataset.known];render();return}
 if(b.hasAttribute('data-go')){S.index+=Number(b.dataset.go);S.showMeaning=false;render();return}
 if(b.hasAttribute('data-reveal')){S.showMeaning=!S.showMeaning;render();return}
 if(b.hasAttribute('data-speak')){if('speechSynthesis' in window){window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(b.dataset.speak);t.lang='en-GB';t.rate=.85;window.speechSynthesis.speak(t)}return}
 if(b.hasAttribute('data-page')){S.page+=Number(b.dataset.page);render();return}
 if(b.hasAttribute('data-answer')){const id=b.dataset.answer;S.answers[id]=b.dataset.value;delete S.checked[id];render();return}
 if(b.hasAttribute('data-check')){const arr=filtered();arr.slice(S.page*12,S.page*12+12).forEach(c=>{if(S.answers[c.id])S.checked[c.id]=(S.answers[c.id]===c.id);else delete S.checked[c.id]});render();return}
 });
 $('#vocab-topic').addEventListener('change',e=>{S.topic=e.target.value;S.index=0;S.page=0;render()});$('#vocab-unit').addEventListener('change',e=>{S.unit=e.target.value;S.index=0;S.page=0;render()});$('#vocab-search').addEventListener('input',e=>{const pos=e.target.selectionStart;S.search=e.target.value;S.index=0;S.page=0;render();const field=$('#vocab-search');field.focus();field.setSelectionRange(pos,pos)});
 render(true);
})();
