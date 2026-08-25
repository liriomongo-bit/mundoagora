import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Newspaper } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { NewsCard } from '../components/NewsCard';
import { AdSlot } from '../components/AdSlot';
import { CATEGORIES, AD_SLOTS } from '../config/site';
import { useNewsByCategory } from '../hooks/useNews';

export default function Category() {
  const { slug } = useParams<{ slug: string }>();
  const category = CATEGORIES.find((c) => c.slug === slug);
  const articles = useNewsByCategory(slug || '');

  if (!category) {
    return (
      <>
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Categoria não encontrada</h1>
          <Link to="/" className="text-accent hover:underline mt-4 inline-block">
            Voltar para o início
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SEO
        title={category.name}
        description={category.description}
        pathname={`/categoria/${category.slug}`}
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-accent">Início</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{category.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-accent mb-4"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif flex items-center gap-3">
            <Newspaper className="w-8 h-8 text-accent" />
            {category.name}
          </h1>
          <p className="text-gray-600 mt-2 max-w-2xl">{category.description}</p>
        </div>

        {/* Ad */}
        <AdSlot slotId={AD_SLOTS.feed} className="mb-8" format="auto" />

        {/* Articles Grid */}
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Nenhuma notícia encontrada nesta categoria.</p>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
