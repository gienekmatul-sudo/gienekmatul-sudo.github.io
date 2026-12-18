import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Building, Video } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import ContactForm from '@/components/ContactForm';
import SocialMediaLinks from '@/components/SocialMediaLinks';
import TrustBadge from '@/components/TrustBadge';
import { Button } from '@/components/ui/button';
import { BOOKING_OFFICE_URL, BOOKING_ONLINE_URL } from '@/lib/booking';

const Contact = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      content: '573 255 069',
      link: 'tel:573255069'
    },
    {
      icon: Mail,
      title: 'Email',
      isEmailList: true,
      content: [
        { address: 'ekspertjakubmatul@gmail.com', link: 'mailto:ekspertjakubmatul@gmail.com' }
      ]
    },
    {
      icon: MapPin,
      title: 'Adres',
      content: [
        'ul. Monte Cassino 6/12',
        'biuro Open House',
        '70-464 Szczecin'
      ],
      link: 'https://www.google.com/maps/search/?api=1&query=ul.+Monte+Cassino+6,+70-464+Szczecin'
    },
    {
      icon: Clock,
      title: 'Godziny otwarcia',
      content: 'Pon-Sob: 09:00-21:00, Niedz: Nieczynne',
      link: null
    }
  ];

  return (
    <section id='contact' className='py-12 md:py-24 bg-secondary' ref={ref}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.slideInLeft}
          className='text-center mb-12 md:mb-16'
        >
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-graphite mb-4 md:mb-6 font-serif relative inline-block'>
            Kontakt
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-accent rounded-full"></span>
          </h2>
          <p className='text-lg md:text-xl text-graphite/80 max-w-3xl mx-auto mt-4 md:mt-6 font-light px-2'>
            Skontaktuj się ze mną już dziś i umów bezpłatną konsultację kredytową
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.staggerContainer}
          className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16'
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              variants={variants.visible}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
              className='bg-white p-5 md:p-6 rounded-xl shadow-lg border border-slate-100 transition-all duration-300 cursor-pointer min-h-[140px] flex flex-col items-center text-center'
            >
              <motion.div 
                whileHover={{ rotate: 15 }}
                className='w-10 h-10 md:w-12 md:h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-3 md:mb-4 shadow-sm text-primary'
              >
                <info.icon className='w-5 h-5 md:w-6 md:h-6' />
              </motion.div>
              <h3 className='font-bold text-graphite mb-2 font-serif text-base md:text-lg'>{info.title}</h3>
              
              {info.isEmailList ? (
                <div className='flex flex-col gap-1 w-full'>
                  {info.content.map((email, i) => (
                    <a
                      key={i}
                      href={email.link}
                      className='text-graphite/80 hover:text-primary transition-colors duration-200 text-xs md:text-sm font-medium block w-full px-1 break-words'
                    >
                      {email.address}
                    </a>
                  ))}
                </div>
              ) : info.link ? (
                Array.isArray(info.content) ? (
                  <a
                    href={info.link}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    className='text-graphite/80 hover:text-primary transition-colors duration-200 text-sm font-medium block'
                  >
                    {info.content.map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < info.content.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </a>
                ) : (
                  <a
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : '_self'}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    className='text-graphite/80 hover:text-primary transition-colors duration-200 text-sm font-medium'
                  >
                    {info.content}
                  </a>
                )
              ) : (
                Array.isArray(info.content) ? (
                  <p className='text-graphite/80 text-sm font-medium'>
                    {info.content.map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < info.content.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                ) : (
                  <p className='text-graphite/80 text-sm font-medium'>{info.content}</p>
                )
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          id="meeting-options"
          initial="hidden"
          animate={controls}
          variants={variants.staggerContainer}
          className="mb-16 scroll-mt-32"
        >
          <motion.h3 
            variants={variants.slideInUp}
            className="text-2xl md:text-3xl font-bold text-graphite mb-6 md:mb-8 font-serif text-center md:text-left"
          >
            Wybierz formę spotkania
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              variants={variants.slideInUp}
              className="bg-white rounded-2xl shadow-xl border border-primary/10 p-6 md:p-8 relative overflow-hidden group flex flex-col h-full hover:border-primary/30 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none transition-transform group-hover:scale-150 duration-700" />
              
              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Building className="w-6 h-6" />
                </div>
                <span className="bg-accent/20 text-primary text-xs font-bold px-3 py-1 rounded-full tracking-wider">
                  NA MIEJSCU
                </span>
              </div>
              
              <h4 className="text-xl font-bold text-graphite mb-3 font-serif relative z-10">Spotkanie w biurze — Szczecin</h4>
              <p className="text-graphite/70 text-sm md:text-base leading-relaxed mb-8 flex-grow relative z-10">
                Spotkajmy się osobiście: ul. Monte Cassino 6/12 (biuro Open House). Wybierz dogodny termin w kalendarzu.
              </p>
              
              <a 
                href={BOOKING_OFFICE_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto relative z-10"
              >
                <Button className="w-full bg-primary hover:bg-primary-dark text-white shadow-md hover:shadow-lg transition-all duration-300 py-6">
                  Zarezerwuj spotkanie w biurze
                </Button>
              </a>
            </motion.div>

            <motion.div
              variants={variants.slideInUp}
              className="bg-white rounded-2xl shadow-xl border border-primary/10 p-6 md:p-8 relative overflow-hidden group flex flex-col h-full hover:border-primary/30 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none transition-transform group-hover:scale-150 duration-700" />
              
              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Video className="w-6 h-6" />
                </div>
                <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full tracking-wider">
                  ONLINE
                </span>
              </div>
              
              <h4 className="text-xl font-bold text-graphite mb-3 font-serif relative z-10">Spotkanie online — Google Meet</h4>
              <p className="text-graphite/70 text-sm md:text-base leading-relaxed mb-8 flex-grow relative z-10">
                Bez wychodzenia z domu, wystarczy telefon lub komputer. Link do rozmowy dostaniesz e-mailem po rezerwacji.
              </p>
              
              <a 
                href={BOOKING_ONLINE_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto relative z-10"
              >
                <Button className="w-full bg-primary hover:bg-primary-dark text-white shadow-md hover:shadow-lg transition-all duration-300 py-6">
                  Zarezerwuj spotkanie online
                </Button>
              </a>
            </motion.div>
          </div>
          
          <motion.div variants={variants.slideInUp} className="mt-8 flex flex-col items-center">
            <TrustBadge className="text-graphite/60 hover:text-primary" />
            <p className="mt-2 text-xs md:text-sm text-graphite/50 font-medium">
              Bezpłatnie · ok. 45 minut · niczego nie musisz podpisywać
            </p>
          </motion.div>
        </motion.div>

        <div className='grid lg:grid-cols-2 gap-8 md:gap-12'>
          <motion.div
            initial="hidden"
            animate={controls}
            variants={variants.slideInLeft}
            className='h-full'
          >
             <ContactForm />
          </motion.div>

          <motion.div
            initial="hidden"
            animate={controls}
            variants={variants.slideInRight}
            className='h-full min-h-[400px]'
          >
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className='h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-[#B7E4C7]/30 bg-white relative group min-h-[400px] lg:min-h-auto'
            >
              <div className="absolute inset-0 pointer-events-none border-[6px] border-[#2D6A4F]/10 rounded-xl z-10 transition-colors group-hover:border-[#2D6A4F]/20"></div>
              
              <iframe 
                src="https://www.google.com/maps?q=ul.+Monte+Cassino+6,+70-464+Szczecin&z=16&output=embed"
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '400px' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokalizacja biura - ul. Monte Cassino 6/12, Szczecin"
                className="w-full h-full"
              ></iframe>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.staggerContainer}
          className='mt-12 md:mt-16 text-center'
        >
          <motion.h3 
            variants={variants.slideInUp}
            className='text-2xl font-bold text-graphite mb-6 font-serif'
          >
            Obserwuj mnie w mediach społecznościowych!
          </motion.h3>
          <motion.div variants={variants.slideInUp} className='flex justify-center'>
            <SocialMediaLinks iconSize='w-8 h-8' iconColor='text-graphite/60' hoverColor={true} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;