'use strict';
// Selected external source links. No third-party requests are made until a learner opens a link.
(()=>{
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const type={video:'Vídeo',pdf:'PDF',web:'Web'};
const link=(resource)=>'<li class="grammar-external-item"><div class="grammar-external-meta">'+E(type[resource.type]||'Recurso')+' · '+E(resource.level)+' · '+E(resource.publisher)+'</div><a href="'+E(resource.url)+'" target="_blank" rel="noopener noreferrer">'+E(resource.title)+' <span class="grammar-external-new">(nueva pestaña)</span></a><p>'+E(resource.focus)+'</p></li>';
function render(topic,compact=false){
 const r=topic?.perezosos;if(!r)return '';
 const heading=compact?'h4':'h3';
 const title=compact?topic.title:'Ampliación · Inglés para Perezosos';
 const missing=r.match==='missing';
 let availability=missing?'No se ha localizado un vídeo o apunte específico de Inglés para Perezosos para este tema. El enlace alternativo sí trata el contenido.':r.match==='partial'?'Recurso relacionado: cubre parte del tema, no todas las estructuras del libro.':'Vídeos y materiales de la autora seleccionados para este tema.';
 const search=missing?'<p><a href="https://www.youtube.com/@inglesparaperezosos/search?query='+encodeURIComponent(r.query)+'" target="_blank" rel="noopener noreferrer">Buscar '+E(topic.title)+' en el canal (nueva pestaña)</a></p>':'';
 let ul=r.items.length?'<ul class="grammar-external-list">'+r.items.map(link).join('')+'</ul>':'';
 return '<div class="grammar-enrichment"><'+heading+'>'+E(title)+'</'+heading+'><p>'+E(r.focus)+'</p><p class="grammar-external-availability">'+E(availability)+'</p>'+ul+(r.alternative?'<p class="grammar-external-alternative"><strong>Alternativa específica · British Council</strong></p><ul class="grammar-external-list">'+link(r.alternative)+'</ul>':'')+search+'</div>';
}
window.C1_GRAMMAR_ENRICHMENT={render};
})();
