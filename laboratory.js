'use strict';
(() => {
  const model=ExperimentStory, stage=document.querySelector('#lab-stage');
  const get=id=>document.getElementById(id);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const definitions={
    engine:{id:'carnot-cycle',kicker:'01 / THE CARNOT CYCLE',title:'沿着曲线，走完一轮。',description:'两段等温，两段绝热。圆点与读数同步变化。',condition:'理想单原子气体 · γ = 5/3 · 可逆准静态过程',duration:16000},
    joule:{id:'joule',kicker:'02 / THE PADDLE-WHEEL EXPERIMENT',title:'重物落下，水温上升。',description:'同一根竖轴，连接卷筒与水中的桨轮。',condition:'10 kg 重物 · 0.10 kg 水 · 初温 20°C\n绝热近似，忽略容器热容与传动损失。',duration:12000},
    equilibrium:{id:'clausius',kicker:'03 / THE DIRECTION OF HEAT',title:'温差缩小，熵在增加。',description:'接通导热路径，观察两个物体趋向同一温度。',condition:'各热容 100 J/K · 整体绝热\n动画时间经过压缩，末态接近平衡。',duration:12000},
    rumford:{id:'rumford',kicker:'04 / FRICTION AND HEAT',title:'接触，转动，持续生热。',description:'金属筒旋转，压紧的钝镗头保持不动。',condition:'1798 年实验原理示意 · 温度条仅表示定性变化。',duration:12000}
  };
  let active='engine', chapter, elapsed=0, last=0, frame=0, inView=false, enabled=!motion.matches;
  const rest=3000;
  function eligible(){return enabled&&inView&&!document.hidden&&!get('reading-dialog').open&&!motion.matches;}
  function status(text){if(get('lab-run-status').textContent!==text)get('lab-run-status').textContent=text;}
  function render(){
    const def=definitions[active],p=Math.min(elapsed/def.duration,1);
    model.render(chapter,p*chapter.duration);
    get('lab-time-progress').style.transform=`scaleX(${p})`;
    get('lab-panel').dataset.progress=p.toFixed(4);
    get('lab-panel').dataset.loop=String(Math.floor(elapsed/(def.duration+rest)));
    const waiting=elapsed>=def.duration;
    get('lab-panel').dataset.state=eligible()?(waiting?'resting':'playing'):'paused';
    get('lab-play').textContent=enabled&&!motion.matches?'暂停演示 Ⅱ':'播放演示 ▷';
    get('lab-play').setAttribute('aria-pressed',String(enabled));
    status(motion.matches?'已减少动态效果 · 点击查看结果':!enabled?'演示已暂停':!inView?'进入实验区自动播放':get('reading-dialog').open?'阅读时暂停':waiting?'观察结果 · 3 秒后重新准备':'自动演示中');
    if(active==='engine'){
      const {hot,cold}=model.cycleModel;
      get('efficiency').textContent=(100*(1-cold/hot)).toFixed(1);
    }
  }
  function tick(now){
    if(!eligible()){frame=0;last=0;render();return;}
    if(last)elapsed+=Math.min(now-last,100);
    last=now;
    if(elapsed>=definitions[active].duration+rest){elapsed=0;get('lab-panel').dataset.runs=String(Number(get('lab-panel').dataset.runs||0)+1);}
    render();frame=requestAnimationFrame(tick);
  }
  function sync(){cancelAnimationFrame(frame);frame=0;last=0;render();if(eligible())frame=requestAnimationFrame(tick);}
  function restart(){elapsed=0;enabled=!motion.matches;if(motion.matches)elapsed=definitions[active].duration;sync();}
  function settings(){
    if(active==='joule')return `<div class="range-group"><label for="drop-height">下落高度 <output id="height-output">${model.settings.height.toFixed(1)} m</output></label><input id="drop-height" type="range" min="1" max="4" step=".5" value="${model.settings.height}"></div>`;
    if(active==='engine')return `<div class="range-group"><label for="hot-temperature">热源 <output id="hot-output">${model.cycleModel.hot} K</output></label><input id="hot-temperature" type="range" min="450" max="900" step="10" value="${model.cycleModel.hot}"></div><div class="range-group"><label for="cold-temperature">冷源 <output id="cold-output">${model.cycleModel.cold} K</output></label><input id="cold-temperature" type="range" min="300" max="440" step="10" value="${model.cycleModel.cold}"></div><div class="efficiency-chip"><span>理想效率上限</span><strong><span id="efficiency"></span><small>%</small></strong></div>`;
    return '';
  }
  function mount(name,focus=false){
    cancelAnimationFrame(frame);active=name;elapsed=0;last=0;
    const def=definitions[name],phases=model.phaseSets[def.id];
    chapter={id:def.id,phases,duration:phases.reduce((n,p)=>n+p.seconds,0)};
    get('lab-panel').dataset.experiment=name;get('lab-panel').dataset.runs='0';
    get('lab-panel').setAttribute('aria-labelledby',`tab-${name}`);
    document.querySelectorAll('[data-lab]').forEach(b=>{const selected=b.dataset.lab===name;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;if(selected&&focus)b.focus();});
    get('lab-kicker').textContent=def.kicker;get('lab-title').textContent=def.title;
    get('lab-description').textContent=def.description;get('lab-condition').textContent=def.condition;
    get('lab-settings').innerHTML=settings();stage.innerHTML=model.arts[def.id]();
    if(active==='engine'){
      for(const [id,key] of [['hot-temperature','hot'],['cold-temperature','cold']])get(id).addEventListener('input',e=>{
        model.cycleModel[key]=Number(e.target.value);get(key==='hot'?'hot-output':'cold-output').textContent=`${e.target.value} K`;
        stage.innerHTML=model.arts[def.id]();elapsed=0;sync();
      });
    }
    if(active==='joule')get('drop-height').addEventListener('input',e=>{model.settings.height=Number(e.target.value);get('height-output').textContent=`${model.settings.height.toFixed(1)} m`;elapsed=0;sync();});
    sync();
  }
  get('lab-play').addEventListener('click',()=>{if(motion.matches){elapsed=definitions[active].duration;render();return;}enabled=!enabled;sync();});
  get('lab-restart').addEventListener('click',restart);
  const tabs=[...document.querySelectorAll('[data-lab]')];
  tabs.forEach((b,i)=>{
    b.addEventListener('click',()=>mount(b.dataset.lab));
    b.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();mount(tabs[n].dataset.lab,true);});
  });
  mount('engine');
  new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync();},{threshold:.15}).observe(get('lab-panel'));
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(get('reading-dialog'),{attributes:true,attributeFilter:['open']});
  motion.addEventListener('change',()=>{enabled=!motion.matches;sync();});

  // One angle drives both flywheel faces, the crank pin, connecting rod and crosshead.
  const hero=document.querySelector('.hero-art'),wheels=[...document.querySelectorAll('.depth-wheel-spin')];
  let heroVisible=true,heroFrame=0,angle=0,heroLast=0;
  const point=(x,y)=>[232+.86*x,256+y-.1584*x];
  const set=(id,key,value)=>get(id).setAttribute(key,value);
  function drawHero(){
    const r=48,L=148,x=r*Math.cos(angle),y=r*Math.sin(angle),sx=x+Math.sqrt(L*L-y*y);
    const a=point(x,y),b=point(sx,0),c=point(212,0);
    wheels.forEach(w=>w.setAttribute('transform',`rotate(${angle*180/Math.PI})`));
    for(const id of ['hero-connecting-rod','hero-connecting-highlight'])set(id,'d',`M${a.join(' ')}L${b.join(' ')}`);
    for(const id of ['hero-piston-rod','hero-piston-shine'])set(id,'d',`M${b.join(' ')}L${c.join(' ')}`);
    set('hero-crosshead','transform',`translate(${b.join(' ')})`);
    for(const id of ['hero-crank-pin','hero-pin-center']){set(id,'cx',a[0]);set(id,'cy',a[1]);}
  }
  function heroTick(now){if(heroLast)angle+=(now-heroLast)*Math.PI/6000;heroLast=now;drawHero();heroFrame=requestAnimationFrame(heroTick);}
  function syncHero(){cancelAnimationFrame(heroFrame);heroLast=0;drawHero();if(heroVisible&&!document.hidden&&!motion.matches)heroFrame=requestAnimationFrame(heroTick);}
  new IntersectionObserver(e=>{heroVisible=e[0].isIntersecting;syncHero();}).observe(hero);
  document.addEventListener('visibilitychange',syncHero);motion.addEventListener('change',syncHero);syncHero();
})();
