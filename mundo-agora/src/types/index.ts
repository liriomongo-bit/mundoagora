export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  imageUrl: string;
  sourceName: string;
  sourceUrl: string;
  author: string | null;
  publishedAt: string;
  updatedAt: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
}
