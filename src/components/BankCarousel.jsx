import React, { useState, useMemo, memo } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import LazyImage from '@/components/LazyImage';

// Memoized Bank Item component
const BankItem = memo(({ logo, name, isHovered }) => (
  <motion.div
    whileHover={{ scale: 1.2, filter: "grayscale(0%)", opacity: 1 }}
    className="flex-shrink-0 w-32 h-16 sm:w-40 sm:h-20 md:w-48 md:h-24 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 flex items-center justify-center will-change-transform bg-white rounded-lg p-2"
  >
    <LazyImage
      src={logo}
      alt={`${name} logo`}
      className="max-w-full max-h-full object-contain bg-transparent"
      width={192}
      height={96}
    />
  </motion.div>
));

BankItem.displayName = 'BankItem';

const BankCarousel = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);
  const [isHovered, setIsHovered] = useState(false);

  // Memoize banks array to prevent re-creation on render
  const duplicatedBanks = useMemo(() => {
    const banks = [
      { name: 'Nest Bank', logo: '/images/logo-nest-bank.webp' },
      { name: 'Santander', logo: '/images/logo-santander.webp' },
      { name: 'BOS Bank', logo: '/images/logo-bos-bank.webp' },
      { name: 'Velo Bank', logo: '/images/logo-velo-bank.webp' },
      { name: 'mBank', logo: '/images/logo-mbank.webp' },
      { name: 'ING', logo: '/images/logo-ing.webp' },
      { name: 'Millennium Bank', logo: '/images/logo-millennium-bank.webp' },
      { name: 'BNP Paribas', logo: '/images/logo-bnp-paribas.webp' },
      { name: 'Alior Bank', logo: '/images/logo-alior-bank.webp' },
      { name: 'Bank Polski', logo: '/images/logo-pko-bank-polski.webp' },
      { name: 'Bank Pekao', logo: '/images/logo-bank-pekao.webp' },
      { name: 'Bank Pocztowy', logo: '/images/logo-bank-pocztowy.webp' }
    ];
    return [...banks, ...banks, ...banks];
  }, []);

  return (
    <section ref={ref} className='py-12 md:py-16 bg-white overflow-hidden border-t border-slate-100 contain-content'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 md:mb-12'>
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.visible}
          className='text-center'
        >
          <h2 className='text-lg md:text-2xl lg:text-3xl font-bold text-primary leading-relaxed max-w-4xl mx-auto px-2'>
            Mam wieloletnie doświadczenie we współpracy ze wszystkimi liczącymi się bankami.
          </h2>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={controls}
        variants={{
          visible: { opacity: 1, scale: 1, transition: { duration: 1 } },
          hidden: { opacity: 0, scale: 0.95 }
        }}
        className='relative w-full border-y border-slate-100 bg-secondary/50 py-6 md:py-8 shadow-inner group'
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex overflow-hidden relative z-0">
          <motion.div
            className="flex gap-12 sm:gap-16 md:gap-24 items-center px-4 will-change-transform"
            animate={{ 
              x: ["0%", "-33.333333%"] 
            }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: isHovered ? 120 : 35, // Slow down dramatically on hover
            }}
            style={{ width: "fit-content" }}
          >
            {duplicatedBanks.map((bank, index) => (
              <BankItem key={`${bank.name}-${index}`} {...bank} isHovered={isHovered} />
            ))}
          </motion.div>
        </div>

        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-16 sm:w-24 md:w-40 h-full bg-gradient-to-r from-secondary/50 via-secondary/20 to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 right-0 w-16 sm:w-24 md:w-40 h-full bg-gradient-to-l from-secondary/50 via-secondary/20 to-transparent pointer-events-none z-10" />
      </motion.div>
    </section>
  );
};

export default BankCarousel;