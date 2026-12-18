/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar, PageRoute } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { OffersPage } from './components/OffersPage';
import { Offer1212Page } from './components/Offer1212Page';
import { VictoryMonthOfferPage } from './components/VictoryMonthOfferPage';
import { ExperienceSection } from './components/ExperienceSection';
import { ClientsSection } from './components/ClientsSection';
import { WebProjectsPage } from './components/WebProjectsPage';
import { DigitalServicesClientsPage } from './components/DigitalServicesClientsPage';
import { DigitalClientDetailPage } from './components/DigitalClientDetailPage';
import { VideoProductionClientsPage } from './components/VideoProductionClientsPage';
import {
  VideoClientDetailPage,
  VideoDetailTarget,
} from './components/VideoClientDetailPage';
import { AboutSection } from './components/AboutSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import {
  COMPANY_INFO,
  DIGITAL_SERVICES_CLIENTS,
  Language,
  MOVEON_DIGITAL_OVC_PARTNER,
  OVC_TVC_VIDEOS,
  SERVICES,
  VIDEO_PRODUCTION_CLIENTS,
} from './data/agencyData';
import { OFFER_12_12_DATA, OFFER_VICTORY_DATA } from './data/offerData';

const DEFAULT_SEO = {
  title: 'Digital Grower Ltd (DGL IT) – 360° Digital Marketing & Web Agency',
  description:
    'Digital Grower Ltd (DGL IT) brings 8+ years of experience in Media Buying, 360° Digital Marketing, Web Design & Development, SEO, OVC/TVC Video Production & E-Commerce Growth.',
};

function parseRouteFromPath(pathname: string): PageRoute {
  const clean =
    pathname
      .toLowerCase()
      .replace(/\/index\.html$/, '')
      .replace(/\.html$/, '')
      .replace(/\/+$/, '') || '/';

  if (clean === '/' || clean === '/homepage' || clean === '/home') {
    return { type: 'home' };
  }
  if (clean === '/services' || clean === '/our-services') {
    return { type: 'services' };
  }
  if (clean === '/services/offers' || clean === '/offers') {
    return { type: 'offers' };
  }
  if (
    clean === '/services/offers/12-12-offer' ||
    clean === '/services/12-12-offer' ||
    clean === '/offers/12-12-offer'
  ) {
    return { type: 'offer' };
  }
  if (
    clean === '/services/offers/victory-month-offer' ||
    clean === '/services/victory-month-offer' ||
    clean === '/offers/victory-month-offer'
  ) {
    return { type: 'victoryOffer' };
  }
  if (clean === '/clients' || clean === '/our-client' || clean === '/our-clients') {
    return { type: 'clients' };
  }
  if (
    clean === '/clients/web-developing-project' ||
    clean === '/clients/our-web-developing-project' ||
    clean === '/our-web-developing-project'
  ) {
    return { type: 'webProjects' };
  }
  if (
    clean === '/clients/digital-services-clients' ||
    clean === '/clients/our-digital-services-clients' ||
    clean === '/our-digital-services-clients'
  ) {
    return { type: 'digitalClients' };
  }
  if (
    clean === '/clients/video-production-clients' ||
    clean === '/clients/our-video-production-services-clients' ||
    clean === '/our-video-production-services-clients'
  ) {
    return { type: 'videoClients' };
  }
  if (clean === '/experience' || clean === '/our-experience') {
    return { type: 'experience' };
  }
  if (clean === '/about' || clean === '/about-us') {
    return { type: 'about' };
  }
  if (clean === '/contact' || clean === '/get-consultant') {
    return { type: 'contact' };
  }

  const digitalClientMatch = clean.match(
    /^\/clients\/digital-services-clients\/([a-z0-9-]+)$/
  );
  if (digitalClientMatch) {
    const slug = digitalClientMatch[1];
    if (DIGITAL_SERVICES_CLIENTS.some((c) => c.slug === slug)) {
      return { type: 'digitalClient', slug };
    }
  }

  const videoClientMatch = clean.match(
    /^\/clients\/video-production-clients\/([a-z0-9-]+)$/
  );
  if (videoClientMatch) {
    const slug = videoClientMatch[1];
    if (
      slug === MOVEON_DIGITAL_OVC_PARTNER.slug ||
      VIDEO_PRODUCTION_CLIENTS.some((v) => v.slug === slug) ||
      OVC_TVC_VIDEOS.some((o) => o.slug === slug)
    ) {
      return { type: 'videoClient', slug };
    }
  }

  const serviceMatch = clean.match(/^\/services\/([a-z0-9-]+)$/);
  if (serviceMatch) {
    const slug = serviceMatch[1];
    if (SERVICES.some((s) => s.slug === slug)) {
      return { type: 'service', slug };
    }
  }

  return { type: 'home' };
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined'
      ? parseRouteFromPath(window.location.pathname)
      : { type: 'home' }
  );
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(
    null
  );

  const activeService =
    route.type === 'service'
      ? SERVICES.find((s) => s.slug === route.slug) || null
      : null;

  const activeDigitalClient =
    route.type === 'digitalClient'
      ? DIGITAL_SERVICES_CLIENTS.find((c) => c.slug === route.slug) || null
      : null;

  const activeVideoTarget: VideoDetailTarget | null = React.useMemo(() => {
    if (route.type !== 'videoClient') return null;
    if (route.slug === MOVEON_DIGITAL_OVC_PARTNER.slug) {
      return { kind: 'moveon' };
    }
    const clientMatch = VIDEO_PRODUCTION_CLIENTS.find(
      (v) => v.slug === route.slug
    );
    if (clientMatch) return { kind: 'client', item: clientMatch };
    const ovcMatch = OVC_TVC_VIDEOS.find((o) => o.slug === route.slug);
    if (ovcMatch) return { kind: 'ovc', item: ovcMatch };
    return null;
  }, [route]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Dynamic SEO Metadata & JSON-LD per separate page route
  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    const canonical = document.querySelector('link[rel="canonical"]');

    const existingRouteLd = document.getElementById('route-page-jsonld');
    if (existingRouteLd) {
      existingRouteLd.remove();
    }

    let seoTitle = DEFAULT_SEO.title;
    let seoDesc = DEFAULT_SEO.description;
    let canonicalPath = '/';

    if (route.type === 'services') {
      seoTitle = 'Our Services | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'Explore 9 specialized digital marketing and IT services plus our promotional Offers at Digital Grower Ltd (DGL IT).';
      canonicalPath = '/services';
    } else if (route.type === 'offers') {
      seoTitle = 'Offers & Campaign Blog | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'Browse ongoing promotional offers, agency packages, and campaign articles from Digital Grower Ltd (DGL IT).';
      canonicalPath = '/services/offers';

      const ldScript = document.createElement('script');
      ldScript.id = 'route-page-jsonld';
      ldScript.type = 'application/ld+json';
      ldScript.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Offers & Campaign Blog',
        description:
          'Promotional offers and agency packages from Digital Grower Ltd (DGL IT).',
        url: `https://${COMPANY_INFO.website}/services/offers`,
      });
      document.head.appendChild(ldScript);
    } else if (route.type === 'offer') {
      seoTitle = OFFER_12_12_DATA.seoTitle;
      seoDesc = OFFER_12_12_DATA.seoDescription;
      canonicalPath = '/services/offers/12-12-offer';

      const ldScript = document.createElement('script');
      ldScript.id = 'route-page-jsonld';
      ldScript.type = 'application/ld+json';
      ldScript.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Offer',
        name: '12.12 Offer – Dynamic Custom Coded Website',
        description: OFFER_12_12_DATA.seoDescription,
        price: '6500',
        priceCurrency: 'BDT',
        seller: {
          '@type': 'ProfessionalService',
          name: COMPANY_INFO.name,
          alternateName: COMPANY_INFO.shortName,
          telephone: '+8801989373683',
        },
        url: `https://${COMPANY_INFO.website}/services/offers/12-12-offer`,
      });
      document.head.appendChild(ldScript);
    } else if (route.type === 'victoryOffer') {
      seoTitle = OFFER_VICTORY_DATA.seoTitle;
      seoDesc = OFFER_VICTORY_DATA.seoDescription;
      canonicalPath = '/services/offers/victory-month-offer';

      const ldScript = document.createElement('script');
      ldScript.id = 'route-page-jsonld';
      ldScript.type = 'application/ld+json';
      ldScript.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Offer',
        name: OFFER_VICTORY_DATA.titleEn,
        description: OFFER_VICTORY_DATA.seoDescription,
        price: '7500',
        priceCurrency: 'BDT',
        priceValidUntil: '2026-12-31',
        seller: {
          '@type': 'ProfessionalService',
          name: COMPANY_INFO.name,
          alternateName: COMPANY_INFO.shortName,
          telephone: '+8801989373683',
        },
        url: `https://${COMPANY_INFO.website}/services/offers/victory-month-offer`,
      });
      document.head.appendChild(ldScript);
    } else if (activeService) {
      seoTitle = activeService.seoTitle;
      seoDesc = activeService.seoDescription;
      canonicalPath = `/services/${activeService.slug}`;

      const ldScript = document.createElement('script');
      ldScript.id = 'route-page-jsonld';
      ldScript.type = 'application/ld+json';
      ldScript.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: activeService.titleEn,
        description: activeService.seoDescription,
        provider: {
          '@type': 'ProfessionalService',
          name: COMPANY_INFO.name,
          alternateName: COMPANY_INFO.shortName,
          telephone: '+8801989373683',
          url: COMPANY_INFO.websiteHref,
        },
        areaServed: 'Bangladesh',
        url: `https://${COMPANY_INFO.website}/services/${activeService.slug}`,
      });
      document.head.appendChild(ldScript);
    } else if (route.type === 'clients') {
      seoTitle = 'Our Clients & Case Studies | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'See how Digital Grower Ltd has helped brands across e-commerce, real estate, FMCG, and retail achieve measurable digital growth.';
      canonicalPath = '/clients';
    } else if (route.type === 'webProjects') {
      seoTitle =
        'Our Web Developing Project – Old Live Websites | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'Explore previous live custom websites built by Digital Grower Ltd including fixhubqatar.com, drfaisalamin.com, futurewayinternational.com, golpokar.org, autostudiobd.com, rmtibd.com, alphagadget.com.bd, and maxaidhospitalbd.com.';
      canonicalPath = '/clients/web-developing-project';

      const ldScript = document.createElement('script');
      ldScript.id = 'route-page-jsonld';
      ldScript.type = 'application/ld+json';
      ldScript.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Our Web Developing Project',
        description:
          'Live custom web development portfolio by Digital Grower Ltd (DGL IT).',
        url: `https://${COMPANY_INFO.website}/clients/web-developing-project`,
      });
      document.head.appendChild(ldScript);
    } else if (route.type === 'digitalClients') {
      seoTitle =
        'Our Digital Services Clients (30+ Brands) | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'Meet 30+ domestic and global brands across Healthcare, Travel, E-Commerce, Gadgets, Hospitality in London & Qatar, Fashion & Real Estate served by Digital Grower Ltd.';
      canonicalPath = '/clients/digital-services-clients';

      const ldScript = document.createElement('script');
      ldScript.id = 'route-page-jsonld';
      ldScript.type = 'application/ld+json';
      ldScript.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Our Digital Services Clients',
        description:
          'Domestic and international digital marketing clients served by Digital Grower Ltd (DGL IT).',
        url: `https://${COMPANY_INFO.website}/clients/digital-services-clients`,
      });
      document.head.appendChild(ldScript);
    } else if (route.type === 'videoClients') {
      seoTitle =
        'Our Video Production Services Clients & OVC/TVC Department | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'Watch client video reels for Long Life Diagnostic, Dr Faisol Amin Ahmed, Mukti Clinic, Maxaid Hospital, Health Aid Diagnostic, Future Way International, Auto Studio, RM Trading International, and our OVC/TVC commercials.';
      canonicalPath = '/clients/video-production-clients';

      const ldScript = document.createElement('script');
      ldScript.id = 'route-page-jsonld';
      ldScript.type = 'application/ld+json';
      ldScript.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Our Video Production Services Clients',
        description:
          'Video reels and OVC/TVC commercial productions crafted by Digital Grower Ltd (DGL IT).',
        url: `https://${COMPANY_INFO.website}/clients/video-production-clients`,
      });
      document.head.appendChild(ldScript);
    } else if (route.type === 'digitalClient' && activeDigitalClient) {
      const locationSuffix = activeDigitalClient.locationEn
        ? `, ${activeDigitalClient.locationEn}`
        : '';
      seoTitle = `${activeDigitalClient.name} – Digital Services Client | Digital Grower Ltd (DGL IT)`;
      seoDesc = `${activeDigitalClient.name} (${activeDigitalClient.specialtyEn}${locationSuffix}) receives 360° digital marketing and growth services from Digital Grower Ltd (DGL IT).`;
      canonicalPath = `/clients/digital-services-clients/${activeDigitalClient.slug}`;
    } else if (route.type === 'videoClient' && activeVideoTarget) {
      const targetName =
        activeVideoTarget.kind === 'client'
          ? activeVideoTarget.item.clientName
          : activeVideoTarget.kind === 'ovc'
          ? activeVideoTarget.item.titleEn
          : MOVEON_DIGITAL_OVC_PARTNER.name;
      const targetSlug =
        activeVideoTarget.kind === 'moveon'
          ? MOVEON_DIGITAL_OVC_PARTNER.slug
          : activeVideoTarget.item.slug;
      seoTitle = `${targetName} – Video Production & OVC/TVC | Digital Grower Ltd (DGL IT)`;
      seoDesc =
        activeVideoTarget.kind === 'moveon'
          ? MOVEON_DIGITAL_OVC_PARTNER.statementEn
          : `${targetName}: All video content for this organization is produced by Digital Grower Ltd (DGL IT).`;
      canonicalPath = `/clients/video-production-clients/${targetSlug}`;
    } else if (route.type === 'experience') {
      seoTitle = 'Our Experience (8+ Years) | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'Over 8 years of continuous digital marketing, web engineering, SEO, and OVC/TVC production experience in Dhaka since 2018.';
      canonicalPath = '/experience';
    } else if (route.type === 'about') {
      seoTitle =
        'About Us – Md Imran Sikder, CEO & Founder | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'Founded by CEO Md Imran Sikder, Digital Grower Ltd (DGL IT) delivers 8+ years of end-to-end business branding, sales growth, and full-spectrum IT services including third-party government project data entry.';
      canonicalPath = '/about';
    } else if (route.type === 'contact') {
      seoTitle = 'Get Consultant | Digital Grower Ltd (DGL IT)';
      seoDesc =
        'Book a free digital strategy consultation with Digital Grower Ltd (DGL IT) or call 01989373683.';
      canonicalPath = '/contact';
    }

    document.title = seoTitle;
    metaDesc?.setAttribute('content', seoDesc);
    ogTitle?.setAttribute('content', seoTitle);
    ogDesc?.setAttribute('content', seoDesc);
    twTitle?.setAttribute('content', seoTitle);
    twDesc?.setAttribute('content', seoDesc);
    canonical?.setAttribute(
      'href',
      `https://${COMPANY_INFO.website}${canonicalPath}`
    );
  }, [route, activeService, activeDigitalClient, activeVideoTarget]);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setRoute(parseRouteFromPath(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    navigateTo('/contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080809] text-neutral-100 overflow-x-clip">
      <Navbar
        route={route}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        {route.type === 'home' && (
          <>
            <HeroSection
              lang={lang}
              onChangeLang={setLang}
              onExploreServices={() => navigateTo('/services')}
              onOpenConsult={() => navigateTo('/contact')}
            />
            <VideoShowcaseSection lang={lang} />
            <ServicesSection
              lang={lang}
              isStandalonePage={false}
              onOpenOfferPage={() => navigateTo('/services/offers')}
              onOpenOffer1212={() => navigateTo('/services/offers/12-12-offer')}
              onOpenServicePage={(slug) => navigateTo(`/services/${slug}`)}
              onSelectServiceForQuote={handleSelectServiceForQuote}
            />
          </>
        )}

        {route.type === 'services' && (
          <ServicesSection
            lang={lang}
            isStandalonePage={true}
            onBackHome={() => navigateTo('/')}
            onChangeLang={setLang}
            onOpenOfferPage={() => navigateTo('/services/offers')}
            onOpenOffer1212={() => navigateTo('/services/offers/12-12-offer')}
            onOpenServicePage={(slug) => navigateTo(`/services/${slug}`)}
            onSelectServiceForQuote={handleSelectServiceForQuote}
          />
        )}

        {route.type === 'offers' && (
          <OffersPage
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onBackServices={() => navigateTo('/services')}
            onOpenOffer1212={() => navigateTo('/services/offers/12-12-offer')}
            onOpenVictoryOffer={() =>
              navigateTo('/services/offers/victory-month-offer')
            }
            onGetConsultant={() =>
              handleSelectServiceForQuote('web-design-development')
            }
          />
        )}

        {route.type === 'offer' && (
          <Offer1212Page
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onBackServices={() => navigateTo('/services')}
            onBackOffers={() => navigateTo('/services/offers')}
            onGetConsultant={() =>
              handleSelectServiceForQuote('web-design-development')
            }
          />
        )}

        {route.type === 'victoryOffer' && (
          <VictoryMonthOfferPage
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onBackServices={() => navigateTo('/services')}
            onBackOffers={() => navigateTo('/services/offers')}
            onGetConsultant={() =>
              handleSelectServiceForQuote('web-design-development')
            }
          />
        )}

        {route.type === 'service' && activeService && (
          <ServiceDetailPage
            service={activeService}
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onNavigateService={(slug) => navigateTo(`/services/${slug}`)}
            onGetConsultant={handleSelectServiceForQuote}
          />
        )}

        {route.type === 'clients' && (
          <ClientsSection
            lang={lang}
            onBackHome={() => navigateTo('/')}
            onChangeLang={setLang}
            onStartProject={() => navigateTo('/contact')}
          />
        )}

        {route.type === 'webProjects' && (
          <WebProjectsPage
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onBackClients={() => navigateTo('/clients')}
            onOpenOfferPage={() => navigateTo('/services/offers/12-12-offer')}
            onGetConsultant={() =>
              handleSelectServiceForQuote('web-design-development')
            }
          />
        )}

        {route.type === 'digitalClients' && (
          <DigitalServicesClientsPage
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onBackClients={() => navigateTo('/clients')}
            onOpenClientDetail={(slug) =>
              navigateTo(`/clients/digital-services-clients/${slug}`)
            }
            onGetConsultant={() =>
              handleSelectServiceForQuote('digital-marketing-360')
            }
          />
        )}

        {route.type === 'digitalClient' && activeDigitalClient && (
          <DigitalClientDetailPage
            client={activeDigitalClient}
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onBackDigitalClients={() =>
              navigateTo('/clients/digital-services-clients')
            }
            onSelectClient={(slug) =>
              navigateTo(`/clients/digital-services-clients/${slug}`)
            }
            onGetConsultant={() =>
              handleSelectServiceForQuote('digital-marketing-360')
            }
          />
        )}

        {route.type === 'videoClients' && (
          <VideoProductionClientsPage
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onBackClients={() => navigateTo('/clients')}
            onOpenVideoDetail={(slug) =>
              navigateTo(`/clients/video-production-clients/${slug}`)
            }
            onGetConsultant={() =>
              handleSelectServiceForQuote('video-production-ovc-tvc')
            }
          />
        )}

        {route.type === 'videoClient' && activeVideoTarget && (
          <VideoClientDetailPage
            target={activeVideoTarget}
            lang={lang}
            onChangeLang={setLang}
            onBackHome={() => navigateTo('/')}
            onBackVideoClients={() =>
              navigateTo('/clients/video-production-clients')
            }
            onSelectVideoSlug={(slug) =>
              navigateTo(`/clients/video-production-clients/${slug}`)
            }
            onGetConsultant={() =>
              handleSelectServiceForQuote('video-production-ovc-tvc')
            }
          />
        )}

        {route.type === 'experience' && (
          <ExperienceSection
            lang={lang}
            onBackHome={() => navigateTo('/')}
            onChangeLang={setLang}
          />
        )}

        {route.type === 'about' && (
          <AboutSection
            lang={lang}
            onBackHome={() => navigateTo('/')}
            onChangeLang={setLang}
          />
        )}

        {route.type === 'contact' && (
          <ConsultationSection
            lang={lang}
            onBackHome={() => navigateTo('/')}
            onChangeLang={setLang}
            preselectedServiceId={preselectedServiceId}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigateTo} />
      <FloatingWhatsAppButton lang={lang} />
    </div>
  );
}
