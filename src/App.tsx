import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CinematicIntro, shouldShowIntro } from './components/CinematicIntro';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CustomCursor } from './components/CustomCursor';
import { SwordTransition } from './components/SwordTransition';
import { MascotGuide } from './components/MascotGuide';
import { SmoothScroll } from './components/SmoothScroll';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PerformanceMarketingPage } from './pages/services/PerformanceMarketingPage';
import { GoogleAdsPage } from './pages/services/GoogleAdsPage';
import { MetaAdsPage } from './pages/services/MetaAdsPage';
import { SeoPage } from './pages/services/SeoPage';
import { SocialMediaPage } from './pages/services/SocialMediaPage';
import { ContentMarketingPage } from './pages/services/ContentMarketingPage';
import { WebsiteDevelopmentPage } from './pages/services/WebsiteDevelopmentPage';
import { BrandingPage } from './pages/services/BrandingPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ProcessPage } from './pages/ProcessPage';
import { ContactPage } from './pages/ContactPage';
import { AdminInboxPage } from './pages/AdminInboxPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => shouldShowIntro());

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <SmoothScroll>
          <CustomCursor />
          <SwordTransition />
          {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/performance-marketing" element={<PerformanceMarketingPage />} />
              <Route path="/services/google-ads" element={<GoogleAdsPage />} />
              <Route path="/services/meta-ads" element={<MetaAdsPage />} />
              <Route path="/services/seo" element={<SeoPage />} />
              <Route path="/services/social-media-marketing" element={<SocialMediaPage />} />
              <Route path="/services/content-marketing" element={<ContentMarketingPage />} />
              <Route path="/services/website-development" element={<WebsiteDevelopmentPage />} />
              <Route path="/services/branding" element={<BrandingPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/portfolio/:slug" element={<CaseStudyPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminInboxPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
          <MascotGuide />
        </SmoothScroll>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
