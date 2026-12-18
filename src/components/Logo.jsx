import React, { memo } from 'react';
import { motion } from 'framer-motion';

const Logo = memo(({ className = '', light = false }) => {
  return (
    <div className={`flex flex-col leading-none select-none ${className}`}>
      <motion.span 
        className={`text-xl md:text-2xl font-bold tracking-tight font-serif ${light ? 'text-white' : 'text-primary'}`}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        Jakub Matul
      </motion.span>
      <motion.span 
        className={`text-xs md:text-sm font-bold tracking-[0.15em] uppercase mt-1 ${light ? 'text-accent-light drop-shadow-[0_0_10px_rgba(30,136,229,0.3)]' : 'text-accent-dark'}`}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Ekspert Kredytowy
      </motion.span>
    </div>
  );
});

Logo.displayName = 'Logo';

export default Logo;