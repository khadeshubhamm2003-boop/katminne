import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { RouterProvider, useRouter } from './context/RouterContext';
import { ThemeProvider } from './context/ThemeContext';
import { AboutPage, CompanyPage, TeamPage } from './pages/AboutCompanyTeamPages';
import { CareersPage, ContactPage } from './pages/CareersContactPages';
import {
  CaseStudiesPage,
  DeliveryModelsPage,
  InsightsPage,
  TalentPage,
} from './pages/DeliveryTalentPages';
import { HomePage } from './pages/HomePage';
import { IndustriesPage, IndustryDetailPage } from './pages/IndustriesPages';
import {
  NotFoundPage,
  PrivacyPage,
  SitemapPage,
  StyleguidePage,
  TermsPage,
} from './pages/LegalAndUtilityPages';
import { ServiceDetailPage, ServicesPage } from './pages/ServicesPages';

function RouteView() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/company':
        return <CompanyPage />;
      case '/team':
        return <TeamPage />;
      case '/services':
        return <ServicesPage />;
      case '/services/product-development':
        return <ServiceDetailPage slug="product-development" />;
      case '/services/software-services':
        return <ServiceDetailPage slug="software-services" />;
      case '/services/testing':
        return <ServiceDetailPage slug="testing" />;
      case '/services/consulting':
        return <ServiceDetailPage slug="consulting" />;
      case '/industries':
        return <IndustriesPage />;
      case '/industries/automotive':
        return <IndustryDetailPage slug="automotive" />;
      case '/industries/aerospace':
        return <IndustryDetailPage slug="aerospace" />;
      case '/industries/agriculture':
        return <IndustryDetailPage slug="agriculture" />;
      case '/industries/medical':
        return <IndustryDetailPage slug="medical" />;
      case '/delivery-models':
        return <DeliveryModelsPage />;
      case '/talent':
        return <TalentPage />;
      case '/case-studies':
        return <CaseStudiesPage />;
      case '/insights':
        return <InsightsPage />;
      case '/careers':
        return <CareersPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy':
        return <PrivacyPage />;
      case '/terms':
        return <TermsPage />;
      case '/styleguide':
        return <StyleguidePage />;
      case '/sitemap':
        return <SitemapPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div key={currentPath} className="km-page-transition">
      {renderPage()}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <div className="min-h-screen flex flex-col bg-[var(--km-bg)] text-[var(--km-text)]">
          <ScrollProgressBar />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 km-btn km-btn-primary"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            <RouteView />
          </main>
          <Footer />
        </div>
      </RouterProvider>
    </ThemeProvider>
  );
}
