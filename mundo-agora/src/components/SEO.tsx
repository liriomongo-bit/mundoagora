import { Helmet } from 'react-helmet-async';
import { SITE } from '../config/site';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  pathname?: string;
  type?: 'website' | 'article';
  publishedAt?: string;
  updatedAt?: string;
  author?: string;
}

export function SEO({
  title,
  description,
  image,
  pathname = '',
  type = 'website',
  publishedAt,
  updatedAt,
  author,
}: SEOProps) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} — Notícias do Mundo em Tempo Real`;
  const fullDescription = description || SITE.description;
  const url = `${SITE.url}${pathname}`;
  const ogImage = image || `${SITE.url}/og-image.jpg`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={SITE.name} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Article specific */}
      {type === 'article' && publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {type === 'article' && updatedAt && (
        <meta property="article:modified_time" content={updatedAt} />
      )}
      {type === 'article' && author && (
        <meta property="article:author" content={author} />
      )}
    </Helmet>
  );
}
