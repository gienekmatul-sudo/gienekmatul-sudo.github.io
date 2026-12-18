import { useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export const useScrollAnimation = (threshold = 0.1) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    amount: threshold, 
    once: true,
    margin: "0px 0px -50px 0px"
  });
  const controls = useAnimation();
  
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    checkMobile(); // Check immediately
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // If mobile, instantly snap to visible. Else respect intersection observer.
    if (isMobile) {
      controls.set('visible');
    } else if (isInView) {
      requestAnimationFrame(() => {
        controls.start('visible');
      });
    }
  }, [isInView, controls, isMobile]);

  // Reduced motion variants on mobile (no-op animations)
  const variants = isMobile ? {
    hidden: { opacity: 1, y: 0, x: 0, scale: 1 },
    visible: { opacity: 1, y: 0, x: 0, scale: 1 },
    slideInLeft: { hidden: { opacity: 1, x: 0 }, visible: { opacity: 1, x: 0 } },
    slideInRight: { hidden: { opacity: 1, x: 0 }, visible: { opacity: 1, x: 0 } },
    scaleUp: { hidden: { opacity: 1, scale: 1 }, visible: { opacity: 1, scale: 1 } },
    staggerContainer: { hidden: { opacity: 1 }, visible: { opacity: 1 } }
  } : {
    hidden: { 
      opacity: 0, 
      y: 20, 
      willChange: "opacity, transform"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    slideInLeft: {
      hidden: { opacity: 0, x: -30, willChange: "opacity, transform" },
      visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
    },
    slideInRight: {
      hidden: { opacity: 0, x: 30, willChange: "opacity, transform" },
      visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
    },
    scaleUp: {
      hidden: { opacity: 0, scale: 0.9, willChange: "opacity, transform" },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "backOut" } }
    },
    staggerContainer: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.1
        }
      }
    }
  };

  return { ref, controls, variants, isInView };
};