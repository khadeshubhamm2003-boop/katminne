import { ArrowRight, ChevronDown, Eye, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ThemeSwitcher } from '../components/ThemeSwitcher';
import { useRouter } from '../context/RouterContext';
import { useTheme } from '../context/ThemeContext';
import { COMPANY_FACTS, ROUTE_METADATA } from '../data/katmineData';
import { useSpotlight } from '../hooks/useMotionEffects';

export function PrivacyPage() {
  return (
    <div>
      <section className="py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Privacy Policy (DPDP Act 2023)
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)]">
              How {COMPANY_FACTS.legalName} collects, retains, and protects personal data submitted
              through this website.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container max-w-4xl space-y-8">
          <article className="km-card space-y-3">
            <h2 className="text-lg font-bold text-[var(--km-text)]">
              1. Data Fiduciary Identity
            </h2>
            <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
              {COMPANY_FACTS.legalName} (CIN: <span className="km-mono">{COMPANY_FACTS.cin}</span>
              ), Registered Office: SN. 44/4/2, Aswad Park, Flat No. 2, Datta Nagar, Ambegaon BK.,
              Pune, Maharashtra 411046, India. We do not sell personal data to third parties.
            </p>
          </article>

          <article className="km-card space-y-3">
            <h2 className="text-lg font-bold text-[var(--km-text)]">
              2. Purpose &amp; Retention Schedules
            </h2>
            <ul className="space-y-2 text-sm text-[var(--km-text-secondary)] leading-relaxed">
              <li>
                <strong className="text-[var(--km-text)]">Contact Enquiries:</strong> Retained for
                up to 24 months to respond to technical and commercial enquiries.
              </li>
              <li>
                <strong className="text-[var(--km-text)]">Job Applications:</strong> Retained for
                up to 12 months strictly for recruitment evaluation and hiring communications.
              </li>
              <li>
                <strong className="text-[var(--km-text)]">Consent Audit Records:</strong> Retained
                for 3 years as compliance evidence under India’s Digital Personal Data Protection
                Act, 2023.
              </li>
            </ul>
          </article>

          <article className="km-card space-y-3">
            <h2 className="text-lg font-bold text-[var(--km-text)]">
              3. Data Principal Rights &amp; Grievance Officer
            </h2>
            <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
              You may request access, correction, erasure, or withdrawal of consent at any time by
              writing to{' '}
              <a href={COMPANY_FACTS.emailHref} className="text-[var(--km-accent)] underline">
                {COMPANY_FACTS.email}
              </a>{' '}
              or by post to Pawar Heights, Office No 7, CTS No 791, Bhandarkar Road, Shivajinagar,
              Pune 411004, India.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  return (
    <div>
      <section className="py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container">
          <Breadcrumbs items={[{ label: 'Terms of Service' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Terms of Service
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)]">
              Terms governing access to and use of the {COMPANY_FACTS.legalName} website.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container max-w-4xl space-y-6">
          <article className="km-card space-y-3">
            <h2 className="text-lg font-bold text-[var(--km-text)]">
              1. Informational Scope &amp; Non-Binding Descriptions
            </h2>
            <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
              Content on this website describes general engineering services and capabilities of{' '}
              {COMPANY_FACTS.legalName}. Formal project deliverables, service levels, intellectual
              property terms, and pricing are governed exclusively by executed Master Services
              Agreements (MSAs) or Statements of Work (SOWs).
            </p>
          </article>

          <article className="km-card space-y-3">
            <h2 className="text-lg font-bold text-[var(--km-text)]">
              2. Governing Law &amp; Jurisdiction
            </h2>
            <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
              These terms are governed by the laws of India. Registered Office: SN. 44/4/2, Aswad
              Park, Flat No. 2, Datta Nagar, Ambegaon BK., Pune, Maharashtra 411046. Questions may
              be directed to{' '}
              <a href={COMPANY_FACTS.emailHref} className="text-[var(--km-accent)] underline">
                {COMPANY_FACTS.email}
              </a>
              .
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

export function StyleguidePage() {
  const { navigate } = useRouter();
  const { mode, resolvedTheme, reducedMotion, setReducedMotion } = useTheme();
  const handleSpotlight = useSpotlight();
  const [demoRoleOpen, setDemoRoleOpen] = useState(false);

  const timingTokens = [
    { token: '--km-duration-instant', ms: '100ms', use: 'Button active press, immediate feedback' },
    { token: '--km-duration-fast', ms: '150ms', use: 'Nav underline, link hover, arrow slide, focus ring' },
    { token: '--km-duration-normal', ms: '250ms', use: 'Card lift, header glass scroll, route crossfade' },
    { token: '--km-duration-moderate', ms: '350ms', use: 'Mobile drawer slide & progressive panels' },
    { token: '--km-duration-slow', ms: '500ms', use: 'Section entrance reveals & SVG connector draw' },
    { token: '--km-duration-cinematic', ms: '800ms', use: 'Hero entrance focal pacing' },
    { token: '--km-duration-ambient', ms: '16s', use: 'Homepage ambient radial glow (pausable)' },
  ];

  const pageShades = [
    { name: 'Primary', token: 'primary', path: '/', desc: 'Teal & amber ambient hero for Home, Delivery Models, Careers, and Contact.' },
    { name: 'Services', token: 'services', path: '/services', desc: 'Cool slate-cyan surface tint paired with dot-matrix & tech-grid textures.' },
    { name: 'Industries', token: 'industries', path: '/industries', desc: 'Clean cyan-teal domain gradients tailored to safety-critical sectors.' },
    { name: 'Company', token: 'company', path: '/about', desc: 'Restrained navy-indigo tint for About, Company Profile, and Leadership.' },
    { name: 'Resources', token: 'resources', path: '/insights', desc: 'Neutral stone-slate gradient for Talent, Case Studies, Insights, and Styleguide.' },
    { name: 'Legal & Utility', token: 'plain', path: '/privacy', desc: 'Zero-distraction solid surface for Privacy Policy, Terms, and HTML Sitemap.' },
  ];

  const lightTokens = [
    { name: 'Background', hex: '#f5f7fb' },
    { name: 'Alt band', hex: '#e9eff7' },
    { name: 'Surface', hex: '#ffffff' },
    { name: 'Text', hex: '#0b1530' },
    { name: 'Muted text', hex: '#475569' },
    { name: 'Border', hex: '#d3dce9' },
    { name: 'Accent', hex: '#0f766e' },
    { name: 'Call to action', hex: '#f59e0b' },
    { name: 'Focus ring', hex: '#0369a1' },
    { name: 'Selected control', hex: '#0a1e4a' },
  ];

  const darkTokens = [
    { name: 'Background', hex: '#070d1c' },
    { name: 'Alt band', hex: '#0b1429' },
    { name: 'Surface', hex: '#0f1a33' },
    { name: 'Text', hex: '#eaf0ff' },
    { name: 'Muted text', hex: '#a9b6d3' },
    { name: 'Border', hex: '#1f2e52' },
    { name: 'Accent', hex: '#2dd4bf' },
    { name: 'Call to action', hex: '#f59e0b' },
    { name: 'Focus ring', hex: '#7dd3fc' },
    { name: 'Selected control', hex: '#22345f' },
  ];

  const contrastLight = [
    { pair: 'Body text on background', ratio: '16.8:1 pass', badgeBg: '#ffffff', badgeColor: '#0b1530' },
    { pair: 'Muted text on background', ratio: '7.1:1 pass', badgeBg: '#ffffff', badgeColor: '#475569' },
    { pair: 'Muted text on surface', ratio: '7.6:1 pass', badgeBg: '#ffffff', badgeColor: '#475569' },
    { pair: 'Accent text on background', ratio: '5.1:1 pass', badgeBg: '#ffffff', badgeColor: '#0f766e' },
    { pair: 'Button text on call to action', ratio: '8.4:1 pass', badgeBg: '#f59e0b', badgeColor: '#0b1530' },
    { pair: 'Focus ring on background (3:1)', ratio: '5.5:1 pass', badgeBg: '#ffffff', badgeColor: '#0369a1' },
  ];

  const contrastDark = [
    { pair: 'Body text on background', ratio: '17.0:1 pass', badgeBg: '#0f1a33', badgeColor: '#eaf0ff' },
    { pair: 'Muted text on background', ratio: '9.5:1 pass', badgeBg: '#0f1a33', badgeColor: '#a9b6d3' },
    { pair: 'Muted text on surface', ratio: '8.5:1 pass', badgeBg: '#0f1a33', badgeColor: '#a9b6d3' },
    { pair: 'Accent text on background', ratio: '10.4:1 pass', badgeBg: '#0f1a33', badgeColor: '#2dd4bf' },
    { pair: 'Button text on call to action', ratio: '8.4:1 pass', badgeBg: '#f59e0b', badgeColor: '#0b1530' },
    { pair: 'Focus ring on background (3:1)', ratio: '11.6:1 pass', badgeBg: '#0f1a33', badgeColor: '#7dd3fc' },
  ];

  return (
    <div>
      <section className="km-shade-hero km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Design System Styleguide' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="km-section-kicker">KATMINE · DESIGN SYSTEM</p>
            <h1
              className="font-extrabold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              One token set, two themes, three modes.
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-muted)] leading-relaxed">
              Every colour, surface, shadow, and motion timing is a CSS custom property. Light and
              Dark swap the values; System follows the visitor’s operating system until they choose
              otherwise. Glass is reserved for the header, hero scope card, and contact form.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-12">
          {/* Active Live Switcher & Motion Control */}
          <div className="km-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-base font-bold text-[var(--km-text)]">
                Live Theme &amp; Motion Controls
              </h2>
              <p className="text-xs text-[var(--km-text-muted)] km-mono mt-1">
                Mode: {mode} · Resolved: {resolvedTheme} · Reduced motion:{' '}
                {reducedMotion ? 'on' : 'off'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ThemeSwitcher showLabels />
              <button
                type="button"
                aria-pressed={reducedMotion}
                onClick={() => setReducedMotion(!reducedMotion)}
                className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border text-xs font-semibold cursor-pointer transition-colors ${
                  reducedMotion
                    ? 'bg-[var(--km-primary)] text-[var(--km-primary-text)] border-[var(--km-primary)]'
                    : 'bg-[var(--km-surface)] text-[var(--km-text)] border-[var(--km-border-strong)] hover:bg-[var(--km-bg-alt)]'
                }`}
              >
                {reducedMotion ? (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{reducedMotion ? 'Reduced motion: ON' : 'Reduced motion: OFF'}</span>
              </button>
            </div>
          </div>

          {/* Side-by-Side Light & Dark Specification Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Light Theme Card */}
            <article className="rounded-[18px] border border-[#d3dce9] bg-[#f5f7fb] text-[#0b1530] p-6 sm:p-8 space-y-7">
              <div>
                <h2 className="text-2xl font-extrabold text-[#0b1530]">Light theme</h2>
                <p className="text-sm text-[#475569] mt-1">
                  Cool off-white ground, white surfaces, navy ink.
                </p>
              </div>

              <div className="space-y-3">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#0f766e] uppercase">
                  Colour tokens
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {lightTokens.map((t) => (
                    <div key={t.name} className="flex items-center gap-3">
                      <span
                        className="w-8 h-8 rounded-lg border border-[#d3dce9] shrink-0"
                        style={{ backgroundColor: t.hex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#0b1530] truncate">{t.name}</p>
                        <p className="km-mono text-[11px] text-[#475569]">{t.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#0f766e] uppercase">
                  Contrast (WCAG 2.2 AA)
                </p>
                <ul className="space-y-2 text-xs">
                  {contrastLight.map((c) => (
                    <li key={c.pair} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[#0b1530]">
                        <span
                          className="w-7 h-7 rounded-md border border-[#d3dce9] flex items-center justify-center font-bold shrink-0"
                          style={{ backgroundColor: c.badgeBg, color: c.badgeColor }}
                        >
                          Aa
                        </span>
                        <span>{c.pair}</span>
                      </span>
                      <span className="km-mono text-[#475569] shrink-0">{c.ratio}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#0f766e] uppercase">
                  Buttons and links
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-4 py-2 rounded-[8px] bg-[#f59e0b] text-[#0b1530] text-xs font-bold">
                    Primary action
                  </span>
                  <span className="px-4 py-2 rounded-[8px] bg-[#ffffff] border border-[#d3dce9] text-[#0b1530] text-xs font-bold">
                    Secondary
                  </span>
                  <span className="text-xs font-semibold text-[#0f766e] underline">Text link</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#0f766e] uppercase">
                  Chips
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Embedded C/C++', 'AUTOSAR', 'HIL'].map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded-full bg-[#ffffff] border border-[#d3dce9] text-[#0b1530] text-xs font-medium"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#0f766e] uppercase">
                  Glass card (selective)
                </p>
                <div className="relative rounded-xl border border-[#d3dce9] p-5 overflow-hidden bg-[#e9eff7]">
                  <div className="rounded-xl bg-white/92 backdrop-blur-md border border-[#d3dce9] p-4 space-y-1">
                    <p className="text-sm font-bold text-[#0b1530]">Engineering scope</p>
                    <p className="text-xs text-[#475569]">
                      Blur 12px, 92% fill, 1px border. Text &amp; accent keep 4.5:1 over imagery.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Dark Theme Card */}
            <article className="rounded-[18px] border border-[#1f2e52] bg-[#070d1c] text-[#eaf0ff] p-6 sm:p-8 space-y-7">
              <div>
                <h2 className="text-2xl font-extrabold text-[#eaf0ff]">Dark theme</h2>
                <p className="text-sm text-[#a9b6d3] mt-1">
                  Deep navy ground, raised blue surfaces, soft teal accent.
                </p>
              </div>

              <div className="space-y-3">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#2dd4bf] uppercase">
                  Colour tokens
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {darkTokens.map((t) => (
                    <div key={t.name} className="flex items-center gap-3">
                      <span
                        className="w-8 h-8 rounded-lg border border-[#1f2e52] shrink-0"
                        style={{ backgroundColor: t.hex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#eaf0ff] truncate">{t.name}</p>
                        <p className="km-mono text-[11px] text-[#a9b6d3]">{t.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#2dd4bf] uppercase">
                  Contrast (WCAG 2.2 AA)
                </p>
                <ul className="space-y-2 text-xs">
                  {contrastDark.map((c) => (
                    <li key={c.pair} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[#eaf0ff]">
                        <span
                          className="w-7 h-7 rounded-md border border-[#1f2e52] flex items-center justify-center font-bold shrink-0"
                          style={{ backgroundColor: c.badgeBg, color: c.badgeColor }}
                        >
                          Aa
                        </span>
                        <span>{c.pair}</span>
                      </span>
                      <span className="km-mono text-[#a9b6d3] shrink-0">{c.ratio}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#2dd4bf] uppercase">
                  Buttons and links
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-4 py-2 rounded-[8px] bg-[#f59e0b] text-[#0b1530] text-xs font-bold">
                    Primary action
                  </span>
                  <span className="px-4 py-2 rounded-[8px] bg-[#0f1a33] border border-[#1f2e52] text-[#eaf0ff] text-xs font-bold">
                    Secondary
                  </span>
                  <span className="text-xs font-semibold text-[#2dd4bf] underline">Text link</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#2dd4bf] uppercase">
                  Chips
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Embedded C/C++', 'AUTOSAR', 'HIL'].map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded-full bg-[#0f1a33] border border-[#1f2e52] text-[#eaf0ff] text-xs font-medium"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="km-mono text-xs font-semibold tracking-wider text-[#2dd4bf] uppercase">
                  Glass card (selective)
                </p>
                <div className="relative rounded-xl border border-[#1f2e52] p-5 overflow-hidden bg-[#0b1429]">
                  <div className="rounded-xl bg-[#0f1a33]/86 backdrop-blur-md border border-[#1f2e52] p-4 space-y-1">
                    <p className="text-sm font-bold text-[#eaf0ff]">Engineering scope</p>
                    <p className="text-xs text-[#a9b6d3]">
                      Blur 12px, 86% fill, 1px border. Text &amp; accent keep 4.5:1 over imagery.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Typography & Scale Reference */}
          <div className="km-card space-y-6">
            <p className="km-section-kicker">TYPOGRAPHY · PLUS JAKARTA SANS / JETBRAINS MONO</p>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline">
                <span className="md:col-span-3 km-mono text-xs text-[var(--km-text-muted)]">
                  Display 58 / 800
                </span>
                <p className="md:col-span-9 text-3xl sm:text-5xl font-extrabold text-[var(--km-text)]">
                  Engineered end to end
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline">
                <span className="md:col-span-3 km-mono text-xs text-[var(--km-text-muted)]">
                  H2 40 / 800
                </span>
                <p className="md:col-span-9 text-2xl sm:text-4xl font-extrabold text-[var(--km-text)]">
                  Four service lines
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline">
                <span className="md:col-span-3 km-mono text-xs text-[var(--km-text-muted)]">
                  H3 22 / 700
                </span>
                <p className="md:col-span-9 text-xl font-bold text-[var(--km-text)]">
                  Testing Services and Solutions
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline">
                <span className="md:col-span-3 km-mono text-xs text-[var(--km-text-muted)]">
                  Body 17 / 400
                </span>
                <p className="md:col-span-9 text-base text-[var(--km-text-muted)]">
                  Clean, modular, standards-aligned software that fits your platform and toolchain.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline">
                <span className="md:col-span-3 km-mono text-xs text-[var(--km-text-muted)]">
                  Small 15 / 500
                </span>
                <p className="md:col-span-9 text-[15px] font-medium text-[var(--km-text-muted)]">
                  Pune · Bengaluru
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline">
                <span className="md:col-span-3 km-mono text-xs text-[var(--km-text-muted)]">
                  Label 13 / mono
                </span>
                <p className="md:col-span-9 km-section-kicker">WHAT WE DO</p>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--km-border)] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[var(--km-text-muted)]">
              <span>
                <strong className="text-[var(--km-text)]">Spacing:</strong> 4 · 8 · 12 · 16 · 24 ·
                32 · 48 · 64 · 96
              </span>
              <span>
                <strong className="text-[var(--km-text)]">Radii:</strong> 8 buttons · 10 controls ·
                18 cards · 999 chips
              </span>
              <span>
                <strong className="text-[var(--km-text)]">Container:</strong> 1240 max, 32 gutter
              </span>
              <span>
                <strong className="text-[var(--km-text)]">Breakpoint:</strong> 860 nav collapses
              </span>
              <span>
                <strong className="text-[var(--km-text)]">Targets:</strong> 44px minimum
              </span>
            </div>
          </div>

          {/* Card Architecture Demo */}
          <div className="space-y-4">
            <div>
              <p className="km-section-kicker">CARD ARCHITECTURE</p>
              <h2 className="text-2xl font-bold text-[var(--km-text)] mt-1">
                Solution, Gradient Border, Stat &amp; Expandable Cards
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Tier 1: Spotlight Solution */}
              <article
                onPointerMove={handleSpotlight}
                className="km-solution-card justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="km-chip text-xs">Variant 1 · Solution Card</span>
                  <h3 className="text-lg font-bold text-[var(--km-text)]">
                    Cursor Spotlight &amp; Gradient
                  </h3>
                  <p className="text-sm text-[var(--km-text-muted)]">
                    Used on Services and Industries. Hovering glides up 4px with a subtle radial
                    pointer spotlight on fine pointers.
                  </p>
                </div>
                <span className="km-arrow-link inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--km-accent)]">
                  <span>Inspect arrow motion</span>
                  <ArrowRight className="w-4 h-4 km-arrow-icon" aria-hidden="true" />
                </span>
              </article>

              {/* Hairline Gradient Border */}
              <article className="km-gradient-border-card justify-between gap-4">
                <div className="space-y-2">
                  <span className="km-chip text-xs">Variant 2 · Hairline Gradient Border</span>
                  <h3 className="text-lg font-bold text-[var(--km-text)]">
                    Featured Comparison &amp; Delivery
                  </h3>
                  <p className="text-sm text-[var(--km-text-muted)]">
                    1px teal-to-amber hairline border reserved for featured engagements, Vision &amp;
                    Mission, and delivery comparisons.
                  </p>
                </div>
                <span className="km-mono text-xs text-[var(--km-accent)]">1px border-box mask</span>
              </article>

              {/* Tier 2: Stat/Info */}
              <article className="km-stat-card justify-between gap-4">
                <div className="space-y-2">
                  <span className="km-chip text-xs">Variant 3 · Info &amp; Stat Card</span>
                  <h3 className="text-lg font-bold text-[var(--km-text)]">
                    Calm Structural Density
                  </h3>
                  <p className="text-sm text-[var(--km-text-muted)]">
                    Used for delivery principles, verified anchor facts, and governance rows so
                    informational grids stay scannable without visual noise.
                  </p>
                </div>
                <p className="km-mono text-xs text-[var(--km-text-muted)]">CIN: U72200PN2022PTC208931</p>
              </article>

              {/* Tier 3: Expandable */}
              <article className="km-card km-card-interactive justify-between gap-4">
                <div className="space-y-2">
                  <span className="km-chip text-xs">Variant 4 · Expandable Bio / Role</span>
                  <h3 className="text-lg font-bold text-[var(--km-text)]">
                    Progressive Disclosure
                  </h3>
                  <p className="text-sm text-[var(--km-text-muted)]">
                    Used on Careers &amp; Leadership Team to keep summaries clean while letting users
                    expand skill stacks and qualifications inline.
                  </p>
                  {demoRoleOpen && (
                    <div
                      id="styleguide-role-demo"
                      className="pt-2 border-t border-[var(--km-border)] flex flex-wrap gap-1.5"
                    >
                      {['Embedded C', 'AUTOSAR', 'HIL'].map((tag) => (
                        <span key={tag} className="km-chip text-xs km-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  aria-expanded={demoRoleOpen}
                  aria-controls="styleguide-role-demo"
                  onClick={() => setDemoRoleOpen((v) => !v)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[8px] border border-[var(--km-border)] text-xs font-semibold text-[var(--km-text)] hover:bg-[var(--km-bg-alt)] cursor-pointer"
                >
                  <span>{demoRoleOpen ? 'Hide stack preview' : 'Toggle stack preview'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      demoRoleOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </article>
            </div>
          </div>

          {/* Page Shades Reference */}
          <div className="km-card space-y-6">
            <div>
              <p className="km-section-kicker">PAGE SHADES · DATA-SHADE ATTRIBUTE</p>
              <h2 className="text-xl font-bold text-[var(--km-text)] mt-1">
                Six Section Tints Across All 24 Routes
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pageShades.map((shade) => (
                <div
                  key={shade.token}
                  data-shade={shade.token}
                  className="km-shade-hero rounded-[14px] border border-[var(--km-border)] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="relative z-10 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[var(--km-text)]">{shade.name}</h3>
                      <span className="km-mono text-[11px] text-[var(--km-accent)]">
                        [{shade.token}]
                      </span>
                    </div>
                    <p className="text-xs text-[var(--km-text-muted)] leading-relaxed">
                      {shade.desc}
                    </p>
                  </div>
                  <a
                    href={shade.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(shade.path);
                    }}
                    className="relative z-10 km-link-underline text-xs font-semibold text-[var(--km-accent)] self-start"
                  >
                    Open {shade.path}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Timing & Easing Tokens Table */}
          <div className="km-card space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <p className="km-section-kicker">TIMING &amp; MOTION TOKENS</p>
                <h2 className="text-xl font-bold text-[var(--km-text)] mt-1">
                  Unified Motion Curve &amp; Durations
                </h2>
              </div>
              <span className="km-mono text-xs text-[var(--km-accent)]">
                --km-ease-standard: cubic-bezier(0.4, 0, 0.2, 1)
              </span>
            </div>

            <div className="divide-y divide-[var(--km-border)]">
              {timingTokens.map((row) => (
                <div
                  key={row.token}
                  className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs"
                >
                  <span className="sm:col-span-4 km-mono font-semibold text-[var(--km-text)]">
                    {row.token}
                  </span>
                  <span className="sm:col-span-2 km-mono font-bold text-[var(--km-accent)]">
                    {row.ms}
                  </span>
                  <span className="sm:col-span-6 text-[var(--km-text-muted)]">{row.use}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SitemapPage() {
  const { navigate } = useRouter();
  const sections = ['Primary', 'Services', 'Industries', 'Company', 'Resources', 'Legal'] as const;

  return (
    <div>
      <section className="km-shade-hero py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container">
          <Breadcrumbs items={[{ label: 'HTML Sitemap' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              HTML Sitemap
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)]">
              Complete directory of all {ROUTE_METADATA.length} pages across the KatMine website.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => {
            const routes = ROUTE_METADATA.filter((r) => r.section === section);
            return (
              <article key={section} className="km-card space-y-3">
                <h2 className="text-base font-bold text-[var(--km-text)]">{section}</h2>
                <ul className="space-y-2 text-sm">
                  {routes.map((route) => (
                    <li key={route.path}>
                      <a
                        href={route.path}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(route.path);
                        }}
                        className="km-link-underline text-[var(--km-accent)] inline-flex items-center gap-1.5"
                      >
                        <span>{route.label}</span>
                        <span className="text-xs text-[var(--km-text-muted)] km-mono">
                          ({route.path})
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  const { navigate } = useRouter();

  return (
    <section className="km-bg-tech-grid-masked km-noise-overlay relative overflow-hidden py-24">
      <div className="km-container relative z-10 max-w-xl">
        <div className="km-card km-gentle-float text-center items-center p-8 sm:p-10 space-y-5">
          <p className="text-sm font-semibold text-[var(--km-accent)] km-mono">HTTP 404</p>
          <h1
            className="font-bold tracking-tight text-[var(--km-text)]"
            style={{ fontSize: 'var(--km-text-h1)' }}
          >
            Page Not Found
          </h1>
          <p className="text-base text-[var(--km-text-secondary)]">
            The requested URL does not match an active page on KatMine Technology Pvt. Ltd.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="km-btn km-btn-primary km-arrow-link"
            >
              <span>Return Home</span>
              <ArrowRight className="w-4 h-4 km-arrow-icon" aria-hidden="true" />
            </a>
            <a
              href="/sitemap"
              onClick={(e) => {
                e.preventDefault();
                navigate('/sitemap');
              }}
              className="km-btn km-btn-secondary"
            >
              View HTML Sitemap
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
