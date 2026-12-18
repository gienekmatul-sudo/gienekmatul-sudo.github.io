import React from 'react';
import { motion } from 'framer-motion';
import { Star, User, Quote } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const reviewsData = [
  {
    id: 1,
    name: "Marek Sokołowski",
    date: "12 stycznia 2024",
    rating: 5,
    text: "Pełen profesjonalizm i świetne podejście do klienta. Pan Jakub przeprowadził mnie przez cały proces kredytowy bez zbędnego stresu. Polecam każdemu!",
  },
  {
    id: 2,
    name: "Karolina Wójcik",
    date: "5 grudnia 2023",
    rating: 5,
    text: "Jestem bardzo zadowolona ze współpracy. Kredyt załatwiony ekspresowo, a do tego na lepszych warunkach niż się spodziewałam. Dziękuję za pomoc!",
  },
  {
    id: 3,
    name: "Paweł i Anna",
    date: "20 listopada 2023",
    rating: 5,
    text: "Szukaliśmy kredytu na pierwsze mieszkanie. Pan Jakub wyjaśnił nam wszystko krok po kroku i czuliśmy się zaopiekowani na każdym etapie. Super kontakt.",
  },
  {
    id: 4,
    name: "Michał Kowalczyk",
    date: "28 października 2023",
    rating: 5,
    text: "Konkretnie, rzeczowo i na temat. Pan Jakub to ekspert w swoim fachu. Znalazł rozwiązanie nawet w mojej skomplikowanej sytuacji zawodowej.",
  },
  {
    id: 5,
    name: "Ewa Dąbrowska",
    date: "15 września 2023",
    rating: 5,
    text: "Najlepszy doradca, z jakim miałam do czynienia. Cierpliwość i ogromna wiedza. Wszystkie formalności zostały załatwione za mnie.",
  },
  {
    id: 6,
    name: "Robert Jankowski",
    date: "2 sierpnia 2023",
    rating: 5,
    text: "Współpraca na najwyższym poziomie. Pełna transparentność i jasne zasady. Cenię sobie uczciwość i tutaj ją znalazłem. Polecam!",
  }
];

const Reviews = () => {
  const { ref, controls, variants } = useScrollAnimation(0.1);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          animate={controls}
          variants={variants.slideInLeft}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full mb-4">
            <Star className="w-4 h-4 text-accent fill-accent" />
            <span className="text-xs font-semibold tracking-wider uppercase text-accent">Zaufanie Klientów</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Opinie Klientów
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed">
            Satysfakcja moich Klientów jest dla mnie najważniejsza. Sprawdź, jak inni oceniają współpracę przy uzyskiwaniu finansowania.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          animate={controls}
          variants={variants.staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reviewsData.map((review) => (
            <motion.div
              key={review.id}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 relative group"
            >
              <div className="absolute top-6 right-8 text-gray-100 group-hover:text-accent/10 transition-colors duration-300">
                <Quote size={48} />
              </div>
              
              <div className="flex gap-1 mb-4 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < review.rating ? "fill-accent" : "text-gray-300"} 
                  />
                ))}
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed relative z-10 min-h-[80px]">
                "{review.text}"
              </p>

              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{review.name}</h4>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;