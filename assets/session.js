/* Shared same-tab sign-in state for Academia pages. */
(()=> {
  const api='https://ywqhwjvwhcptqvjlmyoz.supabase.co',key='sb_publishable_egVOrJz1z3T4-W3IrXBl9w_Z2o1s_Hq',storageKey='academia-session-v1';
  function clear(){try{sessionStorage.removeItem(storageKey)}catch{}}
  function save(s){if(!s?.access_token||!s?.refresh_token)return;try{sessionStorage.setItem(storageKey,JSON.stringify({access_token:s.access_token,refresh_token:s.refresh_token,expires_at:s.expires_at||Math.floor(Date.now()/1000)+(s.expires_in||3600),user:s.user}));sessionStorage.setItem('academia-welcome','1')}catch{}}
  function read(){try{const s=JSON.parse(sessionStorage.getItem(storageKey)||'null');return s?.access_token&&s?.refresh_token?s:null}catch{return null}}
  async function request(path,method='GET',body,s=null){const headers={apikey:key,'Content-Type':'application/json'};if(s?.access_token)headers.Authorization='Bearer '+s.access_token;const response=await fetch(api+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});const raw=await response.text();let data;try{data=JSON.parse(raw)}catch{data=raw}if(!response.ok){const e=new Error(data?.msg||data?.message||data?.error_description||'Ошибка запроса: '+response.status);e.status=response.status;throw e}return data}
  let pending=null;
  async function refresh(s){if(!pending)pending=(async()=>{try{const next=await request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:s.refresh_token});save(next);return next}catch(e){if(e.status===400||e.status===401||e.status===403)clear();throw e}finally{pending=null}})();return pending}
  async function ensure(s){if(!s)return null;return (s.expires_at||0)<=Math.floor(Date.now()/1000)+60?refresh(s):s}
  async function restore(){let s=read();if(!s)return null;try{s=await ensure(s);s.user=await request('/auth/v1/user','GET',undefined,s);save(s);return s}catch(e){if(e.status===401||e.status===403){clear();return null}if(e.status===400&&!read())return null;throw e}}
  async function signout(s){try{if(s)await request('/auth/v1/logout','POST',undefined,s)}finally{clear()}}
  
  // Return destinations are restricted to actual pages within this site.
  const siteRoot=new URL('./',location.href);
  const knownPages=new Set(['','index.html','english-lesson-1.html','english-lesson-1-aot.html','egypt-geography-history.html','pharaohs.html','russian-parts-of-speech.html','russian-noun.html']);
  const pendingKey='academia-registration-return-v1';
  function safeReturn(value){
    if(!value)return null;
    try{
      const u=new URL(value,siteRoot);
      if(u.origin!==siteRoot.origin||!u.pathname.startsWith(siteRoot.pathname)||!knownPages.has(u.pathname.slice(siteRoot.pathname.length)))return null;
      for(const k of ['account','return','return_to','section','code','error','error_description','access_token','refresh_token','token_hash','type','confirmed'])u.searchParams.delete(k);
      if(/(?:access_token|refresh_token|error_description|token_hash)=/i.test(u.hash))u.hash='';
      return u;
    }catch{return null}
  }
  function returnTarget(page=location.href){
    const u=new URL(page,siteRoot),p=u.searchParams;
    if(p.has('return_to'))return safeReturn(p.get('return_to'));
    const legacy=p.get('return');
    if(legacy&&knownPages.has(legacy+'.html'))return safeReturn(legacy+'.html'+(p.get('section')==='test'?'#test':''));
    return null;
  }
  function accountUrl(mode,page=location.href,section=''){
    const dest=returnTarget(page)||safeReturn(page)||siteRoot;
    if(section){dest.hash=section}
    const u=new URL(siteRoot);u.searchParams.set('account',mode);
    u.searchParams.set('return_to',dest.pathname+dest.search+dest.hash);
    return u.href;
  }
  function rememberReturn(target){
    const u=safeReturn(target);
    if(u)try{localStorage.setItem(pendingKey,JSON.stringify({target:u.href,expires:Date.now()+86400000}))}catch{}
  }
  function recalledReturn(){
    try{const item=JSON.parse(localStorage.getItem(pendingKey)||'null');if(item?.expires>Date.now())return safeReturn(item.target)}catch{}
    return null;
  }
  function forgetReturn(){try{localStorage.removeItem(pendingKey)}catch{}}
  window.AcademiaAuth={save,read,clear,request,ensure,restore,signout,safeReturn,returnTarget,accountUrl,rememberReturn,recalledReturn,forgetReturn};
})();