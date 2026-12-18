import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight, MapPin, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const POST_ID = 'refinansowanie-kredytu-hipotecznego-szczecin';
const SITE = 'https://jakubmatul.pl';
const POST_URL = `${SITE}/blog/${POST_ID}`;
const META_TITLE = 'Refinansowanie kredytu hipotecznego w Szczecinie [2026]';
const META_DESCRIPTION = 'Kiedy refinansowanie kredytu hipotecznego się opłaca i ile oszczędzisz? Ekspert kredytowy ze Szczecina wyjaśnia. Umów bezpłatną konsultację.';
const H1 = 'Refinansowanie kredytu hipotecznego w Szczecinie — kiedy się opłaca i ile możesz zaoszczędzić?';

// Wpisy polecane pod artykułem (tematycznie powiązane)
const RELATED_IDS = [
  'stale-vs-zmienne-oprocentowanie-kredytu-hipotecznego',
  'zdolnosc-kredytowa-kompletny-poradnik-2025',
];

const FAQ = [
  {
    q: 'Czy refinansowanie wymaga ponownego badania zdolności kredytowej?',
    a: 'Tak — nowy bank ocenia Cię jak nowego klienta. Dla większości osób, które od kilku lat regularnie spłacają raty, nie stanowi to problemu, ale warto to zweryfikować przed złożeniem wniosku.',
  },
  {
    q: 'Czy mogę refinansować kredyt, jeśli mam stawkę okresowo stałą?',
    a: 'Tak, choć trzeba sprawdzić w umowie ewentualną rekompensatę za wcześniejszą spłatę w okresie stałej stopy. To jeden z pierwszych elementów, które analizuję.',
  },
  {
    q: 'Czy przy okazji mogę pożyczyć dodatkowe środki?',
    a: 'Często tak — kredyt refinansowy można połączyć z dodatkową kwotą na remont czy spłatę droższych zobowiązań, jeśli pozwala na to wartość nieruchomości i zdolność.',
  },
];

const BlogPostRefinansowanieSzczecin = () => {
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

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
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
        <title>Refinansowanie kredytu hipotecznego w Szczecinie [2026]</title>
        <meta name="description" content="Kiedy refinansowanie kredytu hipotecznego się opłaca i ile oszczędzisz? Ekspert kredytowy ze Szczecina wyjaśnia. Umów bezpłatną konsultację." />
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
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <article className="min-h-screen pt-24 pb-16 bg-white">
        <div className="relative h-[400px] w-full mb-8 rounded-b-lg shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none"></div>
          <div className="absolute inset-0">
            <LazyImage src={post.featuredImage} alt="Podpisywanie umowy kredytowej przy refinansowaniu kredytu hipotecznego" className="w-full h-full absolute inset-0 object-cover" priority={true} />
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
              Jeśli brałeś kredyt hipoteczny w latach 2022–2023, prawdopodobnie podpisywałeś umowę w najdroższym momencie ostatniej dekady. Oprocentowanie nowych kredytów sięgało wtedy 8–9,5%. Dziś stopa referencyjna NBP wynosi 3,75% i od marca 2026 roku się nie zmieniła, a najlepsze oferty banków wyglądają zupełnie inaczej niż te sprzed trzech lat. To dobry moment, żeby na spokojnie policzyć, czy Twój kredyt nadal jest konkurencyjny — i czy refinansowanie nie obniżyłoby Twojej raty o kilkaset złotych miesięcznie.
            </p>
            <p>
              Jako doradca kredytowy ze Szczecina na co dzień porównuję oferty kilkunastu banków i widzę, że wielu kredytobiorców wciąż spłaca kredyty na warunkach, których żaden bank by im dziś nie zaproponował. Sprawdźmy, kiedy warto to zmienić.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Czym jest refinansowanie i dlaczego właśnie teraz warto je rozważyć</h2>
            <p>
              Refinansowanie to przeniesienie kredytu hipotecznego do innego banku, który spłaca Twoje dotychczasowe zobowiązanie i udziela nowego kredytu — na lepszych warunkach. Nieruchomość zostaje ta sama, zmienia się tylko bank, oprocentowanie i wysokość raty.
            </p>
            <p>
              Dlaczego temat wrócił w 2026 roku? W 2025 roku Rada Polityki Pieniężnej obniżyła stopy procentowe sześciokrotnie, łącznie o 1,75 punktu procentowego, a w marcu 2026 doszła do tego jeszcze jedna obniżka. WIBOR 3M, od którego zależy większość rat kredytów ze zmiennym oprocentowaniem, na początku 2025 roku przekraczał 5,8%, a dziś wynosi ok. 3,9%. Jednocześnie prognozy na najbliższe miesiące mówią o stabilizacji, a nie o kolejnych cięciach — inflacja we wrześniu 2026 wzrosła do 4,1%, RPP na październikowym posiedzeniu zostawiła stopy bez zmian, a część ekonomistów bierze pod uwagę nawet podwyżki. Innymi słowy: nie ma co czekać, aż „samo spadnie". Warunki, które możesz wynegocjować dziś, są realnym punktem odniesienia.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Kiedy refinansowanie kredytu hipotecznego się opłaca</h2>
            <p>
              W praktyce spotykam trzy sytuacje, w których przeniesienie kredytu daje wymierne korzyści.
            </p>
            <p>
              <strong>Masz kredyt z wysoką marżą.</strong> W latach 2022–2023 średnia marża w ofertach banków wynosiła ok. 2%, a część kredytów udzielano z jeszcze wyższą. Dziś najlepsze oferty na rynku mają marże w okolicach 1,5%. Marża — w przeciwieństwie do WIBOR-u — nie spada sama. Jest zapisana w umowie na cały okres kredytowania i jedynym sposobem, żeby ją obniżyć, jest renegocjacja albo przeniesienie kredytu.
            </p>
            <p>
              <strong>Kończy Ci się okres stałego oprocentowania.</strong> Jeśli kilka lat temu wybrałeś stawkę stałą na poziomie 7–8%, a bank proponuje Ci teraz przedłużenie na warunkach gorszych niż rynkowe, refinansowanie pozwala porównać propozycję z całym rynkiem, a nie tylko z jedną ofertą.
            </p>
            <p>
              <strong>Twoja sytuacja się poprawiła.</strong> Wyższe dochody, spłacona część kapitału i wzrost wartości nieruchomości oznaczają niższy wskaźnik LTV — a dla banku jesteś wtedy klientem niższego ryzyka, któremu można zaproponować lepszą cenę.
            </p>
            <p>
              Praktyczna reguła: refinansowanie zaczyna się opłacać, gdy różnica między Twoim obecnym oprocentowaniem a ofertą nowego banku wynosi co najmniej 0,75–1 punkt procentowy, a do końca spłaty zostało Ci przynajmniej kilka–kilkanaście lat. Im wyższe saldo zadłużenia, tym niższa różnica wystarczy.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Ile kosztuje refinansowanie i ile realnie można zaoszczędzić</h2>
            <p>
              Koszty przeniesienia kredytu są niższe, niż większość osób zakłada. Jeśli nowy bank nie pobiera prowizji, a stary opłaty za wcześniejszą spłatę, zamykają się zwykle w kwocie ok. 700–1500 zł: wycena nieruchomości to 400–1200 zł, wpis nowej hipoteki do księgi wieczystej 200 zł, wykreślenie starej 100 zł, do tego 19 zł podatku. Część banków pobiera prowizję za udzielenie kredytu, ale wiele ofert refinansowych jest z niej zwolnionych — to jeden z elementów, które warto negocjować.
            </p>
            <p>
              A druga strona równania? Przy kredycie 500 000 zł na 30 lat i oprocentowaniu rzędu 6–8% obniżenie oprocentowania o 1 punkt procentowy to rata niższa o ok. 310–340 zł miesięcznie i ponad 100 tys. zł mniej odsetek w całym okresie spłaty. Nawet przy mniejszym kredycie koszty operacji zwracają się zazwyczaj w kilka miesięcy.
            </p>
            <p>
              Jedno zastrzeżenie: powyższe liczby to przykład, nie oferta. Każdy przypadek liczę indywidualnie — na realnym saldzie, okresie i ofertach banków dostępnych w danym miesiącu.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Refinansowanie w Szczecinie — dlaczego lokalny kontekst ma znaczenie</h2>
            <p>
              Szczeciński rynek nieruchomości pracuje na Twoją korzyść. Średnia cena ofertowa mieszkania w Szczecinie to obecnie około 10 000 zł za metr kwadratowy (rynek pierwotny ok. 12 800 zł/m², wtórny ok. 9 800 zł/m²). Jeśli kupiłeś mieszkanie na Pogodnie, Niebuszewie, Gumieńcach czy w centrum kilka lat temu, jego dzisiejsza wartość jest najpewniej wyraźnie wyższa niż w dniu zakupu. Aktualna wycena często pokazuje, że Twoje LTV spadło poniżej 80%, a nawet 60% — i właśnie to otwiera dostęp do najlepszych cenników w bankach.
            </p>
            <p>
              Druga lokalna korzyść jest prozaiczna: formalności. Wycena nieruchomości, zaświadczenia, księgi wieczyste — to wszystko łatwiej dopiąć, gdy doradca zna lokalnych rzeczoznawców i realia szczecińskich banków, a dokumenty można po prostu podpisać w biurze przy ul. Monte Cassino, zamiast krążyć mailami.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jak wygląda proces — krok po kroku</h2>
            <p>
              Całość trwa zwykle od 4 do 8 tygodni i wygląda tak: najpierw sprawdzamy warunki Twojego obecnego kredytu i pobieramy z banku zaświadczenie o saldzie. Potem porównuję dla Ciebie oferty refinansowania w kilkunastu bankach — w tym policzę, czy lepiej wyjdzie <Link to="/blog/stale-vs-zmienne-oprocentowanie-kredytu-hipotecznego">stawka okresowo stała, czy zmienna</Link>. Po wyborze oferty kompletujemy dokumenty dochodowe i dotyczące nieruchomości, składamy wniosek i czekamy na decyzję. Po podpisaniu umowy nowy bank spłaca stary kredyt, a my składamy wnioski o wpis nowej hipoteki i wykreślenie poprzedniej. Ty w tym czasie płacisz po prostu nową, niższą ratę.
            </p>
            <p>
              Co ważne — do momentu podpisania umowy niczego nie przesądzasz. Jeśli z wyliczeń wyjdzie, że refinansowanie się nie opłaca, powiem Ci to wprost. Czasem lepszym ruchem jest renegocjacja marży w obecnym banku albo nadpłata kredytu — i taką rekomendację też ode mnie usłyszysz.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Najczęstsze pytania o refinansowanie</h2>
            <p>
              <strong>Czy refinansowanie wymaga ponownego badania zdolności kredytowej?</strong> Tak — nowy bank ocenia Cię jak nowego klienta. Dla większości osób, które od kilku lat regularnie spłacają raty, nie stanowi to problemu, ale warto <Link to="/blog/zdolnosc-kredytowa-kompletny-poradnik-2025">to zweryfikować</Link> przed złożeniem wniosku.
            </p>
            <p>
              <strong>Czy mogę refinansować kredyt, jeśli mam stawkę okresowo stałą?</strong> Tak, choć trzeba sprawdzić w umowie ewentualną rekompensatę za wcześniejszą spłatę w okresie stałej stopy. To jeden z pierwszych elementów, które analizuję.
            </p>
            <p>
              <strong>Czy przy okazji mogę pożyczyć dodatkowe środki?</strong> Często tak — kredyt refinansowy można połączyć z dodatkową kwotą na remont czy spłatę droższych zobowiązań, jeśli pozwala na to wartość nieruchomości i zdolność.
            </p>

            <p className="text-sm text-graphite/60 mt-10">
              Dane rynkowe według stanu na 22 października 2026 r.: stopa referencyjna NBP (po posiedzeniu RPP 6–7 października 2026), WIBOR wg GPW Benchmark (21 października 2026), inflacja CPI za wrzesień 2026 wg GUS, ceny mieszkań w Szczecinie wg CenaMetra.pl (październik 2026), marże wg rankingów ofert banków.
            </p>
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
                Chcesz wiedzieć, ile konkretnie możesz zaoszczędzić na swoim kredycie? Przynieś (albo prześlij) harmonogram spłaty i umowę kredytową — w 30 minut policzymy, czy refinansowanie ma u Ciebie sens.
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
                <a href="tel:+48573255069" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  Telefon: 573 255 069
                </a>
                <span className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary flex-shrink-0" />
                  jakubmatul.pl
                </span>
              </div>
              <p className="mt-6 text-sm text-graphite/60 font-light">
                Konsultacja jest bezpłatna i do niczego nie zobowiązuje. Działam na rynku szczecińskim, porównuję oferty kilkunastu banków i rozliczam się z bankiem, nie z Tobą.
              </p>
            </div>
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

export default BlogPostRefinansowanieSzczecin;
