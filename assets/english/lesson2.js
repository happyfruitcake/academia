/* Lesson 2 · St. Mark Academia */
(() => {
'use strict';
const groups=[["Types of homes — Виды жилья",[["a home","дом, жилище"],["a house","дом, здание"],["a detached house","отдельно стоящий дом",0],["a semi-detached house","дом из двух примыкающих друг к другу жилых частей",1],["a terraced house","дом в ряду соединённых домов",2],["a country cottage","небольшой загородный дом",3],["a flat","квартира",4],["upstairs","наверху, на верхнем этаже"],["downstairs","внизу, на нижнем этаже"]]],["Rooms — Части дома",[["a bathroom","ванная комната"],["a bedroom","спальня"],["a dining room","столовая"],["a hall","холл, прихожая"],["a kitchen","кухня"],["a living room","гостиная"],["stairs","лестница"],["a garden","сад"]]],["Furniture — Мебель и предметы дома",[["a table","стол"],["a sofa","диван"],["a bed","кровать"],["a bookcase","книжный шкаф",5],["a sink","кухонная раковина",8],["a chair","стул"],["an armchair","кресло",12],["a wardrobe","платяной шкаф",6],["a bath","ванна"],["a cooker","плита с духовкой",10],["a coffee table","журнальный столик",13],["a mirror","зеркало"],["a shower","душ"],["a fridge","холодильник",14],["a chest of drawers","комод",7],["a toilet","унитаз, туалет"],["a cupboard","шкафчик"],["a washbasin","умывальник",9],["a window","окно"],["a kettle","чайник",11],["a door","дверь"],["a clock","часы"],["a picture","картина"],["furniture","мебель"]]],["Household equipment — Бытовые приборы",[["an iron","утюг"],["a hairdryer","фен"],["a TV","телевизор"],["a games console","игровая приставка",15],["a laptop","ноутбук"],["an electric shower","душ с электрическим нагревом воды"],["electricity","электричество"],["energy consumption","энергопотребление"],["a watt","ватт"]]],["Daily routines — Распорядок дня",[["get up","вставать"],["have breakfast","завтракать"],["have a shower","принимать душ"],["brush my teeth","чистить зубы"],["get dressed","одеваться"],["go to school","идти в школу"],["start school","начинать занятия в школе"],["have lunch","обедать"],["finish school","заканчивать занятия в школе"],["get home","приходить домой"],["do my homework","делать домашнее задание"],["go to bed","ложиться спать"],["in the morning","утром"],["in the afternoon","днём"],["in the evening","вечером"],["at school","в школе"]]],["Prepositions of place — Предлоги места",[["in","в"],["on","на"],["under","под"],["above","над"],["behind","за, позади"],["in front of","перед"],["next to","непосредственно рядом с"],["near","недалеко от"],["between","между"],["opposite","напротив"]]],["Useful words — Слова из заданий к контрольной",[["homeless","бездомный"],["cheap","дешёвый"],["expensive","дорогой"],["valuable","ценный"],["a collection","коллекция"],["famous for","известный чем-либо"],["the UK","Великобритания"],["a pound","фунт стерлингов"],["milk","молоко"],["a book","книга"],["some","некоторое количество; несколько"],["any","какое-либо количество (в вопросах и отрицаниях)"]]],["Birthday — День рождения (дополнительные слова)",[["a birthday","день рождения"],["a birthday cake","торт на день рождения"],["a present","подарок"],["a balloon","воздушный шарик"],["a flower","цветок"],["a birthday card","поздравительная открытка"],["a shop","магазин"],["be ready","быть готовым"],["late","поздно; опоздавший"],["What's up?","Как дела? Что случилось?"],["Calm down!","Успокойся!"],["Talk soon!","Скоро поговорим!"],["Awesome!","Здорово!"]]]];
const recordings={"a habit":"001.mp3","good habits":"002.mp3","bad habits":"003.mp3","get up":"004.mp3","go to bed":"005.mp3","get up late":"006.mp3","go to bed early":"007.mp3","get up on time":"008.mp3","have breakfast":"009.mp3","eat fast food":"010.mp3","have my phone in bed":"011.mp3","a messy bedroom":"012.mp3","be tired":"013.mp3","be hungry":"014.mp3","be late for school":"015.mp3","in the morning":"016.mp3","too":"017.mp3","a bedroom":"018.mp3","a living room":"019.mp3","a kitchen":"020.mp3","a dining room":"021.mp3","a bathroom":"022.mp3","a garden":"023.mp3","a bed":"024.mp3","a sofa":"025.mp3","an armchair":"026.mp3","a chair":"027.mp3","a table":"028.mp3","a coffee table":"029.mp3","a bookcase":"030.mp3","a wardrobe":"031.mp3","a cupboard":"032.mp3","a fridge":"033.mp3","a bath":"034.mp3","a mirror":"035.mp3","a window":"036.mp3","a book":"037.mp3","a pen":"038.mp3","a calculator":"039.mp3","a rucksack":"040.mp3","a present":"041.mp3","a birthday card":"042.mp3","a birthday cake":"043.mp3","an apple":"044.mp3","a flower":"045.mp3","a tree":"046.mp3","a mouse":"047.mp3","a hamster":"048.mp3","early":"049.mp3","late":"050.mp3","very":"051.mp3","a lot of":"052.mp3","some":"053.mp3","any":"054.mp3","in":"055.mp3","on":"056.mp3","next to":"057.mp3","between":"058.mp3","messy":"059.mp3","on time":"060.mp3","a wall":"061.mp3","a gate":"062.mp3","a soldier":"063.mp3","a cadet":"064.mp3","a captain":"065.mp3","a uniform":"066.mp3","a horse":"067.mp3","a map":"068.mp3","a scarf":"069.mp3","a potato":"070.mp3","a training camp":"071.mp3","barracks":"072.mp3","a dining hall":"073.mp3","headquarters":"074.mp3","a mission":"075.mp3","train":"076.mp3","clean the room":"077.mp3","read a book":"078.mp3","be ready":"079.mp3","work together":"080.mp3","determined":"081.mp3","strong":"082.mp3","clever":"083.mp3","tidy":"084.mp3","hungry":"085.mp3","brave":"086.mp3","a home":"087.mp3","a house":"088.mp3","a detached house":"089.mp3","a semi-detached house":"090.mp3","a terraced house":"091.mp3","a country cottage":"092.mp3","a flat":"093.mp3","upstairs":"094.mp3","downstairs":"095.mp3","a hall":"096.mp3","stairs":"097.mp3","a sink":"098.mp3","a cooker":"099.mp3","a shower":"100.mp3","a chest of drawers":"101.mp3","a toilet":"102.mp3","a washbasin":"103.mp3","a kettle":"104.mp3","a door":"105.mp3","a clock":"106.mp3","a picture":"107.mp3","furniture":"108.mp3","an iron":"109.mp3","a hairdryer":"110.mp3","a TV":"111.mp3","a games console":"112.mp3","a laptop":"113.mp3","an electric shower":"114.mp3","electricity":"115.mp3","energy consumption":"116.mp3","a watt":"117.mp3","have a shower":"118.mp3","brush my teeth":"119.mp3","get dressed":"120.mp3","go to school":"121.mp3","start school":"122.mp3","have lunch":"123.mp3","finish school":"124.mp3","get home":"125.mp3","do my homework":"126.mp3","in the afternoon":"127.mp3","in the evening":"128.mp3","at school":"129.mp3","under":"130.mp3","above":"131.mp3","behind":"132.mp3","in front of":"133.mp3","near":"134.mp3","opposite":"135.mp3","homeless":"136.mp3","cheap":"137.mp3","expensive":"138.mp3","valuable":"139.mp3","a collection":"140.mp3","famous for":"141.mp3","the UK":"142.mp3","a pound":"143.mp3","milk":"144.mp3","a birthday":"145.mp3","a balloon":"146.mp3","a shop":"147.mp3","What's up?":"148.mp3","Calm down!":"149.mp3","Talk soon!":"150.mp3","Awesome!":"151.mp3"};
const photoMap={"e2-v-q03":0,"e2-v-q04":2,"e2-v-q09":5,"e2-v-q10":6,"e2-v-q11":7,"e2-v-q12":8,"e2-v-q13":9,"e2-v-q14":10,"e2-v-q15":11,"e2-v-q16":12,"e2-v-q17":13};
const $=s=>document.querySelector(s),el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
const link=(text,href,cls)=>{const a=el('a',text,cls);a.href=href;return a};
const button=(text,cls)=>{const b=el('button',text,cls);b.type='button';return b};
const picture=(index,label='Фото предмета')=>{const p=el('span',null,'photo');p.setAttribute('role','img');p.setAttribute('aria-label',label);p.style.backgroundPosition=(index%4*100/3)+'% '+(Math.floor(index/4)*100/3)+'%';return p};
let currentAudio=null,currentButton=null,speechJob=0;
function endSpeech(job){if(job!==speechJob)return;if(currentButton){currentButton.classList.remove('playing');currentButton.removeAttribute('aria-busy')}currentButton=null;currentAudio=null}
function speak(word,b){
 const job=++speechJob;if(currentAudio){currentAudio.pause();currentAudio=null}if(currentButton){currentButton.classList.remove('playing');currentButton.removeAttribute('aria-busy')}
 currentButton=b;b.classList.add('playing');b.setAttribute('aria-busy','true');b.title='Microsoft Azure Speech · '+word;
 const previous=b.parentElement?.querySelector('.speech-error');if(previous)previous.remove();
 let failed=false;const fail=()=>{if(failed||job!==speechJob)return;failed=true;const msg=el('span','Запись Azure не загрузилась. Попробуй ещё раз.','speech-error');msg.setAttribute('role','status');b.parentElement?.append(msg);if(currentAudio)currentAudio.pause();endSpeech(job)};
 const file=recordings[word];if(!file){fail();return}
 const audio=new Audio('./assets/english/audio/'+file);currentAudio=audio;
 audio.addEventListener('ended',()=>endSpeech(job),{once:true});audio.addEventListener('error',fail,{once:true});audio.play().catch(fail);
}
function speakButton(word){const b=button('🔊','speak');b.setAttribute('aria-label','Прослушать: '+word);b.title='Microsoft Azure Speech · British English · '+word;b.onclick=()=>speak(word,b);return b}
function renderDictionary(){
 const holder=$('#dictionary-content'),jump=$('#group-jump');
 groups.forEach(([name,items],i)=>{const section=el('section');section.id='words-'+i;const h=el('h3',name),grid=el('div',null,'dictionary');section.append(h,grid);jump.append(link(name.split(' — ')[0],'#'+section.id));
  for(const [word,tr,pic] of items){const row=el('div',null,'word-row');if(pic!==undefined)row.append(picture(pic,word+' — '+tr));const t=el('div',null,'word-text'),en=el('strong',word);en.lang='en-GB';t.append(en,el('small',tr));row.append(t,speakButton(word));grid.append(row)}holder.append(section)
 });
}
const preps=[['in','в','in'],['on','на','on'],['under','под','under'],['above','над','above'],['behind','за','behind'],['in front of','перед','front'],['next to','рядом с','next'],['near','недалеко','near'],['between','между','between'],['opposite','напротив','opposite']];
for(const [word,tr,key] of preps){const tile=el('div',null,'prep'),d=el('div',null,'diagram');d.dataset.prep=key;d.setAttribute('aria-hidden','true');d.append(el('div',null,'cube'),el('div',null,'cube'),el('div',null,'ball'));tile.append(d,el('strong',word),el('p',tr),speakButton(word));$('#prep-diagrams').append(tile)}
renderDictionary();
const groupSel=$('#card-group');groupSel.append(new Option('Все темы ('+groups.flatMap(g=>g[1]).length+')','all'));groups.forEach(([name,items],i)=>groupSel.append(new Option(name+' ('+items.length+')',String(i))));
let deck=[],cardIndex=0,flipped=false;
function setDeck(shuffle=false){deck=(groupSel.value==='all'?groups.flatMap(g=>g[1]):groups[Number(groupSel.value)][1]).slice();if(shuffle)for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}cardIndex=0;flipped=false;renderCard()}
function renderCard(){
 const [word,tr,pic]=deck[cardIndex],f=$('#flashcard');f.replaceChildren();f.classList.toggle('flipped',flipped);f.setAttribute('aria-label',flipped?'Перевернуть карточку, русский перевод: '+tr:'Перевернуть карточку, английское слово: '+word);f.setAttribute('aria-pressed',String(flipped));
 if(pic!==undefined)f.append(picture(pic,flipped?tr:'Иллюстрация к слову'));
 const text=el('strong',flipped?tr:word);text.lang=flipped?'ru':'en-GB';f.append(text,el('small',flipped?'Нажми, чтобы увидеть английский':'Нажми, чтобы увидеть перевод'));
 $('#card-count').textContent='Карточка '+(cardIndex+1)+' из '+deck.length;$('#card-progress').style.width=((cardIndex+1)/deck.length*100)+'%';
 $('#card-prev').disabled=cardIndex===0;$('#card-next').textContent=cardIndex===deck.length-1?'Сначала ↺':'Далее →';
 $('#card-speak').setAttribute('aria-label','Прослушать: '+word)
}
groupSel.onchange=()=>setDeck();$('#shuffle-cards').onclick=()=>setDeck(true);$('#flashcard').onclick=()=>{flipped=!flipped;renderCard()};$('#card-prev').onclick=()=>{if(cardIndex>0){cardIndex--;flipped=false;renderCard()}};$('#card-next').onclick=()=>{cardIndex=(cardIndex+1)%deck.length;flipped=false;renderCard()};$('#card-speak').onclick=()=>speak(deck[cardIndex][0],$('#card-speak'));setDeck();
let session=null,profile=null,authError=null;
const account=$('#account');
const authReady=(async()=>{account.textContent='Проверяем вход…';try{
 session=await AcademiaAuth.restore();if(session){const rows=await AcademiaAuth.request('/rest/v1/profiles?id=eq.'+encodeURIComponent(session.user.id),'GET',undefined,session);profile=rows[0];if(!profile)throw Error('Профиль не найден.')}
 account.replaceChildren();if(profile){const exit=button('Выйти','secondary');exit.onclick=async()=>{exit.disabled=true;await AcademiaAuth.signout(session).catch(()=>{});location.reload()};account.append(el('span',profile.display_name),link(profile.role==='student'?'Мои результаты':'Результаты','./?view=results','account-shortcut'),link('Задания','./?view=assignments','account-shortcut'),exit)}
 else account.append(link('Войти',AcademiaAuth.accountUrl('login')),link('Регистрация',AcademiaAuth.accountUrl('register')));
 }catch(err){authError=err;account.replaceChildren(link('Войти снова',AcademiaAuth.accountUrl('login')));account.append(el('span','Сеанс не проверен','muted'))}})();
const states=new Map();
const sectionNames={
 'english-lesson-2-vocab':[[0,'Выбери слово или перевод'],[32,'Напиши по-английски']],
 'english-lesson-2-quiz':[[0,'There is / There are'],[8,'A / an, some, any'],[15,'Предлоги места'],[25,'Have got / has got'],[29,'Daily routines'],[35,'Составь предложения'],[40,'Исправь ошибки'],[42,'Переведи на английский']]
};
function makeControl(q,i,changed){
 const box=el('div',null,'question');box.append(el('h3',(i+1)+'. '+q.prompt));
 if(photoMap[q.id]!==undefined)box.append(picture(photoMap[q.id]));
 let get,reset,lock;
 if(q.answer_kind==='order'){
  const bank=el('div',null,'token-bank'),sentence=el('div',null,'sentence');box.append(el('p','Нажимай слова в правильном порядке. Чтобы вернуть слово, нажми его в собранном предложении.','muted'),bank,sentence);
  sentence.setAttribute('aria-label','Составленное предложение');let pool=[],chosen=[],disabled=false;
  function draw(){bank.replaceChildren();sentence.replaceChildren();for(const index of pool){const b=button(q.options[index],'token');b.disabled=disabled;b.onclick=()=>{if(disabled)return;pool=pool.filter(x=>x!==index);chosen.push(index);draw();changed()};bank.append(b)}for(const index of chosen){const b=button(q.options[index],'token');b.disabled=disabled;b.onclick=()=>{if(disabled)return;chosen=chosen.filter(x=>x!==index);pool.push(index);pool.sort((a,b)=>a-b);draw();changed()};sentence.append(b)}}
  reset=()=>{pool=q.options.map((_,j)=>j);chosen=[];draw()};get=()=>chosen.length===q.options.length?chosen.map(j=>q.options[j]):null;lock=value=>{disabled=value;draw()};reset();
 }else if(/^e2-[vg]-t/.test(q.id)){
  const input=el('input',null,'answer-text');input.type='text';input.lang='en-GB';input.autocomplete='off';input.autocapitalize='off';input.spellcheck=false;input.maxLength=300;input.placeholder='Type in English';input.setAttribute('aria-label',q.prompt);input.oninput=changed;box.append(input);get=()=>input.value.trim()||null;reset=()=>input.value='';lock=v=>input.disabled=v;
 }else{
  const list=el('div',null,'options');q.options.forEach((value,j)=>{const label=el('label',null,'option'),input=el('input');input.type='radio';input.name=q.id;input.value=String(j);input.onchange=changed;label.append(input,el('span',value));list.append(label)});box.append(list);
  get=()=>{const selected=list.querySelector('input:checked');return selected?Number(selected.value):null};reset=()=>list.querySelectorAll('input').forEach(x=>x.checked=false);lock=v=>list.querySelectorAll('input').forEach(x=>x.disabled=v);
 }
 const feedback=el('div',null,'feedback');feedback.setAttribute('aria-live','polite');box.append(feedback);
 return {box,feedback,get,reset,lock};
}
async function loadQuiz(host){
 const quizId=host.dataset.quiz;if(states.has(quizId))return;states.set(quizId,'loading');host.replaceChildren(el('p','Загружаем задания…','muted'));
 try{
 await authReady;
 if(authError)throw Error('Не удалось проверить вход. Открой сайт в сети и войди снова.');
 const questions=await AcademiaAuth.request('/rest/v1/questions?quiz_id=eq.'+encodeURIComponent(quizId)+'&order=position','GET',undefined,session);
 if(!Array.isArray(questions)||!questions.length)throw Error('Задания ещё не доступны.');
 host.replaceChildren();const state={controls:new Map(),busy:false,reviewed:false};states.set(quizId,state);
 const info=el('p',profile?.role==='student'?'Результат сохранится в личном кабинете.':profile?.role==='teacher'?'Режим преподавателя: результат не сохраняется.':'Гостевой режим: результат не сохраняется.','muted');
 if(!profile)info.append(document.createTextNode(' '),link('Войти',AcademiaAuth.accountUrl('login')));
 const count=el('div',null,'muted'),progress=el('div',null,'progressbar'),fill=el('span');progress.append(fill);host.append(info,count,progress);
 const update=()=>{const answered=[...state.controls.values()].filter(c=>c.get()!==null).length;count.textContent='Отвечено: '+answered+' из '+questions.length;fill.style.width=answered/questions.length*100+'%';if(!state.reviewed)for(const c of state.controls.values())if(c.box.dataset.state==='missing'&&c.get()!==null){delete c.box.dataset.state;c.feedback.textContent=''}};
 const sections=new Map(sectionNames[quizId]||[]);for(const [i,q] of questions.entries()){if(sections.has(i))host.append(el('h2',sections.get(i),'section-title'));const control=makeControl(q,i,update);state.controls.set(q.id,control);host.append(control.box)}
 const footer=el('div',null,'quiz-footer'),submit=button(profile?.role==='student'?'Проверить и сохранить результат':'Проверить тест'),retry=button('Пройти ещё раз','secondary'),status=el('div',null,'quiz-result');status.setAttribute('role','status');retry.hidden=true;footer.append(submit,retry);host.append(footer,status);update();
 function reset(){state.reviewed=false;for(const c of state.controls.values()){c.lock(false);c.reset();delete c.box.dataset.state;c.feedback.textContent=''}submit.disabled=false;retry.hidden=true;status.textContent='';update();host.scrollIntoView({behavior:'smooth',block:'start'})}
 retry.onclick=reset;submit.onclick=async()=>{
  if(state.busy||state.reviewed)return;const answers={};let missing=0,first=null;
  for(const [id,c] of state.controls){const value=c.get();if(value===null){missing++;if(!first)first=c;c.box.dataset.state='missing';c.feedback.textContent='Ответь на вопрос.'}else answers[id]=value}
  if(missing){status.textContent='Осталось заданий: '+missing;first.box.scrollIntoView({behavior:'smooth',block:'center'});return}
  state.busy=true;submit.disabled=true;for(const c of state.controls.values())c.lock(true);status.textContent='Проверяем ответы…';
  try{
   if(session)session=await AcademiaAuth.ensure(session);const saved=profile?.role==='student';const result=await AcademiaAuth.request('/rest/v1/rpc/'+(saved?'submit_quiz':'practice_quiz'),'POST',{p_quiz:quizId,p_answers:answers},session);
   for(const d of result.details){const c=state.controls.get(d.question_id);if(!c)continue;c.box.dataset.state=d.correct?'correct':'wrong';c.feedback.textContent=(d.correct?'✓ Верно!':'✗ Правильный ответ: '+d.correct_label)+'\n'+d.explanation}
   state.reviewed=true;status.replaceChildren(document.createTextNode('Итог: '+result.score+' / '+result.total+'. '+(saved&&result.id?'Результат сохранён.':'Результат не записан.')));if(saved&&result.id)status.append(document.createTextNode(' '),link('Мои результаты','./?view=results'));retry.hidden=false;
  }catch(err){status.textContent='Не удалось проверить: '+err.message+'. Ответы остались на странице.';for(const c of state.controls.values())c.lock(false);submit.disabled=false}finally{state.busy=false}
 };
 }catch(e){states.delete(quizId);host.replaceChildren(el('p','Не удалось загрузить тест: '+e.message,'error'));const b=button('Повторить','secondary');b.onclick=()=>loadQuiz(host);host.append(b)}
}
const tabs=['material','cards','vocab-test','general-test'];
let activeTab=null;
function route(scroll=false){const hash=location.hash.slice(1),selected=tabs.includes(hash)?hash:'material';if(!profile)for(const a of account.querySelectorAll('a')){const mode=new URL(a.href).searchParams.get('account');if(mode==='login'||mode==='register')a.href=AcademiaAuth.accountUrl(mode);}document.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==selected);document.querySelectorAll('[data-tab]').forEach(a=>{if(a.dataset.tab===selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(selected==='vocab-test')loadQuiz($('#quiz-vocabulary .quiz-content'));if(selected==='general-test')loadQuiz($('#quiz-grammar .quiz-content'));if(scroll&&selected!==activeTab){if(tabs.includes(hash))$('.lesson-tabs').scrollIntoView({block:'start'});else requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView({block:'start'}))}activeTab=selected}
window.addEventListener('hashchange',()=>route(true));route();
})();