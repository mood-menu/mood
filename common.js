const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const live=!!(window.CFG&&CFG.url&&CFG.key);
const local=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
async function loadMenu(){
  if(!live) return local('mood')||structuredClone(DEFAULT);
  try{
    const stop=new AbortController();setTimeout(()=>stop.abort(),6000);
    const r=await fetch(CFG.url+'/rest/v1/menu?id=eq.1&select=data',{headers:{apikey:CFG.key},cache:'no-store',signal:stop.signal});
    if(!r.ok) throw new Error(r.status);
    const j=await r.json(), d=j[0]?j[0].data:structuredClone(DEFAULT);
    try{localStorage.setItem('mood-cache',JSON.stringify(d))}catch(e){}
    return d;
  }catch(e){
    // لوحة التحكم ماتفتحش على نسخة قديمة، عشان ماتحفظش فوق الأسعار الجديدة
    if(location.pathname.includes('admin')){document.body.textContent='مش قادر أوصل لقاعدة البيانات، حدّث الصفحة.';throw e}
    return local('mood-cache')||structuredClone(DEFAULT);
  }
}
