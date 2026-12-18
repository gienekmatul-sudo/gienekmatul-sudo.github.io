import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import ReviewCard from '@/components/ReviewCard';
import LazyImage from '@/components/LazyImage';
import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Anna Kaczmarczyk",
    date: "rok temu",
    rating: 5,
    text: "Współpraca z Panem Jakubem przebiegła pomyślnie, bardzo szybko organizował spotkania jak i całą dokumentację kredytową. Przeprowadził pomyślnie cały proces kredytowy od A do Z. Kontakt z Panem Jakubem był czystą przyjemnością, polecam każdemu.",
    isNew: false
  },
  {
    id: 2,
    name: "Tomasz Majewski",
    date: "tydzień temu",
    rating: 5,
    opinionsCount: "6",
    text: "Pan Jakub to chodzący profesjonalizm, wiedza i doświadczenie. Serdecznie polecam usługi Pana Jakuba każdemu zainteresowanemu kredytem!",
    isNew: true
  },
  {
    id: 3,
    name: "Dominik Domański",
    date: "rok temu",
    rating: 5,
    text: "Jakub Matul to doskonały ekspert kredytowy, któremu mogę śmiało zaufać. Jego profesjonalizm i wiedza sprawiły, że proces uzyskania kredytu przebiegł sprawnie i bezstresowo. Zawsze dostępny i gotowy odpowiedzieć na każde pytanie.",
    isNew: false
  },
  {
    id: 4,
    name: "Martyna",
    date: "miesiąc temu",
    rating: 5,
    text: "Pełen profesjonalizm, wszechstrona pomoc na każdym etapie oraz ogromna wiedza. Pan Jakub to odpowiednia osoba na odpowiednim stanowisku. Bardzo dziękuję za pomoc w uzyskaniu kredytu i szczerze polecam!",
    isNew: false
  },
  {
    id: 5,
    name: "Anna Orłowska",
    date: "5 miesięcy temu",
    rating: 5,
    text: "Polecam Jakuba Matula jako eksperta kredytowego! Dzięki jego pomocy proces uzyskania kredytu był szybki i bezstresowy. Jakub wykazał się ogromną wiedzą, cierpliwością i profesjonalizmem, tłumacząc wszystkie zawiłości.",
    isNew: false
  },
  {
    id: 6,
    name: "lucas",
    date: "6 miesięcy temu",
    rating: 5,
    text: "Serdecznie polecam współpracę z p. Jakubem Matul. Pan Jakub cechuje się profesjonalizmem, rzetelnością i terminowością. Bardzo miła i owocna współpraca.",
    isNew: false
  }
];

const TestimonialsSection = () => {
  const { ref, controls, variants } = useScrollAnimation(0.1);

  return (
    <section id="reviews" className="py-16 md:py-24 relative overflow-hidden bg-slate-50" ref={ref}>
      
      {/* Background with City Texture */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
         <LazyImage 
            src="/images/brama-portowa-szczecin.webp" 
            alt="Background pattern" 
            className="w-full h-full object-cover grayscale"
          />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.slideInLeft}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-4">
             <Star className="w-4 h-4 text-accent fill-accent" />
             <span className="text-xs font-semibold tracking-wider uppercase text-accent-dark">Zaufanie Klientów</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-graphite mb-6 font-serif">
            Opinie Klientów
          </h2>
          <p className="text-lg text-graphite/70 max-w-2xl mx-auto font-light">
            Zobacz, co mówią osoby, które już skorzystały z mojej pomocy i zrealizowały swoje marzenia o własnym "M".
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20"
        >
          {reviews.map((review) => (
            <motion.div key={review.id} variants={variants.visible} className="h-full">
              <ReviewCard {...review} />
            </motion.div>
          ))}
        </motion.div>

        {/* Social Proof - Google Screenshots */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-slate-100 max-w-5xl mx-auto"
        >
            <div className="text-center mb-10">
                <h3 className="text-2xl font-bold text-graphite mb-2 font-serif">Znajdź mnie w Google</h3>
                <p className="text-slate-500">Przejrzystość i autentyczność to podstawa mojej pracy.</p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
                <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="relative rounded-lg overflow-hidden shadow-md border border-slate-200 max-w-sm w-full"
                >
                    <LazyImage 
                        src="/images/opinia-google-anna-kaczmarczyk.webp" 
                        alt="Opinia Anna Kaczmarczyk Google" 
                        className="w-full h-auto"
                    />
                </motion.div>
                <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="relative rounded-lg overflow-hidden shadow-md border border-slate-200 max-w-sm w-full"
                >
                    <LazyImage 
                        src="/images/opinia-google-tomasz-majewski.webp" 
                        alt="Opinia Tomasz Majewski Google" 
                        className="w-full h-auto"
                    />
                </motion.div>
            </div>
            
            <div className="mt-8 text-center">
                 <a 
                    href="https://www.google.com/search?q=jakub+matul+ekspert+kredytowy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors underline decoration-2 underline-offset-4"
                 >
                    Zobacz wszystkie opinie w Google <Star className="w-4 h-4 fill-primary text-primary" />
                 </a>
            </div>
        </motion.div>

      </div>
    </section>
  );
};

export default TestimonialsSection;