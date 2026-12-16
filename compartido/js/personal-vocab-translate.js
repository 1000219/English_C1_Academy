/* Sugerencias de traducción inglés-español. Solo se consulta MyMemory tras una acción explícita. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.C1PersonalVocabTranslate=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const norm=x=>String(x||'').normalize('NFKC').toLocaleLowerCase('en').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();
 function local(term,dictionary,personal=[]){
  const key=norm(term);
  if(!key)return [];
  const found=[],seen=new Set();
  function add(text,source){
   if(typeof text!=='string'||!text.trim()||seen.has(norm(text)))return;
   seen.add(norm(text));found.push({text:text.trim(),source});
  }
  for(const card of personal)if(norm(card.term)===key)add(card.translation,'Tu vocabulario');
  if(dictionary&&Object.prototype.hasOwnProperty.call(dictionary,key)&&Array.isArray(dictionary[key]))
   for(const meaning of dictionary[key])add(meaning,'Bibliotecas de English C1 Academy');
  return found;
 }
 function decode(value){
  const named={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
  return String(value||'').replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,(all,key)=>{
   if(key[0]!=='#')return named[key.toLowerCase()]??all;
   const code=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):parseInt(key.slice(1),10);
   return code>0&&code<=0x10ffff&&!(code>=0xd800&&code<=0xdfff)?String.fromCodePoint(code):all;
  }).trim();
 }
 async function online(term,{fetcher=globalThis.fetch,signal}={}){
  const q=String(term||'').trim();
  if(!q||new TextEncoder().encode(q).length>500)throw new Error('Escribe una palabra o expresión más corta.');
  const url=new URL('https://api.mymemory.translated.net/get');
  url.searchParams.set('q',q);url.searchParams.set('langpair','en|es');
  const response=await fetcher(url.toString(),{method:'GET',credentials:'omit',referrerPolicy:'no-referrer',signal});
  if(!response.ok)throw new Error('Servicio de traducción no disponible.');
  const result=await response.json();
  if(Number(result.responseStatus)!==200||result.quotaFinished===true)throw new Error('Servicio de traducción no disponible.');
  const translated=decode(result.responseData?.translatedText);
  if(!translated||translated.length>500||/MYMEMORY WARNING|QUERY LENGTH LIMIT EXCEEDED|PLEASE SELECT TWO DISTINCT LANGUAGES/i.test(translated))throw new Error('No hay una sugerencia disponible.');
  return {text:translated,source:'MyMemory · traducción automática sugerida'};
 }
 return {local,online};
});
