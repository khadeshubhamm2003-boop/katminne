import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ROUTE_METADATA } from '../data/katmineData';
import type { RoutePath } from '../types/site';

interface RouterContextValue {
  currentPath: string;
  navigate: (to: string) => void;
  isKnownRoute: boolean;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const LEGACY_PAGE_MAP: Record<string, RoutePath> = {
  '/index.html': '/',
  '/pages/about.html': '/about',
  '/pages/company.html': '/company',
  '/pages/team.html': '/team',
  '/pages/career.html': '/careers',
  '/pages/contact.html': '/contact',
  '/pages/services.html': '/services',
  '/pages/service-product-development.html': '/services/product-development',
  '/pages/service-software-services.html': '/services/software-services',
  '/pages/service-testing.html': '/services/testing',
  '/pages/service-consulting.html': '/services/consulting',
  '/pages/industries.html': '/industries',
  '/pages/industry-automotive.html': '/industries/automotive',
  '/pages/industry-aerospace.html': '/industries/aerospace',
  '/pages/industry-agriculture.html': '/industries/agriculture',
  '/pages/industry-medical.html': '/industries/medical',
  '/pages/delivery-models.html': '/delivery-models',
  '/pages/talent.html': '/talent',
  '/pages/privacy.html': '/privacy',
  '/pages/terms.html': '/terms',
  '/pages/styleguide.html': '/styleguide',
  '/pages/sitemap.html': '/sitemap',
};

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0] || '/';
  if (clean in LEGACY_PAGE_MAP) {
    return LEGACY_PAGE_MAP[clean];
  }
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean;
}

function updateDocumentSeo(path: string): void {
  if (typeof document === 'undefined') return;
  const meta = ROUTE_METADATA.find((item) => item.path === path);
  const title = meta
    ? meta.title
    : 'Page Not Found | KatMine Technology Pvt. Ltd.';
  const description = meta
    ? meta.description
    : 'The requested page could not be found on KatMine Technology Pvt. Ltd.';

  document.title = title;

  const setMetaTag = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  if (typeof window !== 'undefined') {
    const canonicalUrl = `${window.location.origin}${path}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  }
}

export type PageShade = 'primary' | 'services' | 'industries' | 'company' | 'resources' | 'plain';

function getPageShade(path: string): PageShade {
  if (path === '/' || path === '/delivery-models' || path === '/careers' || path === '/contact') {
    return 'primary';
  }
  if (path.startsWith('/services')) return 'services';
  if (path.startsWith('/industries')) return 'industries';
  if (path === '/about' || path === '/company' || path === '/team') return 'company';
  if (path === '/talent' || path === '/case-studies' || path === '/insights' || path === '/styleguide') {
    return 'resources';
  }
  return 'plain';
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  const isKnownRoute = ROUTE_METADATA.some((item) => item.path === currentPath);
  const pageShade = getPageShade(currentPath);

  useEffect(() => {
    updateDocumentSeo(currentPath);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-shade', pageShade);
    }
  }, [currentPath, pageShade]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const normalized = normalizePath(to);
    const applyUpdate = () => {
      if (normalized !== window.location.pathname) {
        window.history.pushState({}, '', normalized);
      }
      setCurrentPath(normalized);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    const isReduced =
      document.documentElement.getAttribute('data-reduced-motion') === 'true' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (docWithTransition.startViewTransition && !isReduced && normalized !== currentPath) {
      docWithTransition.startViewTransition(applyUpdate);
    } else {
      applyUpdate();
    }
  }, [currentPath]);

  return (
    <RouterContext.Provider value={{ currentPath, navigate, isKnownRoute }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}
