import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { useScrollDirection } from '../hooks/useMotionEffects';
import type { RoutePath } from '../types/site';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavDropdownItem {
  label: string;
  path: RoutePath;
}

interface NavItem {
  id: string;
  label: string;
  path: RoutePath;
  hash?: string;
  children?: NavDropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'services',
    label: 'Services',
    path: '/services',
    children: [
      { label: 'Services overview', path: '/services' },
      { label: 'Product development', path: '/services/product-development' },
      { label: 'Software services', path: '/services/software-services' },
      { label: 'Testing & V&V', path: '/services/testing' },
      { label: 'Engineering consulting', path: '/services/consulting' },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    path: '/industries',
    children: [
      { label: 'Industries overview', path: '/industries' },
      { label: 'Automotive & EV', path: '/industries/automotive' },
      { label: 'Aerospace', path: '/industries/aerospace' },
      { label: 'Agriculture', path: '/industries/agriculture' },
      { label: 'Medical devices', path: '/industries/medical' },
    ],
  },
  {
    id: 'how-we-work',
    label: 'How we work',
    path: '/',
    hash: 'how-we-work',
  },
  {
    id: 'delivery',
    label: 'Delivery models',
    path: '/delivery-models',
    children: [
      { label: 'Delivery models', path: '/delivery-models' },
      { label: 'Technical staffing', path: '/talent' },
      { label: 'Case studies', path: '/case-studies' },
      { label: 'Insights', path: '/insights' },
    ],
  },
  {
    id: 'careers',
    label: 'Careers',
    path: '/careers',
  },
  {
    id: 'about',
    label: 'About',
    path: '/about',
    children: [
      { label: 'About KatMine', path: '/about' },
      { label: 'Company profile & CIN', path: '/company' },
      { label: 'Leadership team', path: '/team' },
      { label: 'Design system', path: '/styleguide' },
    ],
  },
];

export function Navbar() {
  const { currentPath, navigate } = useRouter();
  const { scrolled, hidden } = useScrollDirection(140);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const hideHeader = hidden && !mobileOpen && openDropdown === null;

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        if (mobileOpen) {
          setMobileOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNav = (path: RoutePath, hash?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    navigate(path);
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 km-header-glass ${scrolled ? 'km-header-scrolled' : ''} ${
        hideHeader ? 'km-header-hidden' : ''
      }`}
    >
      <div className="km-container h-[72px] flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[var(--km-text)] font-extrabold text-base tracking-[0.06em]"
          aria-label="KatMine Technology Pvt. Ltd. Home"
        >
          <span
            className="w-3.5 h-3.5 rounded-[4px] bg-[var(--km-accent)] inline-block shrink-0"
            aria-hidden="true"
          />
          <span>KATMINE</span>
        </a>

        {/* Desktop Nav (>860px) */}
        <nav
          aria-label="Primary navigation"
          className="km-desktop-nav items-center gap-5 lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent =
              (!item.hash && currentPath === item.path) ||
              item.children?.some((child) => child.path === currentPath);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isExpanded = openDropdown === item.id;

            if (!hasChildren) {
              return (
                <a
                  key={item.id}
                  href={item.hash ? `/#${item.hash}` : item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path, item.hash);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`km-nav-link text-[15px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors ${
                    isCurrent
                      ? 'text-[var(--km-accent)] font-semibold km-nav-active'
                      : 'text-[var(--km-text-muted)] hover:text-[var(--km-text)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setOpenDropdown(null);
                  }
                }}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-haspopup="menu"
                  onClick={() => handleNav(item.path)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setOpenDropdown(item.id);
                    }
                  }}
                  className={`km-nav-link inline-flex items-center gap-1 text-[15px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[var(--km-accent)] font-semibold km-nav-active'
                      : 'text-[var(--km-text-muted)] hover:text-[var(--km-text)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-70 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && item.children && (
                  <div role="menu" className="absolute left-0 top-full pt-1 w-56 z-50">
                    <div className="rounded-[12px] border border-[var(--km-border)] bg-[var(--km-surface-elevated)] shadow-[var(--km-shadow-lg)] p-1.5">
                      {item.children.map((child) => {
                        const activeChild = currentPath === child.path;
                        return (
                          <a
                            key={child.path}
                            role="menuitem"
                            href={child.path}
                            onClick={(e) => {
                              e.preventDefault();
                              handleNav(child.path);
                            }}
                            aria-current={activeChild ? 'page' : undefined}
                            className={`flex items-center min-h-[40px] px-3 py-2 rounded-[8px] text-sm transition-colors ${
                              activeChild
                                ? 'bg-[var(--km-accent-soft)] text-[var(--km-accent)] font-semibold'
                                : 'text-[var(--km-text-secondary)] hover:bg-[var(--km-bg-alt)] hover:text-[var(--km-text)]'
                            }`}
                          >
                            {child.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop Right Group: Theme Switcher + Amber Contact CTA */}
        <div className="km-desktop-actions items-center gap-3 shrink-0">
          <ThemeSwitcher />
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className="km-btn km-btn-cta text-sm px-4 py-2 min-h-[40px]"
          >
            Contact us
          </a>
        </div>

        {/* Mobile Hamburger Toggle (<=860px) */}
        <button
          ref={mobileToggleRef}
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          data-testid="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="km-mobile-trigger items-center justify-center w-11 h-11 rounded-[10px] border border-[var(--km-border)] bg-[var(--km-surface)] text-[var(--km-text)] cursor-pointer shrink-0"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer (<=860px) */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="km-mobile-drawer border-t border-[var(--km-border)] bg-[var(--km-bg)] max-h-[calc(100dvh-72px)] overflow-y-auto"
        >
          <div className="km-container py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.hash ? `/#${item.hash}` : item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path, item.hash);
                  }}
                  className={`flex items-center min-h-[44px] py-3 text-[15px] font-semibold border-b border-[var(--km-border)]/50 ${
                    !item.hash && currentPath === item.path
                      ? 'text-[var(--km-accent)]'
                      : 'text-[var(--km-text)]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between gap-4 py-4 border-b border-[var(--km-border)]">
              <span className="text-[15px] font-medium text-[var(--km-text-muted)]">Theme</span>
              <ThemeSwitcher touchTarget="mobile" />
            </div>

            <div className="pt-4 pb-2">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/contact');
                }}
                className="km-btn km-btn-cta w-full"
              >
                Contact us
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
