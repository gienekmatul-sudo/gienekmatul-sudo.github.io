import React from 'react';
import { motion } from 'framer-motion';
import { User, ShieldCheck, Clock, Award, Music, Dumbbell } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const AboutMeSection = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);

  const benefits = [
    { icon: User, text: "Indywidualne podejście" },
    { icon: ShieldCheck, text: "Pełna transparentność" },
    { icon: Clock, text: "Oszczędność czasu" },
    { icon: Award, text: "Wsparcie na każdym etapie" }
  ];

  return (
    <section id="about-me-section" className="py-16 md:py-24 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden" ref={ref}>
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 skew-x-12 transform translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      {/* City Texture Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
          <div className="w-full h-full bg-[url('/images/brama-portowa-szczecin.webp')] bg-repeat opacity-20 grayscale" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Content */}
            <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
              <motion.div
                initial="hidden"
                animate={controls}
                variants={variants.slideInLeft}
              >
                <div className="mb-8">
                  <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-bold tracking-widest uppercase mb-4 border border-accent/20">
                    O mnie
                  </span>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-graphite mb-2">
                    Jakub Matul
                  </h2>
                  <p className="text-xl md:text-2xl text-primary font-medium mb-8">
                    Ekspert kredytowy · Lendi
                  </p>
                  
                  <div className="space-y-8 text-gray-600 leading-relaxed text-lg">
                    {/* Section 1 - Professional */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group hover:shadow-md transition-all duration-300">
                      <div className="absolute top-0 left-0 w-1 h-full bg-accent rounded-l-2xl group-hover:bg-primary transition-colors duration-300" />
                      <h3 className="text-xl font-bold text-graphite mb-3 flex items-center gap-2">
                        <Award className="w-5 h-5 text-accent" /> Konkretnie o finansach
                      </h3>
                      <p>
                        Zaczynałem w Banku Millennium, dziś jako ekspert kredytowy współpracujący z Lendi szukam najlepszych rozwiązań dla Ciebie. Przejmuję biurokrację, kompletuję dokumenty i pilnuję procesu w banku. Zyskujesz czas, pieniądze i święty spokój.
                      </p>
                      <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-base text-graphite">
                        <li><strong>Od 2021 r.</strong> w branży kredytowej</li>
                        <li><strong>Ponad 150 kredytów</strong> (ok. 30 rocznie)</li>
                        <li><strong>15 banków</strong> przy kredycie hipotecznym</li>
                        <li><strong>30+ banków</strong> przy kredytach gotówkowych i firmowych</li>
                        <li className="sm:col-span-2">Wpis do rejestru pośredników kredytu hipotecznego KNF: <a href="https://rejestry.knf.gov.pl/" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-2">RHA0021012</a></li>
                      </ul>
                    </div>

                    {/* Section 2 - Personal */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group hover:shadow-md transition-all duration-300">
                      <div className="absolute top-0 left-0 w-1 h-full bg-primary/60 rounded-l-2xl group-hover:bg-primary transition-colors duration-300" />
                      <h3 className="text-xl font-bold text-graphite mb-3 flex items-center gap-2">
                         <div className="flex gap-1">
                            <Dumbbell className="w-5 h-5 text-primary/80" />
                            <Music className="w-5 h-5 text-primary/80" />
                         </div>
                         Prywatnie: Dyscyplina i pasja
                      </h3>
                      <p>
                        Jestem wysokim koszykarzem i stałym bywalcem siłowni – sport nauczył mnie walki do celu. Poza boiskiem jestem gitarzystą-samoukiem. Wierzę, że upór i precyzja pozwalają opanować najtrudniejsze akordy i… najbardziej zawiłe procedury kredytowe.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {benefits.map((item, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ scale: 1.03, y: -2 }}
                      className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="min-w-[40px] h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                        <item.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors duration-300" />
                      </div>
                      <span className="font-medium text-gray-800 text-sm md:text-base">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Image */}
            <div className="lg:col-span-5 relative h-full min-h-[400px] lg:min-h-[600px] order-1 lg:order-2 flex items-center">
               <motion.div 
                 initial="hidden"
                 animate={controls}
                 variants={variants.slideInRight}
                 className="relative w-full h-full max-h-[700px] rounded-3xl overflow-hidden shadow-2xl border-[8px] border-white group"
               >
                 {/* Image */}
                 <img 
                   src="/images/jakub-matul-przy-biurku.webp" 
                   alt="Jakub Matul przy biurku" 
                   className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                 />
                 
                 {/* Gradient Overlay */}
                 <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>

                 {/* Floating Badge */}
                 <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border-l-4 border-accent max-w-[200px]">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Doświadczenie</p>
                    <p className="text-sm font-medium text-graphite">
                      Setki zrealizowanych marzeń o własnym domu.
                    </p>
                 </div>
               </motion.div>
               
               {/* Decorative background circle behind image */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/5 rounded-full -z-10 blur-3xl" />
            </div>

        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;