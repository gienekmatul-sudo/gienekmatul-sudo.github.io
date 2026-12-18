import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Award, ChevronDown, Sparkles } from 'lucide-react';
import SocialMediaLinks from '@/components/SocialMediaLinks';
import { BOOKING_OFFICE_URL, BOOKING_ONLINE_URL } from '@/lib/booking';
import TrustBadge from '@/components/TrustBadge';
import { logPerformanceMetrics } from '@/lib/performance';
import LazyImage from '@/components/LazyImage';

const Hero = () => {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    logPerformanceMetrics();
    const checkMobile = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.85, 0.4]);

  const containerVariants = {
    hidden: { opacity: isMobile ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: isMobile || shouldReduceMotion ? 0 : 0.15,
        delayChildren: isMobile || shouldReduceMotion ? 0 : 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: isMobile ? 1 : 0, 
      y: isMobile || shouldReduceMotion ? 0 : 20, 
      willChange: "opacity, transform" 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const imageVariants = {
    hidden: { 
      opacity: isMobile ? 1 : 0, 
      x: isMobile || shouldReduceMotion ? 0 : 30, 
      willChange: "opacity, transform" 
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.8, ease: "easeOut", delay: 0.3 } 
    }
  };

  return (
    <section ref={ref} id='home' className='relative min-h-[90vh] md:min-h-screen flex items-center pt-24 pb-12 md:pt-40 md:pb-32 overflow-hidden bg-primary contain-content'>
      
      {/* Background Image Layer - Eager Loaded LCP */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <LazyImage 
          src="/images/waly-chrobrego-szczecin.webp" 
          alt="Wały Chrobrego Szczecin" 
          className="w-full h-full object-cover object-center opacity-10"
          priority={true}
        />
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
      </div>

      {/* Background Gradient Overlay */}
      <motion.div 
        style={{ y: isMobile || shouldReduceMotion ? 0 : y, opacity: overlayOpacity }}
        className='absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary-dark z-1 will-change-transform'
      >
        {!isMobile && !shouldReduceMotion && (
          <div className='absolute inset-0 animate-gradient bg-[radial-gradient(circle_at_50%_50%,_rgba(183,228,199,0.15),_transparent_70%)] opacity-70'></div>
        )}
      </motion.div>
      
      {!isMobile && !shouldReduceMotion && (
        <>
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:block absolute top-1/4 right-[10%] w-48 h-48 md:w-64 md:h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none z-1 will-change-transform"
          />
          <motion.div 
            animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="hidden sm:block absolute bottom-1/4 left-[10%] w-64 h-64 md:w-96 md:h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none z-1 will-change-transform"
          />
        </>
      )}

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full'>
        <div className='flex flex-col lg:flex-row items-center gap-12 lg:gap-16'>
          
          <motion.div
            variants={containerVariants}
            initial={isMobile ? "visible" : "hidden"}
            animate="visible"
            className='flex-1 text-white flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-[60%]'
          >
            <motion.div
              variants={itemVariants}
              className='inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-6 md:mb-8 hover:bg-white/20 transition-colors cursor-default shadow-sm'
            >
              <Award className='w-4 h-4 md:w-5 md:h-5 text-accent animate-pulse-slow' />
              <span className='text-xs md:text-sm font-medium tracking-wide text-white'>Certyfikowany Ekspert Kredytowy</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className='text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 md:mb-8 leading-tight text-white'
            >
              Ekspert kredytowy Szczecin – Jakub Matul
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className='text-base sm:text-xl md:text-2xl mb-6 md:mb-8 text-accent-light/90 leading-relaxed max-w-2xl font-light'
            >
              Planujesz kupić mieszkanie, działkę bądź wybudować dom? A może potrzebujesz gotówki na rozwój firmy bądź potrzeby osobiste? <span className="font-bold text-accent text-lg sm:text-xl md:text-2xl block mt-2">Zarezerwuj spotkanie ze mną już dzisiaj!</span>
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-accent/15 to-transparent border-l-4 border-accent rounded-r-xl p-5 md:p-6 mb-10 md:mb-12 backdrop-blur-sm shadow-lg w-full max-w-2xl relative overflow-hidden group"
            >
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left relative z-10">
                    <div className="bg-accent/20 p-3 rounded-full shrink-0 animate-pulse-slow mt-1">
                        <Sparkles className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                        <p className="text-lg md:text-xl font-medium text-white/95 leading-snug">
                            Sprawdź zdolność bezpłatnie — w biurze w Szczecinie lub online!
                        </p>
                    </div>
                </div>
            </motion.div>

            <motion.div variants={itemVariants} className="w-full flex flex-col items-center lg:items-start mb-10 md:mb-16">
              <div className='flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0 mb-4 md:mb-6'>
                <motion.div
                  whileHover={isMobile || shouldReduceMotion ? {} : { scale: 1.05 }}
                  whileTap={isMobile || shouldReduceMotion ? {} : { scale: 0.95 }}
                  className="rounded-md w-full sm:w-auto will-change-transform"
                >
                  <Button
                    asChild
                    size='lg'
                    className='w-full sm:w-auto min-h-[52px] bg-white text-primary hover:bg-white/90 border-2 border-white text-base md:text-lg px-6 md:px-10 py-3 md:py-4 shadow-xl shadow-primary-dark/50 transition-all duration-300 font-serif font-semibold whitespace-normal h-auto'
                  >
                    <a href={BOOKING_OFFICE_URL} target="_blank" rel="noopener noreferrer">
                      Spotkanie w biurze
                    </a>
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={isMobile || shouldReduceMotion ? {} : { scale: 1.05 }}
                  whileTap={isMobile || shouldReduceMotion ? {} : { scale: 0.95 }}
                  className="rounded-md w-full sm:w-auto will-change-transform"
                >
                  <Button
                    asChild
                    variant="outline"
                    size='lg'
                    className='w-full sm:w-auto min-h-[52px] border-2 border-white text-white hover:bg-white hover:text-primary text-base md:text-lg px-6 md:px-10 py-3 md:py-4 shadow-lg transition-all duration-300 font-serif font-semibold whitespace-normal h-auto'
                  >
                    <a href={BOOKING_ONLINE_URL} target="_blank" rel="noopener noreferrer">
                      Spotkanie online
                    </a>
                  </Button>
                </motion.div>
              </div>
              <TrustBadge className="text-white/80 hover:text-white" />
              <p className="mt-2 text-xs md:text-sm text-white/60 font-medium">
                Bezpłatnie · ok. 45 minut · niczego nie musisz podpisywać
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className='mt-2 md:mt-4 flex flex-col items-center lg:items-start w-full border-t border-white/10 pt-6 md:pt-8'
            >
              <h3 className='text-lg font-semibold text-white mb-4'>Znajdź mnie w mediach społecznościowych:</h3>
              <SocialMediaLinks 
                iconColor="text-white" 
                hoverColor={true} 
                className="justify-center lg:justify-start"
                iconSize="w-7 h-7"
              />
            </motion.div>

          </motion.div>

          <motion.div
            variants={imageVariants}
            initial={isMobile ? "visible" : "hidden"}
            animate="visible"
            className='flex-1 w-full lg:w-[40%] mt-8 lg:mt-0 flex justify-center lg:justify-end'
          >
             <div className="relative group max-w-md lg:max-w-full">
                <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-accent/30 to-primary/30 blur-lg opacity-70 group-hover:opacity-100 transition duration-500"></div>
                
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-primary/20 aspect-[3/4] w-[300px] md:w-[400px]">
                  <LazyImage 
                    src="/images/jakub-matul-portret.webp" 
                    alt="Jakub Matul - Ekspert Kredytowy" 
                    className="w-full h-full object-cover object-top transform transition-transform duration-700 group-hover:scale-105 will-change-transform"
                    priority={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-60"></div>
                </div>
             </div>
          </motion.div>

        </div>
      </div>

      {!isMobile && !shouldReduceMotion && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/50 hidden md:flex flex-col items-center z-20 will-change-transform"
        >
          <span className="text-xs uppercase tracking-widest mb-1">Przewiń</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      )}
    </section>
  );
};

export default Hero;