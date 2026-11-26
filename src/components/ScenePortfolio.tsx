import React, { useState, useRef, useEffect } from 'react';
import { AppLanguage, Project } from '../types';
import { PROJECTS } from '../data/projects';
import { 
  Bookmark, 
  Cpu, 
  Award, 
  Volume2, 
  Calendar, 
  ShieldCheck, 
  Sparkles, 
  Compass, 
  Activity, 
  Database,
  ArrowLeft,
  Layers,
  User
} from 'lucide-react';
import { audioManager } from '../utils/audio';
import { motion, AnimatePresence } from 'motion/react';
import { assets } from '../utils/assets';
import { selectList, selectText } from '../utils/i18n';

interface ScenePortfolioProps {
  language: AppLanguage;
  onEnterWorld?: () => void;
  onEnterAuthor?: () => void;
  isDialogueCompleted?: boolean;
  visitedProjectIds?: string[];
  onMarkProjectVisited?: (projectId: string) => void;
  visitedSlideshowIds?: string[];
  onMarkSlideshowVisited?: (projectId: string) => void;
}

const ANIMISM_SECTIONS = [
  {
    title: '项目简介',
    enTitle: 'Project Introduction',
    summary: '《泛灵》是一件结合3D Mapping、空间感知与实体交互的沉浸式装置作品。',
    enSummary: 'An immersive 3D Mapping spatial installation exploring existential wandering, utilizing flashlight interaction to trace nomadic targets.',
    details: [
      '项目以奥德赛神话中的漫长归途与“万物有灵论”的世界观为灵感，将人生中不断追逐、失去、回归的状态转化为一段可被感知的空间旅程。',
      '观众通过手电筒与光影进行互动，在追逐某个目标的过程中不断遭遇偏离、转移与消失，最终回到最初的位置。',
      '作品试图讨论当代青年在二十至三十岁阶段普遍存在的漂浮感与不确定性。当社会不断鼓励人们追逐更远的目标时，我们是否仍然能够停下来思考，自己真正想要抵达的地方是什么？'
    ],
    enDetails: [
      'Inspired by Odyssey\'s homecoming journey and animism, translating chase, loss, and return into a tangible journey.',
      'Audience uses flashlights to interact with light and shadow, encountering deviations and disappearance of targets.',
      'Discusses the wandering and uncertainty felt by contemporary youth aged 20-30. When society encourages chasing endless goals, can we pause and reflect on what we truly desire?'
    ]
  },
  {
    title: '创作背景',
    enTitle: 'Creative Background',
    summary: '过去几年里，我和身边许多朋友都因升学、求职、搬迁而体验着深刻的漂浮感。',
    enSummary: 'Reflecting the nomadic shifting of modern generation going through graduation, recruitment, and constant relocations.',
    details: [
      '毕业、升学、求职、迁居、进入新的城市。新的机会不断出现，新的目标也不断被提出。',
      '我们似乎始终在前往某个更好的地方，却很难明确回答自己究竟在追逐什么。这种感受让我联想到《奥德赛》中漫长的归乡旅程。主人公不断前进，却不断被新的事件带离原本的航线。',
      '而在许多古老的万物有灵观念中，人并不是世界的中心，而只是庞大循环中的一部分。如果是这样，在循环中追逐是否仍然具有意义？'
    ],
    enDetails: [
      'In the past years, my friends and I migrated frequently across cities, with new targets and options constantly emerging.',
      'We always seem to head toward a better place but can\'t answer what we are chasing. This resembles Odyssey, where the protagonist is continuously drifted and detoured.',
      'In ancient animistic perspectives, humans are not the center but parts of a cyclic loop. If life is cyclic rather than linear, does the chase still hold meaning?'
    ]
  },
  {
    title: '设计与实现',
    enTitle: 'Design & Implementation',
    summary: '项目以“追逐 → 接近 → 失去 → 追逐”的循环结构作为核心体验逻辑与视觉重标。',
    enSummary: 'Featuring a tight "chase -> approach -> lose" cyclic feedback loop with precise 3D mapping overlay.',
    details: [
      '观众通过手电筒在空间中寻找并追踪投影中的目标。当目标即将被捕获时，它会产生变形、迁移或消散，并在空间的另一处重新出现。',
      '在体验过程中，观众不断做出选择：继续追逐、停下观察、改变方向，或回到起点。这些行为共同构成一段关于寻找与失去的旅程。',
      '技术实现上，项目结合了3D Mapping、实时视觉反馈与空间交互系统，使观众的行为能够即时影响投影内容与物理空间状态。'
    ],
    enDetails: [
      'Audience traces projected abstract elements using flashlights. When a target is about to be captured, it deforms, migrates, or dissipates.',
      'During the test, participants made active choices: to pursue, stop and watch, redirect, or go back to start, crafting their unique path.',
      'Built using custom 3D Mapping projection masks, real-time computer vision tracking, and low-latency feedback architecture.'
    ]
  },
  {
    title: '项目反思',
    enTitle: 'Project Reflection',
    summary: '在测试中，我发现许多人会在反复追逐后放慢脚步转向审视自身，用自发的沉静确立回归。',
    enSummary: 'Testers shifted from frantic chasing to quiet contemplation, validating the central artistic inquiry.',
    details: [
      '相比单纯的视觉表现，我更关注观众在体验过程中产生的情绪变化。',
      '许多人会在反复追逐后逐渐放慢脚步，开始观察周围环境，而不再执着于追上目标本身。这种行为变化恰好回应了项目最初提出的问题。',
      '未来我希望进一步强化观众行为与叙事之间的关联，使每一次选择都能够留下更加清晰的痕迹，从而构建更完整的空间叙事。'
    ],
    enDetails: [
      'Focused on emotional feedback rather than purely technical display.',
      'Testers slowed down after repeated chases, choosing to observe and embrace the environment instead of frantically reaching targets.',
      'In the future, I plan to leave durable path traces of user choices, deepening the spatial narrative complexity.'
    ]
  }
];

const WUXINGXING_SECTIONS = [
  {
    title: '项目简介',
    enTitle: 'Project Introduction',
    summary: '《物换星》交互网页 Demo 是同名游戏项目的前期实验作品，探索将世界观抽离为交互网页的非线性叙事。',
    enSummary: 'A web-based worldbuilding demo of the game WUXINGXING, exploring nonlinear environmental storytelling.',
    details: [
      '在构思《物换星》的过程中，我发现许多关于成长、身份认同与人生选择的体验，并不适合仅通过线性叙事传达。相比直接讲述一个故事，我更希望让观众主动探索、发现，并逐渐拼凑出自己对于这个世界的理解。',
      '因此，我尝试将部分世界观内容从传统文本叙事中抽离，转化为一个可探索的交互网页。',
      '网站以非线性的结构组织信息，用户通过浏览、选择与互动逐步接触隐藏在页面中的内容。每一次点击都不仅是信息获取的过程，也是理解世界规则的过程。',
      '这个 Demo 并非游戏本体，而是一次关于叙事媒介的实验。我希望探索：当故事不再依赖角色对白与剧情推进，而是隐藏在环境、符号与交互行为之中时，玩家将如何理解它。'
    ],
    enDetails: [
      'In conceiving WUXINGXING, I realized that growth, identity, and personal choice are best conveyed non-linearly. Rather than telling a passive story, I want the audience to actively discover the world rules themselves.',
      'I abstracted parts of the world lore from traditional text format into an interactive, explorable webpage.',
      'The structure organizes information non-linearly. Every interactive choice or click is not just obtaining data, but an act of understanding structural rules.',
      'This demo represents a medium-centric paradigm shift, exploring how story emerges from environments, icons, and micro-interactions without heavy dialogue.'
    ]
  },
  {
    title: '创作背景',
    enTitle: 'Creative Background',
    summary: '起点来源于对成长惯性与目标的长期观察，引发关于社会追寻标准和人生选择的疑问与反思。',
    enSummary: 'Originating from life-long observation of academic pressure, social rating metrics, and the emptiness of endless goals.',
    details: [
      '《物换星》的起点来源于我对成长过程的长期观察。',
      '从升学、考试到职业选择，我们似乎总是在沿着某种既定轨迹前进。社会不断提供明确的评价标准，而个体也在不断追逐下一个目标。',
      '然而，当一个目标被完成之后，新的目标又会立刻出现。',
      '在这种持续向前的惯性中，我开始思考：如果不预存一个人生的绝对正确答案，我们究竟是在追逐什么？',
      '围绕这个问题，我逐渐构建出了《物换星》的世界观，并尝试通过不同媒介去呈现其中的主题。'
    ],
    enDetails: [
      'The project stems from my long-term observation of expectations—from examinations to careers, we seem locked onto predetermined tracks.',
      'Society continuously yields assessment metrics, pushing individuals to chase the next checkpoint, only to see another replace it instantly.',
      'Amidst this perpetual thrust, I wondered: if there isn\'t a single "correct" destination or answer, what are we chasing?',
      'Around this inquiry, I engineered the lore of WUXINGXING and expressed it across mixed experimental media.'
    ]
  },
  {
    title: '世界观构建',
    enTitle: 'Worldbuilding Structure',
    summary: '故事发生在一所特殊的学校，学生被划分、评价、引导，最终揭开真实社会规则与期待的博弈。',
    enSummary: 'Set in a mysterious academy where student talents are classified, discussing freedom, expectations, and rules.',
    details: [
      '《物换星》的故事发生在一所特殊的学校。',
      '这里聚集着拥有不同天赋的学生，他们被划分、评价，并被引导走向各自被期待的人生轨迹。',
      '表面上，这是一所关于成长与教育的学校。',
      '但随着探索不断深入，玩家会逐渐意识到，这个世界讨论的并不仅仅是校园生活，而是人与规则、自由与选择、自我认知与社会期待之间的关系。',
      '我希望通过一个带有轻微怪诞色彩的架空世界，将现实中难以被直接讨论的情绪与经验转化为可被感知的体验。'
    ],
    enDetails: [
      'The narrative unfolds inside a peculiar academy grouping students with distinct talents under restrictive classification systems.',
      'Outwardly dealing with education and academic transition, deeper exploration reveals structural power patterns, rules vs. freedom, and selfhood under societal gaze.',
      'Using a slightly surrealist, uncanny world framework, I localized contemporary youth anxieties into touchable interactive metaphors.'
    ]
  },
  {
    title: '设计与实现',
    enTitle: 'Design & Implementation',
    summary: '刻意弱化传统导航，让页面结构、交互行为与视觉符号共同承担非线性世界规则的设计转译。',
    enSummary: 'Deliberately thinning classical navigation, converting UI anatomy and interactions into active parts of story rules.',
    details: [
      '在网页 Demo 的设计过程中，我刻意弱化了传统导航结构。',
      '用户不会按照固定顺序阅读内容，而是在探索过程中不断遭遇新的信息、隐喻与选择。',
      '我尝试将叙事融入界面本身：',
      '页面结构成为世界规则的一部分；交互行为成为理解内容的方式；符号与视觉元素承担部分叙事功能；',
      '相比于直接传达结论，我更关注用户在探索过程中产生的感受与联想。'
    ],
    enDetails: [
      'In the web demo, standard navigation lists are removed to encourage orientation loss, stumbling upon metadata fragments and symbols.',
      'The UI anatomy mirrors the school rules; clicking and scrolling become simulated tasks, and icons convey partial semantic layers.',
      'Instead of throwing predefined results, I prioritize users sparking personal connections through free-form web exploration.'
    ]
  },
  {
    title: '项目反思',
    enTitle: 'Project Reflection',
    summary: '叙事不仅在文本中，也存在于交互逻辑中；未来将继续深耕环境叙事并推出完整版独立游戏。',
    enSummary: 'Realizing story-arcs reside within user paths and system rules, shifting toward the standalone game version.',
    details: [
      '《物换星》是我持续时间最长的个人项目之一。',
      '它让我开始从单纯的内容创作转向对媒介本身的思考。',
      '在开发过程中，我逐渐意识到，叙事不仅存在于文本之中，也存在于空间、界面、交互逻辑以及用户的行为路径之中。',
      '目前网页 Demo 仍在持续迭代，而同名游戏项目也在同步开发。',
      '未来我希望继续探索交互设计、环境叙事与游戏媒介之间的关系，并将这些实验进一步扩展为完整的游戏体验。'
    ],
    enDetails: [
      'As my longest-running personal project, WUXINGXING pivoted my perspective from simple content generation to holistic media research.',
      'Narratives live not just in textual paragraphs, but inside CSS flows, button logic, feedback delay, and navigation footprints.',
      'While the web demo updates iteratively, the full game is under active concurrent design.',
      'I seek to push limits on where system design and ludic narrative intersect, bridging digital art and full gameplay loops.'
    ]
  }
];

const DRIFT_SECTIONS = [
  {
    title: '项目简介',
    enTitle: 'Project Introduction',
    summary: '《无定之流》是一件两人合作完成的交互装置作品，将现代社会中不断变化的人际关系转化为可被感知的动态流体体验。',
    enSummary: 'A collaborative interactive installation translating shifting modern human relations into sensory fluid dynamics.',
    details: [
      '《无定之流》是一件由两人合作完成的交互装置作品。',
      '项目受到社会学家齐格蒙特·鲍曼（Zygmunt Bauman）提出的“液态社会（Liquid Modernity）”概念启发，尝试将现代社会中不断变化的人际关系转化为一种可被感知的实体体验。',
      '我们使用约三十米透明硅胶管道构建装置主体，并让水流在系统中持续循环。观众的行为将影响水流的状态与流动路径，使整个装置始终处于动态变化之中。',
      '通过将关系具象化为流体，我们试图讨论一种普遍存在于当代生活中的经验：人与人之间的联系正在变得更加自由，也更加不稳定。'
    ],
    enDetails: [
      'Drift of the Unfixed is a collaborative interactive installation.',
      'Inspired by Zygmunt Bauman\'s concept of "Liquid Modernity," it translates modern fluid relationships into concrete tactile encounters.',
      'Constructed with 30 meters of clear silicone tubing, water circulates through a closed-loop system where audience activity alters flow patterns.',
      'By turning human connection into fluid, we discuss the contemporary experience where relationships are freer but highly transient.'
    ]
  },
  {
    title: '创作背景',
    enTitle: 'Creative Background',
    summary: '互联网时代低成本、易消失的关系犹如流动连通却毫无固定心态的液体，触发关于人际实质和流动物质层面的叩问。',
    enSummary: 'Reflecting on low-cost, short-lived online relationships that represent liquid property—connective but constantly shifting states.',
    details: [
      '在互联网与移动媒介高度普及的环境下，人们建立联系的成本越来越低。',
      '我们能够快速认识新的朋友、进入新的社群、接触新的信息。',
      '与此同时，关系的持续时间似乎也在不断缩短。',
      '许多连接在形成之后迅速消散，人们不断进入新的关系，又不断离开旧的关系。',
      '这种状态让我联想到液体：液体能够连接不同空间，却无法长期维持固定形态。',
      '因此，我开始思考：如果将人与人之间的关系转化为一种持续流动的物质，它会呈现出怎样的状态？'
    ],
    enDetails: [
      'In a hyper-connected digital landscape, the cost of establishing connections is close to zero.',
      'We quickly encounter new friends, enter digital niches, and obtain vast streams of information.',
      'At the same time, the duration of these relationships appears to have significantly shortened.',
      'Connections dissolve suddenly. This state reminds me of liquids: able to connect different areas but unable to hold fixed states.',
      'Thus, I wondered: if human relations are manifested as a continuously moving fluid substance, what states will they assume?'
    ]
  },
  {
    title: '世界观构建',
    enTitle: 'Worldbuilding Structure',
    summary: '虽然是空间装置，但建立在人与规则、不确定性与动态能量流转等关系系统的叙事重组基础之上。',
    enSummary: 'Narrativizing safety vs. instability, creating a cyclic, fluid spatial ecosystem of relational loops.',
    details: [
      '虽然是一件空间交互装置而非传统戏剧或游戏，其世界观立足于“关系系统的能量流动与不稳定性”。',
      '处于这个封闭而又向公众敞开的管道循环系统内，流体的温度、流速、波纹状态，构成了抽象社会关系的实体化叙事。',
      '观众在此不仅仅是观察者，更是这一微型生态规则演进的一部分，任何微小的机械挤压或手势气流都将在流体上泛起可控与不可控的多重应答，投射出“液态社会”的荒诞与温存。'
    ],
    enDetails: [
      'Though a spatial installation rather than a formal video game, the narrative is built upon "relational system loop energy and flux."',
      'Within this closed-yet-open tube grid, fluid velocity, temperature, and ripples establish an embodied narration of social metrics.',
      'Audience members are not mere external viewers; they are active agents in a micro-ecology where compression prompts unpredictable feedback loops.'
    ]
  },
  {
    title: '设计与实现',
    enTitle: 'Design & Implementation',
    summary: '系统放弃稳定而选择透明硅胶管循环水流，通过传感器检测观众挤压与阻断，实时改变水流运动与阻降节奏。',
    enSummary: 'Utilizing non-stable architecture with clear tubing and flow sensors, altering flow speed and sensory feedback live.',
    details: [
      '项目以“流动”作为核心设计语言。我们放弃了稳定、封闭的结构，而选择使用透明管道构建开放式循环系统。',
      '在视觉上，观众能够直接观察水流在系统中的运动轨迹。',
      '在交互层面，观众的介入（例如挤压特定气囊或遮挡红外传感器）会改变水流的速度与状态，从而影响整体装置的运行节奏。',
      '这种设计并不试图模拟某一种具体关系，而是希望创造一种体验：当个体进入系统之后，关系本身也会随之发生变化。',
      '作品最终形成了一种介于可控与不可控之间的状态。观众能够施加影响，却无法完全掌控结果。'
    ],
    enDetails: [
      'Flow serves as our core design language, replacing rigid structures with flexible open-loop tubing arrays.',
      'Visually, participants trace water streams navigating clear silicone tubing lines.',
      'Interactive control triggers (physical valves, squeezing nodes, and sensors) adjust velocity and pump rhythm.',
      'Instead of simulating specific interactions, this layout fosters a shifting space: once inside, your presence alters the system state.',
      'The result balances control with organic unpredictability, where participants influence but never fully command the flow.'
    ]
  },
  {
    title: '项目反思',
    enTitle: 'Project Reflection',
    summary: '深切体悟到相比硬件技术，交互和体验逻辑才是传达核心议题的关键，极大促进了后续项目媒介反思。',
    enSummary: 'Realizing that system logic and interactive empathy always supersede mere technical complexity in media arts.',
    details: [
      '《无定之流》是我第一次尝试将抽象社会学概念转化为空间装置。',
      '在项目完成后，我开始重新思考一个问题：当一个概念被转化为交互体验时，究竟是技术本身更重要，还是体验逻辑更重要？',
      '在后续的创作中，我逐渐意识到，技术与媒介只是表达工具，而真正决定作品是否成立的，是观众能否通过体验理解作品所提出的问题。',
      '这种思考也影响了我之后的《泛灵》与《物换星》等项目。'
    ],
    enDetails: [
      'Drift of the Unfixed was my first foray translating sociological concepts into physical spatial structures.',
      'Post-completion, I pondered: in converting concepts to interaction, is technology paramount, or is experience logic?',
      'I grew to understand that hardware is solely a delivery courier; true resonance occurs when viewers grasp the inquiry.',
      'This foundational shift directly shaped my subsequent projects like ANIMISM and WUXINGXING.'
    ]
  }
];

const MAOBUKI_SECTIONS = [
  {
    title: '项目概览',
    enTitle: 'Project Overview',
    summary: '人猫共玩交互娱乐原型 ｜ 物理毛毡装置与多媒体系统融合 ｜ 创造双向沉浸玩乐体验',
    enSummary: 'Interactive Entertainment Prototype for Human-Cat Co-play | Bridging Physical Felt & Digital Systems',
    details: [
      '类型：人猫共玩交互原型系统 (Interactive Entertainment Prototype for Human-Cat Co-play)',
      '核心目标：探索如何借助交互多媒体娱乐，打造人与猫各得其乐、自然共享的玩乐体验。',
      '系统架构：结合物理毛毡互动结构、隐蔽潜行猎物机械机构、屏幕端捕捞互动与水族图鉴收集系统。',
      '参展档案：上方“静态项目档案”收录了完整的11页深度设计与技术验证全景记录。'
    ],
    enDetails: [
      'Type: Interactive Entertainment Prototype for Human-Cat Co-play',
      'Design Question: How might we rethink human-cat play through interactive entertainment to create a shared experience?',
      'System Architecture: Soft tactile felt structure, motorized concealed prey mechanics, and digital screen-based fishing collection.',
      'Portfolio Archive: The complete 11-page design process is archived in the static portfolio slideshow above.'
    ]
  },
  {
    title: '问题陈述',
    enTitle: 'Problem Statement',
    summary: '洞察现有逗猫方式主人疲惫与单纯自动化玩具缺乏参与感的矛盾，寻求真正的人猫共玩平衡点。',
    enSummary: 'Observing the tension between owner fatigue during manual wand play and the cold isolation of automated toys.',
    details: [
      '01 猫对不可预测的动态变化最感兴趣：人手控制的变向、躲藏、突然出现能极大激活猫的捕猎天性。',
      '02 相同的互动也最难由主人长期维持：工作或创作之余，持续挥舞逗猫棒需要大量体能与专注力。',
      '03 简单的机械自动化无法取代共享玩耍：固定式自动玩具缺乏不确定性与情感参与，猫咪迅速失去兴趣。',
      '核心挑战：并非用机器替代人类参与，而是在减少重复劳动的同时，保留深层而有意义的陪伴互动。'
    ],
    enDetails: [
      '01 Cats are most engaged by dynamic, unpredictable movements simulating prey.',
      '02 The same interaction is hardest for owners to sustain during long work or creative sessions.',
      '03 Simple automation cannot replace shared play; static automatic toys rapidly lose attraction.',
      'Design Challenge: Reducing repetitive physical effort while preserving meaningful joint participation.'
    ]
  },
  {
    title: '调研洞察',
    enTitle: 'Research Insight',
    summary: '分析现有的人猫互动系统，梳理“刺激—追踪—伏击—奖励”捕猎行为模式与主人陪伴心理。',
    enSummary: 'Analyzing human-cat interaction dynamics, hunting cycle behavioral patterns, and emotional companionship.',
    details: [
      '深入研究猫科动物的捕猎节律：视觉锁定、潜伏跟踪、爆发扑咬、触觉确认。',
      '梳理市面现有宠物交互产品矩阵：从激光笔、电动转盘到智能监控摄像头，提炼其情感与物理维度的缺失。',
      '确定设计机会点：将主人的数字娱乐行为（如垂钓、休闲游戏）与猫咪在真实物理空间的狩猎反馈相互映射。'
    ],
    enDetails: [
      'Deconstructing feline predatory sequences: visual locking, stealth stalking, explosive pouncing, and tactile confirmation.',
      'Mapping existing pet tech solutions across physical and emotional axes to locate unmet opportunities.',
      'Synthesizing key insight: Synchronizing the owner\'s leisure digital gameplay with real physical feline tactile feedback.'
    ]
  },
  {
    title: '交互概念',
    enTitle: 'Interaction Concept',
    summary: '共享界面：物理毛毡隧道作为猫的伏击场，数字屏幕作为主人的探索窗口，通过隐藏移动猎物联动。',
    enSummary: 'A shared interface between human play and feline hunting, uniting physical felt architecture with digital worlds.',
    details: [
      '设计双向协同的交互链路：主人在屏幕上操作角色进行水域探寻与钓钩投掷，触发现实装置中的机械动力。',
      '真实毛毡结构中潜藏的物理猎物伴随游戏动态在孔洞间穿梭移动，唤醒猫的埋伏与抓捕欲望。',
      '当猫咪扑击毛毡上的动态凸起时，压力感应将信号回传至游戏，触发特殊鱼类咬钩或隐藏宝藏揭晓。'
    ],
    enDetails: [
      'Dual-loop interaction: The owner explores virtual waters and casts lines, driving real physical actuators.',
      'Concealed prey units dart beneath the felt apertures, triggering feline stealth and pounce instincts.',
      'When the cat strikes the felt surface, tactile sensors relay signals back to the game to trigger rare catches or events.'
    ]
  },
  {
    title: '产品与机构研发',
    enTitle: 'Product Development & Mechanics',
    summary: '从形态草图到技术收敛：柔性毛毡拓扑造型、轨道传动机构与安全触感防护设计。',
    enSummary: 'From form exploration to mechanical convergence: soft felt architecture, linear tracks, and claw-safe mechanics.',
    details: [
      '多轮物理打样：探索不同硬度与厚度的羊毛毡材料，确保结构透气、舒适且耐受猫爪抓挠。',
      '隐蔽动力系统：设计低噪音微型步进电机与柔性牵引线缆，使猎物在隧道内流畅变速穿梭。',
      '安全与防护：全包覆式边缘软化与阻力保护机制，防止猫爪卡滞或对宠物造成任何惊吓。'
    ],
    enDetails: [
      'Iterative prototyping with premium wool felt, ensuring feline claw durability and cozy organic textures.',
      'Low-noise motorized linear cable drives enabling silent, unpredictable prey movements inside the tunnels.',
      'Safety-first engineering: smooth curvature, claw-snag prevention, and soft force feedback limiters.'
    ]
  },
  {
    title: '玩法与收集系统',
    enTitle: 'Gameplay & Collection System',
    summary: '富有深度的虚拟捕捞与水族收集机制，为主人提供长期游戏正向反馈与收集乐趣。',
    enSummary: 'Screen-based fishing gameplay, underwater aquarium discovery, and collection systems offering rewarding progression.',
    details: [
      '主人端游戏循环：钓鱼探索、装备升级、水族图鉴解锁与生态缸装饰。',
      '猫咪行为成为游戏中的“神助攻”：猫咪的敏锐扑击能帮助主人发现稀有发光鱼种或隐藏宝箱。',
      '人猫共同达成成就，营造“我和我的猫是一起并肩作战的探险伙伴”的温暖陪伴认同感。'
    ],
    enDetails: [
      'Core player loop: Casting, hooking, upgrading gear, and cataloging fantastical aquatic creatures.',
      'The cat acts as a real-life cooperative ally: feline pounces illuminate secret schools of rare fish.',
      'Building deep emotional bonding where pet and owner feel like genuine co-op exploration partners.'
    ]
  },
  {
    title: '角色与视觉系统',
    enTitle: 'Character & Visual System',
    summary: '塑造生动的“猫布奇”角色宇宙与手绘治愈美术风格，打通虚拟与现实的情感连接。',
    enSummary: 'Bringing Mao Buki to life through expressive 2D character animation and soft, tactile visual aesthetics.',
    details: [
      '以温暖柔和的治愈色调与圆润有机线条构建整个视觉世界，呼应毛毡的舒适质感。',
      '精心绘制数十组高帧率角色骨骼与逐帧动画，展现活泼萌趣的水下生物与猫咪化身。',
      '界面设计追求低认知负荷与沉浸感，让主人可以单手轻松操作，将更多目光留在猫咪身上。'
    ],
    enDetails: [
      'Warm pastel palette and rounded organic curves echoing the soft tactile nature of wool felt.',
      'Handcrafted fluid 2D character and creature animations brimming with curiosity and charm.',
      'Low-cognitive-load HUD allowing casual single-handed control so owners can keep their gaze on their cat.'
    ]
  },
  {
    title: '整合体验与反思展望',
    enTitle: 'Integrated Experience & Reflection',
    summary: '“同一次体验，两种玩乐方式”：实机猫咪测试验证、用户反馈与未来商业落地构想。',
    enSummary: 'One shared session, two play pathways: real-world cat testing, owner feedback, and future scalable horizons.',
    details: [
      '真实猫咪测试：记录不同品种与性格猫咪对毛毡动态猎物的反应时长与兴奋度，验证设计假设。',
      '用户反馈印证：主人在忙碌工作间隙通过轻量操作即可让猫咪充分放电，显著缓解“没时间陪猫”的内疚感。',
      '未来拓展：模块化毛毡拼装组合、多猫家庭协作算法，以及更多元的人宠互联生态。'
    ],
    enDetails: [
      'Field testing with diverse cats: recording attention spans, stalking frequencies, and engagement latency.',
      'Owner validation: relieving pet-parent guilt by enabling joyful, effortless play during busy work sessions.',
      'Future roadmap: modular magnetic felt expansions, multi-cat cooperative algorithms, and cross-platform companion games.'
    ]
  }
];

interface Experiment {
  id: string;
  title: string;
  enTitle: string;
  time: string;
  tools: string;
  description: string;
  enDescription: string;
  coverAnimType: 'lyrics' | 'animation' | 'irrationality';
  showcaseImages?: string[];
}

const EXPERIMENTS: Experiment[] = [
  {
    id: 'edge_of_irrationality',
    title: '非理智边缘',
    enTitle: 'Edge of Irrationality',
    time: '2024',
    tools: 'TouchDesigner × Kinect × Suno × AIGC',
    description: '结合身体动作识别、实时视觉与AI文本生成，将音乐、身体、情绪与文字连接在同一体验空间。绕开逻辑与语言条框，让观众通过动作与声音反馈直接浸入情绪。',
    enDescription: 'Coupling body motion tracking, real-time visuals, and AI-generated narration to explore raw emotional currents before linguistic crystallization.',
    coverAnimType: 'irrationality',
    showcaseImages: [
      '/assets/aistudio/1_18734daa.jpg',
      '/assets/aistudio/2_eb72faf1.jpg',
      '/assets/aistudio/3_1a7a5177.jpg',
      '/assets/aistudio/7_4128bbcb.jpg'
    ]
  },
  {
    id: 'dynamic_lyrics',
    title: '动态歌词海报',
    enTitle: 'Dynamic Lyric Poster',
    time: '2025',
    tools: 'TD × Blender × Audio Reactive',
    description: '这个实验尝试将音乐中的节奏与情绪转化为实时变化的动态图形。通过音频频谱驱动画面参数，使歌词、空间与视觉反馈形成同步关系。',
    enDescription: 'Translating lyrics and music spectrums into real-time displacement waves, creating synchronized kinetic grids.',
    coverAnimType: 'lyrics',
    showcaseImages: [
      '/assets/aistudio/image_7d5c4493.png',
      '/assets/aistudio/image_0fe21030.png',
      '/assets/aistudio/image_d15f6338.png',
      '/assets/aistudio/image_24e88015.png'
    ]
  },
  {
    id: 'character_anim',
    title: '角色动画实验',
    enTitle: 'Character Animation Experiment',
    time: '2024',
    tools: 'Unity × Blender',
    description: '实验非线性动力步态与逆向运动学（IK）在微重力软体小人上的实时力学响应，还原虚拟世界中的惯性与拉扯。',
    enDescription: 'Applying Inverse Kinematics and ragdoll gravity centers to inspect procedural organic gait cycles.',
    coverAnimType: 'animation',
    showcaseImages: [
      '/assets/aistudio/image_0618c1a9.png',
      '/assets/aistudio/image_dca8aae2.png',
      '/assets/aistudio/image_90287f03.png',
      '/assets/aistudio/image_641026b0.png',
      '/assets/aistudio/image_9c9bdeac.png',
      '/assets/aistudio/image_7e33c6a1.png'
    ]
  }
];

const renderExperimentCover = (type: 'lyrics' | 'animation' | 'irrationality', language: AppLanguage = 'zh-CN') => {
  if (type === 'irrationality') {
    return (
      <div className="w-full h-full bg-[#0d1117] flex flex-col justify-between relative overflow-hidden select-none border border-stone-800 group">
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/作品集/非理性边缘/非理性边缘海报.png"
            alt={selectText(language, '非理智边缘海报', 'Edge of Irrationality Poster')}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500"
          />
        </div>

        {/* Scanline CRT overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.45)_50%)] bg-[length:100%_4px] pointer-events-none z-10 opacity-70" />

        {/* Top HUD Badge */}
        <div className="relative z-20 flex justify-between items-center p-2 text-[7px] font-mono text-cyan-300 font-black tracking-wider bg-black/60 backdrop-blur-[2px]">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            BODY TRACKING
          </span>
          <span>TD × AI GENERATIVE</span>
        </div>

        {/* Bottom Audio/Motion Waveform Indicator */}
        <div className="relative z-20 p-2 bg-gradient-to-t from-black via-black/80 to-transparent flex items-end justify-between">
          <div className="flex gap-0.5 items-end h-5">
            {[40, 80, 35, 95, 60, 100, 45, 85, 50, 90].map((h, i) => (
              <motion.div
                key={i}
                className="w-1 bg-cyan-400 shadow-[0_0_4px_rgba(34,211,238,0.8)]"
                animate={{ height: [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] }}
                transition={{ duration: 0.7 + (i % 4) * 0.25, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </div>
          <span className="text-[7.5px] font-mono text-cyan-200 font-bold tracking-widest uppercase">
            ACTIVE SENSOR FEED
          </span>
        </div>
      </div>
    );
  }
  if (type === 'lyrics') {
    return (
      <div className="w-full h-full bg-[#090b0f] flex flex-col justify-between relative overflow-hidden select-none border border-stone-800 group">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/assets/aistudio/image_7d5c4493.png"
            alt={selectText(language, '动态歌词海报', 'Dynamic Lyric Poster')}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-[1.48] opacity-85 group-hover:opacity-100 group-hover:scale-[1.58] transition-all duration-500"
          />
        </div>

        {/* Subtle CRT Scanline overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[length:100%_4px] pointer-events-none z-10 opacity-60" />

        {/* Top HUD Badge */}
        <div className="relative z-20 flex justify-between items-center p-2 text-[7px] font-mono text-amber-300 font-black tracking-wider bg-black/60 backdrop-blur-[2px]">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            AUDIO REACTIVE
          </span>
          <span>KINETIC POSTER</span>
        </div>

        {/* Bottom Audio Spectrum Indicator */}
        <div className="relative z-20 p-2 bg-gradient-to-t from-black via-black/75 to-transparent flex items-end justify-between">
          <div className="flex gap-[2px] items-end h-4">
            {[35, 70, 50, 95, 60, 85, 40, 100, 55, 75].map((h, i) => (
              <motion.div
                key={i}
                className="w-1 bg-amber-400 shadow-[0_0_4px_rgba(251,191,36,0.7)]"
                animate={{ height: [`${h * 0.25}%`, `${h}%`, `${h * 0.35}%`] }}
                transition={{ duration: 0.6 + (i % 4) * 0.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </div>
          <span className="text-[7.5px] font-mono text-amber-200 font-bold tracking-widest uppercase">
            EARPHONE // SYNC
          </span>
        </div>
      </div>
    );
  }

  if (type === 'animation') {
    return (
      <div className="w-full h-full bg-[#0e0b10] flex flex-col justify-between relative overflow-hidden select-none border border-stone-800 group">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/assets/aistudio/image_dca8aae2.png"
            alt={selectText(language, '角色动画实验', 'Character Animation Experiment')}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-[1.24] opacity-85 group-hover:opacity-100 group-hover:scale-[1.32] transition-all duration-500"
          />
        </div>

        {/* Subtle CRT Scanline overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[length:100%_4px] pointer-events-none z-10 opacity-55" />

        {/* Top HUD Badge */}
        <div className="relative z-20 flex justify-between items-center p-2 text-[7px] font-mono text-rose-300 font-black tracking-wider bg-black/60 backdrop-blur-[2px]">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            IK RIGGING
          </span>
          <span>UNITY × BLENDER</span>
        </div>

        {/* Bottom Animation Timeline Indicator */}
        <div className="relative z-20 p-2 bg-gradient-to-t from-black via-black/75 to-transparent flex items-end justify-between">
          <div className="flex gap-1 items-center">
            <span className="w-2 h-1 bg-rose-400/90" />
            <span className="w-4 h-1 bg-rose-300/70" />
            <span className="w-1.5 h-1 bg-rose-400/90" />
          </div>
          <span className="text-[7.5px] font-mono text-rose-200 font-bold tracking-widest uppercase">
            SCENE // 06 FRAMES
          </span>
        </div>
      </div>
    );
  }

  return null;
};

const renderDetailDiagrams = (_type: 'lyrics' | 'animation' | 'irrationality') => {
  return null;
};

export const ScenePortfolio: React.FC<ScenePortfolioProps> = ({
  language,
  onEnterWorld,
  onEnterAuthor,
  isDialogueCompleted,
  visitedProjectIds,
  onMarkProjectVisited,
  visitedSlideshowIds,
  onMarkSlideshowVisited
}) => {
  // Constrain card count to exactly 5 as requested
  const DISPLAY_PROJECTS = PROJECTS.slice(0, 5);
  
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [localVisitedNodes, setLocalVisitedNodes] = useState<string[]>([]);
  const visitedNodes = visitedProjectIds ?? localVisitedNodes;
  const [localVisitedSlideshows, setLocalVisitedSlideshows] = useState<string[]>([]);
  const visitedSlideshows = visitedSlideshowIds ?? localVisitedSlideshows;
  const [isSynthPlaying, setIsSynthPlaying] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<number | null>(0);
  const [selectedExperiment, setSelectedExperiment] = useState<Experiment | null>(null);
  const [activeExperimentImageIdx, setActiveExperimentImageIdx] = useState<number>(0);

  // States for Static Portfolio Slideshow Viewer
  const [isSlideshowOpen, setIsSlideshowOpen] = useState<boolean>(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);

  // States to track hovered card ID for spotlight glow/dim effect
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [isSlideshowBtnHovered, setIsSlideshowBtnHovered] = useState<boolean>(false);

  // Preload project static portfolio images helper
  const preloadProjectSlides = (projId: string) => {
    const slides = assets.images.portfolioProjects[projId]?.staticPortfolioImages || [];
    slides.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  };

  // Preload all portfolio images, experiment showcase images & apple icons upon mounting
  useEffect(() => {
    Object.values(assets.images.portfolioProjects).forEach((projConfig) => {
      if (projConfig.unreadIconSrc) {
        const img = new Image();
        img.src = projConfig.unreadIconSrc;
      }
      if (projConfig.readIconSrc) {
        const img = new Image();
        img.src = projConfig.readIconSrc;
      }
      projConfig.staticPortfolioImages?.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
    EXPERIMENTS.forEach((exp) => {
      exp.showcaseImages?.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  // Keyboard navigation for static portfolio slideshow
  useEffect(() => {
    if (!isSlideshowOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSlideshowOpen(false);
        audioManager.playClick();
      } else if (e.key === 'ArrowLeft') {
        const slides = assets.images.portfolioProjects[activeProject?.id || '']?.staticPortfolioImages || [];
        if (slides.length > 0) {
          setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
          audioManager.playClick();
        }
      } else if (e.key === 'ArrowRight') {
        const slides = assets.images.portfolioProjects[activeProject?.id || '']?.staticPortfolioImages || [];
        if (slides.length > 0) {
          setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
          audioManager.playClick();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSlideshowOpen, activeProject]);

  const configs = [
    { id: 'drift_of_the_unfixed', color: '#32c0b9', badge: 'ARCH-01' },
    { id: 'animism', color: '#fed7aa', badge: 'ARCH-02' },
    { id: 'wuxingxing', color: '#ffb8d1', badge: 'ARCH-03' },
    { id: 'maobuki', color: '#f59e0b', badge: 'ARCH-04' },
    { id: 'explorations_archive', color: '#ffe0ea', badge: 'ARCH-05' }
  ];

  // Hover handler - simple ID state triggers glowing & dimming instantly without heavy mouse calculations
  const handleCardMouseMove = (projId: string) => {
    setHoveredCardId(projId);
  };

  const handleCardMouseLeave = () => {
    setHoveredCardId(null);
  };

  const handleProjectClick = (proj: Project) => {
    setActiveProject(proj);
    setIsSlideshowOpen(false);
    setIsSlideshowBtnHovered(false);
    setCurrentSlideIndex(0);
    // Explicitly preload all static images for this clicked project
    preloadProjectSlides(proj.id);
    if (onMarkProjectVisited) {
      onMarkProjectVisited(proj.id);
    }
    if (!localVisitedNodes.includes(proj.id)) {
      setLocalVisitedNodes((prev) => [...prev, proj.id]);
    }
    audioManager.playChime();
  };

  const handleCloseDetail = () => {
    setIsSlideshowOpen(false);
    setIsSlideshowBtnHovered(false);
    setActiveProject(null);
    audioManager.playClick();
  };

  const handleOpenSlideshow = () => {
    setCurrentSlideIndex(0);
    setIsSlideshowBtnHovered(false);
    setIsSlideshowOpen(true);
    if (activeProject) {
      if (onMarkSlideshowVisited) {
        onMarkSlideshowVisited(activeProject.id);
      }
      if (!localVisitedSlideshows.includes(activeProject.id)) {
        setLocalVisitedSlideshows((prev) => [...prev, activeProject.id]);
      }
    }
    audioManager.playClick();
  };

  const handleCloseSlideshow = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsSlideshowOpen(false);
    audioManager.playClick();
  };

  // Sound Synthesizer: generating distinct geometric melodies
  const triggerProjectSynth = (projId: string) => {
    if (isSynthPlaying) return;
    setIsSynthPlaying(projId);
    audioManager.playWaterDrop();

    let chords = [300, 450, 600];
    if (projId === 'drift_of_the_unfixed') chords = [261.63, 329.63, 392.00, 523.25];
    else if (projId === 'animism') chords = [293.66, 349.23, 440.00, 587.33];
    else if (projId === 'wuxingxing') chords = [329.63, 392.00, 493.88, 659.25];
    else if (projId === 'maobuki' || projId === 'iteration') chords = [349.23, 440.00, 523.25, 698.46];
    else if (projId === 'explorations_archive') chords = [392.00, 493.88, 587.33, 783.99];

    chords.forEach((freq, idx) => {
      setTimeout(() => {
        audioManager.playTone(freq, 'sine', 1.0, 0.08);
      }, idx * 160);
    });

    setTimeout(() => {
      audioManager.playChime();
      setIsSynthPlaying(null);
    }, chords.length * 160 + 100);
  };

  // Organic, staggered untidy parameters: default vertical shifts, micro-rotations & irregular apple icon seam placements
  const staggeredConfigs = [
    { baseY: -12, rotate: -4.5, floatDuration: 3.2, appleLeft: '73%', appleTop: 171, appleRotate: -14 },
    { baseY: 8, rotate: 2.5, floatDuration: 4.1, appleLeft: '66%', appleTop: 179, appleRotate: 16 },
    { baseY: -22, rotate: -1.8, floatDuration: 3.6, appleLeft: '79%', appleTop: 173, appleRotate: -11 },
    { baseY: 14, rotate: 3.2, floatDuration: 4.5, appleLeft: '69%', appleTop: 169, appleRotate: 15 },
    { baseY: -6, rotate: -2.8, floatDuration: 3.8, appleLeft: '76%', appleTop: 177, appleRotate: -17 }
  ];

  // Blueprint SVG Vector Graphic details with measurement lines
  const renderBlueprint = (proj: Project, fillColor: string, active: boolean) => {
    const config = assets.images.portfolioProjects[proj.id];
    if (config?.cardImageSrc) {
      return (
        <div className="w-full h-full relative z-10 flex items-center justify-center overflow-hidden bg-stone-900/5 group">
          <img 
            src={config.cardImageSrc} 
            alt={proj.title} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-110 transition-transform duration-500 ease-out group-hover:scale-120"
          />
        </div>
      );
    }
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full relative z-10 p-1.5 overflow-visible select-none">
        <defs>
          <pattern id={`grid-pattern-${proj.id}`} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#E5E2D8" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-pattern-${proj.id})`} />
        
        {/* Optical Axis & Precision Alignment bars */}
        <circle cx="60" cy="60" r="48" fill="none" stroke="#DFDDD5" strokeWidth="0.6" />
        <circle cx="60" cy="60" r="28" fill="none" stroke="#E3E1DA" strokeWidth="0.4" strokeDasharray="3 3" />
        
        {/* Horizon crosshair */}
        <line x1="10" y1="60" x2="110" y2="60" stroke="#DFDDD5" strokeWidth="0.7" strokeDasharray="1 3" />
        <line x1="60" y1="10" x2="60" y2="110" stroke="#DFDDD5" strokeWidth="0.7" strokeDasharray="1 3" />

        {/* Abstract organic vector shape from the database */}
        <g transform="translate(10, 10) scale(0.8)">
          <motion.path
            d={proj.imageBg}
            className="stroke-stone-900"
            strokeWidth="2.2"
            fill={fillColor}
            fillOpacity="0.8"
            animate={active ? { 
              fillOpacity: [0.7, 0.9, 0.7],
              strokeWidth: [2.2, 2.8, 2.2]
            } : {}}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <path
            d={proj.imageBg}
            className="stroke-stone-800/20"
            strokeWidth="0.8"
            fill="none"
            strokeDasharray="2 1"
          />
        </g>

        {/* Technical Coordinate Indicators */}
        <text x="6" y="112" className="fill-stone-500 font-mono text-[6.5px]" letterSpacing="0.05em">
          Nº 0{PROJECTS.findIndex(p => p.id === proj.id) + 1} / D_STAGE
        </text>
        <text x="114" y="10" textAnchor="end" className="fill-stone-400 font-mono text-[5.5px]">
          [STABLE RES_07]
        </text>

        {/* Floating cross markers on corner angles */}
        <path d="M 4 4 L 10 4 M 7 1 L 7 7" stroke="#9E9C94" strokeWidth="0.5" />
        <path d="M 110 110 L 116 110 M 113 107 L 113 113" stroke="#9E9C94" strokeWidth="0.5" />
      </svg>
    );
  };

  return (
    <div className="w-full min-h-screen bg-[#effffb] flex flex-col items-center justify-center relative overflow-hidden px-4 md:px-6 py-20 md:py-24 select-none" id="scene_portfolio" style={{ backgroundColor: '#effffb' }}>
      
      {/* Background coordinate grid */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-stone-300/60 fill-none" viewBox="0 0 1000 800" style={{ zIndex: 1 }}>
        <path d="M 0,150 L 1000,150 M 0,350 L 1000,350 M 0,550 L 1000,550" strokeWidth="0.5" strokeDasharray="3 6" />
        <path d="M 200,0 L 200,800 M 500,0 L 500,800 M 800,0 L 800,800" strokeWidth="0.5" strokeDasharray="3 6" />
        <circle cx="500" cy="350" r="220" strokeWidth="0.5" strokeDasharray="1 8" />
      </svg>

      {/* Top-Right Author Page White UI Button (Fruit Gallery View) */}
      <AnimatePresence>
        {!activeProject && !isSlideshowOpen && onEnterAuthor && (
          <motion.button
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              audioManager.playUI1();
              onEnterAuthor();
            }}
            style={{ borderRadius: '2px' }}
            className="absolute top-20 right-6 md:top-24 md:right-10 z-30 bg-white/90 hover:bg-white backdrop-blur-md border border-stone-200/90 hover:border-stone-300 text-stone-800 hover:text-stone-950 px-4 py-2 shadow-[0_6px_22px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_26px_rgba(0,0,0,0.12)] font-wenkai md:font-serif text-xs sm:text-[13px] font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 select-none group"
            id="btn_fruit_to_author"
          >
            <User size={13} className="text-stone-500 group-hover:text-stone-900 transition-colors" />
            <span>{selectText(language, '作者页', 'Author')}</span>
            <span className="font-mono text-[11px] text-stone-400 group-hover:text-stone-800 group-hover:translate-x-0.5 transition-all">→</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!activeProject ? (
          /* ================= 3D STACK GALLERY VIEW ================= */
          <motion.div
            key="gallery"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-6xl flex flex-col items-center z-10"
          >
            {/* Core Interactive Platform Viewport with clean standard layout */}
            <div 
              className="w-full flex flex-col md:flex-row items-center justify-center gap-6 lg:gap-8 py-10 px-4 select-none relative max-w-6xl"
            >
              {DISPLAY_PROJECTS.map((proj, idx) => {
                const conf = configs.find(c => c.id === proj.id) || configs[0];
                const isVisited = visitedNodes.includes(proj.id);
                const projectAssetConfig = assets.images.portfolioProjects[proj.id];

                // Get staggered floating templates
                const stag = staggeredConfigs[idx] || {
                  baseY: 0,
                  rotate: 0,
                  floatDuration: 3,
                  appleLeft: '64%',
                  appleTop: 175,
                  appleRotate: -12
                };

                // Handle spotlight states
                const isThisCardHovered = hoveredCardId === proj.id;
                const someCardIsHovered = hoveredCardId !== null;
                const isAppleRead = isVisited || isThisCardHovered;
                const appleIconSrc = isAppleRead
                  ? projectAssetConfig?.readIconSrc
                  : projectAssetConfig?.unreadIconSrc;

                // Opacity dimming: unhovered ones down to 0.3
                let finalOpacity = 0.95;
                if (someCardIsHovered && !isThisCardHovered) {
                  finalOpacity = 0.3;
                } else if (isThisCardHovered) {
                  finalOpacity = 1.0;
                }

                // If hovered, raise higher and remove slant; otherwise float ambiently
                const currentY = isThisCardHovered ? stag.baseY - 24 : [stag.baseY, stag.baseY - 12, stag.baseY];
                const currentRotate = isThisCardHovered ? 0 : stag.rotate;
                const currentScale = isThisCardHovered ? 1.07 : 1.0;

                return (
                  <motion.div
                    key={proj.id}
                    animate={{
                      y: currentY,
                      rotate: currentRotate,
                      scale: currentScale,
                      opacity: finalOpacity
                    }}
                    style={{
                      zIndex: isThisCardHovered ? 40 : 10,
                      width: '185px',
                      height: '255px'
                    }}
                    onMouseMove={() => handleCardMouseMove(proj.id)}
                    onMouseLeave={handleCardMouseLeave}
                    transition={isThisCardHovered ? {
                      type: 'spring',
                      stiffness: 150,
                      damping: 14
                    } : {
                      y: {
                        duration: stag.floatDuration,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      rotate: {
                        type: 'spring',
                        stiffness: 80,
                        damping: 18
                      },
                      opacity: { duration: 0.3 }
                    }}
                    onClick={() => handleProjectClick(proj)}
                    className="group cursor-pointer shrink-0 relative"
                  >
                    {/* Per-project Apple Icon positioned irregularly along image/text seam (Unread = whole apple, Read/Hover = sliced apple) */}
                    {appleIconSrc && (
                      <div
                        style={{
                          left: stag.appleLeft,
                          top: `${stag.appleTop}px`,
                          transform: `translate(-50%, -50%) rotate(${stag.appleRotate}deg)`
                        }}
                        className="absolute w-14 h-14 md:w-[62px] md:h-[62px] z-30 pointer-events-none select-none flex items-center justify-center"
                        title={isVisited ? selectText(language, '已读', 'Viewed') : selectText(language, '未读', 'Unread')}
                      >
                        <img
                          src={appleIconSrc}
                          alt={`${selectText(language, proj.title, proj.enTitle)} ${isAppleRead ? selectText(language, '已读', 'Read') : selectText(language, '未读', 'Unread')}`}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(28,25,22,0.22)] transition-transform duration-300 ${
                            proj.id === 'drift_of_the_unfixed'
                              ? 'scale-[1.32] -translate-y-1 group-hover:scale-[1.44]'
                              : 'group-hover:scale-[1.15]'
                          }`}
                        />
                      </div>
                    )}

                    {/* Twinkling 4-point stars above and below for Wuhuanxing project: staggered, pale pink fill, teal/cyan stroke */}
                    {proj.id === 'wuxingxing' && (
                      <>
                        {/* Above Stars (Scattered / Staggered) */}
                        <div className="absolute -top-14 inset-x-0 h-12 pointer-events-none z-30">
                          {/* Star 1 - Top Left */}
                          <motion.div
                            animate={{ 
                              scale: [0.7, 1.25, 0.7], 
                              opacity: [0.4, 0.95, 0.4], 
                              rotate: [0, 90, 180],
                              y: [-2, 3, -2]
                            }}
                            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute left-[12%] top-2 filter drop-shadow-[0_0_6px_rgba(244,114,182,0.6)]"
                          >
                            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#fce7f3] stroke-[#0d9488] stroke-[1.4]">
                              <path d="M 12 1 Q 12 12 1 12 Q 12 12 12 23 Q 12 12 23 12 Q 12 12 12 1 Z" />
                            </svg>
                          </motion.div>

                          {/* Star 2 - Center High */}
                          <motion.div
                            animate={{ 
                              scale: [0.9, 1.4, 0.9], 
                              opacity: [0.6, 1, 0.6], 
                              rotate: [0, 45, 90],
                              y: [2, -4, 2]
                            }}
                            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                            className="absolute left-[48%] -top-1 filter drop-shadow-[0_0_8px_rgba(20,184,166,0.6)]"
                          >
                            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#fdf2f8] stroke-[#0f766e] stroke-[1.5]">
                              <path d="M 12 1 Q 12 12 1 12 Q 12 12 12 23 Q 12 12 23 12 Q 12 12 12 1 Z" />
                            </svg>
                          </motion.div>

                          {/* Star 3 - Right Lower */}
                          <motion.div
                            animate={{ 
                              scale: [0.75, 1.2, 0.75], 
                              opacity: [0.4, 0.9, 0.4], 
                              rotate: [0, -90, -180],
                              y: [-1, 3, -1]
                            }}
                            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                            className="absolute right-[16%] top-4 filter drop-shadow-[0_0_6px_rgba(244,114,182,0.6)]"
                          >
                            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#fce7f3] stroke-[#0d9488] stroke-[1.4]">
                              <path d="M 12 1 Q 12 12 1 12 Q 12 12 12 23 Q 12 12 23 12 Q 12 12 12 1 Z" />
                            </svg>
                          </motion.div>
                        </div>

                        {/* Below Stars (Scattered / Staggered) */}
                        <div className="absolute -bottom-14 inset-x-0 h-12 pointer-events-none z-30">
                          {/* Star 4 - Bottom Left Low */}
                          <motion.div
                            animate={{ 
                              scale: [0.8, 1.25, 0.8], 
                              opacity: [0.45, 0.95, 0.45], 
                              rotate: [0, -90, -180],
                              y: [2, -3, 2]
                            }}
                            transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                            className="absolute left-[18%] top-4 filter drop-shadow-[0_0_6px_rgba(244,114,182,0.6)]"
                          >
                            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#fce7f3] stroke-[#0d9488] stroke-[1.4]">
                              <path d="M 12 1 Q 12 12 1 12 Q 12 12 12 23 Q 12 12 23 12 Q 12 12 12 1 Z" />
                            </svg>
                          </motion.div>

                          {/* Star 5 - Bottom Center Lower */}
                          <motion.div
                            animate={{ 
                              scale: [0.85, 1.35, 0.85], 
                              opacity: [0.5, 1, 0.5], 
                              rotate: [0, -45, -90],
                              y: [-3, 3, -3]
                            }}
                            transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                            className="absolute left-[54%] top-1 filter drop-shadow-[0_0_8px_rgba(20,184,166,0.6)]"
                          >
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#fdf2f8] stroke-[#0f766e] stroke-[1.5]">
                              <path d="M 12 1 Q 12 12 1 12 Q 12 12 12 23 Q 12 12 23 12 Q 12 12 12 1 Z" />
                            </svg>
                          </motion.div>

                          {/* Star 6 - Bottom Right Higher */}
                          <motion.div
                            animate={{ 
                              scale: [0.7, 1.2, 0.7], 
                              opacity: [0.4, 0.9, 0.4], 
                              rotate: [0, 90, 180],
                              y: [1, -2, 1]
                            }}
                            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                            className="absolute right-[12%] -top-1 filter drop-shadow-[0_0_6px_rgba(244,114,182,0.6)]"
                          >
                            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#fce7f3] stroke-[#0d9488] stroke-[1.4]">
                              <path d="M 12 1 Q 12 12 1 12 Q 12 12 12 23 Q 12 12 23 12 Q 12 12 12 1 Z" />
                            </svg>
                          </motion.div>
                        </div>
                      </>
                    )}

                    {/* The premium paper-like Card frame */}
                    <div className={`w-full h-full bg-white border-2 rounded-none overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                      isThisCardHovered
                        ? 'border-orange-500 shadow-[0_0_28px_rgba(249,115,22,0.55)] ring-2 ring-orange-400'
                        : 'border-stone-900 shadow-[4px_4px_0px_rgba(28,25,22,0.45)] hover:shadow-[6px_6px_0px_rgba(28,25,22,0.7)] opacity-95'
                    }`}>
                      
                      {/* Top blueprint grid frame */}
                      <div className="h-[175px] bg-[#F2EFE7] border-b-2 border-stone-900 relative overflow-hidden flex items-center justify-center p-0">
                        {renderBlueprint(proj, conf.color, isThisCardHovered)}
                        
                        {/* Custom Floating status flags */}
                        <div className="absolute top-2 left-2 bg-stone-900 text-[#FAF8F5] text-[6.5px] font-mono tracking-wider font-extrabold px-1.5 py-0.5">
                          {conf.badge}
                        </div>
                        
                        {/* Compass grid background circle */}
                        <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 font-mono text-[5px] text-stone-400">
                          <Compass size={6.5} className={isThisCardHovered ? 'animate-spin-slow' : ''} />
                          <span>ST.0{idx + 1}</span>
                        </div>
                      </div>

                      {/* Bottom Info details structure */}
                      <div className="p-2.5 flex-1 flex flex-col justify-between bg-white relative">
                        <div className="z-10">
                          <div className="flex items-center justify-between text-[7.5px] font-mono tracking-normal text-stone-550 font-extrabold mb-0.5 uppercase">
                            <span className="truncate max-w-[110px]">{proj.category.split(' ')[0]}</span>
                            <span className="text-stone-400 font-mono text-[7px]">{proj.year}</span>
                          </div>
                          
                          <h3 className={`font-serif text-[12.5px] md:text-[13px] font-black tracking-wide line-clamp-1 leading-snug transition-colors duration-200 ${
                            isThisCardHovered ? 'text-orange-600' : 'text-stone-900'
                          }`}>
                            {selectText(language, proj.title, proj.enTitle)}
                          </h3>
                        </div>

                        {/* Interactive trigger indicator */}
                        <div className="border-t border-dashed border-stone-200 pt-1.5 flex justify-between items-center text-[7.5px] font-mono font-extrabold text-stone-900 uppercase">
                          <span className="flex items-center gap-1 text-stone-500">
                            {isThisCardHovered ? (
                              <span className="text-orange-600 font-black flex items-center gap-0.5 animate-pulse">
                                <Activity size={8} className="text-orange-500" />
                                {selectText(language, '查阅案卷', 'EXPAND FILE')}
                              </span>
                            ) : (
                              <span className="flex items-center gap-0.5 text-stone-450">
                                <Database size={8} />
                                {selectText(language, '封存', 'STABLE')}
                              </span>
                            )}
                          </span>
                          <span className={`transition-transform duration-300 text-[10px] ${
                            isThisCardHovered ? 'translate-x-1 font-bold text-orange-600' : 'text-stone-400'
                          }`}>
                            ➔
                          </span>
                        </div>
                      </div>

                    </div>

                    {/* Minimalist Light Single-Sentence Project Overview Tooltip */}
                    <AnimatePresence>
                      {isThisCardHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -2 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-[220px] sm:w-[240px] pointer-events-none z-50"
                        >
                          <div className="bg-white/95 backdrop-blur-sm border border-stone-200 shadow-lg px-3 py-2 text-center rounded-xs">
                            <p className="text-[10.5px] sm:text-[11px] text-stone-600 leading-relaxed font-sans select-none">
                              {selectText(language, proj.description, proj.enDescription)}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>



          </motion.div>
        ) : (
          /* ================= DETAIL FILE OVERLAY ================= */

        <motion.div
          key="details-pane"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="w-full max-w-5xl bg-white border-2 border-stone-900 shadow-[8px_8px_0px_rgba(28,25,22,1)] z-30 relative rounded-none select-none max-h-[92vh] flex flex-col"
        >
          {/* Split Page double dashed accent borders mock */}
          <div className="absolute inset-1.5 border border-dashed border-stone-300 pointer-events-none z-10" />

          {/* DETAIL TOP CRITICAL BARS */}
          <div className="p-4 border-b-2 border-stone-900 bg-[#F5F3ED] flex justify-between items-center z-20">
            <button
              onClick={handleCloseDetail}
              className="flex items-center md:gap-2 gap-1 text-[11px] font-mono font-black text-stone-950 bg-white hover:bg-stone-50 border border-stone-900 px-3 py-1.5 shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-left"
            >
              <ArrowLeft size={12} />
              {selectText(language, '← 返回 3D 陈列室', 'BACK TO EXHIBITION')}
            </button>

            <div className="font-mono text-[8.5px] md:text-[10px] text-stone-600 font-extrabold flex items-center md:gap-3 gap-1.5">
              <span className="hidden md:inline">[ PORTFOLIO CLASSIFIED ]</span>
              <span className="px-2 py-0.5 bg-stone-900 text-white select-none">STABLE</span>
              <span>FILE: {activeProject.id.toUpperCase()}</span>
            </div>
          </div>

          {/* MIDDLE LAYOUT: FLEXIBLE SCROLLABLE BLUEPRINT DETAILS */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 z-20">
            {activeProject.id === 'explorations_archive' ? (
              <div className="flex flex-col gap-6" id="experiments_archive_viewport">
                
                {/* EXPLORATIONS ARCHIVE TOP AREA */}
                <div className="border-b-2 border-stone-900 pb-5 mb-5 border-dashed">
                  <h3 className="text-3xl font-serif font-black text-stone-900 tracking-wide mb-2 flex items-center gap-1.5 uppercase">
                    <Database size={24} className="text-[#D08465]" strokeWidth={2.5} />
                    <span>Experiments Archive</span>
                  </h3>
                  <div className="p-4 bg-[#FAF9F5] border-l-4 border-stone-950 text-xs md:text-sm text-stone-700 leading-relaxed font-bold tracking-wide select-text border border-stone-300 shadow-[3px_3px_0px_rgba(28,25,22,1)]">
                    <p>
                      {selectText(
                        language,
                        '这些实验记录了我在不同媒介中的探索过程。它们并非完整项目，而是创作过程中留下的片段、测试与尝试。部分实验后来发展成为独立作品，也有一些仅仅停留在一次好奇心驱动的实践之中。',
                        'These experiment logs record my trajectory across multiple creative mediums. They are not completed systems, but fragment pieces, conceptual tests, and curious attempts. Some elements later grew into mature projects, while others stayed as sandbox creations.'
                      )}
                    </p>
                  </div>
                </div>

                {/* WATERFALL CARDS GRID (PRACTICAL COLUMNS) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {EXPERIMENTS.map((exp, idx) => (
                    <div 
                      key={exp.id}
                      onClick={() => {
                        setSelectedExperiment(exp);
                        setActiveExperimentImageIdx(0);
                        audioManager.playChime();
                      }}
                      className="border-2 border-stone-900 bg-white shadow-[4px_4px_0px_rgba(28,25,22,1)] hover:shadow-[6px_6px_0px_rgba(28,25,22,1)] hover:-translate-y-0.5 transition-all cursor-pointer p-4 flex flex-col justify-between group"
                    >
                      <div>
                        {/* Live Cover container mimicking dynamic [封面GIF] */}
                        <div className="h-44 border border-stone-900 overflow-hidden relative mb-3 bg-[#FAF8F5]">
                          {renderExperimentCover(exp.coverAnimType, language)}
                        </div>

                        <div className="flex justify-between items-center text-[7.5px] font-mono text-stone-450 font-bold mb-1 uppercase">
                          <span>REG REC. N°0{idx+1}</span>
                          <span className="font-extrabold text-stone-900">{exp.time}</span>
                        </div>

                        <h4 className="font-serif text-[15px] font-black text-stone-900 group-hover:text-[#D08465] transition-colors">
                          {selectText(language, exp.title, exp.enTitle)}
                        </h4>
                        
                        <p className="font-mono text-[9px] text-[#D08465] uppercase tracking-widest font-black mt-1">
                          {exp.tools}
                        </p>
                      </div>

                      <div className="border-t border-dashed border-stone-200 pt-2 mt-3 flex justify-between items-center text-[8px] font-mono text-stone-500 font-bold uppercase">
                        <span>OPEN LAB FILE</span>
                        <span className="text-[11px] group-hover:translate-x-1 transition-transform">➔</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              
              {/* LEFT POSTER PANEL: Col-span 5 */}
              <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
                
                {/* Heavy blueprint detail box */}
                <div className="border-2 border-stone-900 bg-white p-4 shadow-[4px_4px_0px_rgba(28,25,22,1)] flex flex-col">
                  <div className="h-56 bg-[#FAF9F5] border border-stone-200 relative overflow-hidden p-0.5">
                    {assets.images.portfolioProjects[activeProject.id]?.detailImageSrc ? (
                      <div className="w-full h-full relative z-10 flex items-center justify-center overflow-hidden bg-stone-900/5">
                        <img 
                          src={assets.images.portfolioProjects[activeProject.id].detailImageSrc} 
                          alt={activeProject.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      /* Generative design view */
                      renderBlueprint(
                        activeProject, 
                        configs.find(c => c.id === activeProject.id)?.color || '#FAF8F5',
                        true
                      )
                    )}
                  </div>

                  {/* Static Portfolio Viewer Entry Button with floating Apple Icon status indicator on top-right */}
                  {(() => {
                    const detailProjectAssetConfig = assets.images.portfolioProjects[activeProject.id];
                    const isSlideshowVisited = visitedSlideshows.includes(activeProject.id);
                    const isDetailAppleRead = isSlideshowVisited || isSlideshowBtnHovered;
                    const detailAppleIconSrc = isDetailAppleRead
                      ? detailProjectAssetConfig?.readIconSrc
                      : detailProjectAssetConfig?.unreadIconSrc;

                    return (
                      <div
                        className="relative mt-4 w-full group"
                        onMouseEnter={() => setIsSlideshowBtnHovered(true)}
                        onMouseLeave={() => setIsSlideshowBtnHovered(false)}
                      >
                        <button
                          onClick={handleOpenSlideshow}
                          className="w-full px-3.5 py-3 border-2 border-stone-900 font-mono text-[10.5px] md:text-[11px] font-black flex items-center justify-center gap-2 md:gap-3 transition-all bg-white hover:bg-[#FAF8F5] text-stone-950 shadow-[3px_3px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_rgba(0,0,0,1)] cursor-pointer select-none"
                        >
                          <Layers size={14} className="text-stone-850 group-hover:scale-110 transition-transform shrink-0" />
                          <span className="tracking-wider leading-snug text-center">
                            {selectText(language, '静态作品集项目浏览', 'STATIC PORTFOLIO BROWSING')}
                          </span>
                          <span className="font-mono text-xs group-hover:translate-x-1 transition-transform ml-0.5">➔</span>
                        </button>

                        {detailAppleIconSrc && (
                          <div
                            onClick={handleOpenSlideshow}
                            style={{ transform: 'translateY(-50%) rotate(12deg)' }}
                            className="absolute top-1/2 -right-3 md:-right-4 w-14 h-14 md:w-[62px] md:h-[62px] z-20 select-none flex items-center justify-center cursor-pointer"
                            title={
                              isSlideshowVisited
                                ? selectText(language, '已浏览静态画廊', 'Static gallery viewed')
                                : selectText(language, '未浏览静态画廊', 'Static gallery unread')
                            }
                          >
                            <img
                              src={detailAppleIconSrc}
                              alt={`${selectText(language, activeProject.title, activeProject.enTitle)} ${
                                isDetailAppleRead ? selectText(language, '已读', 'Read') : selectText(language, '未读', 'Unread')
                              }`}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(28,25,22,0.22)] transition-transform duration-300 ${
                                activeProject.id === 'drift_of_the_unfixed'
                                  ? 'scale-[1.32] -translate-y-1 group-hover:scale-[1.44]'
                                  : 'group-hover:scale-[1.12]'
                              }`}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })()}
                  
                  <div className="flex justify-between text-[7.5px] font-mono text-stone-400 mt-1.5 px-1 font-bold">
                    <span>PORTFOLIO SLIDESHOW MODE</span>
                    <span>{assets.images.portfolioProjects[activeProject.id]?.staticPortfolioImages?.length ? `${assets.images.portfolioProjects[activeProject.id].staticPortfolioImages?.length} PAGES READY` : 'ARCHIVE PENDING'}</span>
                  </div>
                </div>

                {/* Metadata sheet box */}
                <div className="border-2 border-stone-900 bg-[#EAD3C6]/30 p-4 border-dashed relative">
                  <h5 className="font-mono text-[9px] font-black text-stone-850 uppercase tracking-widest block mb-3 border-b border-stone-200 pb-1.5 flex items-center gap-1">
                    <Bookmark size={9} />
                    {selectText(language, '仪具规格记录', 'SPECIFICATIONS')}
                  </h5>
                  
                  <div className="space-y-2 text-[10px] md:text-xs">
                    <div className="flex justify-between">
                      <span className="font-mono text-stone-500 font-bold uppercase">{selectText(language, '项目范畴', 'CATEGORY')}</span>
                      <span className="font-bold text-stone-900 text-right">{activeProject.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-mono text-stone-500 font-bold uppercase">{selectText(language, '筑造周期', 'DEVELOPED')}</span>
                      <span className="font-bold text-stone-900 flex items-center gap-1">
                        <Calendar size={11} />
                        {activeProject.year} / ACTIVE
                      </span>
                    </div>
                    <div className="flex justify-between whitespace-normal">
                      <span className="font-mono text-stone-500 font-bold uppercase shrink-0">{selectText(language, '我的角色', 'PARTICIPATION')}</span>
                      <span className="font-bold text-stone-900 text-right font-serif">
                        {selectText(language, activeProject.role, activeProject.enRole || activeProject.role)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT EDITORIAL TEXT: Col-span 7 */}
              <div className="col-span-1 lg:col-span-7 flex flex-col justify-between">
                <div>
                  {/* Index label stamp */}
                  <div className="flex items-center gap-1 text-[10px] font-mono text-stone-500 font-bold uppercase tracking-widest mb-1.5">
                    <Sparkles size={11} className="text-[#C7D4C9]" />
                    <span>ARCHIVE REC N° 0{PROJECTS.findIndex(p => p.id === activeProject.id) + 1}</span>
                  </div>

                  {/* Master Titles */}
                  <h3 className="text-2xl md:text-3xl font-serif font-black text-stone-900 tracking-wide leading-tight">
                    {selectText(language, activeProject.title, activeProject.enTitle || activeProject.title)}
                  </h3>
                  {language !== 'en' && activeProject.enTitle && (
                    <p className="font-mono text-xs text-stone-500 uppercase tracking-[0.15em] font-extrabold mt-1">
                      {activeProject.enTitle}
                    </p>
                  )}

                  {/* Deep explanation text */}
                  <div className="border-l-4 border-stone-900 bg-[#FAF9F5] pl-4 p-4 my-5 select-text text-xs md:text-sm text-stone-700 leading-relaxed font-wenkai font-bold tracking-wide antialiased">
                    {selectText(language, activeProject.description, activeProject.enDescription || activeProject.description)}
                  </div>

                  {/* Clinical milestones checklist or custom Animism/Wuxingxing accordion */}
                  <div className="space-y-3.5 my-5">
                    <h4 className="text-[10px] font-mono text-stone-500 uppercase tracking-widest flex items-center gap-1.5 font-black border-b border-stone-200 pb-2">
                      <Award size={12} className="text-stone-900" />
                      <span>
                        {activeProject.id === 'animism' || activeProject.id === 'wuxingxing' || activeProject.id === 'drift_of_the_unfixed' || activeProject.id === 'maobuki' || activeProject.id === 'iteration'
                          ? selectText(language, '参展档案分册研究 (点击以下分卷可展开)', 'PROJECT FILE SECTIONS (CLICK TO EXPAND)')
                          : selectText(language, '筑造纪事印痕', 'CREATIVE RESEARCH FOOTPRINTS')}
                      </span>
                    </h4>

                    {activeProject.id === 'animism' || activeProject.id === 'wuxingxing' || activeProject.id === 'drift_of_the_unfixed' || activeProject.id === 'maobuki' || activeProject.id === 'iteration' ? (
                      <div className="space-y-3 mt-3">
                        {(activeProject.id === 'animism' 
                          ? ANIMISM_SECTIONS 
                          : activeProject.id === 'wuxingxing' 
                          ? WUXINGXING_SECTIONS 
                          : activeProject.id === 'drift_of_the_unfixed' 
                          ? DRIFT_SECTIONS 
                          : MAOBUKI_SECTIONS).map((section, idx) => {
                          const isExpanded = expandedSection === idx;
                          return (
                            <div 
                              key={idx}
                              className={`border-2 border-stone-900 overflow-hidden transition-all duration-200 bg-white ${
                                isExpanded ? 'shadow-[4px_4px_0px_rgba(28,25,22,1)]' : 'shadow-[2px_2px_0px_rgba(28,25,22,0.6)]'
                              }`}
                            >
                              {/* Accordion Header */}
                              <button
                                onClick={() => {
                                  setExpandedSection(isExpanded ? null : idx);
                                  audioManager.playClick();
                                }}
                                className={`w-full flex justify-between items-center p-3 text-left border-b border-stone-900 transition-colors ${
                                  isExpanded ? 'bg-amber-50/50' : 'bg-[#FAF9F5] hover:bg-stone-100/70'
                                }`}
                              >
                                <div className="flex flex-col gap-0.5 text-left">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-[9px] text-[#D08465] font-black tracking-widest">
                                      VOL. 0{idx + 1}
                                    </span>
                                    <h5 className="font-serif text-[13px] md:text-[14px] font-black text-stone-950">
                                      {selectText(language, section.title, section.enTitle)}
                                    </h5>
                                  </div>
                                  <p className="text-[11px] text-stone-600 font-bold leading-relaxed max-w-[92%] select-text mt-0.5 whitespace-normal">
                                    {selectText(language, section.summary, section.enSummary)}
                                  </p>
                                </div>
                                <span className="font-mono text-xs text-stone-500 font-extrabold ml-2 shrink-0 select-none">
                                  {isExpanded
                                    ? selectText(language, '[ 收起 - ]', '[ COLLAPSE - ]')
                                    : selectText(language, '[ 展开 + ]', '[ EXPAND + ]')}
                                </span>
                              </button>

                              {/* Accordion Content with real-time text */}
                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.25, ease: "easeOut" }}
                                  >
                                    <div className="p-3 bg-stone-50/30 border-t border-stone-200 space-y-2.5">
                                      {selectList(language, section.details, section.enDetails).map((paragraph, pIdx) => (
                                        <p key={pIdx} className="text-[11.5px] md:text-xs text-stone-850 leading-relaxed font-bold select-text pl-2 border-l-2 border-stone-300">
                                          {paragraph}
                                        </p>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <ul className="space-y-2.5">
                        {selectList(language, activeProject.details, activeProject.enDetails || activeProject.details).map((detail, index) => (
                          <li key={index} className="text-[11.5px] md:text-xs text-stone-855 leading-relaxed flex items-start gap-2.5 font-bold">
                            <span className="mt-0.5 shrink-0 p-0.5 bg-white border border-stone-900 shadow-[1px_1px_0px_rgba(0,0,0,1)]">
                              <ShieldCheck size={9} className="text-stone-900 fill-transparent" />
                            </span>
                            <span className="select-text">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* ==================================================================== */}
                  {/* PLACEHOLDER: PROJECT DEMO VIDEO PLAYER / EMBED POSITION */}
                  {/* ==================================================================== */}
                  {assets.images.portfolioProjects[activeProject.id]?.videoEmbedEnabled && (
                    <div className="border-2 border-stone-900 bg-black/5 p-2.5 mt-6 shadow-[3px_3px_0px_rgba(28,25,22,1)]" id="portfolio_project_video_container">
                      <div className="font-mono text-[9px] font-black text-stone-500 uppercase tracking-widest block mb-2 px-1">
                        🎬 DIGITAL PERFORMANCE VIDEO DEMO // ACTIVE LINK
                      </div>
                      <div className="relative w-full aspect-video border border-stone-900 bg-black overflow-hidden">
                        {assets.images.portfolioProjects[activeProject.id].videoEmbedUrl?.includes('embed') ? (
                          <iframe 
                            src={assets.images.portfolioProjects[activeProject.id].videoEmbedUrl} 
                            title={`${activeProject.title} Video Presentation`}
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                          />
                        ) : (
                          <video 
                            controls 
                            playsInline
                            className="absolute inset-0 w-full h-full object-contain"
                          >
                            <source src={assets.images.portfolioProjects[activeProject.id].videoEmbedUrl} />
                            Your browser does not support the video tag.
                          </video>
                        )}
                      </div>
                    </div>
                  )}

                </div>

                {/* Stamped instruments tag lists */}
                <div className="border-t-2 border-stone-200 pt-5 mt-4">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-stone-500 uppercase tracking-wider mb-2.5 font-black">
                    <Cpu size={12} className="text-stone-900" />
                    <span>{selectText(language, '筑造仪具 / 技术底座', 'INSTRUMENT COMPOSITION')}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tools.map((tool) => (
                      <span 
                        key={tool} 
                        className="px-2.5 py-1 text-[10px] font-mono text-stone-900 font-black bg-[#F5F3ED] border border-stone-900 shadow-[2px_2px_0px_rgba(28,25,22,1)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}
        </div>

          {/* SELECTED EXPERIMENT POPUP DIALOG */}
          <AnimatePresence>
            {selectedExperiment && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-stone-950/80 backdrop-blur-[2px] flex items-center justify-center p-4 z-50 select-none cursor-pointer"
                onClick={() => setSelectedExperiment(null)}
              >
                <motion.div
                  initial={{ scale: 0.95, y: 15 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 15 }}
                  transition={{ type: "spring", stiffness: 350, damping: 24 }}
                  className={`w-full ${
                    selectedExperiment.showcaseImages?.length ? 'max-w-3xl' : 'max-w-lg'
                  } max-h-[88vh] overflow-y-auto bg-[#FAF9F5] border-2 border-stone-900 shadow-[8px_8px_0px_rgba(28,25,22,1)] p-5 md:p-6 relative flex flex-col cursor-default`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="absolute inset-1 border border-dashed border-stone-300 pointer-events-none" />

                  {/* Window Control Panel header */}
                  <div className="flex justify-between items-start border-b-2 border-stone-900 pb-3 mb-4 z-10">
                    <div>
                      <span className="font-mono text-[7.5px] text-[#D08465] font-black tracking-widest block uppercase">
                        LAB EXPERIMENT REC N°0{EXPERIMENTS.indexOf(selectedExperiment) + 1} // {selectedExperiment.time}
                      </span>
                      <h4 className="text-xl font-serif font-black text-stone-900">
                        {selectText(language, selectedExperiment.title, selectedExperiment.enTitle)}
                      </h4>
                    </div>
                    
                    <button
                      onClick={() => {
                        setSelectedExperiment(null);
                        audioManager.playClick();
                      }}
                      className="px-2.5 py-1.5 border border-stone-950 bg-white text-[10px] font-mono hover:bg-stone-100 font-black shadow-[2px_2px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
                    >
                      [ CLOSE × ]
                    </button>
                  </div>

                  {/* Content structure: Visual Showcase Gallery or Technical Diagrams */}
                  {selectedExperiment.showcaseImages && selectedExperiment.showcaseImages.length > 0 ? (
                    <div className="z-10 my-2">
                      <div className="flex items-center justify-between text-[8.5px] font-mono text-stone-500 font-extrabold uppercase mb-2.5">
                        <div className="flex items-center gap-1">
                          <Compass size={11} className="text-[#D08465]" />
                          <span>{selectText(language, '项目视觉展示素材 // 画面记录', 'VISUAL ARCHIVE // CAPTURE FRAMES')}</span>
                        </div>
                        <span className="text-stone-700 font-black">
                          {String(activeExperimentImageIdx + 1).padStart(2, '0')} / {String(selectedExperiment.showcaseImages.length).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Featured 16:9 Viewer */}
                      <div className="relative w-full aspect-video bg-black border-2 border-stone-900 overflow-hidden shadow-[3px_3px_0px_rgba(28,25,22,1)] group">
                        <img
                          src={selectedExperiment.showcaseImages[activeExperimentImageIdx]}
                          alt={`${selectText(language, selectedExperiment.title, selectedExperiment.enTitle)} - ${activeExperimentImageIdx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain select-none"
                        />

                        {selectedExperiment.showcaseImages.length > 1 && (
                          <>
                            <button
                              onClick={() => {
                                const total = selectedExperiment.showcaseImages!.length;
                                setActiveExperimentImageIdx((prev) => (prev - 1 + total) % total);
                                audioManager.playClick();
                              }}
                              aria-label="Previous image"
                              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/75 hover:bg-black text-white border border-white/30 flex items-center justify-center text-xs font-mono cursor-pointer transition-all opacity-80 group-hover:opacity-100"
                            >
                              ‹
                            </button>
                            <button
                              onClick={() => {
                                const total = selectedExperiment.showcaseImages!.length;
                                setActiveExperimentImageIdx((prev) => (prev + 1) % total);
                                audioManager.playClick();
                              }}
                              aria-label="Next image"
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/75 hover:bg-black text-white border border-white/30 flex items-center justify-center text-xs font-mono cursor-pointer transition-all opacity-80 group-hover:opacity-100"
                            >
                              ›
                            </button>
                          </>
                        )}
                      </div>

                      {/* Thumbnail selector */}
                      <div className={`grid gap-2.5 mt-3 mb-2 ${
                        selectedExperiment.showcaseImages.length > 4 ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-4'
                      }`}>
                        {selectedExperiment.showcaseImages.map((imgSrc, imgIdx) => {
                          const isSelected = imgIdx === activeExperimentImageIdx;
                          return (
                            <button
                              key={imgSrc}
                              onClick={() => {
                                setActiveExperimentImageIdx(imgIdx);
                                audioManager.playClick();
                              }}
                              className={`relative aspect-video bg-black border-2 overflow-hidden cursor-pointer transition-all ${
                                isSelected
                                  ? 'border-[#D08465] ring-2 ring-[#D08465]/40 shadow-[2px_2px_0px_rgba(208,132,101,1)]'
                                  : 'border-stone-400 opacity-70 hover:opacity-100 hover:border-stone-800'
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt={`${selectText(language, selectedExperiment.title, selectedExperiment.enTitle)} ${imgIdx + 1}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute bottom-1 right-1 px-1 bg-black/80 text-[8px] font-mono text-white font-bold">
                                0{imgIdx + 1}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="z-10">
                      <div className="flex items-center gap-1 text-[8.5px] font-mono text-stone-500 font-extrabold uppercase">
                        <Compass size={11} className="text-[#D08465]" />
                        <span>{selectText(language, '技术结构图解', 'SCHEMATIC WIREFRAMES')}</span>
                      </div>
                      
                      {renderDetailDiagrams(selectedExperiment.coverAnimType)}
                    </div>
                  )}

                  {/* Description (max 50 words) */}
                  <div className="mt-2 border-l-4 border-[#D08465] bg-white border-2 border-stone-900 p-3 shadow-[3px_3px_0px_rgba(28,25,22,1)] z-10 transition-all select-text">
                    <span className="font-mono text-[7px] text-stone-400 font-black block uppercase tracking-widest mb-1 select-none">
                      SYSTEM INSIGHT // {selectText(language, '说明', 'NOTES')}
                    </span>
                    <p className="text-[11px] md:text-[12px] text-stone-700 leading-relaxed font-bold">
                      {selectText(language, selectedExperiment.description, selectedExperiment.enDescription)}
                    </p>
                  </div>

                  {/* Meta specifics */}
                  <div className="mt-5 pt-3 border-t border-dashed border-stone-300 flex justify-between items-center text-[8px] font-mono text-stone-500 font-extrabold uppercase z-10 select-none">
                    <span>TOOLS: <span className="text-[#D08465] font-black">{selectedExperiment.tools}</span></span>
                    <span className="px-1.5 py-0.5 bg-stone-900 text-white select-none">SANDBOX STABLE</span>
                  </div>

                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Small Detail footer bar */}
          <div className="p-3 border-t-2 border-stone-900 text-center bg-stone-50 font-mono text-[8px] text-stone-400 font-extrabold select-none">
            WUHUANXING CHRONICLES // PRECISE EXPERIENCER ID // ALL RECORDS STABLE.
          </div>
        </motion.div>
      )}
    </AnimatePresence>

    {/* ==================================================================== */}
    {/* FLOATING ACTION: ENTER WUHUANXING WORLD (SUSPENDED AT BOTTOM CENTER) */}
    {/* ==================================================================== */}
    <AnimatePresence>
      {activeProject && activeProject.id === 'wuxingxing' && onEnterWorld && !isSlideshowOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 30, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 25, x: '-50%' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-8 sm:bottom-10 left-1/2 z-[80] flex flex-col items-center pointer-events-auto select-none"
        >
          <motion.button
            onClick={() => {
              audioManager.playUI1();
              onEnterWorld();
            }}
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(20, 184, 166, 0.45), 0 6px 20px 0 rgba(0,0,0,0.3)',
                '0 0 0 10px rgba(20, 184, 166, 0), 0 8px 28px 0 rgba(20, 184, 166, 0.35)',
                '0 0 0 0 rgba(20, 184, 166, 0.45), 0 6px 20px 0 rgba(0,0,0,0.3)'
              ],
              y: [-2, 2, -2]
            }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{ borderRadius: '2px' }}
            className="px-6 py-3 sm:px-8 sm:py-3.5 bg-stone-900/95 hover:bg-stone-950 text-white border border-teal-400/70 flex items-center gap-3.5 backdrop-blur-md transition-colors duration-300 cursor-pointer group relative overflow-hidden"
            id="btn_floating_enter_wuxingxing_world"
          >
            {/* Shimmer light sweep animation across button */}
            <motion.div
              animate={{ x: ['-150%', '220%'] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.0 }}
              className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-teal-300/25 to-transparent skew-x-12 pointer-events-none"
            />

            <div className="flex items-center gap-2.5 z-10">
              <motion.span 
                animate={{ rotate: [0, 180, 360], scale: [1, 1.3, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="inline-flex text-teal-300 text-xs sm:text-sm"
              >
                ✦
              </motion.span>
              <span className="font-wenkai md:font-mono font-black text-xs sm:text-sm tracking-widest text-teal-50 group-hover:text-white">
                {selectText(language, '进入物换星世界', 'ENTER WUHUANXING WORLD')}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-teal-300 group-hover:text-teal-200 z-10 font-mono text-xs sm:text-sm">
              <span className="text-[10px] tracking-wider opacity-80 uppercase hidden sm:inline font-bold">
                {selectText(language, '开始', 'ENTER')}
              </span>
              <span className="group-hover:translate-x-1 transition-transform font-bold">➔</span>
            </div>
          </motion.button>
          
          <span className="text-[8.5px] font-mono text-stone-400 font-bold tracking-widest mt-1.5 text-center drop-shadow-sm select-none">
            {selectText(language, '★ 点击开启物换星网页交互世界', '★ INTERACTIVE NARRATIVE ENTRY')}
          </span>
        </motion.div>
      )}
    </AnimatePresence>

    {/* ==================================================================== */}
    {/* FLOATING GUIDE CARD (ONLY FOR FRUIT SHELF VIEW, NOT IN DETAILS VIEW) */}
    {/* ==================================================================== */}
    <AnimatePresence>
      {isDialogueCompleted && !activeProject && !isSlideshowOpen && (
        <motion.div
          key="fruit-guide-card"
          initial={{ opacity: 0, y: 20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 15, x: '-50%' }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-6 sm:bottom-8 left-1/2 z-40 w-[94%] max-w-2xl pointer-events-auto select-none"
          id="card_floating_fruit_guide"
        >
          <motion.div
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ borderRadius: '2px' }}
            className="bg-white/90 hover:bg-white backdrop-blur-md px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-3 sm:gap-5 shadow-[0_8px_30px_rgba(0,0,0,0.09)] transition-colors"
          >
            <div className="flex items-center gap-2.5 flex-1 min-w-0">
              <span className="text-stone-400 font-mono text-xs select-none shrink-0 font-black">
                ✦
              </span>
              <p className="font-wenkai md:font-serif text-xs sm:text-[13px] text-stone-800 font-medium leading-relaxed text-left line-clamp-2 sm:line-clamp-none tracking-wide">
                {selectText(
                  language,
                  '《物换星》是一部作者的交互作品集网页，同时也是视觉小说《物换星》的实验性demo。',
                  '“Wuhuanxing” is an interactive portfolio website and an experimental demo for the visual novel of the same name.'
                )}
              </p>
            </div>
            
            <button
              onClick={() => {
                audioManager.playUI1();
                if (onEnterWorld) onEnterWorld();
              }}
              style={{ borderRadius: '2px' }}
              className="shrink-0 px-3.5 py-2.5 sm:px-4 sm:py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-mono text-xs font-bold tracking-wider transition-all duration-150 cursor-pointer shadow-none hover:scale-[1.02] active:scale-[0.98] flex items-center gap-1.5"
              id="btn_enter_wuxingxing_guide_card"
            >
              <span className="font-wenkai md:font-mono font-bold whitespace-nowrap">
                {selectText(language, '进入物换星', 'ENTER WUHUANXING')}
              </span>
              <span className="font-mono text-xs">➔</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>

    {/* ==================================================================== */}
    {/* STATIC PORTFOLIO SLIDESHOW / COMING SOON OVERLAY */}
    {/* ==================================================================== */}
    <AnimatePresence>
      {isSlideshowOpen && activeProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] bg-black flex flex-col justify-between select-none overflow-hidden"
          id="static_portfolio_viewer_modal"
        >
          {/* Top Bar for Static Slideshow Viewer (Dedicated top-level bar at z-[80]) */}
          <div className="w-full flex items-center justify-between px-4 md:px-6 py-3 bg-stone-950/95 border-b border-stone-800/80 z-[80] backdrop-blur-md shrink-0">
            {/* Top-Left: Return to Project Detail Button */}
            <button
              onClick={(e) => handleCloseSlideshow(e)}
              onMouseDown={(e) => e.stopPropagation()}
              className="flex items-center md:gap-2 gap-1.5 text-[11px] font-mono font-black text-stone-950 bg-white hover:bg-stone-100 active:bg-stone-200 border border-stone-900 px-3.5 py-1.5 shadow-[2px_2px_0px_rgba(255,255,255,0.25)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-left cursor-pointer select-none"
            >
              <ArrowLeft size={13} />
              <span>{selectText(language, '← 返回项目详情', 'BACK TO PROJECT')}</span>
            </button>

            {/* Top-Right: Project Title Info Indicator */}
            <div className="flex items-center gap-2 font-mono text-[9.5px] text-stone-300 bg-stone-900/90 border border-stone-700/80 px-3 py-1.5 backdrop-blur-sm shadow-md">
              <span className="w-1.5 h-1.5 bg-amber-400 rotate-45" />
              <span className="font-bold tracking-wider">{selectText(language, activeProject.title, activeProject.enTitle || activeProject.title)}</span>
              <span className="text-stone-500">|</span>
              <span className="text-stone-400">{selectText(language, '静态项目档案', 'PORTFOLIO ARCHIVE')}</span>
            </div>
          </div>

          {/* Main Content Area */}
          {(() => {
            const slides = assets.images.portfolioProjects[activeProject.id]?.staticPortfolioImages || [];
            const totalSlides = slides.length;

            if (totalSlides > 0) {
              return (
                <div className="relative flex-1 w-full h-full min-h-0 flex items-center justify-center overflow-hidden p-0 pb-1">
                  {/* Left Triangular Navigation Button */}
                  <button
                    onClick={() => {
                      setCurrentSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
                      audioManager.playClick();
                    }}
                    aria-label="Previous Slide"
                    className="absolute left-2 md:left-5 top-1/2 -translate-y-1/2 z-40 w-11 h-11 md:w-14 md:h-14 bg-stone-950/80 hover:bg-stone-900 border border-stone-700/80 hover:border-amber-200/90 text-stone-200 hover:text-white rounded-full shadow-2xl backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer group"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6 fill-current transition-transform group-hover:-translate-x-0.5">
                      <polygon points="17,4 5,12 17,20" />
                    </svg>
                  </button>

                  {/* Right Triangular Navigation Button */}
                  <button
                    onClick={() => {
                      setCurrentSlideIndex((prev) => (prev + 1) % totalSlides);
                      audioManager.playClick();
                    }}
                    aria-label="Next Slide"
                    className="absolute right-2 md:right-5 top-1/2 -translate-y-1/2 z-40 w-11 h-11 md:w-14 md:h-14 bg-stone-950/80 hover:bg-stone-900 border border-stone-700/80 hover:border-amber-200/90 text-stone-200 hover:text-white rounded-full shadow-2xl backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer group"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 md:w-6 md:h-6 fill-current transition-transform group-hover:translate-x-0.5">
                      <polygon points="7,4 19,12 7,20" />
                    </svg>
                  </button>

                  {/* Image Presentation - Width fitting without side black bars, shifted downwards, instant switch without fading */}
                  <div className="relative w-full h-full min-h-0 flex items-center justify-center translate-y-1 md:translate-y-2">
                    <img
                      key={currentSlideIndex}
                      src={slides[currentSlideIndex]}
                      alt={`${activeProject.title} - Page ${currentSlideIndex + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto max-h-[82vh] object-contain select-none shadow-2xl"
                    />
                  </div>
                </div>
              );
            }

            // Fallback for un-uploaded projects: Black background with large white text "敬请期待"
            return (
              <div className="relative flex-1 w-full h-full flex flex-col items-center justify-center select-none bg-black text-white px-4">
                {/* Subtle geometric lines */}
                <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
                  <div className="w-96 h-96 border border-dashed border-stone-600 rounded-full" />
                  <div className="absolute w-[500px] h-[500px] border border-stone-800 rounded-full" />
                </div>

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-2 h-2 bg-amber-400/80 rotate-45" />
                    <span className="font-mono text-xs text-stone-400 tracking-[0.3em] uppercase">
                      {selectText(language, '静态项目档案', 'PORTFOLIO ARCHIVE')}
                    </span>
                    <span className="w-2 h-2 bg-amber-400/80 rotate-45" />
                  </div>

                  <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-black tracking-[0.35em] text-white drop-shadow-[0_4px_30px_rgba(255,255,255,0.2)] pl-[0.35em]">
                    {selectText(language, '敬请期待', 'COMING SOON')}
                  </h2>

                  <p className="font-mono text-xs md:text-sm text-stone-400 tracking-[0.35em] uppercase mt-6 font-bold">
                    {selectText(language, '作品集静态图鉴正在整理筑造中', 'DOCUMENTATION ARCHIVE IN PROGRESS')}
                  </p>

                  <div className="mt-8 px-4 py-2 border border-dashed border-stone-700 bg-stone-900/60 font-mono text-[11px] text-stone-500 tracking-wider">
                    {selectText(language, activeProject.title, activeProject.enTitle || activeProject.title)} // {activeProject.year}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Bottom Footer Bar */}
          {(() => {
            const slides = assets.images.portfolioProjects[activeProject.id]?.staticPortfolioImages || [];
            const totalSlides = slides.length;

            if (totalSlides > 0) {
              return (
                <div className="relative z-50 w-full px-3 py-1.5 md:py-2 flex flex-col items-center justify-center gap-1.5 border-t border-stone-800/80 bg-stone-950/95 backdrop-blur-md shrink-0">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs md:text-sm text-amber-300 font-bold tracking-widest">
                      {String(currentSlideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Progress Dots */}
                  <div className="flex gap-1.5 max-w-[85vw] overflow-x-auto py-0.5">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setCurrentSlideIndex(idx);
                          audioManager.playClick();
                        }}
                        className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                          idx === currentSlideIndex 
                            ? 'w-6 bg-amber-300' 
                            : 'w-2 bg-stone-700 hover:bg-stone-500'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <div className="relative z-50 w-full py-2.5 text-center border-t border-stone-900 bg-stone-950 text-stone-600 font-mono text-[9px] tracking-wider shrink-0">
                STATIC PORTFOLIO PREVIEW SYSTEM // WUHUANXING CHRONICLES
              </div>
            );
          })()}
        </motion.div>
      )}
    </AnimatePresence>

    {/* Chapter Marker */}
    <div className="absolute bottom-8 left-12 hidden md:block">
      <span className="font-mono text-[9px] text-stone-400 tracking-wider font-bold">
        CHAPTER 07 / PORTFOLIO EXHIBITION
      </span>
    </div>
  </div>
);
};
