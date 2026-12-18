import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const FAQ = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);

  const faqs = [
    {
      question: "Ile to kosztuje?",
      answer: "Nic. Moje wynagrodzenie pokrywają banki, dla Ciebie usługa jest w 100% bezpłatna — bez gwiazdek i ukrytych opłat."
    },
    {
      question: "Czy spotkanie do czegoś zobowiązuje?",
      answer: "Nie. Sprawdzimy Twoją zdolność i możliwości. Decyzję podejmujesz Ty, w swoim tempie."
    },
    {
      question: "Co mam przygotować na pierwsze spotkanie?",
      answer: "Wystarczy wiedza o Twoich dochodach i zobowiązaniach. Dokumenty zbierzemy razem później."
    },
    {
      question: "Nie mam jeszcze wybranej nieruchomości — czy to za wcześnie?",
      answer: "To najlepszy moment. Poznasz swój budżet, zanim zaczniesz szukać."
    },
    {
      question: "Czym różni się spotkanie u Ciebie od wizyty w banku?",
      answer: "Bank pokaże Ci tylko swoją ofertę. Ja porównuję oferty kilkunastu banków i wybieram najkorzystniejszą dla Ciebie."
    }
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.slideInUp}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif relative inline-block">
            Często zadawane pytania
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-accent rounded-full"></span>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.slideInUp}
          className="bg-secondary/30 p-6 md:p-8 rounded-2xl border border-secondary"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-border/50 last:border-0">
                <AccordionTrigger className="text-left text-lg font-medium text-foreground hover:text-primary transition-colors py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;