(() => {
  if(window.self!==window.top||navigator.onLine===false)return;
  const key='academia-welcome';
  const params=new URLSearchParams(location.search);
  if(params.has('account'))return;
  if(window.AcademiaAuth?.read())return;
  try { if(sessionStorage.getItem(key))return } catch {}
  const seen=()=>{try {sessionStorage.setItem(key,'1')}catch {}};
  function action(mode){return AcademiaAuth.accountUrl(mode);}
  const style=document.createElement('style');
  style.textContent=`
    .welcome-account{box-sizing:border-box;width:min(28rem,calc(100% - 2rem));max-height:90vh;padding:1.55rem;border:1px solid #d5dacd;border-radius:1rem;background:#fffdf7;color:#20352f}
    .welcome-account::backdrop{background:#10231f9c}
    .welcome-account h2{color:inherit;margin:0 0 .55rem}
    .welcome-account p{margin:0 0 1.15rem}
    .welcome-account .welcome-actions{display:flex;flex-wrap:wrap;gap:.55rem}
    .welcome-account a,.welcome-account button{display:inline-block;padding:.55rem .85rem;border-radius:.45rem;background:#18554c;color:white;text-decoration:none;font:inherit;border:0;cursor:pointer}
    .welcome-account a+ a,.welcome-account .welcome-guest{background:#e8efe7;color:#18554c}
    .welcome-account .welcome-guest{display:block;margin-top:.85rem}
    .welcome-account :focus-visible{outline:2px solid #98631b;outline-offset:3px}
  `;
  document.head.append(style);
  const dialog=document.createElement('dialog');
  dialog.className='welcome-account';
  dialog.setAttribute('aria-labelledby','welcome-account-title');
  dialog.innerHTML='<h2 id="welcome-account-title">Добро пожаловать в St. Mark Academia</h2><p>Создай аккаунт, чтобы сохранять результаты в личном кабинете. Материалы и тесты доступны и гостям.</p><div class="welcome-actions"><a>Зарегистрироваться</a><a>Войти</a></div><button type="button" class="welcome-guest">Продолжить как гость</button>';
  const [signup,signin]=dialog.querySelectorAll('a');
  signup.href=action('register');
  signin.href=action('login');
  signup.addEventListener('click',seen);
  signin.addEventListener('click',seen);
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{seen();dialog.remove()});
  document.body.append(dialog);
  dialog.showModal();
})();
