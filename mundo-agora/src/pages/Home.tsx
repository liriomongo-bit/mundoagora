import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { NewsCard } from '../components/NewsCard';
import { AdSlot } from '../components/AdSlot';
import { CATEGORIES, AD_SLOTS } from '../config/site';
import { useFeaturedNews, useLatestNews, useAllNews } from '../hooks/useNews';

export default function Home() {
  const featured = useFeaturedNews();
  const latest = useLatestNews(6);
  const allNews = useAllNews();

  // Prepara as notícias por categoria ANTES do render
  const newsByCategory = CATEGORIES.map((cat) => ({
    ...cat,
    articles: allNews.filter((a) => a.categorySlug === cat.slug).slice(0, 3),
  }));

  return (
    <>
      <SEO />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Ad Header */}
        <AdSlot slotId={AD_SLOTS.header} className="mb-8" format="horizontal" />

        {/* Featured Section */}
        {featured && (
          <section className="mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <NewsCard article={featured} variant="featured" />
              </div>
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  Mais Lidas
                </h2>
                {latest.slice(1, 5).map((article) => (
                  <NewsCard key={article.id} article={article} variant="compact" />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Ad Feed */}
        <AdSlot slotId={AD_SLOTS.feed} className="my-8" format="auto" />

        {/* Categories Grid */}
        {newsByCategory.map((cat) => {
          if (cat.articles.length === 0) return null;

          return (
            <section key={cat.slug} className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 font-serif">{cat.name}</h2>
                  <p className="text-sm text-gray-500 mt-1">{cat.description}</p>
                </div>
                <Link
                  to={`/categoria/${cat.slug}`}
                  className="flex items-center gap-1 text-accent hover:underline text-sm font-medium"
                >
                  Ver todas <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.articles.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <Footer />
    </>
  );
}
