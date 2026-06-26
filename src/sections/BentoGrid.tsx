import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Code2, Github, Linkedin } from 'lucide-react';
import {
  SiReact, SiTypescript, SiTailwindcss, SiNextdotjs,
  SiPostgresql, SiDocker, SiGit, SiLaravel,
} from 'react-icons/si';
import { PiFileCSharpDuotone } from 'react-icons/pi';
import { FaJava, FaAws } from 'react-icons/fa';
import { FaGolang } from 'react-icons/fa6';
import { DiMsqlServer } from 'react-icons/di';

const STACK = [
  { name: 'C#', icon: PiFileCSharpDuotone, color: '#7C5CBF' },
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
  { name: 'SQL Server', icon: DiMsqlServer, color: '#CC2927' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'AWS', icon: FaAws, color: '#FF9900' },
  { name: 'Java', icon: FaJava, color: '#007396' },
  { name: 'Go', icon: FaGolang, color: '#00ADD8' },
  { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.45, delay },
});

function GlassCard({
  children,
  className = '',
  glow,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm overflow-hidden ${className}`}
      style={
        glow
          ? { boxShadow: `inset 0 0 60px ${glow}08, 0 0 0 1px ${glow}15` }
          : undefined
      }
    >
      {children}
    </div>
  );
}

export function BentoGrid() {
  return (
    <section id="bento" className="py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* ── Card: About (large) ─────────────────────── */}
          <motion.div className="md:col-span-2" {...fade(0)}>
            <GlassCard className="p-6 h-full" glow="hsl(211,100%,50%)">
              <div className="flex flex-col sm:flex-row gap-6 h-full">
                {/* Avatar */}
                <div className="shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                    <img
                      src="/images/avatar.png"
                      alt="Carlos Eduardo Corrêa"
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">About</p>
                    <h3 className="text-xl font-bold leading-tight">Carlos Eduardo Corrêa</h3>
                    <p className="text-sm text-muted-foreground font-mono">@caducrs</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Full Stack Developer baseado em Mato Grosso, Brasil. Trabalho com C#, .NET e React
                    para construir sistemas corporativos robustos e interfaces modernas.
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5" />
                    Mato Grosso, Brasil · Remote friendly
                  </div>
                  <div className="flex gap-2 pt-1">
                    <a
                      href="https://github.com/caducrs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/caducrs/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.04] text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* ── Card: Current role ──────────────────────── */}
          <motion.div {...fade(0.05)}>
            <GlassCard className="p-6 h-full" glow="hsl(270,70%,60%)">
              <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">
                Current Role
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[hsl(270_70%_60%/0.15)] border border-[hsl(270_70%_60%/0.2)] flex items-center justify-center shrink-0 mt-0.5">
                    <Briefcase className="w-4 h-4 text-[hsl(270_70%_70%)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm leading-tight">Analista Desenvolvedor</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Agenda Assessoria · CODES</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['C#', '.NET', 'SQL Server', 'AWS'].map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2 py-1 rounded-md border border-white/[0.08] bg-white/[0.04] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 pt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[hsl(160_70%_55%)] animate-pulse" />
                  <span className="text-xs font-mono text-[hsl(160_70%_55%)]">2025 – Presente</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* ── Card: Stack icons (full width) ─────────── */}
          <motion.div className="md:col-span-3" {...fade(0.1)}>
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-muted-foreground" />
                  <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                    Stack
                  </p>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground/50">{STACK.length} tecnologias</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {STACK.map((s) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.name}
                      whileHover={{ scale: 1.1, y: -2 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      className="group flex flex-col items-center gap-1.5 p-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.15] hover:bg-white/[0.06] transition-all cursor-default w-[72px]"
                    >
                      <Icon
                        className="text-2xl text-muted-foreground/70 group-hover:scale-110 transition-transform"
                        style={{ color: undefined }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as unknown as SVGElement).style.color = s.color;
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as unknown as SVGElement).style.color = '';
                        }}
                      />
                      <span className="text-[9px] font-mono text-center text-muted-foreground/60 leading-tight">
                        {s.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </GlassCard>
          </motion.div>

          {/* ── Card: Metrics ───────────────────────────── */}
          {[
            { value: '1+', label: 'Anos\nExperiência', color: 'hsl(211,100%,60%)' },
            { value: '10+', label: 'Projetos\nEntregues', color: 'hsl(270,70%,65%)' },
            { value: 'BR', label: 'Mato Grosso\nBrasil', color: 'hsl(160,70%,50%)' },
          ].map((m, i) => (
            <motion.div key={m.value} {...fade(0.12 + i * 0.04)}>
              <GlassCard className="p-6 flex flex-col gap-1" glow={m.color}>
                <span
                  className="text-4xl font-bold font-mono leading-none"
                  style={{ color: m.color }}
                >
                  {m.value}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground whitespace-pre-line leading-tight mt-1">
                  {m.label}
                </span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
