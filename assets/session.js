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
  window.AcademiaAuth={save,read,clear,request,ensure,restore,signout};
})();