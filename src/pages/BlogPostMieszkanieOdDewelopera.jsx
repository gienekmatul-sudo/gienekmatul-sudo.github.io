import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight, MapPin, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const POST_ID = 'mieszkanie-od-dewelopera-kredyt-hipoteczny-szczecin';
const SITE = 'https://jakubmatul.pl';
const POST_URL = `${SITE}/blog/${POST_ID}`;
const META_TITLE = 'Mieszkanie od dewelopera w Szczecinie – kredyt krok po kroku';
const META_DESCRIPTION = 'Kupujesz mieszkanie od dewelopera w Szczecinie? Rezerwacja, umowa, kredyt w transzach i odbiór – krok po kroku, z cenami NBP z 2026 r.';
const H1 = 'Mieszkanie od dewelopera w Szczecinie na kredyt hipoteczny — krok po kroku (2026)';

// Wpisy polecane pod artykułem (tematycznie powiązane)
const RELATED_IDS = [
  'wklad-wlasny-kredyt-hipoteczny-szczecin',
  'kredyt-hipoteczny-szczecin',
];

const BlogPostMieszkanieOdDewelopera = () => {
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
        <title>Mieszkanie od dewelopera w Szczecinie – kredyt krok po kroku</title>
        <meta name="description" content="Kupujesz mieszkanie od dewelopera w Szczecinie? Rezerwacja, umowa, kredyt w transzach i odbiór – krok po kroku, z cenami NBP z 2026 r." />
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
            <LazyImage src={post.featuredImage} alt="Klucze do nowego mieszkania od dewelopera w Szczecinie kupionego na kredyt hipoteczny" className="w-full h-full absolute inset-0 object-cover" priority={true} />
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
              Nowe osiedle na Warszewie, apartamentowiec w Śródmieściu czy blok na Prawobrzeżu — w Szczecinie wybór mieszkań od dewelopera jest dziś naprawdę duży. Zakup na rynku pierwotnym rządzi się jednak swoimi prawami: płacisz w ratach, zanim dostaniesz klucze, a bank wypłaca kredyt w transzach. Jako ekspert kredytowy w Szczecinie prowadzę klientów przez ten proces na co dzień, więc poniżej rozpisuję go krok po kroku — od pierwszej rozmowy z bankiem aż po odbiór kluczy.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Ile kosztuje nowe mieszkanie w Szczecinie pod koniec 2026 roku?</h2>
            <p>
              Według danych NBP za III kwartał 2026 roku średnia <strong>transakcyjna</strong> cena metra kwadratowego na szczecińskim rynku pierwotnym wyniosła <strong>ok. 12 002 zł/m²</strong> (wobec ok. 11 427 zł/m² kwartał wcześniej). Średnia cena <strong>ofertowa</strong> była wyraźnie wyższa — ok. 13 691 zł/m². Dla porównania: na rynku wtórnym płacono średnio ok. 9 546 zł/m².
            </p>
            <p>
              Co to oznacza w praktyce? Mieszkanie 55 m² po średniej cenie transakcyjnej to ok. <strong>660 000 zł</strong>. Przy wkładzie własnym 20% potrzebujesz więc ok. 132 000 zł, a przy minimalnych 10% — ok. 66 000 zł (plus dodatkowy koszt niskiego wkładu w banku). Różnica między ceną z ogłoszenia a ceną transakcyjną pokazuje też jedno: <strong>z deweloperem często da się negocjować</strong> — rabat, miejsce postojowe czy komórkę lokatorską w cenie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Krok 1: Zdolność kredytowa, zanim cokolwiek zarezerwujesz</h2>
            <p>
              Najczęstszy błąd, jaki widzę: najpierw piękne mieszkanie w biurze sprzedaży, potem nerwowe sprawdzanie, czy bank w ogóle da tyle pieniędzy. Kolejność powinna być odwrotna. Na wstępnej konsultacji liczymy Twoją zdolność kredytową w kilku bankach, ustalamy realny budżet i sprawdzamy, ile gotówki musisz mieć na wkład i koszty dodatkowe. Wtedy do dewelopera idziesz z konkretną kwotą — i mocniejszą pozycją w negocjacjach.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Krok 2: Umowa rezerwacyjna — co warto wiedzieć</h2>
            <p>
              Ustawa deweloperska reguluje umowę rezerwacyjną wprost. Najważniejsze zasady:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>opłata rezerwacyjna nie może przekroczyć 1% ceny</strong> mieszkania (i nie jest obowiązkowa),</li>
              <li>po podpisaniu umowy deweloperskiej <strong>opłata zalicza się na poczet ceny</strong>,</li>
              <li>jeśli <strong>nie dostaniesz pozytywnej decyzji kredytowej</strong>, opłata powinna zostać Ci zwrócona — dlatego warto mieć wniosek kredytowy przygotowany od razu po rezerwacji.</li>
            </ul>
            <p>
              Rezerwacja to dobry moment, żeby poprosić o <strong>prospekt informacyjny</strong> inwestycji i wzór umowy deweloperskiej. Te dokumenty będą potrzebne bankowi, a Tobie pozwolą sprawdzić harmonogram budowy, termin przeniesienia własności i zasady odbioru.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Krok 3: Wniosek kredytowy i decyzja banku</h2>
            <p>
              Przy rynku pierwotnym bank analizuje nie tylko Ciebie, ale też samą inwestycję. Oprócz dokumentów dochodowych zwykle potrzebne są: umowa rezerwacyjna lub projekt umowy deweloperskiej, prospekt informacyjny, harmonogram płatności i dane rachunku powierniczego. Część banków ma szczecińskie inwestycje już „zweryfikowane", co potrafi wyraźnie skrócić czas oczekiwania na decyzję.
            </p>
            <p>
              Tu porównanie ofert ma ogromne znaczenie. Banki różnią się marżą, prowizją, kosztem ubezpieczeń, ale też tym, jak długo naliczają <strong>podwyższoną marżę przed wpisem hipoteki</strong> — a przy mieszkaniu w budowie ten okres może trwać wiele miesięcy.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Krok 4: Umowa deweloperska u notariusza</h2>
            <p>
              Umowa deweloperska ma formę aktu notarialnego, a jej koszty notarialne dzielicie z deweloperem po połowie. Przy zakupie od dewelopera <strong>nie płacisz podatku PCC</strong> — w cenie jest już VAT. Wszystkie wpłaty trafiają na <strong>mieszkaniowy rachunek powierniczy</strong>, a dodatkową ochronę daje <strong>Deweloperski Fundusz Gwarancyjny</strong>, który zabezpiecza wpłaty nabywców m.in. na wypadek upadłości dewelopera lub banku prowadzącego rachunek.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Krok 5: Kredyt wypłacany w transzach</h2>
            <p>
              Bank nie przelewa całej kwoty od razu. Pieniądze trafiają na rachunek powierniczy <strong>w transzach</strong>, zgodnie z harmonogramem z umowy deweloperskiej — zwykle po zakończeniu kolejnych etapów budowy. Najpierw wpłacasz wkład własny, potem bank dopłaca resztę.
            </p>
            <p>
              Dobra wiadomość: odsetki płacisz tylko od wypłaconej części kredytu, więc na początku raty są niższe. Wiele banków pozwala też w okresie budowy spłacać same odsetki. Warto to zaplanować zwłaszcza wtedy, gdy jednocześnie płacisz jeszcze czynsz za wynajmowane mieszkanie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Krok 6: Odbiór mieszkania i przeniesienie własności</h2>
            <p>
              Na odbiór techniczny warto pójść z fachowcem albo przynajmniej z listą kontrolną: poziomy ścian i podłóg, okna, instalacje, metraż. Wszystkie usterki wpisz do protokołu — ustawa daje deweloperowi określony czas na odniesienie się do nich i ich usunięcie. Po odbiorze podpisujesz u notariusza umowę przeniesienia własności, zakładana jest księga wieczysta i wpisywana hipoteka banku. Wtedy zwykle kończy się okres podwyższonej marży — pamiętaj, żeby dostarczyć bankowi odpis z księgi wieczystej.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Stopy procentowe i rata — co się zmieniło w grudniu 2026</h2>
            <p>
              Na posiedzeniu 1–2 grudnia 2026 r. Rada Polityki Pieniężnej po raz kolejny pozostawiła stopy procentowe bez zmian — <strong>stopa referencyjna NBP wynosi 3,75%</strong> i obowiązuje od marca 2026 r. Według szybkiego szacunku GUS inflacja w listopadzie spadła do 3,1% r/r. Przy stabilnych stopach to marża, prowizja i dobrze dobrany bank w największym stopniu decydują o tym, ile zapłacisz za kredyt na mieszkanie od dewelopera.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Checklista: mieszkanie od dewelopera w Szczecinie</h2>
            <ol className="list-decimal pl-6 mb-6 space-y-2">
              <li><strong>Sprawdź zdolność kredytową</strong> w kilku bankach, zanim podpiszesz rezerwację.</li>
              <li><strong>Negocjuj cenę</strong> — ceny transakcyjne w Szczecinie są niższe od ofertowych.</li>
              <li><strong>Pobierz prospekt informacyjny</strong> i wzór umowy deweloperskiej.</li>
              <li><strong>Złóż wniosek kredytowy od razu po rezerwacji</strong>, żeby zmieścić się w jej terminie.</li>
              <li><strong>Zaplanuj budżet na okres budowy</strong>: transze, odsetki, ewentualny najem.</li>
              <li><strong>Odbierz mieszkanie z listą kontrolną</strong> i wpisz usterki do protokołu.</li>
              <li><strong>Dopilnuj wpisu hipoteki</strong>, żeby jak najszybciej zakończyć okres podwyższonej marży.</li>
            </ol>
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
                Upatrzyłeś mieszkanie od dewelopera w Szczecinie albo dopiero zaczynasz szukać? Jako ekspert kredytowy w Szczecinie sprawdzę Twoją zdolność, porównam oferty kilku banków (także koszt okresu przed wpisem hipoteki) i poprowadzę Cię od rezerwacji aż do odbioru kluczy — bez opłat z Twojej strony.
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
              Dane o cenach mieszkań pochodzą z kwartalnych statystyk NBP (III kw. 2026), dane o stopach procentowych — z komunikatu RPP z 2 grudnia 2026 r. Wyliczenia mają charakter poglądowy — ostateczne warunki zależą od banku i Twojej indywidualnej sytuacji.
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

export default BlogPostMieszkanieOdDewelopera;
