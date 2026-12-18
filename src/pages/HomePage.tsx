import { ArrowRight, Check, CheckCircle2, Code2, Compass, Cpu, Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { EngineeringImage } from '../components/EngineeringImage';
import { RevealGroup } from '../components/EngineeringMotifs';
import { useRouter } from '../context/RouterContext';
import { COMPANY_FACTS } from '../data/katmineData';
import { useMagneticButton, useSpotlight } from '../hooks/useMotionEffects';
import type { RoutePath } from '../types/site';

const SERVICE_CARDS: {
  icon: typeof Cpu;
  title: string;
  description: string;
  bullets: string[];
  linkLabel: string;
  path: RoutePath;
}[] = [
  {
    icon: Cpu,
    title: 'Product Development',
    description:
      'Embedded product development from system architecture through to EVT and DVT.',
    bullets: [
      'Hardware design review and board bring-up',
      'Embedded C/C++ and RTOS firmware',
      'EVT / DVT verification support',
    ],
    linkLabel: 'Explore product development',
    path: '/services/product-development',
  },
  {
    icon: Code2,
    title: 'Software Services',
    description:
      'Clean, modular, standards-aligned software that fits your platform and toolchain.',
    bullets: [
      'Classic and Adaptive AUTOSAR',
      'Embedded Linux BSP, Yocto and U-Boot',
      'UDS diagnostics and MISRA C analysis',
    ],
    linkLabel: 'Explore software services',
    path: '/services/software-services',
  },
  {
    icon: CheckCircle2,
    title: 'Testing Services and Solutions',
    description:
      'Find the problem in the lab before your customer finds it in the field.',
    bullets: [
      'HIL, SIL and MIL testing',
      'NI LabVIEW, VeriStand and dSPACE automation',
      'Requirement traceability matrix (RTM)',
    ],
    linkLabel: 'Explore testing services',
    path: '/services/testing',
  },
  {
    icon: Compass,
    title: 'Engineering Consulting',
    description:
      'An experienced second opinion before small problems become big ones.',
    bullets: [
      'Architecture and risk audits',
      'ISO 26262 and ASPICE gap analysis',
      'CI/CD and tool-chain blueprints',
    ],
    linkLabel: 'Explore consulting',
    path: '/services/consulting',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Understand',
    detail: 'Product goals, requirements, platform and constraints.',
  },
  {
    step: '02',
    title: 'Plan',
    detail: 'Architecture, milestones, deliverables and verification criteria.',
  },
  {
    step: '03',
    title: 'Build',
    detail: 'Hardware reviews, board bring-up, firmware and integration.',
  },
  {
    step: '04',
    title: 'Verify',
    detail: 'Integration testing, EVT/DVT support and documented handover.',
  },
];

const TECH_GROUPS = [
  {
    title: 'Embedded and platforms',
    items: [
      'Embedded C/C++',
      'RTOS',
      'Embedded Linux',
      'Yocto',
      'U-Boot',
      'Classic AUTOSAR',
      'Adaptive AUTOSAR',
      'MISRA C',
    ],
  },
  {
    title: 'Networks and diagnostics',
    items: [
      'CAN',
      'CAN-FD',
      'LIN',
      'Automotive Ethernet',
      'SOME/IP',
      'UDS (ISO 14229)',
      'ISOBUS',
      'SAE J1939',
    ],
  },
  {
    title: 'Test and validation',
    items: [
      'HIL',
      'SIL',
      'MIL',
      'NI LabVIEW',
      'NI VeriStand',
      'dSPACE',
      'Requirement traceability',
    ],
  },
];

const INDUSTRY_CARDS: {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  linkLabel: string;
  path: RoutePath;
}[] = [
  {
    imageSrc: '/src/assets/images/industry_automotive_ev_1797590503596.jpg',
    imageAlt: 'Electric vehicle chassis architecture showing battery, inverter, and ECU harness routing',
    title: 'Automotive and EV',
    description:
      'ECU firmware, telematics, infotainment and lighting systems, validated with HIL and SIL benches.',
    linkLabel: 'View automotive',
    path: '/industries/automotive',
  },
  {
    imageSrc: '/src/assets/images/industry_aerospace_rig_1797590504693.jpg',
    imageAlt: 'Commercial aerospace hardware verification test bench and rack-mounted bus analyzers',
    title: 'Aerospace',
    description:
      'Requirements-driven verification rigs, HIL automation and traceability for high-reliability systems.',
    linkLabel: 'View aerospace',
    path: '/industries/aerospace',
  },
  {
    imageSrc: '/src/assets/images/industry_agriculture_tech_1797590504798.jpg',
    imageAlt: 'Agricultural tractor cab featuring ruggedized precision farming display terminal',
    title: 'Agriculture and Heavy Equipment',
    description:
      'Connected machinery controls and field automation, built around ISOBUS and SAE J1939.',
    linkLabel: 'View agriculture',
    path: '/industries/agriculture',
  },
  {
    imageSrc: '/src/assets/images/industry_medical_lab_1797590503009.jpg',
    imageAlt: 'Biomedical electronics engineering bench testing enclosed diagnostic sensor board',
    title: 'Medical Devices',
    description:
      'Careful firmware and verification, with documentation support for ISO 13485 and ISO 14971 workflows.',
    linkLabel: 'View medical',
    path: '/industries/medical',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const handleSpotlight = useSpotlight();
  const magneticCta = useMagneticButton(5);
  const [ambientPaused, setAmbientPaused] = useState(false);

  return (
    <div data-ambient-paused={ambientPaused ? 'true' : 'false'}>
      {/* 1. Split Hero Section */}
      <section className="km-hero-backdrop km-noise-overlay py-14 sm:py-20 lg:py-24 border-b border-[var(--km-border)]">
        <div className="km-ambient-glow" aria-hidden="true" />
        <div className="km-hero-beam" aria-hidden="true" />
        <div className="km-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="km-chip text-xs font-medium text-[var(--km-text)]">
                  Embedded · Software · Test &amp; Validation
                </span>
                <button
                  type="button"
                  onClick={() => setAmbientPaused((p) => !p)}
                  aria-pressed={ambientPaused}
                  aria-label={ambientPaused ? 'Play background ambient motion' : 'Pause background ambient motion'}
                  title={ambientPaused ? 'Play ambient glow' : 'Pause ambient glow'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--km-border)] bg-[var(--km-surface)] text-[11px] font-medium text-[var(--km-text-muted)] hover:text-[var(--km-text)] cursor-pointer transition-colors"
                >
                  {ambientPaused ? (
                    <Play className="w-3 h-3" aria-hidden="true" />
                  ) : (
                    <Pause className="w-3 h-3" aria-hidden="true" />
                  )}
                  <span>{ambientPaused ? 'Resume motion' : 'Pause motion'}</span>
                </button>
              </div>

              <h1
                className="font-extrabold tracking-[-0.03em] text-[var(--km-text)] leading-[1.06]"
                style={{ fontSize: 'var(--km-text-display)' }}
              >
                Safe, high-quality products, engineered end to end.
              </h1>

              <p className="text-base sm:text-[17px] text-[var(--km-text-muted)] leading-relaxed max-w-xl">
                KatMine is an engineering partner for embedded systems, software platforms, and test
                and validation, with offices in Pune and Bengaluru. Work with us as your extended
                team, or as an independent second opinion.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  onPointerMove={magneticCta.onPointerMove}
                  onPointerLeave={magneticCta.onPointerLeave}
                  className="km-btn km-btn-cta"
                >
                  Explore our services
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact');
                  }}
                  className="km-btn km-btn-secondary"
                >
                  Talk to an engineer
                </a>
              </div>
            </div>

            {/* Right Visual Frame + Overlapping Selective Glass Card */}
            <div className="lg:col-span-6">
              <div className="relative pb-10 sm:pb-12">
                <div className="rounded-[18px] border border-[var(--km-border)] overflow-hidden shadow-[var(--km-shadow-md)]">
                  <EngineeringImage
                    src="/src/assets/images/hero_embedded_lab_1797590504028.jpg"
                    alt="Embedded electronics and automotive ECU validation workbench with oscilloscope probes and prototype circuit board"
                    aspectClass="aspect-[4/3]"
                    priority
                  />
                </div>

                {/* Overlapping Glass Scope Card */}
                <div className="km-glass-card relative z-20 -mt-16 sm:mt-0 sm:absolute sm:left-5 sm:bottom-0 w-full sm:w-[82%] max-w-md space-y-3">
                  <p className="km-section-kicker">ENGINEERING SCOPE</p>
                  <ul className="space-y-2 text-sm font-medium text-[var(--km-text)]">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[var(--km-accent)] shrink-0" aria-hidden="true" />
                      <span>Embedded systems and hardware</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[var(--km-accent)] shrink-0" aria-hidden="true" />
                      <span>Software platforms and diagnostics</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[var(--km-accent)] shrink-0" aria-hidden="true" />
                      <span>Verification and test automation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified Anchor Metrics Strip */}
      <section className="py-10 border-b border-[var(--km-border)] bg-[var(--km-bg)]">
        <div className="km-container">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <dt className="text-3xl sm:text-4xl font-extrabold text-[var(--km-text)] km-mono">
                2022
              </dt>
              <dd className="text-sm text-[var(--km-text-muted)] mt-1">
                Year KatMine was incorporated
              </dd>
            </div>
            <div>
              <dt className="text-3xl sm:text-4xl font-extrabold text-[var(--km-text)] km-mono">
                4
              </dt>
              <dd className="text-sm text-[var(--km-text-muted)] mt-1">Core service lines</dd>
            </div>
            <div>
              <dt className="text-3xl sm:text-4xl font-extrabold text-[var(--km-text)] km-mono">
                4
              </dt>
              <dd className="text-sm text-[var(--km-text-muted)] mt-1">Industry focus areas</dd>
            </div>
            <div>
              <dt className="text-3xl sm:text-4xl font-extrabold text-[var(--km-text)] km-mono">
                2
              </dt>
              <dd className="text-sm text-[var(--km-text-muted)] mt-1">
                Offices: Pune and Bengaluru
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. What We Do — 4 Service Lines */}
      <section className="py-16 lg:py-24">
        <div className="km-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="km-section-kicker">WHAT WE DO</p>
            <h2
              className="font-extrabold tracking-[-0.025em] text-[var(--km-text)] leading-[1.12]"
              style={{ fontSize: 'var(--km-text-h2)' }}
            >
              Four service lines, one engineering team.
            </h2>
            <p className="text-base sm:text-[17px] text-[var(--km-text-muted)] leading-relaxed">
              Start with one and add others as the programme grows: consulting to define the
              architecture, product development to build it, software services to extend it, and
              testing to prove it works before launch.
            </p>
          </div>

          <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const isFeatured = idx === 0;
              return (
                <article
                  key={card.title}
                  onPointerMove={handleSpotlight}
                  className={`km-service-card justify-between p-7 ${
                    isFeatured ? 'km-gradient-border-card' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-[10px] bg-[var(--km-bg-alt)] border border-[var(--km-border)] flex items-center justify-center text-[var(--km-accent)]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3
                      className="font-bold text-[var(--km-text)]"
                      style={{ fontSize: 'var(--km-text-h3)' }}
                    >
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[var(--km-text-muted)] leading-relaxed">
                      {card.description}
                    </p>
                    <ul className="space-y-2 text-sm text-[var(--km-text)] pt-1">
                      {card.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3">
                    <a
                      href={card.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(card.path);
                      }}
                      className="km-arrow-link km-link-underline text-sm font-semibold text-[var(--km-accent)]"
                    >
                      <span>{card.linkLabel}</span>
                      <ArrowRight className="km-arrow-icon w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* 4. How We Work — 4 Steps */}
      <section
        id="how-we-work"
        className="py-16 lg:py-24 bg-[var(--km-bg-alt)] border-y border-[var(--km-border)]"
      >
        <div className="km-container space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="km-section-kicker">HOW WE WORK</p>
            <h2
              className="font-extrabold tracking-[-0.025em] text-[var(--km-text)] leading-[1.12]"
              style={{ fontSize: 'var(--km-text-h2)' }}
            >
              The same four steps on every engagement.
            </h2>
          </div>

          <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-[var(--km-accent)] pt-5 space-y-2.5"
              >
                <p className="km-mono text-xs font-semibold text-[var(--km-accent)]">
                  {item.step}
                </p>
                <h3
                  className="font-bold text-[var(--km-text)]"
                  style={{ fontSize: 'var(--km-text-h3)' }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--km-text-muted)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 5. Technology Stack Card */}
      <section className="py-16 lg:py-24">
        <div className="km-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="km-section-kicker">TECHNOLOGY</p>
            <h2
              className="font-extrabold tracking-[-0.025em] text-[var(--km-text)] leading-[1.12]"
              style={{ fontSize: 'var(--km-text-h2)' }}
            >
              The platforms, protocols and tools we work with.
            </h2>
          </div>

          <div className="km-card p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {TECH_GROUPS.map((group) => (
                <div key={group.title} className="space-y-4">
                  <h3 className="text-sm font-bold text-[var(--km-text)]">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span key={tech} className="km-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Industries */}
      <section className="py-16 lg:py-24 bg-[var(--km-bg-alt)] border-y border-[var(--km-border)]">
        <div className="km-container space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="km-section-kicker">INDUSTRIES</p>
            <h2
              className="font-extrabold tracking-[-0.025em] text-[var(--km-text)] leading-[1.12]"
              style={{ fontSize: 'var(--km-text-h2)' }}
            >
              Where we focus our engineering.
            </h2>
            <p className="text-base sm:text-[17px] text-[var(--km-text-muted)] leading-relaxed">
              Each vertical has its own standards, buses and verification expectations. We build
              the team around them rather than the other way round.
            </p>
          </div>

          <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRY_CARDS.map((ind) => (
              <article
                key={ind.title}
                onPointerMove={handleSpotlight}
                className="km-industry-card p-0 overflow-hidden justify-between"
              >
                <div>
                  <div className="border-b border-[var(--km-border)]">
                    <EngineeringImage
                      src={ind.imageSrc}
                      alt={ind.imageAlt}
                      aspectClass="aspect-[16/10]"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <h3 className="text-lg font-bold text-[var(--km-text)] leading-snug">
                      {ind.title}
                    </h3>
                    <p className="text-sm text-[var(--km-text-muted)] leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={ind.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(ind.path);
                    }}
                    className="km-arrow-link km-link-underline text-sm font-semibold text-[var(--km-accent)]"
                  >
                    <span>{ind.linkLabel}</span>
                    <ArrowRight className="km-arrow-icon w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 7. Delivery Models */}
      <section className="py-16 lg:py-24">
        <div className="km-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="km-section-kicker">DELIVERY MODELS</p>
            <h2
              className="font-extrabold tracking-[-0.025em] text-[var(--km-text)] leading-[1.12]"
              style={{ fontSize: 'var(--km-text-h2)' }}
            >
              Engage the way that suits your project.
            </h2>
            <p className="text-base text-[var(--km-text-muted)] leading-relaxed">
              Every model carries the same commitments: high quality standards, project ownership,
              shortest turnaround, and delivery on budget and on time.
            </p>
            <div className="pt-1">
              <a
                href="/delivery-models"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/delivery-models');
                }}
                className="km-link-underline km-arrow-link text-sm font-semibold text-[var(--km-accent)]"
              >
                <span>Compare delivery models</span>
                <ArrowRight className="km-arrow-icon w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[var(--km-border)] border-t border-b border-[var(--km-border)]">
            <div className="py-6 space-y-1.5">
              <h3 className="text-lg font-bold text-[var(--km-text)]">Staff augmentation</h3>
              <p className="text-sm text-[var(--km-text-muted)]">
                Extend your team with embedded, hardware and verification specialists.
              </p>
            </div>
            <div className="py-6 space-y-1.5">
              <h3 className="text-lg font-bold text-[var(--km-text)]">
                Offshore development support
              </h3>
              <p className="text-sm text-[var(--km-text-muted)]">
                Hand defined workstreams to a dedicated KatMine team.
              </p>
            </div>
            <div className="py-6 space-y-1.5">
              <h3 className="text-lg font-bold text-[var(--km-text)]">Automation</h3>
              <p className="text-sm text-[var(--km-text-muted)]">
                Automate regression suites and test benches to shorten turnaround.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7B. Why KatMine & Corporate Snapshot */}
      <section className="py-14 bg-[var(--km-bg-alt)] border-t border-[var(--km-border)]">
        <div className="km-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="km-section-kicker">WHY KATMINE</p>
              <h2
                className="font-extrabold tracking-[-0.025em] text-[var(--km-text)] leading-[1.12]"
                style={{ fontSize: 'var(--km-text-h2)' }}
              >
                Built around quality, ownership, and predictable delivery.
              </h2>
              <p className="text-sm sm:text-base text-[var(--km-text-muted)] leading-relaxed">
                {COMPANY_FACTS.legalName} provides engineering services and consulting in embedded
                systems, test and validation, application development, and IT solutions.
              </p>
              <p className="km-mono text-xs text-[var(--km-text-muted)] pt-1">
                CIN: {COMPANY_FACTS.cin} · Incorporated {COMPANY_FACTS.incorporatedDate} ({COMPANY_FACTS.roc})
              </p>
              <div className="flex flex-wrap gap-5 pt-2 text-sm font-semibold">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about');
                  }}
                  className="km-link-underline text-[var(--km-accent)]"
                >
                  About KatMine
                </a>
                <a
                  href="/company"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/company');
                  }}
                  className="km-link-underline text-[var(--km-accent)]"
                >
                  Company profile
                </a>
                <a
                  href="/team"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/team');
                  }}
                  className="km-link-underline text-[var(--km-accent)]"
                >
                  Leadership team
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {COMPANY_FACTS.principles.map((item) => (
                <article key={item.title} className="km-stat-card p-5">
                  <h3 className="text-sm font-bold text-[var(--km-text)]">{item.title}</h3>
                  <p className="text-xs text-[var(--km-text-muted)] leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Case Studies Template Placeholder */}
      <section className="py-16 lg:py-24 border-y border-[var(--km-border)]">
        <div className="km-container space-y-8">
          <div className="space-y-3">
            <p className="km-section-kicker">CASE STUDIES</p>
            <h2
              className="font-extrabold tracking-[-0.025em] text-[var(--km-text)] leading-[1.12]"
              style={{ fontSize: 'var(--km-text-h2)' }}
            >
              Approved project stories will appear here.
            </h2>
            <p className="text-sm sm:text-base text-[var(--km-text-muted)]">
              Template only. Each story is published with the client’s permission and verified
              outcomes.
            </p>
          </div>

          <a
            href="/case-studies"
            onClick={(e) => {
              e.preventDefault();
              navigate('/case-studies');
            }}
            className="block rounded-[18px] border border-dashed border-[var(--km-border-strong)] bg-[var(--km-surface)] p-6 sm:p-8 hover:border-[var(--km-accent)] transition-colors"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs font-medium text-[var(--km-text-muted)]">Client</p>
                <p className="km-mono text-xs font-semibold text-[var(--km-text)] mt-1">
                  [APPROVED CLIENT NAME]
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--km-text-muted)]">Challenge</p>
                <p className="km-mono text-xs font-semibold text-[var(--km-text)] mt-1">
                  [VERIFIED CHALLENGE]
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--km-text-muted)]">Approach</p>
                <p className="km-mono text-xs font-semibold text-[var(--km-text)] mt-1">
                  [SERVICES DELIVERED]
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--km-text-muted)]">Outcome</p>
                <p className="km-mono text-xs font-semibold text-[var(--km-text)] mt-1">
                  [MEASURED OUTCOME]
                </p>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* 9. Bottom Selective Glass Contact CTA */}
      <ContactCtaBanner
        heading="Let's talk about your project."
        description="Tell us what you are building. An engineer reads your message and replies with questions or a call to clarify scope."
        useDirectLinks
      />
    </div>
  );
}
