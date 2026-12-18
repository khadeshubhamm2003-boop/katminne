import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { RevealGroup } from '../components/EngineeringMotifs';
import { useRouter } from '../context/RouterContext';
import { COMPANY_FACTS, DELIVERY_MODELS, LEADERSHIP_TEAM } from '../data/katmineData';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <section className="km-shade-hero km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'About KatMine' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Engineering partners focused on safe, verifiable products.
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              {COMPANY_FACTS.legalName} provides engineering services and consulting across embedded
              systems, test and validation, application development, and IT solutions—delivered
              through staff augmentation, offshore engineering support, and test automation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <RevealGroup className="km-container grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="km-gradient-border-card space-y-3">
            <p className="text-xs font-semibold text-[var(--km-accent)]">Our Vision</p>
            <h2 className="text-xl font-bold text-[var(--km-text)]">
              Competitive quality-focused technology partner
            </h2>
            <p className="text-sm sm:text-base text-[var(--km-text-secondary)] leading-relaxed">
              {COMPANY_FACTS.visionStatement}
            </p>
          </article>

          <article className="km-gradient-border-card space-y-3">
            <p className="text-xs font-semibold text-[var(--km-accent)]">Our Mission</p>
            <h2 className="text-xl font-bold text-[var(--km-text)]">
              Together we build safe and quality products
            </h2>
            <p className="text-sm sm:text-base text-[var(--km-text-secondary)] leading-relaxed">
              {COMPANY_FACTS.missionStatement}
            </p>
          </article>
        </RevealGroup>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-y border-[var(--km-border)]">
        <div className="km-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Core Engineering Values</h2>
            <p className="text-sm text-[var(--km-text-secondary)]">
              Six operating principles that guide technical decisions, client communication, and
              workplace culture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPANY_FACTS.values.map((val, idx) => (
              <article key={val.name} className="km-feature-card">
                <span className="text-xs font-medium text-[var(--km-text-muted)] km-mono">
                  0{idx + 1}.
                </span>
                <h3 className="text-lg font-bold text-[var(--km-text)]">{val.name}</h3>
                <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                  {val.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[var(--km-text)]">How We Deliver Value</h2>
              <p className="text-sm text-[var(--km-text-secondary)]">
                Every engagement is measured against clarity, quality, and predictable execution.
              </p>
            </div>
            <a
              href="/company"
              onClick={(e) => {
                e.preventDefault();
                navigate('/company');
              }}
              className="km-link-underline km-arrow-link text-sm font-semibold text-[var(--km-accent)]"
            >
              <span>View corporate governance</span>
              <ArrowRight className="w-4 h-4 km-arrow-icon" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COMPANY_FACTS.principles.map((item) => (
              <article key={item.title} className="km-stat-card">
                <h3 className="text-sm font-bold text-[var(--km-text)]">{item.title}</h3>
                <p className="text-xs text-[var(--km-text-secondary)] leading-relaxed">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-t border-[var(--km-border)]">
        <div className="km-container space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Delivery Models</h2>
            <a
              href="/delivery-models"
              onClick={(e) => {
                e.preventDefault();
                navigate('/delivery-models');
              }}
              className="km-link-underline km-arrow-link text-sm font-semibold text-[var(--km-accent)]"
            >
              <span>Explore delivery models</span>
              <ArrowRight className="w-4 h-4 km-arrow-icon" aria-hidden="true" />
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
      </section>

      <ContactCtaBanner
        heading="Explore how KatMine integrates with your engineering team"
        description="Review our corporate profile, leadership credentials, or reach out directly to discuss upcoming embedded and testing programs."
        primaryLabel="Contact Engineering"
        primaryPath="/contact"
        secondaryLabel="Leadership Team"
        secondaryPath="/team"
      />
    </div>
  );
}

export function CompanyPage() {
  const registryRows = [
    { label: 'Legal Entity Name', value: COMPANY_FACTS.legalName },
    { label: 'Corporate Identification Number (CIN)', value: COMPANY_FACTS.cin, mono: true },
    { label: 'Date of Incorporation', value: `${COMPANY_FACTS.incorporatedDate} (${COMPANY_FACTS.roc})` },
    { label: 'Company Status', value: COMPANY_FACTS.companyStatus },
    {
      label: 'Capital Structure',
      value: `Authorised ${COMPANY_FACTS.authorisedCapital} · Paid-up ${COMPANY_FACTS.paidUpCapital}`,
    },
    {
      label: 'Registered Directors (MCA)',
      value: 'Suhas Shamrao Katkar (DIN 09521183), Harshad Dilip Jagtap (DIN 09521184)',
    },
    { label: 'Official Contact', value: `${COMPANY_FACTS.phone} · ${COMPANY_FACTS.email}` },
  ];

  const corporateMilestones = [
    {
      step: '22 Feb 2022',
      title: 'Incorporation under ROC Pune',
      detail: `Registered as ${COMPANY_FACTS.legalName} (CIN: ${COMPANY_FACTS.cin}) in Maharashtra.`,
    },
    {
      step: 'Pune Practice',
      title: 'Embedded, Hardware & V&V Center',
      detail:
        'Operating from Pawar Heights, Bhandarkar Road, Shivajinagar — focusing on AUTOSAR, Embedded Linux, bring-up, and HIL rigs.',
    },
    {
      step: 'Bengaluru Presence',
      title: 'Regional Engineering Coordination',
      detail:
        'Supporting client teams in Karnataka via Brigade Irv Centre, Whitefield for seamless distributed execution.',
    },
  ];

  return (
    <div>
      <section className="km-bg-tech-grid-masked km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Company Profile' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Company Profile &amp; Corporate Governance
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)]">
              Verified statutory registration facts and operating office locations for{' '}
              {COMPANY_FACTS.legalName}.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <RevealGroup className="km-container space-y-6">
          <h2 className="text-2xl font-bold text-[var(--km-text)]">Statutory Registry Record</h2>
          <div className="km-card p-0 overflow-hidden">
            <div className="km-scroll-safe">
              <table className="w-full text-left border-collapse text-sm">
                <tbody>
                  {registryRows.map((row) => (
                    <tr key={row.label} className="border-b last:border-b-0 border-[var(--km-border)]">
                      <th
                        scope="row"
                        className="py-4 px-6 font-semibold text-[var(--km-text)] bg-[var(--km-bg-subtle)] w-full sm:w-80 block sm:table-cell"
                      >
                        {row.label}
                      </th>
                      <td
                        className={`py-4 px-6 text-[var(--km-text-secondary)] block sm:table-cell ${
                          row.mono ? 'km-mono font-medium text-[var(--km-text)]' : ''
                        }`}
                      >
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </RevealGroup>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-t border-[var(--km-border)]">
        <div className="km-container space-y-12">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Corporate Foundation &amp; Footprint</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {corporateMilestones.map((item) => (
                <article key={item.title} className="km-card space-y-2">
                  <p className="km-mono text-xs font-semibold text-[var(--km-accent)]">{item.step}</p>
                  <h3 className="text-base font-bold text-[var(--km-text)]">{item.title}</h3>
                  <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-4 border-t border-[var(--km-border)]">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Verified Office Locations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COMPANY_FACTS.offices.map((office) => (
                <article key={office.label} className="km-contact-card">
                  <h3 className="text-base font-bold text-[var(--km-text)]">{office.label}</h3>
                  <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                    {office.address}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading="Need vendor onboarding or statutory documentation?"
        description="Write to info@katmine.com for vendor registration forms, NDA execution, or corporate verification details."
        primaryLabel="Contact Administration"
        primaryPath="/contact"
      />
    </div>
  );
}

export function TeamPage() {
  const [expandedBios, setExpandedBios] = useState<Record<string, boolean>>({});

  const toggleBio = (name: string) => {
    setExpandedBios((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div>
      <section className="km-shade-hero py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container">
          <Breadcrumbs items={[{ label: 'Leadership Team' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Leadership Team
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)]">
              KatMine is led by engineers, researchers, and finance professionals with deep roots in
              automotive electronics, software quality, and research-driven delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <RevealGroup className="km-container grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {LEADERSHIP_TEAM.map((leader, idx) => {
            const expanded = Boolean(expandedBios[leader.name]);
            const bioId = `leader-bio-${idx}`;
            return (
              <article
                key={leader.name}
                className="km-leadership-card km-card-interactive justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 aspect-[4/5] rounded-xl bg-[var(--km-primary)] text-[var(--km-primary-text)] font-bold text-lg flex items-center justify-center km-mono shrink-0"
                      aria-hidden="true"
                    >
                      {leader.initials}
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-[var(--km-text)]">{leader.name}</h2>
                      <p className="text-sm font-medium text-[var(--km-accent)]">{leader.role}</p>
                      {leader.din && (
                        <p className="text-xs text-[var(--km-text-muted)] km-mono">{leader.din}</p>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                    {leader.summary}
                  </p>

                  {expanded && (
                    <div
                      id={bioId}
                      className="pt-3 border-t border-[var(--km-border)] space-y-2.5"
                    >
                      <p className="text-xs text-[var(--km-text-muted)]">
                        <strong className="text-[var(--km-text)]">Qualifications:</strong>{' '}
                        {leader.qualifications}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {leader.focusAreas.map((area) => (
                          <span key={area} className="km-chip text-xs">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-[var(--km-border)]">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={bioId}
                    onClick={() => toggleBio(leader.name)}
                    className="inline-flex items-center justify-between w-full min-h-[44px] px-3 rounded-[8px] border border-[var(--km-border)] text-xs font-semibold text-[var(--km-text-secondary)] hover:text-[var(--km-text)] cursor-pointer transition-colors"
                  >
                    <span>{expanded ? 'Hide qualifications & focus' : 'View qualifications & focus'}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </RevealGroup>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-y border-[var(--km-border)]">
        <div className="km-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Culture &amp; Core Values</h2>
            <p className="text-sm text-[var(--km-text-secondary)]">
              The shared engineering and governance principles practiced across our Pune and
              Bengaluru offices.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMPANY_FACTS.values.map((val, idx) => (
              <article key={val.name} className="km-feature-card">
                <span className="text-xs font-medium text-[var(--km-text-muted)] km-mono">
                  0{idx + 1}.
                </span>
                <h3 className="text-lg font-bold text-[var(--km-text)]">{val.name}</h3>
                <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                  {val.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading="Work alongside experienced embedded engineering leaders"
        description="Explore open engineering positions in Pune or talk with our leadership team about technical collaboration."
        primaryLabel="Explore Open Roles"
        primaryPath="/careers"
        secondaryLabel="Contact Us"
        secondaryPath="/contact"
      />
    </div>
  );
}
