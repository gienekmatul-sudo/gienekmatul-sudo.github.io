import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight, MapPin, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const POST_ID = 'nadplata-kredytu-hipotecznego-szczecin';
const SITE = 'https://jakubmatul.pl';
const SCHEMA = 'https://schema.org';
const POST_URL = `${SITE}/blog/${POST_ID}`;
const META_TITLE = 'Nadpłata kredytu hipotecznego Szczecin – poradnik 2027';
const META_DESCRIPTION = 'Nadpłata kredytu hipotecznego: krótszy okres czy niższa rata? Opłaty, wyliczenia i pułapki dopłat. Radzi ekspert kredytowy ze Szczecina.';
const H1 = 'Nadpłata kredytu hipotecznego w Szczecinie — krótszy okres czy niższa rata? (2027)';

// Wpisy polecane pod artykułem (tematycznie powiązane)
const RELATED_IDS = [
  'refinansowanie-kredytu-hipotecznego-szczecin',
  'stale-vs-zmienne-oprocentowanie-kredytu-hipotecznego',
];

const BlogPostNadplataKredytu = () => {
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === POST_ID);
  const relatedPosts = RELATED_IDS.map(id => blogPosts.find(p => p.id === id)).filter(Boolean);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) return null;

  const imageUrl = `${SITE}${post.featuredImage}`;

  const articleSchema = {
    '@context': SCHEMA,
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
    '@context': SCHEMA,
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
        <title>Nadpłata kredytu hipotecznego Szczecin – poradnik 2027</title>
        <meta name="description" content="Nadpłata kredytu hipotecznego: krótszy okres czy niższa rata? Opłaty, wyliczenia i pułapki dopłat. Radzi ekspert kredytowy ze Szczecina." />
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
            <LazyImage src={post.featuredImage} alt="Brama Portowa w centrum Szczecina – nadpłata kredytu hipotecznego" className="w-full h-full absolute inset-0 object-cover" priority={true} />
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
              Premia roczna, zwrot podatku, oszczędności odłożone w ubiegłym roku — początek roku to dobry moment, żeby zastanowić się nad nadpłatą. Zanim jednak zlecisz przelew, odpowiedz sobie na trzy pytania: czy bank pobierze opłatę, co wybrać — krótszy okres czy niższą ratę — i czy nie stracisz dopłat z programu rządowego. Jako ekspert kredytowy w Szczecinie przeprowadzę Cię przez nie po kolei, z przepisami i liczbami.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Czy bank może odmówić nadpłaty kredytu hipotecznego?</h2>
            <p>
              Nie. Ustawa o kredycie hipotecznym mówi wprost, że konsument może spłacić całość lub część kredytu <strong>w każdym czasie</strong>, przed terminem z umowy. Możesz też poprosić bank o wyliczenie kosztów takiej spłaty. Na odpowiedź ma on <strong>7 dni roboczych</strong> i nie może uzależniać przyjęcia pieniędzy od tego, czy o tę informację wystąpiłeś.
            </p>
            <p>
              Jest jeszcze jeden ważny zapis: przy wcześniejszej spłacie całkowity koszt kredytu obniża się o odsetki i inne koszty przypadające na okres, o który skrócono umowę. Przy spłacie części kredytu zasadę tę stosuje się odpowiednio.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Ile kosztuje nadpłata? Zależy od oprocentowania</h2>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>Oprocentowanie zmienne:</strong> bank może pobrać rekompensatę tylko przez pierwsze <strong>36 miesięcy</strong> od zawarcia umowy. Nie może ona przekroczyć 3% spłacanej kwoty ani odsetek, które bank naliczyłby od niej przez rok. Po trzech latach nadpłacasz bez opłaty.</li>
              <li><strong>Oprocentowanie okresowo stałe:</strong> bank może pobierać rekompensatę przez cały okres obowiązywania stałej stopy.</li>
            </ul>
            <p>
              W obu przypadkach opłata nie może być wyższa niż koszty banku bezpośrednio związane z wcześniejszą spłatą. Przykład: nadpłacasz 20 000 zł w drugim roku kredytu ze zmienną stopą 6%. Limit 3% oznacza, że rekompensata wyniesie najwyżej 600 zł. To jednak górna granica, a nie stawka obowiązkowa — „mogą zastrzec" nie znaczy „muszą". Sprawdź swoją umowę oraz tabelę opłat.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Krótszy okres czy niższa rata? Policzmy</h2>
            <p>
              Załóżmy, że masz do spłaty 300 000 zł przez 25 lat, w ratach równych, a oprocentowanie przez cały czas wynosi 6% (to założenie dla przykładu). Rata to ok. 1 933 zł, a odsetki do końca umowy — ok. 280 000 zł. Wpłacasz jednorazowo <strong>20 000 zł</strong>:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>skracasz okres:</strong> rata zostaje bez zmian, kredyt kończy się o ok. 3 lata i 5 miesięcy wcześniej, a na odsetkach oszczędzasz ok. <strong>60 500 zł</strong>,</li>
              <li><strong>obniżasz ratę:</strong> płacisz ok. 129 zł miesięcznie mniej, okres się nie zmienia, a oszczędność na odsetkach to ok. <strong>18 700 zł</strong>.</li>
            </ul>
            <p>
              Skąd taka różnica? Im krócej korzystasz z pieniędzy banku, tym mniej odsetek płacisz. Nie oznacza to, że niższa rata jest złym wyborem. Ma sens, gdy domowy budżet jest napięty, spodziewasz się dziecka albo niższych dochodów, a także wtedy, gdy planujesz kolejny kredyt i chcesz zmniejszyć miesięczne obciążenia.
            </p>
            <p>
              Jest też rozwiązanie pośrednie: obniżasz ratę, ale dalej co miesiąc wpłacasz tyle, co wcześniej. Jeśli nadpłaty są bezpłatne, efekt będzie zbliżony do skrócenia okresu, a w gorszym miesiącu możesz zapłacić tylko niższą, obowiązkową ratę.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Nie masz 20 000 zł? Działa też 300 zł miesięcznie</h2>
            <p>
              Przy tym samym kredycie regularna nadpłata ze skróceniem okresu daje:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>200 zł miesięcznie:</strong> kredyt krótszy o ok. 4 lata i 8 miesięcy, ok. 60 000 zł mniej odsetek,</li>
              <li><strong>300 zł miesięcznie:</strong> krótszy o ok. 6 lat i 4 miesiące, ok. 81 000 zł mniej odsetek,</li>
              <li><strong>500 zł miesięcznie:</strong> krótszy o ok. 8 lat i 11 miesięcy, ok. 112 000 zł mniej odsetek.</li>
            </ul>
            <p>
              Wyliczenia nie uwzględniają ewentualnych opłat i zmian stóp. Dla porównania: według danych NBP za III kwartał 2026 roku metr mieszkania z rynku wtórnego kosztował w Szczecinie średnio ok. 9 546 zł. Oszczędność 81 000 zł to równowartość ponad 8 m² — czyli niewielkiego pokoju na Pogodnie czy Niebuszewie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Uwaga na Bezpieczny Kredyt 2% i Rodzinny Kredyt Mieszkaniowy</h2>
            <p>
              Tu pochopna nadpłata może kosztować najwięcej. W <strong>Bezpiecznym Kredycie 2%</strong> wcześniejsza spłata części kredytu przed upływem <strong>3 lat</strong> od jego udzielenia może zakończyć dopłaty do rat. Ustawa przewiduje wyjątki, m.in. gdy spłata dotyczy części objętej gwarancją BGK albo gdy razem z wkładem własnym nie przekracza ustawowego limitu. Kredyty udzielone w 2023 roku mają ten termin już za sobą, ale te z 2024 roku mogą go jeszcze nie osiągnąć, dlatego sprawdź dokładną datę udzielenia swojego.
            </p>
            <p>
              Podobnie działa <strong>Rodzinny Kredyt Mieszkaniowy</strong>. Zbyt wczesna nadpłata może odebrać prawo do spłaty rodzinnej, czyli 20 000 zł po narodzinach drugiego dziecka i 60 000 zł po narodzinach trzeciego lub kolejnego. I tutaj wyjątkiem jest m.in. spłata po 3 latach albo dotycząca części z gwarancją. Przed przelewem poproś bank o pisemne potwierdzenie, jak nadpłata wpłynie na Twoje wsparcie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Kiedy lepiej wstrzymać się z nadpłatą?</h2>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>Nie masz poduszki finansowej.</strong> Pieniędzy wpłaconych do banku nie odzyskasz, gdy zepsuje się samochód albo stracisz pracę. Najpierw odłóż zapas na kilka miesięcy życia.</li>
              <li><strong>Spłacasz droższe długi.</strong> Karta kredytowa czy kredyt gotówkowy są zwykle wyżej oprocentowane niż hipoteka, więc zacznij od nich.</li>
              <li><strong>Masz stary kredyt z wysoką marżą.</strong> Wtedy więcej może dać <Link to="/blog/refinansowanie-kredytu-hipotecznego-szczecin">refinansowanie kredytu hipotecznego</Link>, a nadpłatę można połączyć z przeniesieniem do innego banku.</li>
            </ul>
            <p>
              Warto też pamiętać o stopach. Na posiedzeniu 1–2 grudnia 2026 r. Rada Polityki Pieniężnej utrzymała <strong>stopę referencyjną NBP na poziomie 3,75%</strong>. Gdyby stopy wzrosły, przy zmiennym oprocentowaniu każda wcześniej nadpłacona złotówka oszczędzi Ci więcej odsetek.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jak nadpłacić kredyt krok po kroku</h2>
            <ol className="list-decimal pl-6 mb-6 space-y-2">
              <li>Sprawdź w umowie datę zawarcia, rodzaj oprocentowania i zapisy o wcześniejszej spłacie.</li>
              <li>Zapytaj bank o koszt nadpłaty i o to, jak złożyć dyspozycję — w aplikacji, na infolinii czy w oddziale.</li>
              <li><strong>Wyraźnie wskaż, czy skracasz okres, czy obniżasz ratę.</strong> Nie zakładaj, że bank wybierze korzystniejszy dla Ciebie wariant.</li>
              <li>Po zaksięgowaniu pobierz nowy harmonogram i porównaj liczbę rat oraz saldo z poprzednim.</li>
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
                Masz kredyt i zastanawiasz się, czy lepiej go nadpłacić, czy zrefinansować? Jako ekspert kredytowy w Szczecinie sprawdzę Twoją umowę, policzę oba warianty i powiem Ci wprost, co bardziej się opłaca — bez opłat z Twojej strony.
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
              Zasady wcześniejszej spłaty opisano na podstawie art. 38–40 ustawy z 23 marca 2017 r. o kredycie hipotecznym oraz ustawy o rodzinnym kredycie mieszkaniowym i bezpiecznym kredycie 2% (stan na 1 stycznia 2027 r.). Dane o cenach: NBP, III kw. 2026; o stopach: decyzja RPP z 2 grudnia 2026 r. Oprocentowanie 6% jest założeniem poglądowym, a nie ofertą banku. Ostateczne warunki zależą od Twojej umowy.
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

export default BlogPostNadplataKredytu;
