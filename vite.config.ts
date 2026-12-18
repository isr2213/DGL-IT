import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  COMPANY_INFO,
  DIGITAL_SERVICES_CLIENTS,
  MOVEON_DIGITAL_OVC_PARTNER,
  OVC_TVC_VIDEOS,
  SERVICES,
  VIDEO_PRODUCTION_CLIENTS,
} from './src/data/agencyData.ts';
import {OFFER_12_12_DATA, OFFER_VICTORY_DATA} from './src/data/offerData.ts';

interface StaticRouteMeta {
  path: string;
  canonicalPath?: string;
  title: string;
  description: string;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteSeo(html: string, meta: StaticRouteMeta): string {
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const canonicalUrl = `https://${COMPANY_INFO.website}${meta.canonicalPath ?? meta.path}`;

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    );
}

function buildAllStaticRoutes(): StaticRouteMeta[] {
  const defaultTitle =
    'Digital Grower Ltd (DGL IT) – 360° Digital Marketing & Web Agency';
  const defaultDesc =
    'Digital Grower Ltd (DGL IT) brings 8+ years of experience in Media Buying, 360° Digital Marketing, Web Design & Development, SEO, OVC/TVC Video Production & E-Commerce Growth.';

  const servicesMeta = {
    title: 'Our Services | Digital Grower Ltd (DGL IT)',
    description:
      'Explore 9 specialized digital marketing and IT services plus our promotional Offers at Digital Grower Ltd (DGL IT).',
    canonicalPath: '/services',
  };

  const offersMeta = {
    title: 'Offers & Campaign Blog | Digital Grower Ltd (DGL IT)',
    description:
      'Browse ongoing promotional offers, agency packages, and campaign articles from Digital Grower Ltd (DGL IT).',
    canonicalPath: '/services/offers',
  };

  const offer1212Meta = {
    title: OFFER_12_12_DATA.seoTitle,
    description: OFFER_12_12_DATA.seoDescription,
    canonicalPath: '/services/offers/12-12-offer',
  };

  const offerVictoryMeta = {
    title: OFFER_VICTORY_DATA.seoTitle,
    description: OFFER_VICTORY_DATA.seoDescription,
    canonicalPath: '/services/offers/victory-month-offer',
  };

  const clientsMeta = {
    title: 'Our Clients & Case Studies | Digital Grower Ltd (DGL IT)',
    description:
      'See how Digital Grower Ltd has helped brands across e-commerce, real estate, FMCG, and retail achieve measurable digital growth.',
    canonicalPath: '/clients',
  };

  const webProjectsMeta = {
    title:
      'Our Web Developing Project – Old Live Websites | Digital Grower Ltd (DGL IT)',
    description:
      'Explore previous live custom websites built by Digital Grower Ltd including fixhubqatar.com, drfaisalamin.com, futurewayinternational.com, golpokar.org, autostudiobd.com, rmtibd.com, alphagadget.com.bd, and maxaidhospitalbd.com.',
    canonicalPath: '/clients/web-developing-project',
  };

  const digitalClientsMeta = {
    title:
      'Our Digital Services Clients (30+ Brands) | Digital Grower Ltd (DGL IT)',
    description:
      'Meet 30+ domestic and global brands across Healthcare, Travel, E-Commerce, Gadgets, Hospitality in London & Qatar, Fashion & Real Estate served by Digital Grower Ltd.',
    canonicalPath: '/clients/digital-services-clients',
  };

  const videoClientsMeta = {
    title:
      'Our Video Production Services Clients & OVC/TVC Department | Digital Grower Ltd (DGL IT)',
    description:
      'Watch client video reels for Long Life Diagnostic, Dr Faisol Amin Ahmed, Mukti Clinic, Maxaid Hospital, Health Aid Diagnostic, Future Way International, Auto Studio, RM Trading International, and our OVC/TVC commercials.',
    canonicalPath: '/clients/video-production-clients',
  };

  const experienceMeta = {
    title: 'Our Experience (8+ Years) | Digital Grower Ltd (DGL IT)',
    description:
      'Over 8 years of continuous digital marketing, web engineering, SEO, and OVC/TVC production experience in Dhaka since 2018.',
    canonicalPath: '/experience',
  };

  const aboutMeta = {
    title:
      'About Us – Md Imran Sikder, CEO & Founder | Digital Grower Ltd (DGL IT)',
    description:
      'Founded by CEO Md Imran Sikder, Digital Grower Ltd (DGL IT) delivers 8+ years of end-to-end business branding, sales growth, and full-spectrum IT services including third-party government project data entry.',
    canonicalPath: '/about',
  };

  const contactMeta = {
    title: 'Get Consultant | Digital Grower Ltd (DGL IT)',
    description:
      'Book a free digital strategy consultation with Digital Grower Ltd (DGL IT) or call 01989373683.',
    canonicalPath: '/contact',
  };

  const routes: StaticRouteMeta[] = [
    {path: '/homepage', canonicalPath: '/', title: defaultTitle, description: defaultDesc},
    {path: '/home', canonicalPath: '/', title: defaultTitle, description: defaultDesc},
    {path: '/services', ...servicesMeta},
    {path: '/our-services', ...servicesMeta},
    {path: '/services/offers', ...offersMeta},
    {path: '/offers', ...offersMeta},
    {path: '/services/offers/12-12-offer', ...offer1212Meta},
    {path: '/services/12-12-offer', ...offer1212Meta},
    {path: '/offers/12-12-offer', ...offer1212Meta},
    {path: '/services/offers/victory-month-offer', ...offerVictoryMeta},
    {path: '/services/victory-month-offer', ...offerVictoryMeta},
    {path: '/offers/victory-month-offer', ...offerVictoryMeta},
    {path: '/clients', ...clientsMeta},
    {path: '/our-client', ...clientsMeta},
    {path: '/our-clients', ...clientsMeta},
    {path: '/clients/web-developing-project', ...webProjectsMeta},
    {path: '/clients/our-web-developing-project', ...webProjectsMeta},
    {path: '/our-web-developing-project', ...webProjectsMeta},
    {path: '/clients/digital-services-clients', ...digitalClientsMeta},
    {path: '/clients/our-digital-services-clients', ...digitalClientsMeta},
    {path: '/our-digital-services-clients', ...digitalClientsMeta},
    {path: '/clients/video-production-clients', ...videoClientsMeta},
    {path: '/clients/our-video-production-services-clients', ...videoClientsMeta},
    {path: '/our-video-production-services-clients', ...videoClientsMeta},
    {path: '/experience', ...experienceMeta},
    {path: '/our-experience', ...experienceMeta},
    {path: '/about', ...aboutMeta},
    {path: '/about-us', ...aboutMeta},
    {path: '/contact', ...contactMeta},
    {path: '/get-consultant', ...contactMeta},
  ];

  for (const service of SERVICES) {
    routes.push({
      path: `/services/${service.slug}`,
      title: service.seoTitle,
      description: service.seoDescription,
    });
  }

  for (const client of DIGITAL_SERVICES_CLIENTS) {
    const locationSuffix = client.locationEn ? `, ${client.locationEn}` : '';
    routes.push({
      path: `/clients/digital-services-clients/${client.slug}`,
      title: `${client.name} – Digital Services Client | Digital Grower Ltd (DGL IT)`,
      description: `${client.name} (${client.specialtyEn}${locationSuffix}) receives 360° digital marketing and growth services from Digital Grower Ltd (DGL IT).`,
    });
  }

  for (const videoClient of VIDEO_PRODUCTION_CLIENTS) {
    routes.push({
      path: `/clients/video-production-clients/${videoClient.slug}`,
      title: `${videoClient.clientName} – Video Production & OVC/TVC | Digital Grower Ltd (DGL IT)`,
      description: `${videoClient.clientName}: All video content for this organization is produced by Digital Grower Ltd (DGL IT).`,
    });
  }

  for (const ovc of OVC_TVC_VIDEOS) {
    routes.push({
      path: `/clients/video-production-clients/${ovc.slug}`,
      title: `${ovc.titleEn} – Video Production & OVC/TVC | Digital Grower Ltd (DGL IT)`,
      description: `${ovc.titleEn}: All video content for this organization is produced by Digital Grower Ltd (DGL IT).`,
    });
  }

  routes.push({
    path: `/clients/video-production-clients/${MOVEON_DIGITAL_OVC_PARTNER.slug}`,
    title: `${MOVEON_DIGITAL_OVC_PARTNER.name} – Video Production & OVC/TVC | Digital Grower Ltd (DGL IT)`,
    description: MOVEON_DIGITAL_OVC_PARTNER.statementEn,
  });

  return routes;
}

export default defineConfig(() => {
  return {
    appType: 'spa',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and generates static HTML entry files
      // for every SPA route (both /<route>/index.html and /<route>.html) + 404.html
      // so direct URL visits and shared links resolve without 404 on static hosts.
      {
        name: 'copy-unbundled-src-assets-and-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

          // Fallback 404.html for static hosts that route unknown paths to 404.html
          fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf-8');

          const staticRoutes = buildAllStaticRoutes();
          for (const routeMeta of staticRoutes) {
            const rel = routeMeta.path.replace(/^\/+/, '').replace(/\/+$/, '');
            if (!rel) continue;

            const routeHtml = injectRouteSeo(baseHtml, routeMeta);

            // 1) dist/<route>/index.html
            const dirTarget = path.join(distDir, rel);
            fs.mkdirSync(dirTarget, {recursive: true});
            fs.writeFileSync(path.join(dirTarget, 'index.html'), routeHtml, 'utf-8');

            // 2) dist/<route>.html
            const fileTarget = path.join(distDir, `${rel}.html`);
            fs.mkdirSync(path.dirname(fileTarget), {recursive: true});
            fs.writeFileSync(fileTarget, routeHtml, 'utf-8');
          }
        },
      },
      {
        name: 'spa-preview-fallback',
        configurePreviewServer(server) {
          server.middlewares.use((req, _res, next) => {
            const url = req.url?.split('?')[0] ?? '/';
            const hasExtension = path.extname(url) !== '';
            if (!hasExtension && url !== '/') {
              const distDir = path.resolve(import.meta.dirname, 'dist');
              const rel = url.replace(/^\/+/, '').replace(/\/+$/, '');
              const directHtml = path.join(distDir, rel, 'index.html');
              if (!fs.existsSync(directHtml)) {
                req.url = '/index.html';
              }
            }
            next();
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
