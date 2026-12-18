import React from 'react';
import { Building2, Landmark, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

const ExpertHelp = () => {
  return (
    <section className="py-20 md:py-28 bg-white contain-content border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-6">
            Doradca kredytowy Szczecin – jak pomagam
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {/* Mortgage Loans - link do statycznej podstrony w public/uslugi/ (zwykły <a>) */}
          <motion.a
            href="/uslugi/kredyt-hipoteczny.html"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-secondary/20 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-secondary/30 flex flex-col items-center text-center md:items-start md:text-left"
          >
            <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Landmark className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-4">Kredyt hipoteczny Szczecin</h3>
            <p className="text-gray-600 leading-relaxed">
              Pomoc w kredycie na mieszkanie lub dom, porównanie ofert wielu banków, prowadzenie przez cały proces
            </p>
          </motion.a>

          {/* Cash Loans - link do statycznej podstrony w public/uslugi/ (zwykły <a>) */}
          <motion.a
            href="/uslugi/kredyt-gotowkowy.html"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-secondary/20 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-secondary/30 flex flex-col items-center text-center md:items-start md:text-left"
          >
            <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Wallet className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-4">Kredyt gotówkowy i konsolidacyjny</h3>
            <p className="text-gray-600 leading-relaxed">
              Szybka pomoc w wyborze najkorzystniejszej oferty
            </p>
          </motion.a>

          {/* Business Loans - link do statycznej podstrony w public/uslugi/ (zwykły <a>) */}
          <motion.a
            href="/uslugi/kredyt-firmowy.html"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-secondary/20 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-secondary/30 flex flex-col items-center text-center md:items-start md:text-left"
          >
            <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
              <Building2 className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-4">Finansowanie dla firm</h3>
            <p className="text-gray-600 leading-relaxed">
              Kredyty dla przedsiębiorców ze Szczecina i okolic
            </p>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default ExpertHelp;