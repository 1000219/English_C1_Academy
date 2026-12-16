/* English C1 Academy v4.59 — una navegación móvil para todo el curso. */
(()=>{
 'use strict';
 const doc=document,body=doc.body;
 const catalog=window.C1_UNIT_CATALOG||[];
 const viewport=window.matchMedia('(max-width:840px)');
 const icons={
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  unit:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16m-5-12h2m6 0h2"/>',
  index:'<path d="M4 6h2M10 6h10M4 12h2m4 0h10M4 18h2m4 0h10"/>',
  resources:'<rect x="3" y="5" width="8" height="7" rx="1"/><rect x="13" y="5" width="8" height="7" rx="1"/><rect x="3" y="14" width="8" height="5" rx="1"/><rect x="13" y="14" width="8" height="5" rx="1"/>',
  progress:'<path d="M4 20V11m6 9V4m6 16v-7m6 7H2"/>',
  exam:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 9 1 1 2-2m-3 7 1 1 2-2m2-5h3m-3 6h3"/>',
  video:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
  external:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'
 };
 const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+icons[k]+'</svg>';
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 if(body.classList.contains('academy-home-page')){
  const bar=doc.createElement('nav');bar.className='academy-five-nav academy-home-bottom';bar.setAttribute('aria-label','Secciones de la página de inicio');
  const pages=[
   ['unit','Unidades','Las 12 unidades','#unidades'],
   ['exam','Exámenes','Exámenes y modelos C1','#examenes'],
   ['resources','Bibliotecas','Bibliotecas y práctica','#bibliotecas'],
   ['video','Vídeos','Vídeos originales del libro','unidades/01/unit1.html#video'],
   ['external','Recursos externos','Recursos externos','#recursos-externos']
  ];
  bar.innerHTML=pages.map(([icon,label,name,href])=>'<a href="'+href+'" aria-label="'+name+'">'+svg(icon)+'<span>'+label+'</span></a>').join('');
  body.append(bar);
  const mark=()=>{bar.querySelectorAll('a').forEach(a=>{const current=a.getAttribute('href')===(location.hash||'#unidades');a.classList.toggle('active',current);if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');})};
  mark();window.addEventListener('hashchange',mark);
  return;
 }
 if(catalog.length!==12)return;
 const page=location.pathname.split('/').pop();
 const mainMatch=page.match(/^unit([1-9]|1[0-2])\.html$/);
 const mainUnit=mainMatch?Number(mainMatch[1]):null;
 const progressURL=n=>catalog[n-1].href.split('#')[0]+'#progress';
 const study=(n,tab)=>'compartido/estudio.html?unit='+n+'&tab='+tab;
 let context={unit:mainUnit,area:'exercises',side:!mainUnit,label:'Clases y ejercicios'};
 let bar=doc.getElementById('mobile-bottom-nav');
 if(!bar){bar=doc.createElement('nav');bar.id='mobile-bottom-nav';body.append(bar);}
 bar.className='mobile-bottom-nav academy-five-nav';bar.setAttribute('aria-label','Navegación principal móvil');
 bar.innerHTML=
  '<a href="index.html" data-mobile-nav="home" aria-label="Inicio">'+svg('home')+'<span>Inicio</span></a>'+
  '<button type="button" data-mobile-nav="unit" aria-label="Seleccionar unidad del curso" aria-controls="mobile-unit-picker" aria-expanded="false">'+svg('unit')+'<span id="mobile-unit-label">Unidades</span></button>'+
  '<button type="button" id="mobile-open-index" data-mobile-nav="index" aria-label="Índice" aria-controls="sidebar" aria-expanded="false">'+svg('index')+'<span>Índice</span></button>'+
  '<button type="button" id="mobile-resources-trigger" data-mobile-nav="resources" aria-label="Recursos" aria-controls="mobile-resources" aria-expanded="false">'+svg('resources')+'<span>Recursos</span></button>'+
  '<button type="button" id="mobile-progress" data-mobile-nav="progress" aria-label="Progreso">'+svg('progress')+'<span>Progreso</span></button>';
 const $=id=>doc.getElementById(id);
 function ensurePanel(id,cls,title,content){
  let panel=$(id);
  if(!panel){panel=doc.createElement('section');panel.id=id;body.append(panel);}
  panel.className=cls+' academy-mobile-panel';panel.hidden=true;
  panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby',id+'-title');
  panel.innerHTML='<div class="mobile-panel-title"><h2 id="'+id+'-title">'+title+'</h2><button type="button" id="'+id+'-close" aria-label="Cerrar panel">✕</button></div>'+content;
  let backdrop=$(id+'-backdrop');
  if(!backdrop){backdrop=doc.createElement('div');backdrop.id=id+'-backdrop';body.append(backdrop);}
  backdrop.className=cls.replace(/-panel$/,'')+'-backdrop academy-mobile-backdrop';backdrop.hidden=true;
  return {panel,backdrop};
 }
 const picker=ensurePanel('mobile-unit-picker','mobile-unit-picker','Elegir unidad','<p class="mobile-picker-intro">Elige la unidad que quieras estudiar.</p><div id="mobile-unit-list" class="mobile-unit-list"></div>');
 const resources=ensurePanel('mobile-resources','mobile-resources-panel','Recursos','<p id="mobile-resources-intro">Elige qué quieres practicar.</p><div class="mobile-resource-list"></div><div class="mobile-accessibility" role="group" aria-label="Ajustes de lectura"><strong>Lectura</strong><button type="button" id="mobile-font-decrease" aria-label="Reducir tamaño de letra">A−</button><button type="button" id="mobile-font-increase" aria-label="Aumentar tamaño de letra">A+</button><button type="button" id="mobile-theme-toggle" aria-label="Cambiar entre modo claro y oscuro" aria-pressed="false">☾</button></div>');
 const direct=()=>mainUnit!==null&&!context.side;
 const getTrigger=k=>bar.querySelector('[data-mobile-nav="'+k+'"]');
 const resourceLink=([label,href])=>'<a href="'+esc(href)+'">'+esc(label)+'<span aria-hidden="true">›</span></a>';
 const globalResources=[
  ['Mi vocabulario personal','compartido/mi-vocabulario.html'],
  ['Añadir palabra de cualquier entorno','compartido/mi-vocabulario.html?add=1'],
  ['Bibliotecas completas','unidades/01/unit1.html#general-resources'],
  ['Bibliotecas de vocabulario','compartido/vocab-c1.html'],
  ['Collocation revision · todas las unidades','compartido/collocations.html?unit=all'],
  ['Shadowing general','compartido/estudio.html?unit=1&tab=shadow&general=1'],
  ['Vídeos originales del libro','unidades/01/unit1.html#video'],
  ['Exámenes y modelos C1','index.html#examenes'],
  ['Recursos externos','index.html#recursos-externos'],
  ['Ayuda · cómo estudiar','unidades/01/unit1.html#help']
 ];
 function renderResources(){
  const n=context.unit;
  $('mobile-resources-title').textContent=n?'Recursos · Unit '+n:'Recursos de todo el curso';
  $('mobile-resources-intro').textContent=n?'Practica los contenidos de '+catalog[n-1].title+'.':'Elige qué quieres practicar.';
  const unitLinks=n?[
   ['Mi vocabulario · Unit '+n,'compartido/mi-vocabulario.html?unit='+n],
   ['Tarjetas y vocabulario · Unit '+n,catalog[n-1].vocabulary],
   ...(n===1?[['Práctica de vocabulario de la unidad','unidades/01/unit1.html#lexunit']]:n===2?[['Práctica de vocabulario de la unidad','unidades/02/unit2.html#cards']]:[]),
   ['Profesor de Grammar',study(n,'grammar')],
   ['Ready for Writing',study(n,'writing')],
   ['Shadowing · Listening y Grammar',study(n,'shadow')],
   ['Vocabulary lab',study(n,'vocab')],
   ['Speaking lab',study(n,'speaking')],
   ['Collocation revision · Unit '+n,'compartido/collocations.html?unit='+n],
   ['Vídeos del libro · Speaking','unidades/01/unit1.html?from='+n+'#video'],
   ['Mi progreso · Unit '+n,progressURL(n)]
  ]:[];
  resources.panel.querySelector('.mobile-resource-list').innerHTML=unitLinks.map(resourceLink).join('')+(n?'<h3>Recursos de todo el curso</h3>':'')+globalResources.map(resourceLink).join('');
 }
 function renderPicker(mode){
  $('mobile-unit-picker-title').textContent=mode==='progress'?'Progreso por unidad':'Elegir unidad';
  picker.panel.querySelector('.mobile-picker-intro').textContent=mode==='progress'?'Selecciona una unidad para ver sus resultados guardados.':'Elige la unidad que quieras estudiar.';
  $('mobile-unit-list').innerHTML=catalog.map(u=>'<a class="unit-picker-link" href="'+esc(mode==='progress'?progressURL(u.number):u.href)+'"'+(u.number===context.unit&&mode!=='progress'?' aria-current="page"':'')+'><span class="unit-picker-number">'+String(u.number).padStart(2,'0')+'</span><span class="unit-picker-name"><strong>'+esc(u.title)+'</strong><small>'+(mode==='progress'?'Ver progreso':'Abrir unidad')+'</small></span><span class="unit-picker-action" aria-hidden="true">→</span></a>').join('')+(mode==='progress'?'<a class="unit-picker-link" href="compartido/exam-practice.html"><span class="unit-picker-name"><strong>Exam Practice · C1</strong><small>Progreso de exámenes</small></span></a>':'');
 }
 let opened=null,trigger=null,changedInert=[];
 function closePanel(restore=true){
  if(!opened)return;
  opened.panel.hidden=true;opened.backdrop.hidden=true;
  changedInert.forEach(e=>e.inert=false);changedInert=[];
  body.classList.remove('academy-mobile-panel-open','mobile-resources-open','mobile-unit-picker-open');
  if(trigger?.hasAttribute('aria-controls'))trigger.setAttribute('aria-expanded','false');
  if(restore)trigger?.focus({preventScroll:true});
  opened=null;trigger=null;
 }
 function closeSidebar(){
  if($('sidebar')?.classList.contains('open'))$('mobile-index-close')?.click();
 }
 function openPanel(which,k){
  if(opened===which&&trigger===getTrigger(k)){closePanel();return;}
  closePanel(false);closeSidebar();
  if(which===picker)renderPicker(k);else renderResources();
  opened=which;trigger=getTrigger(k);
  which.panel.hidden=false;which.backdrop.hidden=false;
  trigger.setAttribute('aria-expanded','true');
  body.classList.add('academy-mobile-panel-open',which===picker?'mobile-unit-picker-open':'mobile-resources-open');
  for(const e of body.children){
   if(e!==which.panel&&e!==which.backdrop&&!e.inert){e.inert=true;changedInert.push(e);}
  }
  which.panel.querySelector('button').focus({preventScroll:true});
 }
 function sync(){
  const index=getTrigger('index');
  index.setAttribute('aria-controls',direct()?'sidebar':'academy-context-menu');
  index.setAttribute('aria-expanded',String(direct()?$('sidebar')?.classList.contains('open')||false:$('academy-context-menu')?.open||false));
  const p=getTrigger('progress');
  p.setAttribute('aria-label',context.unit?'Progreso de Unit '+context.unit:'Progreso por unidad');
  if(!context.unit){p.setAttribute('aria-controls','mobile-unit-picker');p.setAttribute('aria-expanded',String(opened===picker&&trigger===p));}else{p.removeAttribute('aria-controls');p.removeAttribute('aria-expanded');}
  const r=getTrigger('resources');r.setAttribute('aria-label',context.unit?'Recursos de Unit '+context.unit:'Recursos de todo el curso');
  const active=context.label?.startsWith('Mi progreso')?'progress':context.side?'resources':context.label==='Vocabulario de la unidad'?'resources':'unit';
  bar.querySelectorAll('[data-mobile-nav]').forEach(e=>{
   const current=e.dataset.mobileNav===active;
   e.classList.toggle('active',current);
   if(current)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current');
  });
 }
 // API compartida: el contexto procede de la vista real, no del número del archivo
 // que aloja los recursos generales y los vídeos.
 window.C1MobileNavigation={setContext(next){context=next;sync();},sync};
 sync();
 doc.addEventListener('click',e=>{
  const action=e.target.closest('#mobile-bottom-nav [data-mobile-nav]');
  if(action){
   const k=action.dataset.mobileNav;
   if(k==='home')return;
   if(k==='index'&&direct()){
    closePanel(false);
    // El enrutador original conserva su índice y los ejercicios de la unidad.
    return;
   }
   e.preventDefault();e.stopImmediatePropagation();
   if(k==='unit')openPanel(picker,k);
   else if(k==='resources')openPanel(resources,k);
   else if(k==='index'){
    const details=$('academy-context-menu');if(details){details.open=!details.open;sync();if(details.open){const summary=details.querySelector('summary');summary.scrollIntoView({block:'start'});summary.focus({preventScroll:true});}}
   }else if(k==='progress'){
    closePanel(false);closeSidebar();
    if(direct()){$('global-progress')?.click();const h=doc.querySelector('#view h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
    else if(context.unit)location.assign(new URL(progressURL(context.unit),doc.baseURI).href);
    else openPanel(picker,k);
   }
   return;
  }
  if(opened&&(e.target===opened.backdrop||e.target.closest('#mobile-unit-picker-close,#mobile-resources-close'))){e.preventDefault();e.stopImmediatePropagation();closePanel();return;}
  if(opened&&e.target.closest('.academy-mobile-panel a[href]')){closePanel(false);return;}
  const reading=e.target.closest('#mobile-font-decrease,#mobile-font-increase,#mobile-theme-toggle');
  if(reading&&opened===resources){
   e.preventDefault();e.stopImmediatePropagation();
   const target=reading.id.replace('mobile-','');
   const native=$(target)||doc.querySelector(target==='theme-toggle'?'[data-library-theme]':'[data-library-font="'+(target==='font-increase'?'1':'-1')+'"]');
   native?.click();return;
  }
 },true);
 doc.addEventListener('keydown',e=>{
  if(opened){
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closePanel();return;}
   if(e.key==='Tab'){
    e.stopImmediatePropagation();
    const items=[...opened.panel.querySelectorAll('button:not([disabled]),a[href]')].filter(el=>el.getClientRects().length);
    const i=items.indexOf(doc.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();e.stopImmediatePropagation();items.at(-1)?.focus();}
    else if(!e.shiftKey&&i===items.length-1){e.preventDefault();e.stopImmediatePropagation();items[0]?.focus();}
   }
  }else if(e.key==='Escape'&&$('sidebar')?.classList.contains('open')){e.preventDefault();e.stopImmediatePropagation();closeSidebar();getTrigger('index').focus();}
 },true);
 viewport.addEventListener('change',()=>{if(!viewport.matches)closePanel(false);});
 const theme=()=>{const b=$('mobile-theme-toggle'),dark=doc.documentElement.dataset.theme==='dark';b.textContent=dark?'☀':'☾';b.setAttribute('aria-pressed',String(dark));};
 theme();new MutationObserver(theme).observe(doc.documentElement,{attributes:true,attributeFilter:['data-theme']});
 // Los enrutadores U1/U2 también sincronizan su barra durante el renderizado.
 // El contexto actual es la fuente definitiva para las cinco opciones.
 if($('sidebar'))new MutationObserver(sync).observe($('sidebar'),{attributes:true,attributeFilter:['class']});
})();
