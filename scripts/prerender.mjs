import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

async function runPrerender() {
  const distIndexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    throw new Error('dist/index.html not found. Run `vite build` before prerendering.');
  }

  const template = fs.readFileSync(distIndexPath, 'utf-8');

  const vite = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const { renderRoute, SEO_ROUTES, SITE_URL } = await vite.ssrLoadModule('/src/entry-server.jsx');
    const today = new Date().toISOString().split('T')[0];

    for (const route of SEO_ROUTES) {
      const { appHtml, seoHead } = renderRoute(route.path);

      // Callback form prevents JavaScript String.replace from interpreting '$$' as '$'
      let pageHtml = template
        .replace(/<!--SEO_START-->[\s\S]*?<!--SEO_END-->/, () => seoHead)
        .replace('<!--APP_HTML-->', () => appHtml);

      if (route.path === '/') {
        fs.writeFileSync(distIndexPath, pageHtml, 'utf-8');
        console.log(`✅ Prerendered / -> dist/index.html (${(pageHtml.length / 1024).toFixed(1)} KB)`);
      } else {
        const slug = route.path.replace(/^\/|\/$/g, '');
        const routeDir = path.join(distDir, slug);
        fs.mkdirSync(routeDir, { recursive: true });
        const outFile = path.join(routeDir, 'index.html');
        fs.writeFileSync(outFile, pageHtml, 'utf-8');
        console.log(`✅ Prerendered ${route.path} -> dist/${slug}/index.html (${(pageHtml.length / 1024).toFixed(1)} KB)`);
      }
    }

    const sitemapEntries = SEO_ROUTES.map((r) => {
      const loc = `${SITE_URL}${r.path}`;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>${
      r.id === 'home'
        ? `
    <image:image>
      <image:loc>${SITE_URL}/htm-banner.jpg</image:loc>
      <image:title>HTM AI Automation — AI Automation Agency</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/htm-logo-512.png</image:loc>
      <image:title>HTM AI Automation Logo</image:title>
    </image:image>`
        : ''
    }
  </url>`;
    }).join('\n');

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${sitemapEntries}
</urlset>
`;

    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    console.log(`✅ Generated sitemap.xml with ${SEO_ROUTES.length} canonical URLs -> dist/sitemap.xml & public/sitemap.xml`);
  } finally {
    await vite.close();
  }
}

runPrerender().catch((err) => {
  console.error('❌ Prerender failed:', err);
  process.exit(1);
});
