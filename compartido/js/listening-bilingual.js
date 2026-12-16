'use strict';
// Panel común para los ejercicios del libro y el laboratorio de shadowing.
window.C1_LISTENING_BILINGUAL=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function render(en,es,options={}){
   if(!en)return '';
   const bilingual=Boolean(es);
   const search=options.search?'<div class="listening-search"><label for="trans-search">Buscar palabra o frase en inglés</label><input id="trans-search" type="search" lang="en" placeholder="Search transcript"></div>':'';
   const english='<section class="listening-language" aria-label="Texto original en inglés"><h3>Inglés · original</h3>'+search+'<div '+(options.search?'id="transcript" ':'')+'class="listening-text" lang="en" tabindex="0" role="region" aria-label="Transcripción en inglés">'+esc(en)+'</div></section>';
   const spanish=bilingual?'<section class="listening-language" aria-label="Traducción al español"><h3>Español · traducción didáctica</h3><div class="listening-text" lang="es" tabindex="0" role="region" aria-label="Traducción al español">'+esc(es)+'</div></section>':'';
   return '<details class="listening-bilingual '+esc(options.className||'')+'"'+(options.open?' open':'')+'><summary>'+(bilingual?'Transcripción original y traducción al español':'Transcripción original de la pista')+'</summary><div class="listening-bilingual-grid">'+english+spanish+'</div>'+(bilingual?'<p class="listening-note">Traducción didáctica, no oficial. Intenta comprender primero el audio y consulta el español cuando lo necesites.</p>':'')+'</details>';
 }
 return {render};
})();
