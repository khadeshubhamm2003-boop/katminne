import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactCtaBanner } from '../components/ContactCtaBanner';
import { DataPacketBackdrop, RevealGroup } from '../components/EngineeringMotifs';
import { useRouter } from '../context/RouterContext';
import { useSpotlight } from '../hooks/useMotionEffects';
import {
  CASE_STUDY_TEMPLATES,
  COMPANY_FACTS,
  DELIVERY_MODELS,
  TECHNICAL_INSIGHTS,
} from '../data/katmineData';

export function DeliveryModelsPage() {
  const { navigate } = useRouter();
  const handleSpotlight = useSpotlight();

  return (
    <div>
      <section className="km-bg-tech-grid-masked km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <DataPacketBackdrop />
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Delivery Models' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Work with KatMine in the model that fits your engineering roadmap.
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              Choose embedded staff augmentation, managed offshore work packages, or dedicated test
              and workflow automation—backed by consistent quality gates.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <RevealGroup className="km-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 km-card space-y-4">
            <p className="km-section-kicker">ENGAGEMENT COMPARISON</p>
            <h2 className="text-xl font-bold text-[var(--km-text)]">
              Pick the ownership model for your sprint cycle
            </h2>
            <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
              Each delivery structure shares the same KatMine code reviews, requirements traceability,
              and deterministic testing baseline.
            </p>
            <div className="pt-2 border-t border-[var(--km-border)] flex flex-col gap-2 text-xs font-semibold">
              <a
                href="/talent"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/talent');
                }}
                className="km-link-underline km-arrow-link text-[var(--km-accent)] self-start"
              >
                <span>View engineering skill tracks</span>
                <ArrowRight className="w-3.5 h-3.5 km-arrow-icon" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="km-link-underline km-arrow-link text-[var(--km-accent)] self-start"
              >
                <span>Discuss engagement structure</span>
                <ArrowRight className="w-3.5 h-3.5 km-arrow-icon" aria-hidden="true" />
              </a>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-6">
            {DELIVERY_MODELS.map((model, idx) => (
              <article
                key={model.id}
                onPointerMove={handleSpotlight}
                className="km-gradient-border-card grid grid-cols-1 md:grid-cols-12 gap-6"
              >
                <div className="md:col-span-5 space-y-3">
                  <p className="text-xs font-medium text-[var(--km-accent)] km-mono">
                    0{idx + 1}. Delivery Model
                  </p>
                  <h2 className="text-2xl font-bold text-[var(--km-text)]">{model.name}</h2>
                  <p className="text-sm font-semibold text-[var(--km-text-secondary)]">
                    {model.tagline}
                  </p>
                  <p className="text-sm text-[var(--km-text-muted)] leading-relaxed">
                    {model.description}
                  </p>
                  <p className="text-xs text-[var(--km-text-secondary)] pt-2">
                    <strong className="text-[var(--km-text)]">Best fit:</strong> {model.bestFor}
                  </p>
                </div>

                <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 md:pt-0 md:border-l md:border-[var(--km-border)] md:pl-6">
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[var(--km-text)]">Governance &amp; Cadence</h3>
                    <ul className="space-y-2 text-sm text-[var(--km-text-secondary)]">
                      {model.governance.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[var(--km-text)]">Typical Outputs</h3>
                    <ul className="space-y-2 text-sm text-[var(--km-text-secondary)]">
                      {model.typicalOutputs.map((out) => (
                        <li key={out} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RevealGroup>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-t border-[var(--km-border)]">
        <div className="km-container space-y-6">
          <h2 className="text-2xl font-bold text-[var(--km-text)]">
            Consistent Standards Across Every Engagement
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COMPANY_FACTS.principles.map((p) => (
              <article key={p.title} className="km-stat-card">
                <h3 className="text-sm font-bold text-[var(--km-text)]">{p.title}</h3>
                <p className="text-xs text-[var(--km-text-secondary)]">{p.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading="Select the right engagement structure for your next milestone"
        description="Tell us whether you need embedded engineers, a managed offshore pod, or automated test benches."
        primaryLabel="Discuss Engagement Scope"
        primaryPath="/contact"
      />
    </div>
  );
}

export function TalentPage() {
  const { navigate } = useRouter();
  const handleSpotlight = useSpotlight();

  const skillTracks = [
    {
      title: 'Embedded Software Engineers',
      skills: ['Embedded C / C++', 'RTOS Task & Timing Design', 'Embedded Linux & Yocto BSP', 'Classic AUTOSAR (BSW, MCAL, RTE)', 'UDS (ISO 14229) & CAN/CAN-FD'],
    },
    {
      title: 'Hardware & Bring-Up Engineers',
      skills: ['Altium Schematic & PCB Review', 'LTSpice Circuit Simulation', 'Power Rail & LED Driver Support', 'Prototype Board Bring-Up', 'EVT / DVT Integration Testing'],
    },
    {
      title: 'Testing & V&V Specialists',
      skills: ['HIL / SIL / MIL Validation', 'NI LabVIEW & NI VeriStand', 'dSPACE Test Automation', 'Bi-Directional RTM Authoring', 'CI/CD Regression Integration'],
    },
  ];

  return (
    <div>
      <section className="km-shade-hero km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Technical Staffing' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Extend your engineering capacity with vetted embedded &amp; V&amp;V talent.
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              KatMine provides domain-screened embedded software, hardware bring-up, and automated
              testing engineers who integrate directly into your workflows.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container grid grid-cols-1 lg:grid-cols-3 gap-6">
          {skillTracks.map((track) => (
            <article
              key={track.title}
              onMouseMove={handleSpotlight}
              className="km-solution-card"
            >
              <h2 className="text-lg font-bold text-[var(--km-text)]">{track.title}</h2>
              <ul className="space-y-2 text-sm text-[var(--km-text-secondary)] pt-1">
                {track.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-y border-[var(--km-border)]">
        <div className="km-container grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="km-card space-y-2">
            <p className="text-xs font-medium text-[var(--km-accent)] km-mono">01. Technical Vetting</p>
            <h3 className="text-base font-bold text-[var(--km-text)]">Screened by Practitioners</h3>
            <p className="text-sm text-[var(--km-text-secondary)]">
              Candidates are evaluated on real MCU debugging, C pointers/timing, schematic review, or
              HIL test authoring—not generic keyword matching.
            </p>
          </article>
          <article className="km-card space-y-2">
            <p className="text-xs font-medium text-[var(--km-accent)] km-mono">02. Toolchain Alignment</p>
            <h3 className="text-base font-bold text-[var(--km-text)]">Fast Sprint Onboarding</h3>
            <p className="text-sm text-[var(--km-text-secondary)]">
              Engineers align to your Git branching model, static analysis gates, and issue trackers
              from week one.
            </p>
          </article>
          <article className="km-card space-y-2">
            <p className="text-xs font-medium text-[var(--km-accent)] km-mono">03. Retention &amp; Support</p>
            <h3 className="text-base font-bold text-[var(--km-text)]">Backed by KatMine Leads</h3>
            <p className="text-sm text-[var(--km-text-secondary)]">
              Augmented engineers retain access to KatMine internal technical mentorship and domain
              knowledge across embedded and V&amp;V.
            </p>
          </article>
        </div>
      </section>

      <section className="py-12">
        <div className="km-container space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Engagement &amp; Onboarding Models</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DELIVERY_MODELS.map((model) => (
                <article
                  key={model.id}
                  onMouseMove={handleSpotlight}
                  className="km-solution-card space-y-2"
                >
                  <h3 className="text-base font-bold text-[var(--km-text)]">{model.name}</h3>
                  <p className="text-sm text-[var(--km-text-secondary)]">{model.tagline}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--km-border)]">
            <p className="text-sm text-[var(--km-text-secondary)]">
              Looking to join KatMine as an engineer instead?
            </p>
            <a
              href="/careers"
              onClick={(e) => {
                e.preventDefault();
                navigate('/careers');
              }}
              className="km-link-underline km-arrow-link text-sm font-semibold text-[var(--km-accent)]"
            >
              <span>Explore open Pune positions</span>
              <ArrowRight className="w-4 h-4 km-arrow-icon" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading="Request technical profiles for your embedded or V&V team"
        description="Share your required skill matrix, experience band, and onboarding timeline."
        primaryLabel="Request Talent Support"
        primaryPath="/contact"
      />
    </div>
  );
}

export function CaseStudiesPage() {
  return (
    <div>
      <section className="km-bg-dot-matrix-masked km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Case Study Frameworks' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Engineering Engagement Blueprints &amp; Case Study Templates
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              In alignment with client confidentiality and disclosure governance, public client
              names and project metrics are published only after written Director and client
              approval. Below are KatMine’s standardized engineering engagement templates showing
              typical problem scope, verification structure, and delivered artifacts.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-6">
          {CASE_STUDY_TEMPLATES.map((item) => (
            <article key={item.id} className="km-case-card space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--km-border)]">
                <span className="text-xs font-medium text-[var(--km-accent)]">{item.domain}</span>
                <span className="text-xs text-[var(--km-text-muted)]">{item.statusNote}</span>
              </div>

              <h2 className="text-xl font-bold text-[var(--km-text)]">{item.title}</h2>
              <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                <strong className="text-[var(--km-text)]">Challenge Context:</strong>{' '}
                {item.problemStatement}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div>
                  <h3 className="text-xs font-semibold text-[var(--km-text)] mb-2">
                    Engineering Scope
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[var(--km-text-secondary)]">
                    {item.engineeringScope.map((s) => (
                      <li key={s}>· {s}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[var(--km-text)] mb-2">
                    Verification Approach
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[var(--km-text-secondary)]">
                    {item.verificationApproach.map((v) => (
                      <li key={v}>· {v}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[var(--km-text)] mb-2">
                    Standard Artifacts Delivered
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[var(--km-text-secondary)]">
                    {item.expectedArtifacts.map((a) => (
                      <li key={a}>· {a}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactCtaBanner
        heading="Request a confidential technical walkthrough"
        description="Qualified engineering teams may request an NDA-backed briefing on relevant domain capabilities and verification workflows."
        primaryLabel="Request NDA Briefing"
        primaryPath="/contact"
      />
    </div>
  );
}

export function InsightsPage() {
  const { navigate } = useRouter();
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const topics = ['All', ...Array.from(new Set(TECHNICAL_INSIGHTS.map((i) => i.topic)))];

  const filtered =
    selectedTopic === 'All'
      ? TECHNICAL_INSIGHTS
      : TECHNICAL_INSIGHTS.filter((i) => i.topic === selectedTopic);

  return (
    <div>
      <section className="km-shade-hero km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Engineering Insights' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Engineering Insights &amp; Technical Explainers
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              Practical reference notes authored by KatMine’s embedded software, hardware
              bring-up, and verification engineering team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter insights by topic">
            {topics.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedTopic(topic)}
                  className={`min-h-[44px] px-4 py-2 rounded-[8px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--km-primary)] text-[var(--km-primary-text)]'
                      : 'bg-[var(--km-surface)] text-[var(--km-text-secondary)] border border-[var(--km-border)] hover:text-[var(--km-text)]'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((article) => (
              <article key={article.id} className="km-insight-card justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[var(--km-text-muted)]">
                    <span className="font-medium text-[var(--km-accent)]">{article.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[var(--km-text)]">{article.title}</h2>
                  <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                    {article.summary}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[var(--km-text-secondary)] pt-2">
                    {article.keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[var(--km-accent)] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--km-border)]">
                  <a
                    href={article.relatedService}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(article.relatedService);
                    }}
                    className="km-link-underline km-arrow-link text-xs font-semibold text-[var(--km-accent)]"
                  >
                    <span>Explore related service</span>
                    <ArrowRight className="w-3.5 h-3.5 km-arrow-icon" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner
        heading="Have a technical question for our embedded or HIL leads?"
        description="Send us your architecture or verification challenge and our engineers will respond directly."
        primaryLabel="Ask an Engineer"
        primaryPath="/contact"
      />
    </div>
  );
}
