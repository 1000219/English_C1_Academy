'use strict';
// Load only the selected unit: static scripts work from a local ZIP and GitHub Pages.
(()=>{
 const candidate=Number(new URLSearchParams(location.search).get('unit'));
 const n=Number.isInteger(candidate)&&candidate>=1&&candidate<=12?candidate:1;
 const prefix='unidades/'+String(n).padStart(2,'0')+'/';
 function load(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error(src));document.head.appendChild(s)})}
 load(prefix+'estudio-data.js?v=451').then(()=>{
   const {unit,topics}=window.C1_STUDY_UNIT;
   if(unit.number!==n)throw Error('Datos de unidad incorrectos');
   window.C1_STUDY.units[n-1]=unit;window.C1_STUDY.topics=topics;
   const p=new URLSearchParams(location.search);
   const needsGrammar=p.get('tab')==='shadow'&&p.get('general')!=='1';
   return (needsGrammar?load(prefix+'grammar-shadowing-data.js?v=456').catch(()=>{window.C1_GRAMMAR_SHADOWING_ERROR=true}):Promise.resolve()).then(()=>load('compartido/js/study.js?v=457'));
 }).catch(()=>{const panel=document.getElementById('study-panel');panel.textContent='No se pudieron cargar los datos de estudio. Descomprime el ZIP completo y conserva las carpetas compartido y unidades.';panel.setAttribute('role','alert')});
})();
