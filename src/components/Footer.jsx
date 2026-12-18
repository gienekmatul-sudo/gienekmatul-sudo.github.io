import React, { memo } from 'react';
import { Phone, Mail, MapPin, Clock, ExternalLink, Star, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '@/components/Logo';
import SocialMediaLinks from '@/components/SocialMediaLinks'; 

// Statyczne podstrony serwowane bezpośrednio z public/ (poza React Routerem)
const serviceLinks = [
  { href: '/uslugi/kredyt-hipoteczny.html', label: 'Kredyt hipoteczny' },
  { href: '/uslugi/kredyt-gotowkowy.html', label: 'Kredyt gotówkowy' },
  { href: '/uslugi/kredyt-konsolidacyjny.html', label: 'Kredyt konsolidacyjny' },
  { href: '/uslugi/kredyt-firmowy.html', label: 'Kredyt firmowy' },
  { href: '/uslugi/', label: 'Wszystkie usługi' },
  { href: '/opinie.html', label: 'Opinie klientów' }
];

const Footer = memo(() => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-graphite text-accent-light pt-10 pb-24 md:py-16 border-t border-primary-dark contain-content'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-8 md:mb-12'>
          <div className="lg:col-span-2">
            <div className="mb-4 md:mb-6">
              <Logo light={true} />
            </div>
            <h3 className="text-white font-serif font-bold text-lg mb-3">
              Jakub Matul - ekspert kredytowy
            </h3>
            <p className='text-accent-light/80 leading-relaxed font-light text-sm md:text-base max-w-sm'>
              Profesjonalne wsparcie kredytowe w Szczecinie. 
              Pomogę Ci znaleźć najlepszy kredyt, oszczędzając Twój czas i pieniądze.
            </p>
            {/* SEO Contact Text */}
            <p className='text-accent-light/60 mt-4 font-light text-xs'>
              Jakub Matul - ekspert kredytowy, ul. Monte Cassino 6/12, 70-464 Szczecin, tel. 573 255 069
            </p>
            <p className='text-accent-light/60 mt-2 font-light text-xs'>
              Wpis do rejestru pośredników kredytu hipotecznego KNF: <a href='https://rejestry.knf.gov.pl/' target='_blank' rel='noopener noreferrer' className='underline underline-offset-2 hover:text-accent'>RHA0021012</a> · Ekspert kredytowy współpracujący z Lendi
            </p>
            {/* Social Media Links */}
            <div className="mt-6">
              <SocialMediaLinks iconSize='w-6 h-6' iconColor='text-accent-light/70' hoverColor={false} />
            </div>
          </div>

          <div>
            <span className='font-bold text-lg md:text-xl block mb-4 md:mb-6 font-serif text-accent'>Kontakt</span>
            <div className='space-y-3 md:space-y-4 text-accent-light/80 text-sm md:text-base'>
              <a href='tel:573255069' className='flex items-center gap-3 hover:text-accent transition-colors group min-h-[32px] md:min-h-0'>
                <Phone className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                <span>573 255 069</span>
              </a>
              <a href='mailto:ekspertjakubmatul@gmail.com' className='flex items-center gap-3 hover:text-accent transition-colors group min-h-[32px] md:min-h-0'>
                <Mail className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                <span className="break-all">ekspertjakubmatul@gmail.com</span>
              </a>
            </div>

            <span className='font-bold text-lg md:text-xl block mt-8 mb-4 md:mb-6 font-serif text-accent'>Wiedza</span>
            <div className='space-y-3 text-accent-light/80 text-sm md:text-base'>
              <Link to="/blog/kredyt-hipoteczny-szczecin" className='flex items-center gap-2 hover:text-accent transition-colors group'>
                <ChevronRight className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                <span>Kredyt hipoteczny - poradnik</span>
              </Link>
              <Link to="/kalkulator-kupno-czy-najem" className='flex items-center gap-2 hover:text-accent transition-colors group'>
                <ChevronRight className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                <span>Kalkulator: kupno czy najem</span>
              </Link>
              <Link to="/porownywarki" className='flex items-center gap-2 hover:text-accent transition-colors group'>
                <ChevronRight className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                <span>Porównywarki i kalkulatory</span>
              </Link>
              <Link to="/porownywarka-kredytow-hipotecznych" className='flex items-center gap-2 hover:text-accent transition-colors group'>
                <ChevronRight className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                <span>Porównywarka kredytów hipotecznych</span>
              </Link>
              <Link to="/kalkulator-rodzinnego-kredytu-mieszkaniowego" className='flex items-center gap-2 hover:text-accent transition-colors group'>
                <ChevronRight className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                <span>Kalkulator Rodzinnego Kredytu Mieszkaniowego</span>
              </Link>
              <Link to="/kalkulator-zdolnosci-kredytowej" className='flex items-center gap-2 hover:text-accent transition-colors group'>
                <ChevronRight className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                <span>Kalkulator zdolności kredytowej</span>
              </Link>
              {/* Statyczne podstrony usług i opinii (pliki w public/) - zwykłe <a>, nie <Link> */}
              {serviceLinks.map((item) => (
                <a key={item.href} href={item.href} className='flex items-center gap-2 hover:text-accent transition-colors group'>
                  <ChevronRight className='w-4 h-4 text-primary group-hover:text-accent transition-colors' />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className='font-bold text-lg md:text-xl block mb-4 md:mb-6 font-serif text-accent'>Lokalizacja</span>
            <div className='space-y-4 text-accent-light/80 text-sm md:text-base'>
              <div className='flex items-start gap-3'>
                <MapPin className='w-4 h-4 mt-1 flex-shrink-0 text-primary' />
                <span>ul. Monte Cassino 6/12<br />70-464 Szczecin<br /><span className='opacity-70'>(biuro Open House)</span></span>
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=ul.+Monte+Cassino+6,+70-464+Szczecin" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors text-white text-sm w-full sm:w-fit"
                >
                  <ExternalLink className="w-4 h-4 text-accent" />
                  <span>Zobacz na Google Maps</span>
                </a>
                <a 
                  href="https://share.google/x5i3DpGnulHlJ8rhi" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 px-3 py-2 bg-primary/20 hover:bg-primary/30 border border-primary/30 rounded-md transition-colors text-white text-sm w-full sm:w-fit"
                >
                  <Star className="w-4 h-4 text-accent fill-accent" />
                  <span>Zobacz opinie w Google</span>
                </a>
              </div>
            </div>
          </div>

          <div>
            <span className='font-bold text-lg md:text-xl block mb-4 md:mb-6 font-serif text-accent'>Godziny otwarcia</span>
            <div className='space-y-3 text-accent-light/80 text-sm md:text-base'>
              <div className='flex items-start gap-3'>
                <Clock className='w-4 h-4 mt-1 flex-shrink-0 text-primary' />
                <div>
                  <p className="font-medium text-white">Poniedziałek - Sobota</p>
                  <p className='font-light opacity-80'>09:00 - 21:00</p>
                  <p className='mt-3 font-medium text-white'>Niedziela</p>
                  <p className='font-light opacity-80'>Nieczynne</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='border-t border-primary-dark pt-6 md:pt-8 text-center text-accent-light/40 text-xs md:text-sm'>
          <p className='mb-2 text-accent-light/70'>Jakub Matul - Ekspert Kredytowy · ul. Monte Cassino 6/12, 70-464 Szczecin · tel. 573 255 069</p>
          <p>&copy; {currentYear} Jakub Matul - Ekspert Kredytowy. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;