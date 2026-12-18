import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { hasCookieConsent, setCookieConsent } from '@/lib/cookieConsent';
import CookieSettings from '@/components/CookieSettings';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    // Check local storage on mount to see if we should show the banner
    const consented = hasCookieConsent();
    if (!consented) {
      // Add a small delay for better UX on initial load
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    setCookieConsent({
      essential: true,
      analytics: true,
      marketing: true,
      status: 'accepted_all'
    });
    setIsVisible(false);
  };

  const handleSaveSettings = (preferences) => {
    setCookieConsent({
      ...preferences,
      status: 'custom'
    });
    setIsVisible(false);
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
          >
            <div className="max-w-7xl mx-auto">
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 relative overflow-hidden">
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left">
                    <div className="p-3 bg-blue-50 rounded-xl shrink-0 text-primary">
                      <Cookie className="w-8 h-8" />
                    </div>
                    <div className="space-y-2 max-w-2xl">
                      <h3 className="text-xl font-bold text-slate-800">Szanujemy Twoją prywatność</h3>
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        Używamy plików cookie, aby poprawić jakość przeglądania, wyświetlać spersonalizowane treści i reklamy oraz analizować nasz ruch. Klikając „Akceptuj wszystko”, wyrażasz zgodę na używanie przez nas plików cookie.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <Button
                      onClick={() => setShowSettings(true)}
                      variant="outline"
                      className="w-full sm:w-auto"
                    >
                      Ustawienia
                    </Button>
                    <Button
                      onClick={handleAcceptAll}
                      className="w-full sm:w-auto"
                    >
                      Akceptuj wszystko
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CookieSettings 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)}
        onSave={handleSaveSettings}
      />
    </>
  );
};

export default CookieConsent;