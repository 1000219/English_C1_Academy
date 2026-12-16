'use strict';
// Reading preferences shared with the twelve units.
(()=>{
 const themeKey='english_c1_academy_theme',fontKey='english_c1_academy_font_scale';
 let theme='light',scale=1;
 try {
  if(localStorage.getItem(themeKey)==='dark')theme='dark';
  const stored=Number(localStorage.getItem(fontKey)||1);
  if(Number.isFinite(stored))scale=Math.max(.9,Math.min(1.7,stored));
 }catch{}
 function apply(){
  document.documentElement.dataset.theme=theme;
  document.documentElement.style.fontSize=16*scale+'px';
  document.documentElement.classList.toggle('academy-large-text',scale>=1.3);
  const button=document.querySelector('[data-library-theme]');
  if(button){button.textContent=theme==='dark'?'☀':'☾';button.setAttribute('aria-pressed',String(theme==='dark'));button.setAttribute('aria-label',theme==='dark'?'Activar modo claro':'Activar modo oscuro');}
 }
 document.addEventListener('click',e=>{
  const font=e.target.closest('[data-library-font]'),toggle=e.target.closest('[data-library-theme]');
  if(!font&&!toggle)return;
  if(font)scale=Math.round(Math.max(.9,Math.min(1.7,scale+Number(font.dataset.libraryFont)*.1))*10)/10;
  if(toggle)theme=theme==='dark'?'light':'dark';
  apply();
  try{localStorage.setItem(themeKey,theme);localStorage.setItem(fontKey,String(scale))}catch{}
 });
 apply();
})();
