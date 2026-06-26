import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

export function Footer() {
  const { lang } = useLang();

  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="container mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-mono font-bold text-lg tracking-tight">
            caducrs<span className="text-[hsl(211_100%_55%)]">.</span>
          </span>

          <p className="font-mono text-[10px] text-muted-foreground/50 tracking-wider">
            © {new Date().getFullYear()} Carlos Eduardo Corrêa ·{' '}
            {lang === 'pt' ? 'Feito com React + Vite' : 'Built with React + Vite'}
          </p>

          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: 'https://github.com/caducrs', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/caducrs/', label: 'LinkedIn' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground/50 hover:text-muted-foreground transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
