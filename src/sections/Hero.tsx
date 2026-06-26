import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Dot } from 'lucide-react';
import { TerminalBlock } from '@/components/TerminalBlock';
import { ParticleBackground } from '@/components/ParticleBackground';
import { useLang } from '@/i18n/LangContext';

const LANG_LEVELS = [
  { lang: 'PT', label: 'Nativo', dot: '#3ECF8E' },
  { lang: 'EN', label: 'Intermediate', dot: '#3B9EF7' },
];

export function Hero() {
  const { t } = useLang();
  const { hero } = t;

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
    >
      {/* Particle canvas background */}
      <ParticleBackground count={90} maxDist={130} color="80, 150, 255" opacity={0.6} />

      {/* Mesh gradient blobs on top of particles */}
      <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-[hsl(211_100%_50%/0.10)] rounded-full blur-[160px] -translate-x-1/2 -translate-y-1/3 pointer-events-none" style={{ zIndex: 1 }} />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[hsl(270_70%_60%/0.07)] rounded-full blur-[140px] translate-x-1/3 translate-y-1/4 pointer-events-none" style={{ zIndex: 1 }} />
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-[hsl(160_70%_45%/0.05)] rounded-full blur-[120px] pointer-events-none" style={{ zIndex: 1 }} />

      <div className="container mx-auto px-6 md:px-8 pt-24 pb-16 relative" style={{ zIndex: 2 }}>
        <div className="grid lg:grid-cols-[1fr_620px] gap-8 xl:gap-12 items-center">

          {/* ── Left column ─────────────────────────────── */}
          <div className="space-y-8">

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[hsl(160_70%_45%/0.4)] bg-[hsl(160_70%_45%/0.08)] text-[hsl(160_70%_55%)] text-xs font-mono"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(160_70%_55%)] animate-pulse" />
              Disponível para novas oportunidades
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="font-mono text-sm text-muted-foreground mb-2 tracking-widest uppercase">
                {hero.greeting}
              </div>
              <h1 className="text-[clamp(3.5rem,10vw,7.5rem)] font-bold tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40">
                caducrs
              </h1>
              <div className="mt-3 text-sm md:text-base font-mono text-muted-foreground tracking-tight">
                <span className="text-[hsl(211_100%_65%)]">$</span>{' '}
                {hero.subtitle}
              </div>
            </motion.div>

            {/* Bio */}
            <motion.p
              className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {hero.bio}
            </motion.p>

            {/* Metrics row */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {hero.metrics.map((m) => (
                <div
                  key={m.value}
                  className="flex flex-col px-5 py-3 rounded-xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm"
                >
                  <span className="text-2xl font-bold font-mono text-white leading-none">{m.value}</span>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1 whitespace-pre-line leading-tight">
                    {m.label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Language badges */}
            <motion.div
              className="flex gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              {LANG_LEVELS.map((l) => (
                <span
                  key={l.lang}
                  className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: l.dot }} />
                  <span className="text-foreground font-semibold">{l.lang}</span>
                  <span className="text-white/30">·</span>
                  {l.label}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-3 pt-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[hsl(211_100%_50%)] text-white font-semibold text-sm hover:bg-[hsl(211_100%_45%)] transition-colors shadow-[0_0_24px_hsl(211_100%_50%/0.35)] hover:shadow-[0_0_32px_hsl(211_100%_50%/0.55)]"
              >
                {hero.cta_projects}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/[0.12] bg-white/[0.04] text-foreground font-semibold text-sm hover:bg-white/[0.08] hover:border-white/20 transition-all"
              >
                {hero.cta_contact}
              </a>
            </motion.div>
          </div>

          {/* ── Right column: terminal ───────────────────── */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, x: 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <TerminalBlock filename={hero.terminal.filename} lines={[...hero.terminal.code]} />
          </motion.div>
        </div>
      </div>

      {/* Scroll line */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        style={{ zIndex: 2 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-muted-foreground/50">
          {hero.scroll}
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-primary/40 to-transparent" />
      </motion.div>
    </section>
  );
}
