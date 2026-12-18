import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { EngineeringImage } from '../components/EngineeringImage';
import { CircuitTracesBackdrop, RevealGroup } from '../components/EngineeringMotifs';
import { useRouter } from '../context/RouterContext';
import { INDUSTRY_DETAILS, SERVICE_DETAILS } from '../data/katmineData';
import { useSpotlight } from '../hooks/useMotionEffects';
import type { IndustryDetail } from '../types/site';

const INDUSTRY_MEDIA: Record<IndustryDetail['slug'], { src: string; alt: string }> = {
  automotive: {
    src: '/src/assets/images/industry_automotive_ev_1797590503596.jpg',
    alt: 'Electric vehicle chassis architecture showing battery pack, inverter, and distributed ECU harness',
  },
  aerospace: {
    src: '/src/assets/images/industry_aerospace_rig_1797590504693.jpg',
    alt: 'Commercial aerospace hardware-in-the-loop verification bench and signal analyzer racks',
  },
  agriculture: {
    src: '/src/assets/images/industry_agriculture_tech_1797590504798.jpg',
    alt: 'Agricultural tractor cab featuring ruggedized precision-agriculture display terminal',
  },
  medical: {
    src: '/src/assets/images/industry_medical_lab_1797590503009.jpg',
    alt: 'Biomedical electronics engineering workbench testing enclosed diagnostic sensor hardware',
  },
};

export function IndustriesPage() {
  const { navigate } = useRouter();
  const handleSpotlight = useSpotlight();

  return (
    <div>
      <section className="km-shade-hero py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container">
          <Breadcrumbs items={[{ label: 'Industries' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Disciplined engineering for safety- and reliability-critical industries.
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              We apply requirements traceability, lab-first hardware validation, and deterministic
              embedded software across four primary industrial domains.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container grid grid-cols-1 md:grid-cols-2 gap-6">
          {INDUSTRY_DETAILS.map((ind) => {
            const media = INDUSTRY_MEDIA[ind.slug];
            return (
              <article
                key={ind.slug}
                onPointerMove={handleSpotlight}
                className="km-industry-card p-0 overflow-hidden justify-between"
              >
                <div>
                  <div className="relative border-b border-[var(--km-border)]">
                    <EngineeringImage src={media.src} alt={media.alt} aspectClass="aspect-[16/9]" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#070d1c]/75 to-transparent" />
                    <span className="absolute left-4 bottom-3 km-mono text-[11px] font-semibold text-[#eaf0ff] bg-[#070d1c]/85 border border-white/15 px-2.5 py-0.5 rounded-md">
                      {ind.name}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-xs font-semibold text-[var(--km-accent)]">{ind.name}</p>
                    <h2 className="text-xl font-bold text-[var(--km-text)]">{ind.headline}</h2>
                    <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                      {ind.lead}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--km-text-muted)] km-mono">
                      {ind.standardsAndProtocols.flatMap((g) => g.items).slice(0, 4).map((item, i) => (
                        <span key={item}>
                          {i > 0 && <span className="mr-3" aria-hidden="true">·</span>}
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[var(--km-border)]">
                  <a
                    href={ind.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(ind.path);
                    }}
                    className="km-btn km-btn-primary km-arrow-link text-xs"
                  >
                    <span>Explore {ind.name}</span>
                    <ArrowRight className="w-4 h-4 km-arrow-icon" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-t border-[var(--km-border)]">
        <div className="km-container space-y-6">
          <h2 className="text-2xl font-bold text-[var(--km-text)]">
            Cross-Industry Engineering Discipline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              'Engineers trained in target standards, not only syntax',
              'Bi-directional traceability from requirement to executed test result',
              'Lab-first debugging on real prototype ECUs and benches',
              'Audit-ready documentation supporting internal and external reviews',
            ].map((point) => (
              <article key={point} className="km-feature-card">
                <CheckCircle2 className="w-5 h-5 text-[var(--km-accent)]" aria-hidden="true" />
                <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading="Discuss domain standards and validation needs with our team"
        description="Share your target industry protocols, safety level, and validation rig requirements."
        primaryLabel="Schedule Discussion"
        primaryPath="/contact"
      />
    </div>
  );
}

export function IndustryDetailPage({ slug }: { slug: IndustryDetail['slug'] }) {
  const { navigate } = useRouter();
  const industry = INDUSTRY_DETAILS.find((i) => i.slug === slug) ?? INDUSTRY_DETAILS[0];
  const relatedServices = SERVICE_DETAILS.filter((s) =>
    industry.recommendedServices.includes(s.path)
  );
  const heroBg =
    slug === 'aerospace'
      ? 'km-bg-tech-grid-masked km-noise-overlay'
      : slug === 'medical'
        ? 'bg-[var(--km-bg)]'
        : 'km-shade-hero km-noise-overlay';

  return (
    <div>
      <section className={`${heroBg} py-12 lg:py-16 border-b border-[var(--km-border)]`}>
        {slug === 'automotive' && <CircuitTracesBackdrop />}
        <div className="km-container relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Industries', path: '/industries' },
              { label: industry.name },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[var(--km-accent)]">
                {industry.name} Vertical
              </p>
              <h1
                className="font-bold tracking-tight text-[var(--km-text)]"
                style={{ fontSize: 'var(--km-text-h1)' }}
              >
                {industry.headline}
              </h1>
              <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
                {industry.lead}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div
                className={`km-zoom-media rounded-[18px] border border-[var(--km-border)] overflow-hidden shadow-[var(--km-shadow-md)] ${
                  slug === 'aerospace' ? '[&_img]:km-ken-burns' : ''
                }`}
              >
                <EngineeringImage
                  src={INDUSTRY_MEDIA[industry.slug].src}
                  alt={INDUSTRY_MEDIA[industry.slug].alt}
                  aspectClass="aspect-[16/9]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <RevealGroup className="km-container space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Domain Engineering Focus</h2>
            <p className="text-sm sm:text-base text-[var(--km-text-secondary)] leading-relaxed">
              {industry.overview}
            </p>
            <p className="text-xs text-[var(--km-text-muted)]">{industry.scopeNote}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industry.focusAreas.map((area) => (
              <article key={area.title} className="km-industry-card">
                <h3 className="text-lg font-bold text-[var(--km-text)]">{area.title}</h3>
                <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                  {area.detail}
                </p>
              </article>
            ))}
          </div>
        </RevealGroup>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-y border-[var(--km-border)]">
        <div className="km-container space-y-6">
          <h2 className="text-2xl font-bold text-[var(--km-text)]">Standards &amp; Protocols</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industry.standardsAndProtocols.map((group) => (
              <article key={group.category} className="km-card space-y-3">
                <h3 className="text-base font-bold text-[var(--km-text)]">{group.category}</h3>
                <ul className="space-y-2 text-sm text-[var(--km-text-secondary)]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 km-mono text-xs sm:text-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--km-accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {slug === 'automotive' && (
            <div className="mt-8 rounded-[18px] border border-[var(--km-border)] bg-[var(--km-surface)] p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[var(--km-text)]">
                  Automotive Bus &amp; Diagnostic Flow
                </h3>
                <span className="km-mono text-xs text-[var(--km-text-muted)]">
                  Architecture Illustration (Reference Only)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
                <div className="p-4 rounded-[10px] border border-[var(--km-border)] bg-[var(--km-bg-alt)]">
                  <p className="km-mono font-semibold text-[var(--km-accent)]">01 · SENSOR / ECU BUS</p>
                  <p className="text-[var(--km-text-secondary)] mt-1">
                    CAN-FD / LIN frame exchange and deterministic RTOS signal sampling
                  </p>
                </div>
                <div className="p-4 rounded-[10px] border border-[var(--km-border)] bg-[var(--km-bg-alt)]">
                  <p className="km-mono font-semibold text-[var(--km-accent)]">02 · AUTOSAR / UDS</p>
                  <p className="text-[var(--km-text-secondary)] mt-1">
                    BSW / RTE routing and ISO 14229 diagnostic session validation
                  </p>
                </div>
                <div className="p-4 rounded-[10px] border border-[var(--km-border)] bg-[var(--km-bg-alt)]">
                  <p className="km-mono font-semibold text-[var(--km-accent)]">03 · HIL / RTM LOG</p>
                  <p className="text-[var(--km-text-secondary)] mt-1">
                    Automated NI VeriStand / dSPACE fault injection linked to RTM
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-6">
          <h2 className="text-xl font-bold text-[var(--km-text)]">
            Core Services Applied in {industry.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedServices.map((srv) => (
              <a
                key={srv.slug}
                href={srv.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(srv.path);
                }}
                className="km-card km-card-interactive block space-y-2"
              >
                <h3 className="text-base font-bold text-[var(--km-text)]">{srv.navLabel}</h3>
                <p className="text-xs text-[var(--km-text-secondary)] line-clamp-2">{srv.lead}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading={`Build and validate your ${industry.name.toLowerCase()} systems with KatMine`}
        description="Reach out to discuss hardware targets, communication stacks, or HIL automation requirements."
        primaryLabel="Start Project Enquiry"
        primaryPath="/contact"
      />
    </div>
  );
}
