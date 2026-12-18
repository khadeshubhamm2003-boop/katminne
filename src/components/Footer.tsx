import { useRouter } from '../context/RouterContext';
import { COMPANY_FACTS } from '../data/katmineData';
import type { RoutePath } from '../types/site';

export function Footer() {
  const { navigate } = useRouter();

  const linkTo = (path: RoutePath) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#070d1c] text-[#a9b6d3] border-t border-[#1f2e52]">
      <div className="km-container py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1f2e52]">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={linkTo('/')}
              className="inline-flex items-center gap-2.5 text-[#eaf0ff] font-extrabold text-base tracking-[0.06em]"
            >
              <span
                className="w-3.5 h-3.5 rounded-[4px] bg-[#2dd4bf] inline-block shrink-0"
                aria-hidden="true"
              />
              <span>KATMINE</span>
            </a>
            <p className="text-sm text-[#a9b6d3] leading-relaxed max-w-xs">
              {COMPANY_FACTS.tagline} Together we can build safe and quality products.
            </p>
            <p className="text-xs text-[#a9b6d3]/80 km-mono">CIN: {COMPANY_FACTS.cin}</p>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#eaf0ff] mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/services/product-development" onClick={linkTo('/services/product-development')} className="hover:text-[#2dd4bf] transition-colors">
                  Product Development
                </a>
              </li>
              <li>
                <a href="/services/software-services" onClick={linkTo('/services/software-services')} className="hover:text-[#2dd4bf] transition-colors">
                  Software Services
                </a>
              </li>
              <li>
                <a href="/services/testing" onClick={linkTo('/services/testing')} className="hover:text-[#2dd4bf] transition-colors">
                  Testing Services
                </a>
              </li>
              <li>
                <a href="/services/consulting" onClick={linkTo('/services/consulting')} className="hover:text-[#2dd4bf] transition-colors">
                  Consulting
                </a>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#eaf0ff] mb-4">Industries</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/industries/automotive" onClick={linkTo('/industries/automotive')} className="hover:text-[#2dd4bf] transition-colors">
                  Automotive
                </a>
              </li>
              <li>
                <a href="/industries/aerospace" onClick={linkTo('/industries/aerospace')} className="hover:text-[#2dd4bf] transition-colors">
                  Aerospace
                </a>
              </li>
              <li>
                <a href="/industries/agriculture" onClick={linkTo('/industries/agriculture')} className="hover:text-[#2dd4bf] transition-colors">
                  Agriculture
                </a>
              </li>
              <li>
                <a href="/industries/medical" onClick={linkTo('/industries/medical')} className="hover:text-[#2dd4bf] transition-colors">
                  Medical
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Company */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#eaf0ff] mb-4">Contact</h3>
            <ul className="space-y-2.5 text-sm">
              <li>Pune · Bengaluru</li>
              <li>
                <a href={COMPANY_FACTS.phoneHref} className="hover:text-[#2dd4bf] transition-colors km-mono">
                  {COMPANY_FACTS.phone}
                </a>
              </li>
              <li>
                <a href={COMPANY_FACTS.emailHref} className="hover:text-[#2dd4bf] transition-colors">
                  {COMPANY_FACTS.email}
                </a>
              </li>
              <li className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                <a href="/company" onClick={linkTo('/company')} className="hover:text-[#2dd4bf] transition-colors">
                  Company Profile
                </a>
                <a href="/team" onClick={linkTo('/team')} className="hover:text-[#2dd4bf] transition-colors">
                  Team
                </a>
                <a href="/careers" onClick={linkTo('/careers')} className="hover:text-[#2dd4bf] transition-colors">
                  Careers
                </a>
                <a
                  href={COMPANY_FACTS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#2dd4bf] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#a9b6d3]">
          <div>&copy; {new Date().getFullYear()} {COMPANY_FACTS.legalName}</div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="/privacy" onClick={linkTo('/privacy')} className="hover:text-[#eaf0ff] transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" onClick={linkTo('/terms')} className="hover:text-[#eaf0ff] transition-colors">
              Terms of Service
            </a>
            <a href="/styleguide" onClick={linkTo('/styleguide')} className="hover:text-[#eaf0ff] transition-colors">
              Design System
            </a>
            <a href="/sitemap" onClick={linkTo('/sitemap')} className="hover:text-[#eaf0ff] transition-colors">
              HTML Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
