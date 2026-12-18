import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Home, Wallet, RefreshCw, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Services = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);
  const scrollContainerRef = useRef(null);

  const services = [
    {
      icon: Home,
      title: 'Kredyty Hipoteczne',
      description: 'Pomoc w uzyskaniu kredytu na zakup mieszkania, domu lub działki. Zapewniam indywidualne podejście i wybór najlepszej oferty.',
      features: ['Najniższe oprocentowanie', 'Szybka realizacja', 'Pomoc w dokumentacji', 'Wsparcie przy wyborze nieruchomości'],
      accentColor: 'bg-blue-500',
      href: '/uslugi/kredyt-hipoteczny.html'
    },
    {
      icon: Wallet,
      title: 'Kredyty Gotówkowe',
      description: 'Kredyty gotówkowe na dowolny cel - remont, wakacje, samochód czy inne potrzeby. Bezpłatna analiza ofert.',
      features: ['Elastyczne raty', 'Szybka decyzja', 'Minimum formalności', 'Konkurencyjne oprocentowanie'],
      accentColor: 'bg-green-500',
      href: '/uslugi/kredyt-gotowkowy.html'
    },
    {
      icon: RefreshCw,
      title: 'Kredyty Konsolidacyjne',
      description: 'Połączenie wielu zobowiązań w jedną ratę. Obniżenie miesięcznych kosztów i uproszczenie zarządzania finansami.',
      features: ['Niższa miesięczna rata', 'Jedna rata zamiast wielu', 'Poprawa płynności finansowej', 'Indywidualna analiza'],
      accentColor: 'bg-purple-500',
      href: '/uslugi/kredyt-konsolidacyjny.html'
    }
  ];

  return (
    <section id='services' className='py-12 md:py-24 bg-white overflow-hidden' ref={ref}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.slideInLeft}
          className='text-center mb-10 md:mb-20'
        >
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-graphite mb-4 md:mb-6 font-serif relative inline-block'>
            Usługi
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-accent rounded-full"></span>
          </h2>
          <p className='text-lg md:text-xl text-graphite/80 max-w-3xl mx-auto mt-4 md:mt-6 font-light px-2'>
            Kompleksowa obsługa w zakresie różnych rodzajów kredytów. 
            Zawsze bezpłatnie i profesjonalnie.
          </p>
        </motion.div>

        {/* Mobile: Carousel / Desktop: Grid */}
        <motion.div 
          initial="hidden"
          animate={controls}
          variants={variants.staggerContainer}
          className='flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 overflow-x-auto md:overflow-visible pb-8 md:pb-0 snap-x snap-mandatory px-4 md:px-0 -mx-4 md:mx-0 scrollbar-hide'
          ref={scrollContainerRef}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={variants.visible}
              className='min-w-[85vw] md:min-w-0 snap-center'
            >
              <motion.div
                whileHover={{ 
                  y: -15, 
                  rotate: 1, 
                  boxShadow: "0 20px 40px -5px rgba(0, 0, 0, 0.1), 0 10px 20px -5px rgba(0, 0, 0, 0.04)",
                  borderColor: "#B7E4C7"
                }}
                className='bg-white p-6 md:p-8 rounded-xl shadow-lg transition-all duration-300 border border-slate-100 group relative overflow-hidden h-full flex flex-col'
              >
                <div className='w-14 h-14 md:w-16 md:h-16 bg-accent/20 rounded-full flex items-center justify-center mb-5 md:mb-6 shadow-sm border border-accent/30 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300'>
                  <service.icon className='w-6 h-6 md:w-7 md:h-7 text-primary group-hover:text-white transition-colors' />
                </div>
                
                <div className='relative'>
                  <h3 className='text-xl md:text-2xl font-bold text-graphite mb-3 md:mb-4 font-serif pb-3 md:pb-4 inline-block relative'>
                    {service.title}
                    <motion.span 
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-accent/20"
                      whileHover={{ width: "100%", backgroundColor: "#2D6A4F" }}
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] bg-primary w-0 group-hover:w-full transition-all duration-500"></div>
                  </h3>
                </div>

                <p className='text-graphite/70 mb-6 md:mb-8 font-light leading-relaxed text-sm md:text-base'>{service.description}</p>
                
                <ul className='space-y-3 md:space-y-4 mb-4 md:mb-8 mt-auto'>
                  {service.features.map((feature, idx) => (
                    <li key={idx} className='flex items-start gap-3'>
                      <motion.div 
                        whileHover={{ scale: 1.5 }}
                        className='w-4 h-4 md:w-5 md:h-5 rounded-full bg-accent/30 flex items-center justify-center flex-shrink-0 mt-0.5'
                      >
                        <div className='w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-primary'></div>
                      </motion.div>
                      <span className='text-graphite/80 text-sm'>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Statyczna podstrona usługi (plik w public/uslugi/) - zwykły <a>, nie <Link> */}
                <a
                  href={service.href}
                  className='inline-flex items-center gap-2 self-start text-primary hover:text-primary-dark font-semibold text-sm md:text-base transition-colors group/link'
                >
                  <span>Dowiedz się więcej</span>
                  <ArrowRight className='w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1' />
                </a>

                <div className="md:hidden flex items-center justify-end text-primary text-sm font-semibold mt-4">
                  <span className="mr-2">Przesuń</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Mobile Scroll Indicator Dots */}
        <div className="flex justify-center md:hidden gap-2 mt-4">
           {services.map((_, i) => (
             <div key={i} className="w-2 h-2 rounded-full bg-gray-300 first:bg-primary"></div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Services;