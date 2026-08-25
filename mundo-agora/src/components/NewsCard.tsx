import { Link } from 'react-router-dom';
import { Clock, ExternalLink } from 'lucide-react';
import type { NewsArticle } from '../types';

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffH = Math.floor(diffMs / (1000 * 60 * 60));
  const diffD = Math.floor(diffH / 24);

  if (diffH < 1) return 'Agora mesmo';
  if (diffH < 24) return `Há ${diffH}h`;
  if (diffD === 1) return 'Ontem';
  return `Há ${diffD} dias`;
}

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'default' | 'featured' | 'compact';
}

export function NewsCard({ article, variant = 'default' }: NewsCardProps) {
  if (variant === 'featured') {
    return (
      <article className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
        <Link to={`/noticia/${article.id}`} className="block">
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="eager"
            />
          </div>
          <div className="p-5">
            <span className="inline-block px-2.5 py-0.5 bg-secondary/10 text-secondary text-xs font-semibold rounded-full mb-3">
              {article.category}
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 font-serif leading-tight group-hover:text-accent transition-colors">
              {article.title}
            </h2>
            <p className="mt-3 text-gray-600 line-clamp-2">{article.excerpt}</p>
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {timeAgo(article.publishedAt)}
              </span>
              <span>{article.sourceName}</span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="group flex gap-4 bg-white rounded-lg p-3 hover:bg-gray-50 transition">
        <Link to={`/noticia/${article.id}`} className="shrink-0">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-24 h-16 object-cover rounded-md group-hover:opacity-90 transition"
            loading="lazy"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/noticia/${article.id}`}>
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-accent transition">
              {article.title}
            </h3>
          </Link>
          <span className="text-xs text-gray-500 mt-1 block">{timeAgo(article.publishedAt)}</span>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
      <Link to={`/noticia/${article.id}`} className="block">
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-medium rounded mb-2">
            {article.category}
          </span>
          <h3 className="text-base font-bold text-gray-900 font-serif leading-snug group-hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="mt-2 text-sm text-gray-600 line-clamp-2">{article.excerpt}</p>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {timeAgo(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              {article.sourceName}
              <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
