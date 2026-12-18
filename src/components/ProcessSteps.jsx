import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const steps = [
  {
    id: 1,
    title: "Bezpłatna konsultacja",
    description: "Omówimy Twoje potrzeby i cele finansowe przez telefon, mail lub formularz."
  },
  {
    id: 2,
    title: "Analiza i dobór rozwiązania",
    description: "Przeanalizuję Twoją sytuację i dobiorę najlepsze oferty kredytowe z wielu instytucji."
  },
  {
    id: 3,
    title: "Przygotowanie dokumentacji",
    description: "Pomogę zebrać i przygotować wszystkie wymagane dokumenty do wniosku."
  },
  {
    id: 4,
    title: "Złożenie wniosku",
    description: "Przygotowuję i składam wnioski kredytowe do wielu instytucji jednocześnie."
  },
  {
    id: 5,
    title: "Finalizacja i wsparcie",
    description: "Towarzyszę Ci do końca i pomagam sfinalizować wszystkie formalności oraz uruchomić kredyt."
  },
  {
    id: 6,
    title: "Dalsze wsparcie",
    description: "Po wypłacie kredytu pozostaję dostępny - pomagam w pytaniach i refinansowaniu, jeśli pojawią się lepsze warunki."
  }
];

const ProcessSteps = () => {
  const { ref, controls, variants } = useScrollAnimation(0.1);

  return (
    <section id="process" className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden contain-paint" ref={ref}>
      
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
        <img 
          src="/images/brama-portowa-szczecin.webp" 
          alt="Brama Portowa Szczecin" 
          className="w-full h-full object-cover object-center opacity-20"
          loading="lazy"
          width="1920"
          height="1080"
        />
        {/* Subtle overlay to ensure text readability */}
        <div className="absolute inset-0 bg-white/80"></div>
      </div>

      {/* Decorative Background Element */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30 z-0">
        <div className="absolute top-[10%] left-[-5%] w-96 h-96 bg-accent/20 rounded-full blur-3xl will-change-transform"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-3xl will-change-transform"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.slideInLeft}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-graphite mb-6 font-serif relative inline-block">
            Jak przebiega współpraca?
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1.5 bg-accent rounded-full"></span>
          </h2>
          <p className="text-lg md:text-xl text-graphite/80 max-w-3xl mx-auto mt-6 font-light">
            Prosty, przejrzysty proces w 6 krokach – od pierwszego kontaktu do finalizacji transakcji i dalszego wsparcia
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={variants.visible}
              whileHover={{ 
                y: -5, 
                transition: { duration: 0.2 } 
              }}
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-slate-100 relative group transition-all duration-300 flex flex-col h-full will-change-transform"
            >
              {/* Step Number Badge */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-white rounded-xl shadow-lg flex items-center justify-center font-bold text-xl z-20 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                {step.id}
              </div>

              <div className="mt-4 flex-grow">
                <h3 className="text-xl font-bold text-graphite mb-3 group-hover:text-primary transition-colors duration-300 min-h-[56px] flex items-end">
                  {step.title}
                </h3>
                <p className="text-graphite/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Bottom Icon */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-primary/50 group-hover:text-accent transition-colors duration-300">
                <span className="text-xs font-semibold uppercase tracking-wider">Krok {step.id}</span>
                {index < steps.length - 1 ? (
                   <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300" />
                ) : (
                   <CheckCircle2 className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSteps;