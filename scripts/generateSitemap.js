// scripts/generateSitemap.js
import { promises as fs } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Import your routes (you may need to adjust this based on your build setup)
const ROUTES = {
  DASHBOARD: '/',
  DATA_SOURCES: '/data-sources',
  DATA_SOURCES_NEW: '/data-sources/new',
  ETL_JOBS: '/etl-jobs',
  RECONCILIATION: '/reconciliation',
  RECONCILIATION_TYPE_SELECT: '/reconciliation/select-type',
  RECONCILIATION_CREATE: '/reconciliation/create',
  REPORTS: '/reports',
  RULES_ENGINE: '/rules-engine',
  MONITORING: '/monitoring',
  USER_MANAGEMENT: '/users',
  SETTINGS: '/settings',
  WELCOME: '/welcome',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
};

async function generateSitemap() {
  const baseUrl = process.env.VITE_BASE_URL || 'https://refinepoint.com';
  const today = new Date().toISOString().split('T')[0];
  
  const staticRoutes = [
    { route: ROUTES.DASHBOARD, priority: 1.0, changefreq: 'daily' },
    { route: ROUTES.DATA_SOURCES, priority: 0.8, changefreq: 'weekly' },
    { route: ROUTES.DATA_SOURCES_NEW, priority: 0.7, changefreq: 'monthly' },
    { route: ROUTES.ETL_JOBS, priority: 0.8, changefreq: 'weekly' },
    { route: ROUTES.RECONCILIATION, priority: 0.9, changefreq: 'weekly' },
    { route: ROUTES.RECONCILIATION_TYPE_SELECT, priority: 0.7, changefreq: 'monthly' },
    { route: ROUTES.RECONCILIATION_CREATE, priority: 0.7, changefreq: 'monthly' },
    { route: ROUTES.REPORTS, priority: 0.8, changefreq: 'weekly' },
    { route: ROUTES.RULES_ENGINE, priority: 0.8, changefreq: 'weekly' },
    { route: ROUTES.MONITORING, priority: 0.8, changefreq: 'daily' },
    { route: ROUTES.USER_MANAGEMENT, priority: 0.6, changefreq: 'weekly' },
    { route: ROUTES.SETTINGS, priority: 0.5, changefreq: 'monthly' },
    { route: ROUTES.WELCOME, priority: 0.6, changefreq: 'monthly' },
    { route: ROUTES.LOGIN, priority: 0.4, changefreq: 'monthly' },
    { route: ROUTES.REGISTER, priority: 0.4, changefreq: 'monthly' },
  ];

  const xmlHeader = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">`;

  const xmlFooter = `</urlset>`;

  const xmlUrls = staticRoutes
    .sort((a, b) => b.priority - a.priority)
    .map(({ route, priority, changefreq }) => `
  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority.toFixed(1)}</priority>
  </url>`).join('');

  const sitemapContent = `${xmlHeader}${xmlUrls}
${xmlFooter}`;

  // Write to both public (for dev) and build directories
  const publicPath = join(__dirname, '../public/sitemap.xml');
  const buildPath = join(__dirname, '../dist/sitemap.xml');
  
  await fs.writeFile(publicPath, sitemapContent, 'utf-8');
  
  // Only write to build if it exists
  try {
    await fs.access(dirname(buildPath));
    await fs.writeFile(buildPath, sitemapContent, 'utf-8');
  } catch (error) {
    // Build directory doesn't exist, that's okay
  }
  
  console.log('✅ Sitemap generated successfully!');
  console.log(`📍 Base URL: ${baseUrl}`);
  console.log(`📊 URLs included: ${staticRoutes.length}`);
}

// Check if this script is being run directly
const isMainModule = import.meta.url.startsWith('file:') && process.argv[1] && import.meta.url.endsWith(process.argv[1]);

if (isMainModule || process.argv.includes('--force')) {
  generateSitemap().catch(console.error);
}

export { generateSitemap };
