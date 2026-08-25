export const SITE = {
  name: 'Mundo Agora',
  url: 'https://noticiagora.netlify.app',
  description: 'As principais notícias do mundo, tecnologia, economia e esportes. Atualizado diariamente com análises e resumos exclusivos.',
  language: 'pt-BR',
  author: 'Mundo Agora',
  email: 'contato@noticiagora.netlify.app',
  adsenseClientId: 'ca-pub-0000000000000000', // ← SUBSTITUA PELO SEU ID DO ADSENSE
  social: {
    twitter: '@mundoagora',
    facebook: 'mundoagora',
  },
} as const;

export const CATEGORIES = [
  { id: 'mundo', name: 'Mundo', slug: 'mundo', description: 'Notícias internacionais, geopolítica e eventos globais.' },
  { id: 'tecnologia', name: 'Tecnologia', slug: 'tecnologia', description: 'Inovação, gadgets, inteligência artificial e startups.' },
  { id: 'economia', name: 'Economia', slug: 'economia', description: 'Mercados financeiros, negócios e política econômica.' },
  { id: 'esportes', name: 'Esportes', slug: 'esportes', description: 'Futebol, olimpíadas, F1 e todas as modalidades esportivas.' },
] as const;

export type CategorySlug = typeof CATEGORIES[number]['slug'];

export const AD_SLOTS = {
  header: 'ad-header',
  feed: 'ad-feed',
  sidebar: 'ad-sidebar',
  article: 'ad-article',
} as const;
