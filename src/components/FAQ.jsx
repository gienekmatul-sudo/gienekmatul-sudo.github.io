import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const FAQ = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);

  const faqs = [
    {
      question: "Czy ekspert kredytowy jest darmowy i kto mu płaci?",
      answer: "Dla Ciebie moja pomoc jest bezpłatna przy każdym kredycie: hipotecznym, gotówkowym, konsolidacyjnym i firmowym. Nie płacisz za spotkanie, analizę zdolności, porównanie ofert ani za złożenie wniosków. Wynagrodzenie wypłaca bank, w którym podpiszesz umowę kredytu, a ja jako ekspert współpracujący z Lendi otrzymuję je z tego tytułu. Warunki kredytu ustala bank i są takie same jak przy wizycie w oddziale, a ja porównuję dla Ciebie oferty 15 banków przy kredycie hipotecznym."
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

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-white" ref={ref}>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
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
          {/* Natywne <details>: pytania i odpowiedzi są w HTML i działają bez JavaScriptu */}
          <div className="w-full">
            {faqs.map((faq, index) => (
              <details key={index} className="group border-b border-border/50 last:border-0">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-lg font-medium text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                  <h3 className="m-0 font-sans text-lg font-medium text-inherit">{faq.question}</h3>
                  <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="m-0 pb-5 text-base leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;