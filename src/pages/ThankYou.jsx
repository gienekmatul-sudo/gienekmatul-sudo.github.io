import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const ThankYou = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="pt-32 pb-16 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner"
        >
            <CheckCircle className="w-10 h-10 text-green-600" />
        </motion.div>
        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-4xl font-serif font-bold text-graphite mb-4 leading-tight"
        >
          Dzięki! Oddzwonię do Ciebie w ciągu 2h.
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto font-light"
        >
          A jeśli chcesz mieć pewność, że zdzwonimy się w konkretnym czasie – wybierz termin poniżej
        </motion.p>

        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden"
        >
            <iframe 
                src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0esJwndN3vDJGVvF7cp70Wcp1mQtIB52Zr9xTnA3DxzoWtuhDzbrNbWxBV6u7dJBEtHo5YUzp-?gv=true" 
                style={{ border: 0 }} 
                width="100%" 
                height="700" 
                frameBorder="0"
                title="Kalendarz spotkań - Jakub Matul"
                className="w-full h-[600px] md:h-[750px]"
            ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default ThankYou;