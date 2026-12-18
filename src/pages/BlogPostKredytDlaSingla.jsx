import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight, MapPin, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const POST_ID = 'kredyt-hipoteczny-dla-singla-szczecin';
const SITE = 'https://jakubmatul.pl';
const POST_URL = `${SITE}/blog/${POST_ID}`;
const META_TITLE = 'Kredyt hipoteczny dla singla w Szczecinie – poradnik 2026';
const META_DESCRIPTION = 'Kupujesz mieszkanie sam? Zdolność kredytowa singla, wkład własny, RKM z gwarancją BGK i ceny mieszkań w Szczecinie – poradnik eksperta.';
const H1 = 'Kredyt hipoteczny dla singla w Szczecinie — jak kupić mieszkanie na jeden dochód (2026)';

// Wpisy polecane pod artykułem (tematycznie powiązane)
const RELATED_IDS = [
  'wklad-wlasny-kredyt-hipoteczny-szczecin',
  'zdolnosc-kredytowa-kompletny-poradnik-2025',
];

const BlogPostKredytDlaSingla = () => {
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === POST_ID);
  const relatedPosts = RELATED_IDS.map(id => blogPosts.find(p => p.id === id)).filter(Boolean);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) return null;

  const imageUrl = `${SITE}${post.featuredImage}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: H1,
    description: META_DESCRIPTION,
    image: imageUrl,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'pl-PL',
    mainEntityOfPage: { '@type': 'WebPage', '@id': POST_URL },
    author: { '@type': 'Person', name: 'Jakub Matul', jobTitle: 'Ekspert kredytowy', url: `${SITE}/` },
    publisher: { '@type': 'FinancialService', '@id': `${SITE}/#business`, name: 'Jakub Matul - ekspert kredytowy' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Strona główna', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/#blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: POST_URL },
    ],
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const handleConsultationClick = () => {
    // Przewijanie do sekcji kontakt obsluguje hook useScrollToHash w Home.jsx
    navigate('/#contact');
  };

  return (
    <>
      <Helmet>
        <title>Kredyt hipoteczny dla singla w Szczecinie – poradnik 2026</title>
        <meta name="description" content="Kupujesz mieszkanie sam? Zdolność kredytowa singla, wkład własny, RKM z gwarancją BGK i ceny mieszkań w Szczecinie – poradnik eksperta." />
        <link rel="canonical" href={POST_URL} />
        <meta property="og:title" content={META_TITLE} />
        <meta property="og:description" content={META_DESCRIPTION} />
        <meta property="og:url" content={POST_URL} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={post.date} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={META_TITLE} />
        <meta name="twitter:description" content={META_DESCRIPTION} />
        <meta name="twitter:image" content={imageUrl} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <article className="min-h-screen pt-24 pb-16 bg-white">
        <div className="relative h-[400px] w-full mb-8 rounded-b-lg shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none"></div>
          <div className="absolute inset-0">
            <LazyImage src={post.featuredImage} alt="Wały Chrobrego w Szczecinie z lotu ptaka – kredyt hipoteczny dla singla na własne mieszkanie" className="w-full h-full absolute inset-0 object-cover" priority={true} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/40 to-transparent z-10 pointer-events-none" />
          <div className="relative z-20 max-w-4xl mx-auto px-4 h-full flex flex-col justify-end pb-12">
            <Link to="/#blog">
              <Button variant="ghost" className="text-white hover:bg-white/20 mb-6 group pl-0">
                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Powrót do bloga
              </Button>
            </Link>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight font-serif">
              {H1}
            </motion.h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" />
                <span>{new Date(post.date).toLocaleDateString('pl-PL', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent" />
                <span>{post.author}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav aria-label="Ścieżka nawigacji" className="flex items-center space-x-2 text-sm text-graphite/60 mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link to="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <Link to="/#blog" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <span className="text-graphite font-medium truncate">{post.title}</span>
          </nav>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite prose-a:text-primary text-graphite/80 font-light">
            <p className="text-xl font-medium text-graphite">
              „Czy w ogóle mam szansę na kredyt, skoro kupuję sam?" — to pytanie słyszę w biurze coraz częściej. Single to dziś duża grupa kupujących mieszkania w Szczecinie: młodzi specjaliści, osoby po rozwodzie, ludzie, którzy po prostu mają dość płacenia za wynajem. Dobra wiadomość jest taka, że bank nie odrzuca wniosku dlatego, że jesteś sam. Trudniejsze jest co innego: całą ratę musi udźwignąć jeden dochód. Jako ekspert kredytowy w Szczecinie pokażę Ci, jak banki liczą zdolność singla, ile realnie trzeba mieć wkładu i na co uważać.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jak bank liczy zdolność kredytową singla?</h2>
            <p>
              Nie ma oficjalnego progu dochodu, od którego „należy się" kredyt hipoteczny. Bank patrzy na trzy rzeczy: <strong>wysokość i stabilność dochodu</strong>, <strong>koszty utrzymania gospodarstwa domowego</strong> oraz <strong>obecne zobowiązania</strong> (raty, limity na kartach, debet w koncie).
            </p>
            <p>
              W przypadku singla problemem nie jest „mała rodzina", tylko brak drugiej pensji. Koszty życia jednej osoby nie są o połowę niższe niż koszty pary — czynsz, media czy internet płacisz w całości sam. Do tego dochodzą rekomendacje nadzoru: część dochodu, jaką mogą pochłaniać wszystkie raty, jest ograniczona i zwykle wynosi <strong>40–50% dochodu netto</strong>, zależnie od jego poziomu. W praktyce oznacza to, że singiel z pensją 8 000 zł netto może dostać wyraźnie mniej niż para zarabiająca łącznie tyle samo, bo bank inaczej szacuje koszty dwóch osób.
            </p>
            <p>
              Dlatego przy wniosku jednoosobowym szczególnie liczą się szczegóły: umowa na czas nieokreślony, staż u pracodawcy, brak „drobnych" kredytów ratalnych i niewykorzystanych limitów. Każdy z tych elementów potrafi przesunąć wynik o kilkadziesiąt tysięcy złotych.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Ile kosztuje mieszkanie dla jednej osoby w Szczecinie?</h2>
            <p>
              Według danych NBP za III kwartał 2026 roku średnia cena transakcyjna metra kwadratowego w Szczecinie wyniosła ok. <strong>9 546 zł/m² na rynku wtórnym</strong> i ok. <strong>12 002 zł/m² na rynku pierwotnym</strong>. Dla singla najczęściej wystarcza mieszkanie 35–45 m², więc przyjmijmy 40 m²:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>rynek wtórny:</strong> ok. 382 000 zł (np. dwa pokoje na Pogodnie, Niebuszewie czy Prawobrzeżu),</li>
              <li><strong>rynek pierwotny:</strong> ok. 480 000 zł (np. nowe osiedle na Warszewie albo w okolicach Bukowego).</li>
            </ul>
            <p>
              To średnie dla całego miasta — Śródmieście i Łasztownia potrafią być wyraźnie droższe, a Dąbie czy Słoneczne tańsze. Dla jednej osoby różnica kilkudziesięciu tysięcy złotych to często być albo nie być wniosku kredytowego, dlatego warto realnie rozważyć kilka dzielnic.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Przykład: jaka rata przy mieszkaniu 40 m²?</h2>
            <p>
              Weźmy mieszkanie z rynku wtórnego za ok. 382 000 zł i — wyłącznie dla przykładu — oprocentowanie 6% w skali roku, okres 30 lat, raty równe:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>przy <strong>20% wkładu</strong> (ok. 76 400 zł) kredyt to ok. 305 600 zł, a rata ok. <strong>1 830 zł</strong>,</li>
              <li>przy <strong>10% wkładu</strong> (ok. 38 200 zł) kredyt to ok. 343 800 zł, a rata ok. <strong>2 060 zł</strong>.</li>
            </ul>
            <p>
              Dla porównania: za wynajem podobnego mieszkania w Szczecinie płaci się często podobną kwotę albo więcej — tyle że bez budowania własnego majątku. Pamiętaj jednak, że do wkładu własnego dochodzą koszty transakcji (notariusz, podatek PCC przy rynku wtórnym, wycena, ubezpieczenia), a bank sprawdza zdolność z buforem na wzrost stóp, więc liczy ratę ostrzej niż kalkulator w internecie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Brak wkładu własnego? Rodzinny Kredyt Mieszkaniowy działa także dla singli</h2>
            <p>
              Mimo nazwy, <strong>Rodzinny Kredyt Mieszkaniowy</strong> nie wymaga posiadania partnera ani dzieci. Osoba samotna kupująca swoje pierwsze mieszkanie może skorzystać z <strong>gwarancji BGK</strong>, która zastępuje brakującą część wkładu własnego — <strong>maksymalnie do 100 000 zł</strong>. Najważniejsze warunki to m.in. brak własności innego mieszkania lub domu oraz zmieszczenie się w limicie ceny za metr kwadratowy. Kredyt z gwarancją oferuje tylko część banków, a lista się zmienia, więc warto ją sprawdzić tuż przed złożeniem wniosku.
            </p>
            <p>
              Ważne: gwarancja nie zwiększa zdolności kredytowej. Bank wciąż liczy, czy z jednego dochodu spłacisz pełną kwotę — gwarancja rozwiązuje problem gotówki, a nie dochodu.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Za mała zdolność? Pięć sposobów, które działają</h2>
            <ol className="list-decimal pl-6 mb-6 space-y-2">
              <li><strong>Zamknij zbędne limity i karty kredytowe</strong> — bank wlicza je do obciążeń, nawet jeśli z nich nie korzystasz.</li>
              <li><strong>Spłać drobne raty</strong> (telefon, sprzęt AGD) przed złożeniem wniosku.</li>
              <li><strong>Wydłuż okres kredytowania</strong> — niższa rata to wyższa zdolność, a nadpłacić kredyt możesz później.</li>
              <li><strong>Udokumentuj dodatkowe dochody</strong> — premie, umowy zlecenia, najem; część banków je uwzględnia.</li>
              <li><strong>Rozważ współkredytobiorcę</strong> — np. rodzica. To zwiększa zdolność, ale ma swoje konsekwencje prawne i podatkowe, które warto omówić przed decyzją.</li>
            </ol>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Stopy procentowe na koniec 2026 roku</h2>
            <p>
              Na grudniowym posiedzeniu (1–2 grudnia 2026 r.) Rada Polityki Pieniężnej pozostawiła stopy procentowe bez zmian — <strong>stopa referencyjna NBP wynosi 3,75%</strong> i obowiązuje od marca 2026 r. Przy stabilnych stopach o koszcie kredytu w największym stopniu decydują marża, prowizja i ubezpieczenia — a te różnią się między bankami wyraźnie. Singiel, który ma mniejszy margines bezpieczeństwa w budżecie, powinien porównać oferty szczególnie dokładnie i rozważyć <strong>okresowo stałe oprocentowanie</strong>, żeby zabezpieczyć się przed wzrostem raty.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Checklista singla przed wnioskiem</h2>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Sprawdź zdolność w kilku bankach, zanim zaczniesz szukać mieszkania.</li>
              <li>Uporządkuj zobowiązania: limity, karty, drobne raty.</li>
              <li>Policz gotówkę na wkład i koszty transakcji albo sprawdź gwarancję BGK.</li>
              <li>Porównaj dzielnice Szczecina — metraż i lokalizacja mają duży wpływ na kwotę kredytu.</li>
              <li>Zostaw w budżecie poduszkę finansową na kilka rat — przy jednym dochodzie to podstawa.</li>
            </ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="mt-12 pt-8 border-t border-slate-200"
          >
            <div className="bg-accent/20 p-6 md:p-10 rounded-xl border border-accent/30 text-center">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-graphite mb-4">Umów bezpłatną konsultację</h2>
              <p className="text-graphite/80 font-light mb-8 max-w-xl mx-auto">
                Kupujesz mieszkanie w Szczecinie sam i chcesz wiedzieć, na ile realnie możesz liczyć? Jako ekspert kredytowy w Szczecinie policzę Twoją zdolność w kilku bankach, sprawdzę, czy możesz skorzystać z gwarancji BGK, i podpowiem, co zrobić, żeby bank pożyczył Ci więcej — bez opłat z Twojej strony.
              </p>
              <Button
                onClick={handleConsultationClick}
                size="lg"
                className="bg-primary hover:bg-primary-dark text-white font-serif tracking-wide px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
              >
                Umów bezpłatną konsultację
              </Button>
              <div className="mt-8 pt-6 border-t border-accent/40 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm text-graphite/80">
                <span className="font-serif font-bold text-graphite">Jakub Matul — ekspert kredytowy Szczecin</span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  Biuro: ul. Monte Cassino 6/12, Szczecin
                </span>
                <a href="tel:573255069" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  Telefon: 573 255 069
                </a>
                <a href={SITE} className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Globe className="w-4 h-4 text-primary flex-shrink-0" />
                  jakubmatul.pl
                </a>
              </div>
              <p className="mt-6 text-sm text-graphite/60 font-light">
                Zadzwoń lub zarezerwuj termin — spotkamy się w biurze w centrum Szczecina albo online.
              </p>
            </div>
            <p className="text-sm text-graphite/60 mt-8 italic">
              Dane o cenach mieszkań pochodzą z kwartalnych statystyk NBP (III kw. 2026), dane o stopach procentowych — z komunikatu RPP z 2 grudnia 2026 r. Oprocentowanie 6% w przykładzie jest założeniem poglądowym, a nie ofertą konkretnego banku. Ostateczne warunki zależą od banku i Twojej indywidualnej sytuacji.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="mt-16 pt-8 border-t border-slate-200">
            <h3 className="text-2xl font-serif font-bold text-graphite mb-8">Podobne artykuły</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map(related => (
                <Link key={related.id} to={`/blog/${related.slug}`} className="group block h-full">
                  <div className="border border-slate-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <div className="h-40 overflow-hidden relative">
                      <LazyImage src={related.image} alt={related.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <h4 className="font-bold text-graphite group-hover:text-primary transition-colors font-serif mb-2 line-clamp-2">{related.title}</h4>
                      <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-xs mt-auto group-hover:gap-3 transition-all">
                        <span>Czytaj więcej</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </article>
    </>
  );
};

export default BlogPostKredytDlaSingla;
