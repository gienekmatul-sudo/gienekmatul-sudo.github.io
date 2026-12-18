import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, User, Award, Clock, ShieldCheck } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const AboutMe = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);

  const benefits = [
    { icon: User, text: "Indywidualne podejście" },
    { icon: ShieldCheck, text: "Pełna transparentność" },
    { icon: Clock, text: "Oszczędność czasu" },
    { icon: Award, text: "Wsparcie na każdym etapie" }
  ];

  return (
    <section id="about-me" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden" ref={ref}>
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100">
          <div className="grid lg:grid-cols-12 gap-0">
            
            {/* Left Column: Image/Visual */}
            <div className="lg:col-span-5 relative bg-primary h-[300px] lg:h-auto min-h-full">
               <div className="absolute inset-0 bg-[url('/images/jakub-matul-portret.webp')] bg-cover bg-center opacity-40 mix-blend-overlay grayscale hover:grayscale-0 transition-all duration-700"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent lg:bg-gradient-to-r"></div>
               
               <div className="absolute bottom-0 left-0 w-full p-8 lg:p-12 text-white">
                 <motion.div 
                   initial="hidden"
                   animate={controls}
                   variants={variants.slideInLeft}
                 >
                   <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/20 border border-accent/30 rounded-full mb-4 backdrop-blur-sm">
                     <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
                     <span className="text-xs font-semibold tracking-wider uppercase text-accent-light">Niezależny Ekspert</span>
                   </div>
                   <h3 className="text-3xl lg:text-4xl font-serif font-bold mb-2">Jakub Matul</h3>
                   <p className="text-accent-light text-lg font-light tracking-wide">Konkretnie o finansach</p>
                 </motion.div>
               </div>
            </div>

            {/* Right Column: Content */}
            <div className="lg:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <motion.div
                initial="hidden"
                animate={controls}
                variants={variants.slideInRight}
              >
                <div className="mb-8">
                  <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-2">O mnie</h2>
                  <h3 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
                    Twój partner w świecie finansów
                  </h3>
                  <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                    <p>
                      Jestem niezależnym ekspertem kredytowym z wieloletnim doświadczeniem w branży finansowej. Moim celem jest nie tylko pomoc w uzyskaniu finansowania, ale przede wszystkim edukacja i zapewnienie poczucia bezpieczeństwa moim Klientom w procesie podejmowania ważnych decyzji życiowych.
                    </p>
                    <p>
                      Wyróżnia mnie indywidualne podejście do każdej sprawy. Rozumiem, że każdy Klient ma inną historię i inne potrzeby, dlatego nigdy nie stosuję szablonowych rozwiązań. Analizuję Twoją sytuację kompleksowo, by zaproponować ofertę skrojoną idealnie pod Twoje możliwości i oczekiwania.
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mt-8">
                  {benefits.map((item, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ scale: 1.02, backgroundColor: 'rgba(249, 250, 251, 1)' }}
                      className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                        <item.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span className="font-medium text-gray-800">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;