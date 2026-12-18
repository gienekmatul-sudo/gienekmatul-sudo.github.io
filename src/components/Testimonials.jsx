import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const testimonials = [
  {
    id: 1,
    name: "Anna Nowak",
    role: "Właścicielka Firmy",
    content: "Dzięki Panu Jakubowi proces uzyskania kredytu hipotecznego przeszedł błyskawicznie. Profesjonalne podejście i pełne zaangażowanie na każdym etapie. Zaoszczędziłam mnóstwo czasu i stresu.",
    rating: 5
  },
  {
    id: 2,
    name: "Piotr Kowalski",
    role: "Programista",
    content: "Jestem pod wrażeniem wiedzy i skuteczności. Pan Jakub znalazł ofertę, której sam bym nie wyszukał. Zero ukrytych kosztów, wszystko jasne i przejrzyste od samego początku.",
    rating: 5
  },
  {
    id: 3,
    name: "Marta i Tomasz Wiśniewscy",
    role: "Małżeństwo",
    content: "Szukaliśmy kredytu na nasz pierwszy dom. Pan Jakub wytłumaczył nam wszystko krok po kroku. Czuliśmy się zaopiekowani. Serdecznie polecamy każdemu, kto boi się bankowych formalności.",
    rating: 5
  }
];

const Testimonials = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        handleNext();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-12 md:py-24 bg-gradient-to-br from-primary/5 to-accent/10 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.slideInLeft}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-graphite mb-4 md:mb-6 font-serif relative inline-block">
            Opinie Klientów
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-accent rounded-full"></span>
          </h2>
          <p className="text-lg md:text-xl text-graphite/80 max-w-2xl mx-auto mt-4 font-light px-2">
            Zaufanie buduje się latami. Zobacz, co mówią osoby, którym pomogłem spełnić marzenia.
          </p>
        </motion.div>

        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-slate-100 relative"
            >
              <Quote className="absolute top-6 left-6 w-10 h-10 md:w-16 md:h-16 text-accent/30" />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} fill="currentColor" className="w-5 h-5 md:w-6 md:h-6" />
                  ))}
                </div>

                <p className="text-lg md:text-2xl text-graphite/80 italic mb-8 font-serif leading-relaxed">
                  "{testimonials[currentIndex].content}"
                </p>

                <div>
                  <h4 className="font-bold text-primary text-xl">{testimonials[currentIndex].name}</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white shadow-md hover:bg-primary hover:text-white transition-all duration-300 text-primary border border-slate-100"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'bg-primary w-8' : 'bg-accent/50 hover:bg-accent'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white shadow-md hover:bg-primary hover:text-white transition-all duration-300 text-primary border border-slate-100"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;