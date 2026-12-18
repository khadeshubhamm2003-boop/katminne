import { useRouter } from '../context/RouterContext';
import { COMPANY_FACTS } from '../data/katmineData';
import type { RoutePath } from '../types/site';

interface ContactCtaBannerProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryPath?: RoutePath;
  secondaryLabel?: string;
  secondaryPath?: RoutePath;
  useDirectLinks?: boolean;
}

export function ContactCtaBanner({
  heading = "Let's talk about your project.",
  description = 'Tell us what you are building. An engineer reads your message and replies with questions or a call to clarify scope.',
  primaryLabel = 'Schedule Engineering Discussion',
  primaryPath = '/contact',
  secondaryLabel,
  secondaryPath,
  useDirectLinks = false,
}: ContactCtaBannerProps) {
  const { navigate } = useRouter();

  return (
    <section className="py-16 lg:py-20">
      <div className="km-container">
        <div className="km-glass-card p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <h2
              className="font-extrabold tracking-tight text-[var(--km-text)] leading-[1.15]"
              style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.15rem)' }}
            >
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-[var(--km-text-muted)] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full lg:w-auto lg:min-w-[260px] shrink-0">
            {useDirectLinks ? (
              <>
                <a href={COMPANY_FACTS.emailHref} className="km-btn km-btn-cta w-full">
                  {COMPANY_FACTS.email}
                </a>
                <a href={COMPANY_FACTS.phoneHref} className="km-btn km-btn-secondary w-full km-mono">
                  {COMPANY_FACTS.phone}
                </a>
              </>
            ) : (
              <>
                <a
                  href={primaryPath}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(primaryPath);
                  }}
                  className="km-btn km-btn-cta w-full"
                >
                  {primaryLabel}
                </a>
                {secondaryLabel && secondaryPath ? (
                  <a
                    href={secondaryPath}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(secondaryPath);
                    }}
                    className="km-btn km-btn-secondary w-full"
                  >
                    {secondaryLabel}
                  </a>
                ) : (
                  <a href={COMPANY_FACTS.phoneHref} className="km-btn km-btn-secondary w-full km-mono">
                    {COMPANY_FACTS.phone}
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
