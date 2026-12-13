import {cases, categories, levels} from './scenarios.js';
import {summarize, training, isCorrect, percent, sanitize} from './engine.js';
import {icon, art} from './icons.js';

const $ = selector => document.querySelector(selector);
const main = $('main');
const channels = ['phone','msg','mail','web'];
const menu = [['home','game','Тренажёр'],['stats','stats','Статистика'],['guide','book','Памятка']];
const key = 'antiscam.progress.v1';
let rows = [];
try { rows = sanitize(JSON.parse(localStorage.getItem(key))); }
catch { $('#warning').hidden=false; }
function save() {
  try { localStorage.setItem(key,JSON.stringify(rows)); }
  catch { $('#warning').hidden=false; }
}
let category=-1, status='all', round, view;
function header() {
  $('nav').innerHTML=menu.map(([page,name,label]) =>
    `<a href="#${page}" ${view===page?'aria-current="page"':''}>${icon(name)}${label}</a>`).join('');
  const points=summarize(rows).points;
  $('#score').innerHTML=`${icon('trophy',22)} ${points} баллов`;
}
const startButton = `<button class="primary" data-action="start">Начать тренировку ${icon('arrow',22)}</button>`;
function home() {
 main.innerHTML=`
 <section class="hero">
   <div><h1>Распознаешь <span>обман?</span></h1>
   <p>Проверь, как ты реагируешь на уловки мошенников в звонках, сообщениях и письмах.</p>
   <div class="actions">${startButton}<small>6 ситуаций · ≈ 3 мин</small></div></div>
   <img src="assets/hero.svg" alt="">
 </section>
 <section class="library">
   <div class="row"><h2>Все ситуации <span class="count"></span></h2>
   <label class="select">${icon('filter',18)}<select aria-label="Статус прохождения">
   ${[['all','Все статусы'],['new','Новые'],['done','Решённые'],['error','С ошибкой']].map(([value,label])=>`<option value="${value}" ${status===value?'selected':''}>${label}</option>`).join('')}
   </select>${icon('down',18)}</label></div>
   <div class="tabs">${['Все',...categories].map((label,i)=>`<button data-cat="${i-1}">${icon(['all',...channels][i],18)}${label}</button>`).join('')}</div>
   <div class="grid" id="cards"></div>
 </section>`;
 $('select').onchange=e=>{status=e.target.value;cards()};
 cards();
}
function cards() {
 const {latest} = summarize(rows);
 const state = c => !latest.has(c.id)?'new':isCorrect(latest.get(c.id))?'done':'error';
 const filtered=cases.filter(c=>(category===-1||c.category===category)&&(status==='all'||state(c)===status));
 document.querySelectorAll('[data-cat]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.cat===category)));
 $('.count').textContent=filtered.length;
 $('#cards').innerHTML=filtered.map(c=>`
 <button class="card" data-id="${c.id}">
  <span class="row">${art(c.art)}<span class="level l${c.level}"><i></i><i></i><i></i>${levels[c.level]}</span></span>
  <strong>${c.title}</strong><span class="intro">${c.intro}</span>
  <span class="row bottom"><span class="channel">${icon(channels[c.category],17)} ${categories[c.category]}
  ${state(c)==='new'?'':state(c)==='done'?'<b class="good">Решено</b>':'<b class="bad">Ошибка</b>'}</span>
  <span class="go">${icon('arrow',19)}</span></span>
 </button>`).join('') || `<div class="empty">Ситуаций с такими фильтрами нет.<br><button data-action="clear" class="soft">Сбросить фильтры</button></div>`;
}
function begin(list) {
 round={list,answers:[],returnTo:view==='quiz'?'home':view,scroll:view==='quiz'?0:window.scrollY};
 view='quiz';
 history.pushState({},'','#quiz');
 render();
}
function simulation(c) {
 const call=c.category===0;
 return `<div class="mock m${c.category}">
   <div class="sender">${art(c.art)}<div><strong>${c.from}</strong><small>${c.detail}</small></div></div>
   ${c.subject?`<h3>${c.subject}</h3>`:''}
   ${call&&window.speechSynthesis?`<button class="listen" data-action="listen">${icon('volume')} <span>Прослушать звонок</span></button>`:''}
   ${c.lines.map(line=>`<p>${line}</p>`).join('')}
 </div>`;
}
function quiz() {
 const {list,answers}=round;
 const n=answers.length;
 if(n===list.length) return result();
 const c=list[n];
 main.innerHTML=`<section class="task">
   <div class="row"><button class="link" data-action="leave">${icon('back')} Выйти</button> <small>Ситуация ${n+1} из ${list.length}</small></div>
   <div class="steps">${list.map((_,i)=>`<span class="${i<n?(isCorrect(answers[i])?'green':'red'):i===n?'current':''}"></span>`).join('')}</div>
   <h1>${c.title}</h1>
   <div class="columns">${simulation(c)}
    <div><h2>Как поступишь?</h2>
    <div class="choices">${c.choices.map((text,i)=>`<button data-answer="${i}"><span>${'АБВ'[i]}</span>${text}</button>`).join('')}</div>
    <div id="response" aria-live="polite"></div></div></div>
   </section>`;
}
function answer(index) {
 const {list,answers}=round;
 const c=list[answers.length];
 const row={id:c.id,answer:index,time:Date.now()};
 answers.push(row);
 rows.push(row);
 save();
 header();
 const ok=isCorrect(row);
 document.querySelectorAll('[data-answer]').forEach((el,i)=>{
   el.disabled=true;
   if(i===c.correct || i===index) {
     el.setAttribute('aria-label',(i===c.correct?'Верный ответ. ':'Твой ответ, ошибка. ')+c.choices[i]);
     el.className=i===c.correct?'right':'wrong';
     el.firstElementChild.innerHTML=icon(i===c.correct?'check':'x');
   }
 });
 $('.current').className=ok?'green':'red';
 $('#response').innerHTML=`
 <article class="${ok?'right':'wrong'}"><strong>${ok?'Верно!':'Есть вариант безопаснее'}</strong>
 <h3>${c.risk?'Есть признаки обмана':'Явных признаков обмана нет'}</h3><b>${c.clue}</b><p>${c.why}</p></article>
 <button class="primary" data-action="${list.length===1?'leave':'next'}">${list.length===1?'Вернуться':list.length===answers.length?'Узнать результат':'Дальше'} ${icon('arrow')}</button>`;
 $('#response button').focus({preventScroll:true});
 $('#response').scrollIntoView({block:'nearest'});
}
function result() {
 const {list,answers}=round;
 const {right,total,accuracy}=summarize(answers);
 main.innerHTML=`<section class="panel result">
 ${icon('trophy',60)}<h1>${right===total?'Без ошибок!':'Тренировка завершена'}</h1>
 <p>Верных ответов — ${right} из ${total} · Точность ${accuracy}%</p>
 ${list.map((c,i)=>`<details><summary class="${isCorrect(answers[i])?'good':'bad'}">${icon(isCorrect(answers[i])?'check':'x')}${c.title}${icon('down')}</summary><p>Твой ответ — ${c.choices[answers[i].answer]}.</p><p><b>${c.choices[c.correct]}.</b> ${c.why}</p></details>`).join('')}
 <div class="actions"><button class="primary" data-action="${right===total?'start':'retry'}">${right===total?'Новая тренировка':'Повторить ошибки'} ${icon('repeat')}</button><a href="#stats">Статистика →</a><a href="#home">На главную</a></div></section>`;
}
function speak(button) {
 if(window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); button.querySelector('span').textContent='Прослушать звонок'; return; }
 const item=round.list[round.answers.length];
 const voice=new SpeechSynthesisUtterance(item.lines.join(' '));
 voice.lang='ru-RU';
 voice.rate=0.95;
 const label=button.querySelector('span');
 label.textContent='Остановить';
 voice.onend=()=>label.textContent='Прослушать звонок';
 voice.onerror=e=>label.textContent=['canceled','interrupted'].includes(e.error)?'Прослушать звонок':'Озвучка недоступна · Повторить';
 window.speechSynthesis.speak(voice);
}
function stats() {
 const {right,total,accuracy,points,byCategory,latest}=summarize(rows);
 const recent=rows.slice(-10);
 main.innerHTML=`<section class="page"><h1>Статистика</h1>
 <div class="grid">
 ${[['Пройдено',total+' из '+cases.length],['Точность',total?accuracy+'%':'—'],['Баллы',points+' из '+cases.length*10]].map(([label,n])=>`<div class="panel metric">${label}<strong>${n}</strong></div>`).join('')}</div>
 <p>За каждую ситуацию с верным ответом — 10 баллов. Учитывается последняя попытка.</p>
 <div class="columns">
 <section class="panel"><h2>Верные ответы</h2>
 ${byCategory.map((a,i)=>`<div class="row barlabel">${categories[i]}<strong>${a.right} из ${a.total}</strong></div><div class="bar"><div style="width:${percent(a.right,a.total)}%"></div></div>`).join('')}</section>
 <section class="panel"><h2>Последние попытки</h2>
 ${recent.length?`<div class="chart">${recent.map((r,i)=>{
   const part=recent.slice(0,i+1);
   const v=percent(part.filter(isCorrect).length,part.length);
   const name=cases.find(c=>c.id===r.id).title;
   return `<div title="${name} · ${v}%"><div style="height:${v}%"><small>${v}%</small></div></div>`;
 }).join('')}</div><small>Точность с начала серии, слева направо. Учтены все ответы, включая повторы, за последние 10 попыток или меньше.</small>`:'<p>Пройди первую ситуацию, и здесь появится график точности.</p>'}
 </section></div>
 <div class="actions">${right<total?`<button class="primary" data-action="errors">Повторить ошибки (${total-right}) ${icon('repeat')}</button>`:startButton}
 ${total?'<button class="link" data-action="reset">Сбросить прогресс</button>':''}</div>
 ${total?`<section class="panel history"><h2>Разбор ситуаций</h2>${[...latest.values()].sort((a,b)=>b.time-a.time).map(r=>{
  const c=cases.find(c=>c.id===r.id);
  return `<details><summary class="${isCorrect(r)?'good':'bad'}">${icon(isCorrect(r)?'check':'x')}${c.title}${icon('down')}</summary><p>${c.why}</p><button class="soft" data-id="${c.id}">Пройти ещё раз</button></details>`;
 }).join('')}</section>`:''}
 <p>Прогресс хранится только в этом браузере. Результат отражает ответы в тренажёре, а не уровень защиты в реальной жизни.</p></section>`;
}
function guide() {
 const rules=[
 ['phone','Звонят из банка','Если просят перевести деньги или продиктовать код, положи трубку. Свяжись с банком через приложение или по номеру с карты.'],
 ['msg','Знакомый просит денег','Даже знакомый голос можно подделать. Позвони человеку по старому номеру и уточни просьбу, прежде чем отправлять деньги.'],
 ['mail','Пришло срочное письмо','Не переходи к оплате через ссылку в письме. Открой приложение магазина или службы доставки самостоятельно и проверь заказ.'],
 ['web','На сайте просят данные','Проверь адрес сайта. Значок замка не гарантирует честность продавца. Не сообщай код с оборота карты, чтобы получить перевод.']
 ];
 main.innerHTML=`<section class="page"><h1>Памятка</h1><p>Когда тебя торопят, сделай паузу и проверь информацию самостоятельно.</p>
 <div class="columns">${rules.map(([name,title,body])=>`<article class="panel">${icon(name,30)}<h2>${title}</h2><p>${body}</p></article>`).join('')}</div>
 <article class="panel"><h2>Если уже передал данные карты или деньги</h2><p>Сразу свяжись с банком по официальному номеру, заблокируй карту и сообщи об операции. Сохрани переписку и чеки. Обратись в полицию.</p>
 <a href="https://www.cbr.ru/faq/information_security/" target="_blank" rel="noopener">Рекомендации Банка России ↗</a></article>${startButton}</section>`;
}
function render() {
 window.speechSynthesis?.cancel();
 header();
 ({home,quiz,stats,guide})[view]();
 main.focus({preventScroll:true});
 window.scrollTo(0,0);
}
function route() {
 const page=location.hash.slice(1);
 view=page==='quiz'&&round?'quiz':menu.some(([v])=>v===page)?page:'home';
 if(view!=='quiz') round=null;
 if(page!==view) history.replaceState({},'','#'+view);
 render();
}
window.addEventListener('hashchange',route);
$('dialog').onclose=()=>{
 if($('dialog').returnValue==='reset') { rows=[]; save(); status='all'; render(); }
};
main.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button || button.disabled) return;
 const {cat,id,answer:choice,action}=button.dataset;
 if(cat!==undefined) { category=Number(cat); cards(); return; }
 if(id) return begin([cases.find(c=>c.id===id)]);
 if(choice!==undefined) {
   window.speechSynthesis?.cancel();
   $('.listen')?.remove();
   return answer(+choice);
 }
 switch(action) {
   case 'start': begin(training(rows));break;
   case 'clear': status='all'; category=-1; $('select').value=status; cards();break;
   case 'leave': {
      const {returnTo,scroll}=round;
      history.replaceState({},'','#'+returnTo); route(); window.scrollTo(0,scroll); break;
   }
   case 'next':render();break;
   case 'listen':speak(button);break;
   case 'reset':$('dialog').showModal();break;
   case 'errors': {
     const {latest}=summarize(rows);
     begin(cases.filter(c=>latest.has(c.id)&&!isCorrect(latest.get(c.id))));break;
   }
   case 'retry':begin(round.list.filter((_,i)=>!isCorrect(round.answers[i])));break;
 }
});
route();
