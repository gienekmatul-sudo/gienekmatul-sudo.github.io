import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const BlogPostKredytHipotecznyDzialalnoscGospodarcza = () => {
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === 'kredyt-hipoteczny-dzialalnosc-gospodarcza-szczecin');
  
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
        <title>Kredyt hipoteczny przy B2B i JDG — Szczecin 2026</title>
        <meta name="description" content="Prowadzisz JDG lub kontrakt B2B i chcesz kredyt hipoteczny w Szczecinie? Sprawdź, jak banki liczą Twój dochód i jak zwiększyć zdolność kredytową." />
        <meta property="og:title" content="Kredyt hipoteczny przy B2B i JDG — Szczecin 2026" />
        <meta property="og:description" content="Prowadzisz JDG lub kontrakt B2B i chcesz kredyt hipoteczny w Szczecinie? Sprawdź, jak banki liczą Twój dochód i jak zwiększyć zdolność kredytową." />
        <meta property="og:image" content={post.featuredImage} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="min-h-screen pt-24 pb-16 bg-white">
        <div className="relative h-[400px] w-full mb-8 rounded-b-lg shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none"></div>
          <div className="absolute inset-0">
            <LazyImage src={post.featuredImage} alt={post.title} className="w-full h-full absolute inset-0 object-cover" />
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
              Kredyt hipoteczny przy działalności gospodarczej i B2B w Szczecinie — jak banki liczą Twój dochód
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

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">1. Jak długo trzeba prowadzić działalność, żeby dostać kredyt?</h2>
            <p>
              Banki zazwyczaj wymagają minimum 2-3 lat historii działalności. Dla osób prowadzących JDG (Jednoosobową Działalność Gospodarczą) lub pracujących na umowę B2B, to kluczowy warunek. Jeśli prowadzisz biznes krócej, możesz mieć problem z uzyskaniem kredytu hipotecznego. Niektóre banki mogą być bardziej elastyczne, ale zawsze będą chciały zobaczyć stabilność Twoich dochodów.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">2. Skala, liniowy czy ryczałt — forma opodatkowania ma znaczenie</h2>
            <p>
              Forma opodatkowania wpływa na to, jak bank liczy Twój dochód. Jeśli jesteś na <strong>skali podatkowej</strong>, bank będzie patrzył na Twój dochód netto (po podatku). Przy <strong>podatku liniowym (19%)</strong>, sytuacja jest bardziej przejrzysta dla banków. <strong>Ryczałt ewidencjonowany</strong> może być problematyczny — banki mogą nie do końca ufać tym dochodom. Warto skonsultować się z doradcą, jaka forma opodatkowania będzie najkorzystniejsza dla Twojej sytuacji kredytowej.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">3. Co jeszcze wpływa na zdolność kredytową przedsiębiorcy?</h2>
            <p>
              Poza dochodem, banki sprawdzają: <strong>historię spłat zobowiązań</strong>, <strong>wysokość zadłużenia</strong>, <strong>stabilność dochodów</strong> (czy zarabiasz regularnie?), <strong>stan konta bankowego</strong> (czy masz oszczędności?), <strong>wiek działalności</strong> i <strong>branżę</strong>, w której pracujesz. Niektóre branże są dla banków bardziej ryzykowne niż inne. Jeśli masz niskie przychody lub wysokie koszty, Twoja zdolność kredytowa będzie niższa.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">4. Ile kosztuje kredyt hipoteczny w 2026 roku?</h2>
            <p>
              Oprocentowanie kredytów hipotecznych w 2026 roku wynosi średnio <strong>4,5-5,5%</strong> w zależności od banku i warunków umowy. Marża banku to zazwyczaj <strong>1,5-2,5%</strong> ponad stawkę referencyjną. Warto porównać oferty kilku banków — różnice mogą wynieść nawet 0,5-1%, co na kredycie 500 tys. zł to kilkadziesiąt tysięcy złotych różnicy. Pamiętaj też o <strong>ubezpieczeniu kredytu</strong> i <strong>prowizji za udzielenie kredytu</strong> (zazwyczaj 1-3% kwoty kredytu).
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">5. Kredyt na mieszkanie w Szczecinie — perspektywa lokalna</h2>
            <p>
              Szczecin to dynamicznie rozwijające się miasto z rosnącymi cenami nieruchomości. Średnia cena mieszkania wynosi około <strong>12-15 tys. zł za m²</strong>, w zależności od dzielnicy. Dla przedsiębiorcy chcącego kupić mieszkanie w Szczecinie, ważne jest znalezienie banku, który dobrze rozumie specyfikę dochodów z działalności gospodarczej. Niektóre banki mają specjalne programy dla przedsiębiorców. Warto sprawdzić, jakie są aktualne programy wsparcia dla kupujących mieszkania w Szczecinie.
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">6. Jak przygotować się do wniosku — krótka checklista</h2>
            <ul className="list-none pl-0 space-y-3">
              <li className="flex gap-2">
                <span className="text-accent font-bold">✓</span>
                <span><strong>Zebranie dokumentów</strong>: ostatnie 2-3 lata zeznań PIT, sprawozdania finansowe, zaświadczenie z ZUS, wyciągi z konta bankowego</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-bold">✓</span>
                <span><strong>Sprawdzenie zdolności kredytowej</strong>: skontaktuj się z bankami, aby dowiedzieć się, ile możesz pożyczyć</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-bold">✓</span>
                <span><strong>Redukcja zadłużenia</strong>: jeśli masz inne kredyty, spróbuj je spłacić przed wnioskiem</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-bold">✓</span>
                <span><strong>Zwiększenie oszczędności</strong>: wykaż wkład własny (minimum 10-20% wartości nieruchomości)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent font-bold">✓</span>
                <span><strong>Konsultacja z doradcą</strong>: specjalista pomoże Ci wybrać najlepszą formę opodatkowania i przygotować się do rozmowy z bankiem</span>
              </li>
            </ul>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">7. Umów bezpłatną konsultację</h2>
            <p>
              Jeśli prowadzisz działalność gospodarczą i chcesz wiedzieć, ile możesz pożyczyć na kredyt hipoteczny, umów się na bezpłatną konsultację. Pomogę Ci przygotować się do rozmowy z bankiem i znaleźć najlepszą ofertę. Kliknij poniżej, aby umówić się na spotkanie.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="mt-12 pt-8 border-t border-slate-200"
          >
            <div className="flex justify-center">
              <Button 
                onClick={handleConsultationClick}
                size="lg" 
                className="bg-primary hover:bg-primary-dark text-white font-serif tracking-wide px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
              >
                Umów konsultację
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

export default BlogPostKredytHipotecznyDzialalnoscGospodarcza;