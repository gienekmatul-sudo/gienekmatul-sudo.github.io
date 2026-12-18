import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const LazyImage = ({ src, alt, className, width, height, priority = false, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(priority);
  const [isInView, setIsInView] = useState(priority);
  const imgRef = useRef(null);

  useEffect(() => {
    if (priority) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority]);

  // Uwaga: wczesniej byl tu sztuczny srcSet (ten sam plik x3), ktory nic nie oszczedzal,
  // a przegladarce znieksztalcal naturalWidth. Obrazy sa juz zoptymalizowane (WebP, tools/optimize-images.mjs).

  return (
    <div 
      className={cn("relative overflow-hidden bg-slate-100 flex items-center justify-center", className)} 
      ref={imgRef}
      style={{ width: width ? 'auto' : '100%', height: height ? 'auto' : '100%' }}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-200 animate-pulse"></div>
      )}
      {isInView && (
        <img
          src={src || 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'}
          alt={alt || ""}
          width={width}
          height={height}
          onLoad={() => setIsLoaded(true)}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          className={cn(
            "w-full h-full object-cover will-change-transform will-change-opacity",
            !priority && "transition-opacity duration-500",
            !isLoaded ? "opacity-0" : "opacity-100"
          )}
          {...props}
        />
      )}
    </div>
  );
};

export default LazyImage;