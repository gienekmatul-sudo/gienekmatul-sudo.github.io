import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const BlogPostKredytHipoteczny = () => {
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === 'kredyt-hipoteczny-szczecin');
  const relatedPosts = blogPosts.filter(p => p.id !== post?.id).slice(0, 2);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredImageSrc = post?.featuredImage || "/images/blog-kredyt-hipoteczny-szczecin.webp";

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
        <title>Kredyt hipoteczny Szczecin 2026 – od czego zacząć? | Jakub Matul</title>
        <meta 
          name="description" 
          content="Planujesz kredyt hipoteczny w Szczecinie? Sprawdź, ile zdolności kredytowej potrzebujesz, jaki wkład własny przygotować i jak wygląda proces krok po kroku. Bezpłatna konsultacja." 
        />
        <meta property="og:title" content="Kredyt hipoteczny Szczecin 2026 – od czego zacząć? | Jakub Matul" />
        <meta property="og:description" content="Szczegółowy przewodnik po kredytach hipotecznych w Szczecinie. Dowiedz się, jak obliczyć zdolność kredytową, jakie dokumenty przygotować i ile realnie możesz pożyczyć w 2026 roku." />
        <meta property="og:image" content={featuredImageSrc} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="min-h-screen pt-24 pb-16 bg-white">
        {/* Article Header */}
        <div className="relative h-[400px] w-full mb-8 rounded-b-lg shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none"></div>
          <div className="absolute inset-0">
            <LazyImage
              src={featuredImageSrc}
              alt="Kredyt hipoteczny Szczecin - klucze do mieszkania"
              className="w-full h-full absolute inset-0 object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/40 to-transparent z-10 pointer-events-none" />
          
          <div className="relative z-20 max-w-4xl mx-auto px-4 h-full flex flex-col justify-end pb-12">
            <Link to="/">
              <Button
                variant="ghost"
                className="text-white hover:bg-white/20 mb-6 group pl-0"
              >
                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Powrót do strony głównej
              </Button>
            </Link>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight font-serif"
            >
              Kredyt hipoteczny w Szczecinie 2026 — od czego zacząć i ile zdolności potrzebujesz
            </motion.h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" />
                <span>{post ? new Date(post.date).toLocaleDateString('pl-PL', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Aktualizacja: 2026'}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent" />
                <span>{post?.author || 'Jakub Matul'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-2 text-sm text-graphite/60 mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link to="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <Link to="/#blog" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <span className="text-graphite font-medium truncate">Kredyt hipoteczny w Szczecinie</span>
          </nav>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="prose prose-lg prose-headings:font-serif prose-headings:text-graphite prose-p:text-graphite/80 max-w-none text-graphite/80 leading-relaxed font-light"
          >
            <p className="text-xl font-medium text-graphite mb-10">
              Zakup mieszkania to dla większości z nas największa decyzja finansowa w życiu — a kredyt hipoteczny bywa pierwszym tak poważnym zobowiązaniem. Jako ekspert kredytowy ze Szczecina codziennie rozmawiam z osobami, które zaczynają ten proces i zadają bardzo podobne pytania: ile muszę zarabiać, ile potrzebuję na wkład własny i od czego w ogóle zacząć. W tym artykule odpowiadam na wszystkie po kolei.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Czym jest kredyt hipoteczny?</h2>
            <p>
              Kredyt hipoteczny to długoterminowe zobowiązanie finansowe, którego zabezpieczeniem jest nieruchomość – najczęściej ta, którą właśnie kupujesz lub budujesz. Oznacza to, że do momentu całkowitej spłaty długu, bank wpisuje się do księgi wieczystej Twojej nieruchomości. Dzięki tak solidnemu zabezpieczeniu, kredyty hipoteczne są najtańszą formą pożyczania pieniędzy na rynku.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Od czego zacząć starania o kredyt hipoteczny?</h2>
            <p>
              Zanim pójdziesz do banku, przygotuj się. Sprawdź swoją zdolność kredytową — to kwota, którą bank jest gotów Ci pożyczyć. Zdolność zależy od Twoich dochodów, zobowiązań i wieku. Następnie zbierz dokumenty: ostatnie trzy paski, zaświadczenie o zarobkach, informację z ZUS (jeśli jesteś przedsiębiorcą), wyciągi z kont za ostatnie trzy miesiące. Jeśli masz już wybraną nieruchomość, przygotuj wycenę i umowę przedwstępną. Wszystko to przyspieszy proces.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Ile zdolności kredytowej potrzebujesz w Szczecinie?</h2>
            <p>
              Zdolność kredytowa to nie tylko liczba — to wynik skomplikowanego obliczenia, które bierze pod uwagę wiele czynników:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li><strong>Dochody i forma zatrudnienia.</strong> Jeśli jesteś pracownikiem, bank bierze pod uwagę umowę o pracę na czas nieokreślony. Jeśli jesteś przedsiębiorcą, przeanalizuje Twoje ostatnie trzy roczne zeznania podatkowe. Wyższa stabilność zatrudnienia = wyższa zdolność.</li>
              <li><strong>Zobowiązania.</strong> Bank odejmuje od Twoich dochodów wszystkie istniejące zobowiązania: kredyty, pożyczki, karty kredytowe. Im mniej masz długów, tym wyższa Twoja zdolność.</li>
              <li><strong>Liczba osób w gospodarstwie domowym.</strong> Jeśli utrzymujesz rodzinę, bank uwzględnia to w obliczeniach. Więcej osób na utrzymaniu = niższa zdolność.</li>
              <li><strong>Wiek i okres kredytowania.</strong> Im jesteś młodszy, tym dłuższy okres kredytowania możesz wybrać. Dłuższy okres = niższe raty = wyższa zdolność. Jednak bank nie udzieli kredytu, który miałbyś spłacać po 75. roku życia.</li>
            </ul>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jaki wkład własny musisz przygotować?</h2>
            <p>
              Wkład własny to pieniądze, które musisz mieć ze swojej kieszeni. Minimum to <strong>20% wartości nieruchomości</strong>. Jeśli kupujesz mieszkanie za 500 000 zł, musisz mieć co najmniej 100 000 zł. Niektóre banki akceptują <strong>10%</strong> wkładu, ale wtedy musisz ubezpieczyć kredyt (ubezpieczenie hipoteczne), co zwiększa koszty. Wkład własny to nie tylko pieniądze — to też dowód dla banku, że jesteś poważnym klientem i że masz zdyscyplinowanie finansowe.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jak wygląda proces krok po kroku?</h2>
            <ol className="list-decimal pl-6 mb-6 space-y-2">
              <li><strong>Wstępna ocena zdolności kredytowej</strong> — rozmowa z doradcą, który przeanalizuje Twoją sytuację finansową.</li>
              <li><strong>Zebranie dokumentów</strong> — paski, zaświadczenia, wyciągi z kont.</li>
              <li><strong>Złożenie wniosku</strong> — formalny wniosek o kredyt w wybranym banku.</li>
              <li><strong>Wycena nieruchomości</strong> — bank zleca niezależną wycenę.</li>
              <li><strong>Ostateczna decyzja</strong> — bank podejmuje ostateczną decyzję o udzieleniu kredytu.</li>
              <li><strong>Podpisanie umowy</strong> — jeśli wszystko się zgadza, podpisujesz umowę kredytową.</li>
              <li><strong>Przelew środków</strong> — bank przelewa pieniądze na konto sprzedającego.</li>
              <li><strong>Rejestracja hipoteki</strong> — hipoteka jest rejestrowana w księdze wieczystej.</li>
            </ol>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Podsumowanie - Dlaczego warto skorzystać z pomocy doradcy kredytowego w Szczecinie?</h2>
            <p>
              Proces kredytowania może być skomplikowany, a błędy mogą kosztować Cię tysiące złotych. Doradca kredytowy porówna oferty różnych banków, pomoże Ci przygotować dokumenty i będzie Cię wspierać na każdym etapie. Najlepsze? <strong>Pomoc eksperta kredytowego jest dla Ciebie bezpłatna</strong> — bank płaci prowizję doradcy, nie Ty. Masz pewność, że proces przebiegnie sprawnie, a Ty wybierzesz najkorzystniejszą dla siebie ofertę.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="mt-16 pt-8 border-t border-slate-200"
          >
            <h3 className="text-2xl font-serif font-bold text-graphite mb-6 text-center">Umów bezpłatną konsultację</h3>
            <p className="text-center text-graphite/80 mb-8">
              Jeśli masz pytania dotyczące kredytu hipotecznego w Szczecinie, chętnie Ci pomogę. Konsultacja jest całkowicie bezpłatna i bez zobowiązań. Porozmawiajmy o Twoich planach!
            </p>
            <div className="flex justify-center">
              <Button 
                onClick={handleConsultationClick}
                size="lg" 
                className="bg-primary hover:bg-primary-dark text-white font-serif tracking-wide px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
              >
                Umów bezpłatną konsultację
              </Button>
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

export default BlogPostKredytHipoteczny;