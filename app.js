'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const events = [
  {year:'1798',label:'热质说的裂痕',tag:'01 / 从实验出发',title:'摩擦，能不断制造热吗？',summary:'伦福德在火炮镗孔中观察到持续的摩擦生热。如果热是一种储量有限的“流体”，源源不断的热又从何而来？这道裂痕，并没有立刻推翻旧理论。',image:'rumford',quote:'只要摩擦继续，<br>热就继续产生。',caption:'伦福德的实验提出了一个难题',paragraphs:['在热力学建立以前，热质说把热解释为一种可以在物体之间流动的、无重量的物质。热从高温物体流向低温物体，在这个框架中被理解为“热质”的转移。','1798 年，伦福德发表了对炮管镗孔过程中生热的研究。摩擦持续发生时，热似乎也能持续产生。这使“热质来自哪里”成为旧理论必须回答的问题。','实验提供了挑战，却没有立即使所有人放弃热质说。后来的卡诺仍在这一理论背景中研究热机。这提醒我们：新证据出现与旧解释退出，常常并不同步。']},
  {year:'1824',label:'效率极限的追问',tag:'02 / 一个工程师的问题',title:'热机，究竟能做到多好？',summary:'卡诺把具体蒸汽机抽象成一般热机：在给定的两个热源之间，是否存在与工作物质无关的效率极限？他的正确洞见，诞生在热质说的旧框架中。',image:'carnot',quote:'机器可以改进，<br>极限能被突破吗？',caption:'卡诺对理想可逆热机的追问',paragraphs:['1824 年，萨迪·卡诺发表《关于火的动力的思考》。他把注意力从某一种蒸汽机的机械细节，转向热机普遍能够达到的效果。','他的理想循环由两段等温过程与两段绝热过程组成。可逆性使循环能够作为效率上限的比较基准，而最高效率不依赖某一种特定的工作物质。','卡诺当时仍采用热质守恒的解释。因此，本页实验采用的是后来以能量守恒和第二定律重建的现代卡诺模型，不能直接当作卡诺当年的推导。','现代公式 ηmax = 1 − Tc/Th 中，温度必须使用开尔文。最高效率取决于两个绝对温度的比值，不能简单说只取决于温差。相同温差，并不一定意味着相同效率。']},
  {year:'1834',label:'思想有了图像',tag:'03 / 保存与重述',title:'让抽象思想，成为可算的图。',summary:'克拉珀龙用压强—体积图重述卡诺循环，把难以传播的论述转成可视、可算的工程语言。思想的传播，有时与思想的提出同样关键。',formula:'W = ∮ p dV',quote:'一条曲线，<br>连接理论与机器。',caption:'循环在 p–V 图上围成的面积，表示净功',paragraphs:['卡诺的著作最初并未广泛传播。1834 年，埃米尔·克拉珀龙用数学和图形重述卡诺的研究，使它更容易被后来的工程师与物理学家理解。','在压强—体积图上，准静态过程的边界功可以用曲线下的面积表示；闭合循环围成的有向面积则对应循环净功。','图像不仅是插图，也是一种新的论证和计算语言。克拉珀龙的重述成为开尔文、克劳修斯等人接触卡诺思想的重要途径。']},
  {year:'1842',label:'热与功相当',tag:'04 / 不同路径的证据',title:'热与功，可以彼此转化。',summary:'迈尔从生理和气体性质出发，焦耳从电流生热与搅水实验出发。他们沿着不同路径，指向热与机械能之间确定的数量关系。',image:'joule',quote:'功没有消失，<br>它改变了形式。',caption:'迈尔与焦耳分别推动热功相当的认识',paragraphs:['1842 年，德国医生罗伯特·迈尔发表了关于能量转化的论述，并利用气体比热关系估算热功当量。','焦耳则通过电流生热、机械搅水等不同实验，研究机械功与热量之间的确定关系。他在 1843 年报告热功当量研究，此后继续改进测量。','在桨轮搅水实验中，下降重物带动水中的桨轮。重物损失的重力势能，可通过水的温度升高表现出来。本页用一组明确给定的现代教学参数，帮助理解这一数量关系。','这些实验并不意味着热与功是物体内部储存的两种物质。现代热力学把它们理解为能量跨越系统边界的两种传递方式。']},
  {year:'1847',label:'能量守恒的综合',tag:'05 / 从实验到普遍原理',title:'不同的变化，有共同的账本。',summary:'亥姆霍兹将机械、电、热等领域的线索纳入统一的能量守恒原理。热力学第一定律逐渐成为处理能量收支的基础。',formula:'ΔU = Q − W',quote:'形式可以变化，<br>总量必须守恒。',caption:'静止封闭系统的能量收支',paragraphs:['1847 年，亥姆霍兹发表关于力的守恒的论文，为不同物理过程中的守恒关系提供了统一的论述。第一定律的建立是多条研究路径逐渐汇合的结果。','对静止封闭系统，忽略宏观动能和势能变化时，ΔU = Q − W。这里 Q 以系统吸热为正，W 以系统对外做功为正。','第一定律回答数量的收支，却还不能单独决定一个过程是否能自发发生。它允许写出很多在能量账本上平衡、却不会自行发生的过程。这正是下一步问题的入口。']},
  {year:'1850',label:'守恒与方向并立',tag:'06 / 一个关键的调和',title:'能量守恒，却不能任意转化。',summary:'克劳修斯将焦耳的热功相当与卡诺的效率极限重新联系起来：热可以转化为功，但循环热机受到过程方向性的限制。',image:'clausius',quote:'多少，与方向，<br>是两个问题。',caption:'克劳修斯重建热机理论的逻辑',paragraphs:['1850 年，克劳修斯把能量守恒与卡诺研究中的有效思想结合起来。他放弃了热质守恒的前提，却保留了热机效率存在极限的核心结论。','第二定律的克劳修斯表述是：不可能把热从低温物体传到高温物体，而不引起其他变化。冰箱能把热送向高温处，是因为它需要输入功，并对外界产生其他影响。','对于工作于两个热源之间的循环热机，总有热量排向低温热源。这里的循环条件很重要；不能把这一说法无条件套用到任意单个热力过程。','第一定律管能量收支，第二定律管过程可行性。两者并立，才能完整解释热机。']},
  {year:'1851',label:'开尔文的重建',tag:'07 / 同一个原理的两种表述',title:'旧洞见，获得新的根基。',summary:'开尔文用动力理论重新审视热，并给出第二定律的另一种表述。卡诺的效率极限，在新的热理论中重新站稳了脚跟。',formula:'Qₕ = W + Q꜀',quote:'守住那个洞见，<br>重写它的解释。',caption:'第一、第二定律共同约束循环热机',paragraphs:['开尔文早年通过克拉珀龙的工作接触卡诺理论，并致力于建立不依赖特定物质性质的温标。焦耳的实验则推动他重新理解热的本性。','1851 年，他发表了关于热的动力理论的工作，阐述了第二定律的另一种形式。现代常用的开尔文—普朗克表述强调：循环装置不能只从一个热源吸热，将其全部转化为功而不产生其他影响。','克劳修斯表述与开尔文—普朗克表述看似谈论不同设备，却指向同一类过程限制。违背其中一个的装置，可以与其他合适装置组合，从而违背另一个。']},
  {year:'1865',label:'熵获得名字',tag:'08 / 为方向性找到状态量',title:'用“熵”，描述过程的方向。',summary:'克劳修斯引入“熵”这一名称。能量描述数量的收支，熵则为可逆性与不可逆性提供了精确的热力学语言。',image:'clausius',quote:'能量守恒，<br>总熵不减。',caption:'后一句须在孤立系统条件下理解',paragraphs:['1865 年，克劳修斯为这一新的状态量命名为“熵”（entropy）。对可逆过程，熵变可以通过 δQrev/T 的积分来计算。','孤立系统的熵不会减少。可逆过程的总熵不变，不可逆过程使总熵增加。单个非孤立系统的熵则可以减少，例如冷却时向环境输出熵。','熵不只是“混乱程度”的日常比喻。讨论热力学过程时，系统边界、热量传递与绝对温度，才是计算与判断所需的明确条件。','本页传热实验中，两物体构成绝热整体，能量总量保持不变，而热从高温物体传向低温物体的过程中，总熵逐渐增加。']},
  {year:'1906',label:'低温极限的新问题',tag:'09 / 来自物理化学的追问',title:'当温度逼近绝对零度。',summary:'能斯特热定理从低温化学平衡问题中发展出来，将热力学带向新的极限。第三定律的形成，延续了实验问题推动理论前进的路径。',formula:'T → 0 K',quote:'边界之处，<br>又有新的规律。',caption:'低温极限带来新的热力学约束',paragraphs:['1906 年前后，能斯特在低温化学平衡研究的背景下提出热定理。这条研究路径与早期热机工程的出发点有所不同。','在现代常见表述中，具有唯一基态的完美晶体，其熵在温度趋近绝对零度时趋近于零。条件不能省略：残余熵等现象提醒我们，并非任意材料都可以直接套用最简表述。','绝对零度不能由有限步骤达到，是与第三定律密切相关的不可达原理。能斯特因热化学研究获得 1920 年诺贝尔化学奖。']},
  {year:'1930s',label:'回头确认基础',tag:'10 / 逻辑顺序与历史顺序',title:'为什么最后才有“第零”？',summary:'热平衡的传递性早已用于测温，但“第零定律”的命名出现得更晚。编号强调它在逻辑上的基础地位，而不是它被认识的先后。',formula:'A ∼ C，B ∼ C ⇒ A ∼ B',quote:'大厦建起之后，<br>再为地基命名。',caption:'“第零”反映逻辑上的优先性',paragraphs:['如果两个系统分别与第三个系统处于热平衡，它们彼此也处于热平衡。这个传递性使温度可以成为比较不同物体热状态的共同尺度。','温度计之所以能够工作，正是因为它能通过与被测系统达到热平衡来比较温度。热平衡不是“含有相同热量”，也不要求两物体具有相同内能。','“第零定律”的明确命名通常与福勒在 20 世纪 30 年代的工作联系在一起。资料把一个确切年份写成首次提出时间，但不同史述会区分命名、讲授与出版，本页采用年代标注。','至此回看，热力学的历史顺序与逻辑顺序并不相同。先有具体机器和测量问题，后来才逐步形成系统的理论语言。']},
  {year:'1977', label:'远离平衡', tag:'11 / 耗散结构', title:'流动之中，为什么会出现秩序？', summary:'从下方加热一层液体，温差足够大时，原本静止的液体可能形成规则的对流胞。普里高津对非平衡热力学、特别是耗散结构的研究，在这一年获得诺贝尔化学奖。', image:'prigogine', paragraphs:window.atlasPeople.prigogine.sections.flatMap(section=>section.paragraphs)}
];

const people = window.atlasPeople;

let eventIndex = 0;
let lastDialogTrigger = null;
const dialog = $('#reading-dialog');

function openReading(title, eyebrow, html, trigger) {
  stopTour();
  lastDialogTrigger = trigger || document.activeElement;
  $('#dialog-eyebrow').textContent = eyebrow;
  $('#dialog-content').innerHTML = `<h2>${title}</h2>${html}`;
  document.body.classList.add('dialog-open');
  dialog.showModal();
  dialog.scrollTop = 0;
  $('#dialog-close').focus();
}
function closeReading() {dialog.close();}
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  if (lastDialogTrigger?.isConnected) lastDialogTrigger.focus({preventScroll:true});
});
$('#dialog-close').addEventListener('click', closeReading);
dialog.addEventListener('click', e => {if(e.target === dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeReading();}});

const carousel=$('#history-carousel'),deck=$('#carousel-deck');
// The illustrations are editorial plates. The faint manuscript is a shared paper texture.
const plates=[
  ['engraving','伦福德','B. THOMPSON','rumford.webp'],
  ['drawing','萨迪·卡诺','S. CARNOT','carnot.webp','carnot-piston.jpg'],
  ['drawing','克拉珀龙','É. CLAPEYRON','clapeyron.webp','carnot-curve.jpg'],
  ['drawing','詹姆斯·焦耳','J. P. JOULE','joule.webp'],
  ['drawing','能量收支','FIRST LAW',null,'carnot-piston.jpg'],
  ['drawing','克劳修斯','R. CLAUSIUS','clausius.webp'],
  ['drawing','开尔文','LORD KELVIN','carnot-plate.jpg','carnot-curve.jpg'],
  ['drawing','克劳修斯','R. CLAUSIUS','clausius.webp'],
  ['journal','能斯特','W. NERNST','nernst.webp'],
  ['journal','热平衡的传递性','THERMAL EQUILIBRIUM'],
  ['industry','普里高津','I. PRIGOGINE','prigogine.webp']
];
const eras={engraving:'铜版肖像',drawing:'工程图录',journal:'学术论文',industry:'工业图谱'};
function archivePlate(event,i){
  const [era,name,latin,portrait,figure]=plates[i];
  const serial=String(i+1).padStart(2,'0');
  const centerpiece=portrait?
    `<figure class="archive-print"><img src="assets/${portrait}" alt="${name}肖像"></figure>`:
    `<div class="archive-equation">${event.formula}<small>${event.caption}</small></div>`;
  return `<article class="event-panel carousel-card folio" data-slide="${i}" data-era="${era}" role="group" aria-roledescription="档案页" aria-label="${event.year}，${event.title}" aria-hidden="true" inert>
    <div class="binding" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="event-copy">
      <div class="file-line"><span>档案编号　TH–${serial}</span><span>${eras[era]}</span></div>
      <div class="file-body"><span class="archive-subject">${event.label}</span><h3>${event.title}</h3><p>${event.summary}</p></div>
      <button class="event-read" data-read="${i}">阅读这个故事 <span aria-hidden="true">↗</span></button>
    </div>
    <div class="archive-art">
      <span class="archive-year" aria-hidden="true">${event.year}</span>
      <div class="plate-grid" aria-hidden="true"></div>
      ${centerpiece}
      ${figure?`<img class="archive-figure" src="assets/${figure}" alt="英译本中的${figure.includes('curve')?'曲线图':'活塞示意图'}">`:''}
      <div class="plate-credit"><strong>${name}</strong><span>${latin}</span></div>
    </div>
  </article>`;
}
$('#timeline-track').innerHTML=events.map((event,index)=>`<button class="event-button" data-event="${index}" aria-pressed="${index===0}" aria-label="${event.year}，${event.label}"><strong>${event.year}</strong><span>${event.label}</span></button>`).join('');
$('#carousel-dots').innerHTML=events.map((event,index)=>`<button class="carousel-dot" data-dot="${index}" aria-label="第 ${index+1} 个时刻，${event.year}" aria-pressed="${index===0}"><span></span></button>`).join('');
deck.innerHTML=events.map(archivePlate).join('');

let tourEnabled=true,tourTimer=0,tourFrame=0,tourInView=false,tourHovered=false;
const tourDuration=7200;
const playButton=$('#carousel-play');
function clearTourClock(){clearTimeout(tourTimer);cancelAnimationFrame(tourFrame);tourTimer=0;tourFrame=0;playButton.style.setProperty('--tour-progress','0');}
function updateTourControl(){
  playButton.disabled=false;
  playButton.setAttribute('aria-pressed',String(tourEnabled));
  playButton.setAttribute('aria-label',tourEnabled?'暂停自动轮播':'开始自动轮播');
  $('#carousel-play-label').textContent=tourEnabled?'暂停漫游':'自动漫游';
  $('.carousel-play-icon').textContent=tourEnabled?'Ⅱ':'▷';
  deck.setAttribute('aria-live',tourEnabled?'off':'polite');
  $('#event-count').setAttribute('aria-live',tourEnabled?'off':'polite');
  $('#carousel-status').textContent=tourEnabled?(tourHovered?'鼠标停留时暂停，移开后继续':'每 7 秒，沿着历史向前一步'):'左右翻阅，让思想接着向前';
}
function scheduleTour(){
  clearTourClock();updateTourControl();
  const running=tourEnabled&&tourInView&&!tourHovered&&!document.hidden&&!dialog.open;
  carousel.dataset.tourState=running?'playing':tourEnabled?'paused':'stopped';
  carousel.dataset.pauseReason=!tourEnabled?'manual':!tourInView?'offscreen':tourHovered?'hover':document.hidden?'background':dialog.open?'reading':'none';
  if(!running)return;
  const started=performance.now();
  const progress=now=>{playButton.style.setProperty('--tour-progress',String(Math.min((now-started)/tourDuration,1)));tourFrame=requestAnimationFrame(progress);};
  tourFrame=requestAnimationFrame(progress);
  tourTimer=setTimeout(()=>{selectEvent(eventIndex+1,true);scheduleTour();},tourDuration);
}
function stopTour(){tourEnabled=false;clearTourClock();carousel.dataset.tourState='stopped';updateTourControl();}
function selectEvent(index,scroll=false){
  const next=(index+events.length)%events.length;
  const focusedCard=document.activeElement?.closest('.carousel-card');
  if(focusedCard&&Number(focusedCard.dataset.slide)!==next)$(`.event-button[data-event="${next}"]`).focus({preventScroll:true});
  const old=eventIndex;
  const forward=(next-old+events.length)%events.length<=events.length/2;
  eventIndex=next;
  const previous=(eventIndex-1+events.length)%events.length,following=(eventIndex+1)%events.length;
  $$('.carousel-card').forEach((card,i)=>{
    const active=i===eventIndex;
    card.classList.remove('page-in','page-out');
    if(old!==next && (active||i===old)){
      card.style.setProperty('--side',forward?1:-1);
      card.classList.add(active?'page-in':'page-out');
    }
    card.dataset.position=active?'active':i===previous?'previous':i===following?'next':'hidden';
    card.inert=!active;card.setAttribute('aria-hidden',String(!active));
    card.id=active?'event-panel':`event-card-${i}`;
    $('h3',card).id=active?'event-title':`event-title-${i}`;
    $('.event-read',card).id=active?'event-read':`event-read-${i}`;
  });
  $$('.event-button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===eventIndex)));
  $$('.carousel-dot').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===eventIndex)));
  $('#event-count').textContent=`${String(eventIndex+1).padStart(2,'0')} / ${events.length}`;
  $('#event-count').setAttribute('aria-label',`第 ${eventIndex+1} 个时刻，共 ${events.length} 个`);
  if(scroll){const button=$(`.event-button[data-event="${eventIndex}"]`),track=$('#timeline-track');track.scrollTo({left:button.offsetLeft-track.offsetLeft-track.clientWidth/2+button.clientWidth/2,behavior:'smooth'});}
}
function browseTo(index){stopTour();selectEvent(index,true);}
$('#timeline-track').addEventListener('click',e=>{const button=e.target.closest('[data-event]');if(button)browseTo(Number(button.dataset.event));});
$('#carousel-dots').addEventListener('click',e=>{const button=e.target.closest('[data-dot]');if(button)browseTo(Number(button.dataset.dot));});
$('#event-prev').addEventListener('click',()=>browseTo(eventIndex-1));
$('#event-next').addEventListener('click',()=>browseTo(eventIndex+1));
deck.addEventListener('click',e=>{const button=e.target.closest('[data-read]');if(!button)return;const event=events[Number(button.dataset.read)];openReading(event.title,`${event.year} / ${event.label}`,event.paragraphs.map(p=>`<p>${p}</p>`).join(''),button);});
playButton.addEventListener('click',()=>{tourEnabled=!tourEnabled;scheduleTour();});
carousel.addEventListener('mouseenter',()=>{tourHovered=true;scheduleTour();});
carousel.addEventListener('mouseleave',()=>{tourHovered=false;scheduleTour();});
carousel.addEventListener('focusin',e=>{if(tourEnabled&&!e.target.closest('#carousel-play'))stopTour();});
carousel.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||e.target.closest('#carousel-play'))return;
  e.preventDefault();let next=eventIndex;
  if(e.key==='ArrowLeft')next--;if(e.key==='ArrowRight')next++;if(e.key==='Home')next=0;if(e.key==='End')next=events.length-1;
  browseTo(next);$(`.event-button[data-event="${eventIndex}"]`).focus({preventScroll:true});
});
let touchStart=null;
$('#carousel-stage').addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!e.target.closest('button')){touchStart={x:e.clientX,y:e.clientY};stopTour();}});
$('#carousel-stage').addEventListener('pointerup',e=>{if(!touchStart)return;const dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)browseTo(eventIndex+(dx<0?1:-1));});
$('#carousel-stage').addEventListener('pointercancel',()=>touchStart=null);
new IntersectionObserver(entries=>{tourInView=entries[0].isIntersecting;scheduleTour();},{threshold:.35}).observe(carousel);
document.addEventListener('visibilitychange',scheduleTour);
deck.addEventListener('animationend',e=>{
  if(e.target.matches('.folio'))e.target.classList.remove('page-in','page-out');
});
selectEvent(0);updateTourControl();

document.addEventListener('click',e=>{
  const button=e.target.closest('[data-person]');if(!button)return;
  const person=people[button.dataset.person];
  openReading(person.name,'PEOPLE & IDEAS',`<div class="person-dialog-intro"><figure><img src="assets/${person.image}.webp" alt="${person.name}的历史肖像" width="480" height="600"><figcaption><a href="${person.credit.url}" target="_blank" rel="noopener noreferrer">${person.credit.label} ↗</a></figcaption></figure><div><div class="dialog-person-role">${person.english}</div><span class="person-category">${peopleCategories[person.category]}</span><h3>${person.lead}</h3><div class="person-dialog-formula">${person.formula}</div></div></div>${person.sections.map(s=>`<section class="person-story-section"><h4>${s.title}</h4>${s.paragraphs.map(p=>`<p>${p}</p>`).join('')}</section>`).join('')}<div class="story-question"><span>带着一个问题离开</span><p>${person.question}</p></div><div class="person-sources"><span>继续阅读 / 资料核对</span>${person.sources.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')}</div>`,button);
});

const sourceContent = `<p>本页依据用户提供的《资料.docx》整理，将材料中的历史主线改写为时间线、人物阅读与交互教学模型。人物观点旁的短句为概括性文案，不作为历史人物原话引用。</p><h3>阅读范围与内容处理</h3><p>内容涵盖热质说、热功相当、卡诺效率极限、熵、低温极限与热平衡。文档中的编辑批注不作为网页操作指令。为使四条定律的概览完整，第三定律提供简要介绍。</p><p>没有采用材料中无法充分核实的心理描写、私人对话与戏剧化轶事。材料中的“普利策奖”表述未采用；卡诺效率用绝对温度比表达；第零定律的命名以 20 世纪 30 年代标注，避免把单个出版年份当作唯一的起点。</p><h3>延伸阅读与核对来源</h3><ul><li><a href="https://academicweb.nd.edu/~powers/ame.20231/thompson1798.pdf" target="_blank" rel="noopener noreferrer">伦福德 1798 年摩擦生热论文</a>：摩擦生热及其实验背景。</li><li><a href="https://www.gutenberg.org/ebooks/78610" target="_blank" rel="noopener noreferrer">卡诺《关于火的动力的思考》后出英文译本</a>：卡诺的论证背景、著作与幸存笔记。</li><li><a href="https://collection.sciencemuseumgroup.org.uk/objects/co2526/mechanical-equivalent-of-heat-apparatus" target="_blank" rel="noopener noreferrer">Science Museum Group：热功当量装置</a>：焦耳装置及测量原理。</li><li><a href="https://www.mdpi.org/lin/clausius/clausius.htm" target="_blank" rel="noopener noreferrer">克劳修斯 1865 年论文译文节选</a>：熵的命名和相关原理。</li><li><a href="https://ocw.mit.edu/courses/res-2-008-thermodynamics-and-climate-change-summer-2020/" target="_blank" rel="noopener noreferrer">MIT OpenCourseWare：Thermodynamics and Climate Change</a>：现代卡诺模型与热力学基础。</li><li><a href="https://www.nobelprize.org/prizes/chemistry/1920/nernst/facts/" target="_blank" rel="noopener noreferrer">诺贝尔奖官网：瓦尔特·能斯特</a>：1920 年诺贝尔化学奖。</li></ul><h3>实验假设</h3><p>卡诺循环：理想单原子气体，γ = 5/3；定温吸热过程的膨胀体积比 1.5。定温吸热和定温放热过程满足 pV = 常量，两段可逆绝热过程满足 pV^γ = 常量。温度与体积读数、状态点和路径共用同一计算模型，坐标随温度比调整。效率上限为 1 − Tc/Th，温度单位为 K。</p><p>焦耳模型：重物 10 kg，下降 1—4 m；水 0.10 kg，比热 4180 J/(kg·K)，g = 9.81 m/s²，初温 20 °C。忽略容器热容、散热和传动损失，使用 Mgh = mcΔT。</p><p>传热模型：两物体热容均为 100 J/K，初温分别为 360 K 与 300 K。整体绝热，平衡温度 330 K；使用指数模型表达接近平衡，动画时长不代表真实传热速率。</p><p>焦耳与传热模型的动画结束后会定格观察，再由教学演示重新准备初态。重新提升重物、恢复初始水温或分开物体并恢复温差都需要外界参与；自动复播不是无代价的实际物理循环。传热末态为接近平衡，并非有限时间严格达到平衡。</p><h3>时间轴图版</h3><p>背景纹理节选自<a href="https://www.gutenberg.org/ebooks/79044" target="_blank" rel="noopener noreferrer">《麦克斯韦传》第 104 页手稿影印</a>，仅作装帧。活塞、曲线插图和开尔文肖像取自<a href="https://www.gutenberg.org/ebooks/78610" target="_blank" rel="noopener noreferrer">卡诺著作英译本及所附文献</a>第 63、147 页及第 127 页前图版。年份指事件发生的时间，插图和肖像可能来自后来的版本。</p><h3>图像来源</h3><p>本地肖像沿用工作区已保存的公共领域历史图像：<a href="https://commons.wikimedia.org/wiki/File:Rumford.jpg" target="_blank" rel="noopener noreferrer">伦福德</a>、<a href="https://commons.wikimedia.org/wiki/File:Sadi_Carnot.jpeg" target="_blank" rel="noopener noreferrer">卡诺</a>、<a href="https://commons.wikimedia.org/wiki/File:Joule_James_sitting.jpg" target="_blank" rel="noopener noreferrer">焦耳</a>、<a href="https://commons.wikimedia.org/wiki/File:Rudolf_Clausius_01.jpg" target="_blank" rel="noopener noreferrer">克劳修斯</a>。新版增加玻尔兹曼、吉布斯、普朗克、能斯特、昂萨格与普里高津，并补充克拉珀龙与开尔文的历史肖像。每位人物的阅读页均提供图像署名、原始文件页及延伸阅读；图像按来源页标明的公共领域或无已知版权限制状态选用，详见 assets/portraits.json。首页装置为概念性示意绘图，不声称复刻某台历史机械。</p><h3>资料中的视频</h3><div class="source-links"><a href="https://www.bilibili.com/video/BV1s2421Z7qJ/" target="_blank" rel="noopener noreferrer">相关视频 01 ↗</a><a href="https://www.bilibili.com/video/BV1Dt4y1o736/" target="_blank" rel="noopener noreferrer">相关视频 02 ↗</a></div>`;
$$('[data-sources]').forEach(button=>button.addEventListener('click',()=>openReading('资料与阅读说明','ABOUT THIS EXPLORATION',sourceContent,button)));

const menuButton=$('#menu-button'),mobileNav=$('#mobile-nav');
menuButton.addEventListener('click',()=>{const expanded=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!expanded));menuButton.setAttribute('aria-label',expanded?'打开导航':'关闭导航');mobileNav.hidden=expanded;});
$$('a',mobileNav).forEach(a=>a.addEventListener('click',()=>{mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','打开导航');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobileNav.hidden){mobileNav.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.focus();}});

let scrollScheduled=false;
function updateReadingProgress(){const height=document.documentElement.scrollHeight-window.innerHeight;$('#reading-progress').style.width=`${height>0?window.scrollY/height*100:0}%`;scrollScheduled=false;}
window.addEventListener('scroll',()=>{if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(updateReadingProgress);}},{passive:true});
window.addEventListener('resize',updateReadingProgress);updateReadingProgress();
