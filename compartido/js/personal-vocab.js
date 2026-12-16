/* English C1 Academy · Captura de texto y biblioteca de vocabulario personal. */
(()=>{
 'use strict';
 const S=window.C1PersonalVocabStore,T=window.C1PersonalVocabTranslate,doc=document,main=doc.querySelector('main');
 if(!S||!main)return;
 const page=location.pathname.split('/').pop(),library=page==='mi-vocabulario.html',home=page==='index.html'||doc.body.classList.contains('academy-home-page');
 const catalog=window.C1_UNIT_CATALOG||[];
 const LIB='compartido/mi-vocabulario.html';
 const $=id=>doc.getElementById(id);
 const node=(tag,cls,content)=>{const e=doc.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e;};
 const button=(label,cls='pv-button')=>{const b=node('button',cls,label);b.type='button';return b;};
 const anchor=(label,href,cls='')=>{const a=node('a',cls,label);a.href=href;return a;};
 const external=(a,term)=>{a.setAttribute('aria-label','Consultar '+term+' en WordReference (nueva pestaña)');a.href='https://www.wordreference.com/enes/'+encodeURIComponent(String(term||'').trim());a.target='_blank';a.rel='noopener noreferrer';};
 const unitName=n=>n?'Unit '+n+(catalog[n-1]?' · '+catalog[n-1].title:''):'Otros entornos / general';
 const categoryName=k=>S.categories.find(x=>x[0]===k)?.[1]||'Otro';
 const formatDate=n=>new Intl.DateTimeFormat('es-ES',{dateStyle:'medium',timeStyle:'short'}).format(new Date(n));
 const store=()=>S.load(window.localStorage);
 function write(cards){S.write(window.localStorage,cards);window.dispatchEvent(new CustomEvent('c1-personal-vocab-change'));}
 const msg=node('div','pv-toast');msg.setAttribute('role','status');msg.setAttribute('aria-live','polite');msg.hidden=true;doc.body.append(msg);
 let timer;
 function announce(text,error=false){clearTimeout(timer);msg.textContent=text;msg.classList.toggle('pv-error',error);msg.hidden=false;timer=setTimeout(()=>{msg.hidden=true},6500);}
 function getCards(){try{return store()}catch(e){announce(e.message,true);return null;}}
 let context={unit:S.unit(new URL(location.href).searchParams.get('unit'))||S.unit(page.match(/^unit(\d+)/)?.[1]),area:'',label:''};
 let capture=null;
 let floating=null;
 const libraryHref=n=>LIB+(n?'?unit='+n:'');
 const clearCapture=()=>{capture=null;if(floating)floating.hidden=true;};
 window.C1PersonalVocab={setContext(next){
  const n=S.unit(next.unit);
  if(n!==context.unit||next.area!==context.area)clearCapture();
  context={...next,unit:n};
  if(toolbarLink)toolbarLink.href=libraryHref(n);
 }};
 function source(){
  let source='';
  try{const base=new URL(doc.baseURI),url=new URL(location.href);if(url.origin===base.origin&&url.pathname.startsWith(base.pathname))source=S.safeSource(url.pathname.slice(base.pathname.length)+url.search+url.hash);}catch{}
  const title=doc.querySelector('#view h1, #study-title, main h1')?.textContent?.trim()||context.label||doc.title;
  return {source,sourceTitle:title,unit:context.unit};
 }
 function speak(term){
  if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){announce('Este navegador no dispone de síntesis de voz. Usa la pronunciación de WordReference.',true);return;}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(term);u.lang='en-GB';u.rate=.88;const voices=speechSynthesis.getVoices();const v=voices.find(x=>/^en-GB$/i.test(x.lang))||voices.find(x=>/^en[-_]/i.test(x.lang));if(v)u.voice=v;u.onerror=()=>announce('No se pudo reproducir la pronunciación. Prueba WordReference.',true);speechSynthesis.speak(u);}catch{announce('La pronunciación no está disponible.',true);}
 }
 function unitOptions(select,general='Otros entornos / general'){
  select.replaceChildren(new Option(general,''));
  for(let n=1;n<=12;n++)select.add(new Option(unitName(n),String(n)));
 }
 function catOptions(select){select.replaceChildren(...S.categories.map(([k,l])=>new Option(l,k)));}
 // Un único diálogo de alta/edición, también accesible desde teclados y móvil.
 const dialog=node('dialog','pv-dialog');dialog.id='pv-dialog';dialog.setAttribute('aria-labelledby','pv-dialog-title');
 dialog.innerHTML='<form id="pv-form"><div class="pv-dialog-head"><h2 id="pv-dialog-title">Añadir palabra o expresión</h2><button class="pv-button pv-close" type="button" id="pv-close" aria-label="Cerrar">✕</button></div><div class="pv-dialog-content"><label for="pv-term">Palabra o expresión en inglés <span aria-hidden="true">*</span></label><div class="pv-inline"><input id="pv-term" lang="en" maxlength="180" required autocomplete="off" placeholder="Escribe o pega aquí"><a class="pv-button" id="pv-dictionary" target="_blank" rel="noopener noreferrer">WordReference ↗</a></div><div class="pv-translation-tools"><button type="button" class="pv-button pv-primary" id="pv-suggest">Sugerir traducción en línea</button><p class="pv-muted pv-translation-notice">Solo se envía la palabra o expresión a <a href="https://mymemory.translated.net/" target="_blank" rel="noopener noreferrer">MyMemory</a> al pulsar el botón. Revisa el significado antes de guardarlo.</p><p role="status" id="pv-suggest-status" class="pv-muted"></p><div id="pv-suggestions" class="pv-suggestions" hidden></div></div><label for="pv-translation">Traducción al castellano <small>(opcional)</small></label><textarea id="pv-translation" rows="2" maxlength="500" placeholder="Puedes completarla más tarde"></textarea><label for="pv-unit">Unidad o procedencia</label><select id="pv-unit"></select><details id="pv-extra"><summary>Contexto, categoría y notas</summary><label for="pv-category">Categoría</label><select id="pv-category"></select><label for="pv-context">Frase o contexto <small>(opcional)</small></label><textarea id="pv-context" rows="3" maxlength="800" lang="en"></textarea><label for="pv-notes">Notas personales <small>(opcional)</small></label><textarea id="pv-notes" rows="2" maxlength="500" placeholder="Libro, vídeo, conversación…"></textarea><p id="pv-source-label" class="pv-muted"></p></details><div role="status" id="pv-form-status" class="pv-form-status"></div></div><div class="pv-dialog-actions"><button type="submit" class="pv-button pv-primary" id="pv-save">Guardar tarjeta</button><button type="button" class="pv-button" id="pv-save-next">Guardar y añadir otra</button><a id="pv-form-library" class="pv-button" href="'+LIB+'">Ir a mi vocabulario</a></div></form>';
 doc.body.append(dialog);
 unitOptions($('pv-unit'));catOptions($('pv-category'));
 let editId=null,oldSource={source:'',sourceTitle:''},returnFocus=null,manualCategory=false;
 function dictUpdate(){
  const term=$('pv-term').value.trim(),a=$('pv-dictionary');
  if(term){external(a,term);a.removeAttribute('aria-disabled');a.removeAttribute('tabindex');}
  else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.tabIndex=-1;}
 }
 let suggestionRequest=null,requestVersion=0;
 function cancelSuggestion(){
  requestVersion++;
  if(suggestionRequest)suggestionRequest.abort();
  suggestionRequest=null;
  $('pv-suggest').disabled=!T||!$('pv-term').value.trim();
 }
 function displaySuggestions(suggestions){
  const box=$('pv-suggestions');box.replaceChildren();box.hidden=!suggestions.length;
  if(!suggestions.length)return;
  box.append(node('h3','','Traducciones sugeridas'));
  const term=$('pv-term').value.trim();
  for(const suggestion of suggestions){
   const item=node('div','pv-suggestion'),meaning=node('strong','pv-suggestion-meaning',suggestion.text),source=node('p','pv-muted',suggestion.source);
   meaning.lang='es';
   const actions=node('div','pv-inline');
   const accept=button('Guardar con esta traducción','pv-button pv-primary'),edit=button('Usar y editar');
   accept.setAttribute('aria-label','Guardar con esta traducción: '+suggestion.text);
   edit.setAttribute('aria-label','Usar y editar: '+suggestion.text);
   const apply=()=>{if(!dialog.open||$('pv-term').value.trim()!==term)return false;$('pv-translation').value=suggestion.text;return true;};
   accept.addEventListener('click',()=>{if(apply())save();});
   edit.addEventListener('click',()=>{if(apply()){$('pv-translation').focus();$('pv-suggest-status').textContent='Traducción añadida. Puedes editarla antes de guardar.';}});
   actions.append(accept,edit);item.append(meaning,source,actions);box.append(item);
  }
 }
 function lookupLocal(){
  cancelSuggestion();$('pv-suggest-status').textContent='';
  let personal=[];try{personal=store()}catch{}
  const suggestions=T?T.local($('pv-term').value,window.C1PersonalVocabTranslations,personal):[];
  displaySuggestions(suggestions);
  if(suggestions.length)$('pv-suggest-status').textContent=suggestions.length===1?'Hay una traducción disponible. Puedes guardarla directamente.':'Hay '+suggestions.length+' traducciones disponibles. Elige la que corresponda al contexto.';
  return suggestions;
 }
 async function suggestOnline(){
  if(!T||!dialog.open)return;
  const term=$('pv-term').value.trim();if(!term)return;
  cancelSuggestion();const version=requestVersion,controller=new AbortController();suggestionRequest=controller;
  $('pv-suggest').disabled=true;$('pv-suggest-status').textContent='Buscando traducción…';
  let timedOut=false;
  const timeout=setTimeout(()=>{timedOut=true;controller.abort();},10000);
  try{
   const suggestion=await T.online(term,{signal:controller.signal});
   if(version!==requestVersion||!dialog.open||$('pv-term').value.trim()!==term)return;
   let personal=[];try{personal=store()}catch{}
   const suggestions=T.local(term,window.C1PersonalVocabTranslations,personal);
   const same=suggestions.some(x=>S.norm(x.text)===S.norm(suggestion.text));
   if(!same)suggestions.push(suggestion);
   displaySuggestions(suggestions);
   $('pv-suggest-status').textContent='Comprueba la traducción en su contexto. Pulsa Guardar con esta traducción si es correcta.';
  }catch(e){
   if(version!==requestVersion||!dialog.open)return;
   $('pv-suggest-status').textContent=timedOut?'La consulta ha tardado demasiado. Vuelve a intentarlo o utiliza WordReference.':'No se ha podido obtener una traducción en línea. Puedes probar WordReference o escribirla manualmente.';
  }finally{
   clearTimeout(timeout);
   if(version===requestVersion){suggestionRequest=null;$('pv-suggest').disabled=!$('pv-term').value.trim();}
  }
 }
 $('pv-suggest').addEventListener('click',suggestOnline);
 function resetDialog(input={},id=null){
  editId=id;manualCategory=!!id||!!input.category;oldSource={source:input.source||'',sourceTitle:input.sourceTitle||''};
  $('pv-dialog-title').textContent=id?'Editar tarjeta':'Añadir palabra o expresión';
  $('pv-term').value=input.term||'';$('pv-translation').value=input.translation||'';
  $('pv-unit').value=input.unit||'';$('pv-category').value=input.category||(input.term?.includes(' ')?'expression':'word');
  $('pv-context').value=input.context||'';$('pv-notes').value=input.notes||'';
  $('pv-source-label').textContent=oldSource.sourceTitle?'Origen: '+oldSource.sourceTitle:'';
  $('pv-extra').open=!!(input.context||input.notes||id);
  $('pv-form-status').textContent='';$('pv-save-next').hidden=!!id;
  $('pv-form-library').href=libraryHref(input.unit);
  dictUpdate();lookupLocal();
 }
 function openEditor(input={},id=null){
  returnFocus=doc.activeElement;resetDialog(input,id);
  if(!dialog.open){
   if(typeof dialog.showModal==='function')dialog.showModal();
   else{dialog.setAttribute('open','');dialog.setAttribute('aria-modal','true');}
  }
  $('pv-term').focus();if(input.term)$('pv-translation').focus();
 }
 function closeEditor(){cancelSuggestion();if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');returnFocus?.focus?.();}}
 dialog.addEventListener('close',()=>{cancelSuggestion();if(returnFocus?.isConnected&&!returnFocus.closest('[hidden]'))returnFocus.focus({preventScroll:true});else ($('pv-add-one')||doc.querySelector('.pv-toolbar .pv-primary'))?.focus();});
 $('pv-close').addEventListener('click',closeEditor);
 $('pv-term').addEventListener('input',()=>{dictUpdate();if(!manualCategory)$('pv-category').value=$('pv-term').value.trim().includes(' ')?'expression':'word';lookupLocal();});
 $('pv-category').addEventListener('change',()=>manualCategory=true);
 $('pv-dictionary').addEventListener('click',e=>{if(!$('pv-term').value.trim())e.preventDefault();});
 function save(next=false){
  if(!$('pv-form').reportValidity())return;
  try{
   const cards=store();
   const input={term:$('pv-term').value,translation:$('pv-translation').value,unit:$('pv-unit').value,category:$('pv-category').value,context:$('pv-context').value,notes:$('pv-notes').value,...oldSource};
   const result=editId?S.edit(cards,editId,input):S.add(cards,input);
   const status=$('pv-form-status');
   if(result.duplicate){
    status.replaceChildren(node('span','','Ya existe una tarjeta con esta palabra y significado. '));
    const b=button('Editar la existente');b.addEventListener('click',()=>{resetDialog({...result.duplicate,translation:result.duplicate.translation||input.translation,context:result.duplicate.context||input.context},result.duplicate.id);$('pv-translation').focus();});status.append(b);
    return;
   }
   write(result.cards);clearCapture();
   if(next){resetDialog({unit:result.card.unit});$('pv-form-status').textContent='Guardada: '+result.card.term+'. Añade otra palabra.';$('pv-term').focus();}
   else{closeEditor();announce((editId?'Actualizada: ':'Añadida: ')+result.card.term);}
  }catch(e){$('pv-form-status').textContent=e.message;}
 }
 $('pv-form').addEventListener('submit',e=>{e.preventDefault();save();});
 $('pv-save-next').addEventListener('click',()=>save(true));
 dialog.addEventListener('click',e=>e.stopPropagation());
 // El cuadro de edición conserva el foco, incluso en páginas con atajos propios.
 doc.addEventListener('keydown',e=>{if(dialog.open&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeEditor();}},true);
 // Barra sencilla, siempre disponible para términos vistos fuera del curso.
 let toolbarLink=null;
 if(!library&&!['comprobar-audios.html','estado-revision.html'].includes(page)){
  const toolbar=node('div','pv-toolbar');toolbar.setAttribute('aria-label','Vocabulario personal');
  toolbarLink=anchor('Mi vocabulario',libraryHref(context.unit),'pv-toolbar-link');
  const count=node('span','pv-toolbar-count');count.setAttribute('aria-live','off');toolbarLink.append(count);
  const add=button('+ Añadir palabra','pv-button pv-primary');add.addEventListener('click',()=>openEditor());
  const hint=node('span','pv-toolbar-hint',home?'Guarda también palabras de otros libros, series o conversaciones.':'Selecciona texto en el ejercicio para consultar y guardar una palabra.');
  toolbar.append(toolbarLink,add,hint);
  if(home){const lead=main.querySelector('.lead');if(lead)lead.after(toolbar);else main.prepend(toolbar);}
  else{const crumb=main.querySelector(':scope > .academy-context-crumb'),mast=main.querySelector(':scope > .academy-mobile-masthead');if(crumb)crumb.after(toolbar);else if(mast)mast.after(toolbar);else main.prepend(toolbar);}
  const syncCount=()=>{try{const n=S.stats(store()).due;count.textContent=n?' · '+n+' pendientes':''}catch{count.textContent='';}};
  syncCount();window.addEventListener('c1-personal-vocab-change',syncCount);window.addEventListener('storage',e=>{if(e.key===S.KEY)syncCount();});
  floating=node('aside','pv-selection');floating.setAttribute('aria-label','Acciones para la selección de texto');floating.hidden=true;
  const textBox=node('div','pv-selection-word');const dict=anchor('WordReference ↗','#','pv-button');const addSelected=button('Guardar selección','pv-button');const close=button('✕','pv-button pv-close');close.setAttribute('aria-label','Descartar selección');
  const actions=node('div','pv-selection-actions');const suggestSelected=button('Traducir selección','pv-button pv-primary');const privacy=node('p','pv-muted pv-selection-privacy','Traducir consulta el curso y, si no hay coincidencia, envía solo la selección a MyMemory.');privacy.id='pv-selection-privacy';suggestSelected.setAttribute('aria-describedby',privacy.id);actions.append(suggestSelected,addSelected,dict,close);floating.append(textBox,actions,privacy);doc.body.append(floating);
  addSelected.addEventListener('click',()=>{if(capture)openEditor({...capture});});
  suggestSelected.addEventListener('click',()=>{if(capture){openEditor({...capture});if($('pv-suggestions').hidden)suggestOnline();}});
  close.addEventListener('click',clearCapture);
  floating.addEventListener('click',e=>e.stopPropagation());
  function selectText(){
   if(home||dialog.open)return;
   const selection=doc.getSelection?.();
   if(!selection||selection.isCollapsed||!selection.rangeCount)return;
   const range=selection.getRangeAt(0),start=range.startContainer,end=range.endContainer;
   if(!main.contains(start)||!main.contains(end)){clearCapture();return;}
   const a=start.nodeType===1?start:start.parentElement,b=end.nodeType===1?end:end.parentElement;
   const excluded='input,textarea,select,button,[contenteditable="true"],.pv-toolbar,.academy-context-rail,.academy-context-crumb,.academy-mobile-masthead';
   if(a?.closest(excluded)||b?.closest(excluded)){clearCapture();return;}
   const term=selection.toString().trim().replace(/\s+/g,' ');
   if(!term||term.length>180||!/[\p{L}]/u.test(term)){clearCapture();return;}
   let excerpt='';
   const block=a?.closest('p,li,blockquote,td,dd,.listening-text,.reading-main-text,.reading-source-text');
   if(block&&block.contains(end)){
    try{
     const before=doc.createRange();before.selectNodeContents(block);before.setEnd(range.startContainer,range.startOffset);
     const offset=before.toString().length,value=block.textContent||'';
     const left=Math.max(0,offset-210),right=Math.min(value.length,offset+selection.toString().length+210);
     excerpt=(left?'…':'')+value.slice(left,right).trim()+(right<value.length?'…':'');
    }catch{}
   }
   if(!excerpt)excerpt=term;
   capture={term,context:excerpt,category:term.includes(' ')?'expression':'word',...source(),anchor:a};
   textBox.textContent='Seleccionado: '+term;external(dict,term);floating.hidden=false;
  }
  doc.addEventListener('selectionchange',selectText);
  doc.addEventListener('pointerup',selectText);
  doc.addEventListener('keyup',e=>{if(e.shiftKey)selectText();if(e.key==='Escape'&&!dialog.open)clearCapture();});
  new MutationObserver(()=>{if(capture&&!capture.anchor?.isConnected)clearCapture();}).observe(main,{childList:true,subtree:true});
 }
 // Biblioteca independiente. No altera ni mezcla el progreso oficial del curso.
 if(!library)return;
 const statusLabels={new:'Por aprender',learning:'En aprendizaje',learned:'Aprendida',untranslated:'Sin traducción'};
 const params=new URLSearchParams(location.search);
 const filterUnit=$('pv-filter-unit'),filterCat=$('pv-filter-category'),filterStatus=$('pv-filter-status'),search=$('pv-search');
 unitOptions(filterUnit,'Todas las unidades');filterUnit.options[0].value='all';filterUnit.add(new Option('Otros entornos / sin unidad','general'),1);
 catOptions(filterCat);filterCat.add(new Option('Todas las categorías','all'),0);filterCat.value='all';
 filterUnit.value=S.unit(params.get('unit'))||'all';
 const generalUnit=()=>S.unit(filterUnit.value);
 let active='list',cardIndex=0,cardId=null,revealed=false,ratingSaved=false,writingRating=false;
 const list=$('pv-list'),review=$('pv-review'),reviewTab=$('pv-tab-review'),listTab=$('pv-tab-list'),dueButton=$('pv-practice-due');
 function resetCard(){cardIndex=0;cardId=null;revealed=false;ratingSaved=false;}
 function setMode(mode){
  if(active!==mode){active=mode;resetCard();}
  list.hidden=mode!=='list';review.hidden=mode!=='review';
  listTab.setAttribute('aria-pressed',String(mode==='list'));reviewTab.setAttribute('aria-pressed',String(mode==='review'));
  renderView();
 }
 function displayStats(cards){
  const st=S.stats(cards);
  for(const [id,value] of Object.entries({total:st.total,due:st.due,untranslated:st.untranslated,learned:st.learned,learning:st.learning,new:st.new,reviews:st.reviews}))$('pv-stat-'+id).textContent=String(value);
  dueButton.textContent='Repasar pendientes ('+st.due+')';
 }
 function filtersValue(){return {search:search.value,unit:filterUnit.value,category:filterCat.value,status:filterStatus.value};}
 function statusText(c){
  if(!c.translation)return 'Sin traducción · completa la tarjeta';
  return statusLabels[S.status(c)]+(S.due(c)?' · pendiente de repasar':' · próximo repaso: '+formatDate(c.dueAt));
 }
 function selectedCards(cards){
  return S.filter(cards,filtersValue()).sort((a,b)=>a.term.localeCompare(b.term,'en',{sensitivity:'base'})||a.createdAt-b.createdAt||a.id.localeCompare(b.id));
 }
 function clearFilters(){search.value='';filterUnit.value='all';filterCat.value='all';filterStatus.value='all';resetCard();renderView();}
 function emptyState(target,cards){
  const box=node('section','pv-empty');
  box.append(node('h2','',cards.length?'No hay palabras con estos filtros':'Todavía no tienes palabras guardadas'),node('p','',cards.length?'Cambia los filtros para ver otras palabras.':'Añade tu primera palabra, o selecciona una expresión durante el curso.'));
  const b=button(cards.length?'Mostrar todas las palabras':'+ Añadir palabra','pv-button pv-primary');
  b.addEventListener('click',()=>cards.length?clearFilters():openEditor({unit:generalUnit()}));box.append(b);target.append(box);
 }
 function detailsFor(c){
  const details=node('details','pv-word-details');
  details.append(node('summary','','Detalles y opciones'));
  const meta=node('p','pv-muted',unitName(c.unit)+' · '+categoryName(c.category)+' · '+statusText(c));details.append(meta);
  if(c.context){const q=node('p','pv-context-quote',c.context);q.lang='en';details.append(q);}
  if(c.notes)details.append(node('p','pv-muted',c.notes));
  if(c.source)details.append(anchor('Volver al material · '+(c.sourceTitle||'origen'),c.source,'pv-source-link'));
  const actions=node('div','pv-card-actions'),dict=anchor('WordReference ↗','#','pv-button'),del=button('Eliminar','pv-button pv-delete');
  external(dict,c.term);del.setAttribute('aria-label','Eliminar '+c.term);
  del.addEventListener('click',()=>{if(!confirm('¿Eliminar «'+c.term+'» de tu vocabulario y su historial de repaso?'))return;try{write(store().filter(x=>x.id!==c.id));announce('Tarjeta eliminada.');$('pv-add-one').focus();}catch(e){announce(e.message,true);}});
  actions.append(dict,del);details.append(actions);return details;
 }
 function renderList(cards,filtered){
  list.replaceChildren();
  if(!filtered.length){emptyState(list,cards);return;}
  const words=node('ul','pv-word-list');
  for(const c of filtered){
   const item=node('li','pv-word-row'),meaning=node('div','pv-word-pair'),title=node('h3','pv-word-term',c.term);title.lang='en';
   const definition=node('p','pv-word-meaning',c.translation||'Traducción pendiente');definition.lang='es';
   if(!c.translation)definition.classList.add('pv-muted');
   meaning.append(title,definition);
   const actions=node('div','pv-word-actions'),audio=button('Escuchar'),edit=button(c.translation?'Editar':'Añadir significado');
   audio.setAttribute('aria-label','Escuchar '+c.term);edit.setAttribute('aria-label',(c.translation?'Editar ':'Añadir significado de ')+c.term);
   audio.addEventListener('click',()=>speak(c.term));edit.addEventListener('click',()=>openEditor(c,c.id));
   actions.append(audio,edit);item.append(meaning,actions,detailsFor(c));words.append(item);
  }
  list.append(words);
 }
 function focusCard(){const heading=review.querySelector('.pv-review-term')||review.querySelector('h2');if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}}
 function goCard(index,filtered){
  if(index<0||index>=filtered.length)return;
  cardIndex=index;cardId=filtered[index].id;revealed=false;ratingSaved=false;renderView();focusCard();
 }
 function renderReview(cards,filtered){
  review.replaceChildren();
  if(!filtered.length){resetCard();emptyState(review,cards);return;}
  const same=filtered.findIndex(c=>c.id===cardId);
  if(same>=0)cardIndex=same;
  else{cardIndex=Math.min(cardIndex,filtered.length-1);revealed=false;ratingSaved=false;}
  const c=filtered[cardIndex];cardId=c.id;
  const wrap=node('div','pv-deck'),nav=node('div','pv-deck-nav');
  const previous=button('← Anterior'),next=button('Siguiente →'),counter=node('p','pv-deck-count','Tarjeta '+(cardIndex+1)+' de '+filtered.length);
  counter.setAttribute('role','status');
  previous.disabled=cardIndex===0;next.disabled=cardIndex===filtered.length-1;
  previous.addEventListener('click',()=>goCard(cardIndex-1,filtered));next.addEventListener('click',()=>goCard(cardIndex+1,filtered));
  nav.append(previous,counter,next);wrap.append(nav);
  const card=node('article','pv-review-card');card.append(node('p','pv-muted',unitName(c.unit)+' · '+categoryName(c.category)));
  const title=node('h2','pv-review-term',c.term);title.lang='en';card.append(title);
  const audio=button('Escuchar pronunciación');audio.addEventListener('click',()=>speak(c.term));card.append(audio);
  const answer=node('div','pv-answer');answer.id='pv-card-answer';answer.hidden=!revealed;
  answer.append(node('h3','','Significado'),node('p','pv-meaning',c.translation||'Traducción pendiente'));
  if(c.context){const q=node('p','pv-context-quote',c.context);q.lang='en';answer.append(q);}
  if(c.notes)answer.append(node('p','pv-muted',c.notes));card.append(answer);
  if(c.translation){
   const reveal=button(revealed?'Ocultar respuesta':'Mostrar respuesta','pv-button pv-primary');
   reveal.id='pv-reveal';reveal.setAttribute('aria-expanded',String(revealed));reveal.setAttribute('aria-controls','pv-card-answer');
   reveal.addEventListener('click',()=>{revealed=!revealed;renderView();$('pv-reveal')?.focus();});card.append(reveal);
   if(revealed){
    if(ratingSaved)card.append(node('p','pv-rated','Valoración guardada · '+statusText(c)));
    else{
     const ratings=node('div','pv-rating-grid');ratings.id='pv-review-ratings';ratings.setAttribute('role','group');ratings.setAttribute('aria-label','¿Cómo recuerdas la palabra?');
     for(const [key,label,desc] of [['again','No la sé','En 10 minutos'],['hard','Me cuesta','Mañana'],['good','La sé','En '+S.STEPS[Math.min(c.level,S.STEPS.length-1)]+' día(s)']]){
      const b=button(label,'pv-button pv-rating pv-'+key);b.append(node('small','',desc));
      b.addEventListener('click',()=>{
       try{
        const result=S.rate(store(),c.id,key);
        writingRating=true;try{write(result.cards);}finally{writingRating=false;}
        // Mantén una posición estable aunque la valoración quite la tarjeta del filtro de pendientes.
        const updated=selectedCards(result.cards),current=updated.findIndex(x=>x.id===c.id);
        const nextId=filtered[cardIndex+1]?.id,following=updated.findIndex(x=>x.id===nextId);
        if(following>=0){cardIndex=following;cardId=updated[following].id;revealed=false;ratingSaved=false;}
        else if(current>=0){cardIndex=current;cardId=c.id;revealed=true;ratingSaved=true;}
        else{cardIndex=Math.min(cardIndex,Math.max(0,updated.length-1));cardId=null;revealed=false;ratingSaved=false;}
        renderView();focusCard();announce('Repaso guardado: '+c.term);
       }catch(e){announce(e.message,true);}
      });ratings.append(b);
     }
     card.append(node('p','pv-muted','¿Cómo recuerdas esta palabra?'),ratings);
    }
   }
  }else{
   const missing=button('Añadir significado','pv-button pv-primary');missing.addEventListener('click',()=>openEditor(c,c.id));
   card.append(node('p','pv-muted','Completa la traducción para poder practicar esta palabra.'),missing);
  }
  const actions=node('div','pv-card-actions'),edit=button('Editar tarjeta'),dict=anchor('WordReference ↗','#','pv-button');
  edit.addEventListener('click',()=>openEditor(c,c.id));external(dict,c.term);actions.append(edit,dict);card.append(actions);
  wrap.append(card);review.append(wrap);
 }
 function renderView(){
  const cards=getCards();if(!cards)return;displayStats(cards);
  const filtered=selectedCards(cards);$('pv-result-count').textContent=filtered.length+' de '+cards.length+' tarjetas';
  if(active==='list')renderList(cards,filtered);else renderReview(cards,filtered);
 }
 $('pv-add-one').addEventListener('click',()=>openEditor({unit:generalUnit()}));
 listTab.addEventListener('click',()=>setMode('list'));reviewTab.addEventListener('click',()=>setMode('review'));
 dueButton.addEventListener('click',()=>{filterStatus.value='due';resetCard();setMode('review');});
 const filterChanged=()=>{resetCard();renderView();};
 for(const field of [filterUnit,filterCat,filterStatus])field.addEventListener('change',filterChanged);
 search.addEventListener('input',filterChanged);
 // Alta múltiple rápida con una palabra por línea y traducción opcional.
 const bulk=$('pv-bulk-dialog');unitOptions($('pv-bulk-unit'));catOptions($('pv-bulk-category'));
 $('pv-add-many').addEventListener('click',()=>{$('pv-bulk-unit').value=generalUnit()||'';$('pv-bulk-message').textContent='';bulk.showModal();$('pv-bulk-text').focus();});
 $('pv-bulk-close').addEventListener('click',()=>bulk.close());$('pv-bulk-done').addEventListener('click',()=>bulk.close());
 $('pv-bulk-form').addEventListener('submit',e=>{
  e.preventDefault();try{
   const rows=S.parseBulk($('pv-bulk-text').value);if(!rows.length)throw Error('Escribe al menos una palabra.');
   let cards=store(),added=0,skipped=0;
   for(const row of rows){const result=S.add(cards,{...row,unit:$('pv-bulk-unit').value,category:$('pv-bulk-category').value});if(result.duplicate)skipped++;else{cards=result.cards;added++;}}
   if(added)write(cards);$('pv-bulk-text').value='';$('pv-bulk-message').textContent=added+' añadidas · '+skipped+' duplicadas omitidas.';announce(added+' tarjetas añadidas.');
  }catch(e){$('pv-bulk-message').textContent=e.message;}
 });
 $('pv-export').addEventListener('click',()=>{
  try{const data=S.exportData(store()),blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=anchor('','');
   a.href=url;a.download='English_C1_Academy_Mi_vocabulario_'+new Date().toISOString().slice(0,10)+'.json';doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);announce('Copia de vocabulario exportada.');
  }catch(e){announce(e.message,true);}
 });
 $('pv-import').addEventListener('click',()=>$('pv-import-file').click());
 $('pv-import-file').addEventListener('change',async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{if(file.size>5*1024*1024)throw Error('El archivo supera 5 MB.');
   const incoming=S.importData(JSON.parse(await file.text()));let result=S.merge(store(),incoming);
   if(confirm('Importar vocabulario: '+result.added+' nuevas, '+result.updated+' actualizadas, '+result.skipped+' duplicadas omitidas. Las demás tarjetas se conservan. ¿Continuar?')){
    result=S.merge(store(),incoming);write(result.cards);announce(result.added+' nuevas · '+result.updated+' actualizadas · '+result.skipped+' omitidas.');
   }
  }catch(e){announce(e.message||'Archivo JSON no válido.',true);}finally{e.target.value='';}
 });
 const refresh=()=>{if(!writingRating)renderView();};
 window.addEventListener('c1-personal-vocab-change',refresh);
 window.addEventListener('storage',e=>{if(e.key===S.KEY)refresh();});
 window.addEventListener('focus',()=>{const cards=getCards();if(cards)displayStats(cards);});
 renderView();
 if(params.get('add')==='1'){openEditor();}
})();
