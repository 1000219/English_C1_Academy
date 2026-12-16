'use strict';
/* Shadowing por expresiones y palabras. Las voces de práctica son sintéticas,
 * los cortes se conservan de las grabaciones suministradas y no se afirman alineados palabra a palabra. */
(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=v=>String(v??'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").trim();
 const fmt=(n)=>Number(n).toFixed(1).replace('.',',');
 const by=id=>document.getElementById(id);
 const marked=(text,term)=>{
   const s=String(text||''),t=String(term||''),i=norm(s).indexOf(norm(t));
   // use the actual text for rendering; normalization above preserves character positions here
   return !t||i<0?esc(s):esc(s.slice(0,i))+'<strong class="shadow-key">'+esc(s.slice(i,i+t.length))+'</strong>'+esc(s.slice(i+t.length));
 };
 let stopCurrent=()=>{};
 function markup(data,tracks){
  if(!data?.items?.length)return '';
  const count=data.items.length,wcount=Object.keys(data.words).length;
  return '<section class="study-card shadow-practice" id="shadow-practice" aria-labelledby="shadow-practice-title">'+
   '<h2 id="shadow-practice-title">Shadowing paso a paso</h2><p>Practica '+count+' expresiones de los listenings con su significado y '+wcount+' palabras por separado. Escucha el contexto original, repite la expresión o una palabra y vuelve a pronunciarla en la frase completa.</p>'+
   '<p class="shadow-source-note"><strong>Dos tipos de audio:</strong> los cortes originales conservan la voz del libro, pero su inicio y final son orientativos, no alineados palabra por palabra. La <strong>voz de práctica sintética (inglés estadounidense)</strong> pronuncia solamente el texto indicado y funciona sin conexión. No sustituye a la grabación del libro.</p>'+
   '<div class="shadow-filter-grid"><div><label for="sh-view">Practicar</label><select id="sh-view"><option value="expressions">Expresiones en contexto</option><option value="words">Palabras individuales</option></select></div>'+
   '<div><label for="sh-track">Listening</label><select id="sh-track"><option value="all">Todas las pistas</option>'+tracks.map((t,i)=>{const c=data.items.filter(x=>x.track===i).length;return c?'<option value="'+i+'">'+esc(t.label)+' · '+c+' expresiones</option>':''}).join('')+'</select></div>'+
   '<div><label for="sh-search">Buscar palabra, expresión o significado</label><input id="sh-search" type="search" placeholder="Buscar"></div><div><label for="sh-size">Tarjetas por grupo</label><select id="sh-size"><option value="6">6 tarjetas</option><option value="12">12 tarjetas</option><option value="24">24 tarjetas</option></select></div></div>'+
   '<div class="shadow-player"><div class="shadow-filter-grid"><div><label for="sh-speed">Velocidad de práctica</label><select id="sh-speed"><option value="0.65">0,65×</option><option value="0.8">0,8×</option><option value="1" selected>1×</option><option value="1.15">1,15×</option></select></div><div><label for="sh-repeat">Repeticiones</label><select id="sh-repeat"><option value="1">1 vez</option><option value="3">3 veces</option><option value="5">5 veces</option></select></div><div><label for="sh-pause">Pausa para repetir</label><select id="sh-pause"><option value="2">2 segundos</option><option value="4">4 segundos</option><option value="8">8 segundos</option></select></div></div>'+
   '<audio id="sh-audio" controls preload="none" aria-label="Reproductor de expresiones y palabras"></audio><button type="button" id="sh-stop">Detener reproducción</button><p id="sh-audio-status" class="shadow-audio-status" role="status" aria-live="polite">Selecciona un audio de las tarjetas. Entre repeticiones habrá una pausa para imitar la pronunciación.</p></div>'+
   '<p id="sh-results" class="shadow-results" role="status" aria-live="polite"></p><div id="sh-list" class="shadow-list"></div>'+
   '<div class="study-actions shadow-pagination"><button id="sh-prev" type="button">← Anterior</button><span id="sh-page"></span><button id="sh-next" type="button">Siguiente →</button></div></section>';
 }
 function init(data,tracks,unit,opts={}){
  if(!data?.items?.length||!by('sh-list'))return;
  const items=data.items,words=data.words,list=by('sh-list'),audio=by('sh-audio'),status=by('sh-audio-status');
  const storageKey='c1-shadow-practice-450-unit-'+unit;
  let progress={};
  try{const x=JSON.parse(localStorage.getItem(storageKey)||'{}');if(x&&typeof x==='object'&&!Array.isArray(x))progress=x}catch{}
  const saved=()=>{try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{}};
  let page=0,active=null,timer=null,remaining=0,total=1,token=0;
  const actionButtons=()=>Array.from(list.querySelectorAll('button[data-play-key]'));
  function updateActive(){
    for(const b of actionButtons()){const on=active===b.dataset.playKey;b.setAttribute('aria-pressed',String(on));b.classList.toggle('shadow-playing',on)}
  }
  function stop(message='Reproducción detenida.',announce=true){
    token++;clearTimeout(timer);timer=null;remaining=0;active=null;audio.pause();
    updateActive();if(announce)status.textContent=message;
  }
  stopCurrent=()=>{if(active||!audio.paused)stop('Reproducción de tarjetas detenida. Puedes continuar con la pista completa.')};
  function play(path,label,key){
   if(active===key){stop();return}
   stop('',false);opts.beforePlay?.();
   const my=++token;active=key;remaining=total=Number(by('sh-repeat').value)||1;
   audio.src=path;audio.playbackRate=Number(by('sh-speed').value)||1;
   updateActive();
   const start=()=>{
    if(my!==token)return;
    try{audio.currentTime=0}catch{}
    audio.playbackRate=Number(by('sh-speed').value)||1;
    status.textContent='Escuchando: '+label+' · repetición '+(total-remaining+1)+' de '+total+'.';
    Promise.resolve(audio.play()).catch(()=>{if(my===token)stop('No se pudo reproducir el audio. Comprueba que has descomprimido el ZIP completo.')});
   };
   audio.onended=()=>{
    if(my!==token)return;
    remaining--;
    if(remaining>0){
     status.textContent='Tu turno: repite en voz alta. El audio continuará en unos segundos.';
     timer=setTimeout(()=>{timer=null;start()},1000*(Number(by('sh-pause').value)||2));
    }else stop('Reproducción finalizada. Repite ahora sin mirar el texto.');
   };
   audio.onerror=()=>{if(my===token)stop('No se pudo cargar el archivo de audio.')};
   start();
  }
  audio.addEventListener('play',()=>opts.beforePlay?.());
  by('sh-stop').onclick=()=>stop();
  by('sh-speed').onchange=()=>{audio.playbackRate=Number(by('sh-speed').value)||1};
  const playbtn=(action,id,key,label,description='')=>'<button type="button" data-sh-action="'+action+'" data-sh-id="'+esc(id)+'" data-play-key="'+esc(key)+'" aria-pressed="false"'+(description?' aria-label="'+esc(description)+'"':'')+'>'+label+'</button>';
  const trackName=r=>tracks[r.track]?.label||'';
  const pkey=(type,id)=>type+':'+id;
  function progressBtn(type,id){
   const key=pkey(type,id),learned=progress[key]==='done',review=progress[key]==='review';
   return '<div class="shadow-progress-controls"><button type="button" data-sh-action="mark" data-sh-id="'+esc(key)+'" data-mark="review" aria-pressed="'+review+'">Por repasar</button><button type="button" data-sh-action="mark" data-sh-id="'+esc(key)+'" data-mark="done" aria-pressed="'+learned+'">Dominada</button></div>';
  }
  function phraseCard(r,index){
   const id=r.id;
   const wc=r.words.map(w=>playbtn('word',w,'w:'+w,esc(words[w].word),'Escuchar palabra '+words[w].word+' (voz de práctica)')).join('');
   return '<article class="shadow-item" aria-labelledby="sh-h-'+esc(id)+'"><div class="shadow-card-meta"><span>'+esc(trackName(r))+'</span><span>Expresión '+(index+1)+'</span></div>'+
    '<h3 id="sh-h-'+esc(id)+'" lang="en">'+esc(r.phrase)+'</h3><p class="shadow-meaning">'+esc(r.meaning)+'</p>'+
    (r.spoken!==r.phrase?'<p lang="en" class="shadow-form">Forma en la grabación: <strong>'+esc(r.spoken)+'</strong></p>':'')+
    '<p class="shadow-context" lang="en">'+marked(r.context,r.spoken)+'</p>'+
    (r.translation&&r.translation!==r.meaning?'<details><summary>Traducción del contexto</summary><p>'+esc(r.translation)+'</p></details>':'')+
    '<div class="shadow-card-actions">'+playbtn('original',id,'o:'+id,'Escuchar contexto original','Escuchar contexto original de '+r.phrase)+playbtn('phrase',id,'p:'+id,'Escuchar expresión','Escuchar '+r.spoken+' (voz de práctica)')+'</div>'+
    '<p class="shadow-small">Contexto original: corte orientativo'+(r.start!=null?' ('+fmt(r.start)+'–'+fmt(r.end)+' s)':'')+'. Expresión aislada: voz sintética.</p>'+
    '<h4>Palabra por palabra</h4><div class="shadow-words" lang="en">'+wc+'</div>'+
    '<button type="button" class="shadow-context-link" data-sh-action="full" data-sh-id="'+esc(id)+'">Abrir pista completa y ajustar A–B</button>'+
    progressBtn('expression',id)+'</article>';
  }
  function wordCard(entry,index){
   const {key:w,refs}=entry,word=words[w],r=refs[0];
   return '<article class="shadow-item" aria-labelledby="sh-word-'+index+'"><div class="shadow-card-meta"><span>'+esc(trackName(r))+'</span><span>Palabra '+(index+1)+'</span></div>'+
    '<h3 lang="en" id="sh-word-'+index+'">'+esc(word.word)+'</h3><p class="shadow-small">Pronunciación aislada · voz de práctica sintética</p>'+
    '<div class="shadow-card-actions">'+playbtn('word',w,'w:'+w,'Escuchar palabra','Escuchar '+word.word+' (voz de práctica)')+'</div>'+
    '<h4>En las expresiones del listening</h4>'+refs.slice(0,3).map(x=>'<p lang="en" class="shadow-context">'+marked(x.spoken,word.word)+'</p><p class="shadow-meaning">'+esc(x.meaning)+'</p>'+playbtn('phrase',x.id,'p:'+x.id,'Escuchar expresión','Escuchar '+x.spoken+' (voz de práctica)')).join('')+
    '<div class="shadow-card-actions">'+playbtn('original',r.id,'o:'+r.id,'Escuchar contexto original','Escuchar contexto original de '+r.phrase)+'</div>'+progressBtn('word',w)+'</article>';
  }
  function draw(){
   const selected=by('sh-track').value,query=norm(by('sh-search').value),mode=by('sh-view').value;
   const scoped=items.filter(r=>selected==='all'||String(r.track)===selected);
   let rows;
   if(mode==='words'){
    const map=new Map();
    scoped.forEach(r=>r.words.forEach(w=>{if(!map.has(w))map.set(w,[]);map.get(w).push(r)}));
    rows=Array.from(map,([key,refs])=>({key,refs})).filter(x=>!query||norm(words[x.key].word+' '+x.refs.map(r=>r.phrase+' '+r.meaning).join(' ')).includes(query));
   }else rows=scoped.filter(r=>!query||norm(r.phrase+' '+r.spoken+' '+r.context+' '+r.meaning).includes(query));
   const pageSize=Number(by('sh-size').value)||6,pages=Math.max(1,Math.ceil(rows.length/pageSize));page=Math.max(0,Math.min(page,pages-1));
   const at=page*pageSize,count=rows.length;
   list.innerHTML=rows.length?rows.slice(at,at+pageSize).map((r,i)=>mode==='words'?wordCard(r,at+i):phraseCard(r,at+i)).join(''):'<p>No hay resultados para esta búsqueda. Prueba otra palabra o selecciona todas las pistas.</p>';
   const done=rows.filter(r=>progress[pkey(mode==='words'?'word':'expression',mode==='words'?r.key:r.id)]==='done').length;
   by('sh-results').textContent=count?(at+1)+'–'+Math.min(at+pageSize,count)+' de '+count+' '+(mode==='words'?'palabras':'expresiones')+' · '+done+' dominadas':'0 resultados';
   by('sh-page').textContent='Página '+(page+1)+' de '+pages;
   by('sh-prev').disabled=page===0;by('sh-next').disabled=page>=pages-1;updateActive();
  }
  function reset(){stop('',false);status.textContent='Selecciona un audio de las tarjetas.';page=0;draw()}
  by('sh-view').onchange=reset;by('sh-track').onchange=reset;by('sh-size').onchange=reset;by('sh-search').oninput=reset;
  by('sh-prev').onclick=()=>{stop('Selecciona otro audio de las tarjetas.');page--;draw();by('sh-results').scrollIntoView?.({block:'nearest'})};
  by('sh-next').onclick=()=>{stop('Selecciona otro audio de las tarjetas.');page++;draw();by('sh-results').scrollIntoView?.({block:'nearest'})};
  list.onclick=e=>{
   const b=e.target.closest?.('[data-sh-action]');if(!b)return;
   const id=b.dataset.shId,action=b.dataset.shAction,r=items.find(r=>r.id===id);
   if(action==='word'&&words[id]){play(words[id].audio,words[id].word+' (voz de práctica)',b.dataset.playKey)}
   if(action==='phrase'&&r){play(r.phraseAudio,r.spoken+' (voz de práctica)',b.dataset.playKey)}
   if(action==='original'&&r){play(r.audio,r.phrase+' (contexto original orientativo)',b.dataset.playKey)}
   if(action==='full'&&r){stop();opts.openTrack?.(r)}
   if(action==='mark'){
    const value=b.dataset.mark,old=progress[id];
    if(old===value)delete progress[id];else progress[id]=value;saved();
    // Update buttons and progress, without removing focused control.
    const card=b.closest('article');
    for(const other of card.querySelectorAll('[data-mark]'))other.setAttribute('aria-pressed',String(progress[id]===other.dataset.mark));
    // Count updates through the existing render, then restore focus to the same status control.
    draw();
    for(const replacement of list.querySelectorAll('[data-mark]'))if(replacement.dataset.shId===id&&replacement.dataset.mark===value){replacement.focus();break}
   }
  };
  draw();
 }
 window.C1_SHADOW_PRACTICE={markup,init,pause:()=>stopCurrent()};
})();
