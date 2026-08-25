import fs from 'fs';
import path from 'path';

/**
 * Gera sitemap.xml estaticamente durante o build.
 * Salva em public/ para ser copiado pelo Vite para dist/
 */

const PUBLIC_DIR = path.resolve(__dirname, '../public');
const DATA_PATH = path.resolve(__dirname, '../src/data/news.json');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');

// Lê os dados diretamente do JSON
const newsData = JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));

// Configurações do site (duplicadas aqui para evitar import TS)
const SITE_URL = 'https://SEU-DOMINIO-AQUI.com';
const CATEGORIES = [
  { slug: 'mundo' },
  { slug: 'tecnologia' },
  { slug: 'economia' },
  { slug: 'esportes' },
];

function formatDate(dateStr: string): string {
  return new Date(dateStr).toISOString().split('T')[0];
}

function generateSitemap(): string {
  const today = formatDate(new Date().toISOString());

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  // Página inicial
  xml += `  <url>\n`;
  xml += `    <loc>${SITE_URL}/</loc>\n`;
  xml += `    <lastmod>${today}</lastmod>\n`;
  xml += `    <changefreq>daily</changefreq>\n`;
  xml += `    <priority>1.0</priority>\n`;
  xml += `  </url>\n`;

  // Páginas institucionais
  const staticPages = ['/sobre', '/privacidade'];
  for (const page of staticPages) {
    xml += `  <url>\n`;
    xml += `    <loc>${SITE_URL}${page}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.5</priority>\n`;
    xml += `  </url>\n`;
  }

  // Categorias
  for (const cat of CATEGORIES) {
    xml += `  <url>\n`;
    xml += `    <loc>${SITE_URL}/categoria/${cat.slug}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>0.8</priority>\n`;
    xml += `  </url>\n`;
  }

  // Notícias
  for (const article of newsData.articles) {
    xml += `  <url>\n`;
    xml += `    <loc>${SITE_URL}/noticia/${article.id}</loc>\n`;
    xml += `    <lastmod>${formatDate(article.updatedAt)}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.7</priority>\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;
  return xml;
}

function main() {
  console.log('🗺️  Gerando sitemap.xml...');

  const sitemap = generateSitemap();
  fs.writeFileSync(SITEMAP_PATH, sitemap);

  console.log(`✅ Sitemap gerado: ${SITEMAP_PATH}`);
  console.log(`   ${newsData.articles.length} notícias incluídas`);
}

main();
