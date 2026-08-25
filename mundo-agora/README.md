# 🌍 Mundo Agora — Portal de Notícias Automático

Portal de notícias estático com atualização automática via GitHub Actions, otimizado para SEO e pronto para monetização com Google AdSense.

---

## ✨ Funcionalidades

- ✅ **Notícias automáticas** — Busca diária de manchetes via NewsAPI durante o build
- ✅ **100% estático** — Publica em qualquer hospedagem gratuita (Netlify, Vercel, GitHub Pages)
- ✅ **SEO completo** — Meta tags, Open Graph, Twitter Cards, JSON-LD, sitemap.xml, robots.txt
- ✅ **4 slots de anúncio** — Prontos para Google AdSense
- ✅ **Páginas obrigatórias** — Sobre e Política de Privacidade (exigidas pelo AdSense)
- ✅ **Design responsivo** — Funciona em desktop, tablet e mobile
- ✅ **4 categorias** — Mundo, Tecnologia, Economia, Esportes

---

## 🚀 Como publicar

### Passo 1: Configurar o site

Edite o arquivo `src/config/site.ts` e substitua:

```ts
url: 'https://SEU-DOMINIO-AQUI.com',           // ← Seu domínio
adsenseClientId: 'ca-pub-0000000000000000',    // ← Seu ID do AdSense
email: 'contato@SEU-DOMINIO-AQUI.com',         // ← Seu e-mail
```

### Passo 2: Obter chave da NewsAPI (opcional, mas recomendado)

1. Acesse [newsapi.org](https://newsapi.org)
2. Crie uma conta gratuita (100 requisições/dia)
3. Copie sua API Key

### Passo 3: Publicar no GitHub + Netlify (Recomendado)

#### 3.1 Criar repositório no GitHub
```bash
git init
git add .
git commit -m "Primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/mundo-agora.git
git push -u origin main
```

#### 3.2 Configurar GitHub Actions
No repositório, vá em **Settings → Secrets and variables → Actions** e adicione:
- `NEWS_API_KEY` = sua chave do NewsAPI

#### 3.3 Configurar deploy no Netlify
1. Acesse [netlify.com](https://netlify.com) e crie uma conta
2. Clique em **"Add new site" → "Import an existing project"**
3. Conecte seu repositório do GitHub
4. Em **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Adicione a variável de ambiente `NEWS_API_KEY`
6. Clique em **Deploy**

> 💡 **Dica:** Para build automático diário, configure o GitHub Actions (veja `.github/workflows/daily-build.yml`)

---

## 💰 Como ativar o Google AdSense

1. Acesse [adsense.google.com](https://adsense.google.com)
2. Crie uma conta e adicione seu domínio
3. Quando aprovado, copie seu **ID de editor** (ex: `ca-pub-1234567890123456`)
4. Cole no arquivo `src/config/site.ts`:
   ```ts
   adsenseClientId: 'ca-pub-1234567890123456',
   ```
5. Substitua também no `public/ads.txt`:
   ```
   google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
   ```
6. Faça um novo deploy

> ⚠️ **Importante:** O Google AdSense exige:
> - Domínio próprio (não aceita bem subdomínios gratuitos)
> - Conteúdo original (nossos resumos atendem isso)
> - Páginas Sobre e Privacidade (já incluídas)
> - Tráfego real e conteúdo atualizado regularmente

---

## 📁 Estrutura do projeto

```
mundo-agora/
├── .github/workflows/     # GitHub Actions (build automático)
├── public/                # Arquivos estáticos
│   ├── robots.txt
│   ├── ads.txt           # Obrigatório para AdSense
│   └── favicon.svg
├── scripts/
│   ├── fetch-news.ts     # Busca notícias da API
│   └── generate-sitemap.ts # Gera sitemap.xml
├── src/
│   ├── components/        # Header, Footer, NewsCard, AdSlot, SEO
│   ├── pages/             # Home, Category, Article, About, Privacy
│   ├── hooks/             # useNews (gerenciamento de dados)
│   ├── config/            # Configurações do site
│   ├── data/
│   │   └── news.json      # Banco de dados de notícias
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

---

## 🔄 Como funciona a automação

1. **GitHub Actions** roda todo dia às 6h da manhã (UTC)
2. O script `fetch-news.ts` busca notícias da NewsAPI
3. Gera resumos originais (evita conteúdo duplicado)
4. Salva em `src/data/news.json`
5. O Vite faz o build estático com as novas notícias
6. O `generate-sitemap.ts` cria o `sitemap.xml` atualizado
7. O site é deployado automaticamente

---

## 🛠️ Desenvolvimento local

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

---

## 📋 Checklist antes de solicitar AdSense

- [ ] Domínio próprio configurado
- [ ] Páginas `/sobre` e `/privacidade` acessíveis
- [ ] `ads.txt` com ID correto
- [ ] Conteúdo original publicado (mínimo 20-30 artigos)
- [ ] Site com bom design e navegação clara
- [ ] Tráfego real começando a chegar

---

## 📄 Licença

Este projeto é fornecido como template educacional. O conteúdo das notícias é baseado em fontes externas e deve ser usado de acordo com os termos de cada fonte.

---

**Feito com ❤️ para informar o mundo.**
