"use strict";
/* Public folder discovery, optional. Does not bypass permissions or need users to sign in. */
window.C1Drive=(()=>{
 const config=window.C1_DRIVE_CONFIG||{}, key=String(config.apiKey||'').trim();
 const enabled=Boolean(key), nameCache=new Map(), folderCache=new Map();
 const base='https://www.googleapis.com/drive/v3/files';
 function folderListing(id){
  if(!folderCache.has(id))folderCache.set(id,(async()=>{
    let page='', all=[];
    do{
      const params=new URLSearchParams({q:`'${id}' in parents and trashed = false`,fields:'nextPageToken,files(id,name,mimeType)',pageSize:'1000',supportsAllDrives:'true',includeItemsFromAllDrives:'true',key});
      if(page)params.set('pageToken',page);
      const response=await fetch(base+'?'+params.toString());
      if(!response.ok)throw new Error('Drive '+response.status+' en carpeta '+id);
      const result=await response.json();all.push(...(result.files||[]));page=result.nextPageToken||'';
    }while(page);
    return all;
  })());
  return folderCache.get(id);
 }
 async function resolve(name){
  if(!enabled)return null;
  if(!nameCache.has(name))nameCache.set(name,(async()=>{
    const folders=config.mediaFolderIds||[];
    // Each folder is listed only once per session; one inaccessible folder will not block the others.
    const listings=await Promise.allSettled(folders.map(folderListing));
    let anyOK=false;
    for(const result of listings){
      if(result.status!=='fulfilled')continue;
      anyOK=true;
      const files=result.value;
      const found=files.find(f=>f.name===name)||files.find(f=>f.name.replace(/\.[^.]+$/,'')===name.replace(/\.[^.]+$/,''));
      if(found)return found;
    }
    if(!anyOK)throw new Error('No se ha podido consultar ninguna carpeta. Comprueba permisos y API key.');
    return null;
  })());
  return nameCache.get(name);
 }
 function downloadUrl(id){return base+'/'+encodeURIComponent(id)+'?alt=media&key='+encodeURIComponent(key)}
 function previewUrl(id){return 'https://drive.google.com/file/d/'+encodeURIComponent(id)+'/preview'}
 return {enabled,resolve,downloadUrl,previewUrl,folderListing};
})();
