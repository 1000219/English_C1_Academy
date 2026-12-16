'use strict';
(()=>{
const D=window.C1_EXAM_PRACTICE;
if(!D)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=v=>String(v??'').normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").trim().replace(/\s+/g,' ').replace(/[.!?]+$/,'');
const keyOf=(s,q)=>s.id+':'+q.id;
const getTest=id=>D.tests.find(t=>t.id===id);
const sectionsOf=(t,scope)=>t.sections.filter(s=>scope==='all'||s.id===scope);
const isCorrect=(q,value)=>q.answer.some(a=>normalize(a)===normalize(value));
function evaluate(test,scope,answers={}){
 const bySection=sectionsOf(test,scope).map(s=>{
 const items=s.questions.map(q=>({key:keyOf(s,q),topic:q.topic,value:answers[keyOf(s,q)]||'',correct:isCorrect(q,answers[keyOf(s,q)]||'')}));
 return {id:s.id,title:s.title,score:items.filter(i=>i.correct).length,total:items.length,items};
 });
 return {score:bySection.reduce((n,s)=>n+s.score,0),total:bySection.reduce((n,s)=>n+s.total,0),bySection};
}
const durationFor=(scope,choice)=>choice==='unlimited'?0:Math.ceil(({all:45,reading:12,use:20,listening:13}[scope]||45)*(choice==='extended'?1.5:1));
window.C1_EXAM_ENGINE={normalize,evaluate,isCorrect,durationFor};
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id);
const STORE='english-c1-exam-practice-v1';
const empty=()=>({session:null,history:[],drafts:{},productions:[],externalHistory:[]});
let storage=empty(),storageAvailable=true,timer=null,prodTimer=null,prodId=null;
try{const saved=JSON.parse(localStorage.getItem(STORE)||'null');if(saved&&Array.isArray(saved.history)&&Array.isArray(saved.productions)&&saved.drafts&&typeof saved.drafts==='object')storage=saved;}catch(_){storageAvailable=false;}
if(!Array.isArray(storage.externalHistory))storage.externalHistory=[];
function status(msg){const o=$('storage-status');o.hidden=!msg;o.textContent=msg;}
function save(){try{localStorage.setItem(STORE,JSON.stringify(storage));storageAvailable=true;status('');}catch(_){storageAvailable=false;status('No se puede guardar en este navegador. Puedes practicar durante esta sesión y exportar el historial antes de cerrar.');}}
if(!storageAvailable)status('No se puede acceder al almacenamiento local. Los resultados pueden perderse al cerrar el navegador.');
const now=()=>Date.now(),uid=()=>String(now())+'-'+Math.random().toString(36).slice(2,10);
const pct=(a,b)=>b?Math.round(a/b*100):0;
const fmtDate=ms=>new Date(ms).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'});
const fmtTime=ms=>{let s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
const modeLabel=m=>m==='exam'?'Examen':'Práctica';
const scopeLabel=(t,s)=>s==='all'?'Mini Mock':sectionsOf(t,s)[0]?.title||s;
const paragraphs=s=>String(s||'').split(/\n\s*\n/).filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('');
$('test-cards').innerHTML=D.tests.map(t=>'<article class="exam-card"><h3 lang="en">'+esc(t.title)+'</h3><p>'+esc(t.subtitle)+'</p><p class="small">24 preguntas: 6 Reading · 12 Use of English · 6 Listening</p><button class="exam-btn secondary" type="button" data-select-test="'+esc(t.id)+'">Elegir este modelo</button></article>').join('');
$('test-choice').innerHTML=D.tests.map(t=>'<option value="'+esc(t.id)+'">'+esc(t.title)+'</option>').join('');
function mode(){return document.querySelector('input[name="exam-mode"]:checked')?.value||'practice';}
function updateTimeChoice(){
 const exam=mode()==='exam';$('time-options').hidden=!exam;
 const mins=durationFor($('scope-choice').value,$('time-choice').value);
 $('duration-hint').textContent=mins?'Duración: '+mins+' minutos. El intento se corrige al terminar el tiempo.':'Puedes entregar cuando quieras.';
}
$('launch-form').addEventListener('change',updateTimeChoice);
function updateResumeHint(){const s=storage.session&&!storage.session.completed?storage.session:null;$('resume-hint').textContent=s?'Hay un intento en curso. Puedes continuarlo en el panel inferior. Empezar otro lo sustituirá.':'';}
function launch(e){
 e.preventDefault();
 if(storage.session&&!storage.session.completed&&!confirm('Hay un intento pendiente. ¿Quieres sustituirlo por uno nuevo?'))return;
 const t=getTest($('test-choice').value),scope=$('scope-choice').value,m=mode();
 if(!t||!sectionsOf(t,scope).length)return;
 const mins=m==='exam'?durationFor(scope,$('time-choice').value):0;
 storage.session={id:uid(),testId:t.id,scope,mode:m,start:now(),deadline:mins?now()+mins*60000:null,answers:{},checked:{},completed:false};
 save();renderAttempt(true);
}
$('launch-form').onsubmit=launch;
function scoreMarkup(stats){
 return '<div class="exam-result" aria-label="Resultado"><p class="exam-score">'+stats.score+' / '+stats.total+' · '+pct(stats.score,stats.total)+'%</p><p>Aciertos en esta práctica. No equivale a una calificación oficial ni a una estimación del nivel completo.</p><div class="exam-prog-grid">'+stats.bySection.map(s=>'<div class="exam-stat"><p>'+esc(s.title)+'</p><strong>'+s.score+'/'+s.total+'</strong><p>'+pct(s.score,s.total)+'% de aciertos</p></div>').join('')+'</div></div>';
}
function feedback(q,s,value){
 const correct=isCorrect(q,value),none=!String(value||'').trim();
 return '<div class="exam-feedback '+(correct?'correct':'incorrect')+'"><strong>'+ (correct?'✓ Correcto':none?'Sin responder':'Revisar respuesta')+'</strong><p>Tu respuesta: <span lang="en">'+esc(value||'—')+'</span></p><p><strong>Respuesta esperada:</strong> <span lang="en">'+q.answer.map(esc).join(' / ')+'</span></p><p>'+esc(q.why)+'</p><p><strong>Traducción:</strong> '+esc(q.es)+'</p></div>';
}
function questionMarkup(s,q,i,a){
 const key=keyOf(s,q),value=a.answers[key]||'',fid='q-'+s.id+'-'+q.id,done=a.completed,checked=a.checked[key],show=done||checked;
 const title=(i+1)+'. '+q.topic;
 const controls=q.options?'<fieldset '+(done?'disabled':'')+'><legend class="q-prompt" lang="en">'+esc(q.prompt)+'</legend>'+q.options.map((x,j)=>'<label class="exam-opt"><input type="radio" name="'+esc(key)+'" data-q="'+esc(key)+'" value="'+esc(x)+'" '+(value===x?'checked':'')+' '+(done?'disabled':'')+'><span lang="en"><strong>'+String.fromCharCode(65+j)+'.</strong> '+esc(x)+'</span></label>').join('')+'</fieldset>':'<label class="q-prompt" lang="en" for="'+fid+'-input">'+esc(q.prompt)+'</label><input id="'+fid+'-input" type="text" lang="en" data-q="'+esc(key)+'" autocomplete="off" spellcheck="false" value="'+esc(value)+'" '+(done?'disabled':'')+'>';
 return '<article class="exam-question" id="'+fid+'"><h4>'+esc(title)+'</h4>'+controls+(a.mode==='practice'&&!done?'<p><button type="button" class="exam-btn secondary" data-check="'+esc(key)+'">Comprobar pregunta '+(i+1)+'</button></p>':'')+'<div id="feedback-'+fid+'" role="status" aria-live="polite">'+(show?feedback(q,s,value):'')+'</div></article>';
}
function translationMarkup(s,a){
 if(!s.translation)return '';
 const available=a.mode==='practice'||a.completed;
 return available?'<details class="exam-translations"><summary>'+(s.transcript?'Transcripción del audio y traducción al español':'Traducción del texto al español')+'</summary>'+(s.transcript?'<div class="exam-passage" lang="en">'+paragraphs(s.transcript)+'</div>':'')+'<div class="exam-passage" lang="es">'+paragraphs(s.translation)+'</div><p class="small">Traducción didáctica de un texto original de esta práctica.</p></details>':'<p class="small">La traducción'+(s.transcript?' y la transcripción':'')+' estarán disponibles al entregar el examen.</p>';
}
function renderAttempt(focus=false){
 clearInterval(timer);timer=null;
 const a=storage.session,area=$('attempt-area');updateResumeHint();
 if(!a){area.hidden=true;return;}
 const t=getTest(a.testId);
 if(!t||!sectionsOf(t,a.scope).length){storage.session=null;save();area.hidden=true;return;}
 area.hidden=false;
 const secs=sectionsOf(t,a.scope),total=secs.reduce((n,s)=>n+s.questions.length,0),done=a.completed;
 const heading='<h2 id="attempt-title" tabindex="-1" lang="en">'+esc(t.title)+'</h2><p>'+esc(modeLabel(a.mode))+' · '+esc(scopeLabel(t,a.scope))+' · '+total+' preguntas</p>';
 const toolbar=done?scoreMarkup(evaluate(t,a.scope,a.answers)):'<div class="exam-toolbar"><strong id="answer-count">0 / '+total+' respondidas</strong>'+(a.deadline?'<span>Tiempo restante: <strong id="exam-timer" role="timer" aria-label="Tiempo restante"></strong></span>':'<span>Sin límite de tiempo</span>')+'<nav aria-label="Saltar a una destreza">'+secs.map(s=>'<a href="compartido/exam-practice.html#section-'+s.id+'">'+esc(s.title)+'</a>').join('')+'</nav><button type="button" class="exam-btn" id="submit-exam">Entregar y corregir</button></div><p class="small" id="attempt-hint" role="status"></p>';
 const sect=secs.map(s=>'<section class="exam-card" id="section-'+s.id+'"><h3 lang="en">'+esc(s.title)+'</h3><p lang="en">'+esc(s.description)+'</p>'+(s.passage?'<div class="exam-passage" lang="en">'+paragraphs(s.passage)+'</div>':'')+(s.audio?'<p><strong>Audio original de esta práctica · voz sintética</strong></p><audio class="exam-audio" controls preload="metadata" src="'+esc(s.audio)+'" aria-label="Audio de Listening"><a href="'+esc(s.audio)+'">Descargar audio</a></audio><p class="small">Para aproximarte al examen, realiza dos escuchas; el reproductor no limita las repeticiones.</p>':'')+translationMarkup(s,a)+s.questions.map((q,i)=>questionMarkup(s,q,i,a)).join('')+'</section>').join('');
 area.innerHTML='<div class="exam-card">'+heading+toolbar+'</div>'+sect+(done?'<div class="exam-card"><p>Resultado guardado en Mi progreso.</p><button type="button" id="close-attempt" class="exam-btn secondary">Cerrar revisión</button> <a class="exam-btn secondary" href="compartido/exam-practice.html#my-progress">Ver historial</a></div>':'<div class="exam-card"><button type="button" id="submit-bottom" class="exam-btn">Entregar y corregir</button> <button type="button" class="exam-btn secondary" id="cancel-attempt">Cancelar intento</button></div>');
 if(!done){
 $('submit-exam').onclick=()=>finish(false);$('submit-bottom').onclick=()=>finish(false);
 $('cancel-attempt').onclick=()=>{if(confirm('¿Cancelar el intento sin guardar una calificación?')){storage.session=null;save();renderAttempt();$('test-choice').focus();}};
 const count=()=>{const n=secs.reduce((sum,s)=>sum+s.questions.filter(q=>String(a.answers[keyOf(s,q)]||'').trim()).length,0);$('answer-count').textContent=n+' / '+total+' respondidas';};
 const inputAnswer=e=>{
 const x=e.target,key=x.dataset.q;if(!key||x.type==='radio'&&!x.checked)return;
 const [sid,qid]=key.split(':'),s=secs.find(v=>v.id===sid),q=s?.questions.find(v=>v.id===qid);if(!q)return;
 a.answers[key]=x.value;
 if(a.checked[key]){delete a.checked[key];const f=$('feedback-q-'+sid+'-'+qid);if(f)f.innerHTML='';}
 save();count();
 };
 area.oninput=e=>{if(e.target.type==='text')inputAnswer(e);};area.onchange=e=>{if(e.target.type==='radio')inputAnswer(e);};
 area.onclick=e=>{
 const b=e.target.closest('button[data-check]');if(!b)return;
 const [sid,qid]=b.dataset.check.split(':'),s=secs.find(v=>v.id===sid),q=s?.questions.find(v=>v.id===qid);if(!q)return;
 a.checked[b.dataset.check]=true;save();$('feedback-q-'+sid+'-'+qid).innerHTML=feedback(q,s,a.answers[b.dataset.check]||'');
 };
 count();
 if(a.deadline){const tick=()=>{const remain=a.deadline-now();if(remain<=0){finish(true);return;}const o=$('exam-timer');if(o)o.textContent=fmtTime(remain);};if(a.deadline<=now()){finish(true);return;}tick();timer=setInterval(tick,1000);}
 }else{
 area.onclick=null;area.oninput=null;area.onchange=null;
 $('close-attempt').onclick=()=>{storage.session=null;save();renderAttempt();$('test-choice').focus();};
 }
 if(focus){$('attempt-title').focus();$('attempt-title').scrollIntoView({block:'start'});}
}
function finish(auto){
 const a=storage.session;if(!a||a.completed)return;
 if(!auto&&!confirm('¿Entregar este intento? Las preguntas sin responder contarán como incorrectas.'))return;
 clearInterval(timer);timer=null;
 a.completed=true;a.end=now();a.timedOut=auto===true;
 const stats=evaluate(getTest(a.testId),a.scope,a.answers);
 if(!storage.history.some(h=>h.id===a.id))storage.history.push({...a,stats,checked:{}});
 save();renderAttempt(true);renderHistory();
 if(auto)status(storageAvailable?'Tiempo agotado. Se ha corregido el intento y guardado el resultado.':'Tiempo agotado. Se ha corregido el intento, pero no se ha podido guardar de forma persistente.');
}
function renderHistory(){
 const h=storage.history.slice().reverse(),p=storage.productions.slice().reverse();
 const scores={};
 for(const a of h){for(const s of a.stats?.bySection||[]){const x=scores[s.id]||(scores[s.id]={title:s.title,score:0,total:0});x.score+=s.score;x.total+=s.total;}}
 const errors={};
 for(const a of h)for(const s of a.stats?.bySection||[])for(const q of s.items||[])if(!q.correct&&q.value)errors[q.topic]=(errors[q.topic]||0)+1;
 const top=Object.entries(errors).sort((a,b)=>b[1]-a[1]).slice(0,8);
 $('history-area').innerHTML='<div class="exam-prog-grid"><div class="exam-stat"><p>Intentos corregidos</p><strong>'+h.length+'</strong></div>'+Object.values(scores).map(s=>'<div class="exam-stat"><p>'+esc(s.title)+' · aciertos acumulados</p><strong>'+pct(s.score,s.total)+'%</strong><p>'+s.score+' de '+s.total+' preguntas</p></div>').join('')+'<div class="exam-stat"><p>Producciones autoevaluadas</p><strong>'+p.length+'</strong></div></div>'+ 
 '<div class="exam-card"><h3>Historial de pruebas</h3>'+(h.length?'<div class="exam-table-wrap"><table class="exam-table"><caption>Intentos, del más reciente al más antiguo</caption><thead><tr><th>Fecha</th><th>Prueba</th><th>Modo</th><th>Resultado</th><th>Revisión</th></tr></thead><tbody>'+h.map(a=>{const t=getTest(a.testId);return '<tr><td>'+esc(fmtDate(a.end))+'</td><td>'+esc(t?.title||a.testId)+'<br>'+esc(t?scopeLabel(t,a.scope):a.scope)+'</td><td>'+esc(modeLabel(a.mode))+(a.timedOut?' · tiempo agotado':'')+'</td><td>'+a.stats.score+'/'+a.stats.total+' ('+pct(a.stats.score,a.stats.total)+'%)</td><td><button class="exam-btn secondary" type="button" data-review="'+esc(a.id)+'" aria-label="Revisar intento del '+esc(fmtDate(a.end))+'">Revisar</button></td></tr>'}).join('')+'</tbody></table></div>':'<p>Todavía no has entregado ninguna prueba.</p>')+'</div>'+
 '<div class="exam-card"><h3>Errores frecuentes</h3>'+(top.length?'<ul>'+top.map(([k,v])=>'<li>'+esc(k)+': '+v+' '+(v===1?'error':'errores')+'</li>').join('')+'</ul><p class="small">Se contabilizan las respuestas incorrectas; se excluyen las preguntas en blanco. La revisión de cada intento muestra la explicación.</p>':'<p>Completa pruebas para identificar los tipos de pregunta que necesitas reforzar.</p>')+'</div>'+
 '<div class="exam-card"><h3>Writing, Speaking y mediación</h3>'+(p.length?'<ul>'+p.map(x=>'<li>'+esc(fmtDate(x.end))+' · '+esc(x.name)+' · Autoevaluación: '+x.checked.length+'/'+x.total+' criterios <button type="button" class="exam-btn secondary" data-review-production="'+esc(x.id)+'">Ver trabajo</button></li>').join('')+'</ul>':'<p>Todavía no has guardado autoevaluaciones.</p>')+'</div>'+
 '<div class="exam-card"><h3>Resultados de exámenes externos · registro manual</h3><p class="small">Los sitios externos no comparten sus notas automáticamente. Introduce los puntos que muestra tu prueba, sin convertir la nota a una escala oficial.</p><form id="external-result-form" class="exam-settings"><div><label for="external-platform">Plataforma</label><select required id="external-platform">'+D.links.map((x,i)=>'<option value="'+i+'">'+esc(x.name)+'</option>').join('')+'</select></div><div><label for="external-skill">Destreza</label><select id="external-skill"><option>Simulacro completo</option><option>Reading</option><option>Use of English</option><option>Listening</option><option>Writing</option><option>Speaking</option><option>Mediación</option></select></div><div><label for="external-points">Puntos obtenidos</label><input id="external-points" type="number" min="0" max="10000" step="any" required></div><div><label for="external-max">Puntos posibles</label><input id="external-max" type="number" min="0.01" max="10000" step="any" required></div><div><button class="exam-btn" type="submit">Guardar resultado externo</button><p id="external-result-status" role="status"></p></div></form>'+(storage.externalHistory.length?'<div class="exam-table-wrap"><table class="exam-table"><caption>Resultados externos anotados</caption><thead><tr><th>Fecha</th><th>Plataforma</th><th>Destreza</th><th>Puntos</th></tr></thead><tbody>'+storage.externalHistory.slice().reverse().map(x=>'<tr><td>'+esc(fmtDate(x.end))+'</td><td>'+esc(x.platform)+'</td><td>'+esc(x.skill)+'</td><td>'+esc(x.points)+' / '+esc(x.max)+' ('+pct(x.points,x.max)+'%)</td></tr>').join('')+'</tbody></table></div>':'<p>Aún no hay resultados externos anotados.</p>')+'</div>'+
 '<div class="exam-card"><button type="button" class="exam-btn secondary" id="export-history">Exportar resultados (JSON)</button> <button type="button" class="exam-btn secondary" id="clear-history">Borrar historial</button><p class="small">El archivo exportado incluye intentos, respuestas y producciones guardadas. Si cambias de navegador, conserva una copia.</p></div>';
 $('external-result-form').onsubmit=e=>{e.preventDefault();const p=Number($('external-points').value),m=Number($('external-max').value),name=D.links[Number($('external-platform').value)]?.name;if(!name||!Number.isFinite(p)||!Number.isFinite(m)||p<0||m<=0||p>m){$('external-result-status').textContent='Comprueba que los puntos obtenidos estén entre 0 y los puntos posibles.';return;}storage.externalHistory.push({end:now(),platform:name,skill:$('external-skill').value,points:p,max:m});save();renderHistory();$('external-result-status').textContent='Resultado externo guardado.';};
 $('history-area').onclick=e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.review){const a=storage.history.find(x=>x.id===btn.dataset.review);if(!a)return;if(storage.session&&!storage.session.completed&&!confirm('¿Sustituir el intento actual por esta revisión?'))return;storage.session={...a,completed:true,checked:{}};save();renderAttempt(true);}
 if(btn.dataset.reviewProduction){const a=storage.productions.find(x=>x.id===btn.dataset.reviewProduction);if(a){openProduction(a.taskId,a);}}
 if(btn.id==='export-history'){const file=new Blob([JSON.stringify({history:storage.history,productions:storage.productions,drafts:storage.drafts,externalHistory:storage.externalHistory},null,2)],{type:'application/json'});const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download='English-C1-Exam-Progress.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 if(btn.id==='clear-history'&&confirm('¿Borrar todos los intentos corregidos, autoevaluaciones y resultados externos? Los borradores y el intento actual se mantienen.')){storage.history=[];storage.productions=[];storage.externalHistory=[];save();renderHistory();}
 };
}
const allTasks=[...D.writing.map(x=>({...x,group:'writing'})),...D.speaking.map(x=>({...x,group:'speaking'})),...D.mediation.map(x=>({...x,group:'mediation'}))];
const groups=[['writing','Writing','Essay, report, proposal, review y correo formal.'],['speaking','Speaking','Cuatro partes con temporizador orientativo y pautas de autoevaluación.'],['mediation','Mediación EOI','Dos tareas propias de mediación escrita y oral.']];
$('production-cards').innerHTML=groups.map(([id,title,desc])=>'<article class="exam-card"><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p><div class="exam-production-nav">'+allTasks.filter(t=>t.group===id).map(t=>'<button class="exam-action" type="button" data-production="'+esc(t.id)+'">'+esc(t.name)+'</button>').join('')+'</div></article>').join('');
function openProduction(id,previous=null){
 clearInterval(prodTimer);prodTimer=null;prodId=id;
 const task=allTasks.find(t=>t.id===id);if(!task)return;
 const isOral=Boolean(task.seconds),draft=previous?{text:previous.text,checked:previous.checked.slice()}:storage.drafts[id]||{text:'',checked:[]};
 if(previous)storage.drafts[id]={...draft};
 const area=$('production-area');area.hidden=false;
 area.innerHTML='<div class="exam-card"><h3 id="production-task-title" tabindex="-1">'+esc(task.name)+'</h3>'+(previous?'<p class="small">Trabajo guardado el '+esc(fmtDate(previous.end))+'. Puedes revisarlo y guardar una nueva autoevaluación.</p>':'')+'<p class="exam-passage" lang="en">'+esc(task.prompt)+'</p><details class="exam-translations"><summary>Consigna en español</summary><p>'+esc(task.es)+'</p></details>'+(task.source?'<div class="exam-passage exam-source"><strong>Documento de partida</strong><p lang="es">'+esc(task.source)+'</p></div>':'')+(isOral?'<div class="exam-toolbar"><strong id="production-timer" role="timer"> '+fmtTime(task.seconds*1000)+'</strong><button class="exam-btn" type="button" id="start-production">Empezar / reiniciar tiempo</button><button class="exam-btn secondary" type="button" id="pause-production">Detener</button></div><p class="small">Practica en voz alta. El temporizador no graba ni evalúa tu voz.</p>':'<p class="small">'+(task.group==='writing'?'Extensión orientativa C1 Advanced: 220–260 palabras.':'Extensión orientativa: 120–150 palabras.')+'</p>')+'<label for="production-draft">'+(isOral?'Notas de tu intervención':'Tu texto en inglés')+'</label><textarea id="production-draft" lang="en" spellcheck="false">'+esc(draft.text||'')+'</textarea><div class="exam-draft-meta"><span id="word-count"></span><span class="small">Borrador guardado localmente.</span></div><details class="exam-translations"><summary>Guía de preparación</summary><ul lang="en">'+task.guide.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details><fieldset><legend>Autoevaluación (sin corrección automática)</legend>'+task.criteria.map((x,i)=>'<label class="exam-criterion"><input type="checkbox" data-criterion="'+i+'" '+(draft.checked.includes(i)?'checked':'')+'> <span>'+esc(x)+'</span></label>').join('')+'</fieldset><p><button type="button" class="exam-btn" id="save-production">Guardar autoevaluación</button> <button class="exam-btn secondary" type="button" id="close-production">Cerrar</button></p><p role="status" id="production-status"></p></div>';
 const saveDraft=()=>{const text=$('production-draft').value,checked=Array.from(area.querySelectorAll('[data-criterion]:checked')).map(x=>Number(x.dataset.criterion));storage.drafts[id]={text,checked};$('word-count').textContent=(text.trim()?text.trim().split(/\s+/).length:0)+' palabras';save();}; 
 $('production-draft').oninput=saveDraft;area.onchange=e=>{if(e.target.matches('[data-criterion]'))saveDraft();};
 const initText=$('production-draft').value;$('word-count').textContent=(initText.trim()?initText.trim().split(/\s+/).length:0)+' palabras';
 $('save-production').onclick=()=>{saveDraft();const draft=storage.drafts[id];if(!draft.text.trim()&&!draft.checked.length){$('production-status').textContent='Escribe una nota o marca algún criterio antes de guardar.';return;}storage.productions.push({id:uid(),taskId:id,name:task.name,text:draft.text,checked:draft.checked.slice(),total:task.criteria.length,end:now()});save();renderHistory();$('production-status').textContent='Autoevaluación guardada en Mi progreso.';};
 $('close-production').onclick=()=>{saveDraft();clearInterval(prodTimer);prodTimer=null;area.hidden=true;document.querySelector('[data-production="'+id+'"]')?.focus();};
 if(isOral){
 $('start-production').onclick=()=>{clearInterval(prodTimer);const end=now()+task.seconds*1000;const tick=()=>{const ms=end-now();$('production-timer').textContent=fmtTime(ms);if(ms<=0){clearInterval(prodTimer);prodTimer=null;$('production-status').textContent='Tiempo orientativo finalizado.';}};tick();prodTimer=setInterval(tick,1000);};
 $('pause-production').onclick=()=>{clearInterval(prodTimer);prodTimer=null;$('production-status').textContent='Temporizador detenido.';};
 }
 $('production-task-title').focus();$('production-task-title').scrollIntoView({block:'start'});
}
$('test-cards').onclick=e=>{const b=e.target.closest('[data-select-test]');if(b){$('test-choice').value=b.dataset.selectTest;$('test-choice').focus();}};
$('production-cards').onclick=e=>{const b=e.target.closest('[data-production]');if(b)openProduction(b.dataset.production);};
updateTimeChoice();renderHistory();renderAttempt();
})();
