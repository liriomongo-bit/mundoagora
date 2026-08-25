import { useParams, Link } from 'react-router-dom';
import { Clock, User, ExternalLink, Share2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { NewsCard } from '../components/NewsCard';
import { AdSlot } from '../components/AdSlot';
import { CATEGORIES, AD_SLOTS, SITE } from '../config/site';
import { useNewsById, useRelatedNews } from '../hooks/useNews';

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function addJsonLd(article: ReturnType<typeof useNewsById>) {
  if (!article) return '';
  const category = CATEGORIES.find((c) => c.slug === article.categorySlug);
  const json = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    image: article.imageUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Person',
      name: article.author || SITE.name,
    },
    publisher: {
      '@type': 'NewsMediaOrganization',
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/favicon.svg`,
      },
    },
    articleSection: category?.name || 'Notícias',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE.url}/noticia/${article.id}`,
    },
  };
  return JSON.stringify(json);
}

export default function Article() {
  const { id } = useParams<{ id: string }>();
  const article = useNewsById(id || '');
  const related = useRelatedNews(article, 3);

  if (!article) {
    return (
      <>
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Notícia não encontrada</h1>
          <Link to="/" className="text-accent hover:underline mt-4 inline-block">
            Voltar para o início
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const paragraphs = article.content.split('\n\n');

  return (
    <>
      <SEO
        title={article.title}
        description={article.excerpt}
        image={article.imageUrl}
        pathname={`/noticia/${article.id}`}
        type="article"
        publishedAt={article.publishedAt}
        updatedAt={article.updatedAt}
        author={article.author || undefined}
      />
      <script type="application/ld+json">{addJsonLd(article)}</script>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-accent">Início</Link>
          <span>/</span>
          <Link to={`/categoria/${article.categorySlug}`} className="hover:text-accent">
            {article.category}
          </Link>
          <span>/</span>
          <span className="text-gray-900 truncate max-w-[200px]">{article.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <article className="lg:col-span-2">
            <Link
              to={`/categoria/${article.categorySlug}`}
              className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4"
            >
              {article.category}
            </Link>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {formatDate(article.publishedAt)}
              </span>
              {article.author && (
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {article.author}
                </span>
              )}
              <span>Fonte: {article.sourceName}</span>
            </div>

            {/* Hero Image */}
            <div className="mt-6 rounded-xl overflow-hidden shadow-lg">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full aspect-[16/9] object-cover"
              />
            </div>

            {/* Ad dentro do artigo */}
            <AdSlot slotId={AD_SLOTS.article} className="my-8" format="rectangle" />

            {/* Content */}
            <div className="prose-custom mt-6">
              <p className="text-xl text-gray-700 font-medium leading-relaxed border-l-4 border-accent pl-4">
                {article.summary}
              </p>
              {paragraphs.map((para, idx) => (
                <p key={idx} className="mt-4 text-gray-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {/* Source Link */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-600">
                Esta notícia é um resumo baseado em informações de{' '}
                <strong>{article.sourceName}</strong>. Leia a matéria completa na fonte original:
              </p>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 mt-2 text-accent hover:underline font-medium"
              >
                <ExternalLink className="w-4 h-4" />
                Ler matéria original
              </a>
            </div>

            {/* Share */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-sm text-gray-500">Compartilhar:</span>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: article.title,
                      text: article.excerpt,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copiado!');
                  }
                }}
                className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                aria-label="Compartilhar"
              >
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-8">
            <AdSlot slotId={AD_SLOTS.sidebar} className="sticky top-24" format="vertical" />

            {related.length > 0 && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 font-serif">
                  Relacionadas
                </h3>
                <div className="space-y-3">
                  {related.map((r) => (
                    <NewsCard key={r.id} article={r} variant="compact" />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
