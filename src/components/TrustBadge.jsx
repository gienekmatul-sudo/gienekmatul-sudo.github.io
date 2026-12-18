import React from 'react';
import { Star } from 'lucide-react';

const TrustBadge = ({ className = '' }) => {
  return (
    <a
      href="https://share.google/x5i3DpGnulHlJ8rhi"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 md:gap-3 text-xs md:text-sm font-medium transition-colors group ${className}`}
    >
      <div className="flex items-center gap-0.5 text-[#FABB05]">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 md:w-4 md:h-4 fill-current drop-shadow-sm" />
        ))}
      </div>
      <span className="group-hover:underline underline-offset-4 decoration-current/50">
        5,0 w Google · 31 opinii klientów ze Szczecina
      </span>
    </a>
  );
};

export default TrustBadge;