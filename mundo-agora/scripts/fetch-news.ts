import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Script para buscar notícias de APIs externas.
 */

const NEWS_API_KEY = process.env.NEWS_API_KEY || '';
const DATA_PATH = resolve(__dirname, '../src/data/news.json');

const CATEGORIES_MAP = [
  { slug: 'mundo', query: 'world news' },
  { slug: 'tecnologia', query: 'technology' },
  { slug: 'economia', query: 'business economy' },
  { slug: 'esportes', query: 'sports' },
];

function generateId(category, index) {
  return `${category}-${String(index + 1).padStart(3, '0')}`;
}

function generateSummary(title, description) {
  const base = description || title;
  if (base.length > 200) {
    return base.slice(0, 200).trim() + '.';
  }
  return base;
}

function generateContent(title, description) {
  const base = description || title;
  const sentences = base.split('.').filter(s => s.trim().length > 10);

  let content = '';
  content += `${title}. ${sentences.slice(0, 2).join('. ')}.\n\n`;
  content += `Analistas acompanham de perto este desenvolvimento. ${sentences.slice(2, 4).join('. ') || 'A situação continua em evolução e novos detalhes devem ser divulgados nas próximas horas.'}.\n\n`;
  content += `O impacto desta notícia pode ser significativo para o setor envolvido. Especialistas recomendam acompanhamento contínuo das atualizações.`;

  return content;
}

async function fetchCategoryNews(category) {
  if (!NEWS_API_KEY) {
    console.log(`⚠️  Sem NEWS_API_KEY. Pulando busca para ${category.slug}.`);
    return [];
  }

  try {
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(category.query)}&language=en&sortBy=publishedAt&pageSize=5&apiKey=${NEWS_API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      console.error(`❌ Erro ao buscar ${category.slug}: ${response.status}`);
      return [];
    }

    const data = await response.json();

    if (data.status !== 'ok' || !data.articles) {
      console.error(`❌ Resposta inválida para ${category.slug}`);
      return [];
    }

    return data.articles.map((article, index) => ({
      id: generateId(category.slug, index),
      title: article.title,
      summary: generateSummary(article.title, article.description || ''),
      content: generateContent(article.title, article.description || ''),
      excerpt: (article.description || article.title).slice(0, 150) + '...',
      category: category.slug.charAt(0).toUpperCase() + category.slug.slice(1),
      categorySlug: category.slug,
      imageUrl: article.urlToImage || `https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=450&fit=crop`,
      sourceName: article.source.name,
      sourceUrl: article.url,
      author: article.author,
      publishedAt: article.publishedAt,
      updatedAt: article.publishedAt,
    }));
  } catch (error) {
    console.error(`❌ Erro na requisição para ${category.slug}:`, error);
    return [];
  }
}

async function main() {
  console.log('🚀 Iniciando coleta de notícias...');

  let existingData = { articles: [] };

  if (fs.existsSync(DATA_PATH)) {
    try {
      existingData = JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
      console.log(`📄 Dados existentes: ${existingData.articles.length} artigos`);
    } catch {
      console.log('⚠️  Arquivo corrompido, criando novo.');
    }
  }

  if (!NEWS_API_KEY) {
    console.log('\n⚠️  NEWS_API_KEY não configurada.');
    process.exit(0);
  }

  const allArticles = [];

  for (const cat of CATEGORIES_MAP) {
    console.log(`🔍 Buscando: ${cat.slug}...`);
    const articles = await fetchCategoryNews(cat);
    allArticles.push(...articles);
    console.log(`   ✓ ${articles.length} artigos encontrados`);
    await new Promise(r => setTimeout(r, 1000));
  }

  if (allArticles.length === 0) {
    console.log('\n⚠️  Nenhuma notícia nova. Mantendo dados existentes.\n');
    process.exit(0);
  }

  const merged = [...allArticles];
  for (const existing of existingData.articles) {
    if (!merged.find(a => a.title === existing.title)) {
      merged.push(existing);
    }
  }

  merged.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  const final = merged.slice(0, 50);

  fs.writeFileSync(DATA_PATH, JSON.stringify({ articles: final }, null, 2));
  console.log(`\n✅ ${final.length} artigos salvos!\n`);
}

main().catch(console.error);
