/* Installation on supported browsers, without changing sign-in state. */
(() => {
  if (window.top !== window.self) return;
  const script = document.currentScript;
  const root = new URL('../', script.src);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register(new URL('sw.js', root), {scope: root.pathname})
      .catch(error => console.warn('Academia offline setup:', error));
  }
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (location.pathname !== root.pathname && location.pathname !== root.pathname + 'index.html') return;
  let installEvent = null;
  let button = null;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installEvent = event;
    if (button) button.hidden = standalone();
  });
  window.addEventListener('appinstalled', () => {
    installEvent = null;
    if (button) button.hidden = true;
  });
  if (document.getElementById('academia-install')) return;
  const header = document.querySelector('header');
  if (!header || standalone()) return;
  const style = document.createElement('style');
  style.textContent = `
    #academia-install { color:#28634d;background:#edf2eb;border:1px solid #cbd9ce;padding:.45rem .8rem;font-size:.88rem;font-weight:600;white-space:nowrap;border-radius:8px; }
    #academia-install:hover { background:#deeadf; }
    #academia-install[hidden] {display:none!important}
    #academia-install-help {width:min(27rem,calc(100% - 2rem));box-sizing:border-box;padding:1.4rem;border:1px solid #d5dacd;border-radius:12px;background:#fff;color:#24382f}
    #academia-install-help::backdrop {background:#162e24a0}
    #academia-install-help h2 {margin-top:0;font: bold 1.3rem Georgia,serif}
    #academia-install-help p {margin:.8rem 0;white-space:normal}
    #academia-install-help button {margin-top:.7rem}
  `;
  document.head.append(style);
  button = document.createElement('button');
  button.id = 'academia-install';
  button.type = 'button';
  button.textContent = 'Установить приложение';
  header.append(button);
  button.addEventListener('click', async () => {
    if (installEvent) {
      const prompt = installEvent;
      installEvent = null;
      try { await prompt.prompt(); const choice = await prompt.userChoice; if (choice.outcome === 'accepted') button.hidden = true; return; } catch {}
    }
    const dialog = document.createElement('dialog');
    dialog.id = 'academia-install-help';
    dialog.setAttribute('aria-labelledby','academia-install-title');
    dialog.innerHTML = '<h2 id="academia-install-title">Установка Academia</h2><p><strong>Windows:</strong> открой меню Chrome или Edge и выбери установку сайта как приложения. Также можно воспользоваться значком установки в адресной строке.</p><p><strong>Android:</strong> в Chrome открой меню ⋮ и выбери «Установить приложение» или «Добавить на главный экран».</p><p><strong>iPhone и iPad:</strong> в Safari нажми «Поделиться» → «На экран Домой».</p><button type="button">Закрыть</button>';
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove());
    document.body.append(dialog);
    dialog.showModal();
  });
})();
