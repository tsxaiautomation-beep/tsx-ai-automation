import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { SEO_ROUTES, LEGACY_REDIRECTS, getRouteConfig, buildSchemaGraph, SITE_URL } from './data/seoPages.js';

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export { SEO_ROUTES, LEGACY_REDIRECTS, SITE_URL };

export function renderRoute(pathname = '/') {
  const route = getRouteConfig(pathname);
  const appHtml = renderToString(<App initialPath={route.path} />);
  const schemaJson = JSON.stringify(buildSchemaGraph(route.path)).replace(/</g, '\\u003c');
  const canonicalUrl = `${SITE_URL}${route.path}`;

  const today = new Date().toISOString().split('T')[0];

  const seoHead = `
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="en" href="${canonicalUrl}" />
  <link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />
  <title>${escapeAttr(route.title)}</title>
  <meta name="description" content="${escapeAttr(route.description)}" />
  <meta name="keywords" content="${escapeAttr(route.keywords)}" />

  <!-- Open Graph / Social -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="HTM AI Automation" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:title" content="${escapeAttr(route.title)}" />
  <meta property="og:description" content="${escapeAttr(route.description)}" />
  <meta property="og:image" content="${SITE_URL}/htm-banner.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="HTM AI Automation — AI Automation Agency" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:locale:alternate" content="en_GB" />
  <meta property="og:locale:alternate" content="en_CA" />
  <meta property="og:locale:alternate" content="en_AE" />
  <meta property="article:modified_time" content="${today}" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="${canonicalUrl}" />
  <meta name="twitter:title" content="${escapeAttr(route.title)}" />
  <meta name="twitter:description" content="${escapeAttr(route.description)}" />
  <meta name="twitter:image" content="${SITE_URL}/htm-banner.jpg" />

  <!-- Structured Data Schema.org JSON-LD -->
  <script id="seo-schema" type="application/ld+json">${schemaJson}</script>`.trim();

  return { appHtml, seoHead, route };
}
