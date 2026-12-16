'use strict';
(()=>{
const d=window.C1_UNIT_RESOURCES;if(!d)return;
const $=s=>document.querySelector(s), E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='english_c1_unit_resources_v443',size=8,sections=[...new Set(d.cards.map(c=>c.section))];let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{};saved[d.number]||={known:{}};let known=saved[d.number].known||{};let category=sections[0],block=0,index=0,mode='cards',reveal=false,answer=null;
const save=()=>{saved[d.number].known=known;try{localStorage.setItem(key,JSON.stringify(saved))}catch{}};
const all=()=>d.cards.filter(c=>c.section===category), subset=()=>all().slice(block*size,block*size+size);
const action=(id,label,disabled=false)=>'<button type="button" data-action="'+id+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
function deckChoices(){ $('#deck-choices').innerHTML=sections.map((s,i)=>'<button type="button" data-category="'+i+'" aria-pressed="'+(s===category)+'"><strong>'+E(s)+'</strong><span>'+d.cards.filter(c=>c.section===s&&known[c.id]).length+'/'+d.cards.filter(c=>c.section===s).length+' recordadas</span></button>').join(''); }
function htmlCard(c){return '<div class="study-card-term"><h3 lang="en">'+E(c.term)+'</h3><button type="button" data-say>Escuchar pronunciación</button></div><div class="study-answer" '+(reveal?'':'hidden')+'><p><strong>'+E(c.meaning)+'</strong></p><p lang="en">'+E(c.example)+'</p>'+(c.usage?'<p>'+E(c.usage)+'</p>':'')+'<p class="small muted">'+E(c.origin)+'</p></div><div class="study-actions">'+action('reveal',reveal?'Ocultar respuesta':'Mostrar respuesta')+'<button type="button" data-action="known" aria-pressed="'+!!known[c.id]+'">'+(known[c.id]?'✓ Recordada':'Marcar recordada')+'</button></div>'}
function quiz(c){let candidates=all().filter(x=>x.id!==c.id&&x.meaning!==c.meaning);let uniq=[...new Map(candidates.map(x=>[x.meaning,x])).values()];const options=[c,...uniq.slice(0,3)];const shift=(block*size+index)%options.length;const arr=options.slice(shift).concat(options.slice(0,shift));return '<h3>¿Qué significa <span lang="en">'+E(c.term)+'</span>?</h3><div class="unit-quiz-options" role="group" aria-label="Elige una respuesta">'+arr.map(x=>'<button type="button" data-answer="'+E(x.id)+'" aria-pressed="'+(answer===x.id)+'" '+(answer!==null?'disabled':'')+'>'+E(x.meaning)+'</button>').join('')+'</div><p role="status">'+(answer===null?'':answer===c.id?'Correcto.':'La respuesta correcta es: '+E(c.meaning))+'</p>'+(answer!==null?'<p lang="en">'+E(c.example)+'</p>':'');}
function render(refresh=false){
 const a=all(),b=subset(),c=b[Math.min(index,b.length-1)];if(!c)return;
 if(refresh)deckChoices();else document.querySelectorAll('[data-category]').forEach((el,i)=>{el.setAttribute('aria-pressed',String(sections[i]===category));el.querySelector('span').textContent=d.cards.filter(c=>c.section===sections[i]&&known[c.id]).length+'/'+d.cards.filter(c=>c.section===sections[i]).length+' recordadas';});
 $('#deck-title').textContent=category;
 $('#deck-stats').textContent=d.cards.filter(c=>known[c.id]).length+' de '+d.cards.length+' tarjetas recordadas en Unit '+d.number+' · '+a.length+' en esta categoría';
 $('#deck-block').innerHTML=Array.from({length:Math.ceil(a.length/size)},(_,i)=>'<option value="'+i+'">Tarjetas '+(i*size+1)+'–'+Math.min((i+1)*size,a.length)+'</option>').join('');
 $('#deck-block').value=block;
 document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.mode===mode)));
 const nav='<div class="study-card-nav">'+action('prev','← Anterior',index===0)+'<span aria-live="polite">Tarjeta '+(index+1)+' de '+b.length+'</span>'+action('next','Siguiente →',index>=b.length-1)+'</div>';
 $('#deck-content').innerHTML=mode==='list'?'<ul class="study-list">'+b.map(x=>'<li><strong lang="en">'+E(x.term)+'</strong><span>'+E(x.meaning)+'</span><span lang="en">'+E(x.example)+'</span>'+(x.usage?'<span>'+E(x.usage)+'</span>':'')+'<small>'+E(x.origin)+'</small></li>').join('')+'</ul>':nav+'<article class="study-card-inner">'+(mode==='quiz'?quiz(c):htmlCard(c))+'</article>';
}
$('#unit-theme').textContent=d.theme;
$('#grammar-links').innerHTML='<h3>Gramática de la unidad</h3><ul>'+d.topics.map(t=>'<li><a href="compartido/estudio.html?unit='+d.number+'&amp;tab=grammar#grammar-'+E(t.id)+'">'+E(t.title)+'</a> · '+E(t.desc)+'</li>').join('')+'</ul>';
const specific=[...new Map(d.topics.filter(t=>t.external).map(t=>[t.external[1],t.external])).values()];
$('#specific-external').innerHTML=specific.length?'<h3>Para los temas de esta unidad</h3><ul>'+specific.map(([label,url])=>'<li><a href="'+E(url)+'" target="_blank" rel="noopener noreferrer">'+E(label)+' (nueva pestaña)</a></li>').join('')+'</ul>':'<p>No hay un enlace específico registrado para los temas de esta unidad. Puedes ampliar con los recursos generales de abajo.</p>';
const enrichment=window.C1_STUDY_UNIT?.topics||[];
if(enrichment.length&&window.C1_GRAMMAR_ENRICHMENT){
 $('#specific-external').innerHTML='<h3>Inglés para Perezosos · por tema de Grammar</h3><p>Selección de vídeos, explicaciones y fichas originales. Los recursos de repaso B2 ayudan a consolidar estructuras antes de practicar C1. Los enlaces se abren fuera de la aplicación.</p>'+enrichment.map(t=>window.C1_GRAMMAR_ENRICHMENT.render(t,true)).join('')+$('#specific-external').innerHTML;
}
const additionalGeneral=[{title:'Inglés para Perezosos · ejercicios y apuntes gratuitos',url:'https://www.inglesparaperezosos.com/ejercicios/'},{title:'Inglés para Perezosos · recursos del examen C1',url:'https://www.inglesparaperezosos.com/c1-advanced/'},{title:'Inglés para Perezosos · canal de YouTube',url:'https://www.youtube.com/@inglesparaperezosos'}];
$('#general-external').innerHTML=[...new Map(d.external.concat(additionalGeneral).map(r=>[r.url,r])).values()].map(r=>'<li><a href="'+E(r.url)+'" target="_blank" rel="noopener noreferrer">'+E(r.title)+' (nueva pestaña)</a></li>').join('');
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;const c=subset()[index];if(b.hasAttribute('data-category')){category=sections[+b.dataset.category];block=index=0;reveal=false;answer=null;render();$('#deck-title').focus();return}if(b.dataset.mode){mode=b.dataset.mode;index=0;reveal=false;answer=null;render();return}if(b.hasAttribute('data-say')){if('speechSynthesis' in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(c.term);u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)}return}if(b.dataset.answer){answer=b.dataset.answer;if(answer===c.id){known[c.id]=true;save()}render();$('#deck-content [role=status]')?.setAttribute('tabindex','-1');$('#deck-content [role=status]')?.focus();return}
let a=b.dataset.action;if(!a)return;if(a==='prev')index--;if(a==='next')index++;if(a==='prev'||a==='next'){reveal=false;answer=null}if(a==='reveal')reveal=!reveal;if(a==='known'){known[c.id]=!known[c.id];save()}render();const same=$('[data-action="'+a+'"]');if(same&&!same.disabled)same.focus();else $('#deck-title').focus();});
$('#deck-block').addEventListener('change',e=>{block=+e.target.value;index=0;reveal=false;answer=null;render();});
try{document.documentElement.dataset.theme=localStorage.getItem('english_c1_academy_theme')||'light';const scale=Number(localStorage.getItem('english_c1_academy_font_scale')||1);if(Number.isFinite(scale)&&scale>=.9&&scale<=1.7)document.documentElement.style.fontSize=16*scale+'px'}catch{}
render(true);
})();
