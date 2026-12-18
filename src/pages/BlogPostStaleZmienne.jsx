import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';
import { blogPosts } from '@/data/blogPosts';

const BlogPostStaleZmienne = () => {
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === 'stale-vs-zmienne-oprocentowanie-kredytu-hipotecznego');
  const relatedPosts = blogPosts.filter(p => p.id !== post?.id).slice(0, 2);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) return null;

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const handleConsultationClick = () => {
    // Przewijanie do sekcji kontakt obsluguje hook useScrollToHash w Home.jsx
    navigate('/#contact');
  };

  return (
    <>
      <Helmet>
        <title>{post.title} | Jakub Matul</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.featuredImage} />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="min-h-screen pt-24 pb-16 bg-white">
        <div className="relative h-[400px] w-full mb-8 rounded-b-lg shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none"></div>
          <div className="absolute inset-0">
            <LazyImage src={post.featuredImage} alt={post.title} className="w-full h-full absolute inset-0 object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/40 to-transparent z-10 pointer-events-none" />
          <div className="relative z-20 max-w-4xl mx-auto px-4 h-full flex flex-col justify-end pb-12">
            <Link to="/#blog">
              <Button variant="ghost" className="text-white hover:bg-white/20 mb-6 group pl-0">
                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Powrót do bloga
              </Button>
            </Link>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight font-serif">
              {post.title}
            </motion.h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" />
                <span>{new Date(post.date).toLocaleDateString('pl-PL', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent" />
                <span>{post.author || 'Jakub Matul'}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center space-x-2 text-sm text-graphite/60 mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link to="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <Link to="/#blog" className="hover:text-primary transition-colors">Blog</Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <span className="text-graphite font-medium truncate">{post.title}</span>
          </nav>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}
            className="prose prose-lg prose-headings:font-serif prose-headings:text-graphite prose-p:text-graphite/80 max-w-none text-graphite/80 leading-relaxed font-light"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="mt-16 pt-8 border-t border-slate-200">
            <h3 className="text-2xl font-serif font-bold text-graphite mb-6 text-center">Umów bezpłatną konsultację</h3>
            <p className="text-center text-graphite/80 mb-8">Masz pytania? Chętnie pomogę. Konsultacja jest całkowicie bezpłatna.</p>
            <div className="flex justify-center">
              <Button onClick={handleConsultationClick} size="lg" className="bg-primary hover:bg-primary-dark text-white font-serif tracking-wide px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg">
                Umów bezpłatną konsultację
              </Button>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="mt-16 pt-8 border-t border-slate-200">
            <h3 className="text-2xl font-serif font-bold text-graphite mb-8">Podobne artykuły</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map(related => (
                <Link key={related.id} to={`/blog/${related.slug}`} className="group block h-full">
                  <div className="border border-slate-100 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <div className="h-40 overflow-hidden relative">
                      <LazyImage src={related.image} alt={related.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <h4 className="font-bold text-graphite group-hover:text-primary transition-colors font-serif mb-2 line-clamp-2">{related.title}</h4>
                      <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-xs mt-auto group-hover:gap-3 transition-all">
                        <span>Czytaj więcej</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </article>
    </>
  );
};

export default BlogPostStaleZmienne;