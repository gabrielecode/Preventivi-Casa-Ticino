import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const EXPECTED_ROUTES = [
  '/lugano',
  '/bellinzona',
  '/locarno',
  '/mendrisio',
  '/chiasso',
  '/chi-siamo',
  '/contatti',
  '/termini-di-servizio',
  '/per-installatori',
];

function escapeHtmlText(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function unescapeStringLiteral(raw, quote) {
  return raw
    .replace(new RegExp(`\\\\${quote}`, 'g'), quote)
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\\\/g, '\\');
}

function readSiteUrl() {
  const source = fs.readFileSync(path.join(ROOT_DIR, 'src/config.ts'), 'utf8');
  const match = source.match(
    /export\s+const\s+SITE_URL\s*=\s*(['"`])((?:\\.|(?!\1)[\s\S])*)\1/
  );
  if (!match) {
    throw new Error('Impossibile estrarre SITE_URL da src/config.ts');
  }
  return unescapeStringLiteral(match[2], match[1]).replace(/\/+$/, '');
}

function readCityRoutes() {
  const source = fs.readFileSync(path.join(ROOT_DIR, 'src/data/localPagesData.ts'), 'utf8');
  const marker = 'export const TICINO_CITIES';
  const startIdx = source.indexOf(marker);
  if (startIdx === -1) {
    throw new Error('Impossibile trovare TICINO_CITIES in src/data/localPagesData.ts');
  }

  const citiesSlice = source.slice(startIdx);
  const routes = new Map();

  const cityRegex =
    /slug:\s*(['"])([a-z0-9-]+)\1[\s\S]*?metaTitle:\s*(['"])((?:\\.|(?!\3)[\s\S])*)\3[\s\S]*?metaDescription:\s*(['"])((?:\\.|(?!\5)[\s\S])*)\5/g;

  for (const match of citiesSlice.matchAll(cityRegex)) {
    const slug = match[2];
    const title = unescapeStringLiteral(match[4], match[3]);
    const description = unescapeStringLiteral(match[6], match[5]);
    routes.set(`/${slug}`, { title, description });
  }

  return routes;
}

function readStaticRoutesFromApp() {
  const source = fs.readFileSync(path.join(ROOT_DIR, 'src/App.tsx'), 'utf8');
  const routes = new Map();

  const routeRegex =
    /currentPath\s*===\s*(['"])(\/[a-z0-9-]+)\1\)\s*\{\s*nextTitle\s*=\s*(['"])((?:\\.|(?!\3)[\s\S])*)\3;\s*nextDescription\s*=\s*(['"])((?:\\.|(?!\5)[\s\S])*)\5;/g;

  for (const match of source.matchAll(routeRegex)) {
    const routePath = match[2];
    const title = unescapeStringLiteral(match[4], match[3]);
    const description = unescapeStringLiteral(match[6], match[5]);
    routes.set(routePath, { title, description });
  }

  return routes;
}

function replaceMetaTag(html, regex, replacement, label, route) {
  if (!regex.test(html)) {
    throw new Error(`Tag non trovato (${label}) per la rotta ${route}`);
  }
  return html.replace(regex, replacement);
}

function buildRouteHtml(baseHtml, { title, description, url, route }) {
  let output = baseHtml;

  output = replaceMetaTag(
    output,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(title)}</title>`,
    'title',
    route
  );

  output = replaceMetaTag(
    output,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`,
    'meta description',
    route
  );

  output = replaceMetaTag(
    output,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(url)}" />`,
    'canonical',
    route
  );

  output = replaceMetaTag(
    output,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`,
    'og:title',
    route
  );

  output = replaceMetaTag(
    output,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`,
    'og:description',
    route
  );

  output = replaceMetaTag(
    output,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(url)}" />`,
    'og:url',
    route
  );

  return output;
}

function main() {
  const baseHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error('dist/index.html non trovato. Esegui prima vite build.');
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
  const siteUrl = readSiteUrl();
  const cityRoutes = readCityRoutes();
  const staticRoutes = readStaticRoutesFromApp();
  const allRoutes = new Map([...cityRoutes, ...staticRoutes]);

  for (const route of EXPECTED_ROUTES) {
    const meta = allRoutes.get(route);
    if (!meta) {
      throw new Error(`Metadati mancanti per la rotta ${route}`);
    }

    const pageUrl = `${siteUrl}${route}`;
    const routeHtml = buildRouteHtml(baseHtml, {
      title: meta.title,
      description: meta.description,
      url: pageUrl,
      route,
    });

    const routeSlug = route.replace(/^\/+/, '');
    const outDir = path.join(DIST_DIR, routeSlug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), routeHtml, 'utf8');
    console.log(`Prerendered ${path.relative(ROOT_DIR, path.join(outDir, 'index.html'))}`);
  }
}

main();
