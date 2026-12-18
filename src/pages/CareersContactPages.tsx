import { CheckCircle2, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { useRef, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useRouter } from '../context/RouterContext';
import { COMPANY_FACTS, OPEN_ROLES } from '../data/katmineData';

export function CareersPage() {
  const { navigate } = useRouter();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [domainFilter, setDomainFilter] = useState<'All' | 'Embedded Software' | 'Hardware' | 'HMI'>('All');
  const [selectedRole, setSelectedRole] = useState<string>(OPEN_ROLES[0].title);
  const [expandedRoleIds, setExpandedRoleIds] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const toggleRoleDetails = (id: string) => {
    setExpandedRoleIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleRoles =
    domainFilter === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.domain === domainFilter);

  const handleSelectRole = (title: string) => {
    setSelectedRole(title);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const fileInput = form.querySelector<HTMLInputElement>('#career-resume-file');
    const file = fileInput?.files?.[0];

    if (!file) {
      setStatusMessage({ type: 'error', text: 'Please attach your resume in PDF, DOC, or DOCX format.' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setStatusMessage({ type: 'error', text: 'Resume file exceeds the 5 MB maximum limit.' });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        fullName: String(formData.get('fullName') || ''),
        email: String(formData.get('email') || ''),
        phone: String(formData.get('phone') || ''),
        location: String(formData.get('location') || ''),
        experienceYears: String(formData.get('experienceYears') || ''),
        noticePeriod: String(formData.get('noticePeriod') || ''),
        role: String(formData.get('role') || selectedRole),
        linkedinUrl: String(formData.get('linkedinUrl') || ''),
        resumeName: file.name,
        resumeSizeBytes: file.size,
        consent: formData.get('consent') === 'on',
      };

      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || data.status !== 'ok') {
        throw new Error(data.message || 'Unable to submit application.');
      }

      setStatusMessage({
        type: 'success',
        text: `${data.message} Reference ID: ${data.id}`,
      });
      form.reset();
      setSelectedRole(OPEN_ROLES[0].title);
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Submission failed. Please email info@katmine.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="km-shade-hero km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Careers' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Build safety-critical embedded systems with our Pune engineering team.
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              Current verified openings in Pune. Apply directly below or email your resume to{' '}
              <a href={COMPANY_FACTS.emailHref} className="text-[var(--km-accent)] underline">
                {COMPANY_FACTS.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Open Roles in Pune</h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter open roles by domain">
              {(['All', 'Embedded Software', 'Hardware', 'HMI'] as const).map((domain) => {
                const active = domainFilter === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDomainFilter(domain)}
                    className={`min-h-[44px] px-4 py-2 rounded-[8px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--km-primary)] text-[var(--km-primary-text)]'
                        : 'bg-[var(--km-surface)] text-[var(--km-text-secondary)] border border-[var(--km-border)] hover:text-[var(--km-text)]'
                    }`}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {visibleRoles.map((role) => {
              const isExpanded = Boolean(expandedRoleIds[role.id]);
              return (
                <article
                  key={role.id}
                  className="km-card km-card-interactive justify-between flex flex-col gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-[var(--km-text-muted)]">
                        <span>{role.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="km-mono">{role.experience}</span>
                        <span aria-hidden="true">·</span>
                        <span className="km-mono">
                          {role.openings} {role.openings === 1 ? 'opening' : 'openings'}
                        </span>
                      </div>
                      <span className="km-chip text-[11px]">{role.domain}</span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--km-text)]">{role.title}</h3>
                    <p className="text-sm text-[var(--km-text-secondary)] leading-relaxed">
                      {role.summary}
                    </p>

                    {isExpanded && (
                      <div
                        id={`role-details-${role.id}`}
                        className="pt-3 border-t border-[var(--km-border)] space-y-2.5"
                      >
                        <p className="text-xs font-semibold text-[var(--km-text)]">
                          Core Engineering Stack &amp; Focus
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {role.skills.map((skill) => (
                            <span key={skill} className="km-chip text-xs km-mono">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[var(--km-border)] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectRole(role.title)}
                      className="km-btn km-btn-primary text-xs"
                    >
                      Apply for {role.title}
                    </button>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`role-details-${role.id}`}
                      onClick={() => toggleRoleDetails(role.id)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-[8px] border border-[var(--km-border)] text-xs font-semibold text-[var(--km-text-secondary)] hover:text-[var(--km-text)] cursor-pointer transition-colors"
                    >
                      <span>{isExpanded ? 'Hide stack' : 'View stack'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[var(--km-bg-subtle)] border-y border-[var(--km-border)]">
        <div className="km-container max-w-3xl space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">
              Online Application (DPDP Act 2023 Compliant)
            </h2>
            <p className="text-sm text-[var(--km-text-secondary)]">
              Complete all required fields. Applications are retained for up to 12 months strictly
              for recruitment evaluation.
            </p>
          </div>

          <form
            ref={formRef}
            id="katmine-career-form"
            onSubmit={handleSubmit}
            className="km-card space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="career-full-name" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  Full Name *
                </label>
                <input id="career-full-name" name="fullName" type="text" required className="km-input" />
              </div>

              <div>
                <label htmlFor="career-email" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  Email Address *
                </label>
                <input id="career-email" name="email" type="email" required className="km-input" />
              </div>

              <div>
                <label htmlFor="career-phone" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  Phone Number *
                </label>
                <input id="career-phone" name="phone" type="tel" required className="km-input" />
              </div>

              <div>
                <label htmlFor="career-location" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  Current Location *
                </label>
                <input id="career-location" name="location" type="text" required className="km-input" />
              </div>

              <div>
                <label htmlFor="career-experience" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  Total Experience (Years) *
                </label>
                <input id="career-experience" name="experienceYears" type="text" required className="km-input" />
              </div>

              <div>
                <label htmlFor="career-notice" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  Notice Period *
                </label>
                <input id="career-notice" name="noticePeriod" type="text" required className="km-input" />
              </div>

              <div>
                <label htmlFor="career-role-select" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  Target Role *
                </label>
                <select
                  id="career-role-select"
                  name="role"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  required
                  className="km-input"
                >
                  {OPEN_ROLES.map((role) => (
                    <option key={role.id} value={role.title}>
                      {role.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="career-linkedin" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  LinkedIn or Portfolio URL
                </label>
                <input
                  id="career-linkedin"
                  name="linkedinUrl"
                  type="url"
                  placeholder="https://"
                  className="km-input"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="career-resume-file" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                  Resume (PDF, DOC, or DOCX · max 5 MB) *
                </label>
                <input
                  id="career-resume-file"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  className="km-input py-2"
                />
              </div>
            </div>

            <label
              htmlFor="career-consent"
              className="flex items-start gap-2.5 py-1 text-xs text-[var(--km-text-secondary)] cursor-pointer"
            >
              <input
                id="career-consent"
                type="checkbox"
                name="consent"
                required
                className="mt-0.5 w-4 h-4 accent-[var(--km-accent)] shrink-0"
              />
              <span>
                I consent to {COMPANY_FACTS.legalName} processing my application under the{' '}
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/privacy');
                  }}
                  className="text-[var(--km-accent)] underline"
                >
                  DPDP Act 2023 Privacy Policy
                </a>{' '}
                (12-month retention; erasure requests via {COMPANY_FACTS.email}).
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="km-btn km-btn-cta disabled:opacity-60"
            >
              {submitting ? 'Submitting Application...' : 'Submit Application'}
            </button>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="p-3.5 rounded-lg border text-sm font-medium"
                style={{
                  backgroundColor:
                    statusMessage.type === 'success'
                      ? 'var(--km-status-success-bg)'
                      : 'var(--km-status-error-bg)',
                  color:
                    statusMessage.type === 'success'
                      ? 'var(--km-status-success-text)'
                      : 'var(--km-status-error-text)',
                  borderColor:
                    statusMessage.type === 'success'
                      ? 'var(--km-status-success-border)'
                      : 'var(--km-status-error-border)',
                }}
              >
                {statusMessage.text}
              </div>
            )}
          </form>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-[var(--km-text)]">Culture &amp; Core Values</h2>
            <p className="text-sm text-[var(--km-text-secondary)]">
              The principles that guide how our embedded, hardware, and V&amp;V teams work together.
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
    </div>
  );
}

export function ContactPage() {
  const { navigate } = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    try {
      const payload = {
        name: String(formData.get('name') || ''),
        email: String(formData.get('email') || ''),
        phone: String(formData.get('phone') || ''),
        company: String(formData.get('company') || ''),
        serviceInterest: String(formData.get('serviceInterest') || ''),
        message: String(formData.get('message') || ''),
        consent: formData.get('consent') === 'on',
      };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || data.status !== 'ok') {
        throw new Error(data.message || 'Unable to submit enquiry.');
      }

      setStatusMessage({
        type: 'success',
        text: `${data.message} Reference ID: ${data.id}`,
      });
      form.reset();
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to send enquiry. Please email info@katmine.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="km-shade-hero km-noise-overlay py-12 lg:py-16 border-b border-[var(--km-border)]">
        <div className="km-container relative z-10">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          <div className="max-w-3xl space-y-4">
            <h1
              className="font-bold tracking-tight text-[var(--km-text)]"
              style={{ fontSize: 'var(--km-text-h1)' }}
            >
              Let’s discuss your embedded engineering or validation project.
            </h1>
            <p className="text-base sm:text-lg text-[var(--km-text-secondary)] leading-relaxed">
              Reach our teams in Pune or Bengaluru directly at{' '}
              <span className="km-mono font-semibold text-[var(--km-text)]">
                {COMPANY_FACTS.phone}
              </span>{' '}
              or{' '}
              <a href={COMPANY_FACTS.emailHref} className="text-[var(--km-accent)] underline">
                {COMPANY_FACTS.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="km-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Verified Offices & Process */}
          <div className="lg:col-span-5 space-y-6">
            <div className="km-contact-card space-y-4">
              <h2 className="text-lg font-bold text-[var(--km-text)]">Direct Contact &amp; Offices</h2>

              <div className="space-y-2 text-sm">
                <p className="flex items-center gap-2.5 text-[var(--km-text-secondary)]">
                  <Phone className="w-4 h-4 text-[var(--km-accent)] shrink-0" aria-hidden="true" />
                  <a href={COMPANY_FACTS.phoneHref} className="km-mono hover:text-[var(--km-text)]">
                    {COMPANY_FACTS.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 text-[var(--km-text-secondary)]">
                  <Mail className="w-4 h-4 text-[var(--km-accent)] shrink-0" aria-hidden="true" />
                  <a href={COMPANY_FACTS.emailHref} className="hover:text-[var(--km-text)]">
                    {COMPANY_FACTS.email}
                  </a>
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-[var(--km-border)]">
                {COMPANY_FACTS.offices.map((office) => (
                  <div key={office.label} className="flex items-start gap-2.5 text-xs">
                    <MapPin
                      className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[var(--km-text)]">{office.label}</p>
                      <p className="text-[var(--km-text-secondary)] mt-0.5 leading-relaxed">
                        {office.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="km-card space-y-3">
              <h2 className="text-base font-bold text-[var(--km-text)]">
                What Happens After You Write
              </h2>
              <ol className="space-y-2.5 text-xs sm:text-sm text-[var(--km-text-secondary)]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-[var(--km-text)]">Technical Review:</strong> An
                    engineering lead evaluates your target domain and requirements.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-[var(--km-text)]">Scope Clarification:</strong> We
                    schedule a focused call to confirm interfaces and assumptions.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-[var(--km-text)]">Structured Proposal:</strong> You
                    receive clear milestones, deliverables, and engagement options.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--km-accent)] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-[var(--km-text)]">Milestone Kickoff:</strong> Upon
                    approval, work starts against an agreed initial deliverable.
                  </span>
                </li>
              </ol>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              id="katmine-contact-form"
              onSubmit={handleSubmit}
              className="km-glass-card space-y-5"
            >
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[var(--km-text)]">Send Project Enquiry</h2>
                <p className="text-xs text-[var(--km-text-muted)]">
                  Fields marked with * are required.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                    Name *
                  </label>
                  <input id="contact-name" name="name" type="text" required className="km-input" />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                    Email *
                  </label>
                  <input id="contact-email" name="email" type="email" required className="km-input" />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                    Phone *
                  </label>
                  <input id="contact-phone" name="phone" type="tel" required className="km-input" />
                </div>

                <div>
                  <label htmlFor="contact-company" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                    Organization
                  </label>
                  <input id="contact-company" name="company" type="text" className="km-input" />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                    Area of Interest
                  </label>
                  <select id="contact-service" name="serviceInterest" className="km-input">
                    <option value="">Select an engineering area (optional)</option>
                    <option value="Product Development & Hardware Bring-Up">
                      Product Development &amp; Hardware Bring-Up
                    </option>
                    <option value="Software Services (AUTOSAR / Embedded Linux)">
                      Software Services (AUTOSAR / Embedded Linux)
                    </option>
                    <option value="Testing & V&V (HIL / SIL / MIL / ATE)">
                      Testing &amp; V&amp;V (HIL / SIL / MIL / ATE)
                    </option>
                    <option value="Engineering Consulting & Audits">
                      Engineering Consulting &amp; Audits
                    </option>
                    <option value="Technical Staffing / Delivery Models">
                      Technical Staffing / Delivery Models
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[var(--km-text)] mb-1.5">
                    How can our engineering team help? *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    className="km-input py-2.5"
                  />
                </div>
              </div>

              <label
                htmlFor="contact-consent"
                className="flex items-start gap-2.5 py-1 text-xs text-[var(--km-text-secondary)] cursor-pointer"
              >
                <input
                  id="contact-consent"
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-0.5 w-4 h-4 accent-[var(--km-accent)] shrink-0"
                />
                <span>
                  I consent to {COMPANY_FACTS.legalName} processing my enquiry under the{' '}
                  <a
                    href="/privacy"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/privacy');
                    }}
                    className="text-[var(--km-accent)] underline"
                  >
                    Privacy Policy (DPDP Act 2023)
                  </a>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="km-btn km-btn-primary disabled:opacity-60"
              >
                {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
              </button>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-3.5 rounded-lg border text-sm font-medium"
                  style={{
                    backgroundColor:
                      statusMessage.type === 'success'
                        ? 'var(--km-status-success-bg)'
                        : 'var(--km-status-error-bg)',
                    color:
                      statusMessage.type === 'success'
                        ? 'var(--km-status-success-text)'
                        : 'var(--km-status-error-text)',
                    borderColor:
                      statusMessage.type === 'success'
                        ? 'var(--km-status-success-border)'
                        : 'var(--km-status-error-border)',
                  }}
                >
                  {statusMessage.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
