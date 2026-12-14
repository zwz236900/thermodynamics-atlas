/* Homepage engine adapted from 热机装置-曲柄连杆机构-V2.html. */
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const defs = $("engine-defs");
  const model = $("engine-model");

  const NS = "http://www.w3.org/2000/svg";
  const XLINK = "http://www.w3.org/1999/xlink";

  const PI = Math.PI;
  const RAD = PI / 180;

  /*
   * ==============================
   * 统一空间模型
   * ==============================
   *
   * X：气缸轴向
   * Y：竖直向下
   * Z：主轴方向，正值朝向观察者
   *
   * 模型所有机械尺寸均使用同一单位。
   */

  const config = {
    yaw: 28,
    pitch: 18,

    originX: 218,
    originY: 250,

    wheelRadius: 124,
    wheelInnerRadius: 103,
    wheelBackZ: -87,
    wheelFrontZ: -57,

    crankRadius: 44,
    rodLength: 156,
    pistonOffset: 157,


    period: 12000
  };

  const yaw = config.yaw * RAD;
  const pitch = config.pitch * RAD;

  const A = Math.cos(yaw);
  const B = -Math.sin(yaw) * Math.sin(pitch);
  const K = Math.cos(pitch);

  const T = Math.tan(yaw);
  const U = Math.tan(pitch) / A;

  /*
   * 在局部 XY 坐标中表达深度偏移，
   * 最外层矩阵完成统一的正交投影。
   */

  model.setAttribute(
    "transform",
    `matrix(${A} ${B} 0 ${K}
      ${config.originX} ${config.originY})`
  );

  function point(x, y, z = 0) {
    return [
      x + T * z,
      y + U * z
    ];
  }

  function element(parent, tag, attrs = {}) {
    const node = document.createElementNS(NS, tag);

    Object.entries(attrs).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        node.setAttribute(key, value);
      }
    });

    parent.appendChild(node);

    return node;
  }

  function group(parent, attrs = {}) {
    return element(parent, "g", attrs);
  }

  function path(
    parent, d,
    fill = "none",
    stroke = "none",
    width = 1,
    attrs = {}
  ) {
    return element(parent, "path", {
      d,
      fill,
      stroke,
      "stroke-width": width,
      ...attrs
    });
  }

  function circle(
    parent, cx, cy, r,
    fill,
    stroke = "none",
    width = 1,
    attrs = {}
  ) {
    return element(parent, "circle", {
      cx, cy, r, fill, stroke,
      "stroke-width": width,
      ...attrs
    });
  }

  function rect(
    parent, x, y, w, h,
    fill,
    stroke = "none",
    width = 1,
    radius = 0,
    attrs = {}
  ) {
    return element(parent, "rect", {
      x, y,
      width: w,
      height: h,
      rx: radius,
      fill,
      stroke,
      "stroke-width": width,
      ...attrs
    });
  }

  function use(parent, id, attrs = {}) {
    const node = element(parent, "use", {
      href: "#" + id,
      ...attrs
    });

    node.setAttributeNS(
      XLINK,
      "xlink:href",
      "#" + id
    );

    return node;
  }

  function atDepth(parent, z, attrs = {}) {
    return group(parent, {
      transform: `translate(${T*z} ${U*z})`,
      ...attrs
    });
  }

  function endPlane(parent, x, attrs = {}) {
    return group(parent, {
      transform: `matrix(${T} ${U} 0 1 ${x} 0)`,
      ...attrs
    });
  }

  function polygon3(
    parent, points,
    fill,
    stroke = "none",
    width = 1
  ) {
    const d = points.map((p, i) => {
      return (i ? "L" : "M") +
        point(...p).join(" ");
    }).join("") + "Z";

    return path(parent, d, fill, stroke, width);
  }

  /*
   * 长方实体。
   * 底座、支架、管座等全部复用相同投影。
   */

  function box(
    parent,
    x0, x1, y0, y1, z0, z1,
    top = "url(#baseTop)",
    front = "#476749",
    side = "#75906b",
    edge = "#3d5c42"
  ) {
    const g = group(parent);

    polygon3(g, [
      [x0,y0,z0],
      [x1,y0,z0],
      [x1,y0,z1],
      [x0,y0,z1]
    ], top, edge, .8);

    polygon3(g, [
      [x0,y0,z0],
      [x0,y0,z1],
      [x0,y1,z1],
      [x0,y1,z0]
    ], side, edge, .8);

    polygon3(g, [
      [x0,y0,z1],
      [x1,y0,z1],
      [x1,y1,z1],
      [x0,y1,z1]
    ], front, edge, .8);

    return g;
  }

  /*
   * 真实圆柱侧壁。
   *
   * 正确计算两端圆的公切线，
   * 而不是简单叠放两个椭圆。
   */

  const metals = {
    green: [
      "#304e36",
      "#829a73",
      "#a8b99a",
      "#597752",
      "#35563c",
      "#203f2b"
    ],

    dark: [
      "#173b2a",
      "#56734e",
      "#728966",
      "#38563d",
      "#284832",
      "#183826"
    ],

    pale: [
      "#5c7556",
      "#a8bb98",
      "#e5e7ce",
      "#a8ba98",
      "#6c8966",
      "#36583e"
    ],

    brass: [
      "#77522d",
      "#d6af70",
      "#f4dfaa",
      "#c7a065",
      "#a37a43",
      "#74532e"
    ],

    steel: [
      "#3e5945",
      "#9aad91",
      "#e9ead7",
      "#adbea4",
      "#68816b",
      "#354f3d"
    ]
  };

  let gradientIndex = 0;

  function metallicPaint(type, nx, ny) {
    if (ny > 0) {
      nx = -nx;
      ny = -ny;
    }

    const id = "axialMetal" + gradientIndex++;

    const gradient = element(
      defs,
      "linearGradient",
      {
        id,
        gradientUnits: "userSpaceOnUse",
        x1: nx,
        y1: ny,
        x2: -nx,
        y2: -ny
      }
    );

    const stops = metals[type] || metals.green;
    const pos = [0, .14, .29, .54, .82, 1];

    stops.forEach((color, i) => {
      element(gradient, "stop", {
        offset: pos[i],
        "stop-color": color
      });
    });

    return `url(#${id})`;
  }

  function cylinderWall(
    parent, radius, dx, dy,
    metal = "green",
    inner = false
  ) {
    const length = Math.hypot(dx, dy);

    let nx = -dy / length * radius;
    let ny = dx / length * radius;

    const sweep = inner ? 1 : 0;

    const fill = metallicPaint(metal, nx, ny);

    const d = [
      `M${nx} ${ny}`,
      `L${nx+dx} ${ny+dy}`,
      `A${radius} ${radius} 0 0 ${sweep}`,
      `${dx-nx} ${dy-ny}`,
      `L${-nx} ${-ny}`,
      `A${radius} ${radius} 0 0 ${1-sweep}`,
      `${nx} ${ny}Z`
    ].join(" ");

    return path(
      parent, d, fill,
      "#36523b", .65
    );
  }

  function drumZ(
    parent, back, front, radius,
    metal = "green",
    face = "url(#castFace)"
  ) {
    const g = atDepth(parent, front);

    cylinderWall(
      g,
      radius,
      T * (back-front),
      U * (back-front),
      metal
    );

    circle(
      g, 0, 0, radius,
      face,
      "#36563e",
      1.2
    );

    return g;
  }

  function drumX(
    parent, start, end, radius,
    metal = "pale",
    face = "url(#steel)"
  ) {
    const g = endPlane(parent, start);

    const dx = (end-start) / T;
    const dy = -U * dx;

    cylinderWall(
      g, radius, dx, dy, metal
    );

    circle(
      g, 0, 0, radius,
      face,
      "#395d43",
      1.3
    );

    return g;
  }

  function bolt(parent, x, y, r = 3) {
    circle(
      parent, x, y, r,
      "url(#brass)",
      "#765b36", .7
    );

    path(
      parent,
      `M${x-r*.55} ${y+r*.15}
       L${x+r*.55} ${y-r*.15}`,
      "none", "#795d36", .75
    );
  }

  function floorBolt(parent, x, y, z, r = 5) {
    const g = group(parent, {
      transform:
        `matrix(1 0 ${T} ${U}
         ${x+T*z} ${y+U*z})`
    });

    circle(
      g, 0, 0, r+1,
      "#567053"
    );

    bolt(g, 0, 0, r);
  }

  /*
   * ==============================
   * 01. 铸铁底座
   * ==============================
   */

  const base = group(model, {
    id: "hero-base"
  });

  box(
    base,
    -143, 407,
    152, 172,
    -142, 82,
    "url(#baseTop)",
    "#38563e",
    "#617c57",
    "#496249"
  );

  /*
   * 底座上表面的内嵌边框
   */

  polygon3(base, [
    [-129,151.7,-128],
    [393,151.7,-128],
    [393,151.7,68],
    [-129,151.7,68]
  ], "#81957430", "#dce4c6", 1.3);

  polygon3(base, [
    [-123,151.5,-122],
    [387,151.5,-122],
    [387,151.5,62],
    [-123,151.5,62]
  ], "none", "#8a9a77", .8);

  [
    [-127,-126],
    [-127,66],
    [391,-126],
    [391,66]
  ].forEach(([x,z]) => {
    floorBolt(base, x, 151, z, 5.5);
  });

  /*
   * 支架、飞轮在底座上的投影阴影
   */

  const ground = group(base, {
    transform: `matrix(1 0 ${T} ${U} 0 151.3)`
  });

  [
    [0,-69,130,33],
    [304,0,98,48],
    [153,0,70,28]
  ].forEach(([cx,cy,rx,ry]) => {
    element(ground, "ellipse", {
      cx,cy,rx,ry,
      fill: "url(#machineShadow)",
      opacity: .55
    });
  });

  /*
   * ==============================
   * 02. 金属支架
   * ==============================
   */

  const bearingGroup = group(model, {
    id: "hero-bearings"
  });

  function pedestal(
    parent,
    cx,
    topY,
    topHalf,
    bottomHalf,
    z0, z1,
    id
  ) {
    const g = group(parent, {id});

    box(
      g,
      cx-bottomHalf-7,
      cx+bottomHalf+7,
      142,152,
      z0-6,z1+6
    );

    polygon3(g, [
      [cx-topHalf,topY,z0],
      [cx+topHalf,topY,z0],
      [cx+topHalf,topY,z1],
      [cx-topHalf,topY,z1]
    ], "#99ac87", "#4a674a");

    polygon3(g, [
      [cx-topHalf,topY,z0],
      [cx-topHalf,topY,z1],
      [cx-bottomHalf,142,z1],
      [cx-bottomHalf,142,z0]
    ], "#769267", "#38583f");

    polygon3(g, [
      [cx-topHalf,topY,z1],
      [cx+topHalf,topY,z1],
      [cx+bottomHalf,142,z1],
      [cx-bottomHalf,142,z1]
    ], "url(#castFace)", "#36553c", 1.2);

    const front = atDepth(g, z1);

    const inset = [
      `M${cx-topHalf+5} ${topY+12}`,
      `L${cx+topHalf-5} ${topY+12}`,
      `L${cx+bottomHalf-9} 132`,
      `L${cx-bottomHalf+9} 132Z`
    ].join(" ");

    path(
      front, inset,
      "#294d36",
      "#a2b58c",
      1.1,
      {opacity:.78}
    );

    path(
      front,
      `M${cx-topHalf+3} ${topY+3}
       L${cx-bottomHalf+3} 138`,
      "none", "#c6d0ad", 1.3,
      {opacity:.72}
    );

    floorBolt(
      g,
      cx-bottomHalf+2,
      141,
      z1+1,
      3.6
    );

    floorBolt(
      g,
      cx+bottomHalf-2,
      141,
      z1+1,
      3.6
    );

    return g;
  }

  /*
   * 后轴承座
   */

  pedestal(
    bearingGroup,
    0, 0,
    15, 33,
    -121,-98,
    "rear-bearing-stand"
  );

  drumZ(
    bearingGroup,
    -130,-91,19,
    "dark",
    "url(#castFace)"
  );

  /*
   * 气缸鞍座
   */

  pedestal(
    bearingGroup,
    305, 37,
    47,61,
    -31,31,
    "cylinder-saddle"
  );

  box(
    bearingGroup,
    247,363,
    37,51,
    -34,34,
    "url(#baseTop)",
    "#426447",
    "#829873"
  );

  /*
   * 滑轨支座
   */

  pedestal(
    bearingGroup,
    157,27,
    29,39,
    -14,14,
    "guide-support"
  );

  /*
   * ==============================
   * 03. 飞轮
   * ==============================
   */

  const wheel = group(model, {
    id: "hero-flywheel"
  });

  const R = config.wheelRadius;
  const Ri = config.wheelInnerRadius;
  const zBack = config.wheelBackZ;
  const zFront = config.wheelFrontZ;

  function ringPath(outer, inner) {
    return [
      `M${outer} 0`,
      `A${outer} ${outer} 0 1 1 ${-outer} 0`,
      `A${outer} ${outer} 0 1 1 ${outer} 0Z`,

      `M${inner} 0`,
      `A${inner} ${inner} 0 1 0 ${-inner} 0`,
      `A${inner} ${inner} 0 1 0 ${inner} 0Z`
    ].join(" ");
  }

  /*
   * 后轮缘
   */

  const rearRim = atDepth(wheel, zBack);

  path(
    rearRim,
    ringPath(R,Ri),
    "#294b33",
    "#294a32",
    1,
    {"fill-rule":"evenodd"}
  );

  /*
   * 轮缘内外连续侧壁
   */

  const rimWall = atDepth(wheel, zFront);

  cylinderWall(
    rimWall,
    R,
    T*(zBack-zFront),
    U*(zBack-zFront),
    "dark"
  );

  cylinderWall(
    rimWall,
    Ri,
    T*(zBack-zFront),
    U*(zBack-zFront),
    "green",
    true
  );

  /*
   * 八根渐变截面轮辐
   */

  const spokeTemplate = group(defs, {
    id: "wheelSpokes"
  });

  for (let i=0; i<8; i++) {
    element(spokeTemplate, "path", {
      d: [
        "M13 -8",
        "Q28 -9 47 -6.4",
        "L91 -5.2",
        "Q99 -5.5 105 -10",
        "L108 10",
        "Q99 5.5 91 5.2",
        "L47 6.4",
        "Q28 9 13 8Z"
      ].join(" "),
      transform: `rotate(${i*45})`
    });
  }

  const rotatingParts = [];

  /*
   * 多层同角度轮辐构成真实厚度，
   * 不是两片独立飞轮。
   */

  [
    [-82,"#23432f"],
    [-78,"#2c4c34"],
    [-74,"#375639"],
    [-70,"#405f40"],
    [-66,"#4c6b48"],
    [-62,"url(#wheelFace)"]
  ].forEach(([z,color],index) => {
    const plane = atDepth(wheel,z);

    const spin = group(plane,{
      class:"hero-wheel-spin"
    });

    rotatingParts.push(spin);

    use(spin, "wheelSpokes", {
      fill:color,
      stroke:index===5?"#37553a":"none",
      "stroke-width":1
    });

    if(index===5) {
      for(let i=0;i<8;i++) {
        path(
          spin,
          "M23 -5.4L91 -3.8Q99 -4 103 -7",
          "none",
          "#b3c3a0",
          1.55,
          {
            transform:`rotate(${i*45})`,
            opacity:.72
          }
        );
      }
    }
  });

  /*
   * 飞轮正面轮缘
   */

  const frontRim = atDepth(wheel,zFront);

  path(
    frontRim,
    ringPath(R,Ri),
    "url(#wheelFace)",
    "#2b4b33",
    1.3,
    {"fill-rule":"evenodd"}
  );

  circle(
    frontRim,0,0,R-2.4,
    "none","#bcc9a5",1.6
  );

  circle(
    frontRim,0,0,Ri+2.4,
    "none","#a9bc91",1.4
  );

  circle(
    frontRim,0,0,114,
    "none","#2b4b32",.9,
    {opacity:.62}
  );

  circle(
    frontRim,0,0,116,
    "none","#b6c49f",.8,
    {opacity:.55}
  );

  /*
   * 轮缘紧固件同轮辐旋转
   */

  const rimBolts = group(frontRim,{
    class:"hero-wheel-spin"
  });

  rotatingParts.push(rimBolts);

  for(let i=0;i<8;i++) {
    const a = i*PI/4;

    bolt(
      rimBolts,
      113*Math.cos(a),
      113*Math.sin(a),
      2.65
    );
  }

  /*
   * 轮毂
   */

  const hub = drumZ(
    wheel,-87,-50,25,
    "green","url(#castFace)"
  );

  circle(
    hub,0,0,20,
    "url(#brass)","#725c36",1
  );

  circle(
    hub,0,0,13,
    "#34563d","#e7cc94",1
  );

  /*
   * ==============================
   * 04. 前轴承与主轴
   * ==============================
   */

  const frontBearing = group(model,{
    id:"hero-front-bearing"
  });

  pedestal(
    frontBearing,
    0,1,
    15,31,
    -40,-17,
    "front-bearing-stand"
  );

  const bearing = drumZ(
    frontBearing,
    -43,-13,22,
    "green","url(#castFace)"
  );

  circle(
    bearing,0,0,16,
    "url(#brass)","#7d6338",1
  );

  const shaft = group(model,{
    id:"hero-main-shaft"
  });

  drumZ(
    shaft,
    -15,-3,12,
    "steel","url(#steel)"
  );

  /*
   * ==============================
   * 05. 十字头导轨
   * ==============================
   */

  const guides = group(model,{
    id:"hero-guides"
  });

  [-1,1].forEach(sign => {
    const y0 = sign<0?-30:24;
    const y1 = y0+6;

    box(
      guides,
      99,226,
      y0,y1,
      -8,8,
      "url(#steel)",
      "#57765b",
      "#9aac8c",
      "#426147"
    );

    const railFace = atDepth(guides,8);

    path(
      railFace,
      `M101 ${y0+1}H224`,
      "none","#d2dcc0",1.2
    );
  });

  /*
   * ==============================
   * 06. 气缸与剖视窗口
   * ==============================
   */

  const cylinder = group(model,{
    id:"hero-cylinder"
  });

  /*
   * 后端盖
   */

  drumX(
    cylinder,
    383,392,52,
    "dark","url(#castFace)"
  );

  /*
   * 圆柱主体
   */

  drumX(
    cylinder,
    232,385,48,
    "pale","url(#steel)"
  );

  /*
   * 缸体内腔
   */

  rect(
    cylinder,
    236,-39,
    147,78,
    "url(#bore)",
    "#304f3c",
    1.7,3
  );

  const bore = group(cylinder,{
    id:"hero-cylinder-interior",
    "clip-path":"url(#boreClip)"
  });

  /*
   * 工质区域，随活塞位置变化
   */

  const gas = rect(
    bore,
    273,-38,
    110,76,
    "#e6b876",
    "none",0,0,
    {
      id:"hero-gas",
      opacity:.36
    }
  );

  path(
    bore,
    "M237 -36H384M237 36H384",
    "none","#e9efd6",1.6,
    {opacity:.68}
  );

  path(
    bore,
    "M237 -31H384",
    "none","#f5f2d7",2,
    {opacity:.22}
  );

  /*
   * 活塞。
   *
   * 采用与气缸一致的端面投影，
   * 活塞半径36，厚度10。
   */

  const piston = group(bore,{
    id:"hero-piston"
  });

  drumX(
    piston,
    -5,5,36,
    "brass","url(#steel)"
  );

  const pistonFace = endPlane(piston,-5);

  circle(
    pistonFace,0,0,32.5,
    "none","#dbe2c6",1.8
  );

  circle(
    pistonFace,0,0,28,
    "none","#506b50",1.2
  );

  circle(
    pistonFace,0,0,11,
    "url(#brass)",
    "#4c6348",1.2
  );

  /*
   * 完整活塞杆。
   *
   * 从十字头中心一直到活塞前端面中心，
   * 使用同一组坐标，不单独插值。
   */

  const pistonRodAssembly = group(cylinder,{
    id:"hero-piston-rod-assembly"
  });

  path(
    pistonRodAssembly,
    "",
    "none","#294b36",9,
    {id:"hero-piston-rod"}
  );

  path(
    pistonRodAssembly,
    "",
    "none","#8da58b",6.5,
    {id:"hero-piston-metal"}
  );

  path(
    pistonRodAssembly,
    "",
    "none","#edf0d7",2,
    {id:"hero-piston-shine"}
  );

  /*
   * 活塞与活塞杆的连接螺母
   */

  const pistonNut = group(cylinder,{
    id:"hero-piston-nut"
  });

  const nutPlane = endPlane(pistonNut,0);

  circle(
    nutPlane,0,0,7.3,
    "url(#brass)",
    "#405c3f",1.1
  );

  circle(
    nutPlane,0,0,3.3,
    "#425d44"
  );

  /*
   * 缸体剖面边缘
   */

  path(
    cylinder,
    "M237 -40H382M237 40H382",
    "none","#284a35",2.5
  );

  path(
    cylinder,
    "M237 -42H381M237 42H381",
    "none","#d5dfbf",1.3
  );

  /*
   * 前端盖在活塞杆前面，
   * 遮挡应位于缸盖内部的部分。
   */

  const cylinderHead = drumX(
    cylinder,
    226,235,52,
    "green","url(#steel)"
  );

  circle(
    cylinderHead,0,0,46.5,
    "none","#456747",2.2
  );

  circle(
    cylinderHead,0,0,40,
    "none","#dbe3c5",1.4
  );

  for(let i=0;i<6;i++) {
    const a = (i*60+30)*RAD;

    bolt(
      cylinderHead,
      43*Math.cos(a),
      43*Math.sin(a),
      3.8
    );
  }

  /*
   * 活塞杆导向套
   */

  const gland = drumX(
    cylinder,
    216,226,15,
    "brass","url(#brass)"
  );

  circle(
    gland,0,0,10.5,
    "#34553e",
    "#edd5a2",1.4
  );

  circle(
    gland,0,0,6,
    "#223d2d"
  );

  /*
   * 只重新显示端盖以外的活塞杆。
   * 缸内与缸外引用同一根矢量杆件。
   */

  const visibleOutsideRod = group(model,{
    id:"hero-exposed-rod",
    "clip-path":"url(#outsideRodClip)"
  });

  use(
    visibleOutsideRod,
    "hero-piston-rod-assembly"
  );

  /*
   * ==============================
   * 07. 曲柄、连杆、十字头
   * ==============================
   */

  const linkage = group(model,{
    id:"hero-linkage",
    "data-angle":"0"
  });

  /*
   * 曲柄位于轮轴前方
   */

  path(
    linkage,"",
    "none","#254932",26,
    {id:"hero-crank-arm"}
  );

  path(
    linkage,"",
    "none","url(#brass)",19,
    {id:"hero-crank-arm-highlight"}
  );

  path(
    linkage,"",
    "none","#f2d7a1",2,
    {id:"hero-crank-edge",opacity:.9}
  );

  /*
   * 主轴端部
   */

  circle(
    linkage,0,0,17.5,
    "url(#brass)",
    "#32533b",2
  );

  circle(
    linkage,0,0,11,
    "#3b5d40",
    "#e2c68c",1.3
  );

  circle(
    linkage,0,0,5,
    "url(#steel)",
    "#304e36",1
  );

  /*
   * 十字头位于上下导轨之间
   */

  const crosshead = group(linkage,{
    id:"hero-crosshead"
  });

  rect(
    crosshead,
    -9.5,-23.6,
    19,47.2,
    "url(#brass)",
    "#536248",1.4,3
  );

  rect(
    crosshead,
    -11,-23.6,
    22,5,
    "url(#steel)",
    "#49634b",1,1
  );

  rect(
    crosshead,
    -11,18.6,
    22,5,
    "url(#steel)",
    "#49634b",1,1
  );

  rect(
    crosshead,
    -7,-15,
    14,30,
    "#ad8952",
    "#e8cf9c",1,3
  );

  /*
   * 连杆使用同一个起点与终点。
   */

  path(
    linkage,"",
    "none","#294c36",16,
    {id:"hero-connecting-rod"}
  );

  path(
    linkage,"",
    "none","#7b9574",11,
    {id:"hero-connecting-metal"}
  );

  path(
    linkage,"",
    "none","#d6dfbd",5.5,
    {id:"hero-connecting-highlight"}
  );

  path(
    linkage,"",
    "none","#f1efd6",1.4,
    {id:"hero-connecting-edge"}
  );

  /*
   * 曲柄销
   */

  const crankPin = group(linkage,{
    id:"hero-crank-pin-group"
  });

  circle(
    crankPin,0,0,13.5,
    "#31533a",
    "#263e2e",1
  );

  circle(
    crankPin,0,0,10.5,
    "url(#brass)",
    "#3b583c",1.2,
    {id:"hero-crank-pin"}
  );

  circle(
    crankPin,0,0,5,
    "#36553c",
    "#efdbac",1.2,
    {id:"hero-pin-center"}
  );

  circle(
    crankPin,-1,-1,1.8,
    "#a5b99b"
  );

  /*
   * 十字头销。
   * 连杆终点与销中心严格相同。
   */

  const sliderPin = group(linkage,{
    id:"hero-slider-pin"
  });

  circle(
    sliderPin,0,0,10.5,
    "#33583d","#294c35",1
  );

  circle(
    sliderPin,0,0,8.3,
    "url(#brass)",
    "#496249",1
  );

  circle(
    sliderPin,0,0,3.8,
    "#344e37",
    "#e2c58b",1
  );

  /*
   * ==============================
   * 08. 热端与冷端管路
   * ==============================
   */

  const pipes = group(model,{
    id:"hero-pipes"
  });

  function pipe(
    parent,d,
    outer,body,shine,
    diameter
  ) {
    path(
      parent,d,"none",
      outer,diameter+2
    );

    path(
      parent,d,"none",
      body,diameter
    );

    path(
      parent,d,"none",
      shine,diameter*.23,
      {
        transform:"translate(-1.5 -1.7)",
        opacity:.9
      }
    );
  }

  /*
   * 热端铜管
   */

  pipe(
    pipes,
    `M348 -101
     V-85
     Q348 -78 355 -78
     H369
     Q376 -78 376 -71
     V-46`,
    "#805032",
    "#bb784c",
    "#f0c496",
    10
  );

  box(
    pipes,
    367,383,
    -56,-47,
    -8,8,
    "#e4bd86",
    "#a5653f",
    "#ca9260",
    "#885a39"
  );

  /*
   * 热端容器
   */

  const hot = group(model,{
    id:"hero-hot-reservoir"
  });

  box(
    hot,
    327,384,
    -135,-100,
    -25,25,
    "#ecd4a6",
    "url(#copper)",
    "#b87f51",
    "#96673d"
  );

  box(
    hot,
    324,387,
    -140,-134,
    -28,28,
    "#eddbb6",
    "#c3915e",
    "#d2aa76",
    "#a47d4c"
  );

  const hotFront = atDepth(hot,25.1);

  rect(
    hotFront,
    334,-129,
    43,22,
    "#b97649",
    "#e6c38e",1.2,2
  );

  for(let i=0;i<5;i++) {
    path(
      hotFront,
      `M${339+i*8} -125V-111`,
      "none",
      "#e0ad79",1.5
    );
  }

  /*
   * 冷端管路
   */

  const cold = group(model,{
    id:"hero-cold-pipe"
  });

  function p(x,y,z) {
    return point(x,y,z).join(" ");
  }

  const coldLine = [
    `M${p(386,0,48)}`,
    `L${p(386,0,59)}`,
    `Q${p(386,0,67)} ${p(386,9,67)}`,
    `L${p(386,147,67)}`
  ].join(" ");

  pipe(
    cold,
    coldLine,
    "#3c6150",
    "#6d947d",
    "#b6d0ae",
    8
  );

  box(
    cold,
    376,396,
    143,152,
    57,77,
    "#b9c9a8",
    "#4b7157",
    "#7d9978",
    "#4a6c50"
  );

  /*
   * ==============================
   * 09. 严格曲柄滑块运动
   * ==============================
   */

  const crankIds = [
    "hero-crank-arm",
    "hero-crank-arm-highlight",
    "hero-crank-edge"
  ];

  const connectingIds = [
    "hero-connecting-rod",
    "hero-connecting-metal",
    "hero-connecting-highlight",
    "hero-connecting-edge"
  ];

  const pistonRodIds = [
    "hero-piston-rod",
    "hero-piston-metal",
    "hero-piston-shine"
  ];

  function setPath(ids,d) {
    ids.forEach(id => {
      $(id).setAttribute("d",d);
    });
  }

  function translate(node,x,y=0) {
    node.setAttribute(
      "transform",
      `translate(${x} ${y})`
    );
  }


  let angle = 0;
  let inView = false;
  let frame = 0;
  let previousTime = null;

  function drawHero() {
    const r = config.crankRadius;
    const L = config.rodLength;

    /*
     * A：曲柄销
     */

    const ax = r*Math.cos(angle);
    const ay = r*Math.sin(angle);

    /*
     * B：十字头中心
     *
     * |AB| = L
     * B.y = 0
     */

    const bx = ax +
      Math.sqrt(L*L-ay*ay);

    /*
     * C：活塞中心
     *
     * B 与 C 保持固定间距。
     */

    const cx = bx + config.pistonOffset;

    const degrees = angle/RAD;

    /*
     * 飞轮与曲柄始终使用同一个角度。
     */

    rotatingParts.forEach(node => {
      node.setAttribute(
        "transform",
        `rotate(${degrees})`
      );
    });

    /*
     * 主轴 O → 曲柄销 A
     */

    setPath(
      crankIds,
      `M0 0L${ax} ${ay}`
    );

    /*
     * 曲柄销 A → 十字头 B
     */

    setPath(
      connectingIds,
      `M${ax} ${ay}L${bx} 0`
    );

    /*
     * 十字头 B → 活塞左端面中心。
     * 活塞厚度为10，因此左端面为cx-5。
     */

    setPath(
      pistonRodIds,
      `M${bx} 0L${cx-5} 0`
    );

    translate(crankPin,ax,ay);

    translate(crosshead,bx);
    translate(sliderPin,bx);

    translate(piston,cx);
    translate(pistonNut,cx-5);

    gas.setAttribute("x",cx);

    gas.setAttribute(
      "width",
      Math.max(0,383-cx)
    );

    linkage.setAttribute(
      "data-angle",
      angle
    );

    linkage.setAttribute(
      "data-slider-x",
      bx
    );

    linkage.setAttribute(
      "data-piston-x",
      cx
    );
  }

  function tick(now) {
    if (previousTime !== null) {
      const elapsed = Math.min(60, Math.max(0, now - previousTime));
      angle = (angle + elapsed * 2 * PI / config.period) % (2 * PI);
    }
    previousTime = now;
    drawHero();
    frame = requestAnimationFrame(tick);
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    previousTime = null;
    if (inView && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  drawHero();
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncAnimation();
  }).observe($("engine-svg"));
  document.addEventListener("visibilitychange", syncAnimation);
})();
