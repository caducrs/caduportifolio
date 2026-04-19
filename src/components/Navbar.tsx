import React, { useState, useEffect } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Sobre', href: '#about' },
  { name: 'Projetos', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experiência', href: '#experience' },
  { name: 'Contato', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const [activeSection, setActiveSection] = useState('');

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
    
    const sections = NAV_LINKS.map(link => link.href.substring(1));
    for (const section of sections.reverse()) {
      const element = document.getElementById(section);
      if (element && window.scrollY >= element.offsetTop - 200) {
        setActiveSection(section);
        break;
      }
    }
  });

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-md border-b border-border/50 py-3 shadow-sm' 
          : 'bg-transparent py-5'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a 
          href="#hero" 
          onClick={(e) => handleScroll(e, '#hero')}
          className="text-2xl font-bold tracking-tighter text-foreground hover:text-primary transition-colors"
        >
          caducrs<span className="text-primary">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className={`text-sm font-medium transition-colors hover:text-primary relative ${
                    activeSection === link.href.substring(1) ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {link.name}
                  {activeSection === link.href.substring(1) && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center pl-4 border-l border-border h-6">
            <ThemeToggle />
          </div>
        </nav>

        <div className="md:hidden flex items-center">
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
