/* Functional diagrams: fluid circuits, shaft work and energy transfers use distinct marks. */
'use strict';
window.AtlasDeviceArt=(()=>{
  const text=(x,y,value,kind='')=>`<text x="${x}" y="${y}" text-anchor="middle" class="device-label ${kind}">${value}</text>`;
  const block=(x,y,w,h,title,sub='')=>`<g class="device-block"><path d="M${x} ${y}l14 -10h${w}l-14 10M${x+w} ${y}l14 -10v${h}l-14 10" fill="#9aaf8766" stroke="#c7d5b3"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#device-glass)" stroke="#d9e6c1"/>${title?text(x+w/2,y+h/2+(sub?-6:5),title):''}${sub?text(x+w/2,y+h/2+22,sub,'device-detail'):''}</g>`;
  const flow=(d,kind='heat',id='')=>`<g ${id?`data-flow="${id}"`:''} class="device-flow flow-${kind}"><path d="${d}" class="energy-pipe" marker-end="url(#device-${kind}-arrow)"/><path d="${d}" class="energy-dash"/></g>`;
  const shaft=d=>`<path d="${d}" class="device-shaft"/><path d="${d}" class="device-shaft-shine"/>`;
  const defs=`<defs>${Object.entries({heat:'#edbb82',cold:'#a2d9d6',fluid:'#bdd8b3',work:'#ead8a4',electric:'#f0dc91',signal:'#cbbcef'}).map(([kind,color])=>`<marker id="device-${kind}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L9 5L1 9Z" fill="${color}"/></marker>`).join('')}</defs>`;
  const diagrams={
    power:()=>block(40,100,105,72,'蒸汽发生器')+block(235,100,105,72,'汽轮机')+block(439,100,110,72,'发电机')+block(231,280,112,65,'冷凝器')+block(40,280,105,65,'给水泵')+
      flow('M145 132H232','fluid','steam-to-turbine')+flow('M288 172V277','fluid','turbine-to-condenser')+flow('M231 312H148','fluid','condensate-to-pump')+flow('M92 280V175','fluid','pump-to-boiler')+
      shaft('M340 136H439')+text(389,117,'轴功','device-detail')+flow('M550 136H584V65','electric','electric-output')+text(534,46,'电能输出')+
      flow('M92 39V97','heat','heat-input')+text(92,24,'吸热 Qh')+flow('M288 345V390','cold','heat-rejection')+text(288,418,'向冷端排热 Qc')+
      flow('M15 312H37','work','pump-work')+text(57,377,'泵耗功')+text(398,229,'蒸汽 → 冷凝水','device-detail')+text(390,254,'闭合工质回路','device-detail'),
    heatpump:()=>block(43,118,135,66,'蒸发器','从冷侧吸热')+block(242,118,116,66,'压缩机')+block(423,118,135,66,'冷凝器','向热侧放热')+block(242,294,116,62,'节流阀')+
      flow('M178 149H239','fluid','evaporator-to-compressor')+flow('M358 149H420','fluid','compressor-to-condenser')+flow('M490 184V325H361','fluid','condenser-to-valve')+flow('M242 325H110V187','fluid','valve-to-evaporator')+
      flow('M110 47V115','cold','cold-heat-input')+text(110,26,'冷侧 Qc = 3')+flow('M300 47V115','work','compressor-work')+text(300,26,'输入功 Win = 1')+flow('M490 116V50','heat','hot-heat-output')+text(490,26,'热侧 Qh = 4')+
      text(390,214,'高压侧','device-detail')+text(187,214,'低压侧','device-detail')+text(300,400,'箭头沿制冷剂循环 · 教学能量比 3 + 1 = 4','device-detail'),
    battery:()=>{
      const circuit='M181 166V64H476V126H385V166';
      return block(146,166,274,172,'','')+`<rect x="169" y="199" width="24" height="102" fill="#88adb0"/><rect x="373" y="199" width="24" height="102" fill="#c6a479"/><path d="M181 166V199M385 166V199" class="device-shaft-shine"/><circle cx="181" cy="166" r="7" fill="#9bd2d1"/><circle cx="385" cy="166" r="7" fill="#efd2a0"/>`+
        text(181,140,'−')+text(385,140,'+')+text(281,222,'电解质')+text(281,299,'内部离子迁移','device-detail')+`<path d="M228 260H333" stroke="#a8d8c4" stroke-width="2" marker-start="url(#device-fluid-arrow)" marker-end="url(#device-fluid-arrow)"/>`+
        flow(circuit,'electric','electron-flow')+`<circle cx="476" cy="100" r="22" fill="#294b3c" stroke="#f0dc91"/><path d="M463 86L489 114M489 86L463 114" stroke="#f0dc91" fill="none"/>`+text(281,42,'放电：电子由负极经负载到正极')+text(525,105,'负载','device-detail')+
        flow('M281 339V389','heat','loss-heat')+text(281,418,'不可逆损失 → 发热');
    },
    infrared:()=>block(34,166,115,110,'物体表面')+block(311,166,112,110,'红外探测器')+block(485,166,84,110,'估温')+
      ['M150 186Q173 166 198 186T247 186T296 186','M150 221Q173 201 198 221T247 221T296 221','M150 256Q173 236 198 256T247 256T296 256'].map(d=>flow(d,'heat','radiation')).join('')+
      flow('M424 221H482','signal','measurement-signal')+text(224,135,'热辐射')+text(453,306,'信号','device-detail')+text(300,356,'发射率 · 背景辐射 · 波段 · 校准')+text(300,400,'波线表示辐射传播，不表示真实波长与振幅','device-detail'),
    cryogenics:()=>block(47,147,216,150,'','')+`<ellipse cx="155" cy="218" rx="76" ry="39" fill="none" stroke="#abcac4" stroke-width="12"/><ellipse cx="155" cy="218" rx="76" ry="39" fill="none" stroke="#e2ebd0" stroke-width="2"/>`+text(155,222,'低温磁体')+block(370,161,145,112,'制冷系统')+
      flow('M155 67V144','heat','heat-leak')+text(155,42,'热泄漏 Qc')+flow('M263 218H367','cold','removed-heat')+text(315,193,'移走热量','device-detail')+
      flow('M443 67V158','work','refrigeration-work')+text(443,42,'输入功 Win')+flow('M516 218H568V340','heat','environment-rejection')+text(490,371,'向环境排热 Qh')+text(300,414,'Qc + Win = Qh · 制冷系统持续搬热','device-detail'),
    thermoelectric:()=>block(36,147,117,160,'衰变热源')+block(248,164,112,124,'热电模块')+block(445,147,111,160,'散热端')+
      flow('M153 225H245','heat','hot-input')+flow('M360 225H442','cold','cold-rejection')+text(195,206,'Qh','device-detail')+text(402,206,'Qc','device-detail')+
      flow('M304 161V70H500','electric','electric-power')+text(426,46,'电能输出 W')+text(304,345,'温差驱动热电转换')+text(300,401,'Qh = W + Qc · 功能关系示意，省略接线','device-detail')
  };
  // Sectional plates share the same flow identifiers as the functional diagrams.
  const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
  const alloy={
    steel:['#53756b','#bcd4bc','#f5f5d6','#9db7a4','#58796f','#294f49','#afc6a8'],
    enamel:['#9fbda5','#648e7e','#87ad96','#416f61','#254c43','#153932','#749988'],
    bronze:['#956135','#ebbb76','#ffe8ae','#c3965d','#926138','#613e29','#c79b67'],
    blue:['#528d9f','#a7e0df','#e2f9e9','#84b8bf','#417c8d','#244d63','#609da2'],
    copper:['#a95838','#ec996d','#ffdaa2','#d67d4d','#8d452b','#653421','#d88d55']
  };
  const paint=kind=>`url(#plate-${kind})`;
  const material=`<defs>${Object.entries(alloy).map(([k,v])=>['','-v'].map(axis=>`<linearGradient id="plate-${k}${axis}" x2="${axis?1:0}" y2="${axis?0:1}">${v.map((c,i)=>`<stop offset="${[0,.1,.23,.47,.72,.92,1][i]}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')).join('')}
    <radialGradient id="plate-glow"><stop stop-color="#ffd498"/><stop offset=".5" stop-color="#f49153"/><stop offset="1" stop-color="#b45236"/></radialGradient>
    <pattern id="plate-mesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0M0 0L7 7" stroke="#f4edca" opacity=".6" stroke-width=".8"/></pattern>
    <pattern id="plate-lines" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0V5" stroke="#9ec1ad" stroke-width="1"/></pattern>
    <pattern id="plate-dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3.9" fill="#cfdec7" stroke="#234e46"/></pattern>
    </defs>`;
  const path=(d,fill,stroke='#163e38',w=1.4)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const line=(d,stroke='#cee2c9',w=1.3)=>path(d,'none',stroke,w);
  const box=(x,y,w,h,fill,r=3,stroke='#193e38')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
  const ellipse=(x,y,rx,ry,fill,stroke='#193e38',w=1.3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const stud=(x,y)=>ellipse(x,y,3.3,3.3,paint('bronze'))+line(`M${x-1.6} ${y+1.2}l3.2 -2.4`,'#6c4226',1);
  const tube=(d,color='#afcbbb',width=11)=>`<g stroke-linecap="round" stroke-linejoin="round">${line(d,'#102e2b',width+3)}${line(d,color,width)}${line(d,'#ffffff75',width*.28)}</g>`;
  const label=(x,y,t,d)=>`<g class="plate-note">${d?line(d,'#cfe5c5a6',1.2):''}${text(x,y,t)}</g>`;
  const barrel=(x,y,w,r,metal='steel')=>`<g>${box(x,y-r,w,2*r,paint(metal),0)}${ellipse(x+w,y,Math.min(r*.28,14),r,paint(metal))}${ellipse(x,y,Math.min(r*.28,14),r,paint(metal))}${ellipse(x,y,r*.15,r*.78,'#25473f','#e5e6b5',1.5)}</g>`;
  const tank=(x,y,w,h,metal)=>box(x,y,w,h,paint(metal+'-v'),w*.15)+ellipse(x+w/2,y+w*.1,w/2,w*.1,paint(metal))+repeat(2,i=>box(x-3,y+(i?h-20:18),w+6,8,paint('steel-v'),2));
  const rotor=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(.34 1)">${ellipse(0,0,r,r,'#32574c','#d4c498',3)}<g class="plate-rotor">${repeat(16,i=>`<path transform="rotate(${i*22.5})" d="M-5 -8Q-15 -${r*.67} -5 -${r-2}L6 -${r-2}Q0 -${r*.65} 4 -9Z" fill="${paint('bronze-v')}" stroke="#735a35"/>`)}</g>${ellipse(0,0,11,11,paint('steel'))}</g>`;
  const arrow=(d,k,id)=>flow(d,k,id);
  const sections={
    power:()=>{
      const steam='M98 130V98Q98 82 114 82H212Q230 82 230 100V124';
      const exhaust='M341 225V296',water='M245 324H135',feed='M100 298V246';
      return label(84,34,'热源输入')+tube(steam,'#c7d8be',13)+tube(exhaust,'#b3cabc',15)+tube(water,'#7fb7bb')+tube(feed,'#7fb7bb')+
        tank(55,123,86,125,'enamel')+box(66,151,63,68,'#4c3929',5)+repeat(4,i=>tube(`M73 ${160+i*16}h49`,'#e9995d',7))+
        arrow('M42 48V116L56 149','heat','heat-input')+label(190,273,'蒸汽发生器','M133 242L156 252')+arrow(steam,'fluid','steam-to-turbine')+
        path('M194 130L354 90L380 100V233L352 243L194 201Z',paint('enamel'))+
        path('M198 135L355 101V230L198 197Z','#183b36','#a0b49a',2)+
        repeat(5,i=>rotor(219+i*31,166,31+i*7))+barrel(194,166,206,8,'steel')+
        path('M190 131L354 89L384 98L221 141Z',paint('steel'))+line('M191 201L353 244L380 233','#9fbca4',4)+
        repeat(6,i=>stud(206+i*29,132-i*7.4))+label(312,44,'多级汽轮机','M312 54V84L294 109')+
        barrel(436,166,102,54,'enamel')+barrel(400,166,36,8,'steel')+repeat(10,i=>box(454+i*7,119,3,94,paint('steel'),1))+barrel(539,166,14,24,'bronze')+
        label(491,257,'发电机','M491 221V235')+arrow('M510 111V72H574','electric','electric-output')+label(512,47,'输出电能')+
        arrow(exhaust,'fluid','turbine-to-condenser')+barrel(245,324,132,30,'steel')+box(262,303,99,42,'#204b45')+
        repeat(3,i=>tube(`M270 ${311+i*13}H354`,'#80bcc3',6))+arrow(water,'fluid','condensate-to-pump')+arrow(feed,'fluid','pump-to-boiler')+
        ellipse(101,324,30,30,paint('enamel'))+ellipse(101,324,22,22,paint('steel'))+ellipse(101,324,10,10,paint('bronze'))+
        arrow('M20 324H68','work','pump-work')+label(93,388,'给水泵')+label(48,301,'泵功')+label(463,329,'冷凝器','M392 324H421')+
        arrow('M315 355V397','cold','heat-rejection')+label(315,427,'向冷端排热');
    },
    heatpump:()=>{
      const coil=(x,warm)=>{
        const color=warm?'#e68e5c':'#82c8d2';
        return box(x,106,106,157,paint('enamel'))+repeat(11,i=>box(x+6+i*9,112,4,145,paint(warm?'bronze':'blue'),1))+
        tube(`M${x+53} 106v20h-30a11 11 0 0 0 0 22h60a11 11 0 0 1 0 22h-60a11 11 0 0 0 0 22h60a11 11 0 0 1 0 22h-60a11 11 0 0 0 0 22h30v28`,color,9);
      };
      const circuit=[['M103 106V86Q103 73 118 73H215Q239 73 239 103V156H254','evaporator-to-compressor'],['M345 156H365V95Q365 73 386 73H482Q497 73 497 90V106','compressor-to-condenser'],['M497 264V328Q497 351 477 351H335','condenser-to-valve'],['M265 351H125Q103 351 103 329V264','valve-to-evaporator']];
      return circuit.map(([d,id],i)=>tube(d,i===0||i===3?'#73aeb2':'#c88656',11)+arrow(d,'fluid',id)).join('')+coil(50,false)+coil(444,true)+
        tank(253,124,93,120,'enamel')+box(262,153,75,65,'#173630')+barrel(270,186,54,22,'bronze')+repeat(6,i=>box(280+i*7,165,3,42,paint('steel')))+
        arrow('M300 51V121','work','compressor-work')+label(300,31,'输入功 1')+label(300,279,'压缩机')+
        arrow('M9 185H49','cold','cold-heat-input')+arrow('M551 185H590','heat','hot-heat-output')+
        label(104,39,'吸热 3')+label(497,39,'放热 4')+label(164,302,'蒸发器')+label(434,302,'冷凝器')+
        path('M265 331L335 371V331L265 371Z',paint('bronze'))+tube('M300 350V313','#c6995d',7)+barrel(282,313,36,7,'steel')+label(300,408,'节流阀');
    },
    battery:()=>{
      const wire='M151 144V69H448V144';
      return tube(wire,'#c7ac69',7)+arrow(wire,'electric','electron-flow')+
        ellipse(300,69,27,27,'#364c38','#fce59d',3)+ellipse(300,69,19,19,'#f6cd7730','#eac987')+line('M286 55L314 83M314 55L286 83','#ffe39d',3)+
        label(300,27,'外电路 · 负载')+label(72,81,'电子','M103 75H142')+
        box(86,153,428,188,paint('steel'),15)+path('M90 155l20 -19h405l-5 19Z',paint('enamel'))+path('M514 156l13 -15v178l-15 16Z',paint('enamel-v'))+
        box(102,171,396,155,'#113c37',6)+box(177,177,246,143,'#537f73',2)+
        [151,448].map((x,i)=>box(x-19,133,38,23,paint(i?'copper-v':'blue-v'))+box(x-26,149,52,11,paint('steel'))+box(x-10,158,20,163,paint(i?'bronze-v':'steel-v'))).join('')+
        repeat(2,i=>box(i?386:162,175,51,144,paint(i?'copper':'blue'))+box(i?386:162,175,51,144,'url(#plate-dots)'))+
        box(286,172,26,152,'#638d81')+box(286,172,26,152,'url(#plate-mesh)')+
        repeat(3,i=>arrow(`M209 ${204+i*45}H385`,'fluid','ion-transfer'))+
        repeat(6,i=>ellipse(235+(i%2)*105,194+Math.floor(i/2)*45,9,9,'#cddfb6')+line(`M${231+(i%2)*105} ${194+Math.floor(i/2)*45}h8m-4 -4v8`,'#375e50',1.6))+
        label(150,121,'− 负极')+label(447,121,'+ 正极')+label(299,127,'多孔隔膜','M299 135V175')+
        label(148,391,'锂离子迁移','M148 365H247V328')+arrow('M432 342V388','heat','loss-heat')+label(432,420,'放电发热')+
        repeat(4,i=>stud(111+125*i,333));
    },
    infrared:()=>{
      const housing=path('M245 122H457L485 141V291L455 310H245Z',paint('enamel'))+
        path('M386 301H456L434 384Q431 398 416 398H365Q356 398 359 382Z',paint('enamel-v'))+
        repeat(5,i=>line(`M${380-i*3} ${322+13*i}h42`,'#bfd2ad',2))+box(250,144,222,142,'#173b38',5)+
        repeat(2,i=>box(241+i*35,124,12,184,paint('bronze'),4))+box(394,174,40,83,paint('steel-v'))+box(389,187,11,55,paint('copper-v'));
      return box(48,135,64,159,paint('copper'),9)+ellipse(111,214,20,79,paint('glow'))+
        repeat(6,i=>line(`M60 ${151+i*25}h34`,'#673822',3))+label(90,106,'物体表面')+
        housing+path('M122 187L309 150L392 214L309 278L122 241Z','#eda26729','none')+
        ellipse(309,215,19,68,'#9bdddf66','#c2f2e8',2)+ellipse(309,215,11,64,'#c7f5f62b','#f1ffe470')+
        [159,215,271].map((y,i)=>arrow(`M128 ${187+27*i}L309 ${y}L388 215`,'heat','radiation')).join('')+
        label(194,118,'红外辐射','M194 127V166')+label(299,70,'透镜','M299 78L309 99V145')+label(423,97,'探测器','M423 106L394 139V185')+
        box(492,156,86,109,paint('steel'),8)+box(499,165,72,89,'#182f2c',4)+
        arrow('M434 215H493','signal','measurement-signal')+line('M507 224l10 -10 8 6 10 -32 9 24 8 -5 10 13','#95dac6',3)+label(535,299,'估温')+
        repeat(4,i=>stud(308+42*i,134));
    },
    cryogenics:()=>{
      const vessel=box(48,102,268,245,paint('steel'),46)+box(60,115,244,219,'#183939',40)+box(79,132,206,184,paint('blue'),31)+box(88,142,188,163,'#265757',26);
      return vessel+repeat(2,i=>box(90+i*166,126,16,27,paint('bronze-v')))+
        barrel(152,220,75,61,'blue')+repeat(10,i=>ellipse(222-i*8,220,39,62,'none','#614229',7)+ellipse(222-i*8,220,39,62,'none','#e3ae6d',4.6))+
        ellipse(149,220,42,64,paint('copper'), '#ffdfa3',2)+ellipse(149,220,29,48,paint('steel'))+ellipse(149,220,22,39,'#183f3c')+
        label(168,387,'超导线圈','M168 362V286')+label(76,64,'真空层','M76 71V125L82 132')+
        arrow('M235 46V153','heat','heat-leak')+label(235,28,'漏热')+
        tube('M256 221H415','#78b8c6',19)+arrow('M256 221H413','cold','removed-heat')+label(360,189,'移热')+
        tank(419,129,99,178,'enamel')+repeat(8,i=>box(407,158+i*13,123,6,paint('steel'),3))+barrel(439,283,58,12,'bronze')+
        arrow('M470 63V127','work','refrigeration-work')+label(470,43,'输入功')+label(470,345,'制冷机')+
        arrow('M530 222H565V368','heat','environment-rejection')+label(501,403,'向环境排热');
    },
    thermoelectric:()=>{
      const probe=box(406,48,52,43,paint('bronze'),2)+repeat(2,i=>box(366+i*97,56,34,27,'#325852',1,'#b1d0cc')+box(366+i*97,56,34,27,'url(#plate-lines)')+line('M400 70H406M458 70H463','#bdc99a',4))+
        path('M421 32Q439 51 458 25Z',paint('steel'))+line('M433 47V35M438 30l-5 -15','#dcd5b6',2);
      return probe+arrow('M344 154H301V101H432V92','electric','electric-power')+label(217,105,'电能输出')+
        barrel(55,231,104,87,'enamel')+barrel(69,231,75,63,'copper')+ellipse(69,231,16,47,paint('glow'))+
        repeat(6,i=>box(98+i*7,166,4,130,paint('bronze'),1))+label(100,119,'衰变热源')+
        box(237,139,16,184,paint('copper-v'))+box(344,139,16,184,paint('blue-v'))+
        repeat(8,i=>box(253,151+i*21,91,15,paint(i%2?'steel':'enamel'),1)+box(i%2?335:252,151+i*21,10,15,paint('bronze'),0))+
        repeat(4,i=>box(253,151+i*42,7,36,paint('bronze-v'),1))+repeat(3,i=>box(337,172+i*42,7,36,paint('bronze-v'),1))+
        label(298,360,'热电偶阵列')+
        arrow('M170 232H235','heat','hot-input')+label(201,211,'吸热')+
        barrel(436,231,93,55,'blue')+repeat(9,i=>ellipse(528-i*10,231,14,94,paint('steel-v')))+
        ellipse(446,231,12,55,paint('blue-v'))+label(486,362,'辐射散热片')+
        arrow('M361 232H431','cold','cold-rejection')+label(396,211,'余热')+
        repeat(3,i=>arrow(`M540 ${194+i*37}q8 -8 17 0t17 0t17 0`,'cold','radiation-out'));
    }
  };
  return {render:(key,view='principle')=>defs+(view==='structure'?material+sections[key]():diagrams[key]())};
})();
