import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { EngineeringImage } from '../components/EngineeringImage';
import {
  CircuitTracesBackdrop,
  DataPacketBackdrop,
  NetworkNodesBackdrop,
  RevealGroup,
} from '../components/EngineeringMotifs';
import { useRouter } from '../context/RouterContext';
import { COMPANY_FACTS, DELIVERY_MODELS, SERVICE_DETAILS } from '../data/katmineData';
import { useSpotlight } from '../hooks/useMotionEffects';
import type { ServiceDetail } from '../types/site';

const SERVICE_MEDIA: Record<ServiceDetail['slug'], { src: string; alt: string }> = {
  'product-development': {
    src: '/src/assets/images/hero_embedded_lab_1797590504028.jpg',
    alt: 'Embedded prototype PCB during hardware bring-up with oscilloscope probes and analyzer',
  },
  'software-services': {
    src: '/src/assets/images/hero_embedded_lab_1797590504028.jpg',
    alt: 'Embedded microcontroller and software validation bench with bus interface hardware',
  },
  testing: {
    src: '/src/assets/images/service_hil_rack_1797590506669.jpg',
    alt: 'Modular 19-inch Hardware-in-the-Loop automated test rack in validation laboratory',
  },
  consulting: {
    src: '/src/assets/images/service_hil_rack_1797590506669.jpg',
    alt: 'Automated verification rack and instrumentation suite supporting engineering process audits',
  },
};

export function ServicesPage() {
  const { navigate } = useRouter();
  const handleSpotlight = useSpotlight();

  return (
    <div>
      <section className="km-bg-dot-matrix-masked km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <NetworkNodesBackdrop />
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Services' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Engineering services, from first schematic to automated validation.
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              Four integrated practices covering hardware bring-up, embedded software platforms,
              HIL/SIL/MIL verification, and technical consulting.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_DETAILS.map((service, idx) => (
            <article
              key={service.slug}
              onPointerMove={handleSpotlight}
              className="km-service-card justify-between"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-[var(--km-text-muted)] km-mono">
                  0{idx + 1}. {service.navLabel}
                </p>
                <h2 className="text-xl font-bold text-[var(--km-text)]">{service.headline}</h2>
                <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                  {service.overview}
                </p>
                <ul className="pt-2 space-y-1.5 text-xs text-[var(--km-text-secondary)]">
                  {service.capabilities.map((cap) => (
                    <li key={cap.title} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[var(--km-accent)] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cap.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--km-border)]">
                <a
                  href={service.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(service.path);
                  }}
                  className="km-btn km-btn-primary km-arrow-link text-xs"
                >
                  <span>View {service.navLabel} Details</span>
                  <ArrowRight className="w-4 h-4 km-arrow-icon" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-y border-[var(--km-border)]">
        <div className="km-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">
              How Our Practices Connect Across Your Lifecycle
            </h2>
            <p className="text-sm sm:text-base text-[var(--km-text-secondary)] leading-relaxed">
              Many organizations begin with a single focused engagement and expand across the
              V-model: Engineering Consulting to baseline architecture and process gaps, Product
              Development to complete hardware bring-up and RTOS firmware, Software Services to
              integrate AUTOSAR or Embedded Linux stacks, and Testing &amp; V&amp;V to automate
              closed-loop validation before release.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[18px] border border-[var(--km-border)] overflow-hidden shadow-[var(--km-shadow-md)]">
              <EngineeringImage
                src="/src/assets/images/service_hil_rack_1797590506669.jpg"
                alt="Automated Hardware-in-the-Loop test rack connecting embedded software and V&V workflows"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-10">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Engagement Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DELIVERY_MODELS.map((model) => (
                <article key={model.id} className="km-gradient-border-card space-y-2">
                  <h3 className="text-base font-bold text-[var(--km-text)]">{model.name}</h3>
                  <p className="text-sm text-[var(--km-text-secondary)]">{model.tagline}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-4 border-t border-[var(--km-border)]">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Why KatMine</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {COMPANY_FACTS.principles.map((p) => (
                <article key={p.title} className="km-stat-card">
                  <h3 className="text-sm font-bold text-[var(--km-text)]">{p.title}</h3>
                  <p className="text-xs text-[var(--km-text-secondary)] leading-relaxed">{p.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading="Plan your next hardware, firmware, or V&V work package"
        description="Share your target platform and milestones to receive a clear engineering scope proposal."
        primaryLabel="Request Technical Discussion"
        primaryPath="/contact"
      />
    </div>
  );
}

export function ServiceDetailPage({ slug }: { slug: ServiceDetail['slug'] }) {
  const { navigate } = useRouter();
  const handleSpotlight = useSpotlight();
  const service = SERVICE_DETAILS.find((s) => s.slug === slug) ?? SERVICE_DETAILS[0];
  const related = SERVICE_DETAILS.filter((s) => service.relatedPaths.includes(s.path));
  const heroBgClass =
    slug === 'software-services'
      ? 'km-bg-tech-grid-masked km-noise-overlay'
      : slug === 'consulting'
        ? 'km-shade-hero'
        : 'km-bg-dot-matrix-masked km-noise-overlay';

  return (
    <div>
      <section className={`${heroBgClass} py-12 lg:py-16 border-b border-[var(--km-border)]`}>
        {slug === 'product-development' && <CircuitTracesBackdrop />}
        {slug === 'software-services' && <DataPacketBackdrop />}
        {(slug === 'testing' || slug === 'consulting') && <NetworkNodesBackdrop />}
        <div className="km-container relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Services', path: '/services' },
              { label: service.navLabel },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[var(--km-accent)]">{service.navLabel}</p>
              <h1
                className="font-bold tracking-tight text-[var(--km-text)]"
                style={{ fontSize: 'var(--km-text-h1)' }}
              >
                {service.headline}
              </h1>
              <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
                {service.lead}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="km-zoom-media rounded-[18px] border border-[var(--km-border)] overflow-hidden shadow-[var(--km-shadow-md)]">
                <EngineeringImage
                  src={SERVICE_MEDIA[service.slug].src}
                  alt={SERVICE_MEDIA[service.slug].alt}
                  aspectClass="aspect-[4/3]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Scope &amp; Technical Capabilities</h2>
            <p className="text-sm sm:text-base text-[var(--km-text-secondary)] leading-relaxed">
              {service.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.capabilities.map((cap, idx) => (
              <article
                key={cap.title}
                onPointerMove={handleSpotlight}
                className="km-service-card justify-between"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[var(--km-text-muted)] km-mono">
                    0{idx + 1}. Capability Module
                  </p>
                  <h3 className="text-lg font-bold text-[var(--km-text)]">{cap.title}</h3>
                  <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                    {cap.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[var(--km-text-secondary)] pt-1">
                    {cap.activities.map((act) => (
                      <li key={act} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--km-border)] text-xs text-[var(--km-text-muted)]">
                  <strong className="text-[var(--km-text)]">Deliverables:</strong>{' '}
                  {cap.deliverables.join(' · ')}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-y border-[var(--km-border)]">
        <RevealGroup className="km-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 km-card space-y-4">
            <h2 className="text-xl font-bold text-[var(--km-text)]">4-Step Engineering Workflow</h2>
            <ol className="divide-y divide-[var(--km-border)] border-y border-[var(--km-border)]">
              {service.workflow.map((wf, idx) => (
                <li key={wf.step} className="py-3.5 first:pt-2.5 last:pb-2.5">
                  <p className="text-sm font-bold text-[var(--km-text)]">
                    <span className="km-mono text-[var(--km-accent)] mr-2">0{idx + 1}.</span>
                    {wf.step}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--km-text-secondary)] mt-1">
                    {wf.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 km-card space-y-4">
            <h2 className="text-xl font-bold text-[var(--km-text)]">What Helps Kick Off Faster</h2>
            <p className="text-sm text-[var(--km-text-secondary)]">
              Sharing these inputs during scoping allows our team to estimate effort and milestones
              accurately:
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--km-text-secondary)]">
              {service.clientInputs.map((input) => (
                <li key={input} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{input}</span>
                </li>
              ))}
            </ul>
          </div>
        </RevealGroup>
      </section>

      <section className="py-14">
        <div className="km-container space-y-10">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="text-xl font-bold text-[var(--km-text)]">
                Flexible Engineering Delivery Models
              </h2>
              <a
                href="/delivery-models"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/delivery-models');
                }}
                className="km-link-underline text-sm font-semibold text-[var(--km-accent)]"
              >
                Compare delivery models
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DELIVERY_MODELS.map((model) => (
                <article key={model.id} className="km-gradient-border-card space-y-2">
                  <h3 className="text-base font-bold text-[var(--km-text)]">{model.name}</h3>
                  <p className="text-sm text-[var(--km-text-secondary)]">{model.tagline}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-4 border-t border-[var(--km-border)]">
            <h2 className="text-xl font-bold text-[var(--km-text)]">Related Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((rel) => (
                <a
                  key={rel.slug}
                  href={rel.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(rel.path);
                  }}
                  className="km-card km-card-interactive block space-y-2"
                >
                  <h3 className="text-base font-bold text-[var(--km-text)]">{rel.navLabel}</h3>
                  <p className="text-xs text-[var(--km-text-secondary)] line-clamp-2">{rel.lead}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading={`Discuss your ${service.navLabel.toLowerCase()} requirements`}
        description="Connect with a KatMine engineering lead to review technical interfaces, deliverables, and engagement timelines."
        primaryLabel="Book Technical Call"
        primaryPath="/contact"
      />
    </div>
  );
}
