import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BOOKING_OFFICE_URL, BOOKING_ONLINE_URL } from '@/lib/booking';

// Przyciski od razu otwieraja kalendarz rezerwacji w nowej karcie
// (wczesniej przewijaly do sekcji #meeting-options, gdzie trzeba bylo kliknac drugi raz).
const CTASection = () => {
  return (
    <section className="bg-primary/5 border-y border-primary/10 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <h3 className="text-xl md:text-2xl font-serif font-bold text-graphite text-center md:text-left flex-1">
            Przekonaj się bezpłatnie — wybierz termin, który Ci pasuje
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-serif font-semibold shadow-md"
            >
              <a href={BOOKING_OFFICE_URL} target="_blank" rel="noopener noreferrer">
                Spotkanie w biurze
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-serif font-semibold shadow-sm"
            >
              <a href={BOOKING_ONLINE_URL} target="_blank" rel="noopener noreferrer">
                Spotkanie online
              </a>
            </Button>
          </div>
        </div>
        <p className="mt-4 text-sm text-graphite/70 text-center md:text-left">
          Wolisz najpierw sam sprawdzić raty?{' '}
          <Link to="/porownywarka-kredytow-hipotecznych" className="font-semibold text-primary hover:underline">
            Porównaj oferty banków w porównywarce →
          </Link>
        </p>
      </div>
    </section>
  );
};

export default CTASection;
