import React, { useState, useEffect, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Building, Video, ChevronDown } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Logo from '@/components/Logo';
import { BOOKING_OFFICE_URL, BOOKING_ONLINE_URL } from '@/lib/booking';
import { NARZEDZIA, NARZEDZIA_PATH } from '@/data/narzedzia';

const MENU_NARZEDZIA = NARZEDZIA.filter((n) => n.to);

const Navigation = memo(() => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
      }
    };
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [isScrolled]);

  const scrollToSection = useCallback((id) => {
    if (location.pathname !== '/') {
      // Sekcje strony głównej są lazy-loadowane, więc nie da się przewinąć
      // od razu po navigate('/'). Przekazujemy cel w hashu - Home.jsx po
      // zamontowaniu sam odnajdzie element (polling) i przewinie do niego.
      navigate(`/#${id}`);
    } else {
      const element = document.getElementById(id);
      if (element) {
        // Uwzględnij wysokość przyklejonego nagłówka, żeby sekcja nie chowała
        // się pod paskiem nawigacji.
        const header = document.querySelector('nav.fixed');
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const scrollMargin = parseFloat(window.getComputedStyle(element).scrollMarginTop) || 0;
        const top = element.getBoundingClientRect().top + window.scrollY - Math.max(headerHeight, scrollMargin);
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  }, [location.pathname, navigate]);

  const navLinks = [
    { name: 'O mnie', id: 'about-me-section' },
    { name: 'Usługi', id: 'services' },
    { name: 'Blog', id: 'blog' },
    { name: 'Porównywarki', id: 'porownywarki', to: NARZEDZIA_PATH, children: MENU_NARZEDZIA },
    { name: 'Kontakt', id: 'contact' }
  ];

  // Pozycje z "to" to osobne podstrony (nie sekcje strony głównej)
  const handleNavClick = (link) => {
    if (link.to) {
      setIsMobileMenuOpen(false);
      setIsToolsOpen(false);
      if (location.pathname !== link.to) navigate(link.to);
      window.scrollTo({ top: 0 });
    } else {
      scrollToSection(link.id);
    }
  };

  return (
    <>
      <motion.nav
        initial={isMobile ? { y: 0 } : { y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 will-change-transform ${
          isScrolled || location.pathname !== '/' ? 'bg-primary shadow-xl border-b border-primary-dark/10' : 'bg-primary/95 backdrop-blur-sm'
        }`}
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-20 md:h-24'>
            <motion.div
              initial={isMobile ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className='flex items-center cursor-pointer scale-90 md:scale-100 origin-left'
              onClick={() => scrollToSection('home')}
              whileHover={isMobile ? {} : { scale: 1.05 }}
            >
              <Logo light={true} />
            </motion.div>

            {/* Desktop Navigation */}
            <div className='hidden xl:flex items-center gap-7'>
              {navLinks.map((link, index) => link.children ? (
                <motion.div
                  key={link.id}
                  initial={isMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="relative"
                  onMouseEnter={() => setIsToolsOpen(true)}
                  onMouseLeave={() => setIsToolsOpen(false)}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setIsToolsOpen(false); }}
                  onKeyDown={(e) => { if (e.key === 'Escape') setIsToolsOpen(false); }}
                >
                  <button
                    onClick={() => handleNavClick(link)}
                    onFocus={() => setIsToolsOpen(true)}
                    aria-haspopup="true"
                    aria-expanded={isToolsOpen}
                    className='flex items-center gap-1 text-white/80 hover:text-accent transition-colors duration-200 font-medium font-serif tracking-wide text-sm uppercase py-2 whitespace-nowrap'
                  >
                    {link.name}
                    <ChevronDown className={`w-4 h-4 transition-transform ${isToolsOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isToolsOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3">
                      <div className="w-72 bg-white text-graphite shadow-xl border border-graphite/10 py-2">
                        {link.children.map((c) => (
                          <button
                            key={c.to}
                            onClick={() => handleNavClick(c)}
                            className={`block w-full text-left px-5 py-2.5 text-[15px] hover:bg-[#FBFAF7] hover:text-primary ${location.pathname === c.to ? 'text-primary font-bold' : ''}`}
                          >
                            {c.menu}
                          </button>
                        ))}
                        <button
                          onClick={() => handleNavClick(link)}
                          className="block w-full text-left px-5 pt-3 pb-2 mt-1 border-t border-graphite/10 text-[13px] font-bold text-primary hover:underline underline-offset-4"
                        >
                          Wszystkie porównywarki →
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.button
                  key={link.id}
                  initial={isMobile ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onClick={() => handleNavClick(link)}
                  className='text-white/80 hover:text-accent transition-colors duration-200 font-medium font-serif tracking-wide text-sm uppercase relative group py-2 whitespace-nowrap'
                >
                  {link.name}
                  <motion.span 
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"
                  />
                </motion.button>
              ))}

              {/* Rezerwacja: dwa przyciski otwierają od razu kalendarz w nowej karcie */}
              <div className="flex items-center gap-3 ml-2">
                <motion.a
                  href={BOOKING_OFFICE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={isMobile ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(59, 130, 246, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-serif font-bold text-sm tracking-wide shadow-lg border border-white/10 whitespace-nowrap group"
                >
                  <Building className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span>Spotkanie w biurze</span>
                </motion.a>
                <motion.a
                  href={BOOKING_ONLINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={isMobile ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full border-2 border-white/70 text-white hover:bg-white hover:text-primary font-serif font-bold text-sm tracking-wide transition-colors duration-200 whitespace-nowrap group"
                >
                  <Video className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span>Spotkanie online</span>
                </motion.a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className='xl:hidden text-white hover:text-accent transition-colors p-2 -mr-2 min-h-[48px] min-w-[48px] flex items-center justify-center'
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={isMobile ? { height: 0, opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={isMobile ? { height: 0, opacity: 1 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className='xl:hidden overflow-hidden bg-primary rounded-b-xl border-t border-white/10'
              >
                <div className="pb-6 pt-2 flex flex-col gap-2">
                  {navLinks.map((link, i) => (
                    <div key={link.id} className='border-b border-white/5 last:border-0'>
                      <button
                        onClick={() => handleNavClick(link)}
                        className='block w-full text-left py-4 text-white/90 hover:text-accent hover:bg-white/5 transition-colors duration-200 px-6 font-serif text-lg min-h-[48px]'
                      >
                        {link.name}
                      </button>
                      {link.children && (
                        <div className='pb-2 -mt-1'>
                          {link.children.map((c) => (
                            <button
                              key={c.to}
                              onClick={() => handleNavClick(c)}
                              className='block w-full text-left py-2.5 pl-10 pr-6 text-white/75 hover:text-accent hover:bg-white/5 text-base min-h-[44px]'
                            >
                              {c.menu}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  
                  <div className="px-6 pt-4 pb-2 flex flex-col gap-3">
                    <a
                      href={BOOKING_OFFICE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-serif font-bold text-lg shadow-lg active:scale-95 transition-all duration-200"
                    >
                      <Building className="w-5 h-5" />
                      <span>Spotkanie w biurze</span>
                    </a>
                    <a
                      href={BOOKING_ONLINE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-white/70 text-white font-serif font-bold text-lg active:scale-95 transition-all duration-200"
                    >
                      <Video className="w-5 h-5" />
                      <span>Spotkanie online</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </>
  );
});

Navigation.displayName = 'Navigation';

export default Navigation;