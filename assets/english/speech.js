/* Play pre-generated Azure Speech recordings; never send a key to the browser. */
(async function(){
  const script=document.currentScript;
  const root=new URL("./audio/",script.src);
  function ready(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn,{once:true});else fn();}
  try{
    const response=await fetch(new URL("manifest.json",root),{cache:"no-cache"});
    if(!response.ok)return;
    const manifest=await response.json();
    if(!manifest.files||manifest.voice!=="en-GB-SoniaNeural")return;
    ready(()=>{
      const svg='<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15 9a4 4 0 0 1 0 6M18 5a9 9 0 0 1 0 14"/></svg>';
      let audio=null,playing=null;
      function stop(){if(audio){audio.pause();audio=null}if(playing){playing.classList.remove("playing");playing.removeAttribute("aria-busy");playing=null}}
      const style=document.createElement("style");style.textContent=".azure-pronounce{display:inline-flex!important;align-items:center;justify-content:center;vertical-align:middle;min-width:30px;min-height:30px;margin:0 6px 0 0;padding:5px;border:0;border-radius:6px;color:#28634d;background:#e8f0e9;cursor:pointer}.azure-pronounce:hover,.azure-pronounce.playing{background:#28634d;color:#fff}.azure-pronounce:focus-visible{outline:2px solid #28634d;outline-offset:2px}.azure-speech-note{font-size:.84rem;color:var(--muted,#66746d);margin:8px 0 12px}";document.head.append(style);
      let count=0;
      for(const td of document.querySelectorAll("td.word[lang=en]")){
        const word=td.textContent.trim(),file=manifest.files[word];
        if(typeof file!=="string"||!/^\d{3}\.mp3$/.test(file))continue;
        if(td.querySelector(".azure-pronounce"))continue;
        const b=document.createElement("button");b.type="button";b.className="azure-pronounce";b.setAttribute("aria-label","Прослушать: "+word);b.title="British English · "+word;b.innerHTML=svg;
        b.addEventListener("click",async()=>{
          if(playing===b){stop();return}
          stop();const current=new Audio(new URL(file,root).href);audio=current;playing=b;b.classList.add("playing");b.setAttribute("aria-busy","true");
          current.addEventListener("ended",()=>{if(audio===current)stop()},{once:true});
          current.addEventListener("error",()=>{if(audio===current){stop();b.title="Запись недоступна. Попробуйте ещё раз."}},{once:true});
          try{await current.play()}catch{if(audio===current){stop();b.title="Не удалось воспроизвести запись. Попробуйте ещё раз."}}
        });td.prepend(b);count++;
      }
      if(count){const first=document.querySelector("td.word .azure-pronounce");const box=first?.closest(".panel");if(box){const heading=box.querySelector("h2");if(heading){const note=document.createElement("p");note.className="azure-speech-note";note.textContent="British English · Microsoft Azure Speech. Нажми на динамик рядом со словом.";heading.after(note)}}}
    });
  }catch(e){/* Dictionary remains usable if audio is not deployed yet. */}
})();