import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Clock, Wallet, Ban, FileCheck, Landmark } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const About = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);

  return (
    <section id="about" className="py-12 md:py-24 relative overflow-hidden bg-white" ref={ref}>
      {/* Abstract Background Elements */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#B7E4C7]/20 rounded-full blur-[80px] md:blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" 
      />
      <div className="absolute bottom-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#2D6A4F]/5 rounded-full blur-[80px] md:blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Value Proposition */}
          <motion.div 
            initial="hidden"
            animate={controls}
            variants={variants.slideInLeft}
          >
            <motion.div 
              variants={variants.slideInLeft}
              className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#B7E4C7]/30 text-[#2D6A4F] font-semibold text-xs md:text-sm mb-4 md:mb-6"
            >
              <span className="relative flex h-2 w-2 md:h-3 md:w-3">
                <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-[#2D6A4F] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 md:h-3 md:w-3 bg-[#2D6A4F]"></span>
              </span>
              100% Darmowe Wsparcie
            </motion.div>

            <motion.h2 variants={variants.slideInLeft} className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#333533] leading-[1.15] mb-4 md:mb-6 font-serif">
              Twoje finanse w rękach eksperta <br/>
              <span className="text-[#2D6A4F] relative inline-block">
                bez żadnych kosztów
                <svg className="absolute w-full h-2 md:h-3 -bottom-1 left-0 text-[#B7E4C7]" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" className="opacity-60" />
                </svg>
              </span>
            </motion.h2>
            
            <motion.p variants={variants.slideInLeft} className="text-base md:text-lg text-[#333533]/80 mb-6 md:mb-8 leading-relaxed">
              Profesjonalna pomoc nie musi być droga. W moim modelu współpracy 
              <strong className="text-[#2D6A4F]"> nie ponosisz żadnych opłat</strong>. 
              Moje wynagrodzenie pokrywają wyłącznie partnerzy bankowi, z którymi współpracuję. 
              Ty zyskujesz pełne wsparcie, czas i pewność najlepszej oferty, nie wydając ani złotówki.
            </motion.p>

            <div className="space-y-6 md:space-y-8">
              <motion.div 
                whileHover={{ x: 10 }}
                className="flex gap-4 md:gap-5 group cursor-default"
              >
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#2D6A4F] text-[#B7E4C7] flex items-center justify-center shadow-lg"
                >
                  <Ban className="w-5 h-5 md:w-6 md:h-6" />
                </motion.div>
                <div>
                  <h4 className="font-bold text-[#333533] text-lg md:text-xl mb-1 group-hover:text-[#2D6A4F] transition-colors">Zero ukrytych opłat</h4>
                  <p className="text-[#333533]/70 leading-relaxed text-sm md:text-base">Każda minuta mojej pracy dla Ciebie jest bezpłatna. Spotkania, telefony, analizy – to wszystko otrzymujesz w pakiecie.</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 10 }}
                className="flex gap-4 md:gap-5 group cursor-default"
              >
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border-2 border-[#B7E4C7] text-[#2D6A4F] flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300"
                >
                  <Landmark className="w-5 h-5 md:w-6 md:h-6" />
                </motion.div>
                <div>
                  <h4 className="font-bold text-[#333533] text-lg md:text-xl mb-1 group-hover:text-[#2D6A4F] transition-colors">Płacą banki, nie Ty</h4>
                  <p className="text-[#333533]/70 leading-relaxed text-sm md:text-base">Rozliczam się bezpośrednio z instytucjami finansowymi. Dzięki temu mam interes w tym, aby sfinalizować Twój kredyt skutecznie.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Visual "Zero Cost" Card */}
          <motion.div 
            initial="hidden"
            animate={controls}
            variants={variants.scaleUp}
            className="relative mt-8 lg:mt-0"
          >
            {/* Glassmorphism Card */}
            <motion.div 
              whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
              transition={{ duration: 0.3 }}
              className="relative z-10 bg-[#333533] rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-10 text-white shadow-2xl overflow-hidden border border-white/10"
            >
              {/* Card Background Gradient */}
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-b from-[#2D6A4F] to-transparent opacity-30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              
              <div className="relative z-20 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6 md:mb-10">
                  <div>
                    <p className="text-[#B7E4C7] text-xs md:text-sm font-bold tracking-widest uppercase mb-1">Model współpracy</p>
                    <h3 className="text-2xl md:text-3xl font-serif font-medium">Standard Ekspercki</h3>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#B7E4C7]/10 flex items-center justify-center border border-[#B7E4C7]/20">
                    <FileCheck className="w-5 h-5 md:w-6 md:h-6 text-[#B7E4C7]" />
                  </div>
                </div>

                <div className="text-center py-5 md:py-6 mb-6 md:mb-8 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm relative">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#B7E4C7] text-[#333533] text-[10px] md:text-xs font-bold px-3 py-1 rounded-full">DLA KLIENTA</span>
                  <div className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-1">0 zł</div>
                  <p className="text-gray-400 text-xs md:text-sm">Całkowity koszt usługi</p>
                </div>

                <div className="space-y-3 md:space-y-4">
                  {[
                    { icon: Clock, text: "Czas i konsultacje", value: "0 zł" },
                    { icon: Phone, text: "Rozmowy i wsparcie", value: "0 zł" },
                    { icon: FileCheck, text: "Analiza dokumentów", value: "0 zł" },
                    { icon: Wallet, text: "Procesowanie wniosku", value: "0 zł" },
                  ].map((item, idx) => (
                    <motion.div 
                      key={idx} 
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                      className="flex items-center justify-between p-2.5 md:p-3 border-b border-white/10 last:border-0 rounded-lg px-3 md:px-4 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4 md:w-5 md:h-5 text-[#B7E4C7]" />
                        <span className="text-gray-200 font-light text-sm md:text-base">{item.text}</span>
                      </div>
                      <span className="font-bold text-[#B7E4C7] text-sm md:text-base">{item.value}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 md:mt-8 pt-5 md:pt-6 border-t border-white/10 text-center">
                  <p className="text-[10px] md:text-xs text-gray-500 max-w-xs mx-auto">
                    *Jako niezależny ekspert gwarantuję, że brak opłat nie wpływa na jakość przedstawianych ofert.
                  </p>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative Offset Border */}
            <div className="absolute top-6 -right-6 w-full h-full rounded-[2rem] border-2 border-[#2D6A4F]/30 -z-10 hidden md:block" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;