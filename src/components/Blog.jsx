import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { blogPosts } from '@/data/blogPosts';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import LazyImage from '@/components/LazyImage';

const Blog = () => {
  const { ref, controls, variants } = useScrollAnimation(0.2);
  const [isExpanded, setIsExpanded] = useState(false);

  // Use the pre-sorted blogPosts array directly
  const displayedPosts = isExpanded ? blogPosts : blogPosts.slice(0, 3);

  return (
    <section id='blog' className='py-12 md:py-24 bg-white overflow-hidden' ref={ref}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial="hidden"
          animate={controls}
          variants={variants.slideInLeft}
          className='text-center mb-10 md:mb-20'
        >
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold text-graphite mb-4 md:mb-6 font-serif relative inline-block'>
            Blog
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-accent rounded-full"></span>
          </h2>
          <p className='text-lg md:text-xl text-graphite/80 max-w-3xl mx-auto mt-4 md:mt-6 font-light px-2'>
            Porady, aktualności i przydatne informacje ze świata kredytów i finansów
          </p>
        </motion.div>

        {/* Mobile: Carousel / Desktop: Grid */}
        <motion.div 
          initial="hidden"
          animate={controls}
          variants={variants.staggerContainer}
          className='flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 overflow-x-auto md:overflow-visible pb-8 md:pb-0 snap-x snap-mandatory px-4 md:px-0 -mx-4 md:mx-0 scrollbar-hide'
        >
          <AnimatePresence>
            {displayedPosts.map((post) => (
              <motion.div 
                key={post.id} 
                className="min-w-[85vw] md:min-w-0 snap-center h-full"
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4 }}
              >
                <Link to={`/blog/${post.slug || post.id}`} className="block h-full">
                  <motion.div
                    whileHover={{ 
                      y: -10, 
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
                    }}
                    className='bg-white h-full rounded-xl shadow-lg overflow-hidden transition-all duration-300 cursor-pointer group flex flex-col border border-slate-100 hover:border-accent relative'
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10"></div>
                    
                    <div className='relative h-40 md:h-56 overflow-hidden shrink-0'>
                      <LazyImage 
                        src={post.image}
                        alt={post.title}
                        className='w-full h-full group-hover:scale-105 transition-transform duration-700'
                      />
                      <div className='absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors duration-300 z-10 pointer-events-none'></div>
                    </div>
                    
                    <div className='p-5 md:p-8 flex flex-col flex-grow'>
                      <div className='flex items-center justify-between mb-3 md:mb-4'>
                        <div className='flex items-center gap-2 text-xs md:text-sm text-primary font-semibold'>
                          <Calendar className='w-3 h-3 md:w-4 md:h-4' />
                          <span>{new Date(post.date).toLocaleDateString('pl-PL', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        {post.category && (
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                            {post.category}
                          </span>
                        )}
                      </div>
                      
                      <h3 className='text-lg md:text-xl font-bold text-graphite mb-3 md:mb-4 group-hover:text-primary transition-colors font-serif leading-tight'>
                        {post.title}
                      </h3>
                      
                      <p className='text-graphite/60 text-sm md:text-base mb-4 md:mb-6 line-clamp-3 flex-grow leading-relaxed font-light'>
                        {post.excerpt}
                      </p>
                      
                      <div className='flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-xs md:text-sm group-hover:gap-3 transition-all mt-auto'>
                        <span>Czytaj więcej</span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                        >
                          <ArrowRight className='w-3 h-3 md:w-4 md:h-4' />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Mobile Scroll Dots */}
        <div className="flex justify-center md:hidden gap-2 mt-4">
           {displayedPosts.map((_, i) => (
             <div key={i} className="w-2 h-2 rounded-full bg-gray-300 first:bg-primary"></div>
           ))}
        </div>

        {blogPosts.length > 3 && (
          <motion.div
            initial="hidden"
            animate={controls}
            variants={variants.visible}
            className='text-center mt-10 md:mt-16'
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <Button
                variant='outline'
                onClick={() => setIsExpanded(!isExpanded)}
                className='border-2 border-primary text-primary hover:bg-primary hover:text-white font-serif tracking-wide px-6 py-4 md:px-8 md:py-6 text-base md:text-lg transition-all duration-300 min-h-[48px]'
              >
                {isExpanded ? "Pokaż mniej" : "Pokaż więcej artykułów"}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Blog;