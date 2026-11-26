export interface DialogueChoice {
  id: string;
  text: string;
  enText: string;
}

export interface DialogueLine {
  id: string;
  speaker: string;
  enSpeaker?: string;
  isGirl?: boolean;
  text: string;
  enText: string;
  action?: string;
  choices?: DialogueChoice[];
}

export const DIALOGUE_SCRIPT: Record<string, DialogueLine[]> = {
  menu: [
    {
      id: 'm1',
      speaker: '旁白',
      enSpeaker: 'Narrator',
      text: '欢迎来到《物换星》。有些时候，人就像夜空中的轨迹。看起来静止，实际上正在发生着缓慢的偏转。',
      enText: 'Welcome to Wuhuanxing.\nSometimes, we are like paths in the night sky.\nSeemingly static, but undergoing a slow, silent deflection.'
    },
    {
      id: 'm2',
      speaker: '我',
      enSpeaker: 'Me',
      text: '你好，不期而遇的旅人。这并不是一份枯燥的代码履历，而是一场由我的碎屑拼凑起来的，小小的自白。',
      enText: 'Hello, traveler met by chance.\nThis is not a dry code resume,\nbut a tiny confession pieced together from my fragments.'
    }
  ],
  intro: [
    {
      id: 'i3',
      speaker: '我',
      enSpeaker: 'Me',
      text: '敬请期待物换星的续集。\n 创作仍然在继续。',
      enText: 'Please stay tuned for the sequel to Wuhuanxing.\nThe creation continues.'
    }
  ],
  questionnaire: [
    {
      id: 'q1',
      speaker: '我',
      enSpeaker: 'Me',
      text: '在很远很远的地方，有一颗星星。',
      enText: 'Far, far away, there is a star.'
    },
    {
      id: 'q2',
      speaker: '我',
      enSpeaker: 'Me',
      text: '它漂浮在云层之上。人们称它为：\n物换星。',
      enText: 'It floats above the clouds. People call it:\nWuhuanxing.'
    },
    {
      id: 'q3',
      speaker: '我',
      enSpeaker: 'Me',
      text: '传说里，每当夜晚有人无法入睡时，物换星都会低头看见他们。',
      enText: 'Legend says whenever someone cannot sleep at night,\nWuhuanxing looks down at them.'
    },
    {
      id: 'q4',
      speaker: '我',
      enSpeaker: 'Me',
      text: '如果你有幸飞到那里，见到物换星，你可以向它许一个愿望。',
      enText: 'If you are lucky enough to fly there and meet Wuhuanxing,\nyou can make a wish.'
    },
    {
      id: 'q5',
      speaker: '我',
      enSpeaker: 'Me',
      text: '但是物换星从不赠予任何东西,它只相信一种规则:\n等价交换。',
      enText: 'But Wuhuanxing never gives anything for free.\nIt believes in only one rule:\nEquivalent Exchange.'
    },
    {
      id: 'q6',
      speaker: '我',
      enSpeaker: 'Me',
      text: '想得到什么。就必须交出什么。',
      enText: 'To gain something, you must give something up.'
    },
    {
      id: 'q6_5',
      speaker: '我',
      enSpeaker: 'Me',
      text: '而在地球上，有一个女孩，曾在某个睡不着的夜晚，向物换星许过愿。',
      enText: 'And down on Earth, there was a girl who once,\non a sleepless night, made a wish to Wuhuanxing.'
    },
    {
      id: 'q7',
      speaker: '？？',
      enSpeaker: '??',
      isGirl: true,
      text: '……你终于来了。',
      enText: '...You are finally here.'
    },
  ],
  scale_girl: [
    {
      id: 's1',
      speaker: '？？',
      enSpeaker: '??',
      isGirl: true,
      text: '没错，那个住在天平上的女孩就是我。',
      enText: 'Yes, that girl who lives on the scales is me.'
    },
    {
      id: 's2',
      speaker: '？？',
      enSpeaker: '??',
      isGirl: true,
      text: '等一下。',
      enText: 'Wait a moment.'
    },
    {
      id: 's3',
      speaker: '？？',
      enSpeaker: '??',
      isGirl: true,
      text: '我还不能离开。',
      enText: 'I cannot leave yet.',
      choices: [
        {
          id: 'why',
          text: '为什么？',
          enText: 'Why?'
        }
      ]
    },
    {
      id: 's4',
      speaker: '？？',
      enSpeaker: '??',
      isGirl: true,
      text: '因为天平还没有平衡。',
      enText: 'Because the scale is not yet balanced.'
    },
    {
      id: 's5',
      speaker: '？？',
      enSpeaker: '??',
      isGirl: true,
      text: '这是物换星的规则。只有达到正确的重量，愿望才会实现。',
      enText: 'This is the rule of Wuhuanxing.\nOnly when the correct weight is reached will the wish come true.'
    },
    {
      id: 's6',
      speaker: '？？',
      enSpeaker: '??',
      isGirl: true,
      text: '只要一直维持平衡，物换星总有一天会实现我的愿望。',
      enText: 'As long as I keep it balanced,\nWuhuanxing will grant my wish one day.'
    },
    {
      id: 's7',
      speaker: '？？',
      enSpeaker: '??',
      isGirl: true,
      text: '所以每天晚上，我都要重新称量这些东西。只有平衡了，才能安心睡觉。',
      enText: 'So every night, I have to weigh all of these again.\nOnly when it balances can I sleep in peace.'
    }
  ],
  wisdom_tooth: [],
  heart_feather: [
    {
      id: 'h1',
      speaker: '我',
      enSpeaker: 'Me',
      text: '谁会相信，\n 智齿里居然长出了精灵？',
      enText: 'Who would believe that an elf\nactually grew out of a wisdom tooth?'
    }
  ],
  portfolio: [
    {
      id: 'p1',
      speaker: '我',
      enSpeaker: 'Me',
      text: '这里保存着我完成的一些作品。',
      enText: 'Here lie some of the works I have completed over the years.'
    },
    {
      id: 'p2',
      speaker: '我',
      enSpeaker: 'Me',
      text: '它们来自不同的阶段，也使用不同的媒介。\n有的是课程项目，有的是实验，\n 也有一些仍在继续生长。',
      enText: 'They come from different stages and use different mediums.\nSome are course projects, some are experiments,\nand some are still growing.'
    }
  ]
};
