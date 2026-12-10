import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import { DEFAULT_LOCALE, getDictionary, localeMeta, type Locale } from '../i18n';

const MIN_SKELETON = 320;

/** Reveal article images once they settle, clearing the server-rendered skeleton. */
export function initArticleImages() {
  const startedAt = performance.now();
  for (const image of document.querySelectorAll<HTMLImageElement>('.article-image-frame > img')) {
    const frame = image.parentElement!;
    let settled = false;
    const settle = () => {
      if (settled) return;
      settled = true;
      image.removeEventListener('load', settle);
      image.removeEventListener('error', settle);
      // Keep the skeleton briefly visible even when a local image loads instantly.
      const remaining = MIN_SKELETON - (performance.now() - startedAt);
      const reveal = () => {
        delete frame.dataset.loading;
        frame.classList.add('is-loaded');
      };
      if (remaining > 0) setTimeout(reveal, remaining);
      else reveal();
    };
    if (image.complete) { settle(); continue; }
    frame.dataset.loading = '';
    image.addEventListener('load', settle);
    image.addEventListener('error', settle);
  }

  initArticleGallery();
}

function initArticleGallery() {
  const links = document.querySelectorAll('.article-image-link[data-fancybox]');
  if (links.length === 0) return;

  // Avoid duplicate bindings when the module is evaluated more than once.
  const win = window as Window & { __articleFancyboxBound?: boolean };
  if (win.__articleFancyboxBound) return;
  win.__articleFancyboxBound = true;

  const lang = (Object.keys(localeMeta) as Locale[]).find(
    id => localeMeta[id].htmlLang === document.documentElement.lang,
  ) ?? DEFAULT_LOCALE;
  const gallery = getDictionary(lang).gallery;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  Fancybox.bind('[data-fancybox="gallery"]', {
    wheel: "close",
    l10n: {
      CLOSE: gallery.close,
      NEXT: gallery.next,
      PREV: gallery.prev,
      MODAL: gallery.modal,
      ERROR: gallery.error,
      IMAGE_ERROR: gallery.imageError,
      ELEMENT_NOT_FOUND: gallery.elementNotFound,
      IFRAME_ERROR: gallery.iframeError,
      ITERATE_ZOOM: gallery.iterateZoom,
      TOGGLE_THUMBS: gallery.toggleThumbs,
      TOGGLE_SLIDESHOW: gallery.toggleSlideshow,
      TOGGLE_FULLSCREEN: gallery.toggleFullscreen,
      DOWNLOAD: gallery.download,
    },
    Carousel: {
      Lazyload: {
        preload: 0,
      },
      Thumbs: false,
    },
    ...(reduced ? { showClass: false, hideClass: false } : {}),
    on: {
      ready: (fancybox) => {
        fancybox.getContainer()?.setAttribute('aria-label', gallery.label);
      },
    },
  });
}
