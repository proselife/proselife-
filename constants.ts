import { Camera, PenTool, Share2,  Maximize, Minimize, ShieldCheck, AlignJustify } from 'lucide-react';

export const COMPANY_INFO = {
  name: "安吉月下白",
  subname: "Moon White Studio",
  phone: "13456301270",
  wechat: "q370480538",
  location: "中国 · 浙江 · 安吉"
};

export const PHILOSOPHY = {
  title: "工作室理念",
  subtitle: "Philosophy",
  content: [
    "在快节奏、信息密度过载的时代，我们更愿意回到事物最本真的面貌。",
    "月下白，是夜色中的一束光，是视觉与情绪在静默中找到的秩序。",
    "设计不是制造喧哗，而是让事物以恰当的方式存在。",
    "摄影不是记录，而是发现被忽略的美。",
    "内容不是传播，而是人与人之间的深度理解。"
  ],
  quote: "通过节制、留白、克制，我们让作品拥有呼吸与方向。"
};

export const SERVICES = [
  {
    id: 'photography',
    title: '摄影',
    enTitle: 'Photography',
    icon: Camera,
    description: "以极简、干净、充满品质感的视觉表达，为品牌建立可持续的视觉资产。",
    items: [
      "产品摄影（电商、品牌视觉、官网素材）",
      "文旅摄影（空间、人物、自然、风景）",
      "商业短视频拍摄（横竖屏、剧集化内容、品牌故事类）"
    ],
    note: "我们更关注光线、结构、节奏，而非堆叠信息。画面中每一寸留白，都是在为品牌塑造呼吸感。"
  },
  {
    id: 'design',
    title: '平面设计',
    enTitle: 'Graphic Design',
    icon: PenTool,
    description: "设计不是装饰，是品牌秩序的建立。",
    items: [
      "品牌形象设计（Logo、VI、视觉规范）",
      "海报与广告设计（活动视觉、品牌视觉主画面）",
      "包装设计（以质感和极简为核心）",
      "PPT / Keynote 设计（信息结构化、美学优化）"
    ],
    note: "我们以极简主义的态度处理视觉：将复杂的叙述简化为清楚的符号，让品牌“看起来就对了”。"
  },
  {
    id: 'media',
    title: '新媒体运营',
    enTitle: 'New Media Content',
    icon: Share2,
    description: "内容的核心在于“共鸣”。我们帮助品牌以真实、克制、质感的方式发声。",
    items: [
      "公众号整体运营与内容策划",
      "小红书图文与短视频内容",
      "品牌内容体系搭建",
      "品牌故事提炼、活动传播"
    ],
    note: "所有内容制作遵循一个原则：让品牌拥有一套能长期持续的表达方式。"
  }
];

export const PRINCIPLES = [
  {
    title: "留白",
    enTitle: "White Space",
    desc: "留白不是空白，而是让人注意到真正重要的地方。我们让品牌在静默中呈现力量。",
    icon: Maximize
  },
  {
    title: "简洁",
    enTitle: "Simplicity",
    desc: "删去装饰、删去噪音，只保留必要。复杂的部分由我们消化，让客户看到的永远是清晰。",
    icon: Minimize
  },
  {
    title: "真实",
    enTitle: "Authenticity",
    desc: "真实的光线、真实的质感、真实的情绪。我们不追求过度修饰，只呈现最适合品牌的样子。",
    icon: ShieldCheck
  },
  {
    title: "秩序",
    enTitle: "Order",
    desc: "视觉与内容都应有逻辑、有节奏、有方向。如同自然中的线条，克制却稳固。",
    icon: AlignJustify
  }
];