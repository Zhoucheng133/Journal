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
}
