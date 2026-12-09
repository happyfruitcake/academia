(() => {
  const selector='img:not(header img), figure svg[role="img"]';
  const style=document.createElement('style');
  style.textContent=`
    .zoomable-image{cursor:zoom-in}
    .zoomable-image:focus-visible{outline:2px solid currentColor;outline-offset:3px}
    .image-viewer{padding:0;border:0;border-radius:12px;width:max-content;max-width:96vw;max-height:94vh;background:#182220;color:#fff;overflow:auto}
    .image-viewer::backdrop{background:#101615df}
    .image-viewer-actions{display:flex;justify-content:flex-end;padding:.4rem .65rem}
    .image-viewer-media{display:grid;place-items:center;padding:0 .6rem .6rem}
    .image-viewer-media img,.image-viewer-media svg{display:block;width:auto;height:auto;max-width:calc(96vw - 1.2rem);max-height:calc(94vh - 4.5rem);object-fit:contain;background:white}
    .image-viewer-media svg{width:min(86vw,66vh)}
  `;
  document.head.append(style);
  const viewer=document.createElement('dialog');
  viewer.className='image-viewer';
  viewer.setAttribute('aria-label','Просмотр изображения');
  const actions=document.createElement('div');
  actions.className='image-viewer-actions';
  const close=document.createElement('button');
  close.type='button';
  close.textContent='Закрыть ×';
  const media=document.createElement('div');
  media.className='image-viewer-media';
  actions.append(close);
  viewer.append(actions,media);
  document.body.append(viewer);
  let opener;
  function enable(){
    document.querySelectorAll(selector).forEach(item=>{
      if(viewer.contains(item)||item.closest('a,button')||item.classList.contains('zoomable-image'))return;
      item.classList.add('zoomable-image');
      item.setAttribute('tabindex','0');
      item.setAttribute('role','button');
      if(!item.getAttribute('aria-label'))item.setAttribute('aria-label',item.alt||'Увеличить изображение');
    });
  }
  function show(item,trigger=item){
    opener=trigger;
    const clone=item.cloneNode(true);
    clone.removeAttribute('tabindex');
    clone.removeAttribute('class');
    clone.removeAttribute('width');
    clone.removeAttribute('height');
    clone.setAttribute('role','img');
    if(item instanceof HTMLImageElement){
      clone.src=item.currentSrc||item.src;
      clone.loading='eager';
    }
    media.replaceChildren(clone);
    viewer.showModal();
    close.focus();
  }
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('button[data-image-preview]');
    if(trigger){
      const image=document.getElementById(trigger.dataset.imagePreview);
      if(image instanceof HTMLImageElement)show(image,trigger);
      return;
    }
    const item=event.target.closest('.zoomable-image');
    if(item)show(item);
  });
  document.addEventListener('keydown',event=>{
    if((event.key==='Enter'||event.key===' ')&&event.target.matches('.zoomable-image')){
      event.preventDefault();
      show(event.target);
    }
  });
  close.addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
  viewer.addEventListener('close',()=>{media.replaceChildren();if(opener?.isConnected)opener.focus()});
  new MutationObserver(enable).observe(document.body,{childList:true,subtree:true});
  enable();
})();
