# SVG 校核记录

范围：首页滑块曲柄热机、四组实验、六组现代应用，以及思想关系图在手机与桌面的布局。

## 已修正

- 首页机械投影：飞轮 `skewY(-9)` 与连杆坐标共用 `tan(9°)`，同时考虑横向投影系数 0.86；气缸中心线和导轨随之校正。
- 发电：补齐蒸汽发生器、汽轮机、冷凝器与给水泵的闭合工质回路；轴功连接到发电机，电能从发电机输出，另示泵耗功和冷端排热。
- 热泵：补齐四个基本部件与制冷剂回路，外界功指向压缩机；吸热和放热分别发生在蒸发器与冷凝器。
- 电池：放电电子路径连接负极、外部负载、正极；内部离子迁移单独标明，不将电子画成穿过电解质。
- 红外：区分物体辐射和探测器的测量信号；标明发射率、背景辐射、波段与校准。
- 低温：区分热泄漏、制冷系统移热、输入功和向环境排热。
- 热电：明确热端输入、冷端排热与电输出；图中省略实际接线，不把功能框图作为器件结构图。
- 卡诺图：绝热过程改虚线，图例同步；调整体积轴符号、温度标签。
- 焦耳：移动温度计，避免桨叶投影扫过温度计。

## 参考核对

以下页面通过网络读取核对。本文只记录原理来源，不代表机械加工图认证。

- OpenStax, University Physics Volume 2, 4.3 Refrigerators and Heat Pumps
  https://openstax.org/books/university-physics-volume-2/pages/4-3-refrigerators-and-heat-pumps
- OpenStax, University Physics Volume 2, 4.5 The Carnot Cycle
  https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle
- U.S. EIA, How electricity is generated
  https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php
- U.S. DOE, DOE Explains Batteries
  https://www.energy.gov/science/doe-explainsbatteries
- NASA, Infrared Waves
  https://science.nasa.gov/ems/07_infraredwaves/
- NASA, Radioisotope Power Systems Overview
  https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/overview/

## 验证

`../v8-svg-audit.mjs` 按完整飞轮周期采样，检查曲柄半径、连杆长度和滑块轴线。五组热源温度核对状态连续性、理想气体关系、绝热不变量、膨胀压缩方向、循环净功和卡诺效率；用三个下落高度核对焦耳能量和温升；核对传热能量与总熵。六个屏宽、实验关键帧和全部现代应用检查文字范围、应用标注重叠与横向溢出。温差接近零时循环面积确实很小，未夸大热机输出。

`before-contact.png`、`after-contact.png` 为修改前后的桌面总览，`../v8-*-390.png` 与 `../v8-*-1440.png` 为最终应用截图。早期 `mobile-*.png` 为中间检查，最终字号以 v8 截图为准。

图示仍采用教学简化：省略热机配气、管路压力损失、电机绕组、多级制冷、材料细节；流动点的速度与箭头宽度不表示真实流量或功率。所有动画默认完整播放，保留手动暂停。
