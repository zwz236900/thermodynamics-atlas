/* Teaching models: every visible state is a pure function of scene time. */
'use strict';
const ExperimentStory = (() => {
  const cycleModel = ({hot:600,cold:400,gamma:5/3,expansion:1.5});
  const settings = { height: 2, hot: cycleModel.hot, cold: cycleModel.cold };
  const clamp = v => Math.max(0, Math.min(1, v));
  const lerp = (a,b,p) => a+(b-a)*p;
  const byId = id => document.getElementById(id);
  const attr = (id,name,value) => byId(id)?.setAttribute(name,String(value));
  const text = (id,value) => { if(byId(id))byId(id).textContent=value; };
  const phase = (title,seconds,explanation) => ({title,seconds,explanation});
  const phaseSets = {
    rumford: [
      phase('先看装置',6,'金属筒可以绕水平轴转动；钝镗头由支架固定，开始时尚未压紧。'),
      phase('压紧接触面',6,'先把钝镗头压向筒底。接触建立，但没有相对运动时，还没有这项摩擦输入。'),
      phase('驱动金属筒',10,'外部动力使金属筒转动，固定镗头与筒底摩擦。机械功持续输入，接触区生热。'),
      phase('停机后观察',8,'停止驱动，转动和摩擦输入停止；筒体不会立即恢复原温。这一观察支持机械运动与生热的联系。')
    ],
    carnot: [
      phase('确定观察范围',6,'先把循环热机看作一个整体。内部工质每完成一轮循环，都回到初态。'),
      phase('吸热并输出净功',8,'热机从高温热源吸热。循环期间，膨胀输出功，压缩也需要功；两者之差才是净功。'),
      phase('还要向冷源排热',8,'一个循环的内能变化为零，因此吸热量等于净输出功与排热量之和。下一页沿 p–V 图，逐步看一轮循环。')
    ],
    'carnot-cycle': [
      phase('① 定温吸热',8,'气体与高温热源接触，缓慢膨胀并对外做功；吸热补偿做功，温度保持 600 K。'),
      phase('② 绝热膨胀',8,'移走热源并隔热。气体继续对外做功，内能减少，温度从 600 K 降到 400 K。'),
      phase('③ 定温放热',8,'接触低温热源，外界缓慢压缩气体并对它做功；气体向冷源排热，温度保持 400 K。'),
      phase('④ 绝热压缩',8,'再次隔热。外界压缩使内能增加，温度升回 600 K，气体的体积、压强和温度回到起点。')
    ],
    'carnot-balance': [
      phase('先把一轮算完整',7,'只比较膨胀阶段会高估输出。循环结束后，工质回到初态，净功等于吸热减去排热。'),
      phase('再计算理想上限',8,'对两个恒温热源之间的可逆循环，排热量与吸热量之比等于两个热源的绝对温度之比。'),
      phase('改变条件再比较',8,'调整温度，比较相同吸热基准下的净功与排热。这是现代可逆循环模型，实际热机通常低于这一上限。')
    ],
    joule: [
      phase('准备与初读数',6,'重物已经由外界提升，具有重力势能。绳索连接卷筒，卷筒和水中的桨轮共用一根竖轴。初始水温 20.00°C。'),
      phase('释放重物',12,'释放后，重物下降，绳索带动卷筒和桨轮。桨轮绕竖轴转动，水的黏性阻力使输入功逐渐转为内能。'),
      phase('停止并等待均匀',6,'下落结束，桨轮停止。等待水温均匀后读数；图中温升由同一份输入功计算，时间经过了压缩。'),
      phase('记录这次结果',7,'记录质量、下落高度和温升。下一页核对能量收支。再做一次时，必须由外界重新提升重物并准备初始水温。')
    ],
    'joule-balance': [
      phase('算出输入功',7,'重物质量为 10 kg。忽略传动损失与最终动能，重力势能减少量 mgh 等于输入水的机械功。'),
      phase('对照温度变化',8,'水质量取 0.10 kg，比热取 4180 J/(kg·K)。绝热近似下，水的内能增加量等于输入功。'),
      phase('解释测量的意义',8,'这里全部采用现代单位与教学参数。焦耳通过不同实验研究热与功的定量联系；真实测量还需修正容器热容、散热和传动损失。')
    ],
    clausius: [
      phase('先有温度差',6,'两个相同热容的物体分别为 360 K 和 300 K。它们之间尚未接通导热路径；整体与外界绝热。'),
      phase('接通导热路径',12,'接通后，热由较热物体传向较冷物体。两边温差逐渐缩小，传热速率也随之降低。'),
      phase('趋向共同温度',8,'两物体趋向 330 K 的共同温度。有限温差传热不可逆；整个孤立系统的总熵增加。曲线和动画时间为教学设定。')
    ],
    'heat-pump': [
      phase('加入循环装置',6,'要把热从低温侧搬到高温侧，需要把循环装置与外界一起纳入观察。图中为一个循环的能量示意。'),
      phase('从低温侧取热',7,'装置从低温热源吸收 60 J 热量。直接画一条反向传热箭头，会遗漏实现这一过程的装置。'),
      phase('外界输入机械功',7,'外界向装置输入 40 J 功。这个额外的能量输入和外界变化必须一并计入。'),
      phase('向高温侧放热',8,'装置向高温热源排出 100 J 热量：60 J 来自低温侧，40 J 来自输入功。三个箭头是一轮循环的收支，实际运行时相互配合。')
    ]
  };
  function current(c,t) {
    if(!c.phases)return {index:Math.min(2,Math.floor(t/8)),local:t%8,progress:clamp(t/24)};
    let start=0;
    for(let i=0;i<c.phases.length;i++){
      const end=start+c.phases[i].seconds;
      if(t<end||i===c.phases.length-1)return {index:i,local:Math.max(0,t-start),progress:clamp((t-start)/c.phases[i].seconds)};
      start=end;
    }
  }
  function seekTime(c,i) {return c.phases.slice(0,i).reduce((a,p)=>a+p.seconds,0);}
  const svg = label => `<svg class="machine-svg teaching-svg" viewBox="0 0 540 480" role="img" aria-label="${label}"><defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#58705c"/><stop offset="1" stop-color="#233c30"/></linearGradient><marker id="heat-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="context-stroke" stroke-width="1.6"/></marker></defs>`;
  const line = (d,id='',kind='warm')=>`<path ${id?`id="${id}"`:''} d="${d}" fill="none" stroke="${kind==='cool'?'#8bbcb8':'#d4a26e'}" stroke-width="2.5" marker-end="url(#heat-arrow)"/>`;
  const finish = caption => `</svg><div class="scene-readout" id="scene-readout" aria-live="off"></div>`;
  const label = (x,y,t,cls='label')=>`<text x="${x}" y="${y}" class="${cls}">${t}</text>`;
  function rumford() {
    return svg('伦福德摩擦生热实验：固定钝镗头压向旋转金属筒底，先接触再转动，最后停机观察')+
    label(28,34,'1798 / 摩擦生热实验')+label(28,58,'功能示意 · 省略原装置完整传动')+
    `<path d="M28 369H516M100 369V277M357 369V277" class="fine"/><path d="M171 204H378V286H171Z" fill="url(#metal)" stroke="#c9b48a" stroke-width="2"/><ellipse cx="171" cy="245" rx="23" ry="41" fill="#1c3028" stroke="#c9b48a" stroke-width="2"/><path d="M167 222H330V267H167" fill="#14241f" stroke="#9eac90" stroke-dasharray="5 4"/><path d="M330 208V282" stroke="#d4a26e" stroke-width="8"/>
    <g id="barrel-mark"><path id="barrel-seam" d="M171 204H378" stroke="#e1c898" stroke-width="3"/><circle id="barrel-tracer" cx="171" cy="204" r="3.5" fill="#efc584"/></g>
    <path d="M151 245H493" stroke="#b3c1a0" stroke-width="1" stroke-dasharray="4 5" opacity=".45"/>
    <g id="borer-support"><path d="M56 255V369M40 369H82" stroke="#8c9b83" stroke-width="5"/><rect x="44" y="234" width="24" height="22" fill="#354c3c" stroke="#a4b18f"/></g>
    <g id="fixed-borer"><path d="M23 245H307" stroke="#c7c4a3" stroke-width="8"/><path d="M307 231V259" stroke="#e9d2a4" stroke-width="7"/></g>
    <ellipse id="friction-contact" cx="326" cy="245" rx="5" ry="19" fill="#e5b170" opacity="0"/>
    <path id="drive-shaft" d="M378 245H452" stroke="#bdb38e" stroke-width="9"/>
    <g id="drive-wheel" data-angle="0"><ellipse cx="452" cy="245" rx="20" ry="41" class="copper"/><path id="drive-spokes" d="M452 204V286M432 245H472" class="copper"/><circle id="wheel-tracer" cx="452" cy="204" r="3.5" fill="#efc584"/><circle cx="452" cy="245" r="5" fill="#d3b781"/></g>
    ${line('M458 187C486 190 494 259 470 280','drive-arrow')}
    ${label(372,155,'同轴传动 · 外部驱动')}${label(29,314,'镗头压紧后保持不转')}${label(200,177,'金属筒绕水平轴转动')}
    <path d="M329 289V316H258" class="fine"/>${label(192,337,'筒底接触面')}
    <rect x="28" y="407" width="267" height="10" fill="#354a3b"/><rect id="warmth-bar" x="28" y="407" width="0" height="10" fill="#d4a26e"/>${label(28,443,'温度变化：定性示意，无原始数值')}`+finish('固定镗头 × 旋转金属筒 · 温度不随停机瞬间复原');
  }
  function engine() {
    return svg('热机完整循环的能量关系：高温热源输入，循环装置输出净功并向低温热源排热')+
      `<rect x="40" y="66" width="190" height="66" class="hot-fill"/>${label(63,94,'高温热源 Tₕ')}${label(63,116,'温度维持不变')}
      <rect x="40" y="341" width="190" height="66" class="cold-fill"/>${label(63,368,'低温热源 T𝚌')}${label(63,390,'温度维持不变')}
      <rect x="56" y="196" width="158" height="80" rx="6" fill="url(#metal)" stroke="#d1be94"/>${label(94,230,'循环热机')}${label(76,253,'每轮工质回到初态')}
      <g id="engine-hot">${line('M135 137V188')}${label(153,168,'吸热 Qₕ')}</g>
      <g id="engine-cold">${line('M135 282V332','','cool')}${label(152,311,'排热 Q𝚌')}</g>
      <g id="engine-work">${line('M221 235H344')}<rect x="353" y="203" width="127" height="64" fill="#344c3b" stroke="#c5b48d"/>${label(373,229,'机械负载')}${label(373,252,'净功 Wₒᵤₜ')}</g>
      ${label(283,337,'整个循环：ΔU = 0')}${label(283,364,'Qₕ = Wₒᵤₜ + Q𝚌')}${label(40,450,'下一页：沿 p–V 图，逐步观察四个过程')}`+finish('箭头概括完整循环 · 不表示各项在同一瞬间发生');
  }
  function cycleState(index,p) {
    const {hot,cold,gamma,expansion}=cycleModel;
    const k=Math.pow(hot/cold,1/(gamma-1)),r=clamp((p-.12)/.76);
    let V,T;
    if(index===0){V=lerp(1,expansion,r);T=hot;}
    if(index===1){V=lerp(expansion,expansion*k,r);T=hot*Math.pow(expansion/V,gamma-1);}
    if(index===2){V=lerp(expansion*k,k,r);T=cold;}
    if(index===3){V=lerp(k,1,r);T=cold*Math.pow(k/V,gamma-1);}
    return {V,T,P:T/hot/V};
  }
  // Both families use their exact power law and the same linear axes.
  const maxVolume=()=>1.5*Math.pow(cycleModel.hot/cycleModel.cold,1/(cycleModel.gamma-1))*1.1;
  const graphPoint = s=>[64+s.V*442/maxVolume(),346-s.P*284];
  function isotherm(T) {
    return Array.from({length:161},(_,j)=>{
      const V=.94+(maxVolume()-.94)*j/160;
      const pt=graphPoint({V,P:T/cycleModel.hot/V});
      return `${j?'L':'M'}${pt.map(v=>v.toFixed(5)).join(' ')}`;
    }).join(' ');
  }
  function curve(index) {
    return Array.from({length:61},(_,j)=>graphPoint(cycleState(index,.12+.76*j/60))).map((p,j)=>`${j?'L':'M'}${p.map(v=>v.toFixed(5)).join(' ')}`).join(' ');
  }
  function cycle() {
    const colors=['#e3b278','#c6bded','#e3b278','#c6bded'];
    const names=['A → B  定温吸热','B → C  绝热膨胀','C → D  定温放热','D → A  绝热压缩'];
    const chart=`<svg id="cycle-chart" class="cycle-chart" viewBox="0 0 540 385" role="img" aria-label="卡诺循环 p–V 图，线性坐标；定温吸放热用实线、绝热过程用虚线，按 A B C D A 顺时针运行"><defs><marker id="pv-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L8 5L1 9Z" fill="context-stroke"/></marker></defs>
      ${label(34,23,'完整循环 / p–V 图')}${label(316,23,'线性坐标 · 相对单位')}
      ${[.25,.5,.75,1].map(p=>`<path d="M64 ${346-p*284}H506" class="pv-grid"/>${label(26,350-p*284,p.toFixed(2),'pv-tick')}`).join('')}
      ${[1,2,3,4,5,6].map(j=>{const v=maxVolume()*j/6;return label(57+v*442/maxVolume(),365,v.toFixed(1),'pv-tick');}).join('')}
      <path d="M64 42V346H511" class="pv-axis"/>${label(46,40,'p')}${label(521,378,'V')}${label(45,365,'0','pv-tick')}
      <path id="pv-isotherm-hot" d="${isotherm(cycleModel.hot)}" fill="none" stroke="#e3b278" stroke-opacity=".55" stroke-width="1.2"/>
      <path id="pv-isotherm-cold" d="${isotherm(cycleModel.cold)}" fill="none" stroke="#e3b278" stroke-opacity=".55" stroke-width="1.2"/>
      ${label(420,346-284/(maxVolume()*(420-64)/442)-12,cycleModel.hot+' K','pv-temperature-label')}${label(420,346-284*(cycleModel.cold/cycleModel.hot)/(maxVolume()*(420-64)/442)+25,cycleModel.cold+' K','pv-temperature-label')}
      <path d="${[0,1,2,3].map((j)=>curve(j).replace(/^M/,j?'L':'M')).join('')}Z" fill="#c6bc781c" stroke="none"/>
      ${[0,1,2,3].map(j=>`<path id="pv-${j}" data-family="${j%2?'adiabatic':'isothermal'}" d="${curve(j)}" fill="none" stroke="${colors[j]}" ${j%2?'stroke-dasharray="8 5"':''} stroke-width="3" stroke-linejoin="round"/>`).join('')}
      ${[0,1,2,3].map(j=>{
        const points=Array.from({length:9},(_,n)=>graphPoint(cycleState(j,.43+.12*n/8)));
        return `<path id="pv-direction-${j}" d="${points.map((a,n)=>`${n?'L':'M'}${a.join(' ')}`).join(' ')}" fill="none" stroke="${colors[j]}" stroke-width="2" marker-end="url(#pv-arrow)"/>`;
      }).join('')}
      ${[0,1,2,3].map(j=>{const[x,y]=graphPoint(cycleState(j,.12)),offsets=[[8,-10],[8,-10],[8,22],[-23,17]];return `<circle cx="${x}" cy="${y}" r="3.5" fill="${colors[j]}"/>${label(x+offsets[j][0],y+offsets[j][1],['A','B','C','D'][j],'pv-state-label')}`;}).join('')}
      <circle id="pv-point" r="5" fill="#fff0cc" stroke="#14241f" stroke-width="2"/>
      </svg>`;
    const legend=`<div class="pv-legend">${names.map((name,j)=>`<div id="pv-legend-${j}"><span style="border-color:${colors[j]};border-top-style:${j%2?'dashed':'solid'}" aria-hidden="true"></span>${name}</div>`).join('')}</div>`;
    return `<div class="cycle-visual">${chart}${legend}<div class="cycle-state"><span id="cycle-temperature">T = 600 K</span><span id="cycle-volume">V = 1.00</span><span id="cycle-exchange">吸热 · 对外做功</span></div><p class="cycle-formula" id="cycle-formula"></p></div>`;
  }
  function balance() {
    return svg('可逆热机能量分配：每循环吸热100，净功与排热相加等于100')+
      label(30,42,'同一吸热基准 / 每循环 Qₕ = 100')+
      `<rect x="30" y="80" width="480" height="47" fill="#a37249"/>${label(48,109,'输入热量 100')}
      ${line('M270 143V186')}
      <rect id="work-bar" x="30" y="211" width="240" height="61" fill="#c9b185"/><rect id="reject-bar" x="270" y="211" width="240" height="61" fill="#426c66"/>
      <text id="balance-work" x="30" y="304" class="label">净输出功 33.3</text><text id="balance-reject" x="300" y="304" class="label">排热 66.7</text>
      <text x="30" y="370" class="big-formula" id="efficiency">50.0%</text>${label(30,402,'ηₘₐₓ = 1 − T𝚌 / Tₕ')}
      ${label(290,360,'完整循环：ΔU = 0')}${label(290,390,'输入 = 输出功 + 排热')}${label(30,452,'温度须用 K · 相对能量单位 · 可逆上限')}`+finish('柱形宽度随计算结果同步 · 比较完整循环');
  }
  function joule() {
    return `<div class="apparatus-readings"><div><span>水温</span><strong id="water-temp-label">20.00 °C</strong></div><div><span>输入功</span><strong id="joule-work">0.0 J</strong></div></div>`+svg('单次重物下降驱动竖轴桨轮：绳索、卷筒、桨叶与温升由同一输入功控制').replace('0 0 540 480','0 0 540 435')+

      `<path d="M34 419H350M60 419V93H289V419" class="fine"/>
      <circle cx="100" cy="108" r="18" fill="#294438" stroke="#c2b088" stroke-width="3"/><path d="M100 90H245" stroke="#c7bb90" stroke-width="2"/>
      <path id="weight-rope" d="M82 108V179" stroke="#c7bb90" stroke-width="2"/>
      <g id="drop-weight"><rect x="62" y="180" width="40" height="48" fill="#a77b4d" stroke="#d8bd88"/>${label(66,208,'10kg')}</g>
      <g id="shaft-drum"><ellipse cx="245" cy="104" rx="24" ry="13" fill="#536347" stroke="#c9b78e"/><path d="M221 104V133Q245 150 269 133V104" fill="#485b40" stroke="#c9b78e"/><ellipse cx="245" cy="133" rx="24" ry="13" class="fine"/><path id="drum-mark" d="M245 105V144" stroke="#ead1a2" stroke-width="3"/></g>
      <path d="M245 146V357" stroke="#d3c7a0" stroke-width="5"/>
      <path d="M150 236V365Q245 400 340 365V236" fill="#3e6660" fill-opacity=".4" stroke="#c7bb90" stroke-width="2"/><ellipse cx="245" cy="236" rx="95" ry="25" fill="#19352c" stroke="#c7bb90"/>
      <path d="M158 259Q202 250 244 260T333 259" stroke="#8bbcb8" fill="none"/>
      <g id="water-ripples" fill="none" stroke="#8bbcb8" opacity="0"><ellipse cx="245" cy="285" rx="76" ry="18"/><ellipse cx="245" cy="285" rx="52" ry="11"/></g>
      <g id="paddle-blades"></g><path d="M245 260V356" stroke="#d3c7a0" stroke-width="5"/>
      <path d="M328 263V346" stroke="#e1ddc5" stroke-width="7"/><path id="thermometer" d="M328 344V321" stroke="#d4a26e" stroke-width="3"/><circle cx="328" cy="349" r="7" fill="#d4a26e"/>
      
      
      <circle cx="434" cy="133" r="60" fill="#1b3027" stroke="#8a9d80"/><g id="paddle-top"><path d="M386 133H482M434 85V181" stroke="#cdbb91" stroke-width="7"/><circle cx="434" cy="133" r="6" fill="#e2c594"/></g><text x="434" y="225" text-anchor="middle" class="label">俯视：与卷筒同轴</text>
      ${label(386,49,'桨轮俯视图')}`+finish('绳索释放长度与转角成正比 · 高度按比例压缩');
  }
  function jouleBalance() {
    return svg('能量核对：重物势能的减少量等于绝热水的内能增加量')+
      label(28,38,'沿用上一页的下落高度')+
      `<rect x="28" y="73" width="484" height="113" fill="#2c4334" stroke="#718268"/>${label(48,104,'重物减少的势能')}
      <text x="48" y="144" class="big-formula" id="potential-energy"></text>${label(48,169,'Mgh = 10 × 9.81 × h')}
      ${line('M270 196V238')}
      <rect x="28" y="254" width="484" height="113" fill="#294a43" stroke="#799e90"/>${label(48,286,'水增加的内能')}
      <text x="48" y="326" class="big-formula" id="water-energy"></text>${label(48,351,'mcΔT = 0.10 × 4180 × ΔT')}
      ${label(28,414,'ΔT = Wᵢₙ / (mc)').replace('<text','<text id="joule-result"')}${label(28,448,'Q = 0 · 忽略容器热容与传动损失')}`+finish('同一次下降，同一份能量 · 真实实验需进行误差修正');
  }
  function conduction() {
    return svg('自然传热：两个相同热容物体接通导热路径，热由高温侧流向低温侧，温度趋近')+
      `<rect x="21" y="82" width="498" height="331" rx="6" fill="none" stroke="#8ea084" stroke-dasharray="6 5"/>${label(38,64,'整体绝热边界 / 不与外界交换热或功')}
      <rect x="48" y="143" width="149" height="139" class="hot-fill"/>${label(65,174,'物体 1')}<text id="body-hot-temp" x="65" y="220" class="big-formula">360.0 K</text>
      <rect x="345" y="143" width="149" height="139" class="cold-fill"/>${label(361,174,'物体 2')}<text id="body-cold-temp" x="361" y="220" class="big-formula">300.0 K</text>
      <path d="M199 245H344" stroke="#687e6a" stroke-width="10" stroke-dasharray="6 5"/>
      <g id="conduction-link"><path d="M199 245H344" stroke="#bab68d" stroke-width="10"/>${line('M213 214H329')}<circle id="heat-dot" cx="219" cy="214" r="4" fill="#e8c493"/></g>
      ${label(213,315,'接通后导热')}${label(48,350,'已转移热量 0 J').replace('<text','<text id="conduction-energy"')}${label(48,382,'整体熵变 0.00 J/K').replace('<text','<text id="conduction-entropy"')}
      ${label(28,451,'温度趋向 330 K · 接近平衡时，热流逐渐减弱')}`+finish('初始断开 → 接通导热 → 温差缩小 · 无外界功输入');
  }
  function pump() {
    return svg('热泵整轮能量收支：冷源60 J与外界输入功40 J，合计向热源排热100 J')+
      `<rect x="28" y="80" width="148" height="93" class="cold-fill"/>${label(46,112,'低温热源 300 K')}${label(46,143,'吸收 Q𝚌 = 60 J')}
      <rect x="347" y="80" width="167" height="93" class="hot-fill"/>${label(365,112,'高温热源 360 K')}${label(365,143,'排出 Qₕ = 100 J')}
      <rect x="194" y="216" width="149" height="82" fill="url(#metal)" stroke="#d2bf95"/>${label(218,248,'循环搬热装置')}${label(213,276,'一轮后 ΔU = 0')}
      <rect x="194" y="367" width="149" height="59" fill="#394c37" stroke="#bdb38d"/>${label(217,391,'外界输入机械功')}${label(221,412,'Wᵢₙ = 40 J')}
      <g id="pump-cold">${line('M102 180V255H184','','cool')}${label(31,290,'从低温侧取热')}</g>
      <g id="pump-work">${line('M268 359V307')}${label(286,342,'功输入')}</g>
      <g id="pump-hot">${line('M352 255H430V181')}${label(390,290,'向高温侧放热')}</g>
      ${label(28,458,'整轮：Qₕ = Q𝚌 + Wᵢₙ = 60 + 40 = 100 J')}`+finish('箭头逐项介绍整轮账目 · 不代表真实设备的分段时序');
  }
  const arts={'rumford':rumford,'carnot':engine,'carnot-cycle':cycle,'carnot-balance':balance,'joule':joule,'joule-balance':jouleBalance,'clausius':conduction,'heat-pump':pump};
  function render(c,t) {
    if(!c.phases)return false;
    const s=current(c,t),i=s.index;
    text('lab-step-count',`${i+1} / ${c.phases.length}`);
    text('lab-step-title',c.phases[i].title.replace(/^[①②③④] /,''));
    document.querySelectorAll('[data-phase]').forEach((b,j)=>{b.setAttribute('aria-current',j===i?'step':'false');b.classList.toggle('completed',j<i);});

    let read='';
    if(c.id==='rumford'){
      const easing=p=>p*p*(3-2*p);
      const press=easing(clamp((t-6)/5)),turn=easing(clamp((t-12)/10)),angle=turn*8*Math.PI;
      attr('fixed-borer','transform',`translate(${press*15} 0)`);
      // Both circular sections are projected onto a plane perpendicular to the horizontal shaft.
      // A screen-plane SVG rotation would incorrectly change the shaft direction.
      const point=(cx,rx,theta)=>[cx+rx*Math.sin(theta),245-41*Math.cos(theta)];
      const endpoints=[0,Math.PI/2].map(offset=>[point(452,20,angle+offset),point(452,20,angle+offset+Math.PI)]);
      attr('drive-spokes','d',endpoints.map(([a,b])=>`M${a.join(' ')}L${b.join(' ')}`).join(''));
      attr('drive-wheel','data-angle',angle);
      const [wx,wy]=point(452,20,angle),[bx,by]=point(171,23,angle);
      attr('wheel-tracer','cx',wx);attr('wheel-tracer','cy',wy);
      attr('barrel-tracer','cx',bx);attr('barrel-tracer','cy',by);
      attr('barrel-seam','d',`M${bx} ${by}H378`);
      attr('barrel-mark','opacity',Math.sin(angle)>=0?1:.25);
      attr('barrel-seam','stroke-dasharray',Math.sin(angle)>=0?'none':'4 5');
      attr('friction-contact','opacity',i===2?.45:0);
      attr('drive-arrow','opacity',i===2?1:.15);attr('warmth-bar','width',turn*267);
      read=['镗头未压紧 · 无转动','建立接触 · 无转动',`机械功输入中 · 温度逐渐上升`,'动力停止 · 温度仍高于初始状态'][i];
    }
    if(c.id==='carnot'){
      attr('engine-hot','opacity',i>=1?1:.12);attr('engine-work','opacity',i>=1?1:.12);attr('engine-cold','opacity',i>=2?1:.12);
      read=['工质完成循环后回到初态','功有输入也有输出，比较净值','整轮收支：Qₕ = Wₒᵤₜ + Q𝚌'][i];
    }
    if(c.id==='carnot-cycle'){
      const v=cycleState(i,s.progress);
      const [x,gy]=graphPoint(v);attr('pv-point','cx',x);attr('pv-point','cy',gy);
      for(let j=0;j<4;j++){attr(`pv-${j}`,'opacity',j===i?1:.9);attr(`pv-${j}`,'stroke-width',j===i?4.5:3);byId(`pv-legend-${j}`).classList.toggle('active',j===i);}
      text('cycle-formula',i%2?'绝热：pVᵞ = 常量 · Q = 0':'定温：pV = 常量 · T 保持不变');
      text('cycle-temperature',`T = ${v.T.toFixed(0)} K`);text('cycle-volume',`V = ${v.V.toFixed(2)}`);
      text('cycle-exchange',['吸热 · 对外做功','Q = 0 · 对外做功','排热 · 外界输入功','Q = 0 · 外界输入功'][i]);
      read=`${['A → B','B → C','C → D','D → A'][i]}　${i%2?'隔热边界':'与恒温热源接触'}${t>=c.duration?' · 已回到 A 点':''}`;
    }
    if(c.id==='carnot-balance'){
      const e=1-settings.cold/settings.hot,w=e*100,q=100-w;
      text('hot-output',`${settings.hot} K`);text('cold-output',`${settings.cold} K`);
      text('balance-work',`净输出功 ${w.toFixed(1)}`);text('balance-reject',`排热 ${q.toFixed(1)}`);text('efficiency',`${w.toFixed(1)}%`);
      attr('work-bar','width',480*e);attr('reject-bar','x',30+480*e);attr('reject-bar','width',480*(1-e));
      read=`${settings.hot} K / ${settings.cold} K · ${w.toFixed(1)} + ${q.toFixed(1)} = 100`;
    }
    if(c.id==='joule'||c.id==='joule-balance'){
      const energy=10*9.81*settings.height,delta=energy/418;
      if(c.id==='joule'){
        const progress=clamp((t-6)/12),drop=progress*settings.height*36,angle=progress*settings.height*2*Math.PI/.5;
        attr('drop-weight','transform',`translate(0 ${drop})`);attr('weight-rope','d',`M82 108V${180+drop}`);
        attr('drum-mark','d',`M${245+23*Math.sin(angle)} 105V144`);
        attr('paddle-top','transform',`rotate(${angle*180/Math.PI} 434 133)`);
        byId('paddle-blades').innerHTML=[0,Math.PI/2].map(a=>{const dx=Math.cos(angle+a)*69,dy=Math.sin(angle+a)*15;return `<path d="M${245-dx} ${321-dy}L${245+dx} ${321+dy}" stroke="#d0be93" stroke-width="8"/>`;}).join('');
        attr('water-ripples','opacity',i===1?.5:0);
        const temperature=20+delta*progress;text('water-temp-label',`${temperature.toFixed(2)} °C`);text('joule-work',`${(energy*progress).toFixed(1)} J`);attr('thermometer','d',`M328 344V${321-(temperature-20)*45}`);
        read=`下落 ${(settings.height*progress).toFixed(2)} / ${settings.height.toFixed(1)} m · 输入 ${(energy*progress).toFixed(1)} J${i>=2?' · 下落已结束':''}`;
      }else{
        text('potential-energy',`${energy.toFixed(1)} J`);text('water-energy',`${energy.toFixed(1)} J`);
        text('joule-result',`ΔT = ${delta.toFixed(3)} K · 终温 ${(20+delta).toFixed(2)} °C`);
        read=`h = ${settings.height.toFixed(1)} m · Wᵢₙ = ΔU = ${energy.toFixed(1)} J`;
      }
    }
    if(c.id==='clausius'){
      const elapsed=clamp((t-6)/12)*6,diff=30*Math.exp(-elapsed),hot=330+diff,cold=330-diff,q=100*(360-hot),entropy=100*Math.log(hot/360)+100*Math.log(cold/300);
      text('body-hot-temp',`${hot.toFixed(1)} K`);text('body-cold-temp',`${cold.toFixed(1)} K`);text('conduction-energy',`已转移热量 ${q.toFixed(1)} J`);text('conduction-entropy',`整体熵变 ${entropy.toFixed(2)} J/K`);
      attr('conduction-link','opacity',i===0?0:1);attr('heat-dot','cx',219+((t-6)*.3%1)*102);attr('heat-dot','opacity',i===1?Math.max(.08,Math.exp(-elapsed)):0);
      read=i===0?'未接通 · 两侧温度保持初值':i===1?'热由高温侧传向低温侧 · 总能量保持不变':'定格观察：接近平衡 · 温差小于 0.2 K';
    }
    if(c.id==='heat-pump'){
      attr('pump-cold','opacity',i>=1?1:.1);attr('pump-work','opacity',i>=2?1:.1);attr('pump-hot','opacity',i>=3?1:.1);
      read=['先确定循环装置与两个热源','取热 Q𝚌 = 60 J','加上外界输入 Wᵢₙ = 40 J','整轮收支闭合：60 + 40 = 100 J'][i];
    }
    text('scene-readout',read);
    return true;
  }
  return {current,render,arts,settings,cycleState,cycleModel,phaseSets};
})();
