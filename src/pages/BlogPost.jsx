import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';
import { Button } from '@/components/ui/button';
import LazyImage from '@/components/LazyImage';

const BlogPost = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === id);
  const relatedPosts = blogPosts.filter(p => p.id !== post?.id).slice(0, 2);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return <Navigate to="/" replace />;
  }

  const featuredImageSrc = post.featuredImage || post.image || "/images/blog-kredyt-hipoteczny-szczecin.webp";

  return (
    <article className="min-h-screen pt-24 pb-16 bg-white">
      {/* Article Header */}
      <div className="relative h-[400px] w-full mb-12 rounded-b-lg shadow-lg overflow-hidden">
        <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none"></div>
        <div className="absolute inset-0">
          <LazyImage
            src={featuredImageSrc}
            alt={post.title}
            className="w-full h-full absolute inset-0 object-cover"
            priority={true}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/40 to-transparent z-10 pointer-events-none" />
        
        <div className="relative z-20 max-w-4xl mx-auto px-4 h-full flex flex-col justify-end pb-12">
          <Link to="/">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/20 mb-6 group pl-0"
            >
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Powrót do strony głównej
            </Button>
          </Link>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight font-serif"
          >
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
            {post.readingTime && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" />
                <span>{post.readingTime}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg prose-headings:font-serif prose-headings:text-graphite prose-p:text-graphite/80 prose-a:text-primary max-w-none text-graphite/80 leading-relaxed font-light"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-16 pt-8 border-t border-slate-100">
          <h4 className="text-xl font-bold text-primary mb-6 font-serif">Potrzebujesz pomocy w tym temacie?</h4>
          <div className="bg-accent/20 p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-accent/30">
            <div>
              <p className="font-medium text-graphite mb-1">Umów bezpłatną konsultację</p>
              <p className="text-sm text-graphite/60">Porozmawiajmy o Twoich możliwościach kredytowych</p>
            </div>
            <Link to="/#contact">
              <Button className="bg-primary hover:bg-primary-dark text-white">
                Skontaktuj się
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200">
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
        </div>
      </div>
    </article>
  );
};

export default BlogPost;