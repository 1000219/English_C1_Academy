'use strict';
/* English C1 Academy v4.4 · aplicación estática y recursos opcionales de Drive. */
(() => {
 const DATA=COURSE_DATA;
 const EXAM_SECTIONS=[
  {id:'sb-19-Review-modals',name:'Modal verbs',sub:'SB p. 12 · Language focus',group:'grammar'},
  {id:'sb-19-Spelling-1',name:'Spelling 1',sub:'SB p. 12 · comprensión del email',group:'open'},
  {id:'sb-19-Spelling-2',name:'Spelling 2',sub:'SB p. 12 · ocho errores',group:'spelling'},
  {id:'sb-20-Review-word-formation',name:'Word formation',sub:'SB p. 13 · Rewarding Children',group:'wordformation'},
  {id:'sb-20-Review-collocations',name:'Vocabulary',sub:'SB p. 13 · Challenge and achievement',group:'collocations'},
  {id:'sb-20-Informal-email',name:'Writing',sub:'SB p. 13 · informal email',group:'open'},
  {id:'sb-21-Pronunciation-1',name:'Pronunciation 1',sub:'SB p. 14 · sílabas tónicas',group:'open'},
  {id:'sb-21-Pronunciation-2',name:'Pronunciation 2',sub:'SB p. 14 · audio 1.2',group:'unavailable'},
  {id:'sb-21-Pronunciation-3',name:'Pronunciation 3',sub:'SB p. 14 · discusión',group:'open'},
  {id:'sb-21-Pronunciation-4',name:'Pronunciation 4',sub:'SB p. 14 · formación de nombres',group:'pronunciation'},
  {id:'sb-21-Pronunciation-5',name:'Pronunciation 5',sub:'SB p. 14 · audio 1.3',group:'unavailable'},
  {id:'sb-21-Pronunciation-6',name:'Snakes and ladders',sub:'SB p. 14 · juego y producción oral',group:'open'}
 ];
 const MENU_KEY='english_c1_academy_u1_nav_collapsed';
 const FONT_KEY='english_c1_academy_font_scale';
 const THEME_KEY='english_c1_academy_theme';
 function applyTheme(mode){document.documentElement.dataset.theme=mode;const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute('content',mode==='dark'?'#102326':'#F3F2EC');const b=document.getElementById('theme-toggle');if(b){const dark=mode==='dark';b.textContent=dark?'☀':'☾';b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');b.title=dark?'Modo claro':'Modo oscuro';}const lb=document.querySelector('[data-library-theme]');if(lb){const dark=mode==='dark';lb.textContent=dark?'☀':'☾';lb.setAttribute('aria-pressed',String(dark));lb.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');}const mb=document.getElementById('mobile-theme-toggle');if(mb){const dark=mode==='dark';mb.textContent=dark?'☀':'☾';mb.setAttribute('aria-pressed',String(dark));mb.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');}}
 function initTheme(){let v='light';try{v=localStorage.getItem(THEME_KEY)||'light'}catch(_){}applyTheme(v)}
 let currentFontScale=1;
 function setFontScale(change){currentFontScale=Math.round(Math.max(.9,Math.min(1.7,currentFontScale+change))*10)/10;document.documentElement.style.fontSize=(16*currentFontScale)+'px';document.documentElement.classList.toggle('academy-large-text',currentFontScale>=1.3);try{localStorage.setItem(FONT_KEY,String(currentFontScale))}catch(_){};}
 function initFontScale(){try{const val=Number(localStorage.getItem(FONT_KEY)||1);if(Number.isFinite(val))currentFontScale=Math.round(Math.max(.9,Math.min(1.7,val))*10)/10}catch(_){}document.documentElement.style.fontSize=(16*currentFontScale)+'px';document.documentElement.classList.toggle('academy-large-text',currentFontScale>=1.3)}
 const FOCUS_KEY='english_c1_academy_u1_focus_prefs';
 const KEY='english_c1_academy_ready_u1_v2';
 const OLDKEY='english_c1_academy_ready_u1_v1';
 const $=s=>document.querySelector(s);
 const el=document.getElementById('view');
 const idOf=l=>DATA.tasks.filter(t=>t.lesson===l);
 const gradeable=t=>t.kind==='choices'||t.kind==='fields';
 const countable=t=>gradeable(t)||t.kind==='open';
 const iso=()=>new Date().toISOString();
 const today=()=>new Date().toLocaleDateString('es-ES');
 const clean=s=>String(s??'').normalize('NFKC').toLowerCase().trim().replace(/[‘’´`]/g,"'").replace(/[\u2010-\u2015]/g,'-').replace(/[.,!?;:]/g,'').replace(/\s+/g,' ');
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function blank(){return {version:2,created:iso(),tasks:{},cardRatings:{},lexRatings:{},lexPractice:{},errors:{},exam:{draft:null,attempts:[],reviewDraft:null,reviewAttempts:[]},prep:{},video:{answers:{},checks:{}}}}
 function load(){try{let t=JSON.parse(localStorage.getItem(KEY)||'null');if(t&&t.version===2&&typeof t.tasks==='object'&&typeof t.cardRatings==='object'){if(!t.exam)t.exam={draft:null,attempts:[]};if(!t.exam.reviewAttempts)t.exam.reviewAttempts=[];if(!('reviewDraft' in t.exam))t.exam.reviewDraft=null;if(!t.prep)t.prep={};if(!t.lexRatings)t.lexRatings={};if(!t.lexPractice)t.lexPractice={};if(!t.video)t.video={answers:{},checks:{}};t.grammarSource||={};return t;}}catch(e){}return blank()}
 let state=load();
 if(state.keyAuditRevision!==446){for(const t of DATA.tasks){const r=state.tasks[t.id];if(r&&t.key_audit==='cotejada'){delete r.results;delete r.score;delete r.best;r.status='retry';}}state.keyAuditRevision=446;}
 for(const [k,v] of Object.entries(state.cardRatings||{})){const id='lesson-'+k;if(!state.lexRatings[id])state.lexRatings[id]={level:v.level||0,last:v.last||'known',next:v.next||iso(),at:v.reviewed||iso()};}
 let ui={cardOrder:null,mode:'home',lesson:null,task:null,page:0,flipped:false,cardIndex:0,deck:'all',match:null,matchPick:[],lexTab:'cards',lexDirection:'es',lexIndex:0,lexFlip:false,lexResult:null,lexOrder:null,lexKind:null,lexFilter:'all',lexRandom:false,lexOrderKey:'',matchActive:0,typingCard:0,testSection:0,examReport:false,prepTask:null,recallTarget:null,extraDeckState:{},activeUnit:1};
 const audioState={ready:{}, manualUrls:{}, pending:{}};
 function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch(e){notify('El navegador no permite guardar aquí: exporta el JSON para conservar tu progreso.');return false}}
 function notify(msg){let t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(notify.timer);notify.timer=setTimeout(()=>{t.hidden=true},4200)}
 function pageNum(t,n){return (t.book==='SB'?n-7:n-3)}
 function titleOf(t){return t.book==='EOI'?'EOI · complemento propio':`${t.book} · página ${pageNum(t,t.page)} · ejercicio ${t.num}`}
 function lessonName(l){return l.title.replace(/:.*$/,'')}
 function getData(t){return state.tasks[t.id]||{values:{},attempts:0}}
 function completed(t){return Boolean(getData(t).status==='graded'||getData(t).status==='practised')}
 function allCount(){return DATA.tasks.filter(countable)}
 function totalDone(){return allCount().filter(completed).length}
 function completion(l){const t=idOf(l).filter(countable);return {done:t.filter(completed).length,total:t.length}}
 function markError(t,i){const key=t.id+':'+i;state.errors[key]=(state.errors[key]||0)+1}
 function scrollTop(){window.scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true})}
 // Identificador centralizado para las 12 unidades futuras.
 function activeUnitNumber(){const n=Number(ui.activeUnit)||1;return Number.isInteger(n)&&n>=1&&n<=12?n:1}
 function activeUnitRoute(){const n=activeUnitNumber();return n===1?'unit1':`unit${n}`;}
 function mobileModeTab(){
   if(ui.mode==='home')return 'home';
   if(ui.mode==='unit1')return 'unit';
   if(ui.mode==='progress')return 'progress';
   if(['lexunit','studyspeaking','studyconnectors','studyformation','lexphrasal','lexirregular','grammarhub','grammartopic','audios','video','help','game'].includes(ui.mode))return 'resources';
   return 'index';
 }
 function syncMobileNavigation(){
   const n=activeUnitNumber(),unitText=`Unidad ${String(n).padStart(2,'0')}`;
   const unitButton=document.querySelector('[data-mobile-nav="unit"]');
   if(unitButton){
     unitButton.querySelector('#mobile-unit-label').textContent='Unidades';
     unitButton.setAttribute('aria-label','Seleccionar unidad del curso');
   }
   const selected=mobileModeTab();
   document.querySelectorAll('[data-mobile-nav]').forEach(b=>{
      const active=b.dataset.mobileNav===selected;b.classList.toggle('active',active);
      if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
   });
   if(window.matchMedia('(max-width:840px)').matches){
      const side=$('#sidebar');if(!side.classList.contains('open')){side.inert=true;side.setAttribute('aria-hidden','true')}
   }
 }
 function closeMobileResources(restoreFocus=false){
   const panel=document.querySelector('#mobile-resources'),backdrop=document.querySelector('#mobile-resources-backdrop'),b=document.querySelector('[data-mobile-nav="resources"]');
   if(!panel)return;
   const wasOpen=!panel.hidden;panel.hidden=true;backdrop.hidden=true;$('#shell').inert=false;b?.setAttribute('aria-expanded','false');
   document.body.classList.remove('mobile-resources-open');
   if(wasOpen&&restoreFocus)b?.focus({preventScroll:true});
 }
 function toggleMobileResources(){
   const panel=$('#mobile-resources'),open=panel.hidden;
   closeMenu();if(!open){closeMobileResources(true);return;}
   panel.hidden=false;$('#mobile-resources-backdrop').hidden=false;$('#shell').inert=true;
   document.querySelector('[data-mobile-nav="resources"]')?.setAttribute('aria-expanded','true');
   document.body.classList.add('mobile-resources-open');
   panel.querySelector('#mobile-resources-close')?.focus({preventScroll:true});
 }
 function toggleMobileIndex(){
   closeMobileResources();const side=$('#sidebar'),open=!side.classList.contains('open');
   side.classList.toggle('open',open);side.inert=!open;side.setAttribute('aria-hidden',String(!open));
   $('#sidebar-mask').hidden=!open;$('#workspace').inert=open;
   $('#menu-btn').setAttribute('aria-expanded',String(open));
   document.querySelector('[data-mobile-nav="index"]')?.setAttribute('aria-expanded',String(open));
   document.body.classList.toggle('mobile-drawer-open',open);
   if(open)$('#mobile-index-close')?.focus({preventScroll:true});
   else document.querySelector('[data-mobile-nav="index"]')?.focus({preventScroll:true});
 }
 function nav(){
  updateMenuButton();
  const inUnit=['unit1','lesson','task','prep','recall','lexunit','finaltest','exam','examresult','progress','game'].includes(ui.mode);
  document.body.classList.toggle('general-space',!inUnit);
  const studyLayout=['home','studyspeaking','studyconnectors','studyformation','lexphrasal','lexirregular','grammarhub','grammartopic','video','help','audios'].includes(ui.mode);
  document.body.classList.toggle('library-page',studyLayout);
  $('#library-header-wrap').hidden=!studyLayout;
  $('#library-navigation-wrap').hidden=!studyLayout;
  document.querySelectorAll('#library-navigation-wrap [data-library-area]').forEach(a=>{
    const active=a.dataset.libraryArea===(ui.mode==='video'?'video':ui.mode==='grammarhub'||ui.mode==='grammartopic'?'grammar':'libraries');
    if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  const libBack=document.querySelector('#library-header-wrap .library-header a:last-of-type');
  const from=Number(new URLSearchParams(location.search).get('from'));
  if(studyLayout&&ui.mode==='video'&&Number.isInteger(from)&&from>=1&&from<=12){
    libBack.href='unidades/'+String(from).padStart(2,'0')+'/unit'+from+'.html'+(from===1?'#unit1':'');
    libBack.textContent='← Volver a Unit '+from;
  }else{libBack.href='index.html#bibliotecas';libBack.textContent='← Bibliotecas y práctica general C1';}

  document.querySelectorAll('.unit-only').forEach(x=>x.hidden=!inUnit);
  document.querySelectorAll('.general-only').forEach(x=>x.hidden=inUnit);
  const lessonList=DATA.lessons.filter(l=>l.id!=='review'&&l.id!=='mediation');
  $('#lessons-nav').innerHTML=``+
  lessonList.map((l,i)=>{const c=completion(l.id);return `<button class="nav-lesson ${ui.lesson===l.id?'active':''}" data-lesson="${l.id}" type="button" aria-label="Apartado ${i+1}: ${escape(l.title)}"><span class="num">${i+1}</span><span class="copy">${escape(lessonName(l))}<small>${c.done} de ${c.total} actividades</small></span>${c.done===c.total&&c.total?'<span class="tick" aria-label="Practicado">✓</span>':''}</button>`}).join('')+`<button type="button" class="nav-lesson nav-final-exam ${['finaltest','exam','examresult'].includes(ui.mode)?'active':''}" data-mode="finaltest"><span class="num">${lessonList.length+1}</span><span class="copy">Review · Examen final<small>SB pp. 12–14 · incluye pronunciación</small></span><span aria-hidden="true">→</span></button>`;
  const p=unitProgress();$('#meter-fill').style.width=`${p.percent}%`;$('#completion').textContent=`${p.done} de ${p.total} actividades · ${p.percent}%`;
  document.querySelectorAll('[data-mode]').forEach(b=>{if(b.classList.contains('top-nav-btn'))b.classList.toggle('active',ui.mode===b.dataset.mode);});
  const a1=DATA.lessons.find(x=>x.id===ui.lesson);$('#breadcrumb').textContent=!inUnit?'English C1 Academy · 12 unidades':a1?`Unit 1 · ${a1.title}`:'Unit 1 · Aiming High';
  syncMobileNavigation();
  window.C1Navigation?.setUnit1Mode(ui.mode);
 }
 function go(mode,l=null,t=null){if(/^unit(?:[1-9]|1[0-2])$/.test(mode))ui.activeUnit=Number(mode.slice(4));if(mode==='cards')mode='lexunit';if(mode==='mediationhub')mode='home';if(mode==='lesson'&&l==='review'){mode='finaltest';l=null;t=null;}const tools=document.querySelector('#nav-tools');if(tools)tools.open=false;/* El vocabulario previo es opcional: el ejercicio original SIEMPRE sigue accesible. */if(mode==='task'&&DATA.tasks.some(x=>x.id===t&&x.lesson==='review')&&!examLast()){mode='finaltest';l=null;t=null;}if(mode==='progress'&&location.hash!=='#progress')history.pushState(null,'',location.href.split('#')[0]+'#progress');else if(mode!=='progress'&&location.hash==='#progress')history.replaceState(null,'',location.href.split('#')[0]+'#unit1');ui.mode=mode;ui.lesson=l;ui.task=t;ui.page=(mode==='task'&&(t==='sb-11-2'||t==='wb-7-Reading-5'))?1:0;ui.flipped=false;closeMobileResources();render();scrollTop();closeMenu();closePrimaryMenu()}
 function closeMenu(){let s=$('#sidebar');s.classList.remove('open');$('#menu-btn').setAttribute('aria-expanded','false');$('#sidebar-mask').hidden=true;$('#workspace').inert=false;document.body.classList.remove('mobile-drawer-open');document.querySelector('[data-mobile-nav="index"]')?.setAttribute('aria-expanded','false');if(window.matchMedia('(max-width:840px)').matches||document.body.classList.contains('sidebar-collapsed')){s.inert=true;s.setAttribute('aria-hidden','true')}else{s.inert=false;s.removeAttribute('aria-hidden')}}
 function nextTask(t){let group=idOf(t.lesson);let i=group.findIndex(x=>x.id===t.id);return group[i+1]||null}
 function prevTask(t){let group=idOf(t.lesson);let i=group.findIndex(x=>x.id===t.id);return group[i-1]||null}
 function updateMenuButton(){const b=$('#nav-toggle');if(!b)return;const closed=document.body.classList.contains('sidebar-collapsed');b.setAttribute('aria-expanded',String(!closed));b.setAttribute('aria-label',closed?'Mostrar índice de ejercicios':'Plegar índice de ejercicios');b.setAttribute('title',closed?'Mostrar índice':'Plegar índice');b.textContent=closed?'›':'‹'}
 function closePrimaryMenu(){const nav=$('#primary-navigation'),b=$('#top-menu-btn');if(!b||!nav)return;nav.classList.remove('menu-open');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir navegación principal')}
 function togglePrimaryMenu(){const nav=$('#primary-navigation'),b=$('#top-menu-btn');const open=nav.classList.toggle('menu-open');b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Cerrar navegación principal':'Abrir navegación principal');if(open)nav.querySelector('button')?.focus()}
 function toggleSidebar(){const closed=document.body.classList.toggle('sidebar-collapsed');const side=$('#sidebar');side.inert=closed;side.setAttribute('aria-hidden',String(closed));try{localStorage.setItem(MENU_KEY,closed?'1':'0')}catch(e){}updateMenuButton()}
 function restoreSidebar(){try{if(localStorage.getItem(MENU_KEY)==='1'){document.body.classList.add('sidebar-collapsed');$('#sidebar').inert=true;$('#sidebar').setAttribute('aria-hidden','true')}}catch(e){}updateMenuButton()}
 function examTasks(){return EXAM_SECTIONS.map(x=>DATA.tasks.find(t=>t.id===x.id)).filter(Boolean)}
 function kindLabel(t){return t.kind==='open'?'Respuesta abierta · sin autocorrección · enviar al tutor':t.kind==='missing'?'Escucha pendiente':t.kind==='reference'?'Material de consulta':`${t.qs.length} preguntas · autocorrección`}
 function renderUnitOverview(){
  const lessonList=DATA.lessons.filter(l=>l.id!=='review'&&l.id!=='mediation');const a=unitProgress().done,b=unitProgress().total;
  el.innerHTML=`<section class="hero"><span class="pill dark">UNIT 1 · LECCIONES Y EJERCICIOS</span><h1 style="margin-top:17px">Aiming High · del libro a tu pantalla</h1><p>Practica con los ejercicios interactivos del Student’s Book y el Workbook. Elige una lección o continúa por donde lo dejaste.</p><div class="actions"><button class="btn" data-lesson="${DATA.lessons.find(l=>completion(l.id).done<completion(l.id).total)?.id||'vocab'}">Continuar aprendiendo →</button></div></section>
 <div class="grid-3" style="margin-top:18px"><div class="card"><span class="muted small">Lecciones guiadas</span><div class="metric">${lessonList.length}</div><span class="small">Siguiendo SB Unit 1</span></div><div class="card"><span class="muted small">Actividades del curso</span><div class="metric">${b}</div><span class="small">${a} practicadas</span></div><div class="card"><span class="muted small">Respuestas autocorregibles</span><div class="metric">${DATA.tasks.filter(gradeable).reduce((a,t)=>a+t.qs.length,0)}</div><span class="small">Originales SB/WB</span></div></div>
 <div class="section-head"><h2>Itinerario Unit 1</h2><span class="small muted">En el orden del Student's Book</span></div><div class="grid-3">${lessonList.map((l,i)=>{let c=completion(l.id);return `<button class="lesson-card" data-lesson="${l.id}"><span class="pill">CLASE ${String(i+1).padStart(2,'0')}</span><strong>${escape(l.title)}</strong><small>${escape(l.ref)}</small><p class="small muted" style="margin:10px 0 0">${c.done}/${c.total} actividades</p></button>`}).join('')}</div><button type="button" class="exam-end-card" data-mode="finaltest"><span class="pill">PASO FINAL · 11</span><strong>Review y pronunciación · Examen final</strong><span>Un único examen con el Review original del SB (páginas 12–14). Resuelve y entrega al terminar la unidad. →</span></button>
 <section class="card unit-study-link"><h2>Bibliotecas de tarjetas C1 y otros recursos</h2><p>Vocabulario, expresiones, gramática y recursos seleccionados para esta unidad. Practica por bloques pequeños.</p><a class="btn" href="unidades/01/unit1-resources.html">Estudiar recursos de Unit 1 →</a></section><div class="warning" style="margin-top:24px"><strong>Fuentes y límites.</strong> Las páginas originales incluidas pertenecen a los archivos que aportaste. El Workbook Track 1 y las pistas SB 1.1–1.3 se cargan desde tus carpetas compartidas; no se duplican en el ZIP. Las tareas de Speaking, Writing y mediación se trabajan fuera de las unidades.</div>`
 }

 const ALL_UNIT_TITLES=['Aiming High','Times Change','Gathering Information','All in a Day’s Work','Getting On','All in the Mind?','Feeling Good','This Is the Modern World','Going Places','Home Is Where the Heart Is','Cultural Values','The World About Us'];
 function unitProgress(){
  const practice=DATA.tasks.filter(t=>t.lesson!=='review'&&countable(t));
  const done=practice.filter(completed).length,hadExam=(state.exam?.reviewAttempts?.length||state.exam?.attempts?.length||0)>0;
  let sourceDone=0,sourceTotal=0;for(const g of C1_GRAMMAR_TOPICS.filter(x=>x.unit===1))for(const set of (C1_SOURCE_GRAMMAR[g.id]||[])){sourceTotal++;if(state.grammarSource?.[sourceSetId(g,set)]?.graded)sourceDone++;}const n=done+Number(hadExam)+sourceDone,d=practice.length+1+sourceTotal;return {done:n,total:d,percent:Math.round(100*n/d),hadExam,sourceDone,sourceTotal};
 }
 // Bibliotecas generales C1: tarjetas y reconocimiento. Autoevaluación ≠ calificación EOI.
 function getStudyDeck(kind){
  if(ACADEMY_GENERAL_DECKS[kind])return ACADEMY_GENERAL_DECKS[kind];
  const irregular=kind==='irregular';
  return {title:irregular?'Irregular verbs · C1':'Phrasal verbs · C1',short:irregular?'Formas, significado y práctica de memoria desde el WB.':'Significados, uso, selección y recuperación en contexto.',cards:lexItems(kind).map(x=>({id:x.id,term:x.term,meaning:irregular?irregularMeaning(x):x.es,usage:irregular?'Past simple: '+x.past+' · Past participle: '+x.participle:(x.usage||x.en||'Phrasal verb'),example:irregular?'Past: '+x.past+' · Participle: '+x.participle:(LEX_CONTEXT[x.term]?.[0]||x.example||''),register:'general',category:lexTheme(x,kind),past:x.past,participle:x.participle,contextAnswer:LEX_CONTEXT[x.term]?.[1]||null}))};
 }
 function studyKey(kind,c){return ['irregular','phrasal'].includes(kind)?c.id:'general-'+c.id}
 function studyUI(kind){ui.study ||= {};return ui.study[kind] ||= {category:'all',view:'cards',index:0,flipped:false,selected:'',result:null,pairs:{},active:0,dueOnly:false,dueSnapshot:null};}
 function studyCards(kind){const s=studyUI(kind),all=getStudyDeck(kind).cards;if(s.dueOnly&&!Array.isArray(s.dueSnapshot))s.dueSnapshot=all.filter(c=>lexDue({id:studyKey(kind,c)})).map(c=>c.id);const found=all.filter(c=>(s.category==='all'||c.category===s.category)&&(!s.dueOnly||s.dueSnapshot.includes(c.id)));if(Array.isArray(s.order)){const rank=new Map(s.order.map((id,i)=>[id,i]));found.sort((a,b)=>(rank.get(a.id)??1e8)-(rank.get(b.id)??1e8));}return found;}
 function studyShuffle(kind){const s=studyUI(kind);const list=studyCards(kind).map(c=>c.id);for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}s.order=list;s.index=0;s.flipped=false;s.selected='';s.result=null;s.pairs={};s.active=0;renderStudyDeck(kind);if(s.view==='cards')document.getElementById('study-flip')?.focus({preventScroll:true});notify('Orden mezclado.');}
 function studyCurrent(kind){const cards=studyCards(kind),s=studyUI(kind);return cards.length?cards[((s.index%cards.length)+cards.length)%cards.length]:null;}
 function studyRating(kind,c){return state.lexRatings?.[studyKey(kind,c)]||null;}
 function studyMove(kind,amount){const s=studyUI(kind);s.index=Math.max(0,Math.min(s.index+amount,studyCards(kind).length-1));s.flipped=false;s.selected='';s.result=null;s.pairs={};s.active=0;renderStudyDeck(kind);if(s.view==='cards')document.getElementById('study-flip')?.focus({preventScroll:true});}
 function studyOptions(kind){const c=studyCurrent(kind),s=studyUI(kind),all=getStudyDeck(kind).cards;if(!c)return [];
  const other=all.filter(x=>x.id!==c.id&&x.meaning!==c.meaning),chosen=[c];for(let i=0;chosen.length<4&&i<other.length;i++){const x=other[(s.index*13+i*7)%other.length];if(!chosen.some(v=>v.id===x.id))chosen.push(x)}const pos=s.index%chosen.length;return [...chosen.slice(1,pos+1),c,...chosen.slice(pos+1)];}
 function studyContext(kind,c){
  if(kind==='irregular')return {prompt:'Completa el participio pasado de «'+c.term+'»: have ___',answer:c.participle};
  if(c.contextAnswer)return {prompt:c.example,answer:c.contextAnswer};
  const example=c.example||'',rg=new RegExp(c.term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i');
  if(example&&rg.test(example))return {prompt:example.replace(rg,'_____'),answer:c.term};
  return {prompt:'Expresa en inglés: '+c.meaning+'. '+c.usage,answer:c.term};
 }
 function studyAnswer(kind,c){return kind==='irregular'?c.past:c.term;}
 function studyCorrect(value,expected){const target=String(expected).split('/').map(clean);return target.includes(clean(value));}
 function studyGrade(kind,answer,correct){const s=studyUI(kind),c=studyCurrent(kind);if(!c||s.result)return;const ok=studyCorrect(answer,correct);s.result={ok,correct};state.lexPractice||={};const key='general-'+kind+':'+s.view,v=state.lexPractice[key]||{attempts:0,correct:0};state.lexPractice[key]={attempts:v.attempts+1,correct:v.correct+Number(ok)};lexMark({id:studyKey(kind,c)},ok);renderStudyDeck(kind);}
 function studyMatchCards(kind){const cards=studyCards(kind),s=studyUI(kind),chosen=[],seen=new Set();for(const x of cards.slice(s.index)){if(!seen.has(clean(x.meaning))){chosen.push(x);seen.add(clean(x.meaning))}if(chosen.length===4)break;}return chosen;}
 function studyMatchGrade(kind){const s=studyUI(kind),group=studyMatchCards(kind);if(!group.length||s.result)return;let hits=0;for(const it of group){const ok=s.pairs[it.id]===it.id;hits+=Number(ok);lexMark({id:studyKey(kind,it)},ok)}s.result={ok:hits===group.length,hits,total:group.length};state.lexPractice||={};const key='general-'+kind+':match',v=state.lexPractice[key]||{attempts:0,correct:0};state.lexPractice[key]={attempts:v.attempts+group.length,correct:v.correct+hits};save();renderStudyDeck(kind);}
 function renderStudyDeck(kind){
  const d=getStudyDeck(kind),s=studyUI(kind),cards=studyCards(kind),c=studyCurrent(kind);
  const total=d.cards.length,ratings=d.cards.map(c=>studyRating(kind,c));const reviewed=ratings.filter(Boolean).length,known=ratings.filter(x=>x?.last==='known').length;
  const due=d.cards.filter(x=>lexDue({id:studyKey(kind,x)})).length;
  const categories=[...new Set(d.cards.map(x=>x.category))];
  const labels=kind==='irregular'?{same:'Tres formas iguales',twice:'Pasado = participio',three:'Tres formas distintas',var:'Formas variantes'}:{};
  const controls=`<div class="general-study-controls"><label for="general-category">Grupo de estudio<select id="general-category" class="answer-control"><option value="all" ${s.category==='all'?'selected':''}>Todos (${total})</option>${categories.map(cat=>`<option value="${escape(cat)}" ${s.category===cat?'selected':''}>${escape(labels[cat]||cat)} (${d.cards.filter(c=>c.category===cat).length})</option>`).join('')}</select></label><label class="due-filter"><input id="general-due-only" type="checkbox" ${s.dueOnly?'checked':''}> Solo pendientes de repaso (${due})</label></div>`+
   `<div class="general-study-tabs" role="group" aria-label="Modo de práctica">${[['cards','Tarjetas'],['quiz','Seleccionar'],['reverse','Selección inversa'],['write','Recordar escribiendo'],['context','En contexto'],['match','Relacionar dos columnas']].map(([id,label])=>`<button type="button" data-study-view="${id}" class="${s.view===id?'current':''}" aria-pressed="${s.view===id}">${label}</button>`).join('')}</div>`;
  if(!c){el.innerHTML=`<div class="page-head"><h1>${escape(d.title)}</h1><div class="actions"><button class="btn secondary" data-mode="home">← Volver a bibliotecas</button></div></div>${controls}<section class="card"><p>No hay tarjetas pendientes en este filtro. Desmarca «Solo pendientes» o elige otro grupo.</p></section>`;return;}
  const num=s.index+1,explain=`<p><b>Significado:</b> ${escape(c.meaning)}</p><p><b>Uso:</b> ${escape(c.usage)}</p>${c.example?`<p><b>Ejemplo:</b> <em lang="en">${escape(c.example)}</em></p>`:''}`;
  let exercise='';
  if(s.view==='cards'){
   exercise=`<p class="general-step-caption">Intenta recordar antes de girar. Usa ← / → o desliza el dedo para cambiar de tarjeta; Enter, espacio o un toque para ver la respuesta.</p><button type="button" id="study-flip" class="mini-card-face general-flashcard ${s.flipped?'flipped is-flipped':''} ${kind==='irregular'?'irregular-flashcard':''}" aria-pressed="${s.flipped}" aria-keyshortcuts="Enter Space ArrowLeft ArrowRight" aria-label="${s.flipped?'Volver a la pregunta':'Mostrar respuesta'} · ${escape(c.term)}"><span class="general-card-kicker">${s.flipped?'SIGNIFICADO Y EJEMPLO':'EXPRESIÓN / CONCEPTO'} · ${escape(c.category)}</span>${s.flipped?(kind==='irregular'?`<div class="irregular-form-grid" lang="en"><div class="irregular-form"><span class="irregular-form-label">PAST SIMPLE</span><strong>${escape(c.past)}</strong></div><div class="irregular-form"><span class="irregular-form-label">PAST PARTICIPLE</span><strong>${escape(c.participle)}</strong></div></div><span class="irregular-translation" lang="es"><b>Significado:</b> ${escape(c.meaning)}</span>`:`<strong>${escape(c.meaning)}</strong><span class="general-card-use">${escape(c.usage)}</span>${c.example?`<span class="general-card-example"><em lang="en">${escape(c.example)}</em></span>`:''}`):`<strong lang="en">${escape(c.term)}</strong><span class="general-flip-hint">Pulsa para descubrir el significado y un ejemplo</span>`}</button><div class="general-study-actions study-actions-top" role="group" aria-label="Controles para repasar la tarjeta">${s.flipped?`<button type="button" data-study-rate="0" class="btn secondary">Necesito repasar</button><button type="button" data-study-rate="1" class="btn">La recordaba</button>`:`<button type="button" id="study-reveal" class="btn secondary">Mostrar respuesta</button><span class="deck-action-placeholder" aria-hidden="true"></span>`}<button type="button" id="study-audio" class="btn secondary">🔊 Escuchar inglés</button></div>`;
  }else if(s.view==='match'){
   const group=studyMatchCards(kind),ordered=[...group].sort((a,b)=>a.id.localeCompare(b.id)).reverse();
   exercise=`<h2>Relaciona las dos columnas</h2><p>Elige una expresión de la columna izquierda y luego su significado. Las opciones ya usadas dejan de estar disponibles hasta que cambies la pareja.</p><div class="academy-match"><div><h3>Inglés</h3>${group.map((x,i)=>`<button type="button" data-study-left="${escape(x.id)}" class="match-select ${group[s.active]?.id===x.id?'chosen':''}" aria-pressed="${group[s.active]?.id===x.id}"><b>${i+1}. ${escape(x.term)}</b><small>${s.pairs[x.id]?'Pareja asignada ✓':'Elige significado'}</small></button>`).join('')}</div><div><h3>Español</h3>${ordered.map((x,i)=>`<button type="button" data-study-right="${escape(x.id)}" class="match-select" ${Object.values(s.pairs).includes(x.id)&&s.pairs[group[s.active]?.id]!==x.id?'disabled':''}><b>${String.fromCharCode(65+i)}. ${escape(x.meaning)}</b></button>`).join('')}</div></div><p role="status" class="small muted">${group[s.active]?`Seleccionada: ${escape(group[s.active].term)}. Elige su significado.`:''}</p>${s.result?`<div class="general-quiz-result ${s.result.ok?'ok':'fail'}"><strong>${s.result.hits} de ${s.result.total} parejas correctas.</strong>${group.map(x=>`<p>${escape(x.term)} → ${escape(x.meaning)} ${s.pairs[x.id]===x.id?'✓':'· repasar'}</p>`).join('')}</div>`:`<button type="button" id="study-check" class="btn" ${Object.keys(s.pairs).length!==group.length?'disabled':''}>Corregir parejas</button>`}`;
  }else{
   const isQuiz=['quiz','reverse'].includes(s.view),context=s.view==='context'?studyContext(kind,c):null;
   const prompt=s.view==='quiz'?`¿Qué expresión significa «${escape(c.meaning)}»?`:s.view==='reverse'?`¿Cuál es el significado de «${escape(c.term)}»?`:s.view==='write'?(kind==='irregular'?`Escribe el <b>past simple</b> de «${escape(c.term)}» (${escape(c.meaning)}).`:`Escribe en inglés la expresión para «${escape(c.meaning)}».`):`Completa o reconstruye la expresión adecuada:`;
   const expected=s.view==='write'?studyAnswer(kind,c):s.view==='context'?context.answer:s.view==='reverse'?c.meaning:c.term;
   const opts=isQuiz?studyOptions(kind):[];
   exercise=`<div class="general-quiz"><h2>${s.view==='quiz'?'Practicar con opciones':s.view==='reverse'?'Del inglés al significado':s.view==='write'?'Recuperación sin pistas':'Expresión en contexto'}</h2><div class="general-quiz-question"><strong>${prompt}</strong>${context?`<p lang="en">${escape(context.prompt)}</p>`:''}</div>`+
    (isQuiz?`<fieldset class="general-choice-list" ${s.result?'disabled':''}><legend>Selecciona una respuesta</legend>${opts.map((o,i)=>`<label class="general-choice ${s.selected===o.id?'chosen':''}"><input type="radio" name="general-quiz-choice" value="${escape(o.id)}" ${s.selected===o.id?'checked':''}><span><b>${String.fromCharCode(65+i)}</b> ${escape(s.view==='reverse'?o.meaning:o.term)}</span></label>`).join('')}</fieldset>`:
      `<form id="general-write-form"><label for="general-write">Tu respuesta</label><input id="general-write" class="answer-control" type="text" autocapitalize="off" autocomplete="off" spellcheck="false" value="${escape(s.selected)}" ${s.result?'disabled':''}><button type="submit" class="btn" ${s.result?'disabled':''}>Comprobar respuesta</button></form>`)+
    (s.result?`<div class="general-quiz-result ${s.result.ok?'ok':'fail'}" role="status"><strong>${s.result.ok?'✓ Correcto':'✕ Para repasar'}</strong><p><b>Respuesta:</b> ${escape(s.result.correct)}</p>${explain}</div>`:isQuiz?`<button type="button" id="study-check" class="btn" ${s.selected?'':'disabled'}>Comprobar respuesta</button>`:'')+`</div>`;
  }
  const titleLabel=s.view==='cards'?'MEMORIZAR':s.view==='match'?'EMPAREJAR':'PRÁCTICA AUTOCORREGIBLE';
  const studyToolbar=`<div class="mini-card-progress general-mini-progress" role="group" aria-label="Navegar entre tarjetas"><strong>${escape(d.title)} · <span class="card-position" aria-live="polite">${num}/${cards.length}</span></strong><div class="mini-toolbar"><button class="btn secondary" type="button" id="study-prev" ${s.index===0?'disabled':''}>← Atrás</button><button class="btn secondary" type="button" id="study-next" ${s.index>=cards.length-1?'disabled':''}>Siguiente →</button><button type="button" id="study-shuffle" class="btn secondary" title="Mezclar las tarjetas aleatoriamente">⇄ Mezclar</button></div></div>`;
  el.innerHTML=`<div class="page-head general-study-head"><span class="eyebrow">RECURSOS GENERALES · C1</span><h1>${escape(d.title)}</h1><p class="muted">${escape(d.short)}</p><div class="actions"><button class="btn secondary" data-mode="home">← Volver a bibliotecas</button></div></div><div class="general-deck-stats"><span><strong>${total}</strong> términos</span><span><strong>${reviewed}</strong> repasados</span><span><strong>${known}</strong> recordados</span><span><strong>${due}</strong> pendientes</span></div>${controls}<section class="card general-study-card">${studyToolbar}${exercise}</section><p class="small muted">Tarjetas basadas en recursos del WB y expresiones didácticas de C1. Las respuestas se guardan en este navegador y nunca modifican la nota del Review.</p>`;
 }

 function xListeningRank(r){return r.url.includes("8GlGrsO0cQE")?0:r.url.includes("elllo.org")?1:2}
 function renderHome(){
  const resourceButton=(mode,title,desc)=>`<button type="button" class="library-option" data-mode="${mode}"><strong>${escape(title)}</strong><span>${escape(desc)}</span><span class="library-action">Abrir biblioteca →</span></button>`;
  const resourceLink=(href,title,desc,action='Abrir biblioteca →')=>`<a class="library-option" href="${escape(href)}"><strong>${escape(title)}</strong><span>${escape(desc)}</span><span class="library-action">${action}</span></a>`;
  const generalExternal=C1_EXTERNAL_RESOURCES.filter(x=>!['Práctica C1 Advanced','Exámenes y EOI'].includes(x.category));
  const cats=[...new Set(generalExternal.map(x=>x.category))];
  el.innerHTML=`<div class="page-head" id="general-resources"><span class="eyebrow">RECURSOS GENERALES · C1</span><h1>Bibliotecas completas, vídeos y recursos externos</h1><p>Elige una biblioteca para estudiar vocabulario, practicar expresiones o repasar contenidos de las doce unidades.</p></div>
  <section class="card library-section"><h2>Bibliotecas completas de C1</h2><div class="library-grid">
    ${resourceButton('studyspeaking','Expresiones esenciales C1','38 expresiones de opinión, interacción, comparación y debate.')}
    ${resourceButton('studyconnectors','Conectores esenciales C1','41 conectores para expresar causa, contraste, resultado y argumentación.')}
    ${resourceButton('lexphrasal','Phrasal verbs','Significado, registro, selección y recuperación contextual.')}
    ${resourceButton('lexirregular','Irregular verbs','Past simple, participio, significados y práctica activa.')}
    ${resourceButton('studyformation','Formación de palabras C1','24 familias léxicas: sustantivos, adjetivos, prefijos y verbos.')}
    ${resourceLink('compartido/vocab-c1.html?group=collocation','Verb–noun collocations','36 combinaciones del repaso, agrupadas por unidad y tema.')}
    ${resourceLink('compartido/vocab-c1.html?group=phrase','Set phrases & phrasal verbs','Frases hechas y 91 phrasal verbs del Workbook.')}
    ${resourceLink('compartido/vocab-c1.html?group=pattern','Prepositions, to + infinitive y -ing','40 construcciones del Student’s Book con explicación y práctica.')}
  </div></section>
  <section class="card library-section"><h2>Otros recursos del curso</h2><div class="library-grid">
    ${resourceLink('compartido/collocations.html','Collocation revision','72 collocations del Student’s Book: lista, tarjetas y ejercicio original.','Practicar collocations →')}
    ${resourceLink('compartido/vocab-c1.html','Bibliotecas de vocabulario','Expresiones y patrones gramaticales en contexto.')}
    
    ${resourceLink('compartido/estudio.html?unit=1&tab=grammar&origin=library','Profesor de Grammar y Ready for Writing','Explicaciones, mapas, actividades y práctica por unidad.','Abrir profesor →')}
    ${resourceButton('video','Vídeos del libro · Speaking Parts 1–4','Cuatro vídeos y sus fichas interactivas.')}
    ${resourceLink('compartido/estudio.html?unit=1&tab=shadow&general=1','Shadowing','Pistas complementarias, transcripciones y práctica de expresiones.','Escuchar y practicar →')}
    ${resourceLink('index.html#examenes','Exámenes y modelos C1','Simulacros propios, enlaces externos y seguimiento de resultados.','Ver exámenes →')}
  </div></section>
  <section class="card library-section"><h2>Bibliotecas de tarjetas por unidad</h2><p>Elige la unidad que estás trabajando. Las tarjetas se organizan por categoría y por bloques de hasta ocho.</p><div class="library-grid">${window.C1_UNIT_CATALOG.map(u=>resourceLink(u.vocabulary,'Unit '+u.number+' · '+u.title,'Tarjetas y refuerzo de la unidad.','Abrir recursos →')).join('')}</div></section>
  <section class="card library-section"><h2>Recursos externos para ampliar C1</h2><p>Los enlaces se abren en una pestaña nueva. <a href="index.html#recursos-externos">Ver el directorio completo actualizado en la página principal</a> · <a href="index.html#examenes">Todos los exámenes y modelos C1</a>.</p><div class="library-grid">${cats.map(cat=>`<section class="library-external-card"><h3>${escape(cat)}</h3><ul>${generalExternal.filter(x=>x.category===cat).sort((a,b)=>cat==='Listening'?(xListeningRank(a)-xListeningRank(b)):0).map(x=>`<li><a href="${escape(x.url)}" target="_blank" rel="noopener noreferrer">${escape(x.title)} <span class="small">(nueva pestaña)</span></a></li>`).join('')}</ul></section>`).join('')}</div></section>
  <section class="card library-section"><h2>Unidades del curso</h2><div class="library-grid">${window.C1_UNIT_CATALOG.map(u=>resourceLink(u.href,'Unit '+u.number+' · '+u.title,'Lecciones y ejercicios interactivos.','Abrir unidad →')).join('')}</div></section>`;
 }
 function taskKeyPointsHtml(id){const g=C1_TEACHING_GUIDES[id];if(!g)return '';return `<div class="task-essentials"><h3>Lo esencial para responder</h3><ul>${g.steps.slice(0,2).map(x=>`<li>${escape(x)}</li>`).join('')}</ul><p><strong>Expresión útil:</strong> ${escape(g.language[0])}</p></div>`;}
 function teachingGuideHtml(id){const g=C1_TEACHING_GUIDES[id];if(!g)return '';return `<div class="teaching-overview"><h3>Esquema esencial · ${escape(g.heading)}</h3><ol>${g.steps.map(x=>`<li>${escape(x)}</li>`).join('')}</ol><h3>Expresiones y estructuras que conviene usar</h3><div class="essential-expressions">${g.language.map(x=>`<p>${escape(x)}</p>`).join('')}</div><p class="teaching-avoid"><strong>Evita este error:</strong> ${escape(g.contrast)}</p></div>`;}
 function renderLesson(lid){
  const l=DATA.lessons.find(x=>x.id===lid);if(!l){go('home');return}
  const ts=idOf(l.id),co=completion(l.id);if(lid==='review'&&!examLast()){el.innerHTML=`<div class="page-head"><span class="eyebrow">UNIT 1 · REVIEW OFICIAL</span><h1>Review · evaluación de la Unit 1</h1></div><div class="card"><h2>El Review del libro es tu examen</h2><p>Resolverás en orden los ejercicios originales de las páginas 12–14 del Student’s Book. Sin pistas ni soluciones hasta entregar. Writing, speaking y las actividades de pronunciación se guardan para revisión docente; los audios SB 1.2 y 1.3 se buscarán automáticamente en la carpeta hermana.</p><button class="btn" data-mode="finaltest">Empezar Review →</button></div>`;return}
  el.innerHTML=`<div class="page-head"><span class="eyebrow">UNIT 1 · CLASE ${DATA.lessons.indexOf(l)+1} DE ${DATA.lessons.length}</span><h1>${escape(l.title)}</h1><span class="pill">${escape(l.ref)}</span><div class="lesson-back-top"><button type="button" class="btn secondary" data-mode="unit1">← Lecciones de Unit 1</button></div></div><div class="lesson-explain"><div class="card"><h2 class="step-label">Paso 1 · Comprende el contenido</h2><p>${escape(l.lead)}</p>${teachingGuideHtml(l.id)}${l.points.map((p,i)=>`<div class="rule"><b>${i+1}.</b> ${escape(p)}</div>`).join('')}<h3 style="margin-top:22px">Ejemplos comentados</h3>${l.examples.map(e=>`<div class="example"><span aria-hidden="true">↗</span><div><b>${escape(e[0])}</b><span class="small muted">${escape(e[1])}</span></div></div>`).join('')}<div class="actions"><button class="btn" data-task="${ts[0].id}">Ya lo entiendo · Empezar ejercicios →</button>${l.id==='mediation'?`<button class="btn secondary" data-mode="mediationhub">Mediación adicional · 2 propuestas EOI →</button>`:``}</div></div></div>
 ${(l.id==='modals'||l.id==='adverbs')?`<section class="card video-study-card"><span class="eyebrow">AMPLIACIÓN · VIDEOLECCIÓN VERIFICADA</span><h2>¿Necesitas otra explicación? Mira este vídeo</h2><p>Recurso externo de BBC Learning English para comprender la regla con más ejemplos. Se abre en YouTube.</p><p><a class="btn video-study-link" href="${l.id==='modals'?'https://www.youtube.com/watch?v=ZXN3wROCpfs':'https://www.youtube.com/watch?v=eUsckfECA7k'}" target="_blank" rel="noopener noreferrer">${l.id==='modals'?'▶ Ver explicación · BBC · May, might and could':'▶ Ver explicación · BBC · Adverbios de grado y adjetivos'} ↗</a></p></section><section class="card"><h2>Recordar reglas con tarjetas</h2><p class="small muted">Antes de practicar puedes repasar los contrastes. Es opcional y no muestra las soluciones de los ejercicios.</p>${miniDeckMarkup(l.id==='modals'?'grammar-modals':'grammar-adverbs')}</section>`:''}${['speaking','longturn'].includes(l.id)?`<section class="card video-study-card"><h2>Vídeo de referencia · Speaking C1</h2><p>Cambridge English: prueba completa con candidatos reales. Observa cómo amplían sus respuestas, comparan fotografías y negocian una decisión. Es una prueba de Cambridge, no una grabación de la EOI.</p><a class="btn video-study-link" href="https://www.youtube.com/watch?v=5nGESyDgmdw" target="_blank" rel="noopener noreferrer">▶ Ver examen oral de Cambridge C1 ↗</a><p class="small muted">Puedes pausar el vídeo y anotar una expresión que te gustaría incorporar a tu propia respuesta.</p></section>`:''}${l.id==='review'?`<div class="warning"><strong>Repaso original del libro.</strong> Los ejercicios Review del SB (pp. 12–14) pueden practicarse con correcciones y reintentos aquí. Ahora <b>el propio Review es el examen final</b>. Este listado de práctica solo se habilita tras entregar el primer intento.<div class="actions"><button class="btn" data-mode="finaltest">Abrir examen final de Unit 1 →</button></div></div>`:''}${l.id==='reading'||l.id==='listening'?`<p class="lesson-route-note">La preparación del vocabulario, el texto/audio, las preguntas y el repaso se encuentran juntos en cada ejercicio. <strong>Elige uno a continuación:</strong></p>`:''}<div class="section-head lesson-phase-head"><h2 class="step-label">Paso 2 · Practica con los ejercicios originales</h2><span class="small muted">${co.done} de ${co.total} practicados</span></div><div class="module-list">${ts.map((t,i)=>`<button class="task-row" data-task="${t.id}"><span class="step">${i+1}</span><span class="task-text"><strong>${escape(t.title)}</strong><small>${escape(titleOf(t))} · ${kindLabel(t)}</small></span><span aria-label="${completed(t)?'Practicado':'Pendiente'}">${completed(t)?'✓':'›'}</span></button>`).join('')}</div>`
 }
 function sourcePanel(t){
  if(!t.pages||!t.pages.length){return `<aside class="book-pane"><h2>Actividad original del tutor</h2><p>Esta mediación es un complemento para la EOI. No es un ejercicio del SB ni WB.</p></aside>`}
  const pages=t.pages;const index=Math.min(ui.page,pages.length-1);const n=pages[index];let b=t.book;const refDoc=b==='SB'&&n>=219?`unidades/01/documentos/SB_Grammar_U1.pdf#page=${n-218}`:`referencias/${b}_Unit1.pdf#page=${pageNum(t,n)}`;
  return `<aside class="book-pane" aria-label="Página original del libro"><div class="book-title"><strong>📖 Página original</strong><span class="pill">${b} p. ${pageNum(t,n)}</span></div><p class="small muted">Aquí están el enunciado completo, las fotografías y los textos de la actividad.</p>${pages.length>1?`<div class="book-tabs">${pages.map((p,i)=>`<button class="${index===i?'selected':''}" type="button" data-page="${i}">${b} p. ${pageNum(t,p)}</button>`).join('')}</div>`:''}<div class="page-image-wrap" id="page-img-wrap"><img id="book-img" alt="Página ${pageNum(t,n)} del ${b}, texto y gráficos originales del ejercicio" src="${C1Asset(`pages/${b}_${n}.webp`)}" loading="eager"></div><details ${t.lesson==='reading'?'open':''}><summary>Leer el texto original como texto seleccionable</summary><div class="accessible-source">${highlightSource(BOOK_PAGE_TEXT[`${b}_${n}`]||"Texto no extraíble; consulta la página ilustrada.",b,n,t)}</div></details><div class="page-tools"><button class="btn secondary" type="button" id="zoom-page" aria-pressed="false">＋ Ampliar</button><a class="btn secondary book-link" href="${C1Asset(refDoc)}" target="_blank" rel="noopener">Abrir PDF completo de la unidad ↗</a></div></aside>`
 }
 function highlightSource(source,book,n,task){
  let text=escape(source);let list=[];
  if(book==='SB'&&n===12&&task.lesson==='reading')list=VOCAB_PREP['sb-11-2'].words.map(x=>x[0]);
  if(book==='WB'&&n===8&&task.lesson==='reading')list=VOCAB_PREP['wb-7-Reading-5'].words.map(x=>x[0]);
  for(const word of list){const rx=new RegExp('\\b('+word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')\\b','gi');text=text.replace(rx,'<mark class="reading-mark">$1</mark>')}
  return text;
 }
 function renderPrep(){
  const id=ui.prepTask,p=VOCAB_PREP[id],done=state.prep?.[id],t=DATA.tasks.find(x=>x.id===id);
  if(!p||!t){go('home');return}
  const res=done?.answers||{};
  el.innerHTML=`<div class="page-head"><span class="eyebrow">PREPARACIÓN · VOCABULARIO ANTES DE ${t.lesson==='listening'?'ESCUCHAR':'LEER'}</span><h1>${escape(p.name)}</h1><p class="muted">${escape(p.source)}</p></div><section class="card prep-intro"><h2>Descubrir antes de comprender</h2><p>${escape(p.note)}</p><p>Lee cada frase y elige el significado que mejor encaja. Intenta deducirlo por el contexto. <strong>La solución solo aparece cuando pulses «Comprobar vocabulario».</strong></p></section><div class="prep-list">${p.words.map((word,i)=>`<fieldset class="card prep-question"><legend>${i+1}. <strong>${escape(word[0])}</strong></legend><p class="small">${escape(word[1])}</p>${word[2].map((option,j)=>`<label class="audio-choice"><input type="radio" name="prep-${i}" class="prep-answer" data-i="${i}" value="${j}" ${String(res[i])===String(j)?'checked':''} ${done?'disabled':''}><span class="audio-choice-letter">${'ABC'[j]}</span><span class="audio-choice-text">${escape(option)}</span></label>`).join('')}${done?`<div class="result ${Number(res[i])===word[3]?'ok':'fail'}"><b>${Number(res[i])===word[3]?'✓ Correcto':'✗ Para recordar'}</b> · ${escape(word[4])}</div>`:''}</fieldset>`).join('')}</div><div class="actions">${!done?`<button class="btn" id="prep-submit">Comprobar vocabulario</button>`:`<button class="btn" data-task="${id}">Continuar con ${t.lesson==='listening'?'el audio':'la lectura'} →</button><button class="btn secondary" id="prep-retry">Volver a practicar</button>`}<button class="btn secondary" data-lesson="${t.lesson}">Volver a la clase</button></div>${done?`<div class="scorebar">${done.score} de ${p.words.length} significados reconocidos. El siguiente paso es comprender el texto o el audio sin apoyarte solo en la lista de palabras.</div>`:''}`;
 }
 function checkPrep(){const id=ui.prepTask,p=VOCAB_PREP[id],vals={};document.querySelectorAll('.prep-answer:checked').forEach(x=>vals[x.dataset.i]=x.value);if(!Object.keys(vals).length){notify('Selecciona al menos una opción antes de comprobar.');return}let score=p.words.filter((w,i)=>vals[i]!==undefined&&Number(vals[i])===w[3]).length;state.prep[id]={done:true,answers:vals,score,at:iso()};save();renderPrep();notify(`${score} / ${p.words.length} · Vocabulario preparado`)}
 /* V2.6: el vocabulario es un apoyo visible EN la misma pantalla que el ejercicio del libro. */
 function vocabInline(t){
  const p=VOCAB_PREP[t.id];if(!p)return '';
  const saved=state.prep?.[t.id]||null,done=!!saved?.done,answers=saved?.answers||{};
  return `<details class="inline-vocab learning-step" open id="vocab-preparation"><summary><span class="step-label">1 · Antes de ${t.lesson==='reading'?'leer':'escuchar'}</span><span class="step-desc">Vocabulario de preparación · ${p.words.length} palabras ${done?`· ${saved.score}/${p.words.length} correctas`:"· opcional"}</span></summary><div class="inline-vocab-content"><p class="small">${escape(p.note)}. Esta preparación <strong>no sustituye</strong> las preguntas originales que aparecen después.</p><div class="vocab-mini-list">${p.words.map((w,i)=>`<fieldset class="vocab-mini-item"><legend>${i+1}. ${escape(w[0])}</legend><p>${escape(w[1])}</p>${w[2].map((option,j)=>`<label class="audio-choice"><input type="radio" class="vocab-inline-answer" name="in-vocab-${i}" data-i="${i}" value="${j}" ${Number(answers[i])===j&&done?'checked':''} ${done?'disabled':''}><span class="audio-choice-letter">${'ABC'[j]}</span><span>${escape(option)}</span></label>`).join('')}${done?`<p class="result ${Number(answers[i])===w[3]?'ok':'fail'}">${Number(answers[i])===w[3]?'✓ Correcto':'✗ Revisar'} · ${escape(w[4])}</p>`:''}</fieldset>`).join('')}</div><div class="actions">${done?`<span class="pill">${saved.score}/${p.words.length} reconocidas</span><button class="btn secondary" id="inline-vocab-retry">Repetir preparación</button>`:`<button class="btn" id="inline-vocab-check">Corregir vocabulario</button>`}<button class="btn secondary" id="jump-original-exercise">Ir a las preguntas del libro ↓</button></div></div></details>`;
 }
 function inlineVocabCheck(){
  const t=DATA.tasks.find(x=>x.id===ui.task),p=t&&VOCAB_PREP[t.id];if(!p)return;
  const vals={};document.querySelectorAll('.vocab-inline-answer:checked').forEach(x=>vals[x.dataset.i]=x.value);
  if(Object.keys(vals).length!==p.words.length){notify('Completa las opciones del vocabulario, o ve directamente al ejercicio del libro.');return}
  let score=p.words.filter((w,i)=>Number(vals[i])===w[3]).length;
  state.prep[t.id]={...(state.prep[t.id]||{}),done:true,answers:vals,score,at:iso()};save();renderTask(t.id);
  document.querySelector('#vocab-preparation')?.scrollIntoView({block:'start'});notify(`${score}/${p.words.length} palabras · continúa con el ejercicio original`);
 }
 function translationBlock(taskId,title='Ver traducción al español (apoyo didáctico)'){
   const content=(typeof ACADEMY_TRANSLATIONS!=='undefined'&&ACADEMY_TRANSLATIONS[taskId])||'';
   if(!content)return '';
   return `<details class="bilingual-translation"><summary>${escape(title)}</summary><div class="translated-prose" lang="es">${escape(content)}</div><p class="small muted">Traducción didáctica, no oficial. Úsala después de intentar comprender el original.</p></details>`;
 }
 function readableTranscript(title,original,taskId){
   return `<details class="bilingual-transcript"><summary>Transcripción original y traducción al español</summary><div class="bilingual-grid"><section aria-label="Texto original en inglés"><h3>Inglés · original</h3><div class="accessible-source" lang="en">${original}</div></section><section aria-label="Traducción orientativa al español"><h3>Español · traducción didáctica</h3><div class="translated-prose" lang="es">${escape(ACADEMY_TRANSLATIONS?.[taskId]||'Traducción no disponible.')}</div></section></div></details>`;
 }
  function readingPanel(t){
  const page={ 'sb-11-2':['SB',12], 'wb-7-Reading-5':['WB',8] }[t.id];if(!page)return '';
  const [book,n]=page,src=BOOK_PAGE_TEXT[`${book}_${n}`]||'';
  const cleanText=(book==='SB'?src.split(/\n\s*3\s+SPEAK/)[0]:src).replace(/[\t ]{2,}/g,' ').replace(/\u00ad/g,'');
  const paragraphs=typeof C1_READING_TEXTS!=='undefined'?C1_READING_TEXTS[t.id]:null;const renderText=paragraphs?paragraphs.map(x=>`<p>${highlightSource(x,book,n,t)}</p>`).join(''):highlightSource(cleanText,book,n,t);
  return `<section class="reading-source learning-step" aria-label="Texto de lectura del libro"><h2 class="step-label">2 · Lectura original</h2><p class="small muted">Lee el texto del ${book==='SB'?"Student's Book":"Workbook"} (p. ${pageNum(t,n)}). Puedes ampliar la página y consultar el texto seleccionable.</p><details class="reading-source-details" open><summary>Texto original de la lectura (mostrar u ocultar)</summary><div class="reading-source-inner"><div class="reading-main-text" lang="en"><h3>Lee aquí el texto antes de responder</h3><div class="accessible-source">${renderText}</div></div><details class="reading-source-text"><summary>Ver la página fotografiada del libro</summary><img src="${C1Asset(`pages/${book}_${n}.webp`)}" alt="Artículo original del ${book} en página ${pageNum(t,n)}" loading="lazy"></details></div></details>${translationBlock(t.id)}<p class="small"><a href="#original-questions">Ir a las preguntas originales ↓</a></p></section>`;
 }
 function renderRecall(){
  const p=VOCAB_PREP[ui.recallTarget], t=DATA.tasks.find(x=>x.id===ui.recallTarget);if(!p||!t){go('home');return}
  const result=state.prep?.[ui.recallTarget]?.recall||null;
  const input=(w,i)=>`<label class="recall-item"><strong>${i+1}. ${escape(w[2][w[3]])}</strong><span class="small muted">Recupera la palabra o expresión exacta en inglés.</span><input class="answer-control recall-input" data-i="${i}" autocomplete="off" spellcheck="false" value="${escape(result?.answers?.[i]||'')}" placeholder="Escribe en inglés…">${result?`<span class="result ${result.results[i]?'ok':'fail'}">${result.results[i]?'✓ Correcto':'✗ Revisar'} · ${escape(w[0])}</span>`:''}</label>`;
  el.innerHTML=`<div class="page-head"><span class="eyebrow">MEMORIZACIÓN · PRODUCCIÓN SIN OPCIONES</span><h1>Recordar vocabulario en inglés</h1><p>${escape(p.source)} · Actividad original de la academia, no es un ejercicio del libro.</p></div><section class="card"><h2>Del significado a la palabra</h2><p>Ahora no hay opciones A/B/C. Escribe en inglés la expresión que has aprendido. Así comprobamos si puedes <strong>recuperarla de memoria</strong>, no solo reconocerla.</p><div class="recall-grid">${p.words.map(input).join('')}</div><div class="actions"><button class="btn" id="recall-check">Comprobar mi recuerdo</button><button class="btn secondary" id="recall-reset">Repetir sin pistas</button><button class="btn secondary" data-task="${t.id}">← Volver al ejercicio del libro</button></div>${result?`<div role="status" class="scorebar">${result.score}/${p.words.length} recordadas · puedes repetir más adelante para consolidar.</div>`:''}</section><section class="card recall-apply"><h2>Aplicar en tu contexto</h2><p>Escoge una de las expresiones y escribe una frase verdadera relacionada con tus estudios, trabajo o experiencias. No se calificará automáticamente: puedes traerla al chat para corregirla.</p><textarea rows="3" id="recall-personal" class="answer-control" placeholder="Write your own sentence using one expression...">${escape(state.prep?.[ui.recallTarget]?.personal||'')}</textarea><div class="actions"><button class="btn secondary" id="recall-save-personal">Guardar mi frase</button></div></section>`;
 }
 function gradeRecall(){const p=VOCAB_PREP[ui.recallTarget];if(!p)return;const vals={};document.querySelectorAll('.recall-input').forEach(x=>vals[x.dataset.i]=x.value.trim());if(!Object.values(vals).some(v=>v)){notify('Escribe al menos una expresión para corregir.');return}const results=p.words.map((w,i)=>vals[i]?clean(w[0])===clean(vals[i]):null);state.prep[ui.recallTarget]={...(state.prep[ui.recallTarget]||{}),recall:{answers:vals,results,score:results.filter(Boolean).length,at:iso()}};save();renderRecall()}
 function shortHint(q){
  const a=Array.isArray(q.answer)?q.answer[0]:q.answer;
  const word=String(a||'').trim();
  if(!word)return 'Busca una pista en el enunciado y consulta la explicación de la lección.';
  const tokens=word.split(/\s+/);return `La respuesta ${tokens.length>1?'tiene '+tokens.length+' palabras':'empieza por '+word.charAt(0).toUpperCase()+' y tiene '+word.replace(/[^a-zA-Z]/g,'').length+' letras'}. Revisa la regla antes de continuar.`;
 }
 function exerciseHint(q,i){return `<div class="task-hint"><button type="button" class="hint-toggle" data-hint-for="${i}" aria-expanded="false" aria-controls="task-hint-${i}">? Ver una pista</button><p id="task-hint-${i}" class="hint-body" hidden>${escape(shortHint(q))}</p></div>`;}
 /* SB p. 9, exercise 3: 12 grupos de tres derivados con el MISMO sufijo. */
 function nounGroupsInput(t,old){
  const groups=Array.from({length:12},(_,g)=>t.qs.slice(3*g,3*g+3));
  return `<p class="book-task-intro">Student’s Book, p. 9, ejercicio 3. Usa <strong>un mismo sufijo por grupo</strong>. Como en el libro, hay doce grupos de tres palabras; respóndelas en orden. El ejemplo 0 es <em>notorious → notoriety, various → variety, sober → sobriety</em>.</p><div class="word-group-grid">${groups.map((qs,g)=>`<fieldset class="word-formation-group"><legend>Grupo ${g+1} · tres sustantivos</legend><div class="formation-three">${qs.map((q,j)=>{const i=g*3+j,root=q.prompt.replace(/^\d+\.\s*/,'').replace(/\s*→.*$/,'');return `<div class="formation-entry" id="q-${i}"><label for="a${i}"><strong>${escape(root)}</strong> → sustantivo</label><input id="a${i}" autocomplete="off" spellcheck="false" class="answer-control answer" data-q="${i}" value="${escape(old.values?.[i]||'')}" placeholder="Sustantivo en inglés">${exerciseHint(q,i)}<div class="feedback" id="feedback-${i}" aria-live="polite"></div></div>`}).join('')}</div></fieldset>`).join('')}</div>`;
 }
 /* WB p. 11, exercise 3: modelo y TRES categorías originales; una ayuda seleccionable opcional. */
 function synonymGroupsInput(t,old){
  const names=['things (to be done)','getting (things) done','(very/most) important'],ranges=[[0,4],[4,7],[7,14]];
  return `<p class="book-task-intro">Workbook p. 11, ejercicio 3. Busca en el <strong>ensayo modelo del WB p. 10</strong> las palabras que evitan repetir las tres expresiones de la tarea. El orden dentro de cada grupo es libre. Puedes escribirlas o abrir el banco de palabras de ayuda.</p><div class="word-group-grid">${ranges.map(([start,end],group)=>`<fieldset class="word-formation-group synonym-group" data-syn-group="${group}"><legend>${group+1} · ${escape(names[group])} · ${end-start} respuestas</legend><details class="synonym-wordbank"><summary>Elegir palabras de una lista (ayuda opcional)</summary><p class="small">Lista elaborada a partir del modelo; el ejercicio impreso pide encontrarlas en el texto. Al elegir una, se rellena el siguiente hueco vacío.</p><div class="synonym-chip-grid">${t.qs.slice(start,end).map((q,j)=>`<button type="button" class="synonym-chip" data-syn-word="${escape(q.answer)}" data-syn-start="${start}" data-syn-end="${end}">${escape(q.answer)}</button>`).join('')}</div></details><div class="formation-three">${t.qs.slice(start,end).map((q,j)=>{const i=start+j;return `<div class="formation-entry" id="q-${i}"><label for="a${i}">Palabra ${j+1}</label><input id="a${i}" class="answer-control answer synonym-answer" data-q="${i}" autocomplete="off" spellcheck="false" value="${escape(old.values?.[i]||'')}" placeholder="Palabra del ensayo">${exerciseHint(q,i)}<div class="feedback" id="feedback-${i}" aria-live="polite"></div></div>`}).join('')}</div></fieldset>`).join('')}</div>`;
 }
 function sourceContextPanel(t){
  const x=t.contextSource;if(!x)return '';
  return `<section class="learning-step source-context-u1" aria-label="Texto original necesario para el ejercicio"><h2 class="step-label">1 · Lee el texto original antes de responder</h2><h3>${escape(x.title)}</h3><p class="small muted">${escape(x.tip||'')}</p><div class="context-paragraphs" lang="en">${x.text.map(p=>`<p>${escape(p)}</p>`).join('')}</div></section>`;
 }
 function wbWritingModel(){
  const paragraphs=[
    'These days, many people seem to be constantly busy with apparently urgent obligations, without necessarily achieving very much. (1) How can we make better use of our precious time?',
    '(2) The essential first step when fixing a problem is usually to measure it, which is why it is so critical to keep a record of everything we plan to achieve each day. Our memories are fallible and our attention spans are limited. (3) This means that lists are necessary for ensuring that vital duties are not overlooked. It can also be highly rewarding to cross out each task from the list as it is accomplished.',
    'However, one problem with to-do lists is that there is no sense of prioritisation. How are we to decide which tasks require our urgent attention and which can wait until a less hectic time? This is where long-term goals come in. (4) Only if we remain totally focused on long-term goals can we organise our time effectively.',
    'While both ways of accomplishing obligations are extremely powerful, there is a crucial difference between them. A to-do list can help us stay on top of our daily obligations, but it will not help us decide which of those obligations are worth fulfilling in the first place. (5) So, I would say that the key thing when trying to get more stuff done is planning long-term goals.'
  ];
  return `<section class="learning-step wb-model-essay"><h2 class="step-label">1 · Lee el ensayo modelo del Workbook (p. 10)</h2><p>Las respuestas al ejercicio 3 de la página siguiente están en este texto. Puedes localizar cada sinónimo mientras lees.</p><div class="reading-main-text" lang="en"><h3>How to motivate yourself to get more things done</h3>${paragraphs.map(p=>`<p>${escape(p)}</p>`).join('')}</div><details><summary>Consultar página 10 original del WB</summary><img src="unidades/01/paginas/WB_13.webp" loading="lazy" alt="Ensayo modelo del Workbook página 10" style="max-width:100%;height:auto"></details></section>`;
 }
 // V4.21: interactividad contextual, EXCLUSIVAMENTE SB/WB de Unit 1.
 const U1_EXERCISE_ZOOM_KEY='english_c1_academy_u1_book_exercise_zoom';
 let u1ExerciseZoom=0;
 try{u1ExerciseZoom=Math.max(0,Math.min(2,Number(localStorage.getItem(U1_EXERCISE_ZOOM_KEY)||0)||0))}catch(_){}
 function u1ZoomControls(){return `<div class="u1-book-zoom" role="group" aria-label="Tamaño adicional de texto de los ejercicios SB y WB de la Unidad 1"><span>Texto del ejercicio:</span><button type="button" data-u1-zoom="0" aria-pressed="${u1ExerciseZoom===0}">Grande</button><button type="button" data-u1-zoom="1" aria-pressed="${u1ExerciseZoom===1}">Grande +1</button><button type="button" data-u1-zoom="2" aria-pressed="${u1ExerciseZoom===2}">Grande +2</button></div>`}
 function applyU1ExerciseZoom(){document.querySelectorAll('.u1-book-exercise').forEach(e=>e.dataset.extraSize=String(u1ExerciseZoom));}
 function inlineAnswerField(i,v,label,long=false){return `<input type="text" class="answer answer-control u1-inline-answer ${long?'u1-long-response':''}" id="a${i}" data-q="${i}" aria-label="${escape(label)}" value="${escape(v)}" autocomplete="off" spellcheck="false">`}
 function inlineChoiceField(q,i,v){return `<select class="answer answer-control u1-inline-select" data-q="${i}" id="a${i}" aria-label="Respuesta a la pregunta ${i+1}"><option value="">— Selecciona —</option>${q.options.map(x=>`<option value="${escape(x)}" ${v===x?'selected':''}>${escape(q.optionTexts?.[x]||x)}</option>`).join('')}</select>`}
 function bookInlineQuestion(t,q,i,old){
   if(!['SB','WB'].includes(t.book))return null;
   const v=String(old.values?.[i]??''),sentence=String(q.prompt||'');
   if(t.kind==='fields'&&/_{3,}/.test(sentence)){
     const parts=sentence.split(/_{3,}/),content=parts.map((part,j)=>escape(part)+(j<parts.length-1?inlineAnswerField(i,v,'Respuesta '+(i+1)+' de '+escape(t.title),t.page>=200):'')).join('');
     // Los ejercicios con varios huecos por pregunta se mantienen en la interfaz tradicional.
     if(parts.length===2)return `<div class="question u1-inline-question" id="q-${i}"><div class="u1-inline-sentence" lang="en">${content}</div><div class="feedback" id="feedback-${i}" aria-live="polite"></div></div>`;
   }
   if(t.kind==='choices'&&Array.isArray(q.options)&&q.options.length>1){
     const field=inlineChoiceField(q,i,v);
     let start=-1,length=0;
     const chain=q.options.join(' / ');
     if(sentence.includes(chain)){start=sentence.indexOf(chain);length=chain.length;}
     else {const m=sentence.match(/_{3,}/);if(m){start=m.index;length=m[0].length;}}
     if(start>=0){const txt=escape(sentence.slice(0,start))+field+escape(sentence.slice(start+length));return `<div class="question u1-inline-question" id="q-${i}"><div class="u1-inline-sentence" lang="en">${txt}</div><div class="feedback" id="feedback-${i}" aria-live="polite"></div></div>`;}
   }
   return null;
 }
 function u1WordFormationPassage(t,old){
   const slot=(i,root)=>`<span class="u1-wf-slot"><span class="u1-slot-index">(${i})</span>${inlineAnswerField(i-1,String(old.values?.[i-1]??''),'Hueco '+i+', palabra base '+root)}<span class="u1-word-root">(${escape(root)})</span></span>`;
   return `<article class="u1-word-passage" lang="en" aria-label="Rewarding children, texto con ocho huecos editables"><h3>Rewarding children</h3><p>Cash rewards are a common form of (0) <strong>MOTIVATION</strong> (MOTIVATE) used by parents with high ${slot(1,'EXPECT')} to encourage their children to work hard at exam time. Some youngsters receive ${slot(2,'PAY')} of as much as £100 for each A grade they obtain. But should such ‘bribes’ be based on exam ${slot(3,'PERFORM')} or should they, as many parents and teachers feel, be offered in ${slot(4,'RECOGNISE')} of a child’s effort, regardless of results?</p><p>The latter approach would solve the problem of how parents reward children with different levels of ${slot(5,'ABLE')}; imagine, for example, a family with one child who is academically gifted and another who has learning ${slot(6,'DIFFICULT')}. The dangers of result-related incentives for the second child are clear; with little hope of obtaining the higher grades, the withholding of promised financial rewards would only compound the child’s feeling of ${slot(7,'FAIL')}.</p><p>However, some leading educational psychologists believe that parents should rely on their own ${slot(8,'JUDGE')} in such matters. They maintain that if parents know that money will motivate their child, then they should not be condemned for operating a system of cash pay-outs.</p></article><div class="u1-passage-feedback">${t.qs.map((q,i)=>`<div id="q-${i}" class="question"><div class="feedback" id="feedback-${i}" aria-live="polite"></div></div>`).join('')}</div>`;
 }
 const U1_STRESS=[
  {word:'motivate',parts:['mo','ti','vate'],correct:0},
  {word:'motivation',parts:['mo','ti','va','tion'],correct:2},
  {word:'recognise',parts:['rec','og','nise'],correct:0},
  {word:'recognition',parts:['rec','og','ni','tion'],correct:2},
  {word:'generous',parts:['gen','er','ous'],correct:0},
  {word:'generosity',parts:['gen','er','os','ity'],correct:2},
  {word:'various',parts:['var','i','ous'],correct:0},
  {word:'variety',parts:['va','ri','e','ty'],correct:1}
 ];
 function u1StressMarkup(){
  const saved=getData(DATA.tasks.find(x=>x.id==='sb-21-Pronunciation-1')).stress||{};
  return `<section class="card u1-stress-practice" aria-label="Marcar sílabas tónicas con el teclado o el dedo"><h3>Selecciona la sílaba tónica</h3><p>Selecciona una sílaba en cada palabra. Puedes utilizar <kbd>Tab</kbd>, <kbd>Enter</kbd> o <kbd>Espacio</kbd>. No necesitas transcribir las palabras aparte.</p><div class="u1-stress-grid">${U1_STRESS.map((entry,i)=>`<fieldset class="u1-stress-word"><legend>${i+1}. ${escape(entry.word)}</legend><div class="u1-stress-options">${entry.parts.map((part,j)=>`<button type="button" class="u1-stress-part" data-u1-stress="${i}" data-u1-syllable="${j}" aria-pressed="${Number(saved[i])===j}">${escape(part)}</button>`).join('<span aria-hidden="true">·</span>')}</div></fieldset>`).join('')}</div><button type="button" class="btn secondary" id="u1-stress-check">Comprobar sílabas</button><div class="u1-stress-result" role="status" aria-live="polite"></div></section>`;
 }

 // v4.22: faithful inline question layouts based on supplied SB/WB PDFs.
 function u1ModalReviewPassage(t,old){
   const f=(i)=>inlineAnswerField(i,String(old.values?.[i]??''),'Review de modales, hueco '+(i+1));
   const r=(num,html,ids)=>`<div class="question u1-inline-question u1-book-row" id="book-row-${num}"><div class="u1-inline-sentence" lang="en"><b class="u1-exercise-number">${num}.</b> ${html}</div>${ids.map(i=>`<div class="feedback" id="feedback-${i}" role="status" aria-live="polite"></div>`).join('')}</div>`;
   return `<section class="u1-worksheet" aria-label="Review: modal verbs, six sentences, eleven gaps"><h3>Language focus · Modal verbs: Might, could, may and can</h3><p>Complete the sentences with a modal form and another word from the box.</p><div class="u1-word-bank" aria-label="Banco de palabras del libro">at least · can · chance · could have · hardly · manage · may · might · succeeded · unlikely · well</div>
   ${r(1,`Sometimes you ${f(0)} be so uncaring! I do think you ${f(1)} sent me some flowers on our anniversary.`,[0,1])}
   ${r(2,`She ${f(2)} only be a six-month-old baby, but she’s clearly very intelligent.`,[2])}
   ${r(3,`There’s a good ${f(3)} the bus will be late, so we ${f(4)} as well walk.`,[3,4])}
   ${r(4,`It seems highly ${f(5)} it’ll rain today, but we may ${f(6)} get showers tomorrow.`,[5,6])}
   ${r(5,`You could ${f(7)} have made the effort to get changed. You’re ${f(8)} likely to impress her in those clothes!`,[7,8])}
   ${r(6,`Our team ${f(9)} in getting through to the finals, but we didn’t ${f(10)} to retain the trophy.`,[9,10])}</section>`;
 }
 function u1PriceOfSuccessPassage(t,old){
   const words=['JEALOUS','ABLE','PURSUE','CHILD','PLEASE','RELENT','EXHAUST','ENVY'];
   const f=(i)=>`<span class="u1-wf-slot"><span class="u1-slot-index">(${i+1})</span>${inlineAnswerField(i,String(old.values?.[i]??''),'Hueco '+(i+1)+', derivado de '+words[i])}<span class="u1-word-root">(${words[i]})</span></span>`;
   return `<article class="u1-word-passage u1-worksheet" lang="en" aria-label="The Price of Success: word formation, ocho huecos editables"><h3>The Price of Success</h3><p class="small">Reading and Use of English · Part 3. Forma una palabra a partir de la raíz que aparece después de cada hueco. Puedes escribir con el teclado y pasar al siguiente con Tab.</p>
   <p>When you witness the incredible (0) <strong>ACHIEVEMENTS</strong> (ACHIEVE) of young athletes, it’s tempting to feel a pang of ${f(0)} at their success – and their sheer luck in having been born with such amazing talents and ${f(1)}.</p>
   <p>However, it’s important to realise that this success is the result of years of continuous efforts in ${f(2)} of their goals. For many athletes, the price of success has been the sacrifice of anything resembling a normal ${f(3)}, such as time spent playing games for fun, hanging out with friends or simply relaxing for ${f(4)}.</p>
   <p>Instead, they are likely to have spent every waking hour training ${f(5)} for their big moment. They have probably endured years of dieting, injuries and mental and physical ${f(6)}, all for the remote chance of representing their country and even winning a medal.</p>
   <p>So next time you feel jealous of a “lucky” athlete competing for glory, remember that he or she might be feeling just as ${f(7)} of you and the “normal” life you have lived.</p></article>
   <div class="u1-passage-feedback">${t.qs.map((q,i)=>`<div id="q-${i}" class="question"><div class="feedback" id="feedback-${i}" aria-live="polite"></div></div>`).join('')}</div>`;
 }
 function u1SocialMediaModel(t){
   if(!/^sb-18-[2-7]$/.test(t.id))return '';
   const paragraphs=[
     `Social media has become a global phenomenon. Wherever a young person may live, or whatever their socio-economic status might be, it is highly likely they will be engaging on multiple social media platforms. So exactly how is the use of social media impacting on the young generation?`,
     `One positive influence is that social media allows people to connect with one another at the click of a button. Should someone wish to discover more about a particular issue, it is simply a matter of finding a like-minded online community. In this way, they can exchange ideas, discuss experiences, and describe how they have overcome certain challenges. As many of the younger generation are deeply concerned about problems such as social injustice and global warming, social media can provide them with a means for bringing about change.`,
     `However, while social media might sometimes be a force for good, it can also affect young people in ways that could be considered manipulative. A case in point is when vloggers recommend expensive brands. There are some teens who really aspire to be as popular as their idols, so they can be extremely susceptible to this kind of promotion. What they may not realise is that there is a very strong chance a company is paying the influencer to endorse these items.`,
     `On balance, the most consequential impact of social media seems to be the way it allows people to acquire and spread knowledge so effectively. The fact that many young activists have forced businesses to change their policies and practices for the better proves this point.`
   ];
   const es=[
     `Las redes sociales se han convertido en un fenómeno mundial. Viva donde viva una persona joven e independientemente de su situación socioeconómica, es muy probable que utilice varias plataformas. ¿Cómo influye exactamente su uso en la generación joven?`,
     `Una influencia positiva es que permiten conectar con otras personas al instante. Quien quiera informarse sobre un asunto solo tiene que encontrar una comunidad de personas con intereses similares. De esta manera, puede intercambiar ideas, comentar experiencias y explicar cómo ha superado retos. Muchas personas jóvenes se preocupan por la injusticia social y el calentamiento global, por lo que las redes pueden ayudarles a impulsar cambios.`,
     `Sin embargo, aunque pueden ser una fuerza positiva, también pueden influir de manera manipuladora. Un ejemplo es cuando los creadores de contenidos recomiendan marcas caras. Algunos adolescentes quieren ser tan populares como sus ídolos y son muy susceptibles a esa publicidad. Quizá no sepan que una empresa está pagando al influencer para promocionar artículos.`,
     `Considerándolo todo, el efecto más importante parece ser la facilidad para adquirir y difundir conocimientos. Los jóvenes activistas han conseguido que empresas mejoren sus políticas y prácticas, lo cual confirma esta idea.`
   ];
   return `<section class="u1-model-essay learning-step" aria-label="Modelo completo de Writing del Student's Book"><h2 class="step-label">Modelo completo del Student’s Book · p. 11</h2><p class="small muted">Léelo en inglés antes de responder. El texto está disponible dentro de la actividad; la fotografía de la página original sigue en el acordeón inferior.</p><article class="u1-model-paper" lang="en"><h3>The impact of social media on young people</h3>${paragraphs.map((s,i)=>`<p><span class="u1-paragraph-no" aria-label="Párrafo ${i+1}">${i+1}</span> ${escape(s)}</p>`).join('')}</article><details class="bilingual-translation"><summary>Mostrar traducción al español del modelo</summary><div lang="es" class="u1-model-translation">${es.map((x,i)=>`<p><strong>Párrafo ${i+1}.</strong> ${escape(x)}</p>`).join('')}</div></details></section>`;
 }

 function taskInput(t,q,i,old){
  const inline=bookInlineQuestion(t,q,i,old);if(inline)return inline;
  const k=`a${i}`,v=String(old.values?.[i]??'');let input='';
  if(t.kind==='choices'){
    const extract=q.extractTitle?`<div class="extract-heading"><h2>${escape(q.extractTitle)}</h2><p>${escape(q.extractIntro||'')}</p></div>`:'';
    input=`<fieldset class="audio-options" aria-describedby="feedback-${i}"><legend>${escape(q.prompt)}</legend>${q.options.map((x,j)=>`<label class="audio-choice"><input class="answer audio-radio" data-q="${i}" name="answer-${escape(t.id)}-${i}" type="radio" value="${escape(x)}" ${v===x?'checked':''}><span class="audio-choice-letter">${escape(/^[A-Z]$/.test(x)?x:String.fromCharCode(65+j))}</span><span class="audio-choice-text">${escape((q.optionTexts?.[x]||x).replace(/^[A-H]\s*[·.)-]\s*/,''))}</span></label>`).join('')}</fieldset>`;
    return `${extract}<div class="question audio-question" id="q-${i}">${input}<div class="feedback" id="feedback-${i}" aria-live="polite"></div></div>`;
  }
  if(t.kind==='fields')input=`<input autocomplete="off" spellcheck="false" class="answer-control answer ${t.page>=200||t.kind==='open'?'u1-long-response':''}" data-q="${i}" id="${k}" aria-label="Respuesta a la pregunta ${i+1}" value="${escape(v)}" placeholder="Escribe tu respuesta">${exerciseHint(q,i)}`;
  if(t.kind==='open')input=`<textarea class="answer-control answer" data-q="${i}" id="${k}" aria-label="Tu texto para el apartado ${i+1}" rows="5" placeholder="Escribe tu respuesta en inglés…">${escape(v)}</textarea><div class="counter" data-counter="${i}">${v.trim()?v.trim().split(/\s+/).length:0} palabras</div>`;
  return `<div class="question" id="q-${i}"><label for="${k}"><p><b>${escape(q.prompt)}</b></p></label>${input}<div class="feedback" id="feedback-${i}" aria-live="polite"></div></div>`
 }
 function nounMatchingInput(t,old){
   const pool=t.qs[0].options,assigned=t.qs.map((q,i)=>old.values?.[i]||'');
   const active=Math.min(ui.matchActive,t.qs.length-1);
   return `<section class="matching-book noun-bank" aria-label="Relacionar frases y sustantivos"><p class="small muted">Selecciona una frase a la izquierda y después un sustantivo a la derecha. Una palabra ya asignada no puede utilizarse de nuevo. Puedes cambiar parejas antes de corregir.</p><div class="matching-book-grid"><div class="matching-left" role="group" aria-label="Frases con hueco">${t.qs.map((q,i)=>`<button type="button" class="matching-left-btn ${active===i?'is-active':''}" data-noun-question="${i}" aria-pressed="${active===i}"><b>${i+1}.</b><span>${escape(q.prompt)}</span><span class="pair-chip" data-noun-label="${i}">${escape(assigned[i]||'—')}</span></button><input type="hidden" class="answer" data-q="${i}" value="${escape(assigned[i])}"><div class="feedback" id="feedback-${i}" aria-live="polite"></div>`).join('')}</div><div class="matching-right" role="group" aria-label="Banco de sustantivos">${pool.map(word=>`<button type="button" class="matching-right-btn" data-noun-option="${escape(word)}" ${assigned.includes(word)?'disabled':''}><span>${escape(word)}</span></button>`).join('')}</div></div><p class="pair-status" id="noun-status" role="status">Frase seleccionada: ${active+1}. Elige una palabra.</p></section>`;
 }
 function assignNoun(word){const t=DATA.tasks.find(x=>x.id===ui.task);if(t?.id!=='sb-10-1')return;
   const inputs=[...document.querySelectorAll('.noun-bank input.answer')],cur=ui.matchActive;
   inputs.forEach((inp,i)=>{if(i!==cur&&inp.value===word){inp.value='';document.querySelector(`[data-noun-label="${i}"]`).textContent='—'}});
   inputs[cur].value=word;document.querySelector(`[data-noun-label="${cur}"]`).textContent=word;
   ui.matchActive=inputs.findIndex((inp,i)=>i>cur&&!inp.value);
   if(ui.matchActive<0)ui.matchActive=inputs.findIndex(inp=>!inp.value);
   if(ui.matchActive<0)ui.matchActive=cur;
   document.querySelectorAll('[data-noun-question]').forEach(btn=>{let active=Number(btn.dataset.nounQuestion)===ui.matchActive;btn.classList.toggle('is-active',active);btn.setAttribute('aria-pressed',String(active))});
   document.querySelectorAll('[data-noun-option]').forEach(btn=>{btn.disabled=inputs.some(inp=>inp.value===btn.dataset.nounOption)});
   document.querySelector('#noun-status').textContent=inputs.every(x=>x.value)?'Todas las parejas asignadas. Puedes corregir o cambiar una.':`Pareja guardada. Frase seleccionada: ${ui.matchActive+1}.`;
   const old=getData(t);old.status='retry';old.results=[];draft();
 }
  function matchingInput(t,old){
  const opts=t.qs[0].optionTexts, letters=t.qs[0].options;const active=Math.min(ui.matchActive,t.qs.length-1);
  return `<section class="matching-book" aria-label="Ejercicio de emparejar"><p class="small muted">1. Selecciona una frase numerada. 2. Elige su continuación con letra. Puedes modificar cada pareja antes de corregir.</p><div class="matching-book-grid"><div class="matching-left" role="group" aria-label="Frases numeradas">${t.qs.map((q,i)=>`<button type="button" class="matching-left-btn ${active===i?'is-active':''}" data-pair-question="${i}" aria-pressed="${active===i}" ><b>${i+1}.</b><span>${escape(q.prompt.replace(/^\d+\s*/,''))}</span><span class="pair-chip" data-pair-label="${i}">${escape(String(old.values?.[i]||'—').toUpperCase())}</span></button><input type="hidden" class="answer" data-q="${i}" value="${escape(old.values?.[i]||'')}"><div class="feedback" id="feedback-${i}" aria-live="polite"></div>`).join('')}</div><div class="matching-right" role="group" aria-label="Continuaciones con letra">${letters.map(letter=>`<button type="button" class="matching-right-btn" data-pair-option="${escape(letter)}" ${t.qs.some((q,i)=>old.values?.[i]===letter)?'disabled':''}><b>${escape(letter.toUpperCase())}.</b><span>${escape(opts[letter])}</span></button>`).join('')}</div></div><p class="pair-status" id="pair-status" role="status">Frase seleccionada: ${active+1}. Elige una continuación.</p></section>`
 }
 function assignPair(letter){const t=DATA.tasks.find(x=>x.id===ui.task);if(t?.id!=='sb-222-1')return;const inputs=[...document.querySelectorAll('.matching-book input.answer')];const current=ui.matchActive;
  inputs.forEach((field,i)=>{if(i!==current&&field.value===letter){field.value='';document.querySelector(`[data-pair-label="${i}"]`).textContent='—'}});
  inputs[current].value=letter;document.querySelector(`[data-pair-label="${current}"]`).textContent=letter.toUpperCase();document.querySelectorAll('[data-pair-option]').forEach(btn=>btn.disabled=inputs.some(field=>field.value===btn.dataset.pairOption));
  const next=inputs.findIndex((field,i)=>i>current&&!field.value);ui.matchActive=next>=0?next:Math.max(0,inputs.findIndex(field=>!field.value));
  document.querySelectorAll('[data-pair-question]').forEach(btn=>{const active=Number(btn.dataset.pairQuestion)===ui.matchActive;btn.classList.toggle('is-active',active);btn.setAttribute('aria-pressed',String(active))});
  document.querySelector('#pair-status').textContent='Pareja asignada. '+(inputs.every(x=>x.value)?'Puedes corregir o cambiar cualquiera.':`Seleccionada frase ${ui.matchActive+1}.`);
  const old=getData(t);old.status='retry';old.results=[];state.tasks[t.id]=old;draft();
 }
 function markTerms(s,terms){
  let text=escape(s);
  const ordered=terms.slice().sort((a,b)=>b.length-a.length);
  for(const word of ordered){
   const parts=word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const rx=new RegExp('\\b('+parts+')\\b','gi');text=text.replace(rx,'<mark class="reading-mark">$1</mark>');
  }
  return text;
 }
 function sbTrackForTask(t){if(t.id==='sb-14-1')return '1.1';if(t.id==='sb-21-Pronunciation-2')return '1.2';if(t.id==='sb-21-Pronunciation-5')return '1.3';return null}
 function sbCandidates(track){
  const rec=SB_AUDIO_TRACKS[track],stem=rec.filename.replace(/\.[^.]+$/,'');
  const alternatives=[rec.filename,stem+'.m4a',stem+'.wav',stem+'.ogg',
  `RfC1A_SB_RLf_Track ${track}.mp3`,`RfC1A_SB_Track_${track}.mp3`];
  return [...(rec.url?[rec.url]:[]),...alternatives.map(n=>`unidades/${String(Number(track.split(".")[0])).padStart(2,"0")}/audio/SB/${n}`),...alternatives.map(n=>'audio/'+n)];
 }
 function applyAudioSource(player,track){
  if(!player||!track)return;const candidates=sbCandidates(track),chosen=audioState.manualUrls[track];let pos=0,remoteTried=false;
  const status=document.querySelector(`[data-audio-status="${track}"]`);
  player.onerror=()=>{if(chosen)return;if(++pos<candidates.length){player.src=candidates[pos];player.load()}else if(!remoteTried&&window.C1Drive?.enabled){remoteTried=true;window.C1Drive.resolve(SB_AUDIO_TRACKS[track].filename).then(media=>{if(media){player.src=window.C1Drive.downloadUrl(media.id);player.load()}else if(status)status.textContent='No se ha localizado el archivo en Drive.'}).catch(()=>{if(status)status.textContent='Drive no accesible. Revisa permisos o clave API.'})}else{audioState.ready[track]=false;if(status)status.textContent='Pista '+track+' no disponible. Comprueba la configuración multimedia.'}};
  player.onloadedmetadata=()=>{audioState.ready[track]=true;if(status)status.textContent='Pista '+track+' cargada correctamente.'};
  player.src=chosen||candidates[0];player.load();
 }
 function wbCandidates(){return [...(WB_AUDIO_TRACK.url?[WB_AUDIO_TRACK.url]:[]),SHARED_MEDIA.wb+WB_AUDIO_TRACK.filename,SHARED_MEDIA.wb+'RfC1A_WB_Track_1.mp3','audio/WB_Track_1.mp3']}
 function applyWbAudio(player){if(!player)return;const candidates=wbCandidates();let pos=0;const manual=audioState.manualUrls['wb1'];let remoteTried=false;const status=document.querySelector('[data-audio-status="wb1"]');
  player.onerror=()=>{if(manual)return;if(++pos<candidates.length){player.src=candidates[pos];player.load()}else if(!remoteTried&&window.C1Drive?.enabled){remoteTried=true;window.C1Drive.resolve(WB_AUDIO_TRACK.filename).then(media=>{if(media){player.src=window.C1Drive.downloadUrl(media.id);player.load()}else if(status)status.textContent='Track 1 no encontrado en Drive.'}).catch(()=>{if(status)status.textContent='No es posible abrir Drive sin permisos.'})}else{if(status)status.textContent='Track 1 no disponible. Comprueba la configuración multimedia.'}};
  player.onloadedmetadata=()=>{if(status)status.textContent='WB Track 1 cargado correctamente.'};player.src=manual||candidates[0];player.load();}
 function initSbAudio(){document.querySelectorAll('audio[data-sb-track]').forEach(player=>applyAudioSource(player,player.dataset.sbTrack));document.querySelectorAll('audio[data-wb-track]').forEach(applyWbAudio)}
 function sbPlayer(track){const rec=SB_AUDIO_TRACKS[track];return `<section class="sb-audio-player" aria-label="Grabación Student's Book ${track}"><div class="sb-audio-top"><strong>🎧 ${escape(rec.label)}</strong><span class="audio-tag">Pista ${track}</span></div><p class="small muted" role="status" data-audio-status="${track}">Buscando audio SB (local o Drive)…</p><audio controls preload="metadata" data-sb-track="${track}" aria-label="Escuchar pista ${track} del Student’s Book"></audio><p class="small muted">Se busca automáticamente en la carpeta compartida del Student’s Book.</p>${SB_U1_TRANSCRIPTS?.[track]?readableTranscript(track,escape(SB_U1_TRANSCRIPTS[track]),'sb-14-1'):''}</section>`}
 function listeningVocab(t){const p=VOCAB_PREP[t.id];if(!p)return '';return `<section class="listen-phrases" aria-label="Expresiones de la grabación"><h3>Expresiones del audio y significado</h3><p>Lista de apoyo extraída de la preparación léxica de este listening. Escucha primero y consulta después los matices.</p><dl>${p.words.map(w=>`<dt lang="en">${escape(w[0])}</dt><dd lang="es">${escape(w[4])}</dd>`).join('')}</dl></section>`;}
 function listeningPanel(t){
  if(t.id==='sb-14-1')return `<section class="learning-step listen-step"><h2 class="step-label">2 · Escucha el audio original</h2>${sbPlayer('1.1')}${listeningVocab(t)}</section>`;
  if(t.id==='sb-21-Pronunciation-2')return `<section class="learning-step listen-step"><h2 class="step-label">Escucha la pista 1.2 · Pronunciation</h2>${sbPlayer('1.2')}</section>`;
  if(t.id==='sb-21-Pronunciation-5')return `<section class="learning-step listen-step"><h2 class="step-label">Escucha la pista 1.3 · Pronunciation</h2>${sbPlayer('1.3')}</section>`;
  if(t.notes!=='audio')return '';
  const transcript=readableTranscript('WB 1',markTerms(WB_TRACK_1_TRANSCRIPT,VOCAB_PREP['wb-12-1'].words.map(w=>w[0]==='come across well'?'come across':w[0])),'wb-12-1');
  return `<section class="learning-step listen-step"><h2 class="step-label">2 · Escucha el audio original</h2><div class="audio-player"><strong>Workbook · Track 1</strong><p class="small muted" data-audio-status="wb1" role="status">Buscando audio WB (local o Drive)…</p><audio controls data-wb-track="1" preload="metadata" aria-label="Escuchar Workbook Track 1"></audio><p class="small muted">Se busca automáticamente en la carpeta compartida del WB.</p>${transcript}${listeningVocab(t)}</div></section>`;
 }
 function renderTask(tid){
  const t=DATA.tasks.find(x=>x.id===tid);if(!t){go('home');return}
  let old=getData(t),co=completion(t.lesson),next=nextTask(t),prev=prevTask(t);
  const page=sourcePanel(t);
  const climberPhoto=t.id==='sb-11-1'?`<figure class="climber-inline"><img src="unidades/01/paginas/SB_U1_climber.webp" alt="Escalador en una pared de roca; fotografía de la página 5 del Student’s Book a la que se refiere el ejercicio de la página 4"><figcaption>Fotografía de la página 5 del SB, necesaria para este ejercicio.</figcaption></figure>`:'';
  const questions=t.kind==='reference'||t.kind==='missing'?'':t.id==='sb-10-1'?nounMatchingInput(t,old):t.id==='sb-222-1'?matchingInput(t,old):t.id==='sb-16-3'?nounGroupsInput(t,old):t.id==='wb-14-3'?synonymGroupsInput(t,old):(t.id==='sb-20-Review-word-formation'?u1WordFormationPassage(t,old):t.id==='wb-11-3'?u1PriceOfSuccessPassage(t,old):t.id==='sb-19-Review-modals'?u1ModalReviewPassage(t,old):t.qs.map((q,i)=>taskInput(t,q,i,old)).join(''));
  el.innerHTML=`<div class="page-head exercise-top"><span class="eyebrow">${escape(titleOf(t))} · ${escape(kindLabel(t))}</span><h1>${escape(t.title)}</h1><div class="actions"><button class="btn secondary" data-lesson="${t.lesson}">← Clase</button>${prev?`<button class="btn secondary" data-task="${prev.id}">← Anterior</button>`:''}${next?`<button class="btn secondary" data-task="${next.id}">Siguiente →</button>`:''}</div></div>${t.book==='EOI'?'':`<div class="u1-book-exercise" data-extra-size="${u1ExerciseZoom}">`}<div class="task-layout focus-layout"><div class="work-pane"><section class="exercise-head"><span class="pill ${t.book==='EOI'?'orange':''}">${escape(t.book==='EOI'?'Actividad original complementaria':'Ejercicio del '+(t.book==='SB'?'Student’s Book':'Workbook'))}</span><h2 class="activity-instructions-title">Qué vas a hacer</h2><p>${escape(t.instructions)}</p><div class="task-guidance-essential">${taskKeyPointsHtml(t.lesson)}</div><details class="explain-mini"><summary>Recordar la explicación (opcional)</summary><p>${escape(DATA.lessons.find(l=>l.id===t.lesson)?.lead||'')}</p><div class="actions"><button class="btn secondary" data-lesson="${t.lesson}">Ver la explicación completa</button></div></details></section>${vocabInline(t)}${climberPhoto}${readingPanel(t)}${listeningPanel(t)}${t.contextSource&&t.id!=='wb-11-3'?sourceContextPanel(t):''}${u1SocialMediaModel(t)}${t.id==='wb-14-3'?wbWritingModel():''}${t.id==='sb-16-2'?`<div class="noun-suffix-bank"><b>Sufijos del ejercicio 2:</b> -age · -al · -ance · -ation · -cy · -ence · -hood · -iety · -ity · -ment · -ness · -ship · -ure<br><span class="small">Ejemplo del libro: publish → <b>publication</b>. En algunas respuestas necesitas plural o prefijo negativo.</span></div>`:''}<section class="original-exercise learning-step" id="original-questions"><h2 class="step-label">${VOCAB_PREP[t.id]?'3':'1'} · Responde a las preguntas · ${escape(t.book)}</h2><p class="section-ref">${escape(titleOf(t))} · ${escape(t.title)}</p><p class="small muted">Responde a las preguntas del libro. Puedes comprobar solo las que ya hayas contestado; las vacías no cuentan como errores.</p>${t.kind==='missing'?`<div class="warning"><strong>Audio original no disponible.</strong> Las preguntas del SB están visibles; copia la pista correspondiente en la carpeta compartida para reproducirla. Puedes estudiar el vocabulario y continuar con el Track 1 del WB, que sí está incluido.</div>`:t.kind==='reference'?`<div class="card"><p>Este ejercicio es una referencia/consulta del Student's Book. La explicación que necesitas está desarrollada al comienzo de la lección.</p><button class="btn secondary" data-lesson="${t.lesson}">Volver a la explicación</button></div>`:questions}</section>
 ${t.id==='sb-21-Pronunciation-1'?u1StressMarkup():''}${gradeable(t)?`<div class="actions"><button class="btn" id="check-task">Corregir respuestas</button><button class="btn secondary" id="clear-task">Volver a intentar</button></div>`:t.kind==='open'?`<div class="open-guidance"><h3>Respuesta abierta · requiere revisión docente</h3><p class="small">Guardo tu texto, pero no lo calificaré automáticamente. Revisa gramática, cohesión, registro y cumplimiento de la tarea. Para una corrección C1 real, copia el texto y envíamelo en el chat.</p><div class="review-grid"><label><input type="checkbox" class="checklist"> He respondido al enunciado.</label><label><input type="checkbox" class="checklist"> He justificado mis ideas.</label><label><input type="checkbox" class="checklist"> He revisado errores.</label><label><input type="checkbox" class="checklist"> He usado un registro adecuado.</label></div></div><div class="actions"><button class="btn" id="save-open">Guardar como practicado</button></div>`:''}
 <div class="results-wrap" id="task-results" aria-live="polite"></div>${postDeckForTask(t)}${VOCAB_PREP[t.id]?`<div class="memory-transfer learning-step"><h2 class="step-label">5 · Extra · Recordar sin opciones</h2><p>Cuando termines las preguntas, intenta recuperar el vocabulario sin pistas y escribe una frase propia. <strong>Actividad de ampliación opcional.</strong></p><button class="btn secondary" data-recall-task="${t.id}">Practicar recuerdo sin opciones →</button></div><details class="vocab-after"><summary>Consultar vocabulario trabajado antes del ${t.lesson==='listening'?'audio':'texto'}</summary><dl>${VOCAB_PREP[t.id].words.map(w=>`<dt>${escape(w[0])}</dt><dd>${escape(w[4])}</dd>`).join('')}</dl></details>`:''}</div><details class="source-on-demand"><summary>Ver página original y texto del libro</summary>${page}</details></div>${t.book==='EOI'?'':'</div>'}`;
  initSbAudio();
  if(Array.isArray(old.results)&&old.results.some(x=>x!==null&&x!==undefined))paintFeedback(t,old);
  if(old.status==='practised')$('#task-results').innerHTML='<div class="scorebar">Tu producción está guardada. La corrección lingüística detallada necesita al tutor.</div>';
 }
 function valuesOnScreen(){let v={};document.querySelectorAll('.answer').forEach(x=>{if(x.type==='radio'&&!x.checked)return;v[x.dataset.q]=x.value});return v}
 function draft(){const t=DATA.tasks.find(x=>x.id===ui.task);if(!t||!(gradeable(t)||t.kind==='open'))return;let old=getData(t);const values=valuesOnScreen();if(Array.isArray(old.results)){old.results=old.results.map((r,i)=>String(values[i]||'')===String(old.values?.[i]||'')?r:null);if(old.status==='graded')old.status='partial';}old.values=values;state.tasks[t.id]=old;save()}
 function correct(q,ans){const refs=Array.isArray(q.answer)?q.answer:[q.answer];return refs.some(x=>clean(x)===clean(ans))}
 function validateSynonymGroup(t,values,idx){if(t.book!=='WB'||t.page!==14||t.num!=='3')return null;
  const groups=[[0,4,['obligations','duties','tasks','goals']],[4,7,['achieving','accomplishing','fulfilling']],[7,14,['urgent','essential','critical','necessary','vital','crucial','key']]];
  const group=groups.find(([a,b])=>idx>=a&&idx<b);if(!group)return null;
  let [, , allowed]=group,cleaned=clean(values[idx]);return allowed.includes(cleaned)&&Object.entries(values).filter(([k,v])=>+k>=group[0]&&+k<group[1]&&clean(v)===cleaned).length===1;
 }
 function grade(){
  const t=DATA.tasks.find(x=>x.id===ui.task);if(!t||!gradeable(t))return;
  const vals=valuesOnScreen(),answered=t.qs.map((q,i)=>String(vals[i]||'').trim().length>0);
  const num=answered.filter(Boolean).length;if(!num){notify('Contesta al menos una pregunta para comprobarla. Las vacías no cuentan como errores.');return;}
  const old=getData(t),prev=old.results||[];
  const results=t.qs.map((q,i)=>{if(!answered[i])return null;const special=validateSynonymGroup(t,vals,i);return special===null?correct(q,vals[i]):special});
  const score=results.filter(x=>x===true).length;
  results.forEach((ok,i)=>{if(ok===false&&prev[i]!==false)markError(t,i)});
  const done=num===t.qs.length;
  state.tasks[t.id]={...old,values:vals,results,attempts:(old.attempts||0)+1,status:done?'graded':'partial',score,total:t.qs.length,answered:num,at:iso(),best:Math.max(old.best||0,score)};
  save();paintFeedback(t,state.tasks[t.id]);nav();
  notify(`${score} correctas de ${num} respondidas · ${t.qs.length-num} pendientes. Puedes continuar y volver a comprobar.`);
 }
 function paintFeedback(t,old){
  const r=old.results||[];
  t.qs.forEach((q,i)=>{
   const dest=$(`#feedback-${i}`),fields=[...document.querySelectorAll(`.answer[data-q="${i}"]`)];if(!dest||!fields.length)return;
   const ok=r[i];if(ok===null||ok===undefined){dest.innerHTML='';fields.forEach(f=>f.removeAttribute('aria-invalid'));document.querySelector(`#q-${i}`)?.classList.remove('correct-answer','incorrect-answer');return;}
   fields.forEach(f=>f.setAttribute('aria-invalid',String(!ok)));
   const solution=Array.isArray(q.answer)?q.answer.join(' / '):q.answer;
   const fullSolution=q.optionTexts?`${solution}. ${q.optionTexts[solution]||solution}`:solution;
   const explanation=q.why||'Repasa la explicación y la página original. Se aceptan las variantes recogidas en el ejercicio.';
   dest.innerHTML=ok?`<div class="result ok"><strong>✓ Correcto.</strong> ${escape(fullSolution)}${q.why?`<div class="feedback-reason">${escape(q.why)}</div>`:''}</div>`:`<div class="result fail"><strong>Necesita refuerzo.</strong> Respuesta esperada: <b>${escape(fullSolution)}</b>. ${escape(explanation)}</div>`;
   const container=$(`#q-${i}`);if(container&&t.kind==='choices'){container.classList.toggle('correct-answer',Boolean(ok));container.classList.toggle('incorrect-answer',!ok);}
  });
  const sum=$('#task-results'),n=old.answered??t.qs.length,pending=t.qs.length-n;
  if(sum)sum.innerHTML=`<div class="scorebar" role="status">${old.score} correctas de ${n} contestadas · ${pending} pendientes · mejor resultado: ${old.best}/${old.total} · intentos: ${old.attempts}.${pending?' Sigue con las restantes cuando quieras.':' Revisión completada.'}</div>`;
 }
 function resetTask(){const t=DATA.tasks.find(x=>x.id===ui.task);if(!t)return;let old=getData(t);old.values={};old.status='retry';old.results=[];state.tasks[t.id]=old;save();renderTask(t.id);notify('Ejercicio preparado para un nuevo intento sin soluciones visibles.')}
 function saveOpen(){const t=DATA.tasks.find(x=>x.id===ui.task);if(!t||t.kind!=='open')return;let values=valuesOnScreen();const savedStress=t.id==='sb-21-Pronunciation-1'&&Object.keys(getData(t).stress||{}).length===8;if(!Object.values(values).some(v=>v.trim())&&!savedStress){notify(t.id==='sb-21-Pronunciation-1'?'Selecciona las ocho sílabas tónicas para guardar, o escribe tu respuesta.':'Escribe alguna respuesta para poder guardarla.');return}
  let old=getData(t);state.tasks[t.id]={...old,values,status:'practised',at:iso()};save();$('#task-results').innerHTML='<div class="scorebar">Producción guardada. No evaluada automáticamente. Puedes copiarla y enviársela al tutor.</div>';nav();notify('Tu respuesta abierta se ha guardado.')
 }
 function copyOpen(){const t=DATA.tasks.find(x=>x.id===ui.task);if(!t)return;let v=valuesOnScreen();let s=[`${titleOf(t)} · ${t.title}`, ...t.qs.map((q,i)=>`${q.prompt}\n${v[i]||'(sin responder)'}`)].join('\n\n');
  if(navigator.clipboard?.writeText){navigator.clipboard.writeText(s).then(()=>notify('Texto copiado para corregirlo en el chat.')).catch(()=>fallbackCopy(s))}else fallbackCopy(s)
 }
 function fallbackCopy(s){const x=document.createElement('textarea');x.value=s;x.style.position='fixed';x.style.left='-9999px';document.body.appendChild(x);x.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}x.remove();notify(ok?'Texto copiado.':'No se pudo copiar: selecciona el texto y cópialo manualmente.')}
 /* Examen final: evaluación independiente del modo práctica, sin feedback hasta entregar. */
 function examDraft(){return state.exam?.reviewDraft||null}
 function examLast(){const a=state.exam?.reviewAttempts||[];return a.length?a[a.length-1]:null}
 function examStats(values){
  const groups={grammar:{hit:0,total:0},spelling:{hit:0,total:0},wordformation:{hit:0,total:0},collocations:{hit:0,total:0},pronunciation:{hit:0,total:0}};
  let hit=0,total=0,answered=0,pendingOpen=0,unavailable=0;
  EXAM_SECTIONS.forEach(spec=>{const t=DATA.tasks.find(x=>x.id===spec.id),vals=values[t.id]||{};
   if(!gradeable(t)){if(t.kind==='open')pendingOpen+=t.qs.filter((q,i)=>String(vals[i]||'').trim()).length;else unavailable++;return;}
   t.qs.forEach((q,i)=>{const ans=String(vals[i]||'').trim(),ok=!!ans&&correct(q,ans);total++;if(ans)answered++;if(ok)hit++;groups[spec.group].total++;if(ok)groups[spec.group].hit++;});
  });
  const percent=total?Math.round(100*hit/total):0;
  const areas=Object.values(groups).filter(x=>x.total);const minGroup=areas.length?Math.min(...areas.map(x=>100*x.hit/x.total)):0;
  return {groups,total,hit,answered,pendingOpen,unavailable,percent,grade10:total?Math.round(hit/total*100)/10:0,passed:percent>=80&&minGroup>=60};
 }
 function renderFinalTest(){
  const d=examDraft(),a=examLast();const count=EXAM_SECTIONS.reduce((sum,s)=>{const t=DATA.tasks.find(x=>x.id===s.id);return sum+(gradeable(t)?t.qs.length:0)},0);
  el.innerHTML=`<div class="page-head"><span class="eyebrow">UNIT 1 · REVIEW ORIGINAL DEL STUDENT’S BOOK</span><h1>Examen de la unidad · Review</h1><p class="muted">El examen es <strong>la sección Review del SB, páginas 12–14</strong>, con los ejercicios presentados en el orden del libro. Puedes acceder directamente a cualquiera de ellos desde el listado; no se mezclan ejercicios de otras secciones ni del Workbook.</p></div>
  <section class="card exam-intro"><span class="pill">${count} respuestas autocorregibles · ${EXAM_SECTIONS.length} actividades originales</span><h2>Instrucciones</h2><p>Responde sin pistas; la solución solo se revela después de entregar. Puedes elegir directamente cualquier ejercicio, desplazarte entre actividades y guardar el borrador. Los ejercicios abiertos de email, speaking, pronunciación y el juego se guardan para su revisión conmigo, <strong>no se califican automáticamente</strong>.</p><p>Los audios 1.2 y 1.3 se cargarán desde tu carpeta compartida del SB; la pronunciación y la producción oral siguen necesitando revisión docente. La puntuación porcentual reflejará <strong>únicamente las respuestas autocorregibles</strong>, no una nota final C1/EOI.</p>
  <p class="small muted">Puedes comenzar por cualquier actividad. Pulsa, por ejemplo, Grammar para abrir directamente ese ejercicio; no es necesario seguir un orden fijo.</p><div class="exam-syllabus" role="group" aria-label="Elegir actividad del examen">${EXAM_SECTIONS.map((spec,i)=>{const t=DATA.tasks.find(x=>x.id===spec.id);const attempted=Object.values(d?.values?.[t.id]||{}).filter(x=>String(x||'').trim()).length;return `<button type="button" class="exam-syllabus-row exam-syllabus-link" data-exam-start-section="${i}" aria-label="Ir directamente al ejercicio ${i+1}, ${escape(spec.name)}"><b>${i+1}. ${escape(spec.name)}</b><span>${escape(spec.sub)}</span><small>${attempted?`${attempted} respuestas guardadas · `:''}${t.kind==='reference'?'Revisión docente':t.kind==='open'?'Corrección docente':`${t.qs.length} respuestas`} <span aria-hidden="true">→</span></small></button>`}).join('')}</div>
  <div class="actions"><button class="btn" id="start-exam">${d?'Continuar Review':'Empezar Review →'}</button>${d?'<button class="btn secondary" id="new-exam">Reiniciar Review</button>':''}${a?'<button class="btn secondary" id="exam-last-result">Ver último resultado</button>':''}</div></section>${a?`<div class="card" style="margin-top:16px"><h2>Último Review</h2><p>${a.stats.hit}/${a.stats.total} correctas en la parte autocorregible (${a.stats.percent}%).</p><button class="btn secondary" id="exam-last-result">Ver corrección →</button></div>`:''}`;
 }
 function beginExam(fresh=false,targetSection=null){
  if(fresh||!examDraft())state.exam.reviewDraft={started:iso(),values:{},section:0};
  const section=Number.isInteger(targetSection)?Math.max(0,Math.min(targetSection,EXAM_SECTIONS.length-1)):(state.exam.reviewDraft.section||0);
  ui.mode='exam';ui.testSection=section;state.exam.reviewDraft.section=section;ui.page=0;save();render();scrollTop();
 }
 function saveExamDraft(){
  const d=examDraft(),spec=EXAM_SECTIONS[ui.testSection];if(!d||!spec)return;
  const values={};document.querySelectorAll('.answer').forEach(x=>{if(x.type==='radio'&&!x.checked)return;values[x.dataset.q]=x.value});
  d.values[spec.id]=values;d.section=ui.testSection;save();
  const total=Object.values(d.values).reduce((n,v)=>n+Object.values(v).filter(x=>String(x||'').trim()).length,0);
  const c=$('#exam-count');if(c)c.textContent=`${total} respuestas guardadas`;
 }
 function moveExam(n){saveExamDraft();ui.testSection=Math.max(0,Math.min(n,EXAM_SECTIONS.length-1));state.exam.reviewDraft.section=ui.testSection;ui.page=0;save();renderExamSection();scrollTop()}
 function examPagePanel(t){return `<details class="exam-page-details"><summary>Ver la página original del Student’s Book</summary>${sourcePanel(t)}</details>`}
 function renderExamSection(){
  const d=examDraft();if(!d){go('finaltest');return}
  const spec=EXAM_SECTIONS[ui.testSection],t=DATA.tasks.find(x=>x.id===spec.id),old={values:d.values[t.id]||{}};
  const questions=t.kind==='reference'?`${sbPlayer(sbTrackForTask(t))}<p class="small muted">Escucha y practica la pronunciación. Esta actividad no se corrige automáticamente.</p>`:(t.id==='sb-20-Review-word-formation'?u1WordFormationPassage(t,old):t.id==='wb-11-3'?u1PriceOfSuccessPassage(t,old):t.id==='sb-19-Review-modals'?u1ModalReviewPassage(t,old):t.qs.map((q,i)=>taskInput(t,q,i,old)).join(''));
  const count=Object.values(d.values).reduce((n,v)=>n+Object.values(v).filter(x=>String(x||'').trim()).length,0);
  el.innerHTML=`<div class="page-head exercise-top"><span class="eyebrow">${escape(titleOf(t))} · ${escape(kindLabel(t))}</span><h1>${escape(spec.name)}</h1><div class="actions"><button type="button" class="btn secondary" data-mode="finaltest">← Clase</button>${ui.testSection>0?`<button type="button" class="btn secondary" data-exam-section="${ui.testSection-1}">← Anterior</button>`:''}${ui.testSection<EXAM_SECTIONS.length-1?`<button type="button" class="btn secondary" data-exam-section="${ui.testSection+1}">Siguiente →</button>`:''}</div></div><p class="muted small">${escape(spec.sub)} · Actividad ${ui.testSection+1} de ${EXAM_SECTIONS.length}</p>
  <div class="exam-status"><strong id="exam-count">${count} respuestas guardadas</strong><div class="meter"><span style="width:${Math.round(100*(ui.testSection+1)/EXAM_SECTIONS.length)}%"></span></div></div>
  <details class="exam-jump"><summary>Ir a otra actividad del Review</summary><div class="exam-section-nav" aria-label="Apartados del Review">${EXAM_SECTIONS.map((s,i)=>`<button type="button" class="exam-step ${i===ui.testSection?'active':''}" ${i===ui.testSection?'aria-current="step"':''} data-exam-section="${i}">${i+1}. ${escape(s.name)}</button>`).join('')}</div></details>
  <div class="u1-book-exercise" data-extra-size="${u1ExerciseZoom}"><div class="task-layout exam-layout"><div class="work-pane"><section class="exercise-head"><span class="pill">Original del libro</span><p>${escape(t.instructions)}</p><p class="small muted">No aparecen soluciones hasta entregar todo el Review.</p></section>${questions}${t.kind==='open'?'<div class="open-guidance">Esta producción quedará guardada al entregar, pero necesita evaluación docente. Escribe aquí y luego comparte tu respuesta conmigo para corregirla.</div>':''}<div class="exam-bottom-actions"><button class="btn secondary" id="exam-prev" ${ui.testSection===0?'disabled':''}>← Ejercicio anterior</button>${ui.testSection<EXAM_SECTIONS.length-1?'<button class="btn" id="exam-next">Ejercicio siguiente →</button>':'<button class="btn" id="exam-submit">Entregar Review y corregir →</button>'}</div></div>
  <div class="exam-source-side">${examPagePanel(t)}</div></div></div>`;
  initSbAudio();
 }
 function submitExam(){
  saveExamDraft();const d=examDraft();if(!d)return;const stats=examStats(d.values),missing=stats.total-stats.answered;
  if(missing&&!confirm(`Quedan ${missing} ítems autocorregibles sin responder. Se marcarán como incorrectos. ¿Continuar?`))return;
  if(!confirm('¿Entregar el Review? Las correcciones se mostrarán después de confirmar.'))return;
  const attempt={started:d.started,submitted:iso(),values:d.values,stats};state.exam.reviewAttempts.push(attempt);state.exam.reviewDraft=null;save();ui.mode='examresult';ui.examReport=true;render();scrollTop();
 }
 function renderExamResult(){
  const a=examLast();if(!a){go('finaltest');return}
  const skillNames={grammar:'Modal verbs',spelling:'Spelling',wordformation:'Word formation',collocations:'Vocabulary · collocations',pronunciation:'Nouns (forma escrita)'};
  const weaknesses=Object.keys(a.stats.groups).filter(k=>{const x=a.stats.groups[k];return x.total&&100*x.hit/x.total<80});
  el.innerHTML=`<div class="page-head"><span class="eyebrow">REVIEW ORIGINAL ENTREGADO</span><h1>Corrección del Review · Unit 1</h1><p class="muted">${new Date(a.submitted).toLocaleString('es-ES')}</p></div>
  <section class="exam-result-hero"><div><div class="exam-big-score">${a.stats.grade10??(Math.round(a.stats.percent/10*10)/10)}<span>/10</span></div><p class="small">${a.stats.percent}% · nota de la parte autocorregible</p></div><div><h2>${a.stats.passed?'Buen dominio de las actividades corregibles':'Hay contenidos que necesitan refuerzo'}</h2><p><strong>${a.stats.hit} aciertos · ${a.stats.total-a.stats.hit} fallos (incluidos blancos)</strong>, de ${a.stats.total} ítems. Esta nota no incluye las producciones abiertas, la pronunciación oral ni los audios faltantes. No equivale a una nota de la EOI.</p>${weaknesses.length?`<p>Refuerzo recomendado: ${weaknesses.map(x=>skillNames[x]).join(', ')}.</p>`:''}</div></section>
  <div class="section-head"><h2>Resultados por contenido</h2></div><div class="grid-2">${Object.entries(a.stats.groups).map(([key,x])=>`<div class="card exam-skill"><div class="exam-skill-top"><b>${escape(skillNames[key])}</b><strong>${x.hit}/${x.total}</strong></div><div class="exam-bar"><span style="width:${x.total?Math.round(100*x.hit/x.total):0}%"></span></div></div>`).join('')}</div>
  <div class="card" style="margin-top:16px"><h2>Evaluación pendiente con el tutor</h2><p>Writing (email), respuestas de speaking, acento y entonación, y el juego de pronunciación. Los audios SB 1.2 y 1.3 se pueden añadir a la carpeta local; la pronunciación se evalúa con el tutor.</p></div>
  <div class="section-head"><h2>Aciertos y errores, pregunta por pregunta</h2></div><p class="muted small">Cada actividad se puede desplegar. Tu respuesta y la solución aparecen únicamente tras entregar el examen.</p>
  ${ui.examReport?`<div class="exam-solutions">${EXAM_SECTIONS.map((s,j)=>{const t=DATA.tasks.find(x=>x.id===s.id),v=a.values[t.id]||{};return `<details class="card exam-feedback-group"><summary>${j+1}. ${escape(s.name)} · ${gradeable(t)?t.qs.filter((q,i)=>correct(q,String(v[i]||''))).length+' / '+t.qs.length+' aciertos':'corrección no automática'}</summary>${t.kind==='reference'?'<p>Actividad de escucha y pronunciación: comprobación docente, no autocorregible.</p>':t.qs.map((q,i)=>{const yours=String(v[i]||'');if(t.kind==='open')return `<div class="exam-solution-item"><b>Para revisar con el tutor</b><p>${escape(q.prompt)}</p><p class="open-answer-copy">${escape(yours||'Sin responder')}</p></div>`;const ok=correct(q,yours),ans=Array.isArray(q.answer)?q.answer[0]:q.answer;return `<div class="exam-solution-item ${ok?'is-correct':'is-incorrect'}"><p><strong>${escape(q.prompt)}</strong></p><p><b>${ok?'✓ Correcto':'✗ Incorrecto'}</b> · Tu respuesta: ${escape(q.optionTexts&&q.optionTexts[yours]?`${yours}. ${q.optionTexts[yours]}`:yours||'Sin responder')}</p><p>Solución: <strong>${escape(q.optionTexts?`${ans}. ${q.optionTexts[ans]||ans}`:ans)}</strong></p></div>`}).join('')}</details>`}).join('')}</div>`:''}
  <div class="actions"><button class="btn" id="new-exam">Repetir Review →</button><button class="btn secondary" data-lesson="review">Consultar ejercicios originales</button><button class="btn secondary" data-mode="progress">Progreso</button></div>`;
 }
 function renderProgress(){
 const p=unitProgress(),gradable=DATA.tasks.filter(t=>t.lesson!=='review'&&gradeable(t)),graded=gradable.filter(t=>getData(t).status==='graded');const hits=graded.reduce((n,t)=>n+(getData(t).score||0),0),total=graded.reduce((n,t)=>n+(getData(t).total||0),0);
 const weak=Object.entries(state.errors).sort((a,b)=>b[1]-a[1]).slice(0,15).map(([key,n])=>{const i=key.lastIndexOf(':'),t=DATA.tasks.find(x=>x.id===key.slice(0,i));if(!t)return '';return `<div class="progress-action-row"><div><strong>${escape(t.title)}</strong><span class="small muted">${escape(titleOf(t))} · ${n} errores registrados</span></div><button class="btn secondary" data-task="${escape(t.id)}">Practicar de nuevo →</button></div>`}).join('');
 const dueKinds=[['speaking','Expresiones Speaking','studyspeaking'],['connectors','Conectores C1','studyconnectors'],['formation','Word formation','studyformation'],['phrasal','Phrasal verbs','lexphrasal'],['irregular','Verbos irregulares','lexirregular']];
 const dueHtml=dueKinds.map(([kind,label,mode])=>{const cards=getStudyDeck(kind).cards;const due=cards.filter(c=>lexDue({id:studyKey(kind,c)})).length;return `<div class="progress-action-row"><div><strong>${escape(label)}</strong><span class="small muted">${due} de ${cards.length} pendientes de recuperar</span></div><button class="btn secondary" data-study-due="${kind}">Repasar →</button></div>`}).join('');
 const grammarWeak=C1_GRAMMAR_TOPICS.filter(g=>state.grammarProgress?.[g.id]?.lastCorrect===false);
 const unitHtml=window.C1_UNIT_CATALOG.map(u=>`<div class="progress-unit"><span><b>Unit ${u.number} · ${escape(u.title)}</b><small>${u.number===1?`${p.done}/${p.total} actividades · ${p.percent}%`:'Consulta el progreso en esta unidad'}</small></span><a class="btn secondary" href="${escape(u.href.split('#')[0]+'#progress')}" aria-label="Ver progreso de Unit ${u.number}">Ver progreso →</a></div>`).join('');
 el.innerHTML=`<div class="page-head"><span class="eyebrow">SEGUIMIENTO PERSONAL · PREPARACIÓN C1</span><h1>Mi progreso</h1><p class="muted">Progreso de la Unit 1 y las tarjetas complementarias. Consulta las demás unidades desde su propio apartado de progreso. Los resultados se guardan en este navegador.</p><div class="actions"><button class="btn secondary" data-mode="home">← Volver a bibliotecas</button></div></div><div class="grid-3"><div class="card"><span class="small muted">Unit 1 completada</span><div class="metric">${p.percent}%</div><span class="small muted">${p.done}/${p.total} actividades · ${p.sourceDone}/${p.sourceTotal} ejercicios de Grammar (SB/WB)</span></div><div class="card"><span class="small muted">Aciertos autocorregidos</span><div class="metric">${total?Math.round(hits*100/total)+'%':'—'}</div><span class="small muted">${hits}/${total} · último intento</span></div><div class="card"><span class="small muted">Temas gramaticales practicados</span><div class="metric">${Object.keys(state.grammarProgress||{}).length}/21</div><span class="small muted">Comprobaciones independientes</span></div></div><details class="card progress-fold" open><summary><b>Repaso de hoy · tarjetas</b></summary><p class="small muted">Pendiente incluye tarjetas nuevas o cuya fecha de repaso ya ha llegado. Empieza por el banco que más necesites.</p>${dueHtml}</details><details class="card progress-fold" open><summary><b>Necesita refuerzo · errores y gramática</b></summary>${grammarWeak.length?grammarWeak.map(g=>`<div class="progress-action-row"><div><strong>${escape(g.title)}</strong><span class="small muted">Grammar · Unit ${g.unit} · último resultado insuficiente</span></div><button class="btn secondary" data-grammar-topic="${escape(g.id)}">Reforzar →</button></div>`).join(''):''}${weak||'<p class="muted">Aún no se han registrado errores de ejercicios. Aparecerán aquí con un acceso directo cuando los corrijas.</p>'}</details><details class="card progress-fold"><summary><b>Unidades · recorrido del curso (12)</b></summary><div class="progress-units">${unitHtml}</div></details><details class="card progress-fold"><summary><b>Gramática · 21 temas</b></summary><p>Las doce unidades están disponibles. Los resultados de estas fichas complementarias se conservan independientemente del profesor de Grammar.</p><div class="actions"><button class="btn" data-mode="grammarhub">Abrir Grammar C1 →</button></div></details><details class="card progress-fold"><summary><b>Conservar y trasladar mi progreso</b></summary><p>Exporta un archivo JSON antes de cambiar de dispositivo, navegador o versión de la academia. La importación reemplaza los datos existentes.</p><div class="actions"><button class="btn" id="export-json">↓ Exportar JSON</button><button class="btn secondary" id="import-json">↑ Importar JSON</button></div></details><details class="card progress-fold danger-zone"><summary><b>Reiniciar progreso · acción irreversible</b></summary><p>Puedes empezar de nuevo la Unit 1 sin perder tus bibliotecas generales ni el estudio de otras unidades. También puedes reiniciar TODO el curso, incluidas tarjetas, Grammar y vídeos. Antes de borrar, exporta el JSON.</p><div class="actions"><button id="reset-unit" type="button" class="btn secondary danger-button">Borrar progreso de Unit 1</button><button id="reset-course" type="button" class="btn secondary danger-button">Borrar progreso de todo el curso</button></div></details>`;
 }


 function clearUnitProgress(){
   for(const t of DATA.tasks){delete state.tasks[t.id];delete state.prep[t.id];for(const k of Object.keys(state.errors))if(k.startsWith(t.id+':'))delete state.errors[k];}state.exam={draft:null,attempts:[],reviewDraft:null,reviewAttempts:[]};for(const c of DATA.cards)delete state.cardRatings[c.id];
   state.grammarProgress||={};for(const g of C1_GRAMMAR_TOPICS.filter(x=>x.unit===1))delete state.grammarProgress[g.id];
   state.grammarSource||={};for(const k of Object.keys(state.grammarSource))if(k.startsWith('modals-')||k.startsWith('degree-'))delete state.grammarSource[k];
   state.lexRatings||={};for(const k of Object.keys(state.lexRatings))if(k.startsWith('lesson-')||k.startsWith('unit-'))delete state.lexRatings[k];
   state.lexPractice||={};for(const k of Object.keys(state.lexPractice))if(k.startsWith('unit:')||k.startsWith('unit-'))delete state.lexPractice[k];
   state.mediation||={};for(const m of C1_MEDIATION_PRACTICE.filter(x=>x.unit===1))delete state.mediation[m.id];
   save();ui.grammarQuiz={answers:{},graded:false};ui.extraDeckState={};go('progress');notify('Unit 1 reiniciada. El resto del curso se ha conservado.');
 }
 function resetWithConfirmation(scope){const full=scope==='course';if(!confirm(full?'Se borrará TODO tu progreso de la academia, incluyendo tarjetas, gramática y vídeos. Esta acción no se puede deshacer. ¿Continuar?':'Se borrarán todos los intentos, ejercicios, Review y tarjetas de la Unit 1. La biblioteca general permanecerá. ¿Continuar?'))return;
 const word=full?'CURSO':'UNIDAD',typed=prompt('Para confirmar escribe exactamente '+word+' (o pulsa Cancelar):');if(typed!==word){notify('Cancelado: no se ha borrado ningún dato.');return;}
 if(full){state=blank();state.grammarSource={};save();ui.study={};ui.extraDeckState={};ui.grammarQuiz={answers:{},graded:false};go('progress');notify('Curso completo reiniciado.');}else clearUnitProgress();}

 function exportJson(){let data={app:'English C1 Academy',unit:1,exported:iso(),...state};let json=JSON.stringify(data,null,2);let blob=new Blob([json],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='English_C1_Academy_Unit1_progreso.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);notify('Progreso exportado.')}
 function importJson(file){const reader=new FileReader();reader.onload=()=>{try{const obj=JSON.parse(reader.result);if(obj.version!==2||!obj.tasks||!obj.cardRatings||!obj.errors)throw Error('Estructura no compatible');if(!confirm('Se sustituirá el progreso actual por el del archivo importado. ¿Continuar?'))return;state={version:2,created:obj.created||iso(),tasks:obj.tasks,cardRatings:obj.cardRatings,lexRatings:obj.lexRatings||{},lexPractice:obj.lexPractice||{},errors:obj.errors,exam:obj.exam||{draft:null,attempts:[]},prep:obj.prep||{},video:obj.video||{answers:{},checks:{}},grammarProgress:obj.grammarProgress||{},grammarSource:obj.grammarSource||{},mediation:obj.mediation||{}};if(!state.exam.reviewAttempts)state.exam.reviewAttempts=[];if(!('reviewDraft' in state.exam))state.exam.reviewDraft=null;save();go('progress');notify('Progreso importado correctamente.')}catch(e){notify('No se pudo importar: '+e.message)}};reader.readAsText(file)}
 function due(item){let x=state.cardRatings[item.id];return !x||new Date(x.next||0)<=new Date()}
 function deck(){let c=DATA.cards.filter(x=>ui.deck==='all'||x.lesson===ui.deck);return c.sort((a,b)=>Number(due(b))-Number(due(a))||((state.cardRatings[a.id]?.level||0)-(state.cardRatings[b.id]?.level||0)))}
 function renderCards(){let all=deck();let c=Array.isArray(ui.cardOrder)&&ui.cardOrder.length===all.length?ui.cardOrder.map(i=>all[i]):all;let k=ui.cardIndex%c.length;const card=c[k];el.innerHTML=`<div class="page-head"><span class="eyebrow">MEMORIZAR · RECUPERACIÓN ACTIVA</span><h1>Tarjetas de vocabulario</h1><p class="muted">Intenta recordar la traducción antes de girar la tarjeta. Repasos a 1, 3, 7, 14 y 30 días según tus resultados.</p></div><div class="card"><label for="card-deck"><strong>Contenido: </strong></label><select id="card-deck" class="answer-control" style="max-width:350px"><option value="all">Toda la Unit 1</option>${DATA.lessons.map(l=>`<option value="${l.id}" ${ui.deck===l.id?'selected':''}>${escape(l.title)}</option>`).join('')}</select><div class="study-top-toolbar"><button class="btn secondary" id="prev-card">← Anterior</button><strong>Tarjeta ${k+1} de ${c.length} · ${c.filter(due).length} pendientes</strong><button class="btn secondary" id="next-card">Siguiente →</button><button class="btn secondary" id="shuffle-cards">⇄ Mezclar</button></div><button class="flashcard ${ui.flipped?'is-flipped':''}" type="button" id="flip-card" aria-label="Girar tarjeta para ver la respuesta"><strong>${escape(ui.flipped?card.back:card.front)}</strong>${ui.flipped?`<span class="reverse">${escape(card.example)}</span>`:''}<span class="hint">${ui.flipped?'Toca para ver el inglés':'Toca para descubrir el significado'}</span></button><div class="actions" style="justify-content:center">${ui.flipped?`<button class="btn secondary" data-rating="0">× Necesito repasarla</button><button class="btn" data-rating="1">✓ La recordaba</button>`:'<button class="btn secondary" id="show-card">Mostrar respuesta</button><span class="deck-action-placeholder" aria-hidden="true"></span>'}${'speechSynthesis' in window?`<button class="btn secondary" id="speak-card">🔊 Escuchar inglés (voz del navegador)</button>`:''}</div></div><div class="section-head"><h2>Juego de memoria</h2></div><div class="card"><p>Practica con el juego de emparejamiento, disponible también sin conexión.</p><button class="btn secondary" data-mode="game">Abrir juego de parejas →</button></div>`}
 function rateCard(good){let original=deck(),c=ui.cardOrder&&ui.cardOrder.length===original.length?ui.cardOrder.map(i=>original[i]):original,card=c[ui.cardIndex%c.length];let prev=state.cardRatings[card.id]||{level:0};let level=good?Math.min((prev.level||0)+1,5):0;let days=[1,1,3,7,14,30][level];const d=new Date();d.setDate(d.getDate()+days);state.cardRatings[card.id]={level,reviewed:iso(),next:d.toISOString(),last:good?'known':'missed'};save();ui.cardIndex=(ui.cardIndex+1)%c.length;ui.flipped=false;renderCards();notify(good?'Tarjeta programada para un futuro repaso.':'Tarjeta priorizada para mañana.')}
 function startGame(){const pool=DATA.cards.filter(c=>c.lesson==='vocab'||c.lesson==='modals'||c.lesson==='adverbs');const picks=[...pool].sort(()=>Math.random()-.5).slice(0,5);const mixed=[...picks.map(x=>({id:x.id,side:0,text:x.front})),...picks.map(x=>({id:x.id,side:1,text:x.back}))].sort(()=>Math.random()-.5);ui.match={cards:mixed,found:[],mistakes:0};ui.matchPick=[];renderGame()}
 function renderGame(){if(!ui.match){startGame();return}let game=ui.match;el.innerHTML=`<div class="page-head"><span class="eyebrow">JUEGOS · COLLOCATIONS</span><h1>Empareja las expresiones</h1><p class="muted">Elige una expresión inglesa y su significado. Puedes hacerlo con el teclado y sin arrastrar elementos.</p></div><div class="card"><div class="scorebar">Parejas correctas: ${game.found.length}/5 · errores: ${game.mistakes}</div><div class="matching">${game.cards.map((x,i)=>`<button type="button" data-match="${i}" class="${game.found.includes(x.id)?'matched':ui.matchPick.includes(i)?'chosen':''}" ${game.found.includes(x.id)?'disabled':''}>${escape(x.text)}</button>`).join('')}</div><div class="actions"><button class="btn secondary" id="restart-game">Nuevo juego</button><button class="btn secondary" data-mode="cards">Ir a tarjetas</button></div>${game.found.length===5?'<div class="scorebar">¡Juego terminado! Intenta repetir sin mirar las tarjetas.</div>':''}</div>`}
 function pickMatch(i){let g=ui.match,x=g.cards[i];if(g.found.includes(x.id))return;if(ui.matchPick.includes(i)){ui.matchPick=ui.matchPick.filter(j=>j!==i);renderGame();return}ui.matchPick.push(i);if(ui.matchPick.length===2){let a=g.cards[ui.matchPick[0]],b=g.cards[ui.matchPick[1]];if(a.id===b.id&&a.side!==b.side){g.found.push(a.id);notify('¡Pareja correcta!')}else{g.mistakes++;notify('Estas dos no forman una pareja. Vuelve a intentarlo.')}ui.matchPick=[]}renderGame()}
 function renderHelp(){el.innerHTML=`<div class="page-head"><span class="eyebrow">MANUAL RÁPIDO</span><h1>Cómo usar tu academia</h1></div><div class="grid-2"><div class="card"><h2>① Aprende antes de responder</h2><p>Entra en una clase desde el menú. La primera pantalla explica el tema en español y lo ilustra con ejemplos ingleses. Desde allí abre el primer ejercicio.</p></div><div class="card"><h2>② Resuelve el libro original</h2><p>El ejercicio muestra un visor con la página auténtica del SB o WB, incluyendo textos, opciones y fotografías. Contesta con los controles del ejercicio; amplía la página o abre el PDF si lo necesitas.</p></div><div class="card"><h2>③ Corrige y vuelve a intentar</h2><p>Los ejercicios cerrados se autocorrigen solo cuando completas todos los ítems. Verás las respuestas que corresponden al solucionario y los errores se conservarán para reforzarlos.</p></div><div class="card"><h2>④ Writing y speaking</h2><p>Las respuestas abiertas quedan guardadas. Copia el texto para solicitar mi corrección detallada en ChatGPT. La plataforma no simula correcciones complejas automáticas.</p></div><div class="card"><h2>⑤ Listening</h2><p>El Track 1 del Workbook se reproduce desde la carpeta compartida del WB, con transcripción opcional. Los audios del SB 1.1, 1.2 y 1.3 se buscan en la carpeta hermana Ready_for_C1_Advanced_4ed_SB_Audio; el Track 1 del WB, en Ready_for_C1_Advanced_4ed_WB_Audio.</p></div><div class="card"><h2>⑥ Examen final = Review del libro</h2><p>Al finalizar, realiza los ejercicios reales de Review (SB pp. 12–14) como examen sin pistas. Las respuestas cerradas se corrigen al entregar; las tareas abiertas se guardan para el tutor. Los audios SB 1.2 y 1.3 se cargan desde la carpeta hermana compartida del Student’s Book.</p></div><div class="card"><h2>Tarjetas C1 de la portada</h2><p>Dos bibliotecas generales para Speaking y conectores. En «Tarjetas», gira y valora si recordabas el significado; en «Practicar con opciones», responde y corrige. Tus repaso se guarda en el navegador y se exporta con el progreso JSON.</p></div><div class="card"><h2>⑦ Progreso y accesibilidad</h2><p>Los resultados se guardan en este navegador, con exportación e importación JSON. Funciona con teclado: Tab cambia el foco, Enter o espacio activa botones, las flechas recorren tarjetas y opciones, y A− / A+ ajustan la letra. Diseño adaptable a móvil.</p></div></div><div class="card audio-guide"><h2>Archivos de audio que puedes añadir</h2><p>Utiliza las carpetas hermanas especificadas en <code>LEEME_V3.txt</code>. No copies MP3 dentro de cada unidad:</p><code>RfC1A_SB_Track 1.1.mp3</code><code>RfC1A_SB_Track 1.2.mp3</code><code>RfC1A_SB_Track 1.3.mp3</code><p>Para GitHub Pages puedes activar la búsqueda automática en Drive en <code>compartido/js/drive-config.js</code>. Requiere una API key restringida y permisos suficientes en la carpeta. Consulta CONFIGURAR_DRIVE.md.</p></div><div class="warning" style="margin-top:20px"><strong>Importante:</strong> si tu navegador impide el almacenamiento local al abrir ficheros, utiliza «Exportar progreso» después de estudiar. Para uso local no hace falta servidor; la publicación web y Drive sí necesitan conexión. Los recursos editoriales proceden de tus archivos y son para uso personal.</div>`}

 function renderAudioGuide(){
 el.innerHTML=`<div class="page-head"><span class="eyebrow">RECURSOS COMPARTIDOS</span><h1>Audio y vídeo: una sola carpeta para todo el curso</h1><p class="muted">No hay que copiar los MP3 dentro de cada unidad.</p></div><section class="card"><h2>Ubicación de las carpetas</h2><p>Dentro de English_C1_Academy/ coloca estas carpetas y conserva exactamente sus nombres:</p><pre class="folder-tree">English_C1_Academy/
  index.html
  unidades/01/ … 12/
  compartido/</pre><p class="small muted">Las pistas generales y los audios de las doce unidades se mantienen en sus carpetas actuales. Si tus archivos tienen otra extensión, usa «Elegir archivo» en la actividad.</p><div class="actions"><button class="btn secondary" data-lesson="listening">Ir a Listening</button><button class="btn secondary" data-mode="video">Ir al taller de vídeo</button></div></section>`;
 }
 
const LEX_CONTEXT={
 'leave nothing to chance':['Before the exam I decided to ______ and revised every topic.','leave nothing to chance'],
 'rise to the challenge':['Although the project was difficult, she managed to ______.','rise to the challenge'],
 'jump at the chance':['When the company offered me the job, I decided to ______.','jump at the chance'],
 'fulfil an ambition':['She worked hard to ______ she had held since childhood.','fulfil an ambition'],
 'run out of something':['We have ______ time and must finish now.','run out of'],
 'carry out* something':['Scientists will ______ the experiment next week.','carry out'],
 'come up with something':['The team managed to ______ a new plan.','come up with'],
 'put something off':["Don’t ______ this task until tomorrow.",'put off'],
 'get on with someone':['They ______ their new colleagues.','get on with'],
 'turn something down':['I was offered the position but decided to ______ the offer.','turn down'],
 'give something up':['After twenty years, she decided to ______ smoking.','give up'],
 'work something out':['We had to ______ the solution on our own.','work out'],
 'look forward to something':['I ______ seeing you next week.','look forward to'],
 'get over something':['It took him a while to ______ the disappointment.','get over'],
 'stand out':['Her application will ______ because of her experience.','stand out'],
 'take off':['The small business began to ______ after six months.','take off']
};
const IRREGULAR_MEANINGS={
 'arise':'surgir; levantarse','awake':'despertar(se)','be':'ser / estar','bear':'soportar; llevar','beat':'golpear; vencer','become':'convertirse en','begin':'empezar','bend':'doblar','bet':'apostar','bind':'atar; encuadernar','bite':'morder','blow':'soplar','break':'romper','breed':'criar','bring':'traer','build':'construir','burn':'quemar','burst':'estallar','buy':'comprar','catch':'atrapar; coger','choose':'elegir','come':'venir','cost':'costar','creep':'arrastrarse','cut':'cortar','deal':'repartir; tratar','dig':'cavar','do':'hacer','draw':'dibujar; sacar','dream':'soñar','drink':'beber','drive':'conducir','eat':'comer','fall':'caer','feed':'alimentar','feel':'sentir','fight':'luchar','find':'encontrar','flee':'huir','fly':'volar','forbid':'prohibir','forget':'olvidar','forgive':'perdonar','freeze':'congelar(se)','get':'conseguir; llegar','give':'dar','go':'ir','grind':'moler; triturar','grow':'crecer','hang':'colgar','have':'tener','hear':'oír','hide':'esconder(se)','hit':'golpear','hold':'sujetar; mantener','hurt':'hacer daño','keep':'guardar; mantener','kneel':'arrodillarse','know':'saber; conocer','lay':'poner; colocar','lead':'guiar; liderar','lean':'inclinarse; apoyarse','learn':'aprender','leave':'dejar; marcharse','lend':'prestar','let':'dejar; permitir','lie':'tumbarse','light':'encender; iluminar','lose':'perder','make':'hacer; fabricar','mean':'significar; querer decir','meet':'conocer; reunirse con','pay':'pagar','put':'poner','seek':'buscar','show':'mostrar','shrink':'encoger(se)','slide':'deslizar(se)','smell':'oler','sow':'sembrar','speed':'acelerar','spill':'derramar','spin':'girar','spit':'escupir','split':'dividir(se)','spoil':'estropear','spread':'extender(se)','spring':'saltar; brotar','sting':'picar','stink':'apestar','strike':'golpear; declarar huelga','swear':'jurar','sweep':'barrer','swell':'hinchar(se)','swing':'balancearse','take':'tomar; llevar','tread':'pisar','weave':'tejer','weep':'llorar','wind':'enrollar'
};
function irregularMeaning(item){return IRREGULAR_MEANINGS[item.term]||'consulta el contexto o la lista del Workbook';}
function stripAe(s){return (s||'').replace(/\s*\(AE\)/g,'').trim()}
function slashVariants(s){return stripAe(s).split('/').map(v=>v.trim()).filter(Boolean)}
function pickVisualCue(item,kind){
 const s=((item.term||'')+' '+(item.es||'')+' '+(item.en||'')).toLowerCase();
 if(kind==='irregular'){
  const map={go:'🚶',eat:'🍽️',drink:'🥤',write:'✍️',read:'📖',drive:'🚗',fly:'✈️',buy:'🛍️',build:'🏗️',break:'💥',bring:'📦',catch:'🎣',choose:'✅',come:'➡️',cut:'✂️',draw:'✏️',fall:'⬇️',fight:'🥊',find:'🔎',forget:'🧠',forgive:'🤝',freeze:'🧊',give:'🎁',grow:'🌱',hear:'👂',hide:'🙈',hold:'✋',keep:'🧺',know:'💡',leave:'🚪',lose:'❌',make:'🛠️',meet:'👋',pay:'💳',put:'📌',run:'🏃',show:'🖼️',sing:'🎤',sit:'🪑',sleep:'😴',speak:'🗣️',spend:'💸',stand:'🧍',swim:'🏊',take:'🫴',teach:'👩‍🏫',tell:'💬',think:'🤔',throw:'🫳',wear:'👕',weep:'😢',wind:'🧵'};
  return map[item.term]||'🔤';
 }
 if(/success|achieve|ambition|goal|motivation/.test(s))return '🏆';
 if(/challenge|chance|opportun/.test(s))return '🎯';
 if(/failure|problem|difficulty/.test(s))return '⚠️';
 if(/study|learn|student|school|course/.test(s))return '📘';
 if(/work|job|business|career/.test(s))return '💼';
 if(/travel|journey|move|go /.test(s))return '🧭';
 if(/speak|tell|say|communication/.test(s))return '🗣️';
 if(/friend|relationship|people|someone|person/.test(s))return '👥';
 if(/up|down|out|off|over|back/.test(s) && kind==='phrasal')return '🧩';
 return kind==='unit'?'📝':'🔁';
}
function visualSupport(item,kind){
 const emoji=pickVisualCue(item,kind);
 const label=kind==='irregular'?irregularMeaning(item):item.es;
 const sub=kind==='irregular'?'Apoyo visual + significado del verbo':'Apoyo visual para recordar';
 return `<div style="display:flex;gap:12px;align-items:center;padding:12px 14px;margin:10px 0 14px;border:1px solid var(--line);border-radius:16px;background:var(--panel-2)"><div aria-hidden="true" style="font-size:2rem;line-height:1">${emoji}</div><div><div class="small muted">${sub}</div><strong>${escape(label)}</strong></div></div>`;
}
function ensureChoices(correct,pool,fallbacks=[]){
 const seen=new Set([correct]),out=[correct];
 [...pool,...fallbacks].forEach(v=>{if(v && !seen.has(v) && out.length<4){seen.add(v);out.push(v)}});
 while(out.length<4){out.push(correct)}
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out;
}
function selectChoices(kind,item){
 const list=lexSorted(kind).filter(x=>x.id!==item.id);
 if(kind==='irregular'){
  const correct=`${item.past} · ${item.participle}`;
  return ensureChoices(correct,list.map(x=>`${x.past} · ${x.participle}`));
 }
 return ensureChoices(item.term,list.map(x=>x.term));
}
function irregularContext(item){
 const even=ui.lexIndex%2===0;
 const prompt=even?`Yesterday I ______ that. (${item.term})`:`I have never ______ that before. (${item.term})`;
 const correct=even?slashVariants(item.past)[0]:slashVariants(item.participle)[0];
 const pool=ensureChoices(correct,[item.term,...slashVariants(item.past),...slashVariants(item.participle)]);
 return {prompt,correct,options:pool,meta:even?'Past simple in context':'Past participle in context'};
}

function lexItems(kind){return kind==='irregular'?ACADEMY_IRREGULAR:(ACADEMY_LEXICON[kind]||[])}
 function lexTheme(item,kind){
  if(kind==='irregular'){
   if(item.past.includes('/')||item.participle.includes('/'))return 'var';
   if(item.past===item.term&&item.participle===item.term)return 'same';
   if(item.past===item.participle)return 'twice';
   return 'three';
  }
  if(kind==='unit'){
   if(item.kind==='wordlist')return 'wordlist';
   if(/bitterly|fully|highly|perfectly|utterly|entirely|wholly|quite|degree|degree of/i.test(item.term))return 'adverbs';
   if(/success|fail|achievement|ambition|challenge|chance|motivat|goal|overcome|fulfil/i.test(item.term+' '+item.es))return 'challenge';
   return 'lesson';
  }
  const s=(item.term+' '+item.en+' '+item.es).toLowerCase();
  if(/work|job|business|task|stud|learn|office|school|university|career|employee/i.test(s))return 'work';
  if(/friend|famil|relationship|somebody|someone|people|person|social|argument/i.test(s))return 'people';
  if(/say|speak|tell|explain|talk|communicat|ask|hear|message|word/i.test(s))return 'communication';
  if(/think|idea|decid|understand|plan|solve|find out|figure/i.test(s))return 'ideas';
  if(/travel|walk|move|go |get away|come back|journey|leave|arrive/i.test(s))return 'movement';
  return 'other';
 }
 const LEX_FILTERS={
  unit:[['all','Todas las secciones'],['wordlist','Student’s Book Wordlist · WB p. 102'],['challenge','Logros y retos'],['adverbs','Adverbios e intensidad'],['lesson','Otras expresiones de las lecciones']],
  phrasal:[['all','Todos los temas'],['work','Trabajo y estudios'],['people','Personas y relaciones'],['communication','Comunicación'],['ideas','Ideas y decisiones'],['movement','Movimiento y viajes'],['other','Otros phrasal verbs']],
  irregular:[['all','Todos los verbos'],['same','Tres formas iguales'],['twice','Pasado = participio'],['three','Tres formas diferentes'],['var','Con variantes (WB)']]
 };
 function lexPool(kind){return lexItems(kind).filter(it=>ui.lexFilter==='all'||lexTheme(it,kind)===ui.lexFilter)}
 function lexSorted(kind){
  const items=lexPool(kind),key=kind+'|'+ui.lexFilter+'|'+ui.lexRandom;
  if(ui.lexOrderKey!==key||!ui.lexOrder){
   const list=[...items];
   if(ui.lexRandom){for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}}
   else list.sort((a,b)=>Number(lexDue(b))-Number(lexDue(a))||(state.lexRatings[a.id]?.level||0)-(state.lexRatings[b.id]?.level||0)||a.term.localeCompare(b.term,'en'));
   ui.lexKind=kind;ui.lexOrderKey=key;ui.lexOrder=list.map(it=>it.id);ui.lexIndex=0;
  }
  const byId=new Map(items.map(x=>[x.id,x]));return ui.lexOrder.map(id=>byId.get(id)).filter(Boolean);
 }
 function lexDue(item){const a=state.lexRatings?.[item.id];return !a||new Date(a.next)<=new Date()}
 function lexMark(item,yes){const before=state.lexRatings[item.id]||{level:0};const lv=yes?Math.min(before.level+1,5):0;const days=[1,1,3,7,14,30][lv];const d=new Date();d.setDate(d.getDate()+days);state.lexRatings[item.id]={level:lv,last:yes?'known':'missed',next:d.toISOString(),at:iso()};save()}
 function lexGroupTitle(kind){return kind==='unit'?'Vocabulario · Unit 1':kind==='phrasal'?'Phrasal verbs · Biblioteca C1':'Irregular verbs · Biblioteca C1'}
 
function renderLex(kind){
 let all=lexSorted(kind),item=all.length?all[ui.lexIndex%all.length]:null,isUnit=kind==='unit',isIrregular=kind==='irregular';
 const title=lexGroupTitle(kind),ref=isUnit?'WB p. 102 · Student’s Book Wordlists + las lecciones de Unit 1':isIrregular?'WB pp. 118–119 · Irregular Verbs List':'WB pp. 100–101 · Phrasal Verbs List';
 const choices=LEX_FILTERS[kind].filter(([value])=>value==='all'||lexItems(kind).some(x=>lexTheme(x,kind)===value));
 const filters=`<div class="lex-filterbar"><label for="lex-section">${isUnit?'Sección':'Filtrar por '+(isIrregular?'patrón':'tema')}<select id="lex-section" class="answer-control">${choices.map(([key,label])=>`<option value="${key}" ${ui.lexFilter===key?'selected':''}>${escape(label)}</option>`).join('')}</select></label><label class="shuffle-toggle"><input type="checkbox" id="lex-random" ${ui.lexRandom?'checked':''}> Mezclar tarjetas (aleatorio)</label><button type="button" class="btn secondary" id="lex-reshuffle" ${!all.length?'disabled':''}>↝ Volver a mezclar</button></div>`;
 const hasContext=!isIrregular?all.filter(x=>LEX_CONTEXT[x.term]).length:true;
 const tabs=`<div class="lex-tabs" role="group" aria-label="Método de estudio"><button type="button" class="${ui.lexTab==='cards'?'current':''}" data-lex-tab="cards">Tarjetas</button><button type="button" class="${ui.lexTab==='write'?'current':''}" data-lex-tab="write">Recordar escribiendo</button><button type="button" class="${ui.lexTab==='select'?'current':''}" data-lex-tab="select">Seleccionar</button>${hasContext?`<button type="button" class="${ui.lexTab==='context'?'current':''}" data-lex-tab="context">En contexto</button>`:''}</div>`;
 const head=`<div class="page-head"><span class="eyebrow">${isUnit?'UNIT 1 · WORDLIST':'BIBLIOTECA GENERAL DEL CURSO'}</span><h1>${title}</h1><p class="muted">${ref}. ${all.length} términos en la selección · ${all.filter(lexDue).length} pendientes de repaso.</p></div>${kind!=='unit'?`<div class="lex-library-nav" role="group" aria-label="Biblioteca general"><button data-mode="lexphrasal" class="btn ${kind==='phrasal'?'':'secondary'}">Phrasal verbs</button><button data-mode="lexirregular" class="btn ${kind==='irregular'?'':'secondary'}">Verbos irregulares</button></div>`:''}${filters}`;
 if(!item){el.innerHTML=head+`<section class="card"><p>No hay términos en este filtro. Selecciona «Todos».</p></section>`;return}
 let contextItems=all.filter(x=>LEX_CONTEXT[x.term]);if(ui.lexTab==='context'&&!hasContext)ui.lexTab='cards';
 const ci=contextItems.length?contextItems[ui.lexIndex%contextItems.length]:null,ctx=ci?LEX_CONTEXT[ci.term]:null;
 const prompt=isIrregular?(ui.lexDirection==='es'?item.term:`${item.past} · ${item.participle}`):(ui.lexDirection==='es'?item.es:item.term);
 const solution=isIrregular?(ui.lexDirection==='es'?`${item.past} · ${item.participle}`:item.term):(ui.lexDirection==='es'?item.term:item.es);
 const feedback=ui.lexResult?`<p role="status" class="lex-feedback ${ui.lexResult.ok?'ok':'fail'}"><strong>${ui.lexResult.ok?'✓ Correcto':'Necesita refuerzo'}</strong> · ${escape(ui.lexResult.answer)} ${escape(ui.lexResult.explain||'')}</p>`:'';
 const face=`<div class="lex-tools"><button class="btn secondary" data-lex-direction="${ui.lexDirection==='es'?'en':'es'}">${isIrregular?(ui.lexDirection==='es'?'Infinitivo → formas':'Formas → infinitivo'):(ui.lexDirection==='es'?'Español → inglés':'Inglés → español')} · Cambiar sentido</button><span class="lex-counter-controls"><button type="button" class="btn secondary" id="lex-prev" aria-label="Tarjeta anterior">←</button><span class="small muted">${ui.lexIndex%all.length+1} / ${all.length}</span><button type="button" class="btn secondary" id="lex-next" aria-label="Tarjeta siguiente">→</button></span></div><button class="lex-flashcard" id="lex-flip" type="button"><span class="lex-card-label">${ui.lexFlip?'RESPUESTA':'PREGUNTA'}</span><strong>${escape(ui.lexFlip?solution:prompt)}</strong><span>${ui.lexFlip?'Pulsa para volver':'Pulsa para descubrir'}</span></button><div class="lex-actions">${ui.lexFlip?`<button type="button" class="btn secondary" data-lex-rate="0">No la recordaba</button><button type="button" class="btn" data-lex-rate="1">Sí la recordaba</button>`:`<button class="btn secondary" id="lex-flip-aux">Mostrar respuesta</button><span class="deck-action-placeholder" aria-hidden="true"></span>`}<button class="btn secondary" id="lex-speak">🔊 Escuchar</button></div>`;
 const irregularForm=`<form id="lex-write-form"><p class="lex-card-label">ESCRIBE EL PASADO Y EL PARTICIPIO</p><h2>${escape(item.term)}</h2><div class="lex-write-grid"><label for="lex-past">Past simple<input id="lex-past" class="answer-control" autocomplete="off" spellcheck="false" required placeholder="Past simple"></label><label for="lex-participle">Past participle<input id="lex-participle" class="answer-control" autocomplete="off" spellcheck="false" required placeholder="Past participle"></label></div><p class="small muted">Se aceptan las variantes recogidas en el Workbook.</p><button type="submit" class="btn">Comprobar</button> <button class="btn secondary" type="button" id="lex-next">Siguiente →</button></form>${feedback}`;
 const writeForm=`<label for="lex-write" class="lex-write-label"><span class="lex-card-label">RECUPERA EL INGLÉS SIN OPCIONES</span><strong>${escape(item.es)}</strong></label><form id="lex-write-form"><input id="lex-write" class="answer-control" autocomplete="off" spellcheck="false" required placeholder="Escribe la expresión"><button type="submit" class="btn">Comprobar</button> <button class="btn secondary" type="button" id="lex-next">Siguiente →</button></form>${feedback}`;
 const selectOptions=isIrregular?selectChoices(kind,item):selectChoices(kind,item);
 const selectPrompt=isIrregular?`Elige las formas correctas de <b>${escape(item.term)}</b>.`:`Elige la expresión que corresponde a: <b>${escape(item.es)}</b>.`;
 const selectForm=`<form id="lex-select-form"><p class="lex-card-label">SELECCIONA LA RESPUESTA CORRECTA</p><p>${selectPrompt}</p><div class="mcq-group">${selectOptions.map((opt,i)=>`<label class="mcq-option"><input type="radio" name="lex-choice" value="${escape(opt)}" ${i===0?'':' '}> <span>${escape(opt)}</span></label>`).join('')}</div><button type="submit" class="btn">Comprobar</button> <button class="btn secondary" type="button" id="lex-next">Siguiente →</button></form>${feedback}`;
 const irCtx=irregularContext(item);
 const contextForm=isIrregular?`<form id="lex-ircontext-form"><p class="lex-card-label">ELIGE LA FORMA CORRECTA EN CONTEXTO</p><p><strong>${escape(irCtx.prompt)}</strong></p><p class="small muted">${escape(irCtx.meta)}</p><div class="mcq-group">${irCtx.options.map(opt=>`<label class="mcq-option"><input type="radio" name="lex-ir-context" value="${escape(opt)}"> <span>${escape(opt)}</span></label>`).join('')}</div><button type="submit" class="btn">Comprobar</button> <button type="button" class="btn secondary" id="lex-next">Siguiente →</button></form>${feedback}`:(ctx?`<label for="lex-context" class="lex-write-label"><span class="lex-card-label">COMPLETA LA FRASE (REFUERZO CREADO PARA PRACTICAR)</span><strong>${escape(ctx[0])}</strong></label><form id="lex-context-form"><input id="lex-context" class="answer-control" required autocomplete="off" spellcheck="false"><button type="submit" class="btn">Comprobar</button> <button type="button" class="btn secondary" id="lex-next">Siguiente →</button></form>${feedback}`:'');
 const meaningBlock=isIrregular?`<p><strong>Significado:</strong> ${escape(irregularMeaning(item))}</p>`:'';
 const detail=isIrregular?`<p><strong>WB:</strong> ${escape(item.term)} — ${escape(item.past)} — ${escape(item.participle)}</p>${meaningBlock}<p>Las formas con barra indican variantes admitidas por el libro.</p>`:`<p><strong>Traducción:</strong> ${escape(item.es)}</p><p><strong>Inglés:</strong> ${escape(item.term)}</p><p><strong>Origen:</strong> ${escape(item.ref)}</p><p><strong>Tipo/definición:</strong> ${escape(item.en)}</p>${item.example?`<p><strong>Ejemplo:</strong> ${escape(item.example)}</p>`:''}`;
 let body=face;
 if(ui.lexTab==='write')body=isIrregular?irregularForm:writeForm;
 else if(ui.lexTab==='select')body=selectForm;
 else if(ui.lexTab==='context')body=contextForm||face;
 el.innerHTML=head+tabs+`<section class="lex-study-card">${body}<details class="lex-detail"><summary>Consultar significado, uso y fuente</summary>${detail}</details><p class="small muted">El progreso se guarda solo en este navegador. Repasos orientativos: 1, 3, 7, 14 y 30 días.</p></section><div class="card lex-source"><details><summary>Ver la lista original del Workbook</summary>${isIrregular?`<img src="compartido/paginas/WB_121.webp" alt="Irregular Verbs List, WB p. 118"><img src="compartido/paginas/WB_122.webp" alt="Irregular Verbs List, WB p. 119">`:isUnit?`<img src="compartido/paginas/WB_105.webp" alt="Unit 1 Wordlist del WB">`:`<img src="compartido/paginas/WB_103.webp" alt="Phrasal Verbs List, p. 100"><img src="compartido/paginas/WB_104.webp" alt="Phrasal Verbs List, p. 101">`}</details></div>`;
}
function lexNext(){ui.lexIndex++;ui.lexFlip=false;ui.lexResult=null;renderLex(ui.mode==='lexunit'?'unit':ui.mode==='lexirregular'?'irregular':'phrasal')}
 
function gradeLex(mode){
 const kind=ui.mode==='lexunit'?'unit':ui.mode==='lexirregular'?'irregular':'phrasal',list=lexSorted(kind),subset=(mode==='context'&&! (kind==='irregular'))?list.filter(x=>LEX_CONTEXT[x.term]):list,item=subset[ui.lexIndex%subset.length];if(!item)return;
 const norm=x=>clean(x).replace(/\*/g,'').trim();let value='',expected='',ok=false;
 if(kind==='irregular' && mode==='write'){
  const past=$('#lex-past')?.value||'',part=$('#lex-participle')?.value||'';
  const variants=s=>slashVariants(s).map(norm);
  ok=variants(item.past).includes(norm(past))&&variants(item.participle).includes(norm(part));
  value=past+' | '+part;expected=item.past+' / '+item.participle;
 }else if(kind==='irregular' && mode==='select'){
  value=document.querySelector('input[name="lex-choice"]:checked')?.value||'';
  expected=`${item.past} · ${item.participle}`;
  ok=norm(value)===norm(expected);
 }else if(kind==='irregular' && mode==='context'){
  const ctx=irregularContext(item);
  value=document.querySelector('input[name="lex-ir-context"]:checked')?.value||'';
  expected=ctx.correct;
  ok=slashVariants(value).map(norm).includes(norm(expected)) || norm(value)===norm(expected);
 }else{
  value=document.querySelector(mode==='context'?'#lex-context':mode==='select'?'input[name="lex-choice"]:checked':'#lex-write')?.value||'';
  expected=mode==='context'?LEX_CONTEXT[item.term][1]:item.term;ok=norm(value)===norm(expected);
 }
 lexMark(item,ok);state.lexPractice[item.id]={right:ok,answer:value,at:iso(),mode};save();ui.lexResult={ok,answer:expected,explain:ok?'Se programará otro repaso.':'Vuelve a practicar con tarjeta, selección o contexto.'};renderLex(kind);
}
function renderGrammarHub(){
 const filter=ui.grammarUnit||'all',items=C1_GRAMMAR_TOPICS.filter(g=>filter==='all'||g.unit===Number(filter));
 const pending=C1_GRAMMAR_TOPICS.filter(x=>state.grammarProgress?.[x.id]?.lastCorrect===false);
 el.innerHTML=`<div class="page-head"><span class="eyebrow">RECURSO GENERAL · STUDENT'S BOOK</span><h1>Grammar C1 · 21 temas</h1><p class="muted">Una ficha independiente para cada tema gramatical de las 12 unidades. Explicación, ejemplos contrastados, página original del SB y comprobación razonada.</p><div class="actions"><button class="btn secondary" data-mode="home">← Volver a bibliotecas</button><button class="btn secondary" data-mode="progress">Ver refuerzos y progreso →</button></div></div><section class="card grammar-filter"><label for="grammar-unit">Filtrar temas por unidad</label><select id="grammar-unit" class="answer-control"><option value="all" ${filter==='all'?'selected':''}>Todas las unidades · 21 temas</option>${ALL_UNIT_TITLES.map((n,i)=>`<option value="${i+1}" ${filter===String(i+1)?'selected':''}>Unit ${i+1} · ${escape(n)}</option>`).join('')}</select><p class="small muted">Temas para practicar: ${pending.length}. El progreso gramatical es independiente de las unidades aún no desarrolladas.</p></section><div class="grammar-topics">${items.map(g=>{const info=state.grammarProgress?.[g.id];return `<button type="button" data-grammar-topic="${escape(g.id)}" class="card grammar-topic"><span class="academy-resource-tag">UNIT ${g.unit} · SB p. ${g.page}</span><strong>${escape(g.title)}</strong><span>${escape(g.desc)}</span><span class="academy-resource-action">${info?`${info.correct}/${info.total} en última prueba · `:''}${info?.lastCorrect===false?'Necesita refuerzo · ':''}Abrir tema →</span></button>`}).join('')}</div>`;
}
function grammarAllQuestions(g){const book=C1_GRAMMAR_BOOK_QUIZ[g.id];return [...g.quiz,...(book?.items||[])];}

 function sourceSetId(g,set){return `${g.id}-${set.book}-${set.page}-${set.number}`;}
 function sourceAnswers(rec){return rec?.answers||{};}
 function sourceQok(q,v){if(q.type==='choice')return (q.acceptedChoices||[q.answer]).some(x=>String(v)===String(x));const permitted=q.accepted||[q.answer];return permitted.some(x=>clean(x)===clean(v));}
 function renderSourceGrammar(g){
   const sets=C1_SOURCE_GRAMMAR[g.id]||[];if(!sets.length)return '';
   return `<section class="card original-grammar-library"><span class="eyebrow">EJERCICIOS DEL LIBRO · SOLUCIONARIO VERIFICADO</span><h2>2 · Student’s Book y Workbook · ejercicios originales</h2><p>Las respuestas de elección están siempre visibles. Los ejercicios de completar o transformar se resuelven escribiendo en los huecos. Consulta la página original cuando la actividad esté abreviada. Se corrige después de responder; la puntuación es independiente de las prácticas didácticas.</p>
   ${sets.map((set,ix)=>{const id=sourceSetId(g,set),rec=state.grammarSource?.[id]||{answers:{}};
     const fields=set.items.map((q,i)=>{const value=String(rec.answers?.[i]??'');const name=`source-${id}-${i}`;
       const questionLabel=`${i+1}. ${q.prompt}`;
       let inp='',line='';
       if(q.type==='choice'){
         line=`<p class="source-question-prompt" lang="en"><strong>${i+1}.</strong> ${escape(q.prompt)}</p>`;
         inp=`<div class="source-choices" role="group" aria-label="${escape('Opciones visibles para '+questionLabel)}">${q.options.map((o,j)=>`<label class="source-choice ${String(j)===value?'selected':''}"><input type="radio" name="${name}" value="${j}" data-source-field="${id}" data-source-index="${i}" ${String(j)===value?'checked':''} ${rec.graded?'disabled':''}><span><b>${String.fromCharCode(65+j)} ·</b> ${escape(o)}</span></label>`).join('')}</div>`;
       } else {
         const parts=q.prompt.split('___');const values=value.split(/\s*;\s*/);
         if(parts.length>1){
           const inline=parts.map((part,j)=>{
             let t=escape(part);
             if(j<parts.length-1)t+=` <input type="text" class="source-inline-field" data-source-field="${id}" data-source-index="${i}" data-source-part="${j}" aria-label="Pregunta ${i+1}, hueco ${j+1}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escape(values[j]||'')}" ${rec.graded?'disabled':''}> `;
             return t;
           }).join('');
           line=`<div class="source-question-prompt" lang="en"><b>${i+1}.</b> ${inline}</div>`;
         }else{
           line=`<p class="source-question-prompt" lang="en"><b>${i+1}.</b> ${escape(q.prompt)}</p>`;
           inp=`<label class="source-text-entry" for="${name}">Tu respuesta <input id="${name}" type="text" class="answer-control" data-source-field="${id}" data-source-index="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escape(value)}" ${rec.graded?'disabled':''}></label>`;
         }
       }
       const ok=sourceQok(q,value);
       return `<div class="source-question">${line}${inp}${rec.graded?`<div class="result ${ok?'ok':'fail'}" role="status"><strong>${ok?'✓ Correcto':'✕ Repasar'}</strong> · ${q.type==='choice'?escape((q.acceptedChoices||[q.answer]).map(x=>q.options[x]).join(" / ")):escape(q.answer)}</div>`:''}</div>`;
     }).join('');
     return `<details class="source-set" ${ix===0?'open':''}><summary><span class="source-set-title">${escape(set.book)} · p. ${set.page} · ejercicio ${set.number} · ${escape(set.title)}</span><span class="source-status">${rec.graded?`${rec.score}/${set.items.length} aciertos`: `${set.items.length} respuestas`}</span></summary><div class="source-set-body"><p class="small muted">${set.book==='WB'?'Workbook':'Student’s Book'} · ejercicio del libro; respuestas contrastadas con el solucionario. Algunos enunciados se abrevian para pantalla: consulta la página impresa para ver el ejercicio íntegro. ${set.items.some(q=>q.type==='text')?'Escritura: se reconocen las formulaciones previstas, pero otras respuestas equivalentes pueden necesitar revisión.':''}</p>${set.notes?`<p class="small muted">${escape(set.notes)}</p>`:""}${fields}<details class="source-book-preview"><summary>Consultar el ejercicio impreso original (${set.book} p. ${set.page})</summary><img loading="lazy" src="${C1Asset(`pages/${set.book==='WB'?`WB_${set.page+3}.webp`:set.page>=200?`Grammar_SB_${set.page}.webp`:`SB_${set.page+7}.webp`}`)}" alt="Página ${set.page} de ${set.book}, con el ejercicio original" /></details><div class="source-set-actions">${rec.graded?`<button type="button" class="btn secondary" data-source-retry="${id}">↻ Repetir ejercicio</button>`:`<button type="button" class="btn" data-source-grade="${id}">Corregir ejercicio</button>`}</div>${rec.graded?`<p class="scorebar source-score" role="status">${rec.score} de ${set.items.length} respuestas correctas.</p>`:''}</div></details>`;
   }).join('')}</section>`;
 }
 function getSourceSet(id){for(const [topic,sets] of Object.entries(C1_SOURCE_GRAMMAR))for(const set of sets){if(sourceSetId({id:topic},set)===id)return set;}return null;}
 function updateSourceAnswer(id,i,value){state.grammarSource||={};const r=state.grammarSource[id]||={answers:{}};if(r.graded)return;r.answers[i]=value;save();}
 function gradeSourceSet(id){const set=getSourceSet(id);if(!set)return;const rec=state.grammarSource[id]||={answers:{}};if(set.items.some((q,i)=>!String(rec.answers?.[i]??'').trim())){notify('Responde todas las preguntas del ejercicio antes de corregir.');return;}rec.score=set.items.filter((q,i)=>sourceQok(q,rec.answers[i])).length;rec.graded=true;rec.at=iso();rec.attempts=(rec.attempts||0)+1;state.grammarSource[id]=rec;save();renderGrammarTopic();const node=[...document.querySelectorAll('.source-set')].find(x=>x.querySelector(`[data-source-retry="${id}"]`));if(node){node.open=true;node.scrollIntoView({block:'start'});} }

function renderGrammarTopic(){
 const g=C1_GRAMMAR_TOPICS.find(x=>x.id===ui.grammarTopic);if(!g){go('grammarhub');return;}
 const expanded=C1_GRAMMAR_EXPANDED[g.id],book=C1_GRAMMAR_BOOK_QUIZ[g.id],all=grammarAllQuestions(g);
 const x=ui.grammarQuiz||{answers:{},graded:false},result=state.grammarProgress?.[g.id];
 const demo=expanded.blocks.map((b,i)=>`<section class="grammar-schema-item"><div class="grammar-schema-number">${String(i+1).padStart(2,'0')}</div><div><h3>${escape(b.title)}</h3><p>${escape(b.explain)}</p><div class="grammar-rule-example" lang="en">${escape(b.example)}</div></div></section>`).join('');
 const practice=all.map((q,i)=>{const isBook=i>=g.quiz.length;return `${i===0?'<h3 class="grammar-practice-part">A · Comprueba las reglas · práctica didáctica</h3>':''}${i===g.quiz.length&&book?`<h3 class="grammar-practice-part">B · ${book.items.every(z=>z.exactStem)?"Ejercicio original en formato interactivo":"Adaptación interactiva del Student’s Book"} · SB p. ${book.page}</h3><p class="small muted">${escape(book.label)}. Las preguntas 1 y 2 de los temas iniciales conservan las frases del SB en los ejercicios indicados. En los demás temas puede haber reformulaciones y distractores creados por la academia: no son respuestas editoriales originales. Consulta la imagen de la página para comparar el ejercicio exacto. La solución se muestra solo después de entregar.</p>`:''}<fieldset class="grammar-question"><legend>${i+1}. ${escape(q.prompt)}</legend>${q.options.map((o,j)=>`<label class="general-choice"><input type="radio" name="grammar-q-${i}" value="${j}" ${String(x.answers?.[i])===String(j)?'checked':''} ${x.graded?'disabled':''}><span>${q.options.length>4?`${String.fromCharCode(65+j)} · `:""}${escape(o)}</span></label>`).join('')}${x.graded?`<div class="result ${x.answers?.[i]===q.answer?'ok':'fail'}" role="status"><b>${x.answers?.[i]===q.answer?'✓ Correcto':'✕ Repasar'}</b><p>Respuesta: <strong>${escape(q.options[q.answer])}</strong>. ${escape(q.why||'Respuesta contrastada con el solucionario del SB.')}</p></div>`:''}</fieldset>`;}).join('');
 const guideLink=C1_GRAMMAR_VERIFIED_LINKS[g.id]||null;
 el.innerHTML=`<div class="page-head"><span class="eyebrow">GRAMMAR C1 · UNIT ${g.unit} · SB p. ${g.page}</span><h1>${escape(g.title)}</h1><p class="muted">${escape(g.desc)}</p><div class="actions"><button class="btn secondary" data-mode="grammarhub">← Todos los temas</button><button class="btn secondary" data-mode="progress">Mi progreso →</button></div></div>
 <div class="grammar-topic-layout"><div class="grammar-main-column">
 <section class="card grammar-rule grammar-guide"><span class="eyebrow">LECCIÓN · EXPLICACIÓN PRIMERO</span><h2>1 · Esquema del tema</h2><p class="small muted">Esquema didáctico de los usos, contrastes y ejemplos del Student’s Book; puedes consultar la página original a la derecha o debajo.</p><div class="grammar-schema">${demo}</div><details class="grammar-fast-recap"><summary>Resumen en dos reglas · repasa en 30 segundos</summary>${g.rules.map((r,i)=>`<p><b>${i+1}.</b> ${escape(r)}</p>`).join('')}</details><h3>Ejemplos contrastados</h3>${g.examples.map(([en,es])=>`<div class="grammar-example"><strong lang="en">${escape(en)}</strong><span lang="es">${escape(es)}</span></div>`).join('')}${guideLink?`<div class="grammar-help-link"><span>Ampliación específica sobre este tema</span><a class="btn video-study-link" href="${escape(guideLink[1])}" target="_blank" rel="noopener noreferrer">↗ ${escape(guideLink[0])}</a></div>`:""}</section>
 ${renderSourceGrammar(g)}
 <section class="card grammar-rule grammar-workshop" id="grammar-questions"><h2>3 · Práctica didáctica y ejercicios adaptados</h2><p>Contesta sin pistas y pulsa <b>Comprobar</b> para ver tu puntuación y las soluciones razonadas.</p><div class="grammar-question-count" aria-label="Número de preguntas">${all.length} preguntas · ${book?`${book.items.length} adaptadas del SB p. ${book.page}`:'práctica didáctica'}</div>${practice}<div class="grammar-actions">${!x.graded?'<button type="button" id="grammar-check" class="btn">Comprobar respuestas</button>':'<button type="button" id="grammar-retry" class="btn secondary">Repetir prueba</button>'}</div>${x.graded?`<div class="scorebar grammar-score" role="status">${x.score} de ${all.length} correctas. ${x.score===all.length?'Vuelve a recuperarlo sin pistas en unos días.':'Relee el esquema, localiza los errores y vuelve a intentarlo.'}</div>`:result?`<p class="small muted">Última práctica guardada: ${result.correct}/${result.total}.</p>`:''}</section></div>
 <aside class="card grammar-source"><h2>4 · Consulta la fuente</h2><p class="small muted">Student’s Book · página ${g.page}. ${book?`El ejercicio de práctica seleccionado está en la página ${book.page}.`: 'Este tema tiene los ejercicios del SB en la unidad original.'}</p><img src="${C1Asset(`pages/Grammar_SB_${g.page}.webp`)}" alt="Página ${g.page} del Student’s Book con la regla gramatical original" loading="lazy"><p class="small muted">Consulta la página y compara los ejemplos con el esquema; las soluciones no se muestran durante el intento.</p>${book&&book.page!==g.page?`<details class="grammar-exercise-scan"><summary>Ver página original de ejercicios · SB p. ${book.page}</summary><img loading="lazy" src="${C1Asset(`pages/Grammar_SB_${book.page}.webp`)}" alt="Ejercicios originales de Grammar del Student’s Book, página ${book.page}"><p class="small muted">La imagen muestra el ejercicio editorial exacto. La selección interactiva es una adaptación; puede cambiar la redacción, las opciones o el tipo de pregunta.</p></details>`:""}</aside></div>`;
}


 function deckKeyForTask(t){
  if(t.id==='sb-11-2')return 'reading-sb';if(t.id==='wb-7-Reading-5')return 'reading-wb';
  if(t.id==='sb-14-1')return 'listening-sb';if(t.id==='wb-12-1')return 'listening-wb';
  if(t.lesson==='modals')return 'grammar-modals';if(t.lesson==='adverbs')return 'grammar-adverbs';
  return null;
 }
 function postDeckForTask(t){
  const key=deckKeyForTask(t);
  if(key)return `<section class="post-deck card learning-step" aria-label="Memorización después del ejercicio"><details><summary><span class="step-label">Extra · Tarjetas de vocabulario y reglas</span><span class="step-desc">${SUPPLEMENT_DECKS[key].cards.length} tarjetas de refuerzo · después de responder</span></summary><p class="small muted">Ampliación didáctica relacionada con el ejercicio. Intenta recordar el significado antes de girar la tarjeta.</p>${miniDeckMarkup(key)}</details></section>`;
  if(t.book==='EOI')return '';
  const group=(t.lesson==='review'?'vocab':t.lesson);
  const cards=DATA.cards.filter(c=>c.lesson===group||c.lesson===t.lesson).sort((a,b)=>Number(!!b.v422)-Number(!!a.v422));
  const unique=(cards.length?cards:DATA.cards.filter(c=>['vocab','nouns','writing','modals'].includes(c.lesson))).slice(0,8);
  if(!unique.length)return '';
  const fallback='book-'+t.id;
  if(!SUPPLEMENT_DECKS[fallback])SUPPLEMENT_DECKS[fallback]={title:'Repaso C1 · '+t.title,source:'Banco didáctico de la academia · asociado a '+titleOf(t),cards:unique.map(c=>[c.front,c.back,c.example||''])};
  return `<section class="post-deck card learning-step" aria-label="Tarjetas de recuperación después de la actividad"><details><summary><span class="step-label">Extra · Tarjetas de vocabulario y expresiones</span><span class="step-desc">${unique.length} tarjetas · recuerdo y repaso</span></summary><p class="small muted">Comprueba el significado sin mirar y vuelve a utilizar cada expresión en una frase propia. Esta práctica complementa el libro.</p>${miniDeckMarkup(fallback)}</details></section>`;
 }
 function miniDeckMarkup(key){if(!SUPPLEMENT_DECKS[key])return '';return `<div class="mini-deck" data-deck-key="${key}">${miniDeckInner(key)}</div>`}
 function miniDeckInner(key){const d=SUPPLEMENT_DECKS[key];const prefs=ui.extraDeckState[key]||{index:0,flipped:false};const pos=prefs.index||0;const flipped=Boolean(prefs.flipped);const real=Array.isArray(prefs.order)?prefs.order[pos%d.cards.length]:pos%d.cards.length;const c=d.cards[real];const id='memo-'+key+'-'+real;const known=Object.values(state.lexRatings||{}).filter((x)=>x?.last==='known').length;
  return `<div class="mini-card-progress"><strong>${escape(d.title)} · ${pos%d.cards.length+1}/${d.cards.length}</strong><div class="mini-toolbar"><button type="button" data-mini-prev="${key}" class="btn secondary">← Atrás</button><button type="button" data-mini-next="${key}" class="btn secondary">Siguiente →</button><button type="button" data-mini-shuffle="${key}" class="btn secondary">⇄ Mezclar</button></div></div><button type="button" class="mini-card-face ${flipped?'is-flipped':''}" data-mini-flip="${key}" aria-label="Girar la tarjeta para consultar la ${flipped?'palabra':'definición'}"><span class="small muted">${flipped?'SIGNIFICADO EN ESPAÑOL':'EXPRESIÓN / CONCEPTO'}</span><strong>${escape(flipped?c[1]:c[0])}</strong>${flipped?`<span>${escape(c[2])}</span>`:'<span>Pulsa para descubrir el significado y un ejemplo</span>'}</button><div class="actions">${flipped?`<button class="btn secondary" data-mini-rate="0" data-mini-deck="${key}">Necesito repasar</button><button class="btn" data-mini-rate="1" data-mini-deck="${key}">La recordaba</button>`:`<button class="btn secondary" data-mini-flip="${key}">Mostrar respuesta</button><span class="deck-action-placeholder" aria-hidden="true"></span>`}</div><p class="small muted">${escape(d.source)}</p>`;
 }
 function repaintMiniDeck(key){const node=document.querySelector(`.mini-deck[data-deck-key="${key}"]`);if(node)node.innerHTML=miniDeckInner(key)}
 function nextMiniDeck(key){const current=ui.extraDeckState[key]||{index:0,flipped:false};ui.extraDeckState[key]={...current,index:(current.index+1)%SUPPLEMENT_DECKS[key].cards.length,flipped:false};repaintMiniDeck(key)}
 function prevMiniDeck(key){const current=ui.extraDeckState[key]||{index:0,flipped:false};const n=SUPPLEMENT_DECKS[key].cards.length;ui.extraDeckState[key]={...current,index:(current.index-1+n)%n,flipped:false};repaintMiniDeck(key)}
 function shuffleMiniDeck(key){const n=SUPPLEMENT_DECKS[key].cards.length,order=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}ui.extraDeckState[key]={index:0,flipped:false,order};repaintMiniDeck(key);notify('Tarjetas mezcladas.')}
// Speaking video workshops: source tasks and official keys reside in speaking-video-data.js.
function videoData(){return SPEAKING_VIDEO_WORKSHOPS[state.video?.activePart||1]||SPEAKING_VIDEO_WORKSHOPS[1]}
function videoInit(){if(!state.video)state.video={answers:{},checks:{}};state.video.answers ||= {};state.video.checks ||= {};state.video.graded ||= {}; state.video.activePart ||=1}
function videoKey(step,item){return step.keyPrefix+item}
function videoValue(key){videoInit();return state.video.answers[key]??''}
function videoSet(key,value,step){videoInit();state.video.answers[key]=value;if(step)delete state.video.graded[step];save()}
function videoStepId(step){return 'p'+state.video.activePart+'-'+step.id}
function videoField(step,id,label,kind='text'){
 const key=videoKey(step,id), val=videoValue(key);
 return `<div class="ws-question"><label for="video-field-${escape(key)}"><span class="ws-ordinal">${escape(id)}</span> ${escape(label)}</label>${kind==='open'?`<textarea rows="3" id="video-field-${escape(key)}" class="answer-control video-answer" data-video-answer="${escape(key)}" data-video-step="${escape(videoStepId(step))}" placeholder="Write your response in English (after speaking aloud)">${escape(val)}</textarea>`:`<input type="${kind==='number'?'number':'text'}" ${kind==='number'?'min="1" max="10"':''} id="video-field-${escape(key)}" class="answer-control video-answer" data-video-answer="${escape(key)}" data-video-step="${escape(videoStepId(step))}" value="${escape(val)}" spellcheck="false" autocomplete="off" placeholder="${kind==='number'?'Position 1–10':'Write your answer'}">`}</div>`;
}
function videoStepMarkup(step){
 const id=videoStepId(step);let items='';
 if(step.wordbank)items+=`<div class="ws-tip"><strong>Word box:</strong> ${step.wordbank.map(w=>`<span class="ws-word">${escape(w)}</span>`).join(' ')}</div>`;
 if(step.type==='textkeys'||step.type==='sequence')items+=step.items.map(it=>videoField(step,it[0],it[1],step.type==='sequence'?'number':'text')).join('');
 if(step.type==='open'){
  if(step.images)items+=step.images.map((src,i)=>`<details class="ws-photo-ref"><summary>Show photographs ${i===0?'1–3':'4–6'}</summary><img src="${escape(src)}" alt="Original photographs ${i===0?'1 to 3':'4 to 6'} from the worksheet" loading="lazy"></details>`).join('');
  if(state.video.activePart===1 && step.id==='1b'){
   items+=`<p>Choose any questions you think might appear in the speaking interview.</p>`;
   items+=SPEAKING_VIDEO_WORKSHOPS[1].steps[0].items.map(([k,,answer])=>`<label class="ws-checkbox"><input type="checkbox" class="video-check" data-video-check="ws1b-${k}" ${state.video.checks?.['ws1b-'+k]?'checked':''}> ${escape(answer)}</label>`).join('');
  }
  items+=step.items.map(it=>videoField(step,it[0],it[1],'open')).join('');
  if(step.model)items+=`<details class="ws-hint"><summary>Orientación docente para autoevaluarte (después de responder)</summary><p>${escape(step.model)}</p></details>`;
 }
 if(step.type==='categories'){
  items+=`<div class="ws-cat-grid">${step.items.map(it=>`<fieldset class="ws-cat-row" data-video-step="${escape(id)}"><legend>${escape(it[1])}</legend>${step.categories.map(cat=>`<label><input type="radio" name="${escape(step.keyPrefix+it[0])}" value="${escape(cat)}" data-video-choice="${escape(step.keyPrefix+it[0])}" data-video-step="${escape(id)}" ${videoValue(step.keyPrefix+it[0])===cat?'checked':''}> ${escape(cat)}</label>`).join('')}</fieldset>`).join('')}</div>`;
 }
 if(step.type==='photomatch'){
  items+=`<p class="small muted">Algunas palabras pueden aparecer en varias fotografías. Selecciona todas las que corresponden a la fotografía abierta.</p>`;
  items+=step.items.map((it,i)=>{
   const key=step.keyPrefix+it[0];const active=Array.isArray(videoValue(key))?videoValue(key):[];
   return `<details class="ws-photo-choice" ${i===0?'open':''}><summary>Photograph ${escape(it[0])} · <span class="ws-photo-count">${active.length} seleccionadas</span></summary><div class="ws-photo-content"><img loading="lazy" src="${C1Asset(`pages/Speaking_photo_${escape(it[0])}.webp`)}" alt="Photograph ${escape(it[0])} from the worksheet"><div class="ws-chip-list">${step.vocab.map(w=>`<button type="button" class="ws-chip ${active.includes(w)?'selected':''}" aria-pressed="${active.includes(w)}" data-video-photo="${escape(it[0])}" data-video-tag="${escape(w)}">${escape(w)}</button>`).join('')}</div></div></details>`;
  }).join('');
 }
 if(step.type==='match'){
  const selected=state.video.selectedLeft||'1';
  items+=`<p class="small muted" id="video-match-status" role="status">Select a numbered sentence and then the letter of its reply.</p><div class="ws-match-columns"><div><h3>Sentences 1–7</h3>${step.left.map(([n,txt])=>`<button type="button" class="ws-match-item ${selected===n?'chosen':''}" aria-pressed="${selected===n}" data-video-match-left="${n}"><strong>${n}. ${escape(txt)}</strong><small>Selected: ${escape(videoValue(step.keyPrefix+n)||'—')}</small></button>`).join('')}</div><div><h3>Responses A–G</h3>${step.right.map(([n,txt])=>`<button type="button" class="ws-match-item" data-video-match-right="${n}" ${step.left.some(([k])=>k!==selected&&videoValue(step.keyPrefix+k)===n)?'disabled aria-label="Respuesta ya asignada"':''}><strong>${n.toUpperCase()}.</strong> ${escape(txt)}</button>`).join('')}</div></div>`;
 }
 const canGrade=['textkeys','sequence','categories','photomatch','match'].includes(step.type);
 return `<details class="card ws-step" ${step===videoData().steps[0]?'open':''}><summary><span>${escape(step.id)} · ${escape(step.title)}</span><span class="small muted">${canGrade?'Autocorregible':'Práctica oral'}</span></summary><div class="ws-step-body"><p>${escape(step.instruction)}</p>${items}${canGrade?`<button type="button" class="btn" data-video-grade="${escape(step.id)}">Corregir ejercicio ${escape(step.id)}</button><div class="ws-step-feedback" data-video-feedback="${escape(step.id)}" aria-live="polite" role="status"></div>`:''}</div></details>`;
}
function videoAnswersVisible(){videoInit();document.querySelectorAll('[data-video-answer]').forEach(f=>{state.video.answers[f.dataset.videoAnswer]=f.value});document.querySelectorAll('[data-video-check]').forEach(f=>{state.video.checks[f.dataset.videoCheck]=f.checked});save()}
function videoNorm(s){return clean(s).replace(/[\s]+/g,' ').trim()}
function videoGrade(step){
 videoAnswersVisible();let rows=[];
 if(step.type==='textkeys'||step.type==='sequence'||step.type==='categories'){
  rows=step.items.map(it=>{let value=videoValue(videoKey(step,it[0])),correct=String(it[step.type==='categories'?2:2]);let ok=videoNorm(value)===videoNorm(correct);
   // Valid alternative word orders do not count as errors for the two original interview questions.
   if(state.video.activePart===1&&step.id==='1a'&&it[0]==='c')ok||=videoNorm(value)===videoNorm('Where would you live if you could live anywhere?');
   if(state.video.activePart===1&&step.id==='1a'&&it[0]==='f')ok||=videoNorm(value)===videoNorm('Would you rather spend your free time with family or friends?');
   return {id:it[0],value,correct,ok};
  });
 }
 if(step.type==='match')rows=step.left.map(([n])=>{const value=videoValue(videoKey(step,n)),correct=step.key[n];return{id:n,value,correct:correct.toUpperCase(),ok:value===correct}});
 if(step.type==='photomatch')rows=step.items.map(it=>{const value=Array.isArray(videoValue(videoKey(step,it[0])))?videoValue(videoKey(step,it[0])):[],correct=it[2];return{id:it[0],value:value.join(', ')||'Sin selección',correct:correct.join(', '),ok:value.length===correct.length&&value.every(v=>correct.includes(v))}});
 let score=rows.filter(r=>r.ok).length;
 const stepId=videoStepId(step);state.video.graded[stepId]={at:iso(),rows,score,max:rows.length};save();videoPaintFeedback(step.id);
}
function videoPaintFeedback(id){const node=document.querySelector(`[data-video-feedback="${CSS.escape(id)}"]`);if(!node)return;const rec=state.video?.graded?.['p'+state.video.activePart+'-'+id];if(!rec){node.innerHTML='';return}
 node.innerHTML=`<div class="ws-grade"><strong>Resultado ${rec.score}/${rec.max}</strong><p>Respuestas correctas e incorrectas según la clave oficial. Puedes cambiar tus respuestas y corregirlas de nuevo.</p>${rec.rows.map(r=>`<div class="ws-result ${r.ok?'ws-ok':'ws-error'}"><strong>${escape(r.id)} · ${r.ok?'✓ Correcto':'✕ Revisar'}</strong>${!r.ok?`<p>Tu respuesta: ${escape(r.value||'Sin respuesta')}</p><p>Respuesta oficial: <strong>${escape(r.correct)}</strong></p>`:''}</div>`).join('')}</div>`;
}
function videoClearFeedback(stepId){videoInit();if(state.video.graded[stepId]){delete state.video.graded[stepId];save();const id=stepId.substring(stepId.indexOf('-')+1);const node=document.querySelector(`[data-video-feedback="${CSS.escape(id)}"]`);if(node)node.innerHTML='<p class="small muted">Respuesta modificada. Pulsa «Corregir» de nuevo.</p>'}}
function videoCopyAll(){videoAnswersVisible();const workshop=videoData();let out=[`English C1 Academy · ${workshop.title}`,`Tutor feedback · fuera del Review`];for(const step of workshop.steps){out.push(`\n${step.id} · ${step.title}`);if(step.type==='match')for(const [id,p] of step.left)out.push(id+'. '+p+' ⇒ '+(videoValue(videoKey(step,id))||'—'));else for(const it of step.items||[]){const v=videoValue(videoKey(step,it[0]));out.push(it[0]+'. '+(Array.isArray(v)?v.join(', '):v||'—'))}}fallbackCopy(out.join('\n'))}
function videoMicroQuizMarkup(){
 const part=Number(state.video.activePart),qs=C1_VIDEO_MICROQUIZ[part]||[],rec=state.video.microQuiz?.[part]||{answers:{},graded:false};
 return `<section class="card video-comprehension" aria-labelledby="video-comprehension-title"><span class="eyebrow">AMPLIACIÓN DIDÁCTICA · NO ES EL WORKSHEET ORIGINAL</span><h2 id="video-comprehension-title">Comprueba qué has aprendido del vídeo</h2><p>Elige la mejor respuesta. Son preguntas propias basadas en las observaciones verificadas del solucionario. Puedes intentarlas antes de consultar la solución.</p><div class="video-comprehension-questions">${qs.map((q,i)=>`<fieldset class="grammar-question"><legend>${i+1}. ${escape(q.q)}</legend>${q.opts.map((txt,j)=>`<label class="general-choice"><input type="radio" name="video-micro-${part}-${i}" data-video-micro="${i}" value="${j}" ${rec.answers[i]===j?'checked':''} ${rec.graded?'disabled':''}><span>${escape(txt)}</span></label>`).join('')}${rec.graded?`<p class="result ${rec.answers[i]===q.a?'ok':'fail'}"><strong>${rec.answers[i]===q.a?'✓ Correcto':'✕ Repasar'}:</strong> ${escape(q.opts[q.a])}. ${escape(q.why)}</p>`:''}</fieldset>`).join('')}</div><div class="actions">${rec.graded?`<strong role="status">${rec.score}/${qs.length} correctas</strong><button class="btn secondary" id="video-micro-retry">Repetir comprobación</button>`:'<button class="btn" id="video-micro-grade">Comprobar comprensión</button>'}</div></section>`;
}
function renderVideo(){videoInit();const part=videoData();const src=SHARED_MEDIA.video+part.video;
 el.innerHTML=`<div class="page-head"><span class="eyebrow">SPEAKING · TALLER DE VÍDEOS · NO CUENTA PARA EL REVIEW</span><h1>Vídeos del libro · Speaking Parts 1–4</h1><p>Realiza los ejercicios originales mientras ves el vídeo y corrige las respuestas cerradas con el solucionario del curso. Son recursos compartidos de las doce unidades.</p><div class="actions"><a class="btn secondary" href="index.html#bibliotecas">← Volver a la portada y los recursos</a>${(()=>{const n=Number(new URLSearchParams(location.search).get("from"));return Number.isInteger(n)&&n>=1&&n<=12?`<a class="btn secondary" href="unidades/${String(n).padStart(2,"0")}/unit${n}.html${n===1?"#unit1":""}">← Volver a Unit ${n}</a>`:""})()}</div></div>
 <nav aria-label="Elegir vídeo y worksheet" class="ws-video-tabs study-nav">${Object.entries(SPEAKING_VIDEO_WORKSHOPS).map(([n,d])=>`<button type="button" class="${Number(n)===Number(state.video.activePart)?'current':''}" aria-pressed="${Number(n)===Number(state.video.activePart)}" data-video-part="${n}">Part ${n}<small>${escape(d.title.split('·')[1]?.trim()||'Speaking')}</small></button>`).join('')}</nav>
 <section class="card speaking-external-video"><strong>¿Quieres ver otra demostración?</strong> <a href="https://www.youtube.com/watch?v=5nGESyDgmdw" target="_blank" rel="noopener noreferrer">Vídeo oficial de Cambridge · Speaking C1 completo ↗</a> <span class="small muted">Formato Cambridge; úsalo como ayuda para la producción oral.</span></section><div class="video-worksheet-layout"><aside class="video-worksheet-media" aria-label="Vídeo Speaking Part ${state.video.activePart}"><div class="card ws-video-card"><h2>${escape(part.title)}</h2><p class="small muted" id="video-status" role="status">Buscando vídeo compartido…</p><video id="speaking-video" controls preload="metadata" playsinline aria-label="${escape(part.title)}"><source src="${escape(src)}" type="video/mp4"></video><div class="ws-speed" aria-label="Velocidad de reproducción"><button class="btn secondary" data-video-speed="0.75">0,75×</button><button class="btn secondary" data-video-speed="1">1×</button><button class="btn secondary" data-video-speed="1.25">1,25×</button></div><label class="btn secondary file-label">Elegir vídeo local <input type="file" id="speaking-video-file" accept="video/*,.mp4,.mov,.webm" aria-label="Elegir vídeo de Speaking Part ${state.video.activePart}"></label><details class="speaking-extracts"><summary>Fragmentos verificados y traducción (no transcripción íntegra)</summary><p class="small muted">Fragmentos recuperados del worksheet y su solucionario; no se dispone aquí del texto completo de los cuatro vídeos. Si tienes subtítulos .vtt, colócalos junto al MP4 con el mismo nombre.</p><div class="speaking-bilingual">${(SPEAKING_VERIFIED_EXTRACTS[state.video.activePart]||[]).map(([speaker,en,es])=>`<div><strong>${escape(speaker)}</strong><p lang="en">${escape(en)}</p><p lang="es" class="small muted">${escape(es)}</p></div>`).join('')}</div></details><details class="ws-file-info"><summary>Archivo y worksheet</summary><p>Vídeo esperado: <code>${escape(src)}</code></p><p><a href="${C1Asset(`referencias/${escape(part.pdf)}`)}" target="_blank" rel="noopener">Ver worksheet original</a> (PDF). Los vídeos y el PDF pueden permanecer fuera de la aplicación; solo hay que copiar el MP4 a la carpeta común.</p></details></div></aside><div class="ws-activities" aria-label="Actividades del vídeo Part ${state.video.activePart}">${part.steps.map(videoStepMarkup).join('')}${videoMicroQuizMarkup()}<div class="ws-bottom-actions"><button type="button" class="btn" id="save-video">Guardar respuestas</button><a class="btn secondary" href="index.html#bibliotecas">Volver a bibliotecas</a></div><p class="small muted">Las respuestas cerradas se corrigen con el Answer Key del worksheet. Las producciones orales requieren evaluación docente y no alteran la nota del examen.</p></div></div>`;
 const player=$('#speaking-video'),status=$('#video-status');if(player){player.onloadedmetadata=()=>status.textContent='Vídeo cargado correctamente.';player.onerror=()=>{if(window.C1Drive?.enabled){window.C1Drive.resolve(part.video).then(media=>{if(!media){status.textContent='Vídeo no encontrado en Drive.';return}const iframe=document.createElement('iframe');iframe.title=part.title+' · Google Drive';iframe.src=window.C1Drive.previewUrl(media.id);iframe.loading='lazy';iframe.setAttribute('allow','autoplay; fullscreen');iframe.style.cssText='width:100%;height:350px;border:0;border-radius:12px';player.replaceWith(iframe);status.textContent='Vista previa desde Google Drive (velocidad según su reproductor).'}).catch(()=>status.textContent='No se pudo acceder al vídeo en Drive.')}else status.textContent='Vídeo no encontrado localmente. Puedes activar Drive en drive-config.js.'};}
 for(const step of part.steps)videoPaintFeedback(step.id);
}

 function renderMediationHub(){const unit=Number(ui.mediationUnit||1),items=C1_MEDIATION_PRACTICE.filter(x=>x.unit===unit);el.innerHTML=`<div class="page-head"><span class="eyebrow">MEDIACIÓN C1 · PRÁCTICA ORIGINAL INSPIRADA EN EL FORMATO EOI</span><h1>Mediación por unidades</h1><p class="muted">Dos tareas originales por tema: una escrita y una oral. Son prácticas didácticas, no textos extraídos ni preguntas oficiales de los exámenes. No se califican automáticamente.</p><button type="button" class="btn secondary" data-mode="home">← Volver a bibliotecas</button><p class="small"><a href="https://eoisaragon.catedu.es/muestras-de-examenes/" target="_blank" rel="noopener noreferrer">Consultar modelos y especificaciones oficiales de la EOI de Aragón ↗</a></p></div><section class="card"><label for="mediation-unit"><strong>Elegir unidad y tema</strong></label><select class="answer-control" id="mediation-unit">${ALL_UNIT_TITLES.map((name,i)=>`<option value="${i+1}" ${i+1===unit?'selected':''}>Unit ${i+1} · ${escape(name)}</option>`).join('')}</select>${unit>1?'<p class="small muted">La gramática y mediación temática están disponibles como recursos independientes; la unidad de ejercicios SB/WB aún no está desarrollada.</p>':''}</section><div class="mediation-exercises">${items.map((m,i)=>{const saved=state.mediation?.[m.id]||'';return `<section class="card"><h2 class="step-label">${i+1} · ${escape(m.title)}</h2><p class="small muted">${m.type==='oral'?'Producción oral · guion de apoyo':'Producción escrita'} · ${escape(m.target)}</p><h3>Documento original de partida · español</h3><blockquote class="mediation-source" lang="es">${escape(m.source)}</blockquote><h3>Tu tarea: mediar en inglés</h3><p>${escape(m.task)}</p><p class="small muted">${escape(m.limits)}</p><details class="mediation-help"><summary>Expresiones útiles para reformular · opcional</summary>${m.support.map(x=>`<p lang="en">${escape(x)}</p>`).join('')}</details><label for="mediation-${m.id}">Tu respuesta en inglés · guardado automático</label><textarea id="mediation-${m.id}" rows="6" class="answer-control mediation-answer" data-mediation-answer="${m.id}" placeholder="Write an English version adapted to your reader…">${escape(saved)}</textarea><div class="actions"><span class="small muted" role="status">Respuesta abierta · requiere revisión docente</span></div></section>`}).join('')}</div>`;}
 function render(){nav();if(ui.mode==='home')renderHome();else if(ui.mode==='unit1')renderUnitOverview();else if(ui.mode==='prep')renderPrep();else if(ui.mode==='recall')renderRecall();else if(ui.mode==='lesson')renderLesson(ui.lesson);else if(ui.mode==='task')renderTask(ui.task);else if(ui.mode==='progress')renderProgress();else if(ui.mode==='finaltest')renderFinalTest();else if(ui.mode==='exam')renderExamSection();else if(ui.mode==='examresult')renderExamResult();else if(ui.mode==='cards')renderLex('unit');else if(ui.mode==='lexunit')renderLex('unit');else if(ui.mode==='studyspeaking')renderStudyDeck('speaking');else if(ui.mode==='studyconnectors')renderStudyDeck('connectors');else if(ui.mode==='studyformation')renderStudyDeck('formation');else if(ui.mode==='lexphrasal')renderStudyDeck('phrasal');else if(ui.mode==='lexirregular')renderStudyDeck('irregular');else if(ui.mode==='grammarhub')renderGrammarHub();else if(ui.mode==='grammartopic')renderGrammarTopic();else if(ui.mode==='audios')renderAudioGuide();else if(ui.mode==='video')renderVideo();else if(ui.mode==='game')renderGame();else renderHelp()}
 // Deslizar la tarjeta horizontalmente cambia de tarjeta; el desplazamiento vertical se conserva.
 // Se delegan los eventos para que funcionen también después de volver a pintar cada mazo.
 let swipeStart=null,ignoreCardClickTarget=null;
 const swipeSelector='#study-flip, #lex-flip, .mini-card-face, #flip-card';
 document.addEventListener('pointerdown',e=>{
   swipeStart=null;
   if(!window.matchMedia('(max-width:840px)').matches || !['touch','pen'].includes(e.pointerType)||!e.isPrimary)return;
   const card=e.target.closest(swipeSelector);
   if(!card || !document.querySelector('#view')?.contains(card))return;
   swipeStart={id:e.pointerId,element:card,x:e.clientX,y:e.clientY,time:performance.now()};
 },{passive:true});
 document.addEventListener('pointercancel',()=>{swipeStart=null;},{passive:true});
 document.addEventListener('pointerup',e=>{
   const start=swipeStart;swipeStart=null;
   if(!start||start.id!==e.pointerId)return;
   const dx=e.clientX-start.x,dy=e.clientY-start.y;
   if(Math.abs(dx)<55 || Math.abs(dx)<Math.abs(dy)*1.3 || performance.now()-start.time>1300)return;
   const amount=dx<0?1:-1,card=start.element;
   ignoreCardClickTarget=card;
   if(e.cancelable)e.preventDefault();
   if(card.id==='study-flip'){
     const kind=({studyspeaking:'speaking',studyconnectors:'connectors',studyformation:'formation',lexphrasal:'phrasal',lexirregular:'irregular'})[ui.mode];
     if(kind)studyMove(kind,amount);
   }else if(card.id==='lex-flip'){
     if(amount>0)lexNext();
     else{ui.lexIndex=Math.max(0,ui.lexIndex-1);ui.lexFlip=false;ui.lexResult=null;renderLex(ui.mode==='lexunit'?'unit':ui.mode==='lexirregular'?'irregular':'phrasal');}
   }else if(card.classList.contains('mini-card-face')){
     const key=card.closest('.mini-deck')?.dataset.deckKey;
     if(key)(amount>0?nextMiniDeck:prevMiniDeck)(key);
   }else if(card.id==='flip-card'){
     const all=deck();ui.cardIndex=Math.max(0,Math.min(ui.cardIndex+amount,all.length-1));ui.flipped=false;renderCards();
   }
 },{passive:false});
 // Suprime el clic sintético emitido tras un gesto (evita girar sin querer).
 document.addEventListener('click',e=>{
   if(e.detail>0 && ignoreCardClickTarget && e.target.closest(swipeSelector)===ignoreCardClickTarget){
     e.preventDefault();e.stopImmediatePropagation();
   }
 },true);

 document.addEventListener('click',e=>{
  const font=e.target.closest('[data-library-font]');
  if(font){setFontScale(Number(font.dataset.libraryFont)*.1);return;}
  if(e.target.closest('[data-library-theme]')){
    const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
    applyTheme(next);try{localStorage.setItem(THEME_KEY,next)}catch(_){}return;
  }
  const libArea=e.target.closest('#library-navigation-wrap [data-library-area]');
  if(libArea&&['libraries','video'].includes(libArea.dataset.libraryArea)&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){
    e.preventDefault();
    const target=libArea.dataset.libraryArea==='video'?'video':'general-resources';
    if(location.hash!=='#'+target)history.pushState(null,'',location.href.split('#')[0]+'#'+target);
    go(target==='video'?'video':'home');return;
  }
  const mobileButton=e.target.closest('[data-mobile-nav]');
  if(mobileButton){const action=mobileButton.dataset.mobileNav;
    // Inicio es un enlace real al index.html, no al antiguo modo interno home.
    if(action==='home')return;
    if(action==='index'){toggleMobileIndex();return}
    if(action==='resources'){toggleMobileResources();return}
    closeMobileResources();if(action==='unit')go(activeUnitRoute());else if(action==='progress')go('progress');return;
  }
  if(e.target.closest('#mobile-index-close')){toggleMobileIndex();return}
  if(e.target.closest('#mobile-resources-close')||e.target.closest('#mobile-resources-backdrop')){closeMobileResources(true);return}
  if(e.target.closest('#mobile-font-increase')){setFontScale(.1);return}
  if(e.target.closest('#mobile-font-decrease')){setFontScale(-.1);return}
  if(e.target.closest('#mobile-theme-toggle')){const next=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem(THEME_KEY,next)}catch(_){}return}
  const zoom=e.target.closest('[data-u1-zoom]');if(zoom&&document.querySelector('.u1-book-exercise')&&['task','exam'].includes(ui.mode)){
   u1ExerciseZoom=Number(zoom.dataset.u1Zoom);try{localStorage.setItem(U1_EXERCISE_ZOOM_KEY,String(u1ExerciseZoom))}catch(_){};
   applyU1ExerciseZoom();document.querySelectorAll('[data-u1-zoom]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.u1Zoom)===u1ExerciseZoom)));return;
  }
  const stress=e.target.closest('[data-u1-stress]');if(stress&&ui.mode==='task'&&ui.task==='sb-21-Pronunciation-1'){
    const idx=Number(stress.dataset.u1Stress),syll=Number(stress.dataset.u1Syllable),t=DATA.tasks.find(x=>x.id===ui.task),old=getData(t);
    old.stress||={};old.stress[idx]=syll;state.tasks[t.id]=old;save();
    stress.closest('.u1-stress-options').querySelectorAll('[data-u1-syllable]').forEach(b=>b.setAttribute('aria-pressed',String(b===stress)));
    document.querySelector('.u1-stress-result').textContent='Selección guardada. Puedes cambiarla antes de comprobar.';return;
  }
  if(e.target.closest('#u1-stress-check')&&ui.mode==='task'&&ui.task==='sb-21-Pronunciation-1'){
    const selected=getData(DATA.tasks.find(x=>x.id===ui.task)).stress||{};
    const answered=U1_STRESS.filter((w,i)=>Number.isInteger(selected[i])).length;
    if(answered<8){notify('Marca la sílaba tónica de las ocho palabras antes de comprobar.');return;}
    const hit=U1_STRESS.filter((w,i)=>selected[i]===w.correct).length;
    document.querySelector('.u1-stress-result').textContent=`${hit} de 8 aciertos. Repasa los cambios de acento entre verbo o adjetivo y sustantivo.`;
    U1_STRESS.forEach((w,i)=>document.querySelectorAll(`[data-u1-stress="${i}"]`).forEach(b=>{b.classList.toggle('u1-stress-correct',Number(b.dataset.u1Syllable)===w.correct);b.classList.toggle('u1-stress-wrong',Number(b.dataset.u1Syllable)===selected[i]&&selected[i]!==w.correct)}));return;
  }
  const h=e.target.closest('[data-hint-for]');if(h){const box=document.getElementById('task-hint-'+h.dataset.hintFor);if(box){box.hidden=!box.hidden;h.setAttribute('aria-expanded',String(!box.hidden));h.textContent=box.hidden?'? Ver una pista':'− Ocultar pista';}return;}
  const syn=e.target.closest('[data-syn-word]');if(syn){const a=Number(syn.dataset.synStart),b=Number(syn.dataset.synEnd);const inputs=Array.from(document.querySelectorAll('.synonym-answer')).filter(x=>+x.dataset.q>=a&&+x.dataset.q<b);const word=syn.dataset.synWord;let existing=inputs.find(x=>clean(x.value)===clean(word));if(existing){existing.value='';}else{const slot=inputs.find(x=>!x.value.trim());if(slot)slot.value=word;else{notify('El grupo está completo. Borra una respuesta antes de elegir otra.');return;}}inputs.forEach(x=>x.dispatchEvent(new Event('input',{bubbles:true})));inputs.forEach(x=>x.closest('.formation-entry')?.classList.toggle('answered',Boolean(x.value.trim())));syn.setAttribute('aria-pressed',String(!existing));document.querySelectorAll(`[data-syn-start="${a}"]`).forEach(b=>{const used=inputs.some(x=>clean(x.value)===clean(b.dataset.synWord));b.disabled=used;b.classList.toggle('is-used',used);});draft();return;}

  if(e.target.closest('#theme-toggle')){const next=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem(THEME_KEY,next)}catch(_){}return;}
  if(e.target.closest('#reset-unit')){resetWithConfirmation('unit');return;}
  if(e.target.closest('#reset-course')){resetWithConfirmation('course');return;}
  const sg=e.target.closest('[data-source-grade]');if(sg){gradeSourceSet(sg.dataset.sourceGrade);return;}
  const sr=e.target.closest('[data-source-retry]');if(sr){delete state.grammarSource[sr.dataset.sourceRetry];save();renderGrammarTopic();return;}

  if(e.target.closest('#font-increase')){setFontScale(.1);return;}if(e.target.closest('#font-decrease')){setFontScale(-.1);return;}
  const copyMed=e.target.closest('[data-mediation-copy]');if(copyMed){const m=C1_MEDIATION_PRACTICE.find(x=>x.id===copyMed.dataset.mediationCopy);if(m){const answer=state.mediation?.[m.id]||'';fallbackCopy('Mediación C1 · '+m.title+'\nFUENTE ESPAÑOLA: '+m.source+'\nTAREA: '+m.task+'\nRESPUESTA: '+answer+'\nPor favor, corrige gramática, precisión de mediación, selección de ideas, coherencia y registro C1.');}return;}
  const studyKind=({studyspeaking:'speaking',studyconnectors:'connectors',studyformation:'formation',lexphrasal:'phrasal',lexirregular:'irregular'})[ui.mode];
  if(studyKind){const stu=studyUI(studyKind),it=studyCurrent(studyKind);
   const view=e.target.closest('[data-study-view]');if(view){stu.view=view.dataset.studyView;stu.index=0;stu.selected='';stu.result=null;stu.flipped=false;stu.pairs={};stu.active=0;renderStudyDeck(studyKind);return;}
   if(e.target.closest('#study-flip')||e.target.closest('#study-reveal')){stu.flipped=!stu.flipped;renderStudyDeck(studyKind);document.getElementById('study-flip')?.focus({preventScroll:true});return;}
   const rate=e.target.closest('[data-study-rate]');if(rate){lexMark({id:studyKey(studyKind,it)},rate.dataset.studyRate==='1');studyMove(studyKind,1);return;}
   if(e.target.closest('#study-prev')){studyMove(studyKind,-1);return;}if(e.target.closest('#study-next')){studyMove(studyKind,1);return;}if(e.target.closest('#study-shuffle')){studyShuffle(studyKind);return;}
   if(e.target.closest('#study-audio')){if('speechSynthesis'in window){const utter=new SpeechSynthesisUtterance(it.term);utter.lang='en-GB';utter.rate=.86;speechSynthesis.cancel();speechSynthesis.speak(utter);}else notify('Voz sintética no disponible.');return;}
   const left=e.target.closest('[data-study-left]');if(left){const group=studyMatchCards(studyKind);stu.active=group.findIndex(x=>x.id===left.dataset.studyLeft);renderStudyDeck(studyKind);return;}
   const right=e.target.closest('[data-study-right]');if(right&&!stu.result){const group=studyMatchCards(studyKind),target=group[stu.active];if(target){for(const id of Object.keys(stu.pairs))if(stu.pairs[id]===right.dataset.studyRight)delete stu.pairs[id];stu.pairs[target.id]=right.dataset.studyRight;stu.active=Math.min(group.length-1,group.findIndex(x=>!stu.pairs[x.id])>=0?group.findIndex(x=>!stu.pairs[x.id]):stu.active);renderStudyDeck(studyKind)}return;}
   if(e.target.closest('#study-check')){if(stu.view==='match')studyMatchGrade(studyKind);else if(stu.selected){const sel=studyOptions(studyKind).find(o=>o.id===stu.selected);studyGrade(studyKind,stu.view==='reverse'?sel?.meaning:sel?.term,stu.view==='reverse'?it.meaning:it.term);}return;}
  }
  const gt=e.target.closest('[data-grammar-topic]');if(gt){ui.grammarTopic=gt.dataset.grammarTopic;ui.grammarQuiz={answers:{},graded:false};go('grammartopic');return;}
  if(e.target.closest('#grammar-check')){const g=C1_GRAMMAR_TOPICS.find(x=>x.id===ui.grammarTopic),answers=ui.grammarQuiz?.answers||{};if(!g)return;const questions=grammarAllQuestions(g);if(Object.keys(answers).length!==questions.length){notify('Responde primero a todas las preguntas.');return;}const hit=questions.filter((q,i)=>answers[i]===q.answer).length;ui.grammarQuiz.graded=true;ui.grammarQuiz.score=hit;state.grammarProgress||={};const old=state.grammarProgress[g.id]||{attempts:0};state.grammarProgress[g.id]={correct:hit,total:questions.length,lastCorrect:hit===questions.length,attempts:old.attempts+1,at:iso()};save();renderGrammarTopic();document.querySelector('.grammar-score')?.scrollIntoView({block:'nearest'});return;}
  if(e.target.closest('#grammar-retry')){ui.grammarQuiz={answers:{},graded:false};renderGrammarTopic();return;}
  const due=e.target.closest('[data-study-due]');if(due){const mode={speaking:'studyspeaking',connectors:'studyconnectors',formation:'studyformation',phrasal:'lexphrasal',irregular:'lexirregular'}[due.dataset.studyDue];const st=studyUI(due.dataset.studyDue);st.category='all';st.dueOnly=true;st.dueSnapshot=null;st.index=0;st.view='cards';go(mode);return;}
  if($('#primary-navigation')?.classList.contains('menu-open')&&!e.target.closest('#primary-navigation')&&!e.target.closest('#top-menu-btn'))closePrimaryMenu();
  const flip=e.target.closest('[data-mini-flip]');if(flip){const key=flip.dataset.miniFlip;const cur=ui.extraDeckState[key]||{index:0,flipped:false};ui.extraDeckState[key]={...cur,flipped:!cur.flipped};repaintMiniDeck(key);if(e.detail===0)document.querySelector(`.mini-deck[data-deck-key="${key}"] .mini-card-face`)?.focus({preventScroll:true});return}
  const miniRate=e.target.closest('[data-mini-rate]');if(miniRate){const key=miniRate.dataset.miniDeck;const cur=ui.extraDeckState[key]||{index:0,flipped:false};const c=SUPPLEMENT_DECKS[key].cards[Array.isArray(cur.order)?cur.order[cur.index%SUPPLEMENT_DECKS[key].cards.length]:cur.index%SUPPLEMENT_DECKS[key].cards.length];lexMark({id:'memo-'+key+'-'+c[0]},miniRate.dataset.miniRate==='1');nextMiniDeck(key);return}
  const miniNext=e.target.closest('[data-mini-next]');if(miniNext){nextMiniDeck(miniNext.dataset.miniNext);return}
  const miniPrev=e.target.closest('[data-mini-prev]');if(miniPrev){prevMiniDeck(miniPrev.dataset.miniPrev);return}
  const miniShuffle=e.target.closest('[data-mini-shuffle]');if(miniShuffle){shuffleMiniDeck(miniShuffle.dataset.miniShuffle);return}
  if(e.target.closest('#video-micro-grade')){videoInit();const p=Number(state.video.activePart),q=C1_VIDEO_MICROQUIZ[p];const rec=state.video.microQuiz?.[p]||{answers:{}};if(Object.keys(rec.answers).length!==q.length){notify('Responde a las tres preguntas antes de corregir.');return;}rec.score=q.filter((x,i)=>rec.answers[i]===x.a).length;rec.graded=true;state.video.microQuiz||={};state.video.microQuiz[p]=rec;save();renderVideo();document.querySelector('.video-comprehension')?.scrollIntoView({block:'start'});return;}
  if(e.target.closest('#video-micro-retry')){state.video.microQuiz||={};state.video.microQuiz[Number(state.video.activePart)]={answers:{},graded:false};save();renderVideo();document.querySelector('.video-comprehension')?.scrollIntoView({block:'start'});return;}
  const vp=e.target.closest('[data-video-part]');if(vp){videoAnswersVisible();state.video.activePart=Number(vp.dataset.videoPart);state.video.selectedLeft='1';save();if(audioState.manualUrls.video){URL.revokeObjectURL(audioState.manualUrls.video);delete audioState.manualUrls.video}renderVideo();return}
  const vg=e.target.closest('[data-video-grade]');if(vg){const step=videoData().steps.find(s=>s.id===vg.dataset.videoGrade);if(step)videoGrade(step);return}
  const vphoto=e.target.closest('[data-video-photo]');if(vphoto){const step=videoData().steps.find(x=>x.type==='photomatch');if(!step)return;const key=videoKey(step,vphoto.dataset.videoPhoto);const sel=new Set(Array.isArray(videoValue(key))?videoValue(key):[]);const tag=vphoto.dataset.videoTag;if(sel.has(tag))sel.delete(tag);else sel.add(tag);videoSet(key,[...sel],videoStepId(step));vphoto.classList.toggle('selected',sel.has(tag));vphoto.setAttribute('aria-pressed',String(sel.has(tag)));const parent=vphoto.closest('.ws-photo-choice');const counter=parent?.querySelector('.ws-photo-count');if(counter)counter.textContent=sel.size+' seleccionadas';return}
  const vleft=e.target.closest('[data-video-match-left]');if(vleft){state.video.selectedLeft=vleft.dataset.videoMatchLeft;save();document.querySelectorAll('[data-video-match-left]').forEach(b=>{b.classList.toggle('chosen',b===vleft);b.setAttribute('aria-pressed',String(b===vleft))});const status=$('#video-match-status');if(status)status.textContent='Frase '+state.video.selectedLeft+' seleccionada. Elige la respuesta A–G.';return}
  const vright=e.target.closest('[data-video-match-right]');if(vright){const step=videoData().steps.find(s=>s.type==='match');if(!step)return;const left=state.video.selectedLeft||'1';const chosen=vright.dataset.videoMatchRight;for(const [n] of step.left){if(n!==left&&videoValue(videoKey(step,n))===chosen){videoSet(videoKey(step,n),'',videoStepId(step));const oldLabel=document.querySelector(`[data-video-match-left="${n}"] small`);if(oldLabel)oldLabel.textContent='Selected: —'}}videoSet(videoKey(step,left),chosen,videoStepId(step));const label=document.querySelector(`[data-video-match-left="${left}"] small`);if(label)label.textContent='Selected: '+vright.dataset.videoMatchRight.toUpperCase();const status=$('#video-match-status');if(status)status.textContent='Pareja '+left+' → '+vright.dataset.videoMatchRight.toUpperCase()+' guardada. Selecciona otra frase.';return}
  const vspeed=e.target.closest('[data-video-speed]');if(vspeed){const player=$('#speaking-video');if(player){player.playbackRate=Number(vspeed.dataset.videoSpeed);notify('Velocidad: '+vspeed.dataset.videoSpeed+'×')}return}
  if(e.target.closest('#video-copy-work')){videoCopyAll();return}
  if(e.target.closest('#save-video')){videoAnswersVisible();notify('Worksheet guardado; no afecta a la nota del Review.');return}
  const kind=()=>ui.mode==='lexunit'?'unit':ui.mode==='lexirregular'?'irregular':'phrasal';
  const lt=e.target.closest('[data-lex-tab]');if(lt){ui.lexTab=lt.dataset.lexTab;ui.lexResult=null;ui.lexIndex=0;ui.lexFlip=false;renderLex(kind());return}
  const ld=e.target.closest('[data-lex-direction]');if(ld){ui.lexDirection=ld.dataset.lexDirection;ui.lexFlip=false;renderLex(kind());return}
  if(e.target.closest('#lex-flip')||e.target.closest('#lex-flip-aux')){ui.lexFlip=!ui.lexFlip;renderLex(kind());if(e.detail===0)document.getElementById('lex-flip')?.focus({preventScroll:true});return}
  const rating=e.target.closest('[data-lex-rate]');if(rating){const list=lexSorted(kind());const item=list[ui.lexIndex%list.length];lexMark(item,rating.dataset.lexRate==='1');lexNext();return}
  if(e.target.closest('#lex-prev')){ui.lexIndex=Math.max(0,ui.lexIndex-1);ui.lexFlip=false;ui.lexResult=null;renderLex(ui.mode==='lexunit'?'unit':ui.mode==='lexirregular'?'irregular':'phrasal');document.getElementById('lex-flip')?.focus({preventScroll:true});return;}
  if(e.target.closest('#lex-next')){lexNext();return}
  if(e.target.closest('#lex-reshuffle')){ui.lexRandom=true;ui.lexOrderKey='';ui.lexOrder=null;ui.lexFlip=false;ui.lexResult=null;ui.lexIndex=0;renderLex(kind());return}
  if(e.target.closest('#lex-speak')){if('speechSynthesis'in window){const list=lexSorted(kind());let it=list[ui.lexIndex%list.length];let utter=new SpeechSynthesisUtterance(it.term.replace(/\*/g,''));utter.lang='en-GB';utter.rate=.88;speechSynthesis.cancel();speechSynthesis.speak(utter)}else notify('Este navegador no permite voz sintética.');return}
  const nq=e.target.closest('[data-noun-question]');if(nq){ui.matchActive=Number(nq.dataset.nounQuestion);document.querySelectorAll('[data-noun-question]').forEach(b=>{const active=b===nq;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active))});document.querySelector('#noun-status').textContent=`Frase ${ui.matchActive+1} seleccionada. Elige un sustantivo.`;return}
  const nw=e.target.closest('[data-noun-option]');if(nw){assignNoun(nw.dataset.nounOption);return}
  const q=e.target.closest('[data-pair-question]');if(q){ui.matchActive=Number(q.dataset.pairQuestion);document.querySelectorAll('[data-pair-question]').forEach(b=>{const selected=b===q;b.classList.toggle('is-active',selected);b.setAttribute('aria-pressed',String(selected))});document.querySelector('#pair-status').textContent=`Frase seleccionada: ${ui.matchActive+1}. Elige una continuación.`;return}
  const opt=e.target.closest('[data-pair-option]');if(opt){assignPair(opt.dataset.pairOption);return}
  if(e.target.closest('#inline-vocab-check')){inlineVocabCheck();return}
  if(e.target.closest('#inline-vocab-retry')){const t=DATA.tasks.find(x=>x.id===ui.task);if(t&&state.prep[t.id]){delete state.prep[t.id].done;delete state.prep[t.id].answers;save();renderTask(t.id)}return}
  if(e.target.closest('#jump-original-exercise')){document.querySelector('#original-questions')?.scrollIntoView({behavior:'smooth',block:'start'});return}
  const recall=e.target.closest('[data-recall-task]');if(recall){ui.recallTarget=recall.dataset.recallTask;ui.mode='recall';render();scrollTop();return}
  if(e.target.closest('#recall-check')){gradeRecall();return}
  if(e.target.closest('#recall-reset')){if(state.prep?.[ui.recallTarget]){delete state.prep[ui.recallTarget].recall;save()}renderRecall();return}
  if(e.target.closest('#recall-save-personal')){if(!state.prep[ui.recallTarget])state.prep[ui.recallTarget]={};state.prep[ui.recallTarget].personal=document.querySelector('#recall-personal').value;save();notify('Frase guardada para practicar y corregir con el tutor.');return}
  const prepButton=e.target.closest('[data-prep]');if(prepButton){ui.prepTask=prepButton.dataset.prep;ui.mode='prep';render();scrollTop();return}
  if(e.target.closest('#prep-submit')){checkPrep();return}
  if(e.target.closest('#prep-retry')){delete state.prep[ui.prepTask];save();renderPrep();return}
  const directExam=e.target.closest('[data-exam-start-section]');if(directExam){beginExam(false,Number(directExam.dataset.examStartSection));return}
  if(e.target.closest('#start-exam')){beginExam();return}
  if(e.target.closest('#new-exam')){if(examDraft()&&!confirm('¿Descartar las respuestas del examen en curso?'))return;beginExam(true);return}
  if(e.target.closest('#exam-last-result')){ui.mode='examresult';ui.examReport=true;render();scrollTop();return}
  if(e.target.closest('#copy-review-open')){const at=examLast(),parts=EXAM_SECTIONS.filter(s=>DATA.tasks.find(x=>x.id===s.id)?.kind==='open').map(s=>{const task=DATA.tasks.find(x=>x.id===s.id),answers=at.values[s.id]||{};return task.title+'\n'+task.qs.map((q,i)=>q.prompt+'\n'+(answers[i]||'[sin respuesta]')).join('\n')}).join('\n\n');fallbackCopy(parts);return}
  if(e.target.closest('#exam-solutions')){ui.examReport=!ui.examReport;renderExamResult();return}
  const es=e.target.closest('[data-exam-section]');if(es){moveExam(Number(es.dataset.examSection));return}
  if(e.target.closest('#exam-prev')){moveExam(ui.testSection-1);return}
  if(e.target.closest('#exam-next')){moveExam(ui.testSection+1);return}
  if(e.target.closest('#exam-submit')){submitExam();return}

  const l=e.target.closest('[data-lesson]');if(l){go('lesson',l.dataset.lesson);return}
  const t=e.target.closest('[data-task]');if(t){const item=DATA.tasks.find(x=>x.id===t.dataset.task);go('task',item.lesson,item.id);return}
  const mode=e.target.closest('[data-mode]');if(mode){if(['lexunit','lexphrasal','lexirregular'].includes(mode.dataset.mode)){if(ui.lexKind!==(mode.dataset.mode==='lexunit'?'unit':mode.dataset.mode==='lexirregular'?'irregular':'phrasal'))ui.lexFilter='all';ui.lexIndex=0;ui.lexTab='cards';ui.lexFlip=false;ui.lexResult=null;ui.lexOrder=null;ui.lexOrderKey=''}go(mode.dataset.mode);return}
  if(e.target.closest('#check-task')){grade();return}if(e.target.closest('#clear-task')){resetTask();return}
  if(e.target.closest('#save-open')){saveOpen();return}if(e.target.closest('#copy-open')){copyOpen();return}
  if(e.target.closest('#export-json')){exportJson();return}if(e.target.closest('#import-json')){$('#import-progress').click();return}
  if(e.target.closest('#zoom-page')){const img=$('#book-img');const zoom=img.classList.toggle('zoomed');$('#zoom-page').textContent=zoom?'− Reducir':'＋ Ampliar';$('#zoom-page').setAttribute('aria-pressed',String(zoom));return}
  const pg=e.target.closest('[data-page]');if(pg){ui.page=Number(pg.dataset.page);if(ui.mode==='exam')renderExamSection();else renderTask(ui.task);return}
  if(e.target.closest('#flip-card')||e.target.closest('#show-card')){ui.flipped=!ui.flipped;renderCards();if(e.detail===0)document.getElementById('flip-card')?.focus({preventScroll:true});return}
  if(e.target.closest('#next-card')){ui.cardIndex++;ui.flipped=false;renderCards();return}
  if(e.target.closest('#prev-card')){ui.cardIndex=Math.max(0,ui.cardIndex-1);ui.flipped=false;renderCards();return}
  if(e.target.closest('#shuffle-cards')){const n=deck().length;ui.cardOrder=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[ui.cardOrder[i],ui.cardOrder[j]]=[ui.cardOrder[j],ui.cardOrder[i]];}ui.cardIndex=0;ui.flipped=false;renderCards();return}
  let rt=e.target.closest('[data-rating]');if(rt){rateCard(rt.dataset.rating==='1');return}
  if(e.target.closest('#speak-card')){if('speechSynthesis'in window){const base=deck(),c=ui.cardOrder&&ui.cardOrder.length===base.length?ui.cardOrder.map(i=>base[i]):base,it=c[ui.cardIndex%c.length],utter=new SpeechSynthesisUtterance(it.front);utter.lang='en-GB';utter.rate=.83;window.speechSynthesis.cancel();window.speechSynthesis.speak(utter)}return}
  if(e.target.closest('#restart-game')){startGame();return}let mp=e.target.closest('[data-match]');if(mp){pickMatch(Number(mp.dataset.match));return}
  if(e.target.closest('#side-collapse')){if(window.matchMedia('(max-width:840px)').matches){closeMenu();$('#menu-btn').focus()}else{toggleSidebar();$('#nav-toggle').focus()}return}
  if(e.target.closest('#top-menu-btn')){togglePrimaryMenu();return}
  if(e.target.closest('#nav-toggle')){toggleSidebar();return}
  if(e.target.closest('#menu-btn')){let s=$('#sidebar'),open=!s.classList.contains('open');s.classList.toggle('open',open);s.inert=!open&&document.body.classList.contains('sidebar-collapsed');s.setAttribute('aria-hidden',String(!open&&document.body.classList.contains('sidebar-collapsed')));$('#menu-btn').setAttribute('aria-expanded',String(open));$('#sidebar-mask').hidden=!open;return}
  if(e.target.closest('#sidebar-mask')){closeMenu()}
 });
 document.addEventListener('submit',e=>{if(e.target.id==='general-write-form'){e.preventDefault();const kind=({studyspeaking:'speaking',studyconnectors:'connectors',studyformation:'formation',lexphrasal:'phrasal',lexirregular:'irregular'})[ui.mode];if(kind){const c=studyCurrent(kind),st=studyUI(kind);studyGrade(kind,st.selected,st.view==='context'?studyContext(kind,c).answer:studyAnswer(kind,c));}return;}if(['lex-write-form','lex-context-form','lex-select-form','lex-ircontext-form'].includes(e.target.id)){e.preventDefault();gradeLex(e.target.id==='lex-context-form'?'context':e.target.id==='lex-select-form'?'select':e.target.id==='lex-ircontext-form'?'context':'write')}});
 document.addEventListener('input',e=>{
  if(e.target.matches('.synonym-answer')){
    const i=Number(e.target.dataset.q),group=e.target.closest('.synonym-group');
    if(group){const fields=[...group.querySelectorAll('.synonym-answer')];
      group.querySelectorAll('.synonym-chip').forEach(btn=>{const used=fields.some(inp=>clean(inp.value)===clean(btn.dataset.synWord));btn.disabled=used;btn.classList.toggle('is-used',used);btn.setAttribute('aria-pressed',String(used));});
      e.target.closest('.formation-entry')?.classList.toggle('answered',Boolean(e.target.value.trim()));
    }
  }
  if(e.target.matches('input[data-source-field][type=text]')){if(e.target.hasAttribute('data-source-part')){const inputs=[...e.target.closest('.source-question').querySelectorAll('input[data-source-part]')].sort((a,b)=>Number(a.dataset.sourcePart)-Number(b.dataset.sourcePart));updateSourceAnswer(e.target.dataset.sourceField,e.target.dataset.sourceIndex,inputs.map(x=>x.value.trim()).join('; '));}else updateSourceAnswer(e.target.dataset.sourceField,e.target.dataset.sourceIndex,e.target.value);return;}if(e.target.dataset.mediationAnswer){state.mediation||={};state.mediation[e.target.dataset.mediationAnswer]=e.target.value;save();return;}if(e.target.id==='general-write'){const kind=({studyspeaking:'speaking',studyconnectors:'connectors',studyformation:'formation',lexphrasal:'phrasal',lexirregular:'irregular'})[ui.mode];if(kind)studyUI(kind).selected=e.target.value;}if(e.target.classList.contains('video-answer')){state.video.answers[e.target.dataset.videoAnswer]=e.target.value;if(e.target.dataset.videoStep)videoClearFeedback(e.target.dataset.videoStep);save()}if(e.target.classList.contains('answer')){if(ui.mode==='exam')saveExamDraft();else draft();if(e.target.tagName==='TEXTAREA'){let n=e.target.value.trim()?e.target.value.trim().split(/\s+/).length:0;let a=document.querySelector(`[data-counter="${e.target.dataset.q}"]`);if(a)a.textContent=`${n} palabras`}}});
 document.addEventListener('change',e=>{if(e.target.matches('input[data-source-field][type=radio]')){updateSourceAnswer(e.target.dataset.sourceField,e.target.dataset.sourceIndex,e.target.value);e.target.closest('.source-choices')?.querySelectorAll('.source-choice').forEach(x=>x.classList.toggle('selected',x.contains(e.target)));return;}if(e.target.hasAttribute('data-video-micro')){videoInit();const p=Number(state.video.activePart);state.video.microQuiz||={};const r=state.video.microQuiz[p]||{answers:{},graded:false};r.answers[Number(e.target.dataset.videoMicro)]=Number(e.target.value);r.graded=false;state.video.microQuiz[p]=r;save();return;}if(e.target.hasAttribute('data-grammar-select')){ui.grammarQuiz||={answers:{},graded:false};if(e.target.value==='')delete ui.grammarQuiz.answers[Number(e.target.dataset.grammarSelect)];else ui.grammarQuiz.answers[Number(e.target.dataset.grammarSelect)]=Number(e.target.value);return;}if(e.target.id==='mediation-unit'){ui.mediationUnit=Number(e.target.value);renderMediationHub();return;}if(e.target.id==='grammar-unit'){ui.grammarUnit=e.target.value;renderGrammarHub();return;}if(e.target.name&&e.target.name.startsWith('grammar-q-')){ui.grammarQuiz||={answers:{},graded:false};ui.grammarQuiz.answers[Number(e.target.name.replace('grammar-q-',''))]=Number(e.target.value);return;}if(e.target.id==='general-due-only'){const kind=({studyspeaking:'speaking',studyconnectors:'connectors',studyformation:'formation',lexphrasal:'phrasal',lexirregular:'irregular'})[ui.mode];if(kind){const st=studyUI(kind);st.dueOnly=e.target.checked;st.dueSnapshot=null;st.index=0;st.result=null;renderStudyDeck(kind);return;}}if(e.target.id==='general-category'){
  const kind=({studyspeaking:'speaking',studyconnectors:'connectors',studyformation:'formation',lexphrasal:'phrasal',lexirregular:'irregular'})[ui.mode];
  if(kind){const st=studyUI(kind);st.category=e.target.value;st.index=0;st.flipped=false;st.selected='';st.result=null;renderStudyDeck(kind);return;}}
 if(e.target.name==='general-quiz-choice'){
  const kind=({studyspeaking:'speaking',studyconnectors:'connectors',studyformation:'formation',lexphrasal:'phrasal',lexirregular:'irregular'})[ui.mode];
  if(kind){const st=studyUI(kind);st.selected=e.target.value;document.querySelector('#study-check')?.removeAttribute('disabled');document.querySelectorAll('.general-choice').forEach(label=>label.classList.toggle('chosen',Boolean(label.querySelector('input')?.checked)));return;}}
 if(e.target.classList.contains('video-check')){videoInit();state.video.checks[e.target.dataset.videoCheck]=e.target.checked;save()}if(e.target.dataset.videoChoice){videoSet(e.target.dataset.videoChoice,e.target.value,e.target.dataset.videoStep)}if(e.target.id==='lex-section'){ui.lexFilter=e.target.value;ui.lexOrder=null;ui.lexOrderKey='';ui.lexIndex=0;ui.lexFlip=false;ui.lexResult=null;renderLex(ui.mode==='lexunit'?'unit':ui.mode==='lexirregular'?'irregular':'phrasal');return}if(e.target.id==='lex-random'){ui.lexRandom=e.target.checked;ui.lexOrder=null;ui.lexOrderKey='';ui.lexIndex=0;ui.lexFlip=false;renderLex(ui.mode==='lexunit'?'unit':ui.mode==='lexirregular'?'irregular':'phrasal');return}if(e.target.classList.contains('answer')){if(ui.mode==='exam')saveExamDraft();else draft();}if(e.target.id==='speaking-video-file'&&e.target.files[0]){const player=document.querySelector('#speaking-video');if(player){if(audioState.manualUrls.video)URL.revokeObjectURL(audioState.manualUrls.video);audioState.manualUrls.video=URL.createObjectURL(e.target.files[0]);player.src=audioState.manualUrls.video;player.load()}return}if(e.target.id==='card-deck'){ui.deck=e.target.value;ui.cardIndex=0;ui.cardOrder=null;ui.flipped=false;renderCards()}if(e.target.id==='import-progress'&&e.target.files[0]){importJson(e.target.files[0]);e.target.value=''}if(e.target.classList.contains('audio-file-input')&&e.target.files[0]){const track=e.target.dataset.track;let old=audioState.manualUrls[track];if(old)URL.revokeObjectURL(old);audioState.manualUrls[track]=URL.createObjectURL(e.target.files[0]);const player=document.querySelector(track==='wb1'?'audio[data-wb-track]':`audio[data-sb-track="${track}"]`);if(player){if(track==='wb1')applyWbAudio(player);else applyAudioSource(player,track);}const status=document.querySelector(`[data-audio-status="${track}"]`);if(status)status.textContent='Archivo elegido: '+e.target.files[0].name;}});
 document.addEventListener('keydown',e=>{
  if(e.key==='Tab'&&!$('#mobile-resources').hidden){
    const focusable=[...$('#mobile-resources').querySelectorAll('button:not([disabled])')];
    if(focusable.length){const i=focusable.indexOf(document.activeElement);if(e.shiftKey && (i===0||i<0)){e.preventDefault();focusable.at(-1).focus();return}if(!e.shiftKey&&i===focusable.length-1){e.preventDefault();focusable[0].focus();return}}
  }
  if(e.key==='Escape'){if(!$('#mobile-resources').hidden){closeMobileResources(true);return}if($('#sidebar').classList.contains('open')){closeMenu();document.querySelector('[data-mobile-nav="index"]')?.focus({preventScroll:true});return}closePrimaryMenu();return;}
  const target=e.target,typing=target.matches('textarea, input:not([type=radio]):not([type=checkbox]), select, [contenteditable=true]');
  if(typing||e.altKey||e.ctrlKey||e.metaKey)return;
  if((e.key==='Enter'||e.key===' ')&&target.matches('button[data-mini-flip],button#flip-card,button#study-flip,button#study-reveal')){e.preventDefault();target.click();return;}
  if(e.key==='Enter'&&target.matches('input[type=radio]')){e.preventDefault();target.checked=true;target.dispatchEvent(new Event('change',{bubbles:true}));return;}
  const isDeck={studyspeaking:'speaking',studyconnectors:'connectors',studyformation:'formation',lexphrasal:'phrasal',lexirregular:'irregular'}[ui.mode];
  if((e.key==='Enter'||e.key===' ')&&target.matches('#lex-flip')){e.preventDefault();target.click();document.getElementById('lex-flip')?.focus({preventScroll:true});return;}
  if((e.key==='Enter'||e.key===' ')&&target.matches('.mini-card-face')){e.preventDefault();target.click();return;}
  if(['ArrowLeft','ArrowRight'].includes(e.key)&&['lexunit','lexphrasal','lexirregular'].includes(ui.mode) && (target.closest('.lex-study-card')||target.id==='view'||target===document.body)){
    e.preventDefault();if(e.key==='ArrowRight')lexNext();else{ui.lexIndex=Math.max(0,ui.lexIndex-1);ui.lexFlip=false;ui.lexResult=null;renderLex(ui.mode==='lexunit'?'unit':ui.mode==='lexirregular'?'irregular':'phrasal');}
    document.getElementById('lex-flip')?.focus({preventScroll:true});return;
  }
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
    const mini=target.closest('.mini-deck');if(mini){e.preventDefault();const key=mini.dataset.deckKey;if(e.key==='ArrowRight')nextMiniDeck(key);else prevMiniDeck(key);document.querySelector(`.mini-deck[data-deck-key="${key}"] .mini-card-face`)?.focus({preventScroll:true});return;}
    if(isDeck&&!target.closest('.academy-match')&&(target.closest('.general-study-card,.general-flashcard,.study-top-toolbar,.general-study-actions')||target.id==='view'||target===document.body)){e.preventDefault();studyMove(isDeck,e.key==='ArrowRight'?1:-1);document.getElementById('study-flip')?.focus({preventScroll:true});return;}
    if(ui.mode==='cards'&&(target.closest('.flashcard,.study-top-toolbar,.actions,.card')||target.id==='view'||target===document.body)){e.preventDefault();ui.cardIndex=Math.max(0,ui.cardIndex+(e.key==='ArrowRight'?1:-1));ui.flipped=false;renderCards();document.getElementById('flip-card')?.focus({preventScroll:true});return;}
  }
  if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)&&target.matches('button.match-select, button.matching-left-btn, button.matching-right-btn, button[data-study-left], button[data-study-right], button[data-video-match-left], button[data-video-match-right]')){
    const selector='button.match-select, button.matching-left-btn, button.matching-right-btn, button[data-study-left], button[data-study-right], button[data-video-match-left], button[data-video-match-right]';const container=target.parentElement;const group=[...container.querySelectorAll(selector)].filter(b=>!b.disabled);const i=group.indexOf(target);if(i>=0&&group.length){e.preventDefault();group[(i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+group.length)%group.length].focus();}
  }
 });
 // Enlaces compartidos desde el selector móvil y otras unidades.
 const mobileDeepLink=location.hash.replace(/^#/, '');
 if(!mobileDeepLink||mobileDeepLink==='unit1')ui.mode='unit1';
 else if(mobileDeepLink==='general-resources')ui.mode='home';
 else if(mobileDeepLink==='home'){location.replace(new URL('index.html',document.baseURI).href);return;}
 else if(mobileDeepLink==='lexunit')ui.mode='lexunit';
 else if(mobileDeepLink==='progress')ui.mode='progress';
 else if(mobileDeepLink==='video')ui.mode='video';
 else if(['help','audios'].includes(mobileDeepLink))ui.mode=mobileDeepLink;
 else if(/^grammar-u(?:[1-9]|1[0-2])$/.test(mobileDeepLink)){location.replace(new URL('compartido/estudio.html?unit='+mobileDeepLink.slice(9)+'&tab=grammar',document.baseURI).href);return;}
 else if(mobileDeepLink.startsWith('grammar-')&&C1_GRAMMAR_TOPICS.some(g=>g.id===mobileDeepLink.slice(8))){const g=C1_GRAMMAR_TOPICS.find(g=>g.id===mobileDeepLink.slice(8));location.replace(new URL('compartido/estudio.html?unit='+g.unit+'&tab=grammar#grammar-'+g.id,document.baseURI).href);return;}
 window.addEventListener('hashchange',()=>{
   const target=location.hash.replace(/^#/, '');
   if(target==='progress')go('progress');
   else if(target==='unit1'||!target)go('unit1');
   else if(target==='lexunit')go('lexunit');
   else if(target==='video')go('video');
   else if(['help','audios'].includes(target))go(target);
   else if(target==='home')location.assign(new URL('index.html',document.baseURI).href);
   else if(target==='general-resources'){go('home');}
   else if(/^grammar-u(?:[1-9]|1[0-2])$/.test(target)){location.assign(new URL('compartido/estudio.html?unit='+target.slice(9)+'&tab=grammar',document.baseURI).href);}
   else if(target.startsWith('grammar-')&&C1_GRAMMAR_TOPICS.some(g=>g.id===target.slice(8))){const g=C1_GRAMMAR_TOPICS.find(g=>g.id===target.slice(8));location.assign(new URL('compartido/estudio.html?unit='+g.unit+'&tab=grammar#grammar-'+g.id,document.baseURI).href);}
 });
 initFontScale();
 initTheme();
 restoreSidebar();
 window.matchMedia('(max-width:840px)').addEventListener('change',()=>{closeMobileResources();closeMenu();if(window.innerWidth>840){const side=$('#sidebar');if(!document.body.classList.contains('sidebar-collapsed')){side.inert=false;side.removeAttribute('aria-hidden')}}syncMobileNavigation()});
 render();
 if(mobileDeepLink==='general-resources')window.scrollTo(0,0);
})();
