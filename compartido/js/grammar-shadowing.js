'use strict';
// Unit-specific grammar practice: original transcript excerpts and clearly labelled models.
(()=>{
 const $=id=>document.getElementById(id);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const normal=s=>String(s??'').replace(/[’‘]/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const highlight=(text,focus)=>{
  const at=normal(text).indexOf(normal(focus));
  return at<0?esc(text):esc(text.slice(0,at))+'<strong class="shadow-key">'+esc(text.slice(at,at+focus.length))+'</strong>'+esc(text.slice(at+focus.length));
 };
 const fmt=n=>Number(n).toFixed(1).replace('.',',');
 const option=(val,label,selected=false)=>'<option value="'+esc(val)+'"'+(selected?' selected':'')+'>'+esc(label)+'</option>';
 let pauseCurrent=()=>{};
 function markup(data,topics,unit){
  if(!data?.items?.length||data.unit!==unit)return '';
  const count=data.items.length,original=data.items.filter(x=>x.kind==='listening').length;
  return '<section class="study-card shadow-practice grammar-shadowing" id="grammar-shadowing" aria-labelledby="grammar-shadowing-title">'+
   '<h2 id="grammar-shadowing-title">Shadowing · Grammar de la unidad</h2><p>Practica la pronunciación de las estructuras que estudias en Grammar: '+count+' tarjetas en grupos pequeños ('+original+' fragmentos comprobados en las transcripciones y '+(count-original)+' ejemplos didácticos).</p>'+
   '<p class="shadow-source-note"><strong>Cómo practicar:</strong> escucha primero la estructura aislada y después la frase. Repite en voz alta fijándote en el patrón destacado. Las voces de práctica son sintéticas y los tramos del audio del libro son <strong>orientativos</strong>: no están alineados palabra por palabra. Puedes abrir la pista y ajustar el intervalo A–B. Los ejemplos didácticos no se atribuyen al audio original.</p>'+
   '<div class="shadow-filter-grid"><div><label for="gsh-topic">Tema de Grammar</label><select id="gsh-topic">'+option('all','Todos los temas')+topics.map(t=>option(t.id,t.title+' · '+data.items.filter(r=>r.topic===t.id).length+' tarjetas')).join('')+'</select></div>'+
   '<div><label for="gsh-source">Tipo de ejemplo</label><select id="gsh-source">'+option('all','Todos')+option('listening','Del listening original')+option('model','Práctica complementaria')+'</select></div>'+
   '<div><label for="gsh-search">Buscar palabra, estructura o significado</label><input id="gsh-search" type="search" placeholder="Buscar"></div>'+
   '<div><label for="gsh-size">Tarjetas por grupo</label><select id="gsh-size">'+option(6,'6 tarjetas')+option(12,'12 tarjetas')+'</select></div></div>'+
   '<div class="shadow-player"><div class="shadow-filter-grid">'+
   '<div><label for="gsh-speed">Velocidad de práctica</label><select id="gsh-speed">'+option(.65,'0,65×')+option(.8,'0,8×')+option(1,'1×',true)+option(1.15,'1,15×')+'</select></div>'+
   '<div><label for="gsh-repeat">Repeticiones</label><select id="gsh-repeat">'+option(1,'1 vez')+option(3,'3 veces')+option(5,'5 veces')+'</select></div>'+
   '<div><label for="gsh-pause">Pausa para repetir</label><select id="gsh-pause">'+option(2,'2 segundos')+option(4,'4 segundos')+option(8,'8 segundos')+'</select></div></div>'+
   '<audio id="gsh-audio" controls preload="none" aria-label="Reproductor de Grammar Shadowing"></audio>'+
   '<button type="button" id="gsh-stop">Detener reproducción</button><p id="gsh-status" class="shadow-audio-status" role="status" aria-live="polite">Selecciona la estructura, la frase o el contexto original.</p></div>'+
   '<p id="gsh-results" class="shadow-results" role="status" aria-live="polite"></p><div id="gsh-list" class="shadow-list"></div>'+
   '<div class="study-actions shadow-pagination"><button id="gsh-prev" type="button">← Anterior</button><span id="gsh-page"></span><button id="gsh-next" type="button">Siguiente →</button></div></section>';
 }
 function init(data,topics,unit,opts={}){
  if(!data?.items||data.unit!==unit||!$('gsh-list'))return;
  const items=data.items,list=$('gsh-list'),audio=$('gsh-audio'),status=$('gsh-status');
  const storageKey='c1-grammar-shadowing-456-unit-'+unit;
  let progress={};
  try{const x=JSON.parse(localStorage.getItem(storageKey)||'{}');if(x&&typeof x==='object'&&!Array.isArray(x))progress=x}catch{}
  const saved=()=>{try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{}};
  let page=0,active=null,timer=null,remaining=0,total=1,token=0;
  function updateActive(){
   for(const b of list.querySelectorAll('[data-gsh-play]')){const on=active===b.dataset.gshPlay;b.setAttribute('aria-pressed',String(on));b.classList.toggle('shadow-playing',on)}
  }
  function stop(message='Reproducción detenida.',announce=true){
   token++;clearTimeout(timer);timer=null;remaining=0;active=null;audio.pause();audio.onended=null;audio.onerror=null;updateActive();if(announce)status.textContent=message;
  }
  pauseCurrent=()=>{if(active||!audio.paused)stop('Reproducción de Grammar detenida. Puedes continuar con el otro audio.')};
  function play(path,label,key){
   if(active===key){stop();return;}
   stop('',false);opts.beforePlay?.();
   const my=++token;active=key;remaining=total=Number($('gsh-repeat').value)||1;
   audio.src=path;audio.playbackRate=Number($('gsh-speed').value)||1;updateActive();
   const start=()=>{
    if(my!==token)return;
    try{audio.currentTime=0}catch{}
    audio.playbackRate=Number($('gsh-speed').value)||1;
    status.textContent='Escuchando: '+label+' · repetición '+(total-remaining+1)+' de '+total+'.';
    Promise.resolve(audio.play()).catch(()=>{if(my===token)stop('No se pudo reproducir el archivo. Comprueba que has descomprimido el ZIP completo.')});
   };
   audio.onended=()=>{
    if(my!==token)return;
    remaining--;
    if(remaining>0){status.textContent='Tu turno: repite en voz alta. El audio continuará en unos segundos.';timer=setTimeout(()=>{timer=null;start()},1000*(Number($('gsh-pause').value)||2))}
    else stop('Reproducción finalizada. Intenta repetir la frase sin mirar.');
   };
   audio.onerror=()=>{if(my===token)stop('No se pudo cargar el archivo de audio.')};
   start();
  }
  $('gsh-stop').onclick=()=>stop();$('gsh-speed').onchange=()=>{audio.playbackRate=Number($('gsh-speed').value)||1};
  audio.addEventListener('play',()=>opts.beforePlay?.());
  const playbtn=(action,r,label,description)=>'<button type="button" data-gsh-action="'+action+'" data-gsh-id="'+esc(r.id)+'" data-gsh-play="'+esc(action+':'+r.id)+'" aria-pressed="false" aria-label="'+esc(description)+'">'+label+'</button>';
  function card(r){
   const orig=r.kind==='listening',link='compartido/estudio.html?unit='+unit+'&amp;tab=grammar#grammar-'+encodeURIComponent(r.topic);
   return '<article class="shadow-item grammar-shadow-card" aria-labelledby="gsh-'+esc(r.id)+'">'+
    '<div class="shadow-card-meta"><span>'+esc(r.topicTitle)+'</span><span class="grammar-shadow-origin '+(orig?'is-original':'is-model')+'">'+esc(orig?r.trackLabel:'Práctica complementaria')+'</span></div>'+
    '<h3 id="gsh-'+esc(r.id)+'" lang="en">'+esc(r.focus)+'</h3><p class="grammar-shadow-structure">'+esc(r.structure)+'</p>'+
    '<p class="shadow-context" lang="en">'+highlight(r.text,r.focus)+'</p><p class="shadow-meaning" lang="es">'+esc(r.translation)+'</p>'+
    '<p class="grammar-shadow-rule"><strong>Grammar:</strong> '+esc(r.rule)+'</p><a class="grammar-shadow-link" href="'+link+'">Repasar la explicación de Grammar</a>'+
    '<div class="shadow-card-actions">'+playbtn('focus',r,'Escuchar estructura','Escuchar estructura '+r.focus+' (voz de práctica)')+
    (r.sentenceAudio!==r.focusAudio?playbtn('sentence',r,'Escuchar frase','Escuchar frase completa (voz de práctica): '+r.text):'')+
    (orig?playbtn('original',r,'Escuchar tramo del libro','Escuchar tramo orientativo de '+r.trackLabel):'')+'</div>'+
    '<p class="shadow-small">'+(orig?'Texto verificado en la transcripción · tramo orientativo '+fmt(r.start)+'–'+fmt(r.end)+' s.':'Ejemplo didáctico adicional; no es una cita de la grabación.')+' · Estructura y frase: voz sintética.</p>'+
    (orig?'<button type="button" class="shadow-context-link" data-gsh-action="full" data-gsh-id="'+esc(r.id)+'">Abrir pista y localizar expresión</button>':'')+
    '<div class="shadow-progress-controls"><button type="button" data-gsh-action="mark" data-gsh-id="'+esc(r.id)+'" data-gsh-mark="review" aria-pressed="'+(progress[r.id]==='review')+'">Por repasar</button><button type="button" data-gsh-action="mark" data-gsh-id="'+esc(r.id)+'" data-gsh-mark="done" aria-pressed="'+(progress[r.id]==='done')+'">Dominada</button></div></article>';
  }
  function draw(){
   const topic=$('gsh-topic').value,source=$('gsh-source').value,q=normal($('gsh-search').value);
   const scoped=items.filter(r=>(topic==='all'||r.topic===topic)&&(source==='all'||r.kind===source)&&(!q||normal([r.focus,r.text,r.structure,r.topicTitle,r.translation,r.rule].join(' ')).includes(q)));
   const size=Number($('gsh-size').value)||6,pages=Math.max(1,Math.ceil(scoped.length/size));page=Math.max(0,Math.min(page,pages-1));
   const at=page*size,done=scoped.filter(r=>progress[r.id]==='done').length;
   list.innerHTML=scoped.length?scoped.slice(at,at+size).map(card).join(''):'<p>No hay resultados para estos filtros. Prueba otro tema o modifica la búsqueda.</p>';
   $('gsh-results').textContent=scoped.length?(at+1)+'–'+Math.min(at+size,scoped.length)+' de '+scoped.length+' tarjetas · '+done+' dominadas':'0 resultados';
   $('gsh-page').textContent='Página '+(page+1)+' de '+pages;
   $('gsh-prev').disabled=page===0;$('gsh-next').disabled=page>=pages-1;updateActive();
  }
  function reset(){stop('Selecciona otro audio de Grammar.');page=0;draw()}
  $('gsh-topic').onchange=reset;$('gsh-source').onchange=reset;$('gsh-search').oninput=reset;$('gsh-size').onchange=reset;
  $('gsh-prev').onclick=()=>{stop();page--;draw();$('gsh-results').scrollIntoView?.({block:'nearest'})};
  $('gsh-next').onclick=()=>{stop();page++;draw();$('gsh-results').scrollIntoView?.({block:'nearest'})};
  list.onclick=e=>{
   const b=e.target.closest?.('[data-gsh-action]');if(!b)return;
   const r=items.find(r=>r.id===b.dataset.gshId);if(!r)return;
   const a=b.dataset.gshAction;
   if(a==='focus')play(r.focusAudio,r.focus+' (voz de práctica)',b.dataset.gshPlay);
   if(a==='sentence')play(r.sentenceAudio,'frase completa (voz de práctica)',b.dataset.gshPlay);
   if(a==='original'&&r.originalAudio)play(r.originalAudio,r.trackLabel+' (tramo orientativo)',b.dataset.gshPlay);
   if(a==='full'&&r.kind==='listening'){stop();opts.openTrack?.(r)}
   if(a==='mark'){
    const value=b.dataset.gshMark;if(progress[r.id]===value)delete progress[r.id];else progress[r.id]=value;saved();
    draw();for(const replacement of list.querySelectorAll('[data-gsh-mark]'))if(replacement.dataset.gshId===r.id&&replacement.dataset.gshMark===value){replacement.focus();break}
   }
  };
  if(topics.some(t=>t.id===opts.initialTopic))$('gsh-topic').value=opts.initialTopic;
  draw();
 }
 window.C1_GRAMMAR_SHADOW={markup,init,pause:()=>pauseCurrent()};
})();
