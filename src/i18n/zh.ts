/**
 * Chinese dictionary — the source of truth for every UI string.
 * `en.ts` must match this shape; adding a language means adding another
 * `satisfies Dictionary` file.
 */
export const zh = {
  common: {
    home: '首页',
    breadcrumb: '当前位置',
    backToTop: '回到顶部',
  },
  nav: {
    home: '首页',
    about: '关于',
  },
  layout: {
    skip: '跳至正文',
    mainNav: '主导航',
    navMenu: '导航菜单',
    metaDescription: 'ZhouC 的个人手记，收录开发笔记、旅行见闻与开源项目。',
  },
  preferences: {
    language: '语言',
    theme: '外观',
    light: '浅色',
    dark: '深色',
    auto: '跟随系统',
  },
  search: {
    siteLabel: '站内搜索',
    trigger: '搜索',
    placeholder: '搜索文章、分类和项目…',
    close: '关闭搜索',
    results: '搜索结果',
    help: {
      navigate: '选择',
      open: '打开',
      close: '关闭',
    },
    resultsCount: (count: number) => `找到 ${count} 条结果`,
    quickNav: '快捷导航',
    loading: '正在加载搜索索引…',
    loadError: '加载失败，请关闭并重新打开搜索重试。',
  },
  home: {
    heroTitle: '开发与旅行手记',
    intro: '👋 嗨！欢迎来到我的网站。我会在这里整理开发笔记，分享独立项目，也记录一路上的风景。',
    startReading: '开始阅读',
    socialLinks: '社交链接',
    exploreJournal: '内容索引',
    quickReferences: '常用文档',
    allNotes: '全部文档',
    fromTheRoad: '旅途片段',
    allTravels: '全部游记',
    cards: {
      docsNote: '从框架到工具的实践笔记',
      docsMeta: (count: number) => `${count} 篇笔记`,
      travelNote: '用文字和照片记录旅途',
      travelMeta: (count: number) => `${count} 个目的地`,
      projectsNote: '自己动手做的应用与工具',
      projectsMeta: (count: number) => `${count} 个项目`,
      sponsorNote: '请我喝杯咖啡，支持创作',
      sponsorMeta: '支持作者',
    },
  },
  archive: {
    docsTitle: '开发文档',
    travelTitle: '游记',
    other: '其他',
    entryCount: (count: number) => `${count} 篇`,
    destinationsHeading: '个目的地',
    destinationsCount: (count: number) => `${count} 个目的地`,
    categoriesHeading: '个分类',
  },
  reader: {
    toc: '本文目录',
    moreInCategory: '同分类文章',
    previous: '上一篇',
    next: '下一篇',
  },
  projects: {
    intro: '开源应用、服务与实用脚本。',
    application: '应用',
    service: '服务',
    script: '脚本',
    deprecated: '已弃用',
    all: '全部平台',
    d: '桌面端',
    m: '移动端',
    s: '服务器',
    platform: '平台',
    categories: '项目分类',
    search: '按名称、描述或框架搜索',
    components: '子组件',
    language: '支持语言',
    noResults: '没有匹配的项目。',
    reset: '清除筛选',
    total: '个项目',
  },
  sponsor: {
    intro: '如果这里的文章或开源项目帮到了你，可以请我喝杯咖啡。',
    card: '信用卡',
    cardInfo: '通过 Buy Me a Coffee 使用信用卡赞助。',
    scan: '微信与支付宝',
    scanInfo: '打开微信或支付宝，扫描对应的收款码。',
    qrAlt: '微信和支付宝赞助收款码',
    enlarge: '查看原图',
  },
  searchIndex: {
    pages: {
      docs: '开发文档',
      travel: '游记',
      projects: '开发项目',
      sponsor: '赞助',
      about: '关于',
    },
    groupPage: '页面',
    sponsorKeywords: 'Buy Me a Coffee WeChat Pay Alipay credit card 微信 支付宝 信用卡 donate',
  },
  about: {
    title: '关于',
  },
  media: {
    illustrationAlt: '文中插图',
    viewFullSize: '查看原图',
  },
  codeCopy: {
    copy: '复制代码',
    copied: '已复制',
    failed: '复制失败',
    text: '复制',
  },
  translationNote: {
    machine: '机器翻译',
    readOriginal: '阅读中文原文',
  },
};

export type Dictionary = typeof zh;
