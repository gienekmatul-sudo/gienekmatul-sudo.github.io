import React, { lazy, Suspense, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Home from '@/pages/Home';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import CookieConsent from '@/components/CookieConsent';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import MobileFooterBar from '@/components/MobileFooterBar';

// Route-based code splitting
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const BlogPostKredytHipoteczny = lazy(() => import('@/pages/BlogPostKredytHipoteczny'));
const BlogPostProgramyWsparcia = lazy(() => import('@/pages/BlogPostProgramyWsparcia'));
const BlogPostJakPrzygotowac = lazy(() => import('@/pages/BlogPostJakPrzygotowac'));
const BlogPostRefinansowanie = lazy(() => import('@/pages/BlogPostRefinansowanie'));
const BlogPostStaleZmienne = lazy(() => import('@/pages/BlogPostStaleZmienne'));
const BlogPostZdolnoscKredytowa = lazy(() => import('@/pages/BlogPostZdolnoscKredytowa'));
const BlogPost5Bledow = lazy(() => import('@/pages/BlogPost5Bledow'));
const BlogPostKredytHipotecznyDzialalnoscGospodarcza = lazy(() => import('@/pages/BlogPostKredytHipotecznyDzialalnoscGospodarcza'));
const BlogPostKredytHipotecznyB2b = lazy(() => import('@/pages/BlogPostKredytHipotecznyB2b'));
const BlogPostRefinansowanieSzczecin = lazy(() => import('@/pages/BlogPostRefinansowanieSzczecin'));
const BlogPostWkladWlasny = lazy(() => import('@/pages/BlogPostWkladWlasny'));
const BlogPostMieszkanieOdDewelopera = lazy(() => import('@/pages/BlogPostMieszkanieOdDewelopera'));
const BlogPostKredytDlaSingla = lazy(() => import('@/pages/BlogPostKredytDlaSingla'));
const BlogPostNadplataKredytu = lazy(() => import('@/pages/BlogPostNadplataKredytu'));
const ThankYou = lazy(() => import('@/pages/ThankYou'));
const KalkulatorKupnoNajem = lazy(() => import('@/pages/KalkulatorKupnoNajem'));
const PorownywarkaKredytow = lazy(() => import('@/pages/PorownywarkaKredytow'));
const KalkulatorRKM = lazy(() => import('@/pages/KalkulatorRKM'));
const KalkulatorZdolnosci = lazy(() => import('@/pages/KalkulatorZdolnosci'));
const Porownywarki = lazy(() => import('@/pages/Porownywarki'));

// Domyślny adres kanoniczny i og:url dla każdej podstrony (bez parametrów i #hash).
// Strony z własnym <Helmet> (np. Home, wpisy bloga) nadpisują te wartości,
// bo react-helmet bierze ostatnio zamontowaną (najgłębszą) instancję.
const RouteCanonical = () => {
  const { pathname } = useLocation();
  const url = `https://jakubmatul.pl${pathname}`;
  return (
    <Helmet>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
};

// Full page loader
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <Loader2 className="w-10 h-10 text-primary animate-spin" />
  </div>
);

function App() {
  // Strony prerenderowane (tools/prerender.mjs) maja w #root gotowa tresc dla robotow,
  // ukryta dla przegladarek z JS do czasu, az React narysuje strone. Po pierwszym
  // renderze zdejmujemy to ukrycie.
  useEffect(() => {
    document.getElementById('root')?.removeAttribute('data-prerendered');
  }, []);

  return (
    <BrowserRouter>
      <Helmet>
        <title>Jakub Matul - Ekspert Kredytowy Szczecin | Bezpłatne Doradztwo</title>
        <meta name="description" content="Jakub Matul - Twój klucz do najlepszego kredytu hipotecznego w Szczecinie. Bezpłatne doradztwo kredytowe. Kredyty hipoteczne, gotówkowe i konsolidacyjne." />
      </Helmet>
      
      <RouteCanonical />
      <div className='min-h-screen bg-white font-sans text-graphite antialiased'>
        <Navigation />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog/kredyt-hipoteczny-szczecin" element={<BlogPostKredytHipoteczny />} />
            <Route path="/blog/programy-wsparcia-mieszkaniowe-2026-szczecin" element={<BlogPostProgramyWsparcia />} />
            <Route path="/blog/jak-przygotowac-sie-do-kredytu" element={<BlogPostJakPrzygotowac />} />
            <Route path="/blog/refinansowanie-kredytu-czy-warto" element={<BlogPostRefinansowanie />} />
            <Route path="/blog/stale-vs-zmienne-oprocentowanie-kredytu-hipotecznego" element={<BlogPostStaleZmienne />} />
            <Route path="/blog/zdolnosc-kredytowa-kompletny-poradnik-2025" element={<BlogPostZdolnoscKredytowa />} />
            <Route path="/blog/5-bledow-kredyt-hipoteczny" element={<BlogPost5Bledow />} />
            <Route path="/blog/kredyt-hipoteczny-dzialalnosc-gospodarcza-szczecin" element={<BlogPostKredytHipotecznyDzialalnoscGospodarcza />} />
            <Route path="/blog/kredyt-hipoteczny-b2b-dzialalnosc-szczecin" element={<BlogPostKredytHipotecznyB2b />} />
            <Route path="/blog/refinansowanie-kredytu-hipotecznego-szczecin" element={<BlogPostRefinansowanieSzczecin />} />
            <Route path="/blog/wklad-wlasny-kredyt-hipoteczny-szczecin" element={<BlogPostWkladWlasny />} />
            <Route path="/blog/mieszkanie-od-dewelopera-kredyt-hipoteczny-szczecin" element={<BlogPostMieszkanieOdDewelopera />} />
            <Route path="/blog/kredyt-hipoteczny-dla-singla-szczecin" element={<BlogPostKredytDlaSingla />} />
            <Route path="/blog/nadplata-kredytu-hipotecznego-szczecin" element={<BlogPostNadplataKredytu />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/kalkulator-kupno-czy-najem" element={<KalkulatorKupnoNajem />} />
            <Route path="/porownywarka-kredytow-hipotecznych" element={<PorownywarkaKredytow />} />
            <Route path="/porownywarki" element={<Porownywarki />} />
            <Route path="/kalkulator-zdolnosci-kredytowej" element={<KalkulatorZdolnosci />} />
            <Route path="/kalkulator-rodzinnego-kredytu-mieszkaniowego" element={<KalkulatorRKM />} />
            <Route path="/dziekuje" element={<ThankYou />} />
          </Routes>
        </Suspense>
        
        <MobileFooterBar />
        <ScrollToTopButton />
        <CookieConsent />
        <Footer />
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;