'use strict';
/* Unified home-page listing for all published units, including future ones.
   Availability and URLs come exclusively from academy-unit-catalog.js. */
(()=>{
 const view=document.getElementById('view');
 if(!view)return;
 const catalog=Array.isArray(window.C1_UNIT_CATALOG)?window.C1_UNIT_CATALOG:[];
 const U2_KEY='english_c1_academy_ready_u2_v1';
 const U2=typeof UNIT2_DATA==='object'?UNIT2_DATA:null;
 function u2stats(){
   if(!U2)return{done:0,total:0,percent:0};
   let saved={},exam=null;
   try{const state=JSON.parse(localStorage.getItem(U2_KEY)||'null')||{};saved=state.tasks||{};exam=state.finalExam||null;}catch(_){}
   const a=U2.tasks.filter(t=>t.kind!=='reference'&&t.lesson!=='review');
   const n=a.filter(t=>saved[t.id]&&['graded','practised'].includes(saved[t.id].status)).length+(exam?.submitted?1:0);
   const total=a.length+1;
   return{done:n,total,percent:total?Math.round(n/total*100):0};
 }
 function refresh(){
   const cards=view.querySelector('.academy-units');
   if(cards){
     for(const u of catalog.filter(u=>u.available&&u.number>1)){
       const old=cards.children[u.number-1];
       if(!old)continue;
       if(old.matches(`a[data-academy-unit="${u.number}"]`))continue;
       const a=document.createElement('a');
       a.href=u.href;a.className='academy-unit available';a.dataset.academyUnit=String(u.number);
       const n=String(u.number).padStart(2,'0');
       const label=document.createElement('span');label.className='academy-num';label.textContent='UNIT '+n;
       const title=document.createElement('strong');title.textContent=u.title;
       a.append(label,title);
       if(u.number===2){
         const progress=document.createElement('span');progress.className='u2-progress-label';
         const track=document.createElement('span');track.className='academy-progress';
         const bar=document.createElement('span');bar.className='u2-progress-meter';bar.style.width='0%';
         track.append(bar);a.append(progress,track);
       }
       const open=document.createElement('span');open.className='academy-open';open.textContent='Abrir la unidad →';a.append(open);
       old.replaceWith(a);
     }
     const p=view.querySelector('.page-head .muted');
     if(p&&p.textContent.includes('Por ahora la Unit 1')){
       const ready=catalog.filter(x=>x.available).map(x=>x.number);
       p.textContent=`Las unidades ${ready.join(' y ')} están disponibles con actividades del Student’s Book y Workbook. Las siguientes se irán incorporando progresivamente.`;
     }
     const u2=cards.querySelector('[data-academy-unit="2"]');
     if(u2){
       const v=u2stats();const label=u2.querySelector('.u2-progress-label');
       const txt=`Progreso: ${v.done}/${v.total} · ${v.percent}%`;
       if(label&&label.textContent!==txt)label.textContent=txt;
       const bar=u2.querySelector('.u2-progress-meter');
       if(bar&&bar.style.width!==v.percent+'%')bar.style.width=v.percent+'%';
     }
   }
   const rows=view.querySelectorAll('.progress-unit');
   if(rows.length>=2){
     const r=rows[1],v=u2stats(),sm=r.querySelector('small');
     if(sm){sm.dataset.unit2Progress='true';const txt=`${v.done}/${v.total} actividades · ${v.percent}%`;if(sm.textContent!==txt)sm.textContent=txt;}
     const last=r.lastElementChild;
     if(last&&!last.matches('a[data-academy-unit="2"]')){
       const a=document.createElement('a');a.href='unidades/02/unit2.html';a.className='btn secondary';a.dataset.academyUnit='2';a.textContent='Entrar →';last.replaceWith(a);
     }
   }
 }
 const obs=new MutationObserver(()=>{obs.disconnect();try{refresh()}finally{obs.observe(view,{childList:true,subtree:true})}});
 obs.observe(view,{childList:true,subtree:true});refresh();
 window.addEventListener('storage',e=>{if(e.key===U2_KEY)refresh()});
})();
