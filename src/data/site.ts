export type Language = 'zh' | 'en';

export const sections = [
  { id: 'docs', zh: '开发文档', en: 'Dev notes' },
  { id: 'travel', zh: '游记', en: 'Travel' },
  { id: 'projects', zh: '开发项目', en: 'Projects' },
  { id: 'sponsor', zh: '赞助', en: 'Sponsor' },
] as const;

export const github = 'https://github.com/Zhoucheng133/Journal';

export const icpFilingNumber: string = '苏ICP备2026075704号';
