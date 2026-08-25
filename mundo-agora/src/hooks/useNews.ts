import { useMemo } from 'react';
import newsData from '../data/news.json';
import type { NewsArticle } from '../types';

export function useAllNews(): NewsArticle[] {
  return useMemo(() => newsData.articles, []);
}

export function useNewsByCategory(categorySlug: string): NewsArticle[] {
  const all = useAllNews();
  return useMemo(
    () => all.filter((a) => a.categorySlug === categorySlug),
    [all, categorySlug]
  );
}

export function useNewsById(id: string): NewsArticle | undefined {
  const all = useAllNews();
  return useMemo(() => all.find((a) => a.id === id), [all, id]);
}

export function useLatestNews(limit = 6): NewsArticle[] {
  const all = useAllNews();
  return useMemo(
    () =>
      [...all]
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .slice(0, limit),
    [all, limit]
  );
}

export function useFeaturedNews(): NewsArticle | undefined {
  const latest = useLatestNews(1);
  return latest[0];
}

export function useRelatedNews(article: NewsArticle | null | undefined, limit = 3): NewsArticle[] {
  const all = useAllNews();
  return useMemo(() => {
    if (!article) return [];
    return all
      .filter((a) => a.categorySlug === article.categorySlug && a.id !== article.id)
      .slice(0, limit);
  }, [all, article, limit]);
}
