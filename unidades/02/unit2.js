'use strict';
/* Unit 2 shares the unified Academy UI; task and progress storage remain independent. */
(()=>{
const D=UNIT2_DATA, KEY='english_c1_academy_ready_u2_v1', FONT='english_c1_academy_font_scale',THEME='english_c1_academy_theme';
/* La sección EOI de mediación queda fuera del itinerario; los datos antiguos se mantienen en almacenamiento. */
D.lessons=D.lessons.filter(l=>l.id!=='mediation');D.tasks=D.tasks.filter(t=>t.lesson!=='mediation');
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').trim().toLowerCase().normalize('NFKC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'');
const boot=()=>({version:1,created:new Date().toISOString(),tasks:{},errors:{},cards:{},activity:[],lastLesson:'intro'});
let state=boot();try{let old=JSON.parse(localStorage.getItem(KEY));if(old?.version===1&&old?.tasks&&old?.cards)state={...state,...old};}catch(_){ }
if(state.keyAuditRevision!==446){for(const t of D.tasks){const r=state.tasks[t.id];if(r&&t.key_audit==='cotejada'){delete r.results;delete r.score;delete r.best;r.status='retry';}}state.keyAuditRevision=446;}
let route={view:'overview',lesson:'intro',task:null},mode='cards',cardIndex=0,flipped=false,order=null,activeFilter='all',pairGame=null;
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(_){toast('Almacenamiento no disponible. Exporta el progreso para conservarlo.')}}
const rec=t=>state.tasks[t.id]||{values:{},attempts:0};
const trackable=t=>t.kind!=='reference';
const completed=t=>['graded','practised'].includes(rec(t).status);
const allT=()=>D.tasks.filter(t=>trackable(t)&&t.lesson!=='review');
const stats=(id=null)=>{const arr=id==='review'?D.tasks.filter(t=>trackable(t)&&t.lesson==='review'):allT().filter(t=>!id||t.lesson===id);const done=arr.filter(completed).length+(!id&&state.finalExam?.submitted?1:0);const total=arr.length+(!id?1:0);return{done,total,percent:total?Math.round(done/total*100):0}};
const label=t=>`${t.book==='EOI'?'EOI · complemento original':`${t.book} · página ${t.refpage}`} · ejercicio ${t.num}`;
const need=t=>t.qs.length&&t.kind!=='reference';
function toast(message){const t=$('#toast');t.textContent=message;t.hidden=false;clearTimeout(toast.time);toast.time=setTimeout(()=>t.hidden=true,4400)}
function applyTheme(v){document.documentElement.dataset.theme=v;$('#theme-toggle').textContent=v==='dark'?'☀':'☾';$('#theme-toggle').setAttribute('aria-pressed',String(v==='dark'));const mobileTheme=$('#mobile-theme-toggle');if(mobileTheme){mobileTheme.textContent=v==='dark'?'☀':'☾';mobileTheme.setAttribute('aria-pressed',String(v==='dark'))}try{localStorage.setItem(THEME,v)}catch(_){}}
function fontStep(d){let n=Number(document.documentElement.dataset.font||1),v=Math.max(.9,Math.min(1.7,Math.round((n+d)*10)/10));document.documentElement.dataset.font=v;document.documentElement.style.fontSize=(16*v)+'px';document.documentElement.classList.toggle('academy-large-text',v>=1.3);try{localStorage.setItem(FONT,v)}catch(_){}}
function initSettings(){let th='light',scale=1;try{th=localStorage.getItem(THEME)||'light';scale=Number(localStorage.getItem(FONT)||1)}catch(_){ }applyTheme(th);document.documentElement.dataset.font=scale;document.documentElement.style.fontSize=(16*scale)+'px';document.documentElement.classList.toggle('academy-large-text',scale>=1.3)}
function closeSidebar(){if(!$('#sidebar').classList.contains('open'))return;$('#sidebar').classList.remove('open');$('#sidebar-mask').hidden=true;$('#workspace').inert=false;$('#mobile-open-index').setAttribute('aria-expanded','false');document.body.classList.remove('mobile-drawer-open');$('#sidebar').inert=true}
function openSidebar(){let n=!$('#sidebar').classList.contains('open');if(!n){closeSidebar();return}$('#sidebar').classList.add('open');$('#sidebar').inert=false;$('#sidebar-mask').hidden=false;$('#workspace').inert=true;$('#mobile-open-index').setAttribute('aria-expanded','true');document.body.classList.add('mobile-drawer-open');$('#mobile-index-close').focus()}
function closePrimaryMenu(){const n=$('#primary-navigation'),b=$('#top-menu-btn');if(n)n.classList.remove('menu-open');if(b){b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir navegación principal')}}
function togglePrimaryMenu(){const n=$('#primary-navigation'),b=$('#top-menu-btn');if(!n||!b)return;let opened=n.classList.toggle('menu-open');b.setAttribute('aria-expanded',String(opened));b.setAttribute('aria-label',opened?'Cerrar navegación principal':'Abrir navegación principal');if(opened)n.querySelector('button')?.focus()}
function closeMobileResources(){const n=$('#mobile-resources'),cover=$('#mobile-resources-backdrop'),b=$('#mobile-resources-trigger');if(!n)return;n.hidden=true;cover.hidden=true;document.body.classList.remove('mobile-resources-open');b.setAttribute('aria-expanded','false');$('#workspace').inert=false}
function toggleMobileResources(){const n=$('#mobile-resources');if(!n.hidden){closeMobileResources();return}closeSidebar();n.hidden=false;$('#mobile-resources-backdrop').hidden=false;document.body.classList.add('mobile-resources-open');$('#mobile-resources-trigger').setAttribute('aria-expanded','true');$('#mobile-resources-close').focus()}
function updateMobileNav(){const b=$('#mobile-bottom-nav');if(!b)return;b.querySelectorAll('[data-mobile-nav]').forEach(el=>el.classList.toggle('active',el.dataset.mobileNav==='unit'&&['overview','lesson','task','final'].includes(route.view)||el.dataset.mobileNav==='progress'&&route.view==='progress'))}
function navigate(view,lesson,task){stopSpeech();saveEditing();if(view==='final')reviewScreen='intro';route={view,lesson:lesson||route.lesson,task:task||null};if(view==='lesson')state.lastLesson=route.lesson;if(view==='task'){let x=D.tasks.find(t=>t.id===task);if(x)state.lastLesson=x.lesson}persist();window.location.hash=view==='task'?`task/${encodeURIComponent(task)}`:view==='lesson'?`lesson/${encodeURIComponent(route.lesson)}`:view;render();closeSidebar();closeMobileResources();closePrimaryMenu();window.scrollTo(0,0)}
function readHash(){let [v,id]=decodeURIComponent(location.hash.replace(/^#/,'' )).split('/');if(v==='task'&&D.tasks.some(t=>t.id===id))return{view:'task',task:id,lesson:D.tasks.find(t=>t.id===id).lesson};if(v==='lesson'&&D.lessons.some(l=>l.id===id))return{view:'lesson',lesson:id,task:null};if(['overview','cards','progress','final'].includes(v))return{view:v,lesson:state.lastLesson||'listen2',task:null};return{view:'overview',lesson:state.lastLesson||'listen2',task:null}}
function updateNav(){const s=stats();$('#meter-fill').style.width=s.percent+'%';$('#completion').textContent=`${s.done} de ${s.total} actividades · ${s.percent}%`;
 const navLessons=D.lessons.filter(l=>l.id!=='review');
 $('#lessons-nav').innerHTML=navLessons.map((l,i)=>{
   const st=stats(l.id),isGrammar=l.id==='past'||l.id==='formal';
   const topic=isGrammar?l.title.replace(/^Language focus\s*·\s*/i,''):l.title;
   const label=isGrammar?`Grammar · ${topic}`:l.title;
   const active=route.lesson===l.id&&['lesson','task'].includes(route.view);
   const parent=`<button type="button" class="nav-lesson ${active?'active':''}" data-lesson-id="${E(l.id)}" ${active&&route.view==='lesson'?'aria-current="page"':''} aria-label="Apartado ${i+1}: ${E(label)}"><span class="num">${i+1}</span><span class="copy">${E(label)}<small>${st.done} de ${st.total} actividades</small></span>${st.done===st.total&&st.total?'<span class="tick" aria-label="Practicado">✓</span>':''}</button>`;
   if(!isGrammar)return parent;
   const tasks=D.tasks.filter(t=>t.lesson===l.id);
   const group=[
     {name:'Explicación y ejemplos',kind:'lesson',id:l.id,desc:'Paso 1 · Comprende el contenido'},
     {name:'Student’s Book',kind:'task',id:tasks.find(t=>t.book==='SB'&&Number(t.page)<200)?.id,desc:'Ejercicios originales'},
     {name:'Workbook',kind:'task',id:tasks.find(t=>t.book==='WB')?.id,desc:'Ejercicios originales'},
     {name:'Ready for Grammar',kind:'task',id:tasks.find(t=>t.book==='SB'&&Number(t.page)>=200&&t.kind!=='reference')?.id,desc:'Ejercicios de gramática'}
   ].filter(x=>x.id);
   return parent+`<div class="grammar-side-group" role="group" aria-label="Gramática: ${E(topic)}">${group.map(x=>`<button type="button" class="grammar-side-link ${x.kind==='task'&&route.view==='task'&&route.task===x.id||x.kind==='lesson'&&route.view==='lesson'&&route.lesson===x.id?'active':''}" ${x.kind==='task'?`data-task-id="${E(x.id)}"`:`data-lesson-id="${E(x.id)}"`}><span aria-hidden="true">↳</span><span>${E(x.name)}<small>${E(x.desc)}</small></span></button>`).join('')}</div>`;
 }).join('')+`<button type="button" class="nav-lesson nav-final-exam ${route.view==='final'?'active':''}" data-view="final" aria-label="Review · Examen final. Student’s Book páginas 26 a 28, incluye pronunciación"><span class="num">${navLessons.length+1}</span><span class="copy">Review · Examen final<small>SB pp. 26–28 · incluye pronunciación</small></span><span aria-hidden="true">→</span></button>`;
 $('#breadcrumb').textContent=route.view==='task'?`Unit 2 · ${D.lessons.find(x=>x.id===route.lesson)?.title||'Times Change'}`:`Unit 2 · Times Change`;
 $$('[data-view]').forEach(b=>{if(b.classList.contains('top-nav-btn'))b.classList.toggle('active',b.dataset.view===route.view)});updateMobileNav();}
function head(tag,title,lead=''){return `<div class="page-head"><span class="eyebrow">${E(tag)}</span><h1>${E(title)}</h1>${lead?`<p class="muted">${E(lead)}</p>`:''}</div>`}
function overview(){
 const lessonList=D.lessons.filter(l=>l.id!=='review');const sb=D.tasks.filter(x=>x.book==='SB').length,wb=D.tasks.filter(x=>x.book==='WB').length;
 const learningTasks=D.tasks.filter(t=>trackable(t)&&t.lesson!=='review');
 const completedPractice=learningTasks.filter(completed).length+(state.finalExam?.submitted?1:0);const totalPractice=learningTasks.length;
 const next=learningTasks.find(t=>!completed(t));const firstLesson=next?.lesson||'listen2';
 const autoItems=D.tasks.filter(t=>['fields','choices'].includes(t.kind)).reduce((n,t)=>n+t.qs.length,0);
 return `<section class="hero"><span class="pill dark">UNIT 2 · LECCIONES Y EJERCICIOS</span><h1 style="margin-top:17px">Times Change · del libro a tu pantalla</h1><p>Practica con los ejercicios interactivos del Student’s Book y el Workbook. Elige una lección o continúa por donde lo dejaste.</p><div class="actions"><button type="button" class="btn" data-lesson-id="${E(firstLesson)}">Continuar aprendiendo →</button></div></section>
 <div class="grid-3" style="margin-top:18px"><div class="card"><span class="muted small">Lecciones guiadas</span><div class="metric">${lessonList.length}</div><span class="small">Siguiendo SB Unit 2</span></div><div class="card"><span class="muted small">Actividades del curso</span><div class="metric">${totalPractice+1}</div><span class="small">${completedPractice} practicadas · 1 Review final</span></div><div class="card"><span class="muted small">Respuestas autocorregibles</span><div class="metric">${autoItems}</div><span class="small">Ejercicios SB/WB y Review</span></div></div>
 
 <div class="section-head"><h2>Itinerario Unit 2</h2><span class="small muted">En el orden del Student’s Book</span></div>
 <div class="grid-3">${lessonList.map((l,i)=>{let st=stats(l.id);return `<button type="button" class="lesson-card" data-lesson-id="${E(l.id)}"><span class="pill">CLASE ${String(i+1).padStart(2,'0')}</span><strong>${E(l.title)}</strong><small>${E(l.ref)}</small><p class="small muted" style="margin:10px 0 0">${st.done}/${st.total} actividades</p></button>`}).join('')}</div>
 <button type="button" class="exam-end-card" data-view="final"><span class="pill">PASO FINAL · ${lessonList.length+1}</span><strong>Review y pronunciación · Examen final</strong><span>Un único examen con el Review original del SB (páginas 26–28). Resuelve y entrega al terminar la unidad. →</span></button>
 <section class="card unit-study-link"><h2>Bibliotecas de tarjetas C1 y otros recursos</h2><p>Vocabulario, expresiones, gramática y recursos seleccionados para esta unidad. Practica por bloques pequeños.</p><a class="btn" href="unidades/02/unit2-resources.html">Estudiar recursos de Unit 2 →</a></section><div class="warning" style="margin-top:24px"><strong>Fuentes y límites.</strong> La Unidad 2 contiene ${sb} apartados del SB, ${wb} apartados del WB con referencias a las páginas y enunciados para completar. Las páginas del libro se consultan en cada ejercicio. Los MP3 editoriales no están incluidos; la producción de Speaking y Writing se trabaja fuera de estas unidades. El Review no muestra sus soluciones antes de la entrega.</div>`;
}

function lessonExternal(lid){
 const resources={
  collaborative:[['BBC Learning English · How to Discuss · conversaciones y desacuerdos','https://www.bbc.co.uk/worldservice/learningenglish/radio/specials/1756_how_to_discuss/index.shtml']],
  reading:[['Engxam · Reading Part 8 (multiple matching)','https://app.engxam.com/cae/']],
  cloze:[['Engxam · Use of English Part 1 y Part 2','https://app.engxam.com/cae/']],
  past:[['British Council · repasar gramática C1','https://learnenglish.britishcouncil.org/free-resources/grammar/c1']],
  formal:[['British Council · repasar gramática C1','https://learnenglish.britishcouncil.org/free-resources/grammar/c1']],
  writing:[['Engxam · modelos y práctica de Writing C1','https://app.engxam.com/cae/']],
  review:[['EOI English · modelos de examen C1','https://eoienglish.es/contenidos/c1/modelos-examen-c1'],['Engxam · práctica C1 Advanced','https://app.engxam.com/cae/']],
  intro:[['BBC · discusión y expresión de opiniones','https://www.bbc.co.uk/worldservice/learningenglish/radio/specials/1756_how_to_discuss/index.shtml']],
  decisions:[['BBC · expresar incertidumbre, acuerdo y desacuerdo','https://www.bbc.co.uk/worldservice/learningenglish/radio/specials/1756_how_to_discuss/index.shtml']]
 };
 let a=resources[lid]||[];
 return a.length?`<section class="card u2-topic-links"><h2>Ampliación externa de este tema</h2><p class="small muted">Material complementario, no sustituye los ejercicios del SB/WB. Algunos proveedores requieren registro o conexión.</p>${a.map(([name,url])=>`<p><a href="${E(url)}" target="_blank" rel="noopener noreferrer">${E(name)} ↗</a></p>`).join('')}</section>`:'';
}
function lesson(lid){
 const l=D.lessons.find(x=>x.id===lid)||D.lessons[0];
 // Same assessment boundary as Unit 1: guided Review opens only after first submission.
 if(l.id==='review'&&!examState().submitted){return `${head('UNIT 2 · REVIEW ORIGINAL','Review · evaluación de la Unit 2','SB pp. 26–28 · incluye pronunciación')}<section class="card"><h2>El Review del libro es tu examen</h2><p>Resolverás los ejercicios del Review del Student’s Book, páginas 26–28, sin soluciones ni pistas antes de entregar. Se incluyen gramática, vocabulario, Use of English y pronunciación. Las respuestas abiertas requieren revisión docente.</p><button type="button" class="btn" data-view="final">Empezar / continuar Review →</button><div class="actions"><button class="btn secondary" data-view="overview">← Lecciones de Unit 2</button></div></section>`;}
 const arr=D.tasks.filter(t=>t.lesson===l.id);const ix=D.lessons.filter(x=>x.id!=='review').findIndex(x=>x.id===l.id);
 return `<div class="page-head"><span class="eyebrow">UNIT 2 · CLASE ${ix<0?'REVIEW':ix+1} DE ${D.lessons.length}</span><h1>${E(l.title)}</h1><span class="pill">${E(l.ref)}</span><div class="lesson-back-top"><button type="button" class="btn secondary" data-view="overview">← Lecciones de Unit 2</button></div></div>
 <div class="lesson-explain"><div class="card"><h2 class="step-label">Paso 1 · Comprende el contenido</h2><p>${E(l.lead)}</p>${['past','formal'].includes(l.id)?`<div class="teaching-overview"><h3>Esquema esencial · ${E(l.title.replace(/^Language focus\s*·\s*/i,''))}</h3><ol>${l.points.map(x=>`<li>${E(x)}</li>`).join('')}</ol><p class="small muted">Primero comprende los usos y los matices; después practica con los ejercicios del libro.</p></div>`:''}${l.points.map((x,j)=>`<div class="rule"><b>${j+1}.</b> ${E(x)}</div>`).join('')}<h3 style="margin-top:22px">Ejemplos comentados</h3>${l.examples.map(([en,es])=>`<div class="example"><span aria-hidden="true">↗</span><div><b lang="en">${E(en)}</b><span class="small muted" lang="es">${E(es)}</span></div></div>`).join('')}<div class="actions">${arr.length?`<button type="button" class="btn" data-task-id="${E(arr[0].id)}">Ya lo entiendo · Empezar ejercicios →</button>`:''}</div></div></div>
 ${l.id==='cloze'?`<section class="card u2-rue-direct"><h2>Reading and Use of English · Parts 1 y 2</h2><p class="small muted">Los dos ejercicios del Workbook están digitalizados completos: lee el texto, responde directamente en cada hueco y corrige solo las preguntas contestadas.</p><div class="actions"><button type="button" class="btn" data-task-id="u2-wb-19-cloze-rue-part-1">Part 1 · Multiple-choice cloze · Nostalgia →</button><button type="button" class="btn secondary" data-task-id="u2-wb-20-cloze-rue-part-2">Part 2 · Open cloze · Wheeled luggage →</button></div></section>`:''}
 ${lessonExternal(l.id)}
 ${l.id==='review'?`<div class="warning"><strong>Review original del libro.</strong> Has entregado el examen y ahora puedes volver a practicar sus ejercicios, con autocorrección y explicaciones de los apartados cerrados.<div class="actions"><button type="button" class="btn" data-view="final">Ver resultado del Review →</button></div></div>`:''}
 <div class="section-head lesson-phase-head"><h2 class="step-label">Paso 2 · Practica con los ejercicios originales</h2><span class="small muted">${stats(l.id).done} de ${stats(l.id).total} practicados</span></div>
 <div class="module-list">${arr.map((t,j)=>{let v=rec(t),st=completed(t)?'Practicado':t.kind==='reference'?'Consulta':'Pendiente';return `<button type="button" class="task-row" data-task-id="${E(t.id)}" aria-label="${E(t.book)} · ${E(t.num)}. ${E(t.title)}. ${st}"><span class="step">${j+1}</span><span class="task-text"><strong>${E(t.title)}</strong><small>${E(label(t))} · ${E(st)}${t.kind==='reference'?' · material de consulta':''}</small></span><span aria-hidden="true">→</span></button>`}).join('')}</div>`;
}

/* Solo archivos MP3 de los libros: no sintetizamos grabaciones ni ofrecemos audio sustituto.
   Rutas relativas a unidades/02/unit2.html; las carpetas están dentro de English_C1_Academy/. */
const U2_AUDIO_FILES=Object.freeze({
 'SB 2.1':{folder:'unidades/02/audio/SB',filename:'RfC1A_SB_Track 2.1.mp3',title:'Student’s Book · Track 2.1 · Childhood Museum'},
 'SB 2.2':{folder:'unidades/02/audio/SB',filename:'RfC1A_SB_Track 2.2.mp3',title:'Student’s Book · Track 2.2 · Difficult Decisions'},
 'SB 2.3':{folder:'unidades/02/audio/SB',filename:'RfC1A_SB_Track 2.3.mp3',title:'Student’s Book · Track 2.3 · Pronunciation'},
 'WB 2':{folder:'unidades/02/audio/WB',filename:'RfC1A_WB_Track 2.mp3',title:'Workbook · Track 2 · Photography through time'}
});
function mediaInfo(t){
 const id=t.id;
 const key=id.includes('sb-23-listen2-3')?'SB 2.1':id.includes('sb-28-decisions-1')?'SB 2.2':
 id.includes('sb-35-review-pronunciation-3')||id.includes('sb-35-review-pronunciation-4')?'SB 2.3':
 id.includes('wb-20-listen2-listening-part-2')?'WB 2':null;
 if(!key)return null;
 return {...U2_AUDIO_FILES[key],key};
}
function renderMedia(t){
 const m=mediaInfo(t);if(!m)return '';
 const src=`./${m.folder}/${m.filename}`,tr=U2_BILINGUAL.tracks[m.key];
 return `<section class="u2-audio learning-step" aria-label="Archivo MP3 original del libro"><h2 class="step-label">🎧 Escucha el MP3 original · ${E(m.title)}</h2><p class="small muted">Escucha antes de consultar la transcripción. Esta actividad utiliza exclusivamente tu grabación MP3 original, sin voces generadas.</p><audio controls preload="none" playsinline src="${E(src)}" data-u2-local-audio="${E(m.key)}" aria-label="Reproducir ${E(m.title)}">Tu navegador no admite archivos de audio.</audio><p class="small muted" role="status" data-u2-audio-status="${E(m.key)}">Archivo esperado: <code>${E(m.filename)}</code> · carpeta <code>${E(m.folder)}/</code> (junto a <code>English_C1_Academy/</code>).</p>${tr?`<details class="u2-bilingual-transcript"><summary>${tr.type==='reconstructed'?'Texto del ejercicio y traducción (no es transcripción oficial)':'Transcripción original y traducción al español'} · abrir cuando necesites ayuda</summary><div class="u2-bilingual-layout"><section><h3 lang="en">English · ${E(tr.title)}</h3><div class="u2-reading-text" lang="en">${E(tr.en)}</div></section><section><h3>Español · traducción didáctica</h3><div class="u2-reading-text" lang="es">${E(tr.es)}</div></section></div><p class="small muted">Traducción de apoyo para la academia; no es una traducción editorial oficial.</p></details>`:''}</section>`;
}

function facsimile(t){
 if(!t.image)return '';
 const extra=[];
 if(t.book==='SB'&&t.page===25)extra.push(['unidades/02/paginas/U2_SB_26.webp','Continuación · SB p. 19']);
 if(t.book==='WB'&&t.page===15)extra.push(['unidades/02/paginas/U2_WB_16.webp','Continuación · WB p. 13']);
 if(t.book==='SB'&&t.page===31)extra.push(['unidades/02/paginas/U2_SB_32.webp','Continuación · SB p. 25']);
 const pdf=t.book==='SB'?(t.page>200?'SB_Grammar_Unit2.pdf':'SB_Unit2.pdf'):'WB_Unit2.pdf';
 return `<aside class="book-pane u2-book-pane" aria-label="Página original del libro">
 <div class="book-title"><strong>📖 Página original</strong><span class="pill">${E(t.book)} p. ${E(t.refpage)}</span></div>
 <p class="small muted">Página del libro con enunciados, fotografías y diagramas. Consúltala cuando necesites comprobar el ejercicio.</p>
 <div class="u2-book-tools"><a class="btn secondary" href="${E(C1Asset(`referencias/${pdf}`))}" target="_blank" rel="noopener noreferrer">Abrir PDF del libro ↗</a><a class="btn secondary" href="${E(t.image)}" target="_blank" rel="noopener noreferrer">Ampliar página ↗</a><button type="button" class="btn secondary u2-zoom" data-u2-zoom="true" aria-pressed="false">＋ Ampliar imagen</button></div>
 <div class="u2-page-image-wrap"><img src="${E(t.image)}" loading="lazy" alt="Página ${E(t.refpage)} original del ${E(t.book)} con la actividad y sus elementos gráficos"/>${extra.map(([image,desc])=>`<figure><img src="${E(image)}" loading="lazy" alt="${E(desc)}"/><figcaption>${E(desc)}</figcaption></figure>`).join('')}</div>
 ${sourceTextPanel(t)}
 </aside>`;
}
function sourceAccordion(t){
 if(!t.image)return '';
 return `<details class="source-on-demand u2-source-on-demand"><summary>Ver página original y texto del libro</summary>${facsimile(t)}</details>`;
}
function readingPanel(t){
 if(inlineClozeKey(t))return ''; // La lectura aparece una sola vez, con huecos editables.
 let key=(t.book==='SB'&&t.lesson==='reading')?'photography':(t.book==='WB'&&t.lesson==='reading')?'life':
  (t.id==='u2-sb-30-cloze-1')?'toys':
  (t.id==='u2-wb-19-cloze-rue-part-1')?'nostalgia':
  (t.id==='u2-wb-20-cloze-rue-part-2')?'luggage':
  (t.book==='SB'&&t.lesson==='review'&&(t.id.includes('rue-part-1')))?'daylight':
  (t.book==='SB'&&t.lesson==='writing')?'stranger':
  (t.book==='WB'&&t.lesson==='writing')?'farm':null;
 if(!key)return '';
 const data=U2_BILINGUAL.readings[key];
 return `<section class="u2-reading-panel learning-step" id="u2-reading-source" aria-label="Lectura original y traducción"><h2 class="step-label">1 · Lee el texto del libro</h2><p class="small muted">Texto seleccionable, dividido en las secciones originales. Lee primero en inglés. Puedes mostrar la traducción al español cuando la necesites y ocultarla de nuevo para practicar.</p><p class="small"><a href="#u2-answer-area">Ir a las preguntas ↓</a></p><div class="u2-reading-sections">${data.sections.map(x=>`<article class="u2-reading-section"><h3>${E(x.label)}</h3><div lang="en" class="u2-reading-text">${E(x.en)}</div><details class="u2-reading-translation"><summary>Ver traducción española de ${E(x.label.split(' ')[0])}</summary><div class="u2-reading-text" lang="es">${E(x.es)}</div></details></article>`).join('')}</div><p class="small"><a href="#u2-answer-area">Responder a las preguntas ↓</a></p></section>`;
}
function sourceTextPanel(t){
 if(t.book==='EOI'||typeof U2_READING_SOURCES==='undefined')return '';
 const pg=`${t.book}:${t.page}`,source=U2_READING_SOURCES.pages[pg];
 if(!source)return '';
 // When there is a dedicated bilingual panel, no need to repeat all question prompts here.
 if(t.lesson==='reading')return '';
 const alt=t.book==='SB'?'Student’s Book':'Workbook';
 return `<details class="u2-accessible-source"><summary>Consultar en texto los enunciados y materiales originales · ${E(alt)} p. ${E(t.refpage)}</summary><div class="u2-reading-text" lang="en">${E(source)}</div><p class="small muted">Consulta del original, no del solucionario. Si la página tiene imágenes, utiliza también la fotografía de referencia.</p></details>`;
}
/* v4.18: the editable reading is the answer surface, not a static PDF or a second list of gaps.
   No answer keys are inserted here. Official choices are distractors; free typing is also possible. */
function inlineClozeKey(t){
 const lookups={
  'u2-sb-30-cloze-2':'toys',
  'u2-wb-19-cloze-rue-part-1':'nostalgia',
  'u2-wb-20-cloze-rue-part-2':'luggage',
  'u2-sb-33-review-rue-part-1-2':'daylight'
 };
 return lookups[t.id]||null;
}
function inlineGap(t,i,value,exam=false,part=0,multi=false){
 const id=`u2-${exam?'exam':'practice'}-${i}-${part}`;
 const q=t.qs[i];const optionList=q?.options?.length?` list="${id}-suggestions"`:'';
 return `<span class="u2-inline-gap"><label class="u2-sr-only" for="${id}">Hueco ${i+1}${part?' · parte '+(part+1):''}: escribe la palabra o expresión</label><input id="${id}" class="u2-inline-input u2-control ${exam?'u2-exam-answer':'u2-answer'}" data-i="${i}" ${(multi||part)?`data-part="${part}"`:''} type="text" value="${E(value)}" placeholder="" autocomplete="off" spellcheck="false" aria-label="Respuesta para el hueco ${i+1}${part?' parte '+(part+1):''}"${optionList}>${optionList?`<datalist id="${id}-suggestions">${q.options.map(o=>`<option value="${E(o)}"></option>`).join('')}</datalist>`:''}</span>`;
}
function optionBank(t,i){
 const q=t.qs[i];if(!q?.options?.length)return '';
 return `<details class="u2-gap-options"><summary>Hueco ${i+1} · ver opciones A–${String.fromCharCode(64+q.options.length)}</summary><div class="u2-gap-option-list" role="group" aria-label="Opciones del hueco ${i+1}">${q.options.map((opt,j)=>`<button type="button" class="u2-gap-option" data-u2-option="${i}" data-option-value="${E(opt)}" aria-label="Hueco ${i+1}: ${String.fromCharCode(65+j)} ${E(opt)}">${String.fromCharCode(65+j)} · ${E(opt)}</button>`).join('')}</div></details>`;
}
function renderInlineCloze(t,exam=false,stored={}){
 const key=inlineClozeKey(t),source=key&&U2_BILINGUAL.readings[key],section=source?.sections?.[0];
 if(!section)return '';
 const rx=/\((\d+)\)\s*_{3,}/g;
 let text=section.en,idx=0,parts=[],match,placed=new Set();
 while((match=rx.exec(text))!==null){
  parts.push(E(text.slice(idx,match.index)));
  const n=Number(match[1]);
  if(n>=1&&n<=t.qs.length){const k=n-1;placed.add(k);parts.push(`<span class="u2-number">(${n})</span> `+inlineGap(t,k,stored[k]||'',exam));}
  else parts.push(E(match[0]));
  idx=rx.lastIndex;
 }
 parts.push(E(text.slice(idx)));
 if(placed.size!==t.qs.length)return ''; // Nunca generar una actividad con huecos extraviados.
 return `<div class="u2-interactive-cloze" role="group" aria-label="Completar los huecos en el texto original"><h3>${E(source.title||t.title)}</h3><p class="u2-cloze-help">Escribe cada respuesta en el hueco del texto. Puedes usar Tab para pasar al siguiente. ${t.kind==='choices'?'Las opciones A–D se encuentran debajo del texto y también puedes seleccionar una sugerencia al escribir.':''}</p><div class="u2-cloze-body" lang="en">${parts.join('')}</div><details class="u2-reading-translation"><summary>Mostrar traducción al español (ayuda opcional)</summary><div class="u2-reading-text" lang="es">${E(section.es||'')}</div></details>${t.kind==='choices'?`<section class="u2-cloze-option-bank"><h4>Opciones del libro · A–D</h4><p class="small muted">Pulsa una opción para colocarla en el hueco correspondiente o escribe directamente en el texto.</p>${t.qs.map((q,i)=>optionBank(t,i)).join('')}</section>`:''}${exam?'':`<div class="u2-cloze-feedback" aria-live="polite">${t.qs.map((q,i)=>`<div><strong>Hueco ${i+1}:</strong> <span class="u2-feedback" id="u2-feedback-${i}"></span></div>`).join('')}</div>`}</div>`;
}
function questionInline(t,q,i,value,exam=false){
 const raw=q.prompt||'',blanks=[...raw.matchAll(/_{3,}/g)];
 if(!blanks.length)return null;
 // Only split compound fields if the existing answer format is semicolon-separated.
 const answers=Array.isArray(q.answer)?q.answer:[q.answer];
 const separated=answers.some(v=>typeof v==='string'&&v.split(';').length===blanks.length);
 if(blanks.length>1&&!separated&&t.kind!=='open')return null;
 const values=blanks.length>1?String(value).split(/\s*;\s*/):[value];
 let last=0,parts=[],n=0;
 for(const m of raw.matchAll(/_{3,}/g)){
  parts.push(E(raw.slice(last,m.index)));
  parts.push(inlineGap(t,i,(values[n]||'').trim(),exam,n,blanks.length>1));
  last=m.index+m[0].length;n++;
 }
 parts.push(E(raw.slice(last)));
 return `<div class="u2-inline-question"><p class="u2-inline-sentence" lang="en">${parts.join('')}</p>${q.options?.length?optionBank(t,i):''}${exam?'':`<div id="u2-feedback-${i}" class="u2-feedback" aria-live="polite"></div>`}</div>`;
}
/* v4.22 · faithful inline conjugation texts from the supplied SB/WB page extracts. */
function u2VerbTextExercise(t,exam=false,stored={}){
 const specs={
  'u2-sb-224-past-ready-for-grammar-2':{page:'SB:224',start:'I’ll never forget the time I (1)',end:'Go back to page 20.',title:'Home · My first perm (SB p. 217)'},
  'u2-wb-15-past-language-focus-1':{page:'WB:15',start:'A: Hey, where have you been, Dad?',end:'\n12',title:'Conversation in the attic (WB p. 12)'}
 };
 const spec=specs[t.id];if(!spec)return '';
 const whole=U2_READING_SOURCES?.pages?.[spec.page]||'';
 const start=whole.indexOf(spec.start);if(start<0)return '';
 let end=whole.indexOf(spec.end,start+spec.start.length);if(end<0)end=whole.length;
 const text=whole.slice(start,end).trim();
 const rx=/\((\d{1,2})\)\s+\(([^()]+)\)/g;
 let last=0,parts=[],found=new Set(),match;
 while((match=rx.exec(text))){
  const n=+match[1];parts.push(E(text.slice(last,match.index)));
  if(n>=1&&n<=t.qs.length){found.add(n);parts.push(`<span class="u2-number">(${n})</span> ${inlineGap(t,n-1,stored[n-1]||'',exam)} <span class="u2-word-root">(${E(match[2])})</span>`)}
  else parts.push(E(match[0]));
  last=rx.lastIndex;
 }
 parts.push(E(text.slice(last)));
 if(found.size!==t.qs.length)return '';
 return `<section class="u2-interactive-cloze u2-source-verb-exercise" aria-label="Texto original completo con huecos"><h3>${E(spec.title)}</h3><p class="small muted">Completa cada hueco con la forma correcta del verbo que figura entre paréntesis. Se conserva la distribución original del diálogo y del texto. No se muestran soluciones antes de corregir.</p><div class="u2-cloze-body" lang="en">${parts.join('')}</div>${exam?'':`<div class="u2-cloze-feedback" aria-live="polite">${t.qs.map((q,i)=>`<p><strong>Hueco ${i+1}:</strong> <span class="u2-feedback" id="u2-feedback-${i}"></span></p>`).join('')}</div>`}</section>`;
}
function renderQuestions(t,exam=false,stored=null){
 const st=stored||rec(t).values||{};
 if(t.layout==='wb-choice-inline'&&t.inlineText){
  const passage=E(t.inlineText).replace(/\[\[(\d+)\]\]/g,(m,n)=>{const i=Number(n)-1;if(i<0||i>=t.qs.length)return m;const q=t.qs[i],v=st[i]||'';return `<label class="u2-inline-choice"><span class="visually-hidden">Hueco ${n}</span><select class="${exam?'u2-exam-answer':'u2-answer'} u2-control" data-i="${i}" aria-label="Nostalgia, hueco ${n}: elige A, B, C o D"><option value="">(${n}) Elegir…</option>${q.options.map((o,j)=>`<option value="${E(o)}" ${v===o?'selected':''}>${String.fromCharCode(65+j)} · ${E(o)}</option>`).join('')}</select></label>`;});
  return `<section class="u2-interactive-cloze"><h3>Nostalgia · Reading and Use of English Part 1</h3><p class="small muted">Lee el texto y selecciona la palabra que encaja mejor en cada hueco. Cada desplegable muestra las cuatro opciones originales del Workbook.</p><div class="u2-cloze-body u2-book-passage" lang="en">${passage.replace(/\n\n/g,'<br><br>')}</div>${exam?'':`<div class="u2-cloze-feedback" aria-live="polite">${t.qs.map((q,i)=>`<p><strong>Hueco ${i+1}:</strong> <span id="u2-feedback-${i}" class="u2-feedback"></span></p>`).join('')}</div>`}</section>`;
 }

 if(t.layout==='open-inline-sentences'){
  return `<section class="u2-open-inline-exercise" aria-label="Reescritura formal con huecos editables"><h3>Completa las frases formales</h3><p class="small muted">Escribe las palabras en los huecos de cada frase. Las respuestas admiten alternativas y requieren revisión, no autocorrección automática.</p>${t.qs.map((q,i)=>{const text=String(q.prompt||'').split(/\s*Write the complete (?:formal )?sentence\.?$/i)[0];const chunks=text.split(/_{3,}/),saved=String(st[i]||'').split(/\s*;\s*/);return `<div class="u2-inline-question"><p class="u2-inline-sentence" lang="en"><b>${i+1}.</b> ${chunks.map((part,j)=>E(part)+(j<chunks.length-1?inlineGap(t,i,(saved[j]||''),exam,j,true):'')).join('')}</p></div>`;}).join('')}</section>`;
 }
 if(t.layout==='personal-memory'){
  const texts=[
   ['When I was a child, one of my favourite toys was ', '.'],
   ['I used to play with it ', '.'],
   ['I was particularly fond of it because ', '.'],
   ['Looking back, what I remember most is ', '.']
  ];
  return `<section class="u2-personal-memory" aria-label="Favourite childhood toys · cuatro huecos editables"><h3>Favourite childhood toys · completa tu recuerdo</h3><p class="small muted">El libro plantea una pregunta personal. Esta plantilla opcional te permite escribir la respuesta directamente en cuatro huecos; no es un cloze con solución única.</p>${texts.map(([pre,post],i)=>`<p class="u2-personal-row" lang="en"><label for="u2-memory-${i}">${E(pre)}</label><input class="u2-control u2-answer u2-memory-input" id="u2-memory-${i}" data-i="${i}" type="text" autocomplete="off" value="${E(st[i]||'')}" aria-label="Completa la frase ${i+1}">${E(post)}</p>`).join('')}</section>`;
 }

 if(t.kind==='reference')return `<div class="u2-review-box"><p>Material original de consulta. Puedes leer el texto seleccionable y abrir la página ilustrada.</p><button class="btn secondary" data-lesson-id="${E(t.lesson)}">Volver a la explicación</button></div>`;
 if(t.layout==='multiple-answers'){
  const title=t.title||'Elige todas las opciones válidas';
  return `<div class="u2-multiselect" role="group" aria-label="${E(title)}">${t.qs.map((q,i)=>{
   const sel=String(st[i]||'').split(',').map(x=>x.trim()).filter(Boolean);
   return `<fieldset class="u2-multiselect-question"><legend><b>${i+1}.</b> ${E(q.prompt)}</legend><div class="u2-multiselect-options">${q.options.map((opt,j)=>{const letter=String.fromCharCode(65+j);return `<label class="u2-multiselect-option"><input type="checkbox" data-u2-multi-index="${i}" data-u2-multi-letter="${letter}" ${sel.includes(letter)?'checked':''}><span><b>${letter}</b> · ${E(opt)}</span></label>`}).join('')}</div><input type="hidden" class="${exam?'u2-exam-answer':'u2-answer'}" data-i="${i}" value="${E(sel.join(','))}">${exam?'':`<div id="u2-feedback-${i}" class="u2-feedback" role="status" aria-live="polite"></div>`}</fieldset>`;
  }).join('')}</div>`;
 }
 if(t.layout==='inline-original-text'&&t.inlineText){
  const pattern=/\((\d{1,2})\)\s*_{3,}/g;
  let parts=[],previous=0,numbers=new Set(),match;
  while((match=pattern.exec(t.inlineText))){
   parts.push(E(t.inlineText.slice(previous,match.index)));
   const id=Number(match[1]);
   if(id>=1&&id<=t.qs.length){numbers.add(id);parts.push(`<span class="u2-number">(${id})</span> ${inlineGap(t,id-1,st[id-1]||'',exam)}`)}else parts.push(E(match[0]));
   previous=pattern.lastIndex;
  }
  parts.push(E(t.inlineText.slice(previous)));
  if(numbers.size===t.qs.length){
   return `<section class="u2-interactive-cloze u2-original-inline" aria-label="Texto original con huecos intercalados"><h3>${E(t.inlineTitle||t.title)}</h3><div class="u2-cloze-body" lang="en">${parts.join('')}</div>${exam?'':`<div class="u2-cloze-feedback" aria-live="polite">${t.qs.map((q,i)=>`<p><strong>${i+1}.</strong> <span class="u2-feedback" id="u2-feedback-${i}"></span></p>`).join('')}</div>`}</section>`;
  }
 }
 const verbs=u2VerbTextExercise(t,exam,st);if(verbs)return verbs;
 const cloze=inlineClozeKey(t)?renderInlineCloze(t,exam,st):'';
 if(cloze)return cloze;
 if(t.layout==='paired-choices'&&Array.isArray(t.pairs)){
  return `<div class="u2-paired-exercises" role="group" aria-label="Cinco parejas de frases: un verbo por pareja">${t.pairs.map((pair,i)=>{
   const v=st[i]||'',name=`u2-paired-${exam?'final':'task'}-${i}`;
   const current=pair.options.find(([letter])=>letter===v)?.[1]||'';
   return `<fieldset class="u2-paired-item" data-paired-index="${i}"><legend><strong>Pregunta ${i+1} · Frases ${2*i+1} y ${2*i+2}</strong></legend><div class="u2-paired-sentences" lang="en">${pair.sentences.map((sentence,j)=>`<p><span class="u2-paired-number">${2*i+j+1}.</span> ${E(sentence).replace('___',`<span class="u2-paired-slot" data-pair-slot="${i}">${current?E(current):'________'}</span>`)}</p>`).join('')}</div><div class="u2-paired-options" role="group" aria-label="Elige el mismo verbo para las dos frases">${pair.options.map(([letter,word])=>`<label class="u2-paired-option"><input type="radio" class="${exam?'u2-exam-answer':'u2-answer'}" data-i="${i}" name="${name}" value="${E(letter)}" ${v===letter?'checked':''}><span><b>${E(letter.toUpperCase())}</b> · ${E(word)}</span></label>`).join('')}</div>${exam?'':`<div class="u2-feedback" id="u2-feedback-${i}" role="status" aria-live="polite"></div>`}</fieldset>`;
  }).join('')}</div>`;
 }
 if(t.layout==='dual-matching'&&t.optionGroups){
  return `<div class="u2-dual-matching">${t.optionGroups.map((group,g)=>`<fieldset class="u2-match-set"><legend>${E(group.title)}</legend><p>${E(group.description)}</p><div class="u2-match-options">${group.options.map(([letter,description])=>`<div><b>${E(letter)}</b><span>${E(description)}</span></div>`).join('')}</div><div class="u2-match-answers">${t.qs.slice(g*5,g*5+5).map((question,k)=>{let i=g*5+k;let v=st[i]||'';return `<label for="u2-q-${i}"><b>Speaker ${k+1} · pregunta ${i+1}</b><select id="u2-q-${i}" class="u2-answer u2-control" data-i="${i}"><option value="">Elige una opción (A–F)</option>${group.options.map(([letter,description])=>`<option value="${E(letter)}" ${v===letter?'selected':''}>${E(letter)} · ${E(description)}</option>`).join('')}</select><span class="u2-feedback" id="u2-feedback-${i}" aria-live="polite"></span></label>`}).join('')}</div></fieldset>`).join('')}</div>`;
 }
 return `<div class="u2-questions" role="group" aria-label="Respuestas del ejercicio">${t.qs.map((q,i)=>{
  const v=st[i]||'',labelId=(exam?'u2-final-':'u2-q-')+i;
  if(['fields','choices','open'].includes(t.kind)){
   const inline=questionInline(t,q,i,v,exam);
   if(inline)return `<div class="u2-question"><span class="u2-q-number">${i+1}.</span> ${inline}</div>`;
  }
  let field=t.kind==='choices'?`<div class="u2-optionlist" role="group" aria-label="Opciones pregunta ${i+1}">${q.options.map((x,j)=>`<label><input type="radio" class="${exam?'u2-exam-answer':'u2-answer'}" data-i="${i}" name="${exam?'u2-f':'u2-q'}-${i}" value="${E(x)}" ${v===x?'checked':''}><span>${/^[A-F]$/.test(x)?E(x):String.fromCharCode(65+j)+' · '+E(x)}</span></label>`).join('')}</div>`:t.kind==='fields'?`<input class="${exam?'u2-exam-answer':'u2-answer'} u2-control" id="${labelId}" data-i="${i}" type="text" spellcheck="false" autocomplete="off" value="${E(v)}" placeholder="">`:`<textarea class="${exam?'u2-exam-answer':'u2-answer'} u2-control" id="${labelId}" data-i="${i}" rows="${t.qs.length>4?'2':'4'}" placeholder="">${E(v)}</textarea>${exam?'':`<div class="u2-writing-count">${v.trim()?v.trim().split(/\s+/).length:0} palabras</div>`}`;
  return `<div class="u2-question"><label ${t.kind!=='choices'?`for="${labelId}"`:''}><strong>${i+1}. ${E(q.prompt)}</strong></label>${field}${exam?'':`<div id="u2-feedback-${i}" class="u2-feedback" aria-live="polite"></div>`}</div>`;
 }).join('')}</div>`;
}
// v4.22 · interactive memory consolidation after each SB/WB activity.
const u2BookDeckState={};
function u2DeckCards(t){const filtered=D.cards.filter(c=>c.lesson===t.lesson).sort((a,b)=>Number(!!b.v422)-Number(!!a.v422));return (filtered.length?filtered:D.cards.filter(c=>['changes','past','writing','reading'].includes(c.lesson))).slice(0,9);}
function u2PostDeckContent(t){
 const cards=u2DeckCards(t),v=u2BookDeckState[t.id]||{index:0,flipped:false,order:cards.map((_,i)=>i)};
 if(!cards.length)return '';
 const ix=((v.index%cards.length)+cards.length)%cards.length,c=cards[v.order[ix]??ix];
 return `<div class="mini-card-progress"><strong>${E(t.lesson==='review'?'Repaso final':t.title)} · ${ix+1}/${cards.length}</strong><div class="mini-toolbar"><button type="button" class="btn secondary" data-u2-practice-card="prev">← Atrás</button><button type="button" class="btn secondary" data-u2-practice-card="next">Siguiente →</button><button type="button" class="btn secondary" data-u2-practice-card="shuffle">⇄ Mezclar</button></div></div><button type="button" class="mini-card-face ${v.flipped?'is-flipped':''}" data-u2-practice-card="flip" aria-label="${v.flipped?'Mostrar expresión original':'Mostrar significado y ejemplo'}"><span class="small muted">${v.flipped?'SIGNIFICADO Y EJEMPLO':'EXPRESIÓN EN INGLÉS'}</span><strong>${E(v.flipped?c.back:c.front)}</strong><span>${E(v.flipped?(c.example||'Utiliza esta expresión en una frase propia.'):'Pulsa para ver el significado y un ejemplo.')}</span></button><div class="actions">${v.flipped?`<button class="btn secondary" type="button" data-u2-practice-card="review">Necesito repasar</button><button class="btn" type="button" data-u2-practice-card="known">La recordaba</button>`:'<button class="btn secondary" type="button" data-u2-practice-card="flip">Mostrar respuesta</button>'}</div><p class="small muted">Se puede utilizar Tab, Intro, Espacio y las flechas. En el móvil, desliza a izquierda o derecha para cambiar de tarjeta.</p>`;
}
function u2PostDeck(t){
 if(!['SB','WB'].includes(t.book))return '';
 return `<section class="post-deck card learning-step u2-post-vocabulary" aria-label="Repaso de vocabulario después de la actividad"><details><summary><span class="step-label">Extra · Tarjetas de vocabulario y expresiones</span><span class="step-desc">${u2DeckCards(t).length} tarjetas de refuerzo · después de responder</span></summary><p class="small muted">Intenta recordar antes de girar. Son tarjetas didácticas complementarias, no respuestas oficiales del ejercicio.</p><div class="u2-lesson-mini" data-u2-deck-task="${E(t.id)}">${u2PostDeckContent(t)}</div></details></section>`;
}
function u2OperatePostDeck(container,action){
 const t=D.tasks.find(x=>x.id===container.dataset.u2DeckTask);if(!t)return;
 const cards=u2DeckCards(t),v=u2BookDeckState[t.id]||{index:0,flipped:false,order:cards.map((_,i)=>i)};
 if(action==='prev'||action==='next'){v.index=(v.index+(action==='next'?1:-1)+cards.length)%cards.length;v.flipped=false}
 else if(action==='flip'){v.flipped=!v.flipped}
 else if(action==='shuffle'){const order=cards.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}v.order=order;v.index=0;v.flipped=false}
 else if(action==='known'||action==='review'){
  const c=cards[v.order[v.index]??v.index];state.cards[c.id]={...(state.cards[c.id]||{}),last:action,updated:new Date().toISOString()};persist();v.index=(v.index+1)%cards.length;v.flipped=false;
 }
 u2BookDeckState[t.id]=v;container.innerHTML=u2PostDeckContent(t);
}
function u2SourceReadingForShortPrompts(t){
 if(['u2-sb-30-cloze-3','u2-sb-30-cloze-4'].includes(t.id))return '';
 if(t.book==='EOI'||!['fields','choices','open'].includes(t.kind)||t.lesson==='reading'||t.lesson==='listen2'||t.lesson==='decisions')return '';
 const compact=t.qs.some(q=>(q.prompt||'').length<36||/…|\.\.\./.test(q.prompt||''));
 if(!compact||!U2_READING_SOURCES?.pages)return '';
 const original=U2_READING_SOURCES.pages[t.book+':'+t.page];
 if(!original)return '';
 return `<details class="u2-inline-original-context" open><summary>Enunciado completo del libro · ${E(t.book)} página ${E(t.refpage)}</summary><div class="u2-reading-text" lang="en">${E(original)}</div><p class="small muted">Texto seleccionable de la página original para consultar el contexto. Responde en los campos situados debajo. El facsímil está disponible al final.</p></details>`;
}

function task(tid){const t=D.tasks.find(x=>x.id===tid);if(!t)return overview();if(t.lesson==='review'&&!examState().submitted)return renderReviewExam();const arr=D.tasks.filter(x=>x.lesson===t.lesson),i=arr.indexOf(t),st=rec(t);let s=stats(t.lesson),writ=t.kind==='open',auto=['fields','choices'].includes(t.kind);
const detailType=writ?'Respuesta abierta · sin autocorrección · enviar al tutor':auto?`${t.qs.length} preguntas · autocorrección`:'Material de consulta';
 const exerciseRef=`${label(t)} · ${detailType}`;
 let html=`<div class="page-head exercise-top"><span class="eyebrow">${E(exerciseRef)}</span><h1>${E(t.title)}</h1><div class="actions"><button class="btn secondary" data-lesson-id="${E(t.lesson)}">← Clase</button>${arr[i-1]?`<button class="btn secondary" data-task-id="${E(arr[i-1].id)}">← Anterior</button>`:''}${arr[i+1]?`<button class="btn secondary" data-task-id="${E(arr[i+1].id)}">Siguiente →</button>`:''}</div></div><p class="small muted">Apartado ${i+1}/${arr.length} · progreso de esta clase: ${s.done}/${s.total}</p><div class="u2-infobar"><b>${t.book==='EOI'?'Ampliación EOI original':'Ejercicio del libro original'}.</b> ${writ?'La respuesta se guarda sin nota automática.':auto?'La clave se muestra después de corregir, nunca antes.':'Página de consulta, sin calificación.'} Las lecturas y transcripciones se pueden consultar en texto en esta misma página. El facsímil es una referencia adicional.</div>
${renderMedia(t)}${readingPanel(t)}<div class="u2-task-layout task-layout focus-layout"><section class="card exercise-head"><span class="pill ${t.book==='EOI'?'orange':''}">${E(t.book==='EOI'?'Actividad complementaria EOI':t.book==='SB'?'Ejercicio del Student’s Book':'Ejercicio del Workbook')}</span><h2 class="activity-instructions-title">Qué vas a hacer</h2><p>${E(t.instructions)}</p><details class="explain-mini"><summary>Recordar la explicación (opcional)</summary><p>${E(D.lessons.find(l=>l.id===t.lesson)?.lead||'')}</p><button type="button" class="btn secondary" data-lesson-id="${E(t.lesson)}">Volver a la explicación</button></details><h2 id="u2-answer-area" class="step-label">3 · Responde a las preguntas · ${E(t.book)}</h2>${readingPanel(t)?`<p class="small"><a href="#u2-reading-source">↑ Volver a consultar la lectura original</a></p>`:``}<p class="small muted">${writ?'Respuesta abierta · se guarda para el tutor':auto?'Comprueba las respuestas contestadas, aunque queden huecos pendientes':'Material de consulta del libro'}</p>${u2SourceReadingForShortPrompts(t)}${t.wordBank?.length?`<div class="u2-word-bank" role="note"><b>Banco de palabras del ejercicio</b><p>${t.wordBank.map(w=>`<span>${E(w)}</span>`).join('')}</p></div>`:''}${renderQuestions(t)}</section></div>
${auto?`<div class="u2-controls"><button class="btn" id="grade-unit2">Corregir respuestas</button><button class="btn secondary" id="reset-unit2-task">Nuevo intento sin soluciones</button></div><div class="u2-sr-legend">Aceptamos alternativas indicadas en la clave. Si el enunciado pide justificar, la explicación necesita revisión del tutor.</div>`:writ?`<div class="u2-review-box"><h3>Comprobación orientativa C1</h3><p>¿He completado todos los puntos? ¿Hay ejemplos, cohesión y un registro apropiado? Comprueba los tiempos verbales y las collocations antes de marcar como practicado.</p><label><input type="checkbox" id="u2-selfcheck"> He revisado mi respuesta antes de guardarla</label><div class="u2-controls"><button class="btn" id="save-unit2-open">Guardar como practicado</button><button class="btn secondary" id="copy-unit2-answer">Copiar para el tutor</button></div></div>`:''}<div id="u2-result" role="status" aria-live="polite"></div>${u2PostDeck(t)}${sourceAccordion(t)}`;
return html;}
function normalizeAnswer(q,value){return norm(value).replace(/\s*;\s*/g,'; ')}
function matches(q,v){const targets=Array.isArray(q.answer)?q.answer:[q.answer];return targets.some(k=>normalizeAnswer(q,v)===normalizeAnswer(q,k))}
function collectScreenValues(selector){const values={},groups={};$$(selector).forEach(x=>{if(x.type==='radio'&&!x.checked)return;let i=x.dataset.i;if(i==null)return;if(x.hasAttribute('data-part')){(groups[i] ||= {})[Number(x.dataset.part)]=x.value;}else values[i]=x.value});for(const [i,parts] of Object.entries(groups))values[i]=Object.keys(parts).sort((a,b)=>Number(a)-Number(b)).map(k=>parts[k]||'').join('; ');return values}
function valuesOnScreen(){return collectScreenValues('.u2-answer')}
function saveEditing(){if(route.view!=='task')return;const t=D.tasks.find(x=>x.id===route.task);if(!t||!need(t)||!$('.u2-answer'))return;const old=rec(t),values=valuesOnScreen();const results=Array.isArray(old.results)?old.results.map((r,i)=>String(values[i]||'')===String(old.values?.[i]||'')?r:null):old.results;state.tasks[t.id]={...old,values,results,status:old.status==='graded'?'partial':old.status};persist()}
function checkTask(){
 const t=D.tasks.find(x=>x.id===route.task);if(!t)return;
 const answers=valuesOnScreen(),answered=t.qs.map((q,i)=>{const v=String(answers[i]||'');const compound=[...String(q.prompt||'').matchAll(/_{3,}/g)].length>1&&v.includes(';');return compound?v.split(';').every(part=>part.trim()!==''):v.trim().length>0;});
 const count=answered.filter(Boolean).length;if(!count){toast('Contesta al menos una pregunta para comprobar. Las vacías no cuentan como fallos.');return}
 const previous=rec(t),prev=previous.results||[],results=t.qs.map((q,i)=>answered[i]?matches(q,answers[i]):null);
 const score=results.filter(v=>v===true).length,done=count===t.qs.length;
 state.tasks[t.id]={...previous,values:answers,score,results,answered:count,attempts:(previous.attempts||0)+1,status:done?'graded':'partial',at:new Date().toISOString(),best:Math.max(score,previous.best||0)};
 t.qs.forEach((q,i)=>{if(results[i]===false&&prev[i]!==false)state.errors[t.id+':'+i]=(state.errors[t.id+':'+i]||0)+1});
 persist();paintFeedback(t);updateNav();toast(`${score} correctas de ${count} contestadas · ${t.qs.length-count} pendientes`)
}
function paintFeedback(t){const s=rec(t);if(!Array.isArray(s.results))return;
 t.qs.forEach((q,i)=>{const el=$('#u2-feedback-'+i);if(!el)return;
  if(s.results[i]===null||s.results[i]===undefined){el.className='u2-feedback';el.textContent='';return;}
  const target=Array.isArray(q.answer)?q.answer.join(' / '):q.answer;
  el.className='u2-feedback '+(s.results[i]?'good':'bad');
  el.textContent=(s.results[i]?'✓ Correcto.':`× Revisa: ${target}.`)+(q.explanation?' '+q.explanation:' Consulta la página y la explicación antes de repetir.');
 });
 const results=$('#u2-result');if(results){const n=s.answered??t.qs.length;results.innerHTML=`<div class="scorebar" role="status">${s.score} correctas de ${n} contestadas · ${t.qs.length-n} pendientes · intento ${s.attempts}. Puedes verificar ahora y continuar después.</div>`}
}
function resetTask(){const t=D.tasks.find(x=>x.id===route.task);if(!t)return;state.tasks[t.id]={...rec(t),values:{},results:null,status:'retry'};persist();render();toast('Puedes volver a intentar el ejercicio sin ver las soluciones.')}
function copyOpen(){const t=D.tasks.find(x=>x.id===route.task);if(!t)return;const txt=`English C1 Academy · Unit 2 · ${label(t)} · ${t.title}\n\n`+t.qs.map((q,i)=>q.prompt+'\n'+(valuesOnScreen()[i]||'')).join('\n\n');navigator.clipboard?.writeText(txt).then(()=>toast('Respuesta copiada para el tutor.'),()=>toast('Copia manualmente tu respuesta desde el formulario.'))||toast('Selecciona tu respuesta y cópiala.')}
function progress(){let s=stats();let pending=allT().filter(t=>!completed(t)),incorrect=Object.keys(state.errors).length;const rows=D.lessons.filter(l=>l.id!=='review').map(l=>{const x=stats(l.id);return `<div class="progress-unit"><span><b>${E(l.title)}</b><small>${x.done}/${x.total} · ${x.percent}%</small></span><button class="btn secondary" data-lesson-id="${E(l.id)}">Entrar →</button></div>`}).join('');return `${head('SEGUIMIENTO PERSONAL · UNIT 2','Tu progreso','Guardado en tu navegador de forma independiente de la Unidad 1. Puedes exportar e importar todo el progreso.')}
<div class="grid-3"><div class="card"><span class="muted small">Actividades trabajadas</span><div class="metric">${s.done}/${s.total}</div></div><div class="card"><span class="muted small">Errores registrados</span><div class="metric">${incorrect}</div></div><div class="card"><span class="muted small">Tarjetas repasadas</span><div class="metric">${Object.keys(state.cards).length}/${D.cards.length}</div></div></div><section class="card"><h2>Lecciones y tareas pendientes</h2>${rows}<p class="muted small">No se considera consolidado un contenido por una sola respuesta correcta. Repasa los errores a los 1, 3, 7, 14 y 30 días.</p></section>
<section class="card"><h2>Review · Examen final</h2><p>Student’s Book pp. 26–28 · incluye pronunciación.</p><p><strong>Estado:</strong> ${examState().submitted?'Entregado · corrección orientativa disponible':'Pendiente de entrega'}</p><div class="actions"><button type="button" class="btn" data-view="final">${examState().submitted?'Ver resultado':'Abrir / continuar examen'} →</button></div></section>
<section class="card"><h2>Exportar, importar y continuar en otro dispositivo</h2><p>Exporta un JSON antes de actualizar el ZIP. Esta unidad conserva su propio registro: no modifica las claves ni las respuestas de la Unidad 1.</p><div class="u2-controls"><button class="btn" id="export-unit2">Exportar progreso Unit 2 · JSON</button><button class="btn secondary" id="import-unit2-btn">Importar progreso Unit 2 · JSON</button></div></section><details class="card"><summary><b>Reiniciar solo la Unidad 2</b></summary><p>Esta acción elimina las respuestas, errores, tarjetas e intentos de Unit 2; NO borra la Unidad 1 ni las bibliotecas comunes.</p><button class="btn secondary" id="clear-unit2">Borrar únicamente Unit 2</button></details><section class="card"><h2>Repaso programado</h2><p>${pending.length} actividades sin completar. Las tarjetas pueden señalarse como «recordada» o «necesito repasar»; consulta los vencimientos al volver a la academia.</p><div class="actions"><button class="btn secondary" data-view="cards">Tarjetas de recuperación →</button></div></section>`}
function ratings(c){return state.cards[c.id]||{level:0,next:0}}
const due=c=>!ratings(c).next||ratings(c).next<=Date.now();
const deck=()=>D.cards.filter(x=>activeFilter==='all'||x.lesson===activeFilter);
function activeCard(){const list=deck();if(!list.length)return null;let n=order?.length===list.length?order[Math.max(0,Math.min(cardIndex,order.length-1))]:cardIndex;return list[((n%list.length)+list.length)%list.length]}
function cardHeader(){let c=activeCard(),list=deck(),n=cardIndex+1;return `<div class="study-top-toolbar"><button class="btn secondary" id="card-prev" ${cardIndex<=0?'disabled':''}>← Atrás</button><strong>${n} / ${list.length} · ${list.filter(due).length} pendientes</strong><button class="btn secondary" id="card-next" ${cardIndex>=list.length-1?'disabled':''}>Siguiente →</button><button class="btn secondary" id="card-shuffle">⇄ Mezclar</button></div>`}
function cards(){const list=deck(),c=activeCard();if(!c)return head('VOCABULARY','Sin tarjetas');return `${head('VOCABULARIO · UNIT 2','Vocabulario de la unidad','Practica las palabras en tarjetas, escritura, opciones y contexto. Esta biblioteca complementa los ejercicios originales del Student’s Book y Workbook.')}
<section class="card"><div class="u2-controls"><label for="u2-filter">Contenido <select id="u2-filter" class="u2-control u2-filter"><option value="all">Toda la Unidad 2</option>${D.lessons.map(l=>`<option value="${E(l.id)}" ${activeFilter===l.id?'selected':''}>${E(l.title)}</option>`).join('')}</select></label></div><div class="u2-controls" role="group" aria-label="Cinco maneras de practicar">${[['cards','Tarjetas'],['reverse','Recuerdo ES → EN'],['write','Escribir'],['options','Opciones'],['match','Emparejar']].map(([m,label])=>`<button type="button" class="btn ${mode===m?'':'secondary'}" data-card-mode="${m}">${label}</button>`).join('')}</div>${cardHeader()}<div class="u2-deck-exercise">${cardExercise(c)}</div><div class="u2-controls"><button class="btn secondary" id="card-review">× Necesito repasarla</button><button class="btn" id="card-remember">✓ La recordaba</button></div></section><p class="muted small">Repaso espaciado: los intervalos de recuperación son 1, 3, 7, 14 y 30 días. Las grabaciones originales MP3 se utilizan en Listening y Pronunciation; no se sintetiza voz en esta unidad.</p>`}
function cardExercise(c){if(mode==='cards'||mode==='reverse')return `<button type="button" id="u2-flip-card" class="u2-deck-card" aria-label="Girar tarjeta"><strong>${E(flipped?(mode==='reverse'?c.front:c.back):(mode==='reverse'?c.back:c.front))}</strong>${flipped?`<span>${E(c.example)}</span>`:''}<span class="muted">${flipped?'Volver a la pregunta':'Pulsa o toca para descubrir la respuesta'}</span></button>`;
if(mode==='write')return `<div class="u2-review-box"><p>Recuerda la expresión inglesa para: <strong>${E(c.back)}</strong></p><label for="u2-card-answer">Escribe la expresión inglesa</label><input class="u2-control" id="u2-card-answer" type="text" autocomplete="off"><div class="u2-controls"><button class="btn" id="card-check">Corregir</button></div><div id="card-result" role="status" aria-live="polite"></div></div>`;
if(mode==='options'){let opts=[c,...D.cards.filter(x=>x.id!==c.id)].slice(0,4).sort((a,b)=>(a.id.localeCompare(b.id)));return `<div class="u2-review-box"><p>Selecciona el significado de <strong>${E(c.front)}</strong>:</p><div class="u2-optionlist">${opts.map(x=>`<label><input type="radio" name="card-choice" value="${E(x.id)}">${E(x.back)}</label>`).join('')}</div><div class="u2-controls"><button id="card-check" class="btn">Comprobar</button></div><div id="card-result" role="status" aria-live="polite"></div></div>`}
if(mode==='match'){if(!pairGame)pairGame=generatePairs();return `<div class="u2-review-box"><p>Selecciona los pares expresión–significado.</p><div class="matching" role="group" aria-label="Empareja expresiones">${pairGame.items.map((x,i)=>`<button class="${pairGame.found.includes(x.id)?'matched':pairGame.choice.includes(i)?'chosen':''}" ${pairGame.found.includes(x.id)?'disabled':''} data-pair="${i}" type="button">${E(x.text)}</button>`).join('')}</div><p>${pairGame.found.length}/4 parejas correctas · ${pairGame.mistakes} fallos</p><button class="btn secondary" id="pairs-new">Nuevo juego</button></div>`}
return ''}
function generatePairs(){const a=deck().slice(0,4);return {items:[...a.map(c=>({id:c.id,side:'en',text:c.front})),...a.map(c=>({id:c.id,side:'es',text:c.back}))].sort(()=>Math.random()-.5),choice:[],found:[],mistakes:0}}
function pairing(i){const p=pairGame;if(!p||p.found.includes(p.items[i].id))return;p.choice.push(i);if(p.choice.length===2){let [a,b]=p.choice.map(j=>p.items[j]);if(a.id===b.id&&a.side!==b.side)p.found.push(a.id);else p.mistakes++;p.choice=[]}render()}
function cardCheck(){const c=activeCard();let v=mode==='options'?$('input[name="card-choice"]:checked')?.value||'':$('#u2-card-answer')?.value||'';if(!v){toast('Responde antes de comprobar.');return}let right=mode==='options'?v===c.id:norm(v)===norm(c.front);$('#card-result').innerHTML=`<div class="u2-feedback ${right?'good':'bad'}">${right?'✓ Correcto.':'× La respuesta es '+E(mode==='options'?c.back:c.front)}</div>`}
function rate(value){let c=activeCard();if(!c)return;let r=ratings(c),level=value?Math.min((r.level||0)+1,5):0,days=[0,1,3,7,14,30][level];state.cards[c.id]={level,next:Date.now()+(days||1)*86400000,reviewed:new Date().toISOString(),last:value?'known':'forgotten'};persist();cardIndex=Math.min(cardIndex+1,deck().length-1);flipped=false;render();toast(value?'Tarjeta programada para recordar.':'Tarjeta marcada para repasar mañana.')}
/* Unidad 2 no utiliza voz sintética: solo los MP3 originales enlazados. */
function stopSpeech(){}
function exportProgress(){let blob=new Blob([JSON.stringify({app:'English C1 Academy',unit:2,exported:new Date().toISOString(),...state},null,2)],{type:'application/json'}),href=URL.createObjectURL(blob),link=document.createElement('a');link.href=href;link.download='English_C1_Academy_Unit2_progreso.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);toast('Progreso de Unit 2 exportado.')}
async function importProgress(file){try{let o=JSON.parse(await file.text());if(o.unit!==2||o.version!==1||!o.tasks||!o.cards)throw Error('El archivo no corresponde al progreso Unit 2.');if(!confirm('¿Sustituir el progreso actual de la Unidad 2 por el del archivo? La Unidad 1 no cambiará.'))return;state={...boot(),...o};persist();navigate('progress');toast('Progreso de Unit 2 importado.')}catch(e){toast('Importación rechazada: '+e.message)}}
/* Final review: all non-reference items of the actual SB Unit 2 review, no keys before submission.
   Dedicated progress so prior lesson attempts never pre-fill or grade the examination. */
let reviewStep=0,reviewScreen='intro';
const reviewTasks=()=>D.tasks.filter(t=>t.lesson==='review'&&t.kind!=='reference').sort((a,b)=>{
  if(a.num==='RUE Part 1 · 1'&&b.num==='RUE Part 1 · 2')return -1;
  if(a.num==='RUE Part 1 · 2'&&b.num==='RUE Part 1 · 1')return 1;
  return 0;
});
const examState=()=>state.finalExam||{version:1,answers:{},submitted:false};
function setExamAnswer(tid,i,val){
 let x=state.finalExam||{version:1,answers:{},submitted:false};
 if(x.submitted)return;
 x.answers[tid] ||= {};
 x.answers[tid][i]=val;
 state.finalExam=x;persist();
}
function examOutput(){
 let tasks=reviewTasks(),total=0,right=0;
 let segments=[];
 for(let t of tasks){let ans=examState().answers?.[t.id]||{},correct=0;
  if(['fields','choices'].includes(t.kind)){
   for(let i=0;i<t.qs.length;i++){total++;if(matches(t.qs[i],ans[i]||'')){correct++;right++;}}
  }
  segments.push({id:t.id,label:t.title,correct,total:t.kind==='open'?0:t.qs.length});
 }
 return{right,total,segments};
}
function reviewExamIntro(){
 const tasks=reviewTasks(),x=examState(),out=examOutput(),completed=tasks.filter(t=>t.qs.every((q,i)=>String(x.answers?.[t.id]?.[i]||'').trim())).length;
 const top=head('UNIT 2 · REVIEW ORIGINAL DEL STUDENT’S BOOK','Examen de la unidad · Review','El examen es la sección Review del SB, páginas 26–28. Puedes elegir cualquiera de sus actividades, sin realizar las anteriores.');
 return top+`<section class="card exam-intro"><span class="pill">${out.total} respuestas autocorregibles · ${tasks.length} actividades originales</span><h2>Instrucciones</h2><p>Responde sin pistas ni soluciones. <strong>Puedes entrar directamente en Grammar, Vocabulary, Pronunciation o cualquier ejercicio</strong> pulsando su nombre en la lista. Las respuestas se guardan al escribir y puedes cambiar de actividad en cualquier momento.</p><p>La puntuación automática considera solo los ítems cerrados. Producción abierta y pronunciación requieren revisión del tutor; los audios MP3 originales no están incluidos.</p><p class="small muted">Puedes empezar por cualquier actividad, por ejemplo Grammar, y volver a otra después. ${completed} de ${tasks.length} apartados completos.</p><div class="exam-syllabus" role="group" aria-label="Elegir actividad del examen">${tasks.map((t,i)=>{const n=Object.values(x.answers?.[t.id]||{}).filter(v=>String(v||'').trim()).length;return `<button type="button" class="exam-syllabus-row exam-syllabus-link" data-review-step="${i}" aria-label="Ir directamente al ejercicio ${i+1}: ${E(t.title)}"><b>${i+1}. ${E(t.title)}</b><span>${E(label(t))}</span><small>${n?`${n} guardadas · `:''}${t.kind==='open'?'Corrección docente':`${t.qs.length} respuestas`} <span aria-hidden="true">→</span></small></button>`}).join('')}</div><div class="actions">${x.submitted?`<button class="btn" id="review-show-results">Ver corrección del Review →</button><button class="btn secondary" id="restart-review-exam">Nuevo intento</button>`:`<button class="btn" id="review-start">${completed?'Continuar Review':'Empezar Review →'}</button><button class="btn secondary" id="submit-review">Entregar Review y corregir →</button>`}<button class="btn secondary" data-view="overview">← Lecciones de Unit 2</button></div></section>${x.submitted?`<div class="card"><h2>Último Review</h2><p>${out.right}/${out.total} correctas en la parte autocorregible (${out.total?Math.round(100*out.right/out.total):0} %). La evaluación de las tareas abiertas está pendiente.</p><button class="btn secondary" id="review-show-results">Ver resultado →</button></div>`:''}`;
}
function reviewExamResults(){
 const tasks=reviewTasks(),x=examState(),out=examOutput(),pct=out.total?Math.round(100*out.right/out.total):0;
 return head('REVIEW ORIGINAL ENTREGADO','Corrección del Review · Unit 2',`Entrega: ${x.submittedAt||''}`)+
 `<section class="exam-result-hero"><div><div class="exam-big-score">${(pct/10).toFixed(1)}<span>/10</span></div><p class="small">${pct}% · parte autocorregible</p></div><div><h2>${pct>=80?'Buen resultado en los ejercicios cerrados':'Hay contenidos que requieren refuerzo'}</h2><p>${out.right} aciertos de ${out.total}. La nota no incluye las tareas abiertas ni la pronunciación oral. No equivale a una nota oficial EOI.</p></div></section><div class="section-head"><h2>Resultados por actividad</h2></div><div class="grid-2">${tasks.map((t,i)=>{let ans=x.answers?.[t.id]||{},n=['fields','choices'].includes(t.kind)?t.qs.filter((q,j)=>matches(q,ans[j]||'')).length:0;return `<div class="card exam-skill"><div class="exam-skill-top"><b>${i+1}. ${E(t.title)}</b><strong>${t.kind==='open'?'Tutor':n+'/'+t.qs.length}</strong></div><div class="exam-bar"><span style="width:${t.kind==='open'?0:Math.round(100*n/t.qs.length)}%"></span></div></div>`}).join('')}</div><div class="section-head"><h2>Aciertos y errores, pregunta por pregunta</h2></div><p class="small muted">Las soluciones aparecen solo después de entregar.</p><div class="exam-solutions u2-exam-audit">${tasks.map((t,n)=>{let answers=x.answers?.[t.id]||{};return `<details class="card exam-feedback-group"><summary>${n+1}. ${E(t.title)} ${['fields','choices'].includes(t.kind)?`· ${t.qs.filter((q,i)=>matches(q,answers[i]||'')).length}/${t.qs.length}`:'· respuesta abierta'}</summary>${t.qs.map((q,j)=>`<div class="exam-solution-item ${['fields','choices'].includes(t.kind)?matches(q,answers[j]||'')?'is-correct':'is-incorrect':''}"><p><b>${E(q.prompt)}</b></p><p>Tu respuesta: ${E(answers[j]||'(sin responder)')}</p>${['fields','choices'].includes(t.kind)?`<p>${matches(q,answers[j]||'')?'✓ Correcto':`Solución: ${E(Array.isArray(q.answer)?q.answer.join(' / '):q.answer)}`}</p>`:'<p>Pendiente de revisión docente.</p>'}</div>`).join('')}</details>`}).join('')}</div><div class="actions"><button class="btn secondary" id="review-back-index">← Portada del examen</button><button class="btn" id="restart-review-exam">Repetir Review →</button><button class="btn secondary" data-view="progress">Mi progreso</button></div>`;
}
function renderReviewExam(){
 if(reviewScreen==='intro')return reviewExamIntro();
 if(reviewScreen==='results')return examState().submitted?reviewExamResults():reviewExamIntro();
 if(examState().submitted)return reviewExamResults();
 let tasks=reviewTasks(),x=examState(),t=tasks[Math.min(reviewStep,tasks.length-1)],i=tasks.indexOf(t);
 let filled=tasks.filter(t=>t.qs.every((q,j)=>String(x.answers?.[t.id]?.[j]||'').trim())).length;
 let top=`<div class="page-head exercise-top"><span class="eyebrow">${E(label(t))} · ${t.kind==='open'?'Respuesta abierta · sin autocorrección · enviar al tutor':`${t.qs.length} preguntas · autocorrección al entregar`}</span><h1>${E(t.title)}</h1><div class="actions"><button class="btn secondary" id="review-back-index">← Clase</button><button class="btn secondary" id="review-prev" ${i===0?'disabled':''}>← Anterior</button><button class="btn secondary" id="review-next" ${i===tasks.length-1?'disabled':''}>Siguiente →</button></div></div>`;
 let status=`<div class="exam-status"><strong>${filled} de ${tasks.length} actividades completas · ${i+1}/${tasks.length}</strong><div class="meter"><span style="width:${tasks.length?Math.round(100*filled/tasks.length):0}%"></span></div></div>`;
 let nav=`<details class="exam-jump"><summary>Ir a otra actividad del Review</summary><div class="exam-section-nav" aria-label="Apartados del Review">${tasks.map((q,j)=>`<button type="button" class="exam-step ${j===i?'active':''}" data-review-step="${j}" ${i===j?'aria-current="step"':''}>${j+1}. ${E(q.title)}</button>`).join('')}</div></details>`;
 return top+status+nav+`<div class="task-layout exam-layout"><div class="work-pane"><section class="exercise-head"><span class="pill">Original del Student’s Book · Review</span><p>${E(t.instructions)}</p><p class="small muted">No aparecen soluciones hasta entregar todo el Review.</p></section>${renderMedia(t)}${readingPanel(t)}<section class="card"><h2 id="u2-answer-area">Responde a las preguntas</h2>${t.wordBank?.length?`<div class="u2-word-bank"><b>Banco de palabras del ejercicio</b><p>${t.wordBank.map(w=>`<span>${E(w)}</span>`).join('')}</p></div>`:''}${renderQuestions(t,true,x.answers?.[t.id]||{})}</section><div class="exam-bottom-actions"><button class="btn secondary" id="review-prev" ${i===0?'disabled':''}>← Ejercicio anterior</button>${i===tasks.length-1?'':`<button class="btn" id="review-next">Ejercicio siguiente →</button>`}<button class="btn secondary" id="review-back-index">Ver todas las actividades</button><button class="btn" id="submit-review">Entregar Review y corregir →</button></div><p class="small muted">Puedes ir a cualquier ejercicio del Review desde el listado. Las respuestas se guardan automáticamente.</p>${sourceAccordion(t)}</div></div>`;
}

function submitReview(){
 if(!confirm('¿Entregar el Review? Después de la entrega podrás consultar las soluciones de los ítems cerrados; no podrás modificar este intento.'))return;
 let x=state.finalExam||{version:1,answers:{}};
 x.submitted=true;x.submittedAt=new Date().toISOString();state.finalExam=x;reviewScreen='results';persist();render();
}
function render(){route=readHash();const content=route.view==='overview'?overview():route.view==='lesson'?lesson(route.lesson):route.view==='task'?task(route.task):route.view==='cards'?cards():route.view==='final'?renderReviewExam():progress();$('#view').innerHTML=content;updateNav();if(route.view==='task'){let t=D.tasks.find(x=>x.id===route.task);if(t&&Array.isArray(rec(t).results))paintFeedback(t);if(t&&rec(t).status==='practised')$('#u2-result').innerHTML='<div class="scorebar">Respuesta abierta guardada, pendiente de revisión docente.</div>'}}
function init(){initSettings();render();const m=window.matchMedia('(max-width:840px)');if(m.matches)$('#sidebar').inert=true;
 document.addEventListener('click',e=>{const choice=e.target.closest('[data-u2-option]');if(choice){const i=choice.dataset.u2Option;const zone=choice.closest('.u2-inline-question,.u2-interactive-cloze')||document;const field=zone.querySelector(`input[data-i="${i}"]`);if(field){field.value=choice.dataset.optionValue;field.dispatchEvent(new Event('input',{bubbles:true}));field.focus();const o=choice.closest('details');if(o)o.open=false;}return;}let jump=e.target.closest('[data-review-step]');if(jump){if(examState().submitted){reviewScreen='results';render();return;}reviewStep=Number(jump.dataset.reviewStep);reviewScreen='questions';state.finalExam ||= {version:1,answers:{},submitted:false};state.finalExam.lastStep=reviewStep;persist();render();window.scrollTo(0,0);return;}let b=e.target.closest('[data-lesson-id],[data-task-id],[data-view],[data-card-mode],[data-pair],[data-u2-zoom]');if(b){if(b.dataset.lessonId){navigate('lesson',b.dataset.lessonId);return}if(b.dataset.taskId){navigate('task',D.tasks.find(t=>t.id===b.dataset.taskId).lesson,b.dataset.taskId);return}if(b.dataset.view){navigate(b.dataset.view);return}if(b.dataset.cardMode){mode=b.dataset.cardMode;flipped=false;pairGame=null;render();return}if(b.dataset.pair!=null){pairing(+b.dataset.pair);return}if(b.dataset.u2Zoom!=null){const p=b.closest('.u2-book-pane');if(!p)return;const on=p.classList.toggle('zoomed');b.setAttribute('aria-pressed',String(on));b.textContent=on?'Reducir imagen −':'Ampliar imagen +';return}}
 const x=e.target.closest('button');if(!x)return;switch(x.id){case'nav-toggle':{let side=document.body.classList.toggle('sidebar-collapsed');$('#sidebar').inert=side; x.setAttribute('aria-expanded',String(!side));x.textContent=side?'›':'‹';break}case'menu-btn':openSidebar();break;case'top-menu-btn':togglePrimaryMenu();break;case'mobile-resources-trigger':toggleMobileResources();break;case'mobile-resources-close':closeMobileResources();break;case'mobile-font-decrease':fontStep(-.1);break;case'mobile-font-increase':fontStep(.1);break;case'mobile-theme-toggle':applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');break;case'mobile-open-index':openSidebar();break;case'mobile-index-close':closeSidebar();break;case'font-decrease':fontStep(-.1);break;case'font-increase':fontStep(.1);break;case'theme-toggle':applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');break;case'review-back-index':reviewScreen='intro';render();window.scrollTo(0,0);break;case'review-show-results':reviewScreen='results';render();window.scrollTo(0,0);break;case'review-start':if(examState().submitted){reviewScreen='results';}else{state.finalExam ||= {version:1,answers:{},submitted:false};reviewScreen='questions';reviewStep=Math.min(reviewTasks().length-1,examState().lastStep||0);}render();window.scrollTo(0,0);break;case'review-prev':state.finalExam ||= {version:1,answers:{},submitted:false};reviewScreen='questions';reviewStep=Math.max(0,reviewStep-1);state.finalExam.lastStep=reviewStep;persist();render();window.scrollTo(0,0);break;case'review-next':state.finalExam ||= {version:1,answers:{},submitted:false};reviewScreen='questions';reviewStep=Math.min(reviewTasks().length-1,reviewStep+1);state.finalExam.lastStep=reviewStep;persist();render();window.scrollTo(0,0);break;case'submit-review':submitReview();break;case'restart-review-exam':if(confirm('¿Empezar otro Review? Se sustituirá el examen anterior; el trabajo de las lecciones seguirá guardado.')){state.finalExam={version:1,answers:{},submitted:false};reviewStep=0;reviewScreen='intro';persist();render();}break;case'grade-unit2':checkTask();break;case'save-unit2-open':saveOpen();break;case'copy-unit2-answer':copyOpen();break;case'reset-unit2-task':resetTask();break;case'export-unit2':exportProgress();break;case'import-unit2-btn':$('#import-unit2').click();break;case'clear-unit2':if(confirm('Se borrará solo el progreso de Unit 2. ¿Continuar?')){state=boot();persist();navigate('progress')}break;case'card-prev':cardIndex=Math.max(0,cardIndex-1);flipped=false;render();break;case'card-next':cardIndex=Math.min(deck().length-1,cardIndex+1);flipped=false;render();break;case'card-shuffle':order=deck().map((_,i)=>i).sort(()=>Math.random()-.5);cardIndex=0;flipped=false;render();break;case'u2-flip-card':flipped=!flipped;render();$('#u2-flip-card')?.focus();break;case'card-remember':rate(1);break;case'card-review':rate(0);break;case'card-check':cardCheck();break;case'pairs-new':pairGame=generatePairs();render();break;}
 });
 document.addEventListener('error',e=>{if(e.target.matches?.('audio[data-u2-local-audio]')){const k=e.target.dataset.u2LocalAudio,info=U2_AUDIO_FILES[k],el=document.querySelector(`[data-u2-audio-status="${k}"]`);if(el&&info)el.innerHTML=`MP3 aún no encontrado. Coloca <code>${E(info.filename)}</code> en <code>${E(info.folder)}/</code> junto a la carpeta de la academia y vuelve a abrir esta página.`;}},true);
 $('#sidebar-mask').addEventListener('click',closeSidebar);$('#mobile-resources-backdrop').addEventListener('click',closeMobileResources);$('#import-unit2').addEventListener('change',e=>{if(e.target.files?.[0])importProgress(e.target.files[0]);e.target.value=''});
 document.addEventListener('input',e=>{if(e.target.classList.contains('u2-exam-answer')){let vals=collectScreenValues('.u2-exam-answer');for(const [i,v] of Object.entries(vals))setExamAnswer(reviewTasks()[reviewStep].id,i,v);}if(e.target.classList.contains('u2-answer')){saveEditing();const ta=e.target;if(ta.tagName==='TEXTAREA'){let count=ta.closest('.u2-question')?.querySelector('.u2-writing-count');if(count)count.textContent=ta.value.trim()?ta.value.trim().split(/\s+/).length+' palabras':'0 palabras'}}});document.addEventListener('change',e=>{if(e.target.matches('[data-u2-multi-index]')){const g=e.target.closest('fieldset');if(g){const letters=[...g.querySelectorAll('[data-u2-multi-index]:checked')].map(el=>el.dataset.u2MultiLetter).sort().join(',');const target=g.querySelector('input[data-i]');if(target){target.value=letters;target.dispatchEvent(new Event('input',{bubbles:true}));}}}if(e.target.matches('.u2-paired-option input[type=radio]')){const fieldset=e.target.closest('[data-paired-index]');const text=e.target.closest('label')?.querySelector('span')?.textContent?.split('·').slice(1).join('·').trim()||'';if(fieldset)fieldset.querySelectorAll('.u2-paired-slot').forEach(el=>el.textContent=text||'________');}if(e.target.classList.contains('u2-exam-answer')){let vals=collectScreenValues('.u2-exam-answer');for(const [i,v] of Object.entries(vals))setExamAnswer(reviewTasks()[reviewStep].id,i,v);}if(e.target.classList.contains('u2-answer'))saveEditing();if(e.target.id==='u2-filter'){activeFilter=e.target.value;cardIndex=0;order=null;pairGame=null;flipped=false;render()}});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-u2-practice-card]');if(!b)return;const container=b.closest('[data-u2-deck-task]');if(!container)return;u2OperatePostDeck(container,b.dataset.u2PracticeCard);if(b.dataset.u2PracticeCard==='flip')container.querySelector('[data-u2-practice-card="flip"]')?.focus();});
 document.addEventListener('keydown',e=>{const el=e.target.closest?.('[data-u2-deck-task]');if(!el||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();u2OperatePostDeck(el,e.key==='ArrowRight'?'next':'prev');el.querySelector('[data-u2-practice-card="flip"]')?.focus();}});
 let u2DeckTouch=null;
 document.addEventListener('touchstart',e=>{const root=e.target.closest?.('[data-u2-deck-task]');if(root&&e.touches.length===1)u2DeckTouch={root,x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
 document.addEventListener('touchend',e=>{if(!u2DeckTouch||e.changedTouches.length!==1)return;const d=u2DeckTouch;u2DeckTouch=null;const dx=e.changedTouches[0].clientX-d.x,dy=e.changedTouches[0].clientY-d.y;if(Math.abs(dx)>60&&Math.abs(dy)<65&&document.body.contains(d.root))u2OperatePostDeck(d.root,dx<0?'next':'prev');},{passive:true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSidebar();closeMobileResources();closePrimaryMenu();}if(route.view==='cards'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){if(e.key==='ArrowRight'&&cardIndex<deck().length-1){cardIndex++;flipped=false;render()}if(e.key==='ArrowLeft'&&cardIndex>0){cardIndex--;flipped=false;render()}if((e.key===' '||e.key==='Enter')&&document.activeElement?.id==='u2-flip-card'){e.preventDefault();flipped=!flipped;render();$('#u2-flip-card')?.focus()}}});let startX=null;$('#view').addEventListener('touchstart',e=>{if(route.view==='cards'&&e.touches.length===1)startX=e.touches[0].clientX},{passive:true});$('#view').addEventListener('touchend',e=>{if(route.view==='cards'&&startX!==null){let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55){cardIndex=Math.max(0,Math.min(deck().length-1,cardIndex+(dx<0?1:-1)));flipped=false;render()}startX=null}},{passive:true});
 window.addEventListener('hashchange',render);
}
init();
})();
