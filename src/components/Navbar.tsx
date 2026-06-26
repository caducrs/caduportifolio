import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

const SOCIAL_LINKS = [
  { icon: Github, href: 'https://github.com/caducrs', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/caducrs/', label: 'LinkedIn' },
];

export function Navbar() {
  const { lang, setLang, t } = useLang();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { scrollY } = useScroll();

  const NAV_LINKS = [
    { name: t.nav.journey,  href: '#work' },
    { name: t.nav.projects, href: '#projects-contact' },
    { name: t.nav.contact,  href: '#projects-contact' },
  ];

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 40);
    const ids = ['work', 'projects-contact'];
    for (const id of [...ids].reverse()) {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 200) {
        setActiveSection(id);
        break;
      }
    }
  });

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[hsl(240_15%_4%/0.85)] backdrop-blur-xl border-b border-white/[0.06] py-3'
          : 'bg-transparent py-5'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => scrollTo(e, '#hero')}
          className="font-mono text-lg font-bold tracking-tight hover:text-[hsl(211_100%_65%)] transition-colors"
        >
          caducrs<span className="text-[hsl(211_100%_55%)]">.</span>
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-5">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.href.substring(1);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className={`relative text-sm font-medium transition-colors pb-0.5 ${
                      active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {link.name}
                    {active && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute -bottom-px left-0 right-0 h-px bg-[hsl(211_100%_55%)]"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 pl-4 border-l border-white/[0.08]">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <button
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            aria-label="Toggle language"
            className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md border border-white/[0.08] text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>
        </nav>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            className="font-mono text-[11px] font-semibold px-2 py-1 rounded-md border border-white/[0.08] text-muted-foreground"
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-all"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[hsl(240_15%_4%/0.95)] backdrop-blur-xl border-t border-white/[0.06] px-6 py-5 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="block py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
