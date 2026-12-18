import React, { Suspense, lazy, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import Hero from '@/components/Hero';
import { Loader2 } from 'lucide-react';

// Lazy load non-critical components to reduce initial bundle size
const About = lazy(() => import('@/components/About'));
const ProcessSteps = lazy(() => import('@/components/ProcessSteps'));
const CTASection = lazy(() => import('@/components/CTASection'));
const Services = lazy(() => import('@/components/Services'));
const BankCarousel = lazy(() => import('@/components/BankCarousel'));
const Blog = lazy(() => import('@/components/Blog'));
const FAQ = lazy(() => import('@/components/FAQ'));
const Contact = lazy(() => import('@/components/Contact'));
const TestimonialsSection = lazy(() => import('@/components/TestimonialsSection'));
const AboutMeSection = lazy(() => import('@/components/AboutMeSection'));
const ExpertHelp = lazy(() => import('@/components/ExpertHelp'));
const CityExpertSection = lazy(() => import('@/components/CityExpertSection'));

// Loading component for Suspense fallback
const LoadingSection = () => (
  <div className="w-full py-20 flex justify-center items-center">
    <Loader2 className="w-8 h-8 text-primary animate-spin" />
  </div>
);

// Przewija do elementu o podanym id z uwzględnieniem wysokości przyklejonego
// nagłówka (Navigation.jsx jest position: fixed). Zwraca false, gdy elementu
// jeszcze nie ma w DOM (sekcje są lazy-loadowane).
const scrollToHashTarget = (id, behavior = 'smooth') => {
  const element = document.getElementById(id);
  if (!element) return false;
  const header = document.querySelector('nav.fixed');
  const headerHeight = header ? header.getBoundingClientRect().height : 96;
  const scrollMargin = parseFloat(window.getComputedStyle(element).scrollMarginTop) || 0;
  const top = element.getBoundingClientRect().top + window.scrollY - Math.max(headerHeight, scrollMargin);
  window.scrollTo({ top: Math.max(top, 0), behavior });
  return true;
};

// Obsługa wejścia na adres z hashem (np. /#services z podstron statycznych
// /uslugi/*.html i /opinie.html). Element docelowy może nie istnieć w chwili
// zamontowania Home, więc próbujemy co 100 ms przez maks. ~3 s.
const useScrollToHash = () => {
  const { hash } = useLocation();

  useEffect(() => {
    const id = decodeURIComponent((hash || window.location.hash || '').replace(/^#/, ''));
    if (!id) return undefined;

    let attempts = 0;
    let correctionTimer = null;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (scrollToHashTarget(id)) {
        window.clearInterval(timer);
        // Po doładowaniu obrazów/sekcji układ może się jeszcze przesunąć -
        // jedna cicha korekta pozycji.
        correctionTimer = window.setTimeout(() => scrollToHashTarget(id, 'instant'), 900);
      } else if (attempts >= 30) {
        window.clearInterval(timer);
      }
    }, 100);

    return () => {
      window.clearInterval(timer);
      if (correctionTimer) window.clearTimeout(correctionTimer);
    };
  }, [hash]);
};

const Home = () => {
  useScrollToHash();

  return (
    <>
      <Helmet>
        <title>Doradca kredytowy Szczecin – Jakub Matul | Kredyty hipoteczne i gotówkowe</title>
        <meta name="description" content="Ekspert kredytowy w Szczecinie. Pomoc w kredycie hipotecznym, gotówkowym i firmowym. Bezpłatna konsultacja, porównanie ofert wielu banków. Zadzwoń!" />
        {/* Kanoniczny adres i Open Graph strony głównej. Statyczne odpowiedniki w index.html mają
            data-react-helmet, więc Helmet podmienia je na każdej podstronie (np. we wpisach bloga). */}
        <link rel="canonical" href="https://jakubmatul.pl/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Doradca kredytowy Szczecin – Jakub Matul | Kredyty hipoteczne i gotówkowe" />
        <meta property="og:description" content="Ekspert kredytowy w Szczecinie. Pomoc w kredycie hipotecznym, gotówkowym i firmowym. Bezpłatna konsultacja i porównanie ofert wielu banków." />
        <meta property="og:url" content="https://jakubmatul.pl/" />
        <meta property="og:image" content="https://jakubmatul.pl/images/og-jakub-matul.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Doradca kredytowy Szczecin – Jakub Matul" />
        <meta name="twitter:image" content="https://jakubmatul.pl/images/og-jakub-matul.jpg" />
      </Helmet>
      <Hero />
      <Suspense fallback={<LoadingSection />}>
        <About />
        <ProcessSteps />
        <CTASection />
        <TestimonialsSection />
        <CTASection />
        <AboutMeSection />
        <Services />
        <BankCarousel />
        <Blog />
        <FAQ />
        <Contact />
        <CityExpertSection />
        <ExpertHelp />
      </Suspense>
    </>
  );
};

export default Home;