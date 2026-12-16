/* English C1 Academy v4.40 — grabaciones originales, audio diagnostics and editable A/B shadowing */
(() => {
 'use strict';
 const unit=Number((location.pathname.match(/unit(\d+)\.html/)||document.title.match(/Unidad\s*(\d+)/i)||[])[1]);
 const d=window[`U${unit}_DATA`];
 const storageKey=`EnglishC1Academy.shadow-cues.v440.unit${unit}`;
 let saved={};
 try{saved=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{}
 const ids={};
 (d?.shadow||[]).forEach(s=>(s.items||[]).forEach((it,i)=>{
  const meta=it[4];if(meta?.segment){ids[`${meta.key}:${meta.idx}`]=it}
 }));
 const f=n=>Number.isFinite(n)?Math.round(n*10)/10:0;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const getRange=(id)=>{const it=ids[id];const r=it?.[4]?.segment;if(!r)return null;const copy=saved[id]||{};return {start:Math.max(0,Number(copy.start??r.start)||0),end:Math.max(.5,Number(copy.end??r.end)||.5)}};
 function persist(id,values){saved[id]=values;try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{}}
 function applyControls(){
  document.querySelectorAll('[data-shadow-item]').forEach(card=>{
   if(card.querySelector('[data-v440-cues]'))return;
   const id=card.dataset.shadowItem;
   const range=getRange(id);
   if(!range)return;
   const audio=card.querySelector('audio[data-shadow-audio]');
   if(!audio)return;
   const phrase=ids[id][0];
   card.querySelectorAll('.c1-original-source').forEach(n=>{
    if(n.textContent.trim()==='MP3 individual') n.textContent='Segmento orientativo · ajustable';
   });
   const node=document.createElement('div');node.className='v440-cue-controls';node.dataset.v440Cues=id;
   node.innerHTML=`<p class="v440-cue-note"><strong>Expresión original:</strong> ${esc(phrase)}. El inicio y el final son estimaciones, no un recorte verificado auditivamente. Puedes ajustar los segundos escuchando el audio.</p>
    <div class="v440-cue-row"><label>Inicio (segundos) <input data-cue="start" inputmode="decimal" type="number" min="0" step="0.5" value="${range.start}"></label><label>Fin (segundos) <input data-cue="end" inputmode="decimal" type="number" min="0" step="0.5" value="${range.end}"></label>
    <button type="button" data-full-track="true">Escuchar pista completa</button><button type="button" data-cue-mark="start">Marcar inicio aquí</button><button type="button" data-cue-mark="end">Marcar final aquí</button></div>
    <p class="v440-cue-error" role="status" aria-live="polite">Se reproduce solo el intervalo indicado. Puedes escuchar la pista completa para localizar y ajustar la expresión.</p>`;
   audio.insertAdjacentElement('afterend',node);
  });
 }
 if(unit>=10&&unit<=12){
  const target=document.getElementById('view');
  if(target){new MutationObserver(applyControls).observe(target,{childList:true,subtree:true});applyControls();}
 }
 function cueAudio(audio){return audio?.matches('audio[data-shadow-audio]')?audio.closest('[data-shadow-item]'):null;}
 document.addEventListener('play',e=>{
  const audio=e.target,card=cueAudio(audio);if(!card)return;
  const r=getRange(card.dataset.shadowItem);if(!r||audio.dataset.fullTrack==='true')return;
  if(audio.readyState<1){audio.addEventListener('loadedmetadata',()=>{if(!audio.paused)audio.currentTime=r.start},{once:true});return;}
  if(audio.currentTime<r.start-.25||audio.currentTime>r.end-.25)audio.currentTime=r.start;
 },true);
 document.addEventListener('timeupdate',e=>{
  const audio=e.target,card=cueAudio(audio);if(!card||audio.dataset.fullTrack==='true')return;
  const r=getRange(card.dataset.shadowItem);if(!r||audio.paused||audio.dataset.v440Ending==='1')return;
  if(audio.currentTime>=r.end){
    audio.dataset.v440Ending='1';audio.pause();
    // The existing unit controller handles marking as heard and "3 escuchas".
    audio.dispatchEvent(new Event('ended',{bubbles:true}));
    Promise.resolve().then(()=>{audio.dataset.v440Ending='0'});
  }
 },true);
 document.addEventListener('change',e=>{
  const input=e.target;if(!input.matches('[data-v440-cues] input[data-cue]'))return;
  const id=input.closest('[data-v440-cues]').dataset.v440Cues;
  const container=input.closest('[data-v440-cues]');const a=Number(container.querySelector('[data-cue=start]').value),b=Number(container.querySelector('[data-cue=end]').value);
  const msg=container.querySelector('.v440-cue-error');
  if(!Number.isFinite(a)||!Number.isFinite(b)||a<0||b<=a){msg.textContent='Intervalo no válido: el final debe ser mayor que el inicio.';return;}
  const audio=container.closest('[data-shadow-item]')?.querySelector('audio');
  if(audio&&Number.isFinite(audio.duration)&&b>audio.duration){msg.textContent=`El audio dura ${f(audio.duration)} s; reduce el valor final.`;return;}
  persist(id,{start:f(a),end:f(b)});msg.textContent=`Fragmento ajustado: ${f(a)}–${f(b)} segundos. Se conserva en este navegador.`;
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-cue-mark],[data-full-track]');if(!b)return;
  const controls=b.closest('[data-v440-cues]'),audio=controls?.closest('[data-shadow-item]')?.querySelector('audio[data-shadow-audio]');if(!controls||!audio)return;
  const id=controls.dataset.v440Cues;
  if(b.hasAttribute('data-full-track')){
   audio.dataset.fullTrack='true';audio.currentTime=0;
   audio.play().catch(()=>{controls.querySelector('.v440-cue-error').textContent='No se pudo iniciar la reproducción. Comprueba que el MP3 está instalado.'});
   controls.querySelector('.v440-cue-error').textContent='Pista completa: utiliza «Marcar inicio/final aquí» durante la reproducción y después pulsa la pausa.';
   return;
  }
  const kind=b.dataset.cueMark;const input=controls.querySelector(`[data-cue=${kind}]`);input.value=f(audio.currentTime);input.dispatchEvent(new Event('change',{bubbles:true}));
  if(kind==='end')audio.pause();
  audio.dataset.fullTrack='false';
 });
 document.addEventListener('click',e=>{
  const repeat=e.target.closest('[data-shadow-repeat]');if(!repeat)return;
  const audio=repeat.closest('[data-shadow-item]')?.querySelector('audio[data-shadow-audio]');if(audio)audio.dataset.fullTrack='false';
 },true);
 document.addEventListener('error',e=>{
  const audio=e.target;if(!(audio instanceof HTMLMediaElement))return;
  const wrap=audio.parentElement;if(!wrap)return;
  let msg=wrap.querySelector('.v440-audio-alert');
  if(!msg){msg=document.createElement('p');msg.className='v440-audio-alert';msg.setAttribute('role','alert');audio.insertAdjacentElement('afterend',msg)}
  msg.textContent='No se pudo cargar este audio. Comprueba que el MP3 original está descomprimido en la carpeta de la academia y que la página se abre desde localhost.';
 },true);
 document.addEventListener('loadedmetadata',e=>{
  const audio=e.target;if(!(audio instanceof HTMLMediaElement))return;
  const msg=audio.parentElement?.querySelector('.v440-audio-alert');if(msg)msg.remove();
 },true);
})();
