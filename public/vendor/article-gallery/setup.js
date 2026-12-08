(() => {
  const $ = window.jQuery;
  const zh = document.documentElement.lang.startsWith('zh');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const links = $('.article-image-link');
  $('.article-prose a:has(img)').attr('draggable', 'false');
  links.fancybox({
    lang: zh ? 'zh' : 'en',
    i18n: {
      zh: {
        CLOSE: '关闭', NEXT: '下一张', PREV: '上一张', ERROR: '图片加载失败，请稍后重试。',
        PLAY_START: '开始幻灯片', PLAY_STOP: '暂停幻灯片', FULL_SCREEN: '全屏',
        THUMBS: '缩略图', DOWNLOAD: '下载', SHARE: '分享', ZOOM: '缩放'
      }
    },
    image: { preload: false },
    animationDuration: reduced ? 0 : 300,
    transitionDuration: reduced ? 0 : 250,
    afterLoad(instance, slide) {
      const original = slide.opts.$orig;
      const image = original && original.find('img');
      if (slide.$image) slide.$image.attr({ draggable: 'false', alt: image?.attr('alt') || '' });
    },
    afterShow(instance) {
      instance.$refs.container.attr('aria-label', zh ? '图片浏览' : 'Image gallery');
    }
  });
})();
