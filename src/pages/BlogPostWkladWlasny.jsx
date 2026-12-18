import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight, MapPin, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const POST_ID = 'wklad-wlasny-kredyt-hipoteczny-szczecin';
const SITE = 'https://jakubmatul.pl';
const POST_URL = `${SITE}/blog/${POST_ID}`;
const META_TITLE = 'Wkład własny na kredyt hipoteczny w Szczecinie – 2026';
const META_DESCRIPTION = 'Ile wkładu własnego potrzebujesz na mieszkanie w Szczecinie? 10% czy 20%, ukryte koszty i gwarancja BGK. Policzone na cenach z 2026 r.';
const H1 = 'Wkład własny na kredyt hipoteczny w Szczecinie — ile naprawdę potrzebujesz w 2026 roku?';

// Wpisy polecane pod artykułem (tematycznie powiązane)
const RELATED_IDS = [
  'programy-wsparcia-mieszkaniowe-2026-szczecin',
  'kredyt-hipoteczny-szczecin',
];

const BlogPostWkladWlasny = () => {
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
        <title>Wkład własny na kredyt hipoteczny w Szczecinie – 2026</title>
        <meta name="description" content="Ile wkładu własnego potrzebujesz na mieszkanie w Szczecinie? 10% czy 20%, ukryte koszty i gwarancja BGK. Policzone na cenach z 2026 r." />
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
            <LazyImage src={post.featuredImage} alt="Wały Chrobrego w Szczecinie — wkład własny na mieszkanie w Szczecinie" className="w-full h-full absolute inset-0 object-cover" priority={true} />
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
              „Ile muszę mieć odłożone, żeby w ogóle zacząć rozmawiać z bankiem?" — to pytanie słyszę na konsultacjach w Szczecinie częściej niż jakiekolwiek inne. I trudno się dziwić: wkład własny to dla większości osób największa bariera przy pierwszym mieszkaniu. W tym artykule pokażę Ci, ile wynosi on w praktyce przy szczecińskich cenach, o jakich kosztach łatwo zapomnieć i kiedy da się kupić mieszkanie z mniejszą kwotą na koncie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">10% czy 20%? Co mówią zasady banków</h2>
            <p>
              Polskie banki opierają się na Rekomendacji S Komisji Nadzoru Finansowego. W uproszczeniu:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>standardem jest 20% wkładu własnego</strong> — bank finansuje maksymalnie 80% wartości nieruchomości,</li>
              <li><strong>minimum to 10%</strong> — ale wtedy brakującą część bank zabezpiecza dodatkowo, najczęściej przez <strong>ubezpieczenie niskiego wkładu własnego</strong> albo podwyższoną marżę do czasu spłaty odpowiedniej części kredytu.</li>
            </ul>
            <p>
              Ważne: każdy bank liczy koszt niskiego wkładu inaczej. U jednego jest to jednorazowa opłata, u drugiego wyższa marża przez kilka lat. Na papierze różnica wygląda niewinnie, ale w skali całego kredytu potrafi zrobić tysiące złotych. Dlatego przy wkładzie 10–19% porównanie ofert ma szczególnie duże znaczenie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Ile to jest w złotówkach? Przykład na cenach ze Szczecina</h2>
            <p>
              Według danych NBP za II kwartał 2026 roku średnia <strong>transakcyjna</strong> cena metra kwadratowego w Szczecinie wynosiła:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>rynek wtórny: ok. 9 363 zł/m²</strong>,</li>
              <li><strong>rynek pierwotny (deweloperski): ok. 11 427 zł/m²</strong>.</li>
            </ul>
            <p>
              Przyjmijmy typowe mieszkanie 50 m²:
            </p>
            <div className="not-prose my-8 overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="w-full min-w-[480px] text-left text-sm md:text-base text-graphite/80">
                <caption className="sr-only">Wkład własny 10% i 20% dla mieszkania 50 m² w Szczecinie</caption>
                <thead className="bg-accent/20 text-graphite font-serif">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold"><span className="sr-only">Pozycja</span></th>
                    <th scope="col" className="px-4 py-3 font-bold">Mieszkanie z rynku wtórnego</th>
                    <th scope="col" className="px-4 py-3 font-bold">Mieszkanie od dewelopera</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="px-4 py-3 font-medium text-graphite">Cena (50 m²)</th>
                    <td className="px-4 py-3 whitespace-nowrap">ok. 468 150 zł</td>
                    <td className="px-4 py-3 whitespace-nowrap">ok. 571 350 zł</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <th scope="row" className="px-4 py-3 font-medium text-graphite">Wkład 10%</th>
                    <td className="px-4 py-3 whitespace-nowrap">ok. 46 815 zł</td>
                    <td className="px-4 py-3 whitespace-nowrap">ok. 57 135 zł</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 font-medium text-graphite">Wkład 20%</th>
                    <td className="px-4 py-3 whitespace-nowrap">ok. 93 630 zł</td>
                    <td className="px-4 py-3 whitespace-nowrap">ok. 114 270 zł</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              To oczywiście średnie dla całego miasta. Ceny ofertowe w Śródmieściu czy w nowych inwestycjach na Prawobrzeżu bywają wyraźnie wyższe niż w starszych blokach na Pomorzanach czy Niebuszewie, a nowe osiedla na Warszewie czy w Dąbiu mają swoje własne widełki. Dlatego zawsze liczymy wkład dla konkretnego mieszkania, a nie dla „średniej".
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Koszty, o których łatwo zapomnieć</h2>
            <p>
              Wkład własny to nie wszystko. Przy zakupie mieszkania w Szczecinie trzeba mieć też gotówkę na koszty transakcyjne, których bank zwykle nie kredytuje:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>taksa notarialna i opłaty sądowe</strong> (m.in. wpisy w księdze wieczystej),</li>
              <li><strong>podatek PCC 2% przy zakupie z rynku wtórnego</strong> — z ważnym wyjątkiem: przy zakupie <em>pierwszego</em> mieszkania wiele osób może skorzystać ze zwolnienia (warto sprawdzić, czy spełniasz warunki, zanim podpiszesz umowę),</li>
              <li><strong>prowizja biura nieruchomości</strong>, jeśli kupujesz przez pośrednika,</li>
              <li><strong>wycena nieruchomości (operat)</strong> i ewentualna prowizja banku,</li>
              <li><strong>wykończenie lub odświeżenie mieszkania</strong> — przy rynku pierwotnym to często największa pozycja po samym wkładzie.</li>
            </ul>
            <p>
              Moja rada z praktyki: do wyliczonego wkładu doliczaj bezpieczny bufor na te koszty i nie wydawaj „do zera" wszystkich oszczędności. Bank też patrzy na to, czy po zakupie zostaje Ci poduszka finansowa.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Czy można kupić mieszkanie z mniejszym wkładem?</h2>
            <p>
              Tak, w kilku sytuacjach:
            </p>
            <p>
              <strong>1. Rodzinny Kredyt Mieszkaniowy z gwarancją BGK.</strong> W ramach tego programu Bank Gospodarstwa Krajowego może zagwarantować brakującą część wkładu — do 100 000 zł. Program skierowany jest do osób, które nie mają własnego mieszkania (z wyjątkami dla rodzin z dziećmi), a przy narodzinach kolejnych dzieci przewiduje spłatę rodzinną części kredytu. Oferuje go tylko kilka banków, a limity cenowe są zmieniane co kwartał — dlatego dostępność i warunki zawsze sprawdzam na bieżąco dla konkretnego klienta.
            </p>
            <p>
              <strong>2. Wkład niepieniężny.</strong> Rolę wkładu może pełnić działka (przy budowie domu), wpłaty już dokonane na rzecz dewelopera albo dodatkowe zabezpieczenie na innej nieruchomości, np. mieszkaniu rodziców — oczywiście za ich zgodą.
            </p>
            <p>
              <strong>3. Darowizna od rodziny.</strong> Pieniądze od najbliższych to popularne źródło wkładu. Kluczowe jest, by darowizna była dobrze udokumentowana (przelew z opisem, umowa) i — jeśli trzeba — zgłoszona do urzędu skarbowego, żeby skorzystać ze zwolnienia od podatku.
            </p>
            <p>
              A co z programami rządowymi typu dopłaty do rat? Zapowiadany program „Pierwsze Klucze" nie wystartował — według stanu na jesień 2026 r. został wycofany. Nie warto więc odkładać decyzji w oczekiwaniu na nową dopłatę, która może się nie pojawić.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Wkład własny a rata — co się zmienia w 2026 roku</h2>
            <p>
              Wyższy wkład to nie tylko łatwiejsza decyzja kredytowa. To też niższa kwota kredytu, a często lepsza marża — banki nagradzają klientów z wkładem 20% i więcej. Obecnie stopa referencyjna NBP wynosi <strong>3,75%</strong> — Rada Polityki Pieniężnej utrzymuje ją bez zmian od marca 2026 r., co potwierdziła także na posiedzeniu 4 listopada 2026 r. W praktyce oznacza to, że przy stabilnych stopach to właśnie wkład własny, marża i dobór banku mają dziś największy wpływ na wysokość Twojej raty.
            </p>
            <p>
              Dlatego czasem bardziej opłaca się poczekać kilka miesięcy i dozbierać do 20%, a czasem — gdy ceny w wybranej dzielnicy rosną — lepiej kupić od razu z 10% wkładu i ubezpieczeniem. Nie ma jednej odpowiedzi dla wszystkich. Każdy przypadek liczę indywidualnie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jak przygotować wkład własny — krótka checklista</h2>
            <ol className="list-decimal pl-6 mb-6 space-y-2">
              <li><strong>Ustal realny budżet</strong> — cena mieszkania + wkład + koszty transakcyjne + wykończenie.</li>
              <li><strong>Trzymaj oszczędności na jednym, przejrzystym koncie</strong> — bank zapyta o źródło środków.</li>
              <li><strong>Udokumentuj darowizny</strong> jeszcze przed złożeniem wniosku.</li>
              <li><strong>Sprawdź zdolność kredytową</strong>, zanim podpiszesz umowę rezerwacyjną czy przedwstępną.</li>
              <li><strong>Porównaj koszt niskiego wkładu w kilku bankach</strong> — to tu najczęściej kryją się różnice.</li>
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
                Chcesz wiedzieć, ile wkładu własnego potrzebujesz na <em>Twoje</em> mieszkanie w Szczecinie i który bank potraktuje Cię najkorzystniej? Jako ekspert kredytowy w Szczecinie przeliczę Twoją sytuację, sprawdzę dostępność gwarancji BGK i porównam oferty kilku banków — bez opłat z Twojej strony.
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
              Dane o cenach mieszkań pochodzą z kwartalnych statystyk NBP (II kw. 2026). Wyliczenia mają charakter poglądowy — ostateczne warunki zależą od banku i Twojej indywidualnej sytuacji.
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

export default BlogPostWkladWlasny;
