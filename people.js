'use strict';
window.atlasPeople={
  "carnot": {
    "name": "萨迪·卡诺",
    "english": "SADI CARNOT · 1796—1832",
    "role": "为热机寻找不可突破的极限",
    "image": "carnot",
    "symbol": "η",
    "year": "1824",
    "lead": "从改进一台机器，到追问所有机器的边界。",
    "sections": [
      {
        "title": "01 / 问题从机器中来",
        "paragraphs": [
          "蒸汽机已经能够驱动工厂，怎样让它少烧一些燃料，却仍然是工程师反复面对的难题。卡诺把问题向前推了一步：一台热机究竟能做到多好，这个极限由什么决定？",
          "1824 年，他出版《关于火的动力的思考》。他没有把某台蒸汽机的尺寸、材料或传动机构当作理论中心，而是比较热从高温处传向低温处时，能够产生多少动力。把工程细节暂时抽开，才有可能讨论共同的边界。"
        ]
      },
      {
        "title": "02 / 正确洞见与旧的解释",
        "paragraphs": [
          "卡诺用能够反向运行的理想过程建立比较基准。如果存在更好的机器，就能把它与反向运行的理想机器组合，产生与理论前提相矛盾的结果。可逆性因此成为寻找极限的关键。",
          "他的解释仍处于热质说的背景中，把热的传递类比为水从高处落向低处。后来热功相当的实验动摇了热质守恒，却没有使效率极限这个洞见失去价值。需要重建的是解释它的根基。"
        ]
      },
      {
        "title": "03 / 一部著作的后续旅程",
        "paragraphs": [
          "卡诺的著作起初传播有限。1834 年克拉珀龙以图形和数学重述，后来开尔文与克劳修斯在新的热理论中继续推进。我们今天使用的卡诺循环，是在能量守恒与第二定律基础上的现代重述。",
          "现代效率公式 η = 1 − Tc/Th 使用绝对温度，表达两个温度的比值。它既是理想热机的上限，也使人看清实际损失：具体装置可以不断改善，却必须接受同一组热力学约束。"
        ]
      }
    ],
    "question": "如果两台机器面对相同的温差，但热源的绝对温度不同，它们的理论效率会一样吗？",
    "category": "classical",
    "formula": "η = 1 − Tc/Th",
    "credit": {
      "label": "历史肖像 · 公共领域",
      "url": "https://commons.wikimedia.org/wiki/File:Sadi_Carnot.jpeg"
    },
    "sources": [
      [
        "人物与理论背景 · MacTutor",
        "https://mathshistory.st-andrews.ac.uk/Biographies/Carnot_Sadi/"
      ]
    ]
  },
  "joule": {
    "name": "詹姆斯·焦耳",
    "english": "JAMES PRESCOTT JOULE · 1818—1889",
    "role": "把机械功与热放进同一把尺子",
    "image": "joule",
    "symbol": "W",
    "year": "1843",
    "lead": "让一个微小的温升，回答能量去了哪里。",
    "sections": [
      {
        "title": "01 / 不止一种测量路径",
        "paragraphs": [
          "焦耳研究电流生热，也研究机械过程与温升之间的联系。他关注的并非“运动能够让东西变热”这一日常经验本身，而是更严格的问题：付出确定数量的机械功，会出现多少可测量的热效应？",
          "1843 年，他报告了关于热功当量的研究，随后继续改进实验。不同过程得到相互支持的定量关系，使热与功的联系逐渐具有超越某一种装置的意义。"
        ]
      },
      {
        "title": "02 / 桨轮中的能量账本",
        "paragraphs": [
          "在重物驱动的搅水装置中，重物下降带动卷筒，竖轴把运动传给水中的桨轮。桨轮受到水的阻力，机械功输入水中；充分混合后，温度计可以显示微小的温升。",
          "难点在于，重物减少的势能并不会自动全部出现在水的温升上。容器也会吸收能量，装置会与环境交换热量，轴承和传动也带来损失。只有认真估计这些因素，实验才不只是一个漂亮的演示。"
        ]
      },
      {
        "title": "03 / 同一种单位，不同的过程",
        "paragraphs": [
          "本页把这些因素简化为绝热近似，采用 Mgh = mcΔT。它帮助你把下降高度、输入功与水温连在同一次计算中。这里的参数属于教学模型，并非焦耳原始实验数据的复原。",
          "现代能量单位“焦耳”纪念了他的工作。热与功都用这一单位计量，但它们仍描述不同的能量传递方式。水在实验后具有更多内能，而不是在内部储存了一份叫作“功”的物质。"
        ]
      }
    ],
    "question": "若把水的质量加倍，同一个重物从同一高度落下，温升会怎样变化？",
    "category": "classical",
    "formula": "W ↔ Q",
    "credit": {
      "label": "历史肖像 · 公共领域",
      "url": "https://commons.wikimedia.org/wiki/File:Joule_James_sitting.jpg"
    },
    "sources": [
      [
        "热功当量装置 · Science Museum Group",
        "https://collection.sciencemuseumgroup.org.uk/objects/co2526/mechanical-equivalent-of-heat-apparatus"
      ]
    ]
  },
  "clausius": {
    "name": "鲁道夫·克劳修斯",
    "english": "RUDOLF CLAUSIUS · 1822—1888",
    "role": "把守恒与方向分别说清楚",
    "image": "clausius",
    "symbol": "S",
    "year": "1865",
    "lead": "能量的账本平衡了，过程就一定能发生吗？",
    "sections": [
      {
        "title": "01 / 两条证据如何共存",
        "paragraphs": [
          "焦耳的实验把热与功连接起来，卡诺的研究又指出热机的转换能力受到限制。若仍坚持热质守恒，两者难以协调；若只保留能量守恒，热机为什么有上限又成了悬而未决的问题。",
          "1850 年，克劳修斯在重建热理论时区分了这两个层次。能量数量的守恒，与热过程能否发生，是需要同时满足的不同条件。它们共同构成后来热力学的基础。"
        ]
      },
      {
        "title": "02 / 冰箱并不违背方向性",
        "paragraphs": [
          "热不能在不引起其他变化的条件下，由低温物体传向高温物体。这句话的限制条件同结论一样关键。冰箱可以向室温较高的环境排热，是因为它还需要外界输入功。",
          "同样，循环热机必须比较完整一轮。膨胀输出的功，不能直接等同于循环净功；工质回到初态以后，还要把压缩所需的功和排向冷源的热量一并计入。"
        ]
      },
      {
        "title": "03 / 为方向找到状态量",
        "paragraphs": [
          "1865 年，克劳修斯为“熵”命名。可逆过程的热量与绝对温度之比，为计算这一状态量的变化提供了途径；不可逆性则通过整体熵的增加体现出来。",
          "本页的两物体传热模型给出一个直观例子：高温侧减少的能量等于低温侧增加的能量，总能量不变，总熵却增加。“总熵不减”需要考察孤立整体，不能误读为任何局部系统的熵都只能增加。"
        ]
      }
    ],
    "question": "把一个物体冷却后，它的熵可以减少。需要把哪些环境变化一起算入，才能判断第二定律？",
    "category": "classical",
    "formula": "dS = δQrev/T",
    "credit": {
      "label": "历史肖像 · 公共领域",
      "url": "https://commons.wikimedia.org/wiki/File:Rudolf_Clausius_01.jpg"
    },
    "sources": [
      [
        "人物与理论背景 · MacTutor",
        "https://mathshistory.st-andrews.ac.uk/Biographies/Clausius/"
      ]
    ]
  },
  "rumford": {
    "name": "本杰明·汤普森（伦福德）",
    "english": "BENJAMIN THOMPSON · COUNT RUMFORD · 1753—1814",
    "role": "让持续摩擦成为旧理论的难题",
    "image": "rumford",
    "symbol": "Q",
    "year": "1798",
    "lead": "若热是一种存量，为什么摩擦还能不断生热？",
    "sections": [
      {
        "title": "01 / 从炮管镗孔提出问题",
        "paragraphs": [
          "金属加工中的发热并不罕见。伦福德在研究炮管镗孔时，把这种现象变成了可以专门考察的问题：摩擦过程持续进行，热是否也能够持续产生？这与当时常见的热质解释有什么关系？",
          "1798 年发表的论文记录了他的研究。实验中的钝镗头压向金属筒底，金属筒受到外部驱动而旋转。重要的是接触面之间的相对运动，而不是让整套装置一起空转。"
        ]
      },
      {
        "title": "02 / 持续输入，持续生热",
        "paragraphs": [
          "如果把热设想成物体里有限储存的一种物质，持续生热便要求解释这份物质来自何处。伦福德用摩擦实验使这个困难变得突出，将机械运动与生热的联系置于讨论中心。",
          "本页用温度条表达定性的累积变化。停机以后，外部机械功停止输入，但金属筒不会瞬间恢复初温。图示省略了原装置完整传动，也没有把不同实验条件拼接成一组虚构读数。"
        ]
      },
      {
        "title": "03 / 一次挑战与漫长转变",
        "paragraphs": [
          "这项实验并未立即结束热质说。后来卡诺仍在热质理论的语言中提出热机效率的问题。新证据出现、解释发生动摇、替代理论成熟，往往分属不同阶段。",
          "伦福德的意义在于提出了一个难以绕开的实验问题。焦耳等人的定量测量，以及后来对能量与方向的理论区分，才让这些线索逐渐汇合为更完整的热力学。"
        ]
      }
    ],
    "question": "接触面压紧但尚未转动时，能否把它与持续摩擦时的机械功输入视为同一种状态？",
    "category": "classical",
    "formula": "摩擦 → 温升",
    "credit": {
      "label": "历史肖像 · 公共领域",
      "url": "https://commons.wikimedia.org/wiki/File:Rumford.jpg"
    },
    "sources": [
      [
        "伦福德 1798 年原始论文",
        "https://academicweb.nd.edu/~powers/ame.20231/thompson1798.pdf"
      ]
    ]
  },
  "clapeyron": {
    "name": "埃米尔·克拉珀龙",
    "english": "ÉMILE CLAPEYRON · 1799—1864",
    "role": "让一个循环成为可追踪的图",
    "symbol": "pV",
    "year": "1834",
    "lead": "思想要继续前进，有时先需要换一种表达。",
    "sections": [
      {
        "title": "01 / 为未被广泛理解的工作搭桥",
        "paragraphs": [
          "卡诺的著作提出了重要问题，但一本书的出版并不意味着思想已经进入共同讨论。读者需要理解它的论证，也需要把抽象过程与熟悉的工程计算联系起来。",
          "1834 年，克拉珀龙用数学和压强—体积图重述卡诺的研究。图形使循环不再只是文字中的一组步骤，而成为能够在同一张坐标图上逐段追踪的闭合路径。"
        ]
      },
      {
        "title": "02 / 面积成为做功的语言",
        "paragraphs": [
          "对准静态边界功，微小体积变化对应 p dV。把这些变化沿着路径累积，曲线下的有向面积便与做功相联系；对闭合循环，围成的有向面积表示净功。",
          "同一张图还能比较膨胀与压缩。仅观察向右的一段会高估机器输出，必须把返回路径也计入。图像因此不仅帮助观看，还能帮助检查一个论证是否比较了完整过程。"
        ]
      },
      {
        "title": "03 / 传播本身也是贡献",
        "paragraphs": [
          "克拉珀龙的重述成为后来研究者理解卡诺的重要途径。开尔文与克劳修斯继续面对的问题已经发生变化，但他们能够沿着这一表达回到效率、循环和可逆性的核心。",
          "本页的 p–V 图采用现代理想气体模型。粗线代表循环，细线延伸等温关系，移动圆点与温度、体积读数共享同一状态。它延续的是用图形组织推理的方法，而非声称复刻某张历史原图。"
        ]
      }
    ],
    "question": "若循环沿相反方向运行，图形围成的区域不变，净功的符号会怎样改变？",
    "image": "clapeyron",
    "category": "classical",
    "formula": "W = ∮p dV",
    "credit": {
      "label": "作者未详 · Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Benoit_Clapeyron.png"
    },
    "sources": [
      [
        "人物与理论背景 · MacTutor",
        "https://mathshistory.st-andrews.ac.uk/Biographies/Clapeyron/"
      ]
    ]
  },
  "kelvin": {
    "name": "威廉·汤姆逊（开尔文）",
    "english": "WILLIAM THOMSON · LORD KELVIN · 1824—1907",
    "role": "用绝对温度连接热源与效率",
    "symbol": "K",
    "year": "1848",
    "lead": "怎样建立一把不依赖某一种物质的温度尺？",
    "sections": [
      {
        "title": "01 / 从温度计走向普遍温标",
        "paragraphs": [
          "温度计利用物质的性质测温，但物质的膨胀或其他响应各不相同。汤姆逊关心能否借助热机的普遍规律，建立一种不依赖特定测温物质的尺度。",
          "1848 年，他提出绝对温标的思路。早期方案与后来成熟的热力学温标应当加以区分；这不是一次命名便完成的工作，而是随着热理论改变而不断修正的研究。"
        ]
      },
      {
        "title": "02 / 在卡诺与焦耳之间重建",
        "paragraphs": [
          "他通过克拉珀龙的重述接触卡诺理论，而焦耳的热功当量研究又使热质守恒的前提受到挑战。保留卡诺的效率洞见，意味着必须重新说明热与功的关系。",
          "1851 年关于热的动力理论的工作推动了这种重建。循环装置不能只从单一热源吸热，把它全部转化为功而不产生其他影响；这一限制后来以开尔文—普朗克表述为人熟知。"
        ]
      },
      {
        "title": "03 / 比值为何必须用 K",
        "paragraphs": [
          "在现代热力学温标中，可逆热机的热量比与两个热源的绝对温度比相联系。因此 η = 1 − Tc/Th 必须使用开尔文温度，不能直接把摄氏温度代入比值。",
          "这把温度尺把测温与效率联系在一起，也提醒我们：同样增加一段温差，未必带来同样的效率变化。热源与冷源各自处于什么绝对温度，是不能省略的条件。"
        ]
      }
    ],
    "question": "600 K 与 400 K、800 K 与 600 K 有相同温差，为什么卡诺效率不同？",
    "image": "kelvin",
    "category": "classical",
    "formula": "T / K",
    "credit": {
      "label": "Smithsonian Institution · No known restrictions",
      "url": "https://commons.wikimedia.org/wiki/File:Portrait_of_William_Thomson,_Baron_Kelvin.jpg"
    },
    "sources": [
      [
        "人物与理论背景 · MacTutor",
        "https://mathshistory.st-andrews.ac.uk/Biographies/Thomson/"
      ]
    ]
  },
  "boltzmann": {
    "name": "路德维希·玻尔兹曼",
    "english": "LUDWIG BOLTZMANN · 1844—1906",
    "role": "用微观可能性解释宏观的熵",
    "year": "1877",
    "lead": "看不见的分子，怎样解释看得见的方向？",
    "formula": "S = kB ln Ω",
    "category": "statistical",
    "sections": [
      {
        "title": "01 / 从气体走进分子的世界",
        "paragraphs": [
          "温度、压强和熵可以用宏观实验测量，但气体内部的大量分子各自怎样运动？玻尔兹曼沿着气体动理论，把问题转向分子速度和状态的统计分布。一次测量不必追踪每个分子，却仍有可能得到稳定的规律。",
          "1877 年，他把熵与微观状态的计数联系起来。相同的宏观条件可以对应许多微观安排，而不同宏观状态所容纳的安排数，往往相差极其悬殊。这个视角给熵增加提供了新的解释。"
        ]
      },
      {
        "title": "02 / 为什么均匀分布更常见",
        "paragraphs": [
          "设想把一盒气体分成左右两半。“所有分子都在左边”与“左右大致各占一半”，都能与微观运动相容，但后者拥有远多得多的排列方式。分子很多时，这种数量差距足以支配我们看到的宏观行为。",
          "今天常见的 S = kB ln Ω 是这一思想的现代写法，后来由普朗克明确使用这一形式；不能把现代符号原封不动当成玻尔兹曼 1877 年的原文。Ω 表示与给定宏观条件相容的微观状态数，计数还需要说明模型和约束。"
        ]
      },
      {
        "title": "03 / 方向性有了统计解释",
        "paragraphs": [
          "从微观规律的可逆性走向宏观过程的不可逆性，并不是一句“分子会变乱”就能完成的推导。初始条件、粗粒化描述以及动理论中的统计假设，都参与了这个联系。",
          "这一工作使热力学与统计物理紧密相连。宏观第二定律在适用尺度上非常可靠，而对于很小的系统，涨落也能成为可测量的现象。理解熵，需要区分单个微观轨迹与宏观状态的统计描述。"
        ]
      }
    ],
    "question": "同样是十个分子，全部在左半边与左右各五个，哪种宏观状态对应的微观安排更多？",
    "sources": [
      [
        "MacTutor · 玻尔兹曼传记",
        "https://mathshistory.st-andrews.ac.uk/Biographies/Boltzmann/"
      ]
    ],
    "image": "boltzmann",
    "credit": {
      "label": "Nikolaus Stockmann · Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Ludwig_Boltzmann,_da_1855_a_1900_-_Accademia_delle_Scienze_di_Torino_0137.jpg"
    }
  },
  "gibbs": {
    "name": "约西亚·威拉德·吉布斯",
    "english": "JOSIAH WILLARD GIBBS · 1839—1903",
    "role": "为相变和化学平衡建立共同语言",
    "year": "1876—1878",
    "lead": "蒸汽、水与化学反应，能否放进同一套理论？",
    "formula": "G = U + pV − TS",
    "category": "statistical",
    "sections": [
      {
        "title": "01 / 从热机走向多种物质",
        "paragraphs": [
          "热力学不只研究活塞里的气体。液体蒸发、不同物质混合、化学反应以及多相共存，都需要说明系统在给定条件下会朝哪里变化，何时停止。吉布斯把这些问题纳入了一套严密的平衡理论。",
          "1876—1878 年发表的《论非均相物质的平衡》，将热力学势、化学势与多相系统联系起来。他的工作起初阅读门槛很高，后来成为物理化学和材料科学的重要基础。"
        ]
      },
      {
        "title": "02 / 换一个势，适应不同约束",
        "paragraphs": [
          "孤立系统的平衡可以从熵的角度讨论；实验中若保持温度与压强不变，就需要另一种适合这些外界条件的表达。吉布斯自由能 G = U + pV − TS，把这些约束放进了同一个状态函数。",
          "对于恒温恒压、封闭且只做体积功的系统，自发变化使 G 减小，稳定平衡对应允许变化中的最小值。这里的条件不能删掉：换了控制条件或做功方式，就不能机械套用同一条判据。"
        ]
      },
      {
        "title": "03 / 让不同相态彼此对话",
        "paragraphs": [
          "水和水蒸气共存时，不是简单比较“哪一相能量更低”，还要考虑温度、压强和物质交换。化学势为组分在不同相之间的平衡提供了判断语言；相律则组织了组分数、相数与自由度的关系。",
          "1902 年出版的《统计力学基本原理》进一步系统化了系综方法。吉布斯连接了宏观平衡、化学变化与微观统计，使热力学成为研究复杂物质的通用工具。"
        ]
      }
    ],
    "question": "为什么在恒温恒压实验中，不能只比较系统的内能 U 来判断反应方向？",
    "sources": [
      [
        "MacTutor · 吉布斯传记",
        "https://mathshistory.st-andrews.ac.uk/Biographies/Gibbs/"
      ]
    ],
    "image": "gibbs",
    "credit": {
      "label": "作者未详 / Serge Lachinov 上传 · Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Josiah_Willard_Gibbs_-from_MMS-.jpg"
    }
  },
  "planck": {
    "name": "马克斯·普朗克",
    "english": "MAX PLANCK · 1858—1947",
    "role": "从热辐射问题打开量子理论之门",
    "year": "1900",
    "lead": "一束热辐射，为什么需要一种新的能量尺度？",
    "formula": "ε = hν",
    "category": "quantum",
    "sections": [
      {
        "title": "01 / 热物体的颜色里藏着规律",
        "paragraphs": [
          "铁块加热后会发红，更高温时颜色又会变化。黑体辐射问题关心的，是理想吸收体在不同温度下向各个频率发出多少辐射。实验得到一条条谱线，理论必须解释整条曲线。",
          "普朗克从热力学和熵的研究出发，寻找能够符合测量的辐射规律。1900 年，他提出黑体辐射公式，并在统计推导中引入与振动频率成正比的能量单元。"
        ]
      },
      {
        "title": "02 / 能量单元与新的常数",
        "paragraphs": [
          "能量单元写作 ε = hν，其中 ν 是频率，h 是后来称作普朗克常数的量。这种处理改变了振子的能量计数方式，为解释辐射谱提供了关键一步。",
          "这不是说普朗克在一天之内完成了现代量子理论，也不能把他当时的全部解释直接等同于后来成熟的光子概念。爱因斯坦等人继续推进，量子思想才逐渐形成更完整的理论。"
        ]
      },
      {
        "title": "03 / 热力学成为新物理的入口",
        "paragraphs": [
          "黑体辐射把温度、熵、统计和电磁辐射连在一起。经典理论面对实验曲线遇到的困难，最终牵动了人们对能量交换方式的理解。热力学的问题由此越过了蒸汽机，进入微观世界。",
          "普朗克获得 1918 年诺贝尔物理学奖，以表彰他发现能量量子所作的贡献。本页的公式用于标记历史转折，理解具体辐射谱还需要完整的普朗克分布，而不仅是这一行能量关系。"
        ]
      }
    ],
    "question": "若频率提高一倍，能量单元 hν 怎样变化？这是否等于说整个物体的总能量只能取两个值？",
    "sources": [
      [
        "诺贝尔奖官网 · 普朗克",
        "https://www.nobelprize.org/prizes/physics/1918/planck/facts/"
      ]
    ],
    "image": "planck",
    "credit": {
      "label": "AB Lagrelius & Westphal · Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Max_Planck_(Nobel_1918).jpg"
    }
  },
  "nernst": {
    "name": "瓦尔特·能斯特",
    "english": "WALTHER NERNST · 1864—1941",
    "role": "把化学平衡的问题推向绝对零度",
    "year": "低温极限",
    "lead": "温度不断降低时，熵的标尺会走向哪里？",
    "formula": "T → 0 K",
    "category": "quantum",
    "sections": [
      {
        "title": "01 / 从化学反应追问低温",
        "paragraphs": [
          "研究化学平衡，不能只知道反应释放或吸收了多少热，还需要自由能与熵的信息。能斯特把热化学与低温行为联系起来，希望更完整地预测物质在不同条件下的平衡。",
          "他在 20 世纪初提出的热定理，推动了第三定律的发展。热定理、后来的零熵表述与绝对零度不可达表述彼此相关，但各自有条件，不能把它们压成一句没有前提的口号。"
        ]
      },
      {
        "title": "02 / 接近零，不等于随意设零",
        "paragraphs": [
          "现代常见的第三定律表述是：具有唯一基态的理想完整晶体，其熵在温度趋于绝对零度时趋于零。晶体是否完美、基态是否唯一，都是有物理意义的限制。",
          "实际材料可能存在结构无序、简并或冻结的非平衡状态，因此会涉及残余熵等问题。“所有物质在 0 K 时熵都为零”会把这些重要差别抹去。"
        ]
      },
      {
        "title": "03 / 为热力学补上低温边界",
        "paragraphs": [
          "第三定律为熵的基准与低温性质提供约束，也使热容量、相变和化学平衡之间的联系更清楚。低温研究后来与量子理论相遇，揭示了经典模型无法充分说明的物质行为。",
          "能斯特获得 1920 年诺贝尔化学奖，表彰其热化学研究。沿着他的工作，热力学的问题从“怎样提高效率”，继续延伸到“物质在极低温下允许怎样的状态”。"
        ]
      }
    ],
    "question": "玻璃中的冻结无序，与“唯一基态的理想完整晶体”有什么差别？这为什么会影响熵的讨论？",
    "sources": [
      [
        "诺贝尔奖官网 · 能斯特",
        "https://www.nobelprize.org/prizes/chemistry/1920/nernst/facts/"
      ]
    ],
    "image": "nernst",
    "credit": {
      "label": "Rudolf Dührkoop · Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Walther_Nernst_1914.jpg"
    }
  },
  "onsager": {
    "name": "拉尔斯·昂萨格",
    "english": "LARS ONSAGER · 1903—1976",
    "role": "找出不可逆输运之间的相互联系",
    "year": "1931",
    "lead": "热流和物质流，为什么可能互相牵动？",
    "formula": "Lij = Lji",
    "category": "nonequilibrium",
    "sections": [
      {
        "title": "01 / 平衡之外，过程仍在发生",
        "paragraphs": [
          "传统平衡热力学擅长说明终态和允许的方向，却不直接给出热怎样流、物质怎样扩散。在真实材料中，温差可以影响组分迁移，浓度或电势差也可能与热流耦合。",
          "1931 年，昂萨格提出不可逆过程中的倒易关系。不同输运现象不必各自成为互不相干的经验公式，它们之间可以存在由微观规律支撑的联系。"
        ]
      },
      {
        "title": "02 / 在线性响应中寻找对称",
        "paragraphs": [
          "在足够接近平衡时，通量可以近似写成一组热力学力的线性组合。系数 Lij 描述第 j 种力对第 i 种流的影响；选择与熵产生相匹配的变量，是使用这套关系的前提。",
          "对于满足微观可逆性、没有需额外处理的时间反演破缺场等适用情形，交叉系数满足 Lij = Lji。存在磁场等因素时需要更一般的昂萨格—卡西米尔关系；远离平衡时也不能直接套用简单的线性形式。"
        ]
      },
      {
        "title": "03 / 给不可逆过程建立秩序",
        "paragraphs": [
          "这套理论没有让不可逆过程变成可逆过程，而是说明耗散与输运依然受到结构性的约束。热电现象、扩散以及其他耦合过程因此可以放进共同框架中比较。",
          "昂萨格获得 1968 年诺贝尔化学奖，获奖理由正是对不可逆过程热力学基础性的倒易关系研究。他把“过程有方向”继续推进成“不同方向的过程怎样关联”。"
        ]
      }
    ],
    "question": "两种输运之间存在倒易关系，是否意味着可以把耗散损失完全消除？为什么？",
    "sources": [
      [
        "诺贝尔奖官网 · 昂萨格",
        "https://www.nobelprize.org/prizes/chemistry/1968/onsager/facts/"
      ],
      [
        "1931 年原始论文 · Reciprocal Relations I",
        "https://doi.org/10.1103/PhysRev.37.405"
      ]
    ],
    "image": "onsager",
    "credit": {
      "label": "作者未详，1968 · Public domain",
      "url": "https://commons.wikimedia.org/wiki/File:Onsager_1968.jpg"
    }
  },
  "prigogine": {
    "name": "伊利亚·普里高津",
    "english": "ILYA PRIGOGINE · 1917—2003",
    "role": "研究远离平衡时如何出现有序结构",
    "year": "1960s—1977",
    "lead": "持续耗散能量的系统，为什么也可能形成秩序？",
    "formula": "dS = deS + diS",
    "category": "nonequilibrium",
    "sections": [
      {
        "title": "01 / 把开放系统放到中心",
        "paragraphs": [
          "一杯水最终冷却到室温，是熟悉的趋近平衡过程。但大气、反应体系和生命相关过程常常持续交换物质与能量，不能仅用一个封闭系统的终态描述。",
          "普里高津研究非平衡热力学，特别关注远离平衡时的稳定性、涨落与耗散结构。1960 年代逐步形成的相关理论，把持续驱动下的组织方式带入了热力学讨论。"
        ]
      },
      {
        "title": "02 / 局部有序与整体熵增加",
        "paragraphs": [
          "对开放系统，熵变可以分成与环境交换的部分 deS，以及内部不可逆过程产生的部分 diS。内部熵产生非负，但系统也可以向环境输出熵，因此局部熵的变化并不一定为正。",
          "在合适的驱动和条件下，系统可能形成对流胞、化学振荡等有组织的行为。这类结构需要持续交换与耗散来维持；并非任何远离平衡的系统都会自动形成有序结构。"
        ]
      },
      {
        "title": "03 / 秩序仍然服从第二定律",
        "paragraphs": [
          "局部结构出现，不代表第二定律失效。把系统与环境合在一起考察，仍须计入维持驱动的代价和全部熵产生。停止外部供给，原来的结构也可能消失。",
          "普里高津获得 1977 年诺贝尔化学奖，表彰其非平衡热力学、特别是耗散结构理论的贡献。这条研究路线使热力学既能讨论最终的平衡，也能研究变化过程中怎样出现稳定的形态。"
        ]
      }
    ],
    "question": "如果一个区域变得更有序，应当同时观察哪些能量与熵的交换，才能判断它是否符合第二定律？",
    "sources": [
      [
        "诺贝尔奖官网 · 普里高津",
        "https://www.nobelprize.org/prizes/chemistry/1977/prigogine/facts/"
      ]
    ],
    "image": "prigogine",
    "credit": {
      "label": "Keystone (US)，1977 · Public domain (US)",
      "url": "https://commons.wikimedia.org/wiki/File:Ilya_Prigogine_1977c.jpg"
    }
  }
};
const peopleCategories={all:'全部人物',classical:'经典热力学',statistical:'统计与平衡',quantum:'量子与低温',nonequilibrium:'非平衡'};
const shortName=p=>p.name.replace('本杰明·汤普森（伦福德）','伦福德').replace('威廉·汤姆逊（开尔文）','开尔文').replace('约西亚·威拉德·吉布斯','威拉德·吉布斯');
document.querySelector('#people-filters').innerHTML=Object.entries(peopleCategories).map(([id,label])=>`<button type="button" data-people-filter="${id}" aria-pressed="${id==='all'}" aria-controls="people-grid">${label}</button>`).join('');
document.querySelector('#people-grid').innerHTML=Object.entries(window.atlasPeople).map(([id,p],index)=>`<button type="button" class="person-card" data-person="${id}" data-category="${p.category}"><div class="person-image"><img src="assets/${p.image}.webp" alt="${p.name}的历史肖像" width="480" height="600" loading="lazy"><span>${p.english.split(' · ').at(-1)}</span><span class="portrait-arrow" aria-hidden="true">↗</span><small class="portrait-index" aria-hidden="true">${String(index+1).padStart(2,'0')} / ARCHIVE</small></div><div class="person-info"><span class="person-category">${peopleCategories[p.category]}</span><h3>${shortName(p)}</h3><p>${p.english.split(' · ')[0]}</p><span class="person-role">${p.role}</span><div class="person-card-foot"><span class="person-equation">${p.formula}</span><span class="person-read">阅读故事 ↗</span></div></div></button>`).join('');
document.querySelectorAll('[data-people-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.peopleFilter;document.querySelectorAll('[data-people-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;document.querySelectorAll('.person-card').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter;if(!card.hidden)count++;});document.querySelector('#people-count').textContent=peopleCategories[filter]+' · '+count+' 位人物';}));
