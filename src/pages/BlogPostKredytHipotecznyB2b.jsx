import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight, MapPin, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const BlogPostKredytHipotecznyB2b = () => {
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === 'kredyt-hipoteczny-b2b-dzialalnosc-szczecin');

  const relatedPosts = blogPosts.filter(p => p.id !== post?.id).slice(0, 3);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) return null;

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
        <title>Kredyt hipoteczny przy B2B i firmie — Szczecin 2026</title>
        <meta name="description" content="Prowadzisz JDG lub pracujesz na B2B? Sprawdź, jak banki liczą Twój dochód w 2026 r. i jak dostać kredyt hipoteczny w Szczecinie. Bezpłatna konsultacja." />
        <meta property="og:title" content="Kredyt hipoteczny przy B2B i firmie — Szczecin 2026" />
        <meta property="og:description" content="Prowadzisz JDG lub pracujesz na B2B? Sprawdź, jak banki liczą Twój dochód w 2026 r. i jak dostać kredyt hipoteczny w Szczecinie. Bezpłatna konsultacja." />
        <meta property="og:image" content={post.featuredImage} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="min-h-screen pt-24 pb-16 bg-white">
        <div className="relative h-[400px] w-full mb-8 rounded-b-lg shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none"></div>
          <div className="absolute inset-0">
            <LazyImage src={post.featuredImage} alt={post.title} className="w-full h-full absolute inset-0 object-cover" priority={true} />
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
              Kredyt hipoteczny przy B2B i działalności gospodarczej w Szczecinie — jak banki liczą Twój dochód w 2026 roku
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
          <nav className="flex items-center space-x-2 text-sm text-graphite/60 mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link to="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <Link to="/#blog" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <span className="text-graphite font-medium truncate">{post.title}</span>
          </nav>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <p className="text-xl font-medium text-graphite mb-10">
              {post.excerpt}
            </p>

            <p>
              Coraz więcej osób w Szczecinie pracuje na własny rachunek — programiści na kontraktach B2B, specjaliści z branży morskiej i logistycznej, właściciele małych firm z Pogodna, Niebuszewa czy Prawobrzeża. I niemal każdy z nich słyszał kiedyś, że „na działalności trudniej o kredyt". Jest w tym ziarno prawdy: bank inaczej patrzy na przedsiębiorcę niż na etatowca. Ale trudniej nie znaczy niemożliwe — najczęściej wystarczy dobrze przygotować się do wniosku i wybrać bank, który najlepiej „rozumie" Twoją formę rozliczenia. W tym artykule wyjaśniam, jak to wygląda w praktyce w 2026 roku.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Dlaczego bank patrzy na przedsiębiorcę inaczej niż na etat</h2>
            <p>
              Przy umowie o pracę bank widzi stały, przewidywalny wpływ na konto. Przy działalności gospodarczej dochód potrafi falować z miesiąca na miesiąc, dlatego bank chce zobaczyć dłuższą historię i sam decyduje, ile z Twojego przychodu uzna za „prawdziwy" dochód. To nie jest złośliwość — to sposób zarządzania ryzykiem. Dobra wiadomość: dla banku liczy się przede wszystkim <strong>stabilność i dokumentacja</strong>, a na obie te rzeczy masz realny wpływ.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jak długo trzeba prowadzić działalność, żeby dostać kredyt</h2>
            <p>
              Podstawowa zasada w większości banków to <strong>minimum 12 miesięcy</strong> nieprzerwanego prowadzenia działalności. Po <strong>24 miesiącach</strong> (dwóch pełnych latach obrachunkowych) otwiera się praktycznie cała oferta rynkowa — bank może wtedy porównać dwa pełne okresy i lepiej ocenić stabilność firmy.
            </p>
            <p>
              Jest jednak ważny wyjątek, z którego często korzystają moi klienci ze Szczecina: <strong>przejście z etatu na kontrakt B2B u tego samego pracodawcy lub w tej samej branży</strong>. Część banków akceptuje wtedy działalność prowadzoną zaledwie od <strong>3–6 miesięcy</strong>, traktując ją jako kontynuację dotychczasowej pracy. To ogromna różnica dla np. programisty, który po latach etatu przeszedł na kontrakt — nie musi czekać roku, żeby myśleć o mieszkaniu. Kluczowe jest tylko trafienie do właściwego banku, bo polityka w tym zakresie mocno się różni.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">KPiR, podatek liniowy, ryczałt — jak banki liczą dochód</h2>
            <p>
              Forma opodatkowania ma bezpośredni wpływ na Twoją zdolność kredytową:
            </p>
            <p>
              <strong>Księga przychodów i rozchodów (skala lub podatek liniowy)</strong> — bank liczy dochód klasycznie: przychód minus koszty. Uwaga na pułapkę: agresywna optymalizacja podatkowa (wysokie koszty, niski dochód na papierze) obniża zdolność kredytową. Jeśli planujesz kredyt w ciągu roku–dwóch, warto z wyprzedzeniem „wygładzić" wynik firmy.
            </p>
            <p>
              <strong>Ryczałt od przychodów ewidencjonowanych</strong> — tu nie wykazujesz kosztów, więc banki stosują własne przeliczniki: przyjmują jako dochód określony procent Twojego przychodu, różny w zależności od banku i stawki ryczałtu. W praktyce oznacza to, że przy tym samym przychodzie dwa banki mogą wyliczyć zupełnie inną zdolność — a różnice bywają naprawdę duże. To właśnie przy ryczałcie porównanie ofert wielu banków daje najwięcej.
            </p>
            <p>
              Co ciekawe, przychody w walutach obcych (częste przy kontraktach B2B dla zagranicznych firm) większość banków akceptuje — kredyt jest wtedy udzielany w złotówkach.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jakie dokumenty przygotować</h2>
            <p>
              Standardowy zestaw przy KPiR to <strong>PIT-36 lub PIT-36L</strong> za ostatni rok, podsumowanie księgi przychodów i rozchodów za rok bieżący oraz zaświadczenia o niezaleganiu z ZUS i US (zwykle na etapie uruchomienia kredytu). Przy ryczałcie — <strong>PIT-28</strong> i ewidencja przychodów. Bank zweryfikuje też wpis w CEIDG i historię terminowości Twoich zobowiązań. Warto zadbać o porządek w tych dokumentach wcześniej — kompletny wniosek to szybsza decyzja.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Dobry moment na kredyt: stopy procentowe w 2026 roku</h2>
            <p>
              Otoczenie rynkowe sprzyja kredytobiorcom bardziej niż jeszcze dwa lata temu. Od maja 2025 roku Rada Polityki Pieniężnej obniżyła stopy łącznie o 2 punkty procentowe — <strong>stopa referencyjna NBP wynosi obecnie 3,75%</strong> (po obniżce z marca 2026 r.), a <strong>WIBOR 3M</strong>, na którym oparta jest większość hipotek, oscyluje w okolicach <strong>3,8%</strong>. Niższe stopy to niższa rata i wyższa zdolność kredytowa — również dla przedsiębiorców, których dochód bank liczy ostrożniej.
            </p>
            <p>
              Warto to zestawić z lokalnym rynkiem: średnie ceny mieszkań w Szczecinie wahają się — zależnie od dzielnicy i rynku — mniej więcej od <strong>11 tys. zł/m²</strong> na Północy do ponad <strong>14 tys. zł/m²</strong> w najdroższych lokalizacjach. Przy takich kwotach każda dziesiąta część procenta w marży i każdy dodatkowy tysiąc zdolności robią różnicę.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Najczęstsze błędy przedsiębiorców przy wnioskowaniu</h2>
            <p>
              Z mojej praktyki w Szczecinie powtarzają się cztery: <strong>składanie wniosku tuż po zmianie formy opodatkowania</strong> (bank traci ciągłość danych), <strong>zawieszanie działalności</strong> nawet na krótko przed wnioskiem (przerywa wymagany staż), <strong>maksymalne „kosztowanie" dochodu</strong> w roku poprzedzającym kredyt oraz <strong>wysyłanie wniosku tylko do jednego banku</strong> — czyli tego, w którym ma się konto, a niekoniecznie tego, który najlepiej policzy dochód z działalności. Każdy z tych błędów potrafi opóźnić zakup mieszkania o rok.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jak mogę Ci pomóc jako ekspert kredytowy w Szczecinie</h2>
            <p>
              Jako doradca kredytowy w Szczecinie na co dzień pracuję z przedsiębiorcami i kontraktorami B2B. Wiem, który bank zaakceptuje 6 miesięcy działalności po etacie, który najkorzystniej przeliczy ryczałt i jak przygotować dokumenty, żeby wniosek przeszedł sprawnie za pierwszym razem. Porównuję oferty wielu banków w jednym miejscu — a <strong>moja pomoc jest dla Ciebie bezpłatna</strong>.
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
                Prowadzisz działalność i myślisz o mieszkaniu w Szczecinie lub okolicach? Sprawdźmy Twoją zdolność kredytową, zanim zrobi to bank.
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
                  ul. Monte Cassino 6/12, Szczecin (centrum)
                </span>
                <a href="tel:573255069" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  tel. 573 255 069
                </a>
                <span className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary flex-shrink-0" />
                  jakubmatul.pl
                </span>
              </div>
              <p className="mt-6 text-sm text-graphite/60 font-light">
                Zadzwoń lub napisz — pierwsza rozmowa nic nie kosztuje, a może zaoszczędzić Ci wielu miesięcy czekania i dziesiątek tysięcy złotych na całym kredycie.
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

export default BlogPostKredytHipotecznyB2b;
