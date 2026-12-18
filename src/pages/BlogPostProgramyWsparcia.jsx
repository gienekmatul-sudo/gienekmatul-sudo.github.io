import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const BlogPostProgramyWsparcia = () => {
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === 'programy-wsparcia-mieszkaniowe-2026-szczecin');
  const relatedPosts = blogPosts.filter(p => p.id !== post?.id).slice(0, 2);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredImageSrc = post?.featuredImage || "/images/blog-programy-wsparcia-2026.webp";
  const contentHeroImageSrc = "/images/blog-programy-wsparcia-2026.webp";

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
        <title>Programy mieszkaniowe 2026 – co działa? Ekspert Szczecin</title>
        <meta 
          name="description" 
          content="Pierwsze klucze wycofane — co zamiast? Rodzinny Kredyt Mieszkaniowy, gwarancja BGK i realia Szczecina. Doradca kredytowy Jakub Matul, tel. 573 255 069." 
        />
        <meta property="og:title" content="Programy mieszkaniowe 2026 – co działa? Ekspert Szczecin" />
        <meta property="og:description" content="Pierwsze klucze wycofane — co zamiast? Rodzinny Kredyt Mieszkaniowy, gwarancja BGK i realia Szczecina. Doradca kredytowy Jakub Matul, tel. 573 255 069." />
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
              alt="Aerial panoramic view of Szczecin cityscape showing historic old town"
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
              Programy wsparcia dla kupujących mieszkanie w 2026 roku — na co możesz liczyć w Szczecinie?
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
            <span className="text-graphite font-medium truncate">Programy wsparcia 2026</span>
          </nav>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="prose prose-lg prose-headings:font-serif prose-headings:text-graphite prose-p:text-graphite/80 max-w-none text-graphite/80 leading-relaxed font-light"
          >
            <p className="text-xl font-medium text-graphite mb-10">
              Jeśli planujesz zakup pierwszego mieszkania w Szczecinie i czekałeś na zapowiadany rządowy program dopłat, mam dla Ciebie dwie wiadomości. Ta gorsza: program „Pierwsze klucze" nie wszedł w życie i nic nie wskazuje na to, by miał ruszyć. Ta lepsza: wsparcie dla kupujących wciąż istnieje — działa Rodzinny Kredyt Mieszkaniowy z gwarancją BGK, a stopy procentowe są dziś wyraźnie niższe niż dwa–trzy lata temu. Jako doradca kredytowy ze Szczecina codziennie pomagam klientom poukładać te elementy w konkretny plan. Poniżej wyjaśniam, co realnie działa w 2026 roku.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="my-8 md:my-12 overflow-hidden rounded-xl shadow-lg border border-slate-100"
          >
            <LazyImage
              src={contentHeroImageSrc}
              alt="Housing support programs in Szczecin 2026"
              className="w-full aspect-video md:aspect-[21/9] object-cover"
            />
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Co się stało z „Pierwszymi kluczami" i kredytem 0%?</h2>
            <p>
              Przez wiele miesięcy rynek nieruchomości żył zapowiedziami nowych, niezwykle korzystnych programów rządowych. Niestety, uwarunkowania budżetowe oraz obawy przed ponownym drastycznym wzrostem cen mieszkań doprowadziły do wstrzymania prac nad programem „Pierwsze klucze" oraz koncepcją „kredytu 0%”. Paradoksalnie, ta decyzja uspokoiła sytuację rynkową. Oznacza to, że kupujący mają teraz czas na przemyślane decyzje, bez presji szybko rosnących cen, jak miało to miejsce w latach poprzednich.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Rodzinny Kredyt Mieszkaniowy — jedyny działający program rządowy</h2>
            <p>
              W obliczu braku nowych inicjatyw, warto zwrócić uwagę na to, co działa od dłuższego czasu i wciąż jest dostępne. Rodzinny Kredyt Mieszkaniowy oferuje realną pomoc na dwóch płaszczyznach. <strong>Pierwszy to gwarancja wkładu własnego z Banku Gospodarstwa Krajowego</strong>. Daje ona możliwość sfinansowania nawet 100% wartości nieruchomości, jeśli nie dysponujesz wystarczającymi oszczędnościami na start.
            </p>
            <p>
              <strong>Drugi element to tzw. spłata rodzinna</strong>. Jeśli po zaciągnięciu kredytu z gwarancją powiększy się Twoja rodzina (urodzenie drugiego lub kolejnego dziecka), BGK jednorazowo nadpłaci część Twojego zadłużenia — to może być nawet 20 000 zł, a przy trzecim dziecku i kolejnych 60 000 zł. Co niezmiernie istotne, <strong>Z programu mogą skorzystać single, małżeństwa i pary z dziećmi</strong>, o ile spełniają ustawowe kryteria i limity.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Limity cen a szczecińskie realia</h2>
            <p>
              Programy rządowe z reguły mają narzucone odgórne limity maksymalnej ceny za metr kwadratowy nieruchomości. <strong>I tu dobra wiadomość dla Szczecina</strong>. Nasze miasto cechuje się bardzo rozsądnymi limitami w stosunku do realnych cen rynkowych. Dzięki temu kupujący bez większych problemów są w stanie znaleźć wymarzone "M" na rynku pierwotnym, chociażby na szybko rozwijającym się Warszewie czy Gumieńcach, jak również bardzo ciekawe oferty z rynku wtórnego, od Pogodna po Prawobrzeże.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Niższe stopy procentowe — cichy sojusznik kupujących</h2>
            <p>
              Nawet jeśli nie spełniasz kryteriów dla Rodzinnego Kredytu Mieszkaniowego, to obecna sytuacja gospodarcza mocno sprzyja kredytobiorcom. <strong>Drugim, często niedocenianym „programem wsparcia" jest po prostu tańszy kredyt</strong>. Spadek poziomu stóp procentowych oraz powiązanego z nimi WIBOR-u sprawił, że raty kredytów udzielanych in 2026 roku na warunkach komercyjnych są dużo łagodniejsze dla domowego budżetu niż jeszcze kilkadziesiąt miesięcy temu. Mamy znacznie lepszy punkt startu do budowania portfela mieszkaniowego.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Jak to wygląda w praktyce? Przykład ze Szczecina</h2>
            <p>
              Weźmy za przykład parę nabywającą swoje pierwsze dwupokojowe mieszkanie na Pomorzanach za 450 000 zł. Nie posiadają zgromadzonego wymaganego 20% wkładu własnego (czyli 90 000 zł). Dzięki skorzystaniu z gwarancji BGK w ramach Rodzinnego Kredytu Mieszkaniowego, mogą sfinansować całą sumę kredytem, a ich zgromadzone oszczędności rzędu 40 000 zł z powodzeniem przeznaczą na remont łazienki oraz urządzenie kuchni. Z kolei w przypadku standardowego finansowania, dzięki niższym obecnym marżom bankowym, po wniesieniu 20% wkładu ich comiesięczna rata pozwoli na bardzo stabilne i bezstresowe planowanie budżetu domowego.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant} className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-graphite text-graphite/80 font-light">
            <h2 className="text-2xl font-bold mt-12 mb-4 text-graphite">Umów bezpłatną konsultację</h2>
            <p>
              Zastanawiasz się, jakie rozwiązanie będzie najlepsze dla Twojej obecnej sytuacji? Nie jesteś pewien, czy zmieścisz się w szczecińskich limitach dopłat? Zapraszam na całkowicie bezpłatne i niezobowiązujące spotkanie. Zadzwoń pod numer <strong>573 255 069</strong>, napisz wiadomość lub skorzystaj z poniższego przycisku, abyśmy mogli dopasować idealną strategię sfinansowania Twojego wymarzonego mieszkania na rok 2026.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="mt-16 pt-8 border-t border-slate-200"
          >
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

export default BlogPostProgramyWsparcia;