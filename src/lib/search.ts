export interface SearchEntry {
  title: string;
  group: string;
  description: string;
  body: string;
  href: string;
}

export function searchEntries(entries: SearchEntry[], query: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return entries.slice(0, 5);

  const matches = [];
  for (const entry of entries) {
    const title = entry.title.toLowerCase();
    const group = entry.group.toLowerCase();
    const description = entry.description.toLowerCase();
    const body = entry.body.toLowerCase();
    let score = 0;
    for (const word of words) {
      if (title === word) score += 20;
      else if (title.includes(word)) score += 10;
      else if (group.includes(word)) score += 5;
      else if (description.includes(word)) score += 3;
      else if (body.includes(word)) score += 1;
      else {
        score = 0;
        break;
      }
    }
    if (score) matches.push({ entry, score });
  }
  return matches.sort((a, b) => b.score - a.score).map(({ entry }) => entry);
}

export function excerpt(entry: SearchEntry, query: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const text = entry.body.toLowerCase();
  const positions = words.map(word => text.indexOf(word)).filter(position => position >= 0);
  if (!positions.length) return entry.description;
  const start = Math.max(0, Math.min(...positions) - 25);
  const end = start + 115;
  return (start > 0 ? '…' : '') + entry.body.slice(start, end) + (end < entry.body.length ? '…' : '');
}
