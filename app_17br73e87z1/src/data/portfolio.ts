// EXPORTS: IPersonalInfo, IProject, ISkill, IAward, PERSONAL_INFO, MOCK_PROJECTS, MOCK_SKILLS, MOCK_AWARDS

export interface IPersonalInfo {
  name: string;
  title: string;
  school: string;
  major: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  avatarUrl: string;
}

export interface IProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  tags: string[];
  role: string;
  period: string;
}

export interface ISkill {
  id: string;
  title: string;
  description: string;
  icon: string;
  tools: string[];
}

export interface IAward {
  id: string;
  title: string;
  issuer: string;
}

export const PERSONAL_INFO: IPersonalInfo = {
  name: '刘润泽',
  title: '视觉设计师 / AI设计师 / 品牌设计师',
  school: '日照职业技术大学',
  major: '市场营销',
  email: '1295289141@qq.com',
  phone: '19353823861',
  location: '山东省枣庄市',
  bio: '专注于视觉设计与品牌塑造，擅长将创意与技术融合，打造具有科技感与未来感的视觉体验。拥有丰富的赛事运营与团队管理经验，善于从0到1搭建品牌视觉体系，并用数据驱动设计决策。',
  avatarUrl: '',
};

export const MOCK_PROJECTS: IProject[] = [
  {
    id: '1',
    title: '电子竞技协会赛事运营',
    subtitle: '赛事品牌全案设计',
    description: '落地5场校级电竞赛事，负责品牌视觉系统、宣传海报与预热短视频制作。单场最高报名186人，直播80小时+，单场最高同时在线320余人。运营3个500人社群，月活跃度35%以上。',
    imageUrl: '/spark/app/app_17br73e87z1/runtime/api/v1/storage/object/bucket_aadko5b5nn2ci_static/static%2Faadko4y5rzkvq_ve_miaoda',
    tags: ['品牌设计', '海报设计', '视频剪辑', '社群运营'],
    role: '运营部负责人',
    period: '2025/09 - 至今',
  },
  {
    id: '2',
    title: '系部记者团宣传运营',
    subtitle: '内容生态与团队管理',
    description: '管理15人内容团队，产出推文60余篇，总阅读量5万+。产出活动实拍图2000余张、宣传短视频30余条。梳理标准化工作流程，团队整体效率提升30%。',
    imageUrl: '/spark/app/app_17br73e87z1/runtime/api/v1/storage/object/bucket_aadko5b5nn2ci_static/static%2Faadko4xleqcaq_ve_miaoda',
    tags: ['内容运营', '团队管理', '摄影', '流程优化'],
    role: '负责人',
    period: '2025/05 - 至今',
  },
  {
    id: '3',
    title: '品牌视觉设计项目',
    subtitle: '视觉系统与动态设计',
    description: '校园活动品牌视觉系统全案设计，包含赛事海报与宣传物料设计、短视频片头与动态视觉设计。建立统一的视觉规范，确保品牌在多渠道传播中的一致性。',
    imageUrl: '/spark/app/app_17br73e87z1/runtime/api/v1/storage/object/bucket_aadko5b5nn2ci_static/static%2Faadko4wwlcgii_ve_miaoda',
    tags: ['VI设计', '海报设计', '动态视觉', '品牌规范'],
    role: '主设计师',
    period: '2025',
  },
];

export const MOCK_SKILLS: ISkill[] = [
  {
    id: '1',
    title: '视觉设计',
    description: '精通品牌视觉系统设计、海报制作与图像处理，能够从品牌策略出发构建完整的视觉识别体系。',
    icon: 'palette',
    tools: ['Photoshop', 'Illustrator', 'Figma'],
  },
  {
    id: '2',
    title: 'AI 设计',
    description: '熟练运用 AI 工具进行创意生成与效率提升，将 AI 能力融入设计工作流，拓展创意边界。',
    icon: 'sparkles',
    tools: ['Midjourney', 'Stable Diffusion', 'AI 辅助设计'],
  },
  {
    id: '3',
    title: '视频剪辑',
    description: '擅长短视频剪辑与动态视觉制作，从脚本构思到后期剪辑全流程把控，打造高传播力内容。',
    icon: 'video',
    tools: ['剪映', 'Premiere Pro', 'After Effects', '达芬奇'],
  },
  {
    id: '4',
    title: '内容运营',
    description: '熟悉公众号图文排版与文案撰写，具备内容策划与数据复盘能力，用数据驱动内容优化。',
    icon: 'file-text',
    tools: ['秀米', '135编辑器', '文案撰写', 'Excel'],
  },
  {
    id: '5',
    title: '团队运营',
    description: '具备校园团队搭建、新人培训与活动统筹执行经验，擅长梳理标准化流程，提升团队效率。',
    icon: 'users',
    tools: ['团队管理', '活动策划', '流程梳理', '新人培训'],
  },
  {
    id: '6',
    title: '数据复盘',
    description: '熟练使用 Excel 进行数据整理统计与运营数据分析，通过数据洞察指导设计与运营决策。',
    icon: 'bar-chart',
    tools: ['Excel', '数据统计', '数据分析', '复盘报告'],
  },
];

export const MOCK_AWARDS: IAward[] = [
  { id: '1', title: '融媒体中心年度卓越之星', issuer: '校级' },
  { id: '2', title: '电子竞技赛事优秀裁判员', issuer: '校级' },
  { id: '3', title: '青马工程大学生骨干', issuer: '校级' },
  { id: '4', title: '春季运动会优秀工作者', issuer: '校级' },
];
