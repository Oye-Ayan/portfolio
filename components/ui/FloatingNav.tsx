'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

export default function FloatingNav() {
  const links = [
    { name: 'GitHub', icon: <FaGithub className="text-lg" />, href: 'https://github.com/Oye-Ayan' },
    { name: 'LinkedIn', icon: <FaLinkedin className="text-lg" />, href: 'https://www.linkedin.com/in/muhammadayankhan/' },
    { name: 'Email', icon: <FaEnvelope className="text-lg" />, href: 'mailto:mayan921111@gmail.com' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col items-center gap-2 p-2 bg-surface/95 backdrop-blur-md border border-border rounded-xl shadow-[var(--shadow-sm)]"
    >
      {links.map((link, i) => (
        <a
          key={i}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.name}
          className="relative group p-2 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-surface-hover transition-colors duration-150"
        >
          <span className="relative z-10">
            {link.icon}
          </span>
          
          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-surface border border-border rounded-md text-xs font-medium text-text-primary whitespace-nowrap shadow-[var(--shadow-sm)] opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
            {link.name}
          </div>
        </a>
      ))}

      <div className="w-5 h-px bg-border my-1" />

      <ThemeToggle className="!p-2 !rounded-lg !border-0 bg-transparent hover:bg-surface-hover" />
    </motion.div>
  );
}
