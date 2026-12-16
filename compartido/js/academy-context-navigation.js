/* English C1 Academy · navegación contextual común. Sin dependencias externas. */
(() => {
  'use strict';
  const catalog = Array.isArray(window.C1_UNIT_CATALOG) ? window.C1_UNIT_CATALOG : [];
  if (catalog.length !== 12) return;
  const url = new URL(location.href);
  const params = url.searchParams;
  const page = url.pathname.split('/').pop();
  const match = page.match(/^unit(1[0-2]|[1-9])(-resources)?\.html$/);
  const validUnit = value => {
    const n = Number(value);
    return Number.isInteger(n) && n >= 1 && n <= 12 ? n : null;
  };
  const courseUnit = match ? validUnit(match[1]) : null;
  const unitTitle = n => 'Unit ' + n + ' · ' + catalog[n - 1].title;
  const unitURL = n => catalog[n - 1].href;
  const resourcesURL = n => catalog[n - 1].vocabulary;
  const studyURL = (n, tab) => 'compartido/estudio.html?unit=' + n + '&tab=' + tab;
  const globalLinks = [
    ['personal-vocab','Mi vocabulario personal','compartido/mi-vocabulario.html'],
    ['libraries','Bibliotecas completas','unidades/01/unit1.html#general-resources'],
    ['collocations','Collocation revision','compartido/collocations.html?unit=all'],
    ['vocab','Bibliotecas de vocabulario','compartido/vocab-c1.html'],
    ['video','Vídeos del libro · Speaking','unidades/01/unit1.html#video'],
    ['grammar','Profesor de Grammar','compartido/estudio.html?unit=1&tab=grammar&origin=library'],
    ['writing','Ready for Writing','compartido/estudio.html?unit=1&tab=writing&origin=library'],
    ['shadow','Shadowing general','compartido/estudio.html?unit=1&tab=shadow&general=1'],
    ['exam','Exam Practice · C1','compartido/exam-practice.html'],
    ['external','Recursos externos','index.html#recursos-externos'],
    ['help','Ayuda · cómo estudiar','unidades/01/unit1.html#help']
  ];
  const areas = {grammar:'Profesor de Grammar',writing:'Ready for Writing',vocab:'Vocabulary lab',shadow:'Shadowing · Listening y Grammar',speaking:'Speaking lab'};
  const node = (tag, cls, text) => {
    const e = document.createElement(tag); if (cls) e.className = cls;
    if (text) e.textContent = text; return e;
  };
  const link = (text, href, current=false) => {
    const a = node('a','',text); a.href = href;
    if (current) a.setAttribute('aria-current','page');
    return a;
  };
  const main = document.querySelector('main');
  if (!main) return;

  // Deja el progreso y el contenido de cada aplicación en sus nodos originales.
  const crumb = node('nav','academy-context-crumb');
  crumb.setAttribute('aria-label','Dónde estás');
  const frame = node('div','academy-context-frame');
  const rail = node('aside','academy-context-rail');
  rail.setAttribute('aria-label','Navegación de estudio');
  const details = node('details','academy-context-menu');
  const summary = node('summary','academy-context-summary');
  const menu = node('nav','academy-context-menu-links');
  details.append(summary,menu); rail.append(details);
  const mobile = window.matchMedia('(max-width:840px)');
  const updateOpen = () => { details.open = !mobile.matches; };
  updateOpen(); mobile.addEventListener('change',updateOpen);
  const unitMain = !!(courseUnit && !match[2]);
  const unit1 = unitMain && courseUnit === 1;
  let key = '';
  let returnLink = null;
  const brandMarkup = () => {
    const badge = node('span','academy-context-badge','C1');
    badge.setAttribute('aria-hidden','true');
    return [badge,node('span','academy-context-brand-text','English C1 Academy')];
  };
  function decorateHeader(header) {
    if (!header) return;
    header.classList.add('academy-context-header');
    const brand=header.querySelector('a[href="index.html"]');
    if(brand) {
      brand.classList.add('academy-context-brand');
      brand.setAttribute('aria-label','English C1 Academy · Inicio');
      brand.replaceChildren(...brandMarkup());
    }
  }
  details.id='academy-context-menu';
  details.addEventListener('toggle',()=>window.C1MobileNavigation?.sync());


  if (unitMain) {
    const masthead=node('header','academy-mobile-masthead academy-context-header');
    const brand=link('','index.html');brand.className='academy-context-brand';brand.setAttribute('aria-label','English C1 Academy · Inicio');
    brand.append(...brandMarkup());
    const reading=node('div','academy-reading-tools');reading.setAttribute('role','group');reading.setAttribute('aria-label','Ajustes de lectura');
    const proxy=(label,text,target)=>{
      const b=node('button','',text);b.type='button';b.setAttribute('aria-label',label);
      b.addEventListener('click',()=>document.getElementById(target)?.click());
      return b;
    };
    const theme=proxy('Activar modo oscuro','☾','theme-toggle');
    const sync=()=>{const dark=document.documentElement.dataset.theme==='dark';theme.textContent=dark?'☀':'☾';theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');};
    sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    reading.append(proxy('Reducir tamaño de letra','A−','font-decrease'),proxy('Aumentar tamaño de letra','A+','font-increase'),theme);
    masthead.append(brand,reading);
    main.prepend(crumb);main.prepend(masthead);
    if(unit1)decorateHeader(document.querySelector('#library-header-wrap header'));
    const sidebar=document.getElementById('sidebar');
    if(sidebar) {
      const shared=node('nav','academy-sidebar-general');
      shared.setAttribute('aria-label','Recursos de todo el curso');
      const h=node('h2','','Curso completo');
      shared.append(h,link('Mi vocabulario personal','compartido/mi-vocabulario.html?unit='+courseUnit),link('Bibliotecas y práctica general C1','index.html#bibliotecas'),link('Exámenes y modelos C1','index.html#examenes'),link('Las 12 unidades','index.html#unidades'));
      sidebar.append(shared);
    }
    if (unit1) {
      // La Unit 1 también aloja bibliotecas y vídeos compartidos.
      const view = document.getElementById('view');
      if (view) { main.insertBefore(frame,view); frame.append(rail,view); }
    }
  } else {
    main.parentNode.insertBefore(frame,main);
    frame.append(crumb,rail,main);
    frame.classList.add('academy-context-secondary');
    document.body.classList.add('academy-context-enhanced');
    // Misma identificación de la aplicación en las vistas de recursos.
    const header = document.querySelector('header');
    if (header) {
      decorateHeader(header);
      returnLink = header.querySelector('#back-unit, .header-back, a[href^="unidades/"], a[href="index.html#bibliotecas"]');
    }
  }

  function render(context) {
    const {unit,area,label,side=true,section=''} = context;
    const next = [unit,area,label,side,section].join('|');
    window.C1MobileNavigation?.setContext({...context,side});
    window.C1PersonalVocab?.setContext({...context,side});
    if (next === key) return; key = next;
    const list = node('ol');
    const item = (content) => {const li=node('li');li.append(content);list.append(li);};
    item(link('Inicio','index.html'));
    if (unit) item(link(unitTitle(unit),unitURL(unit)));
    else item(link(section==='exam'?'Exámenes y modelos C1':'Bibliotecas y práctica general C1',section==='exam'?'index.html#examenes':'index.html#bibliotecas'));
    const current = node('span','academy-context-current',label);
    current.setAttribute('aria-current','page'); item(current);
    const children=[list];
    if (unit) {
      // Cambio explícito de unidad: mantiene Grammar, Writing, Shadowing,
      // tarjetas o ejercicios, según el área que se esté estudiando.
      const form=node('form','academy-context-unit-switch');
      const label=node('label','','Cambiar unidad');
      label.htmlFor='academy-context-unit';
      const selector=node('select');selector.id='academy-context-unit';
      catalog.forEach(u=>{
        const option=node('option','','Unit '+u.number+' · '+u.title);
        option.value=String(u.number);option.selected=u.number===unit;
        selector.append(option);
      });
      const submit=node('button','','Ir');submit.type='submit';
      form.append(label,selector,submit);
      form.addEventListener('submit',e=>{
        e.preventDefault();
        const n=validUnit(selector.value);
        if (!n||n===unit) return;
        const href=area==='resources'?resourcesURL(n):
          area==='collocations'?'compartido/collocations.html?unit='+n:
          area==='video'?'unidades/01/unit1.html?from='+n+'#video':
          Object.hasOwn(areas,area)?studyURL(n,area):unitURL(n);
        location.assign(new URL(href,document.baseURI).href);
      });
      children.push(form);
    }
    crumb.replaceChildren(...children);
    document.body.classList.toggle('academy-context-has-unit',!!unit);
    if (unit && returnLink) {
      returnLink.href=unitURL(unit); returnLink.textContent='← Volver a Unit '+unit;
    } else if (returnLink && !unit) {
      returnLink.href=section==='exam'?'index.html#examenes':'index.html#bibliotecas';
      returnLink.textContent=section==='exam'?'← Exámenes y modelos C1':'← Bibliotecas y práctica general C1';
    }
    if (unitMain) {
      const currentRail = unit1 && side;
      if (unit1) { rail.hidden=!currentRail; frame.classList.toggle('academy-context-secondary',currentRail); frame.classList.toggle('academy-context-inline',!currentRail); main.classList.toggle('academy-context-wide',currentRail); }
      if (!currentRail) return;
      document.body.classList.add('academy-context-enhanced');
    }
    summary.textContent=unit?'Navegación de Unit '+unit:'Navegación general C1';
    menu.setAttribute('aria-label',summary.textContent);
    const heading=node('div','academy-context-rail-title',unit?unitTitle(unit):'Bibliotecas y práctica general C1');
    const railBrand=link('','index.html');railBrand.className='academy-rail-brand';railBrand.append(...brandMarkup());
    const items = unit ? [
      ['exercises','Clases y ejercicios',unitURL(unit)],
      ['resources','Tarjetas y recursos',resourcesURL(unit)],
      ['personal-vocab','Mi vocabulario personal','compartido/mi-vocabulario.html?unit='+unit],
      ['progress','Mi progreso · Unit '+unit,unitURL(unit).split('#')[0]+'#progress'],
      ...Object.entries(areas).map(([k,v])=>[k,v,studyURL(unit,k)]),
      ['collocations','Collocation revision', 'compartido/collocations.html?unit='+unit],
      ['video','Vídeos del libro · Speaking','unidades/01/unit1.html?from='+unit+'#video']
    ] : globalLinks;
    const elements = [railBrand,heading,...items.map(([id,text,href])=>link(text,href,id===area))];
    if(['audios','check-audio','status'].includes(area))elements.push(node('div','academy-context-rail-separator','Comprobaciones'),link('Guía de audios','unidades/01/unit1.html#audios',area==='audios'),link('Comprobar audios','compartido/comprobar-audios.html',area==='check-audio'),link('Estado de contenidos','compartido/estado-revision.html',area==='status'));
    if (unit) elements.push(node('div','academy-context-rail-separator','Recursos de todo el curso'),link('Bibliotecas y práctica general C1','index.html#bibliotecas'),link('Exámenes y modelos C1','index.html#examenes'));
    else elements.push(node('div','academy-context-rail-separator','Curso completo'),link('Las 12 unidades','index.html#unidades'));
    menu.replaceChildren(...elements);
  }

  function setUnit1Mode(mode) {
    if (!unit1) return;
    if (mode === 'video') {
      render({unit:validUnit(params.get('from')),area:'video',label:'Vídeos del libro · Speaking',side:true}); return;
    }
    const general = {home:'Bibliotecas completas',studyspeaking:'Expresiones Speaking C1',studyconnectors:'Conectores esenciales',studyformation:'Word formation',lexphrasal:'Phrasal verbs',lexirregular:'Irregular verbs',grammarhub:'Grammar C1 · fichas de repaso',grammartopic:'Grammar C1 · ficha de tema',help:'Ayuda · cómo estudiar',audios:'Audio y vídeo · guía de recursos'};
    if (mode in general) {
      render({unit:null,area:mode.startsWith('grammar')?'grammar':mode==='help'?'help':mode==='audios'?'audios':'libraries',label:general[mode],side:true}); return;
    }
    render({unit:1,area:'exercises',label:mode==='progress'?'Mi progreso':mode==='lexunit'?'Vocabulario de la unidad':mode==='game'?'Práctica de vocabulario':'Clases y ejercicios',side:false});
  }
  window.C1Navigation={setUnit1Mode};
  if (unitMain) {
    if (unit1) setUnit1Mode(url.hash==='#video'?'video':url.hash==='#general-resources'?'home':url.hash==='#progress'?'progress':'unit1');
    else {
      const view=document.getElementById('view');
      const updateView=()=>{
        const heading=view?.querySelector('h1')?.textContent?.trim()||'';
        render({unit:courseUnit,area:'exercises',label:/^mi progreso|^progreso/i.test(heading)?'Mi progreso':'Clases y ejercicios',side:false});
      };
      updateView();
      if(view)new MutationObserver(updateView).observe(view,{childList:true,subtree:true});
      const sidebar=document.getElementById('sidebar');
      const index=document.getElementById('mobile-open-index');
      if(sidebar&&index){
        const updateIndex=()=>index.setAttribute('aria-expanded',String(sidebar.classList.contains('open')));
        updateIndex();new MutationObserver(updateIndex).observe(sidebar,{attributes:true,attributeFilter:['class']});
      }
    }
  } else if (courseUnit) {
    render({unit:courseUnit,area:'resources',label:'Tarjetas y recursos'});
  } else if (page==='estudio.html') {
    const requestedTab=params.get('tab');
    const tab=Object.hasOwn(areas,requestedTab)?requestedTab:'grammar';
    const general=tab==='shadow'&&params.get('general')==='1';
    render({unit:general?null:(validUnit(params.get('unit'))||1),area:tab,label:general?'Shadowing general':areas[tab]});
  } else if (page==='collocations.html') {
    // El filtro puede cambiar sin recargar la página. Lee su valor real y
    // conserva el contexto de la unidad también al abrir una tarjeta.
    const filter=document.getElementById('colloc-unit');
    const update=()=>render({unit:validUnit(filter?.value||params.get('unit')),area:'collocations',label:'Collocation revision'});
    update();
    document.addEventListener('change',e=>{if(e.target===filter)update();});
    document.addEventListener('click',e=>{if(e.target.closest('[data-open-card]'))update();});
  } else if (page==='mi-vocabulario.html') {
    render({unit:null,area:'personal-vocab',label:'Mi vocabulario personal'});
  } else if (page==='vocab-c1.html') {
    render({unit:null,area:'vocab',label:'Bibliotecas de vocabulario'});
  } else if (page==='exam-practice.html') {
    render({unit:null,area:'exam',label:'Exam Practice · C1',section:'exam'});
  } else {
    render({unit:null,area:page==='comprobar-audios.html'?'check-audio':'status',label:page==='comprobar-audios.html'?'Comprobar audios':'Estado de los contenidos'});
  }
})();
