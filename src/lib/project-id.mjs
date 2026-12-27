/** Preserve existing URL anchors and give non-Latin names a URL-safe fallback. */
export function projectId(name) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  return slug || 'u-' + Array.from(name, char => char.codePointAt(0).toString(16)).join('-');
}
