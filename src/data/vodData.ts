export interface VodItem {
  index: number;
  itemId: string;
  title: string;
  zhTitle?: string;
  description: string;
  durationStr: string;
  thumbSrc: string;
  videoSrc: string;
}

export const VOD_ITEMS: VodItem[] = [
  {
    index: 1,
    itemId: 'd7f282943889487787cc6a73cd41aa10',
    title: 'Cryptiva Bits+ AI Chat',
    zhTitle: 'Cryptiva Bits+ AI 對話',
    description:
      'Meet the all-new Cryptiva Bits+! Enjoy a clearer reading experience with 3 lines of AI responses displayed at once, and faster photo capture with the upgraded built-in 4K camera. The familiar Auto Scroll and Hold Scroll features are still available for smooth and effortless navigation through AI responses.',
    durationStr: '00:36',
    thumbSrc: '/media/img/74a8a2_9e6d328ceea84edfa844fa279cc55943~mv2.webp',
    videoSrc: '/media/video/hero_bg.mp4',
  },
  {
    index: 2,
    itemId: 'b5d6f83540c944b7acffeb5cbbd519dd',
    title: 'Cryptiva Bits+ Chatroom',
    zhTitle: 'Cryptiva Bits+ 聊天室',
    description:
      'Explore the Chatroom feature on the all-new Cryptiva Bits+! Send and receive text messages and photos in real time between your calculator and the web-based Chatroom. Enjoy a clearer reading experience with the upgraded display and smoother navigation through messages.',
    durationStr: '00:45',
    thumbSrc: '/media/img/74a8a2_9696ac09333546deb7a3331a5dfbd9ae~mv2.webp',
    videoSrc: '/media/video/slide5_enter_ai.mp4',
  },
  {
    index: 3,
    itemId: 'c7dbf22d86b146ad92d1cbf12cc0438f',
    title: 'GPT x Chemistry',
    zhTitle: 'GPT x 化學',
    description:
      '*The UI & AI Models shown in this video may differ slightly from the latest version due to updates. Please refer to the actual current interface on your device/backend panel.',
    durationStr: '00:46',
    thumbSrc: '/media/img/74a8a2_33362f6c45b149328ae7a41d89d08ced~mv2.webp',
    videoSrc: '/media/video/slide5_switch_mode.mp4',
  },
  {
    index: 4,
    itemId: '7394f0b794084418900a3217bb734115',
    title: 'GPT x Electronic Engineering',
    zhTitle: 'GPT x 電子工程',
    description:
      '*The UI & AI Models shown in this video may differ slightly from the latest version due to updates. Please refer to the actual current interface on your device/backend panel.',
    durationStr: '01:21',
    thumbSrc: '/media/img/74a8a2_38d7327e5d66467db1aa6cded6e96e03~mv2.webp',
    videoSrc: '/media/video/slide5_exit_ai.mp4',
  },
  {
    index: 5,
    itemId: '14f8a65983a84c5197abb4091d68a5b7',
    title: 'Gemini 3 x Uni physics',
    zhTitle: 'Gemini 3 x 大學物理',
    description:
      '*The UI & AI Models shown in this video may differ slightly from the latest version due to updates. Please refer to the actual current interface on your device/backend panel.',
    durationStr: '01:08',
    thumbSrc: '/media/img/74a8a2_fe58f24813bc473fba05f186401002d4~mv2.webp',
    videoSrc: '/media/video/hero_bg.mp4',
  },
  {
    index: 6,
    itemId: '3c85992937ec4dd2a4d67ba2df5d504d',
    title: 'Live & image preview',
    zhTitle: '即時與相片預覽',
    description:
      'You can now use the live preview & image preview to see the captured range before and after you take the photos.',
    durationStr: '00:23',
    thumbSrc: '/media/img/74a8a2_2f844110b61a430da5218978b3666ee4~mv2.webp',
    videoSrc: '/media/video/slide5_enter_ai.mp4',
  },
  {
    index: 7,
    itemId: '94dd473940ee42a2bd90b075fc010c67',
    title: 'Chatroom',
    zhTitle: '聊天室',
    description:
      'Chatroom lets your calculator chat with others directly by text or image. Up to 10 people can join the same Chatroom.\n\n*The UI shown in this video may differ slightly from the latest version due to updates. Please refer to the actual current interface on your device/backend panel.',
    durationStr: '00:35',
    thumbSrc: '/media/img/74a8a2_44093d34759241fab125ac1e1a2ddca3~mv2.webp',
    videoSrc: '/media/video/slide5_switch_mode.mp4',
  },
  {
    index: 8,
    itemId: '41c4093744d54db199e9f5aace09a883',
    title: 'Customize your AI',
    zhTitle: '自訂您的 AI',
    description:
      'You can customize your AI settings on both the backend panel and device. Choose your preferred model, reasoning level, custom AI prompt, or custom AI model using your own API key. You can also use upload PDF file to AI, AI memory, and online search features.',
    durationStr: '00:57',
    thumbSrc: '/media/img/74a8a2_c0433b437b554c56aeb22c08efe24b15~mv2.webp',
    videoSrc: '/media/video/hero_bg.mp4',
  },
  {
    index: 9,
    itemId: '38c3fdf6076d4c5f8514e66f62053091',
    title: 'T9 Keypad & Word prediction',
    zhTitle: 'T9 鍵盤與字詞預測',
    description: 'Typing just got easier on Cryptiva Bits ⌨️\nT9 input + word prediction \nFaster, smoother typing',
    durationStr: '00:17',
    thumbSrc: '/media/brand/vod-9-t9-thumb.webp',
    videoSrc: '/media/video/slide5_enter_ai.mp4',
  },
  {
    index: 10,
    itemId: 'd1244d77375a42df8eb54b6861076187',
    title: 'Latex Display',
    zhTitle: 'LaTeX 公式顯示',
    description:
      'LaTeX Display (Beta) allows formulas to be rendered in LaTeX format across AI Chat, Chatroom, and Online Files. You can choose between Unicode display and LaTeX display depending on your preference.\n\n*The UI shown in this video may differ slightly from the latest version due to updates. Please refer to the actual current interface on your device/backend panel.',
    durationStr: '00:27',
    thumbSrc: '/media/img/74a8a2_9d1d4591cf3d4d6cad9a4e1cccb90a14~mv2.webp',
    videoSrc: '/media/video/slide5_switch_mode.mp4',
  },
  {
    index: 11,
    itemId: '8d5e00a65150430a9e8b06e41070c90c',
    title: 'Image preview',
    zhTitle: '相片預覽',
    description: 'Image preview features now supported at version 1.4.1.',
    durationStr: '00:36',
    thumbSrc: '/media/img/74a8a2_09e2e134f64e4c978c96666c1450b0cf~mv2.jpg',
    videoSrc: '/media/video/slide5_exit_ai.mp4',
  },
  {
    index: 12,
    itemId: 'ba8fbbdd310a4ff39272848ea8171567',
    title: 'POV: having Cryptiva Bits',
    zhTitle: '第一視角：擁有 Cryptiva Bits',
    description:
      '*The UI & AI Models shown in this video may differ slightly from the latest version due to updates. Please refer to the actual current interface on your device/backend panel.',
    durationStr: '00:22',
    thumbSrc: '/media/img/74a8a2_89922aa13d2c4025a0f047fa24c44102~mv2.webp',
    videoSrc: '/media/video/hero_bg.mp4',
  },
  {
    index: 13,
    itemId: '418372a324cf40428e11fc87a9f0e6f0',
    title: 'Never buy an AI calculator until you know this',
    zhTitle: '買 AI 計算機前必須知道的事',
    description:
      'Most brands tell you they’re “Powered by ChatGPT.”\nBut they rarely tell you which model you’re actually using.\n\nDifferent AI models are designed for different tasks. Some reason better, some respond faster, and some cost less.\n\nAt Cryptiva Bits, we believe you should always know which AI model you’re using. That’s why you can choose from the latest official AI models, adjust the reasoning level, or even connect your own API.',
    durationStr: '00:51',
    thumbSrc: '/media/img/74a8a2_935b827e94c846bfb6ceca5985d7c74f~mv2.webp',
    videoSrc: '/media/video/slide5_enter_ai.mp4',
  },
];
