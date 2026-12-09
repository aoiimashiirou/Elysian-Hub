export interface SearchableItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  route: string;
  keywords?: string;
}

export function searchDirectory(
  query: string,
  items: SearchableItem[],
  limit: number = 12
): SearchableItem[] {
  const clean = query.trim().toLowerCase();
  if (!clean) {
    return items.slice(0, limit);
  }
  const scored = items
    .map((item) => {
      const title = item.title.toLowerCase();
      const subtitle = item.subtitle.toLowerCase();
      const category = item.category.toLowerCase();
      const keywords = (item.keywords ?? '').toLowerCase();

      let score = 0;
      if (title === clean) score = 100;
      else if (title.startsWith(clean)) score = 80;
      else if (title.includes(clean)) score = 60;
      else if (category.includes(clean) || subtitle.includes(clean)) score = 35;
      else if (keywords.includes(clean)) score = 20;

      return { item, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));

  return scored.slice(0, limit).map((x) => x.item);
}
