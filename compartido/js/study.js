'use strict';
(()=>{
const D=window.C1_STUDY, $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=v=>String(v??'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?;:,]+$/,'').replace(/\s+/g,' ').trim();
const get=(k,f='')=>{try{return localStorage.getItem('c1study447-'+k)??f}catch{return f}};
const set=(k,v)=>{try{localStorage.setItem('c1study447-'+k,v);return true}catch{return false}};
const params=new URLSearchParams(location.search);
const candidate=Number(params.get('unit'));let unit=Number.isInteger(candidate)&&candidate>=1&&candidate<=12?candidate:1, tab=params.get('tab')||'grammar';
const areas={grammar:'Profesor de Grammar',writing:'Ready for Writing',vocab:'Vocabulary lab',shadow:'Shadowing',speaking:'Speaking lab'};
if(!(tab in areas))tab='grammar';
const U=()=>D.units[unit-1], base=()=> 'unidades/'+String(unit).padStart(2,'0')+'/unit'+unit;
const fromLibrary=params.get('origin')==='library'||params.get('general')==='1';
const href=(t,n=unit)=>'compartido/estudio.html?unit='+n+'&tab='+t+(fromLibrary?'&origin=library':'')+(t==='shadow'&&tab==='shadow'&&Number(n)===unit&&params.get('general')==='1'?'&general=1':'');
const source=(p,book='SB')=>'<details class="source-details"><summary>'+esc(book)+' · página '+p.page+' · consultar material del libro</summary><a href="'+esc(p.image)+'" target="_blank" rel="noopener">Abrir página original a tamaño completo</a><img loading="lazy" src="'+esc(p.image)+'" alt="Página '+p.page+' del '+esc(book)+'; texto disponible debajo"><details><summary>Leer texto extraído de la página</summary><div class="source-text" lang="en" tabindex="0">'+esc(p.text)+'</div></details></details>';
const card=(title,body)=>'<section class="study-card"><h2>'+esc(title)+'</h2>'+body+'</section>';
const select=(id,items,val)=>'<select id="'+id+'">'+items.map(([k,t])=>'<option value="'+esc(k)+'"'+(String(k)===String(val)?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>';
const button=(id,label,primary=false)=>'<button type="button" id="'+id+'"'+(primary?' class="primary"':'')+'>'+esc(label)+'</button>';
const output=(id)=>'<div id="'+id+'" class="feedback" role="status" aria-live="polite"></div>';
const msg=(id,t,wrong=false)=>{const a=$(id);a.textContent=t;a.classList.toggle('wrong',wrong)};
function grammar(){
 const ts=D.topics.filter(t=>t.unit===unit);
 const panel=$('study-panel');
 panel.innerHTML=card('Aprende y aplica los contenidos de la unidad','<p>Ready for Grammar y Language focus del Student’s Book son la referencia. Los mapas, explicaciones y preguntas de práctica son material didáctico complementario. Consulta las páginas del libro y luego realiza sus ejercicios en la unidad.</p><p><a href="'+esc(U().docs[4].path)+'" target="_blank" rel="noopener">Abrir PDF de Grammar de esta unidad</a></p><div class="link-row"><a href="'+base()+'.html">Ejercicios interactivos de la unidad</a><a href="'+href('writing')+'">Aplica la gramática en Writing</a></div>')+ts.map((t,idx)=>{
 const qkey='grammar-'+unit+'-'+t.id;
 return '<div id="grammar-'+esc(t.id)+'" class="grammar-topic-anchor">'+card(t.title,'<p class="muted">'+esc(t.desc)+'</p><p><a class="btn secondary" href="'+esc(href('shadow'))+'&amp;grammar-topic='+encodeURIComponent(t.id)+'#grammar-shadowing">Practicar este tema con Shadowing →</a></p><h3>1. Esquema para comprender</h3><div class="study-grid">'+t.blocks.map(b=>'<div class="study-branch"><h3>'+esc(b.title)+'</h3><p>'+esc(b.explain)+'</p><p class="example" lang="en">'+esc(b.example)+'</p></div>').join('')+'</div><h3>2. Reglas y ejemplos contrastados</h3><ul>'+t.rules.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul><div class="study-grid">'+t.examples.map(([a,b])=>'<div class="study-branch"><strong lang="en">'+esc(a)+'</strong><p>'+esc(b)+'</p></div>').join('')+'</div>'+((window.C1_GRAMMAR_ENRICHMENT?.render(t))||'')+'<h3>3. Comprueba que lo entiendes</h3><p>Práctica complementaria original. Selecciona una opción y comprueba la explicación.</p><form id="quiz-'+idx+'">'+t.quiz.map((q,i)=>'<fieldset><legend lang="en">'+(i+1)+'. '+esc(q.prompt)+'</legend>'+q.options.map((o,j)=>'<label lang="en"><input type="radio" name="q'+i+'" value="'+j+'" '+(get(qkey+'-'+i)===String(j)?'checked':'')+'> '+esc(o)+'</label>').join('')+output('feedback-'+idx+'-'+i)+'</fieldset>').join('')+'<div class="study-actions"><button class="primary" type="submit">Comprobar respuestas</button>'+button('reset-'+idx,'Repetir')+'</div>'+output('score-'+idx)+'</form><h3>4. Consulta el libro</h3>'+t.sourcePages.map(p=>source(p)).join('')+(t.external?'<p><a href="'+esc(t.external[1])+'" target="_blank" rel="noopener">'+esc(t.external[0])+' (recurso externo de ampliación)</a></p>':'')+'<h3>5. Aplica la regla</h3><p>Escribe tres frases sobre '+esc(U().theme)+': una que use la primera estructura, otra que contraste dos posibilidades y una tercera que puedas utilizar en un texto o al hablar. Comprueba el patrón y el significado con la explicación.</p><label for="grammar-note-'+idx+'">Mis ejemplos</label><textarea id="grammar-note-'+idx+'" lang="en">'+esc(get(qkey+'-notes'))+'</textarea>'+output('note-status-'+idx))+'</div>';
 }).join('');
 ts.forEach((t,idx)=>{
  const key='grammar-'+unit+'-'+t.id, form=$('quiz-'+idx);
  form.addEventListener('change',e=>{if(e.target.type==='radio')set(key+'-'+e.target.name.slice(1),e.target.value)});
  form.addEventListener('submit',e=>{e.preventDefault();let score=0,done=0;t.quiz.forEach((q,i)=>{const checked=form.querySelector('input[name=q'+i+']:checked');if(!checked){msg('feedback-'+idx+'-'+i,'Pendiente de responder.',true);return}done++;const ok=Number(checked.value)===q.answer;score+=ok;msg('feedback-'+idx+'-'+i,(ok?'Correcto. ':'Respuesta: '+q.options[q.answer]+'. ')+q.why,!ok)});msg('score-'+idx,score+' de '+t.quiz.length+' correctas · '+done+' respondidas');set(key+'-score',score)});
  $('reset-'+idx).onclick=()=>{form.reset();form.querySelectorAll('input').forEach(x=>x.checked=false);t.quiz.forEach((q,i)=>{set(key+'-'+i,'');msg('feedback-'+idx+'-'+i,'')});msg('score-'+idx,'')};
  $('grammar-note-'+idx).oninput=e=>msg('note-status-'+idx,set(key+'-notes',e.target.value)?'Guardado en este navegador.':'No se puede guardar en este navegador.');
 });
}
function promptFor(type){
 const [theme,a,b,project]=U().themeEn;
 const p={
 essay:'Your class has discussed ways of '+theme+'. Write an essay discussing two approaches: '+a+' and '+b+'. Explain which is more effective and why.',
 formal:'You have been invited to contribute to '+project+'. Write to the organiser explaining your interest, asking two relevant questions and suggesting an improvement.',
 informal:'A friend is interested in '+theme+'. Write an email describing your experience, recommending one approach and explaining what they should consider before getting involved.',
 proposal:'Your local organisation wants to make progress in '+theme+'. Write a proposal recommending two practical initiatives, explaining how each could help and prioritising one.',
 report:'Your organisation has recently completed '+project+'. Write a report describing the outcomes, evaluating strengths and weaknesses and recommending improvements. Use plausible details or your own experience.',
 review:'Your English-language magazine is collecting reviews of activities related to '+theme+'. Review a real or imagined '+project+', evaluate its strengths and limitations and recommend it to a specific audience.',
 application:'You would like to volunteer for '+project+'. Write a letter of application explaining your motivation, relevant skills and experience, and what you could contribute.'
 };
 return p[type];
}
function writing(){
 const u=U(), panel=$('study-panel'); const opts=Object.entries(D.formats).map(([k,f])=>[k,f.title]);
 panel.innerHTML=card('Ready for Writing · guía de examen','<p>Consulta los modelos del Student’s Book, organiza tus argumentos y prepara un borrador de 220–260 palabras. El simulador es de práctica personal, no una calificación oficial.</p><p><strong>Material de la unidad:</strong> '+u.writing.map(x=>esc(x.label+' · '+D.formats[x.type].title)).join(' · ')+'</p><div class="field-row"><div><label for="writing-type">Tipo de escrito</label>'+select('writing-type',opts,u.writing[0].type)+'</div><div><label for="writing-task">Actividad</label><select id="writing-task"></select></div></div>')+'<div id="writing-guide"></div>';
 function guide(){
  const type=$('writing-type').value, f=D.formats[type];const original=u.writing.filter(t=>t.type===type);
  $('writing-task').innerHTML='<option value="extra">Práctica complementaria · tema de la unidad</option>'+original.map((t,i)=>'<option value="'+i+'">'+esc(t.label+' · actividad del libro')+'</option>').join('');
  $('writing-task').onchange=draft;
  $('writing-guide').innerHTML=card('Mapa de estructura · '+f.title,'<p><strong>Registro:</strong> '+esc(f.register)+'</p><ol class="structure" lang="en">'+f.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><h3>Expresiones útiles</h3><ul lang="en">'+f.phrases.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul><div class="study-branch"><h3>Ejemplo de frase o párrafo inicial (original)</h3><p lang="en">'+esc(f.example)+'</p></div><h3>Modelo y criterios del libro</h3>'+f.sources.map(p=>source(p)).join(''))+'<div id="writing-draft"></div>';
  draft();
 }
 let timerId=null;
 function draft(){
  if(timerId){clearInterval(timerId);timerId=null}
  const type=$('writing-type').value,f=D.formats[type], val=$('writing-task').value, original=u.writing.filter(t=>t.type===type)[Number(val)], key='writing-'+unit+'-'+type+'-'+val;
  const checks=['Content: he respondido a todos los puntos y al propósito de la tarea.','Communicative achievement: registro y convenciones adecuados al destinatario.','Organisation: párrafos coherentes, conectores naturales y progresión clara.','Language: variedad de estructuras C1, vocabulario preciso y corrección.','He revisado artículos, preposiciones, concordancia, ortografía y puntuación.',...f.checks];
  $('writing-draft').innerHTML=card(val==='extra'?'Práctica complementaria original':'Actividad del libro · '+original.label,(val==='extra'?'<p lang="en">'+esc(promptFor(type))+'</p>':'<p>Lee el enunciado original de la página y realiza la tarea de Writing. Si la actividad continúa, consulta la página siguiente en tu libro.</p>'+source(original.source,original.label.split(' ')[0])+(original.continued?source(original.continued,original.label.split(' ')[0]):''))+'<div class="study-actions">'+button('timer-start','Iniciar 45 minutos')+button('timer-stop','Pausar')+button('timer-reset','Reiniciar')+'<span class="timer" id="timer" role="timer">45:00</span></div><label for="writing-plan">Plan (ideas, tesis y esquema)</label><textarea id="writing-plan" lang="en">'+esc(get(key+'-plan'))+'</textarea><label for="draft">Mi borrador en inglés</label><textarea id="draft" lang="en" style="min-height:320px">'+esc(get(key+'-draft'))+'</textarea><div class="draft-status"><span id="words" role="status"></span><span id="saved" role="status"></span></div><h3>Autoevaluación antes de entregar</h3><div class="checklist">'+checks.map((s,i)=>'<label><input type="checkbox" data-check="'+i+'" '+(get(key+'-check'+i)==='1'?'checked':'')+'>'+esc(s)+'</label>').join('')+'</div><div class="study-actions">'+button('download-draft','Descargar borrador (.txt)',true)+'</div><p class="small">Para corregir precisión lingüística y obtener una valoración fiable, contrasta tu texto con un profesor o compañero. La lista no sustituye una evaluación humana.</p>');
  const count=()=>{const n=$('draft').value.trim().split(/\s+/).filter(Boolean).length;$('words').textContent=n+' palabras · '+(n<220?'faltan '+(220-n)+' para 220':n>260?'supera 260 en '+(n-260):'dentro de 220–260')};
  count();
  $('draft').oninput=e=>{count();$('saved').textContent=set(key+'-draft',e.target.value)?'Borrador guardado.':'No se pudo guardar; descarga una copia.'};
  $('writing-plan').oninput=e=>{$('saved').textContent=set(key+'-plan',e.target.value)?'Plan guardado.':'No se pudo guardar.'};
  document.querySelectorAll('[data-check]').forEach(x=>x.onchange=()=>set(key+'-check'+x.dataset.check,x.checked?'1':'0'));
  let remain=2700;const display=()=>$('timer').textContent=String(Math.floor(remain/60)).padStart(2,'0')+':'+String(remain%60).padStart(2,'0');
  $('timer-start').onclick=()=>{if(timerId||!remain)return;timerId=setInterval(()=>{remain--;display();if(!remain){clearInterval(timerId);timerId=null;$('saved').textContent='Tiempo finalizado.'}},1000)};
  $('timer-stop').onclick=()=>{clearInterval(timerId);timerId=null};
  $('timer-reset').onclick=()=>{clearInterval(timerId);timerId=null;remain=2700;display()};
  $('download-draft').onclick=()=>{const b=new Blob([f.title+' · Unit '+unit+'\n\n'+$('draft').value],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='Unit'+unit+'-'+type+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
 }
 $('writing-type').onchange=guide;guide();
}
function vocab(){
 const cs=U().cards,panel=$('study-panel');let i=0,score=0,checked=new Set();
 panel.innerHTML=card('Vocabulario activo · '+cs.length+' expresiones','<p>Recupera el término en contexto, no solo su traducción. Las tarjetas proceden de los recursos complementarios de esta unidad.</p><p><a href="'+base()+'-resources.html">Abrir todas las tarjetas, verbos y recursos de esta unidad</a></p><div id="vocab-card"></div>');
 function render(){
  const c=cs[i],key='vocab-'+unit+'-'+i;
  $('vocab-card').innerHTML='<p class="muted">Tarjeta '+(i+1)+' de '+cs.length+' · '+esc(c.section)+'</p><p lang="en" class="score">'+esc(c.gap)+'</p><label for="term">Completa la expresión en inglés · pista: '+esc(c.meaning)+'</label><form id="vocab-form" class="exercise-row"><input id="term" type="text" lang="en" autocomplete="off" value="'+esc(get(key))+'"><div class="study-actions"><button class="primary" type="submit">Comprobar</button>'+button('show-term','Ver respuesta')+'</div></form>'+output('vocab-feedback')+'<p class="small">'+esc(c.origin)+'</p><div class="study-actions">'+button('vocab-prev','Anterior')+button('vocab-next','Siguiente')+'</div><p id="vocab-score" class="study-progress">Correctas en esta sesión: '+score+' / '+checked.size+'</p>';
  $('vocab-prev').disabled=i===0;$('vocab-next').disabled=i===cs.length-1;
  $('term').oninput=e=>set(key,e.target.value);
  const check=(show=false)=>{const ok=norm($('term').value)===norm(c.term);if(!show&&!checked.has(i)){checked.add(i);if(ok)score++}msg('vocab-feedback',(show?'Respuesta: ':ok?'Correcto: ':'Respuesta esperada: ')+c.term+' · '+c.example+' · '+c.meaning,!ok&&!show);$('vocab-score').textContent='Correctas en esta sesión: '+score+' / '+checked.size};
  $('vocab-form').onsubmit=e=>{e.preventDefault();check()};$('show-term').onclick=()=>check(true);
  $('vocab-prev').onclick=()=>{i--;render();$('term').focus()};$('vocab-next').onclick=()=>{i++;render();$('term').focus()};
 }
 render();
}
function shadow(){
 const general=params.get('general')==='1';const tracks=general?D.generalTracks:U().tracks,panel=$('study-panel');
 const practice=!general?U().shadowPractice:null;
 const grammarData=!general?window.C1_GRAMMAR_SHADOWING:null;
 const grammarMarkup=window.C1_GRAMMAR_SHADOW?.markup(grammarData,D.topics,unit)||'';
 const here=esc(location.href.split('#')[0]);
 const index=!general?'<nav class="study-shadow-index" aria-label="Práctica de shadowing"><a href="'+here+'#shadow-practice">Expresiones y palabras del listening</a><a href="'+here+'#grammar-shadowing">Grammar de la unidad</a><a href="'+here+'#shadow-full-track">Pista completa · A–B</a></nav>':card('Shadowing por unidad · Grammar','<p>Abre las tarjetas de pronunciación de Grammar y los listenings de la unidad que estás estudiando.</p><div class="study-grid">'+D.units.map(u=>'<a class="study-branch" href="compartido/estudio.html?unit='+u.number+'&amp;tab=shadow#grammar-shadowing">Unit '+u.number+' · '+esc(u.title)+'</a>').join('')+'</div>');
 panel.innerHTML=index+(window.C1_SHADOW_PRACTICE?.markup(practice,tracks)||'')+(grammarMarkup||(!general?'<div id="grammar-shadowing">'+card('Shadowing · Grammar de la unidad','<p role="status">No se han podido cargar las tarjetas de Grammar. Descomprime el ZIP completo y conserva las carpetas.</p>')+'</div>':'') )+'<div id="shadow-full-track">'+card(general?'Ready for Listening · pistas complementarias':'Pista completa · transcripción y repetición A–B','<p>Escucha el audio real de la unidad. Lee la transcripción del listening, selecciona una frase, ajusta el intervalo A–B y repite en voz alta. Las pistas de pronunciación sin transcripción independiente siguen disponibles para escuchar.</p><label for="track-select">Pista</label>'+select('track-select',tracks.map((t,i)=>[i,t.label+(t.translation?' · texto inglés y español':t.transcript?' · transcripción':' · audio de pronunciación/grammar')]),0)+'<div id="track-panel"></div><p><a href="'+base()+'.html">Volver a los ejercicios y tarjetas de shadowing de la unidad</a></p><p><a href="compartido/estudio.html?unit='+unit+'&amp;tab=shadow&amp;general=1">Pistas complementarias Ready for Listening (0.1–0.8)</a></p>')+'</div>';
 function render(){
  $('audio')?.pause();
  const t=tracks[Number($('track-select').value)],key='shadow-'+unit+'-'+t.label;
  $('track-panel').innerHTML='<audio id="audio" controls preload="metadata" src="'+esc(t.path)+'"></audio><div class="field-row"><div><label for="speed">Velocidad</label>'+select('speed',[['0.65','0,65×'],['0.8','0,8×'],['1','1×'],['1.1','1,1×'],['1.2','1,2×']],1)+'</div><div><label for="loop-a">Inicio A (segundos)</label><input id="loop-a" type="number" min="0" step="0.1" value="'+esc(get(key+'-a','0'))+'"></div><div><label for="loop-b">Final B (segundos)</label><input id="loop-b" type="number" min="0" step="0.1" value="'+esc(get(key+'-b','10'))+'"></div></div><div class="study-actions">'+button('mark-a','Marcar inicio aquí')+button('mark-b','Marcar final aquí')+button('play-loop','Repetir A–B',true)+button('stop-loop','Detener repetición')+'</div>'+output('audio-status')+'<p class="small">El intervalo se ajusta escuchando: no se presupone que los segundos coincidan con el texto. Marca inicio y final reales de la frase que deseas practicar.</p><label><input type="checkbox" id="practice-done" '+(get(key+'-done')==='1'?'checked':'')+'> He practicado esta pista</label>'+(t.transcript?window.C1_LISTENING_BILINGUAL.render(t.transcript,t.translation,{open:true,search:true,className:'source-details'}):'<p class="notice">No hay una transcripción independiente de esta pista en los audioscripts; consulta el ejercicio de la unidad y escucha el audio completo.</p>'+(t.source?source(t.source):''));
  const a=$('audio');let loop=false;
  a.onplay=()=>{window.C1_SHADOW_PRACTICE?.pause();window.C1_GRAMMAR_SHADOW?.pause()};
  const range=()=>[Number($('loop-a').value),Number($('loop-b').value)];
  const saveRange=()=>{const [x,y]=range();set(key+'-a',x);set(key+'-b',y)};
  $('speed').onchange=e=>a.playbackRate=Number(e.target.value);
  $('loop-a').onchange=saveRange;$('loop-b').onchange=saveRange;
  $('mark-a').onclick=()=>{$('loop-a').value=a.currentTime.toFixed(1);saveRange()};
  $('mark-b').onclick=()=>{$('loop-b').value=a.currentTime.toFixed(1);saveRange()};
  $('play-loop').onclick=()=>{const [x,y]=range();if(!Number.isFinite(a.duration)||x<0||y<=x||y>a.duration){msg('audio-status','Elige inicio y final válidos dentro de la duración del audio.',true);return}loop=true;a.currentTime=x;a.play().then(()=>msg('audio-status','Repetición A–B activa.')).catch(()=>{loop=false;msg('audio-status','No se pudo reproducir la pista.',true)})};
  $('stop-loop').onclick=()=>{loop=false;a.pause();msg('audio-status','Repetición detenida.')};
  a.ontimeupdate=()=>{const [x,y]=range();if(loop&&a.currentTime>=y)a.currentTime=x};
  a.onerror=()=>msg('audio-status','No se pudo cargar el archivo de audio.',true);
  a.onended=()=>{if(loop){a.currentTime=range()[0];a.play().catch(()=>{loop=false})}};
  $('practice-done').onchange=e=>set(key+'-done',e.target.checked?'1':'0');
  if(t.transcript)$('trans-search').oninput=e=>{const s=e.target.value.trim();if(!s){$('transcript').textContent=t.transcript;return}const pattern=s.split(/\s+/).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/[’‘']/g,"[’‘']")).join('\\s+');const chunks=t.transcript.split(new RegExp('('+pattern+')','gi'));$('transcript').innerHTML=chunks.map((x,i)=>i%2?'<mark>'+esc(x)+'</mark>':esc(x)).join('');$('transcript').querySelector('mark')?.scrollIntoView({block:'nearest'})};
 }
 $('track-select').onchange=()=>{window.C1_SHADOW_PRACTICE?.pause();window.C1_GRAMMAR_SHADOW?.pause();render()};render();
 window.C1_SHADOW_PRACTICE?.init(practice,tracks,unit,{
  beforePlay:()=>{window.C1_GRAMMAR_SHADOW?.pause();$('audio')?.pause()},
  openTrack:r=>{
   $('track-select').value=String(r.track);render();
   if(Number.isFinite(r.start)&&Number.isFinite(r.end)){
    $('loop-a').value=r.start;$('loop-b').value=r.end;
    $('loop-a').onchange();
    msg('audio-status','Intervalo orientativo del contexto. Afina el inicio y el final escuchando la grabación.');
   }
   $('shadow-full-track').scrollIntoView?.({block:'start'});$('track-select').focus();
  }
 });
 if(!general&&grammarData?.items){
  window.C1_GRAMMAR_SHADOW?.init(grammarData,D.topics,unit,{
   initialTopic:params.get('grammar-topic'),
   beforePlay:()=>{window.C1_SHADOW_PRACTICE?.pause();$('audio')?.pause()},
   openTrack:r=>{
    $('track-select').value=String(r.track);render();
    if(Number.isFinite(r.start)&&Number.isFinite(r.end)){
     $('loop-a').value=r.start;$('loop-b').value=r.end;$('loop-a').onchange();
     msg('audio-status','Tramo orientativo. Busca la expresión destacada y ajusta A–B al escuchar la grabación.');
    }
    const search=$('trans-search');
    if(search){search.value=r.focus;search.oninput?.({target:search});}
    $('shadow-full-track').scrollIntoView?.({block:'start'});$('track-select').focus();
   }
  });
  if(location.hash==='#grammar-shadowing'||params.get('grammar-topic'))$('grammar-shadowing')?.scrollIntoView?.({block:'start'});
 }
}
function speaking(){
 const [theme,a,b,project]=U().themeEn,panel=$('study-panel');
 const exercises=[
 ['Part 1 · entrevista personal','What experience do you have of '+theme+'? What would you like to learn about it?',60],
 ['Part 2 · comparar y especular','Imagine two situations: a group working on '+a+', and another group focusing on '+b+'. Compare the situations. Why might each approach be effective? What challenges might the people face?',60],
 ['Part 3 · decisión colaborativa','Discuss the benefits of '+a+', '+b+', individual action, community action and formal training. Decide together which two could contribute most to '+theme+'.',120],
 ['Part 4 · discusión','How far should individuals and institutions share responsibility for '+theme+'? What might change in the future? Justify your opinion with examples.',120]];
 panel.innerHTML=card('Speaking · práctica complementaria','<p>Entrena fluidez, interacción y precisión con las temáticas de la unidad. La parte colaborativa se aprovecha mejor con otra persona. Estas tareas originales no reproducen un examen oficial.</p><p><a href="unidades/01/unit1.html?from='+unit+'#video">Ver los 4 vídeos originales del libro y practicar sus fichas de Speaking</a></p>')+exercises.map(([title,prompt,sec],i)=>card(title,'<p lang="en">'+esc(prompt)+'</p><div class="study-actions">'+button('s-start-'+i,'Empezar')+button('s-stop-'+i,'Pausar')+button('s-reset-'+i,'Reiniciar')+'<span class="timer" role="timer" id="s-time-'+i+'">'+sec+' s</span></div><label for="s-notes-'+i+'">Mis ideas y expresiones</label><textarea lang="en" id="s-notes-'+i+'">'+esc(get('speaking-'+unit+'-'+i))+'</textarea><p class="small">Después: ¿he desarrollado las ideas, utilizado conectores naturales, pronunciado con claridad y aprovechado las estructuras de la unidad?</p>'+output('s-status-'+i))).join('');
 exercises.forEach((x,i)=>{let time=x[2],timer=null;const draw=()=>$('s-time-'+i).textContent=time+' s';$('s-start-'+i).onclick=()=>{if(timer||!time)return;timer=setInterval(()=>{time--;draw();if(time===0){clearInterval(timer);timer=null;msg('s-status-'+i,'Tiempo finalizado.')}},1000)};$('s-stop-'+i).onclick=()=>{clearInterval(timer);timer=null};$('s-reset-'+i).onclick=()=>{clearInterval(timer);timer=null;time=x[2];draw()};$('s-notes-'+i).oninput=e=>msg('s-status-'+i,set('speaking-'+unit+'-'+i,e.target.value)?'Notas guardadas.':'No se pudieron guardar.')});
}
$('eyebrow').textContent='UNIT '+String(unit).padStart(2,'0')+' · '+U().title;$('theme').textContent=U().theme;$('study-title').textContent=areas[tab];$('back-unit').href=base()+'.html'+(unit===1?'#unit1':'');$('back-unit').textContent='← Volver a Unit '+unit;
if(fromLibrary){
 const nav=$('study-library-navigation');nav.hidden=false;
 nav.querySelectorAll('[data-library-area]').forEach(a=>{if(a.dataset.libraryArea===(tab==='shadow'?'shadow':'grammar'))a.setAttribute('aria-current','page')});
}
if(tab==='shadow'&&params.get('general')==='1'){
 $('eyebrow').textContent='RECURSOS GENERALES · C1';
 $('theme').textContent='Pistas complementarias del libro · práctica de pronunciación, palabras y expresiones.';
 $('back-unit').href='index.html#bibliotecas';
 $('back-unit').textContent='← Volver a la página principal';
}
$('skip').href=(location.href||href(tab)).split('#')[0]+'#study-main';
$('unit-select').innerHTML=D.units.map(u=>'<option value="'+u.number+'"'+(u.number===unit?' selected':'')+'>Unit '+u.number+' · '+esc(u.title)+'</option>').join('');
$('unit-select').onchange=e=>location.href=href(tab,e.target.value);
$('study-nav').innerHTML=Object.entries(areas).map(([k,v])=>'<a href="'+href(k)+'"'+(k===tab?' aria-current="page"':'')+'>'+esc(v)+'</a>').join('');
({grammar,writing,vocab,shadow,speaking})[tab]();
if(tab==='grammar'&&location.hash?.startsWith('#grammar-')){const target=$(location.hash.slice(1));target?.scrollIntoView?.({block:'start'});}
})();
