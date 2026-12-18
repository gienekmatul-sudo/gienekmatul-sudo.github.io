import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'; // Import Youtube icon

// Custom TikTok icon component to match Lucide style
// Updated to use the simpler SVG path "M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"
const TikTokIcon = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none" // Changed to none for the simpler outline path
    stroke="currentColor"
    strokeWidth="2" // Changed to 2 for consistency with Lucide outline icons
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/EkspertKredytowyJakubMatul/', // Updated Facebook URL
    icon: Facebook,
    color: 'hover:text-[#1877F2]' // Facebook blue
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/ekspertkredytowyszczecin/',
    icon: Instagram,
    color: 'hover:text-[#E4405F]' // Instagram red/pink
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@jakubmatul',
    icon: TikTokIcon,
    color: 'hover:text-[#69C9D0]' // TikTok light blue
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/jakub-matul-84a6ba219/',
    icon: Linkedin,
    color: 'hover:text-[#0A66C2]' // LinkedIn blue
  },
  {
    name: 'YouTube', // Added YouTube link
    url: 'https://www.youtube.com/@EkspertKredytowyJakubMatul', // Updated YouTube URL
    icon: Youtube,
    color: 'hover:text-[#FF0000]' // YouTube red
  }
];

const SocialMediaLinks = memo(({ className = '', iconSize = 'w-6 h-6', iconColor = 'text-accent', hoverColor = true }) => {
  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      {socialLinks.map((link) => (
        <motion.a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
          className={`
            ${iconColor} 
            ${hoverColor ? link.color : 'hover:text-primary'} 
            transition-colors duration-300
            rounded-full flex items-center justify-center
            will-change-transform
          `}
          aria-label={`Follow us on ${link.name}`}
        >
          <link.icon className={`${iconSize}`} />
        </motion.a>
      ))}
    </div>
  );
});

SocialMediaLinks.displayName = 'SocialMediaLinks';

export default SocialMediaLinks;