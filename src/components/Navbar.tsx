import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { DglLogo } from './DglLogo';
import { Language, SERVICES } from '../data/agencyData';

export type PageRoute =
  | { type: 'home' }
  | { type: 'services' }
  | { type: 'offers' }
  | { type: 'offer' }
  | { type: 'victoryOffer' }
  | { type: 'service'; slug: string }
  | { type: 'clients' }
  | { type: 'webProjects' }
  | { type: 'digitalClients' }
  | { type: 'digitalClient'; slug: string }
  | { type: 'videoClients' }
  | { type: 'videoClient'; slug: string }
  | { type: 'experience' }
  | { type: 'about' }
  | { type: 'contact' };

interface NavbarProps {
  route: PageRoute;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS: { key: PageRoute['type']; path: string; label: string }[] = [
  { key: 'home', path: '/', label: 'Homepage' },
  { key: 'services', path: '/services', label: 'Our Services' },
  { key: 'clients', path: '/clients', label: 'Our Clients' },
  { key: 'about', path: '/about', label: 'About Us' },
];

export const Navbar: React.FC<NavbarProps> = ({
  route,
  lang,
  onChangeLang,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [clientsDropdownOpen, setClientsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const clientsDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(e.target as Node)
      ) {
        setServicesDropdownOpen(false);
      }
      if (
        clientsDropdownRef.current &&
        !clientsDropdownRef.current.contains(e.target as Node)
      ) {
        setClientsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isNavItemActive = (key: PageRoute['type']) => {
    if (key === 'services') {
      return (
        route.type === 'services' ||
        route.type === 'service' ||
        route.type === 'offers' ||
        route.type === 'offer' ||
        route.type === 'victoryOffer'
      );
    }
    if (key === 'clients') {
      return (
        route.type === 'clients' ||
        route.type === 'webProjects' ||
        route.type === 'digitalClients' ||
        route.type === 'digitalClient' ||
        route.type === 'videoClients' ||
        route.type === 'videoClient'
      );
    }
    return route.type === key;
  };

  const handleNav = (path: string) => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
    setClientsDropdownOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b border-white/10 ${
        scrolled
          ? 'bg-[#080809]/95 backdrop-blur-md'
          : 'bg-[#080809]/90 backdrop-blur-sm'
      }`}
    >
      {/* Top Bar Contract: Zone 1 (Official Logo) — Zone 2 (Page Links + Submenus) — Zone 3 (English | বাংলা Switcher) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Official Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58B1E] rounded-md whitespace-nowrap shrink-0"
          aria-label="Digital Grower Ltd Homepage"
        >
          <DglLogo variant="header" />
        </a>

        {/* Zone 2: Exact 5 Page Links with Submenu under Our Services */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item.key);

            if (item.key === 'services') {
              return (
                <div
                  key={item.key}
                  ref={servicesDropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    setServicesDropdownOpen(true);
                    setClientsDropdownOpen(false);
                  }}
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                >
                  <div className="inline-flex items-center gap-1">
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                      className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58B1E] rounded ${
                        isActive
                          ? 'text-[#F58B1E]'
                          : 'text-neutral-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#F58B1E] transition-transform duration-150 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => setServicesDropdownOpen((prev) => !prev)}
                      aria-expanded={servicesDropdownOpen}
                      aria-label="Toggle Our Services submenu"
                      className="p-1 text-neutral-400 hover:text-[#F58B1E] transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          servicesDropdownOpen ? 'rotate-180 text-[#F58B1E]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Our Services Submenu Dropdown: Offers + All 9 Individual Service Pages */}
                  {servicesDropdownOpen && (
                    <div className="absolute left-0 top-full pt-2 w-80 z-50">
                      <div className="bg-[#111114] border border-white/15 rounded-xl p-2 shadow-2xl">
                        <a
                          href="/services/offers"
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav('/services/offers');
                          }}
                          className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg transition-colors mb-1.5 group ${
                            route.type === 'offers' ||
                            route.type === 'offer' ||
                            route.type === 'victoryOffer'
                              ? 'bg-[#F58B1E] text-[#080809]'
                              : 'bg-[#F58B1E]/15 hover:bg-[#F58B1E] text-white hover:text-[#080809]'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-bold">
                              Offers
                            </span>
                            <span
                              className={`block text-xs ${
                                route.type === 'offers' ||
                                route.type === 'offer' ||
                                route.type === 'victoryOffer'
                                  ? 'text-[#080809]/90'
                                  : 'text-[#F58B1E] group-hover:text-[#080809]/90'
                              }`}
                            >
                              {lang === 'bn'
                                ? 'বিশেষ অফার ও ক্যাম্পেইন ব্লগ'
                                : 'Special Offers & Campaign Blog'}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>

                        <div className="h-px bg-white/10 my-1.5" />

                        <div className="max-h-72 overflow-y-auto space-y-0.5">
                          <a
                            href="/services"
                            onClick={(e) => {
                              e.preventDefault();
                              handleNav('/services');
                            }}
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold text-white hover:bg-white/5 hover:text-[#F58B1E] transition-colors"
                          >
                            <span>All Services Overview</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                          {SERVICES.map((service) => (
                            <a
                              key={service.id}
                              href={`/services/${service.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleNav(`/services/${service.slug}`);
                              }}
                              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                                route.type === 'service' &&
                                route.slug === service.slug
                                  ? 'bg-[#F58B1E]/15 text-[#F58B1E]'
                                  : 'text-neutral-300 hover:bg-white/5 hover:text-[#F58B1E]'
                              }`}
                            >
                              <span className="font-mono-tabular text-[#F58B1E]">
                                {service.number}.
                              </span>
                              <span className="truncate">
                                {lang === 'bn'
                                  ? service.titleBn
                                  : service.titleEn}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.key === 'clients') {
              return (
                <div
                  key={item.key}
                  ref={clientsDropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    setClientsDropdownOpen(true);
                    setServicesDropdownOpen(false);
                  }}
                  onMouseLeave={() => setClientsDropdownOpen(false)}
                >
                  <div className="inline-flex items-center gap-1">
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.path);
                      }}
                      className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58B1E] rounded ${
                        isActive
                          ? 'text-[#F58B1E]'
                          : 'text-neutral-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#F58B1E] transition-transform duration-150 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => setClientsDropdownOpen((prev) => !prev)}
                      aria-expanded={clientsDropdownOpen}
                      aria-label="Toggle Our Clients submenu"
                      className="p-1 text-neutral-400 hover:text-[#F58B1E] transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          clientsDropdownOpen ? 'rotate-180 text-[#F58B1E]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Our Clients Submenu Dropdown */}
                  {clientsDropdownOpen && (
                    <div className="absolute left-0 top-full pt-2 w-80 z-50">
                      <div className="bg-[#111114] border border-white/15 rounded-xl p-2 shadow-2xl space-y-1.5">
                        <a
                          href="/clients/digital-services-clients"
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav('/clients/digital-services-clients');
                          }}
                          className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg transition-colors group ${
                            route.type === 'digitalClients' ||
                            route.type === 'digitalClient'
                              ? 'bg-[#F58B1E] text-[#080809]'
                              : 'bg-[#F58B1E]/15 hover:bg-[#F58B1E] text-white hover:text-[#080809]'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-bold">
                              Our Digital Services Clients
                            </span>
                            <span
                              className={`block text-xs font-mono-tabular ${
                                route.type === 'digitalClients' ||
                                route.type === 'digitalClient'
                                  ? 'text-[#080809]/90'
                                  : 'text-[#F58B1E] group-hover:text-[#080809]/90'
                              }`}
                            >
                              31 Brands · BD, London & Qatar
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>

                        <a
                          href="/clients/video-production-clients"
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav('/clients/video-production-clients');
                          }}
                          className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg transition-colors group ${
                            route.type === 'videoClients' ||
                            route.type === 'videoClient'
                              ? 'bg-[#F58B1E] text-[#080809]'
                              : 'bg-white/5 hover:bg-[#F58B1E] text-white hover:text-[#080809]'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-bold">
                              Our Video Production Services Clients
                            </span>
                            <span
                              className={`block text-xs font-mono-tabular ${
                                route.type === 'videoClients' ||
                                route.type === 'videoClient'
                                  ? 'text-[#080809]/90'
                                  : 'text-[#F58B1E] group-hover:text-[#080809]/90'
                              }`}
                            >
                              Client Reels & OVC/TVC Department
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>

                        <a
                          href="/clients/web-developing-project"
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav('/clients/web-developing-project');
                          }}
                          className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg transition-colors group ${
                            route.type === 'webProjects'
                              ? 'bg-[#F58B1E] text-[#080809]'
                              : 'bg-white/5 hover:bg-[#F58B1E] text-white hover:text-[#080809]'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-bold">
                              Our Web Developing Project
                            </span>
                            <span
                              className={`block text-xs font-mono-tabular ${
                                route.type === 'webProjects'
                                  ? 'text-[#080809]/90'
                                  : 'text-[#F58B1E] group-hover:text-[#080809]/90'
                              }`}
                            >
                              See Our Old Project · 8 Websites
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>

                        <a
                          href="/clients"
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav('/clients');
                          }}
                          className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                            route.type === 'clients'
                              ? 'bg-white/10 text-[#F58B1E]'
                              : 'text-neutral-300 hover:bg-white/5 hover:text-[#F58B1E]'
                          }`}
                        >
                          <span>Our Clients & Case Studies</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.key}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58B1E] rounded ${
                  isActive
                    ? 'text-[#F58B1E]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#F58B1E] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher ("English | বাংলা") + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Website Language"
            className="inline-flex items-center gap-1 p-1 bg-black/75 border border-white/15 rounded-xl shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-3 sm:px-3.5 py-1.5 min-h-[34px] text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#F58B1E] text-[#080809]'
                  : 'text-white hover:text-[#F58B1E]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('bn')}
              className={`px-3 sm:px-3.5 py-1.5 min-h-[34px] text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#F58B1E] text-[#080809]'
                  : 'text-white hover:text-[#F58B1E]'
              }`}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58B1E]"
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0D0C0B] border-b border-white/10 px-4 py-4 space-y-1 max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.key);
              return (
                <React.Fragment key={item.key}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.path);
                    }}
                    className={`flex items-center justify-between px-3 min-h-[44px] rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F58B1E]/15 text-[#F58B1E]'
                        : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>

                  {item.key === 'services' && (
                    <div className="pl-4 space-y-1 py-1">
                      <a
                        href="/services/offers"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav('/services/offers');
                        }}
                        className="flex items-center justify-between px-3 min-h-[40px] rounded-lg text-xs font-bold text-[#F58B1E] bg-[#F58B1E]/10 hover:bg-[#F58B1E]/20 transition-colors"
                      >
                        <span>Offers</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      {SERVICES.map((service) => (
                        <a
                          key={service.id}
                          href={`/services/${service.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav(`/services/${service.slug}`);
                          }}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-neutral-300 hover:bg-white/5 hover:text-[#F58B1E]"
                        >
                          <span className="font-mono-tabular text-[#F58B1E]">
                            {service.number}.
                          </span>
                          <span className="truncate">
                            {lang === 'bn' ? service.titleBn : service.titleEn}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}

                  {item.key === 'clients' && (
                    <div className="pl-4 space-y-1.5 py-1">
                      <a
                        href="/clients/digital-services-clients"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav('/clients/digital-services-clients');
                        }}
                        className="flex items-center justify-between px-3 min-h-[40px] rounded-lg text-xs font-bold text-[#F58B1E] bg-[#F58B1E]/10 hover:bg-[#F58B1E]/20 transition-colors"
                      >
                        <span>Our Digital Services Clients</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="/clients/video-production-clients"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav('/clients/video-production-clients');
                        }}
                        className="flex items-center justify-between px-3 min-h-[40px] rounded-lg text-xs font-bold text-neutral-200 bg-white/5 hover:bg-white/10 hover:text-[#F58B1E] transition-colors"
                      >
                        <span>Our Video Production Services Clients</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="/clients/web-developing-project"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav('/clients/web-developing-project');
                        }}
                        className="flex items-center justify-between px-3 min-h-[40px] rounded-lg text-xs font-bold text-neutral-200 bg-white/5 hover:bg-white/10 hover:text-[#F58B1E] transition-colors"
                      >
                        <span>Our Web Developing Project</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
