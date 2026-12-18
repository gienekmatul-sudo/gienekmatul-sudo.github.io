import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Building, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BOOKING_OFFICE_URL, BOOKING_ONLINE_URL } from '@/lib/booking';

// Dolny pasek na telefonach: telefon + dwa przyciski rezerwacji, ktore od razu
// otwieraja kalendarz (biuro / online) w nowej karcie.
const MobileFooterBar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Show the bar after scrolling past the first viewport height
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!isMobile) return null; // Avoid rendering entirely if not on mobile

  const buttonBase = 'flex-1 min-w-0 flex items-center justify-center gap-1.5 h-11 px-2 text-sm font-medium whitespace-nowrap';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[100] md:hidden bg-white/95 backdrop-blur-md border-t border-primary/10 shadow-[0_-8px_30px_-15px_rgba(0,0,0,0.15)] px-3 py-3"
        >
          <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
            <Button
              asChild
              variant="outline"
              className={`${buttonBase} border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors`}
            >
              <a href="tel:573255069" aria-label="Zadzwoń: 573 255 069">
                <Phone className="w-4 h-4 shrink-0" />
                <span>Zadzwoń</span>
              </a>
            </Button>
            <Button
              asChild
              className={`${buttonBase} bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm`}
            >
              <a href={BOOKING_OFFICE_URL} target="_blank" rel="noopener noreferrer" aria-label="Umów spotkanie w biurze">
                <Building className="w-4 h-4 shrink-0" />
                <span>W biurze</span>
              </a>
            </Button>
            <Button
              asChild
              className={`${buttonBase} bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm`}
            >
              <a href={BOOKING_ONLINE_URL} target="_blank" rel="noopener noreferrer" aria-label="Umów spotkanie online">
                <Video className="w-4 h-4 shrink-0" />
                <span>Online</span>
              </a>
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileFooterBar;
