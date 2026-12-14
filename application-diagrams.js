/* Functional diagrams: fluid circuits, shaft work and energy transfers use distinct marks. */
'use strict';
window.AtlasDeviceArt=(()=>{
  const text=(x,y,value,kind='')=>`<text x="${x}" y="${y}" text-anchor="middle" class="device-label ${kind}">${value}</text>`;
  const block=(x,y,w,h,title,sub='')=>`<g class="device-block"><path d="M${x} ${y}l14 -10h${w}l-14 10M${x+w} ${y}l14 -10v${h}l-14 10" fill="#9aaf8766" stroke="#c7d5b3"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="url(#device-glass)" stroke="#d9e6c1"/>${title?text(x+w/2,y+h/2+(sub?-3:5),title):''}${sub?text(x+w/2,y+h/2+21,sub,'device-detail'):''}</g>`;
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
  return {render:key=>defs+diagrams[key]()};
})();
