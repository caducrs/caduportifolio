import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase } from 'lucide-react';
import {
  SiReact, SiTypescript, SiTailwindcss, SiNextdotjs,
  SiPostgresql, SiDocker, SiLaravel, SiMysql,
} from 'react-icons/si';
import { PiFileCSharpDuotone } from 'react-icons/pi';
import { FaJava, FaAws } from 'react-icons/fa';
import { FaGolang } from 'react-icons/fa6';
import { DiMsqlServer } from 'react-icons/di';
import { useLang } from '@/i18n/LangContext';

const STACK = [
  { name: 'C#',         icon: PiFileCSharpDuotone, color: '#7C5CBF' },
  { name: 'React',      icon: SiReact,              color: '#61DAFB' },
  { name: 'TypeScript', icon: SiTypescript,          color: '#3178C6' },
  { name: 'Next.js',    icon: SiNextdotjs,           color: '#ffffff' },
  { name: 'SQL Server', icon: DiMsqlServer,           color: '#CC2927' },
  { name: 'Tailwind',   icon: SiTailwindcss,          color: '#06B6D4' },
  { name: 'Docker',     icon: SiDocker,              color: '#2496ED' },
  { name: 'AWS',        icon: FaAws,                 color: '#FF9900' },
  { name: 'Java',       icon: FaJava,                color: '#007396' },
  { name: 'Go',         icon: FaGolang,              color: '#00ADD8' },
  { name: 'Laravel',    icon: SiLaravel,             color: '#FF2D20' },
  { name: 'PostgreSQL', icon: SiPostgresql,           color: '#4169E1' },
  { name: 'MySQL',      icon: SiMysql,               color: '#4479A1' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.45, delay },
});

function Card({ children, className = '', glow }: { children: React.ReactNode; className?: string; glow?: string }) {
  return (
    <div
      className={`rounded-2xl border border-white/[0.07] bg-white/[0.03] overflow-hidden ${className}`}
      style={glow ? { boxShadow: `inset 0 0 60px ${glow}08, 0 0 0 1px ${glow}12` } : undefined}
    >
      {children}
    </div>
  );
}

export function Work() {
  const { t } = useLang();
  const { journey } = t;

  return (
    <section id="work" className="py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-8">

        {/* Section label */}
        <motion.div className="mb-10" {...fade(0)}>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">// 01</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{journey.title}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* About card */}
          <motion.div className="md:col-span-2" {...fade(0.04)}>
            <Card className="p-6 h-full" glow="#3B9EF7">
              <div className="flex gap-5 h-full">
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0">
                  <img src="/images/avatar.png" alt="Carlos" className="w-full h-full object-cover grayscale" />
                </div>
                <div className="space-y-2.5">
                  <div>
                    <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-0.5">About</p>
                    <h3 className="font-bold text-base leading-snug">Carlos Eduardo Corrêa</h3>
                    <p className="text-xs text-muted-foreground font-mono">@caducrs</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Full Stack Developer em Mato Grosso, Brasil. Construo sistemas corporativos
                    robustos com C#/.NET e interfaces modernas com React.
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" /> Mato Grosso · Remote friendly
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Metrics */}
          <motion.div className="grid grid-rows-2 gap-4" {...fade(0.08)}>
            {[
              { value: '1+', label: 'Anos\nExperiência', color: '#3B9EF7' },
              { value: '10+', label: 'Projetos\nEntregues', color: '#b78bff' },
            ].map((m) => (
              <Card key={m.value} className="p-5 flex flex-col" glow={m.color}>
                <span className="text-3xl font-bold font-mono leading-none" style={{ color: m.color }}>{m.value}</span>
                <span className="text-[9px] uppercase tracking-widest text-muted-foreground whitespace-pre-line leading-tight mt-2">{m.label}</span>
              </Card>
            ))}
          </motion.div>

          {/* Stack */}
          <motion.div className="md:col-span-3" {...fade(0.12)}>
            <Card className="p-5">
              <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Stack</p>
              <div className="flex flex-wrap gap-2.5">
                {STACK.map((s) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.name}
                      whileHover={{ scale: 1.12, y: -2 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                      className="group flex flex-col items-center gap-1.5 p-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.14] hover:bg-white/[0.05] transition-all cursor-default w-[68px]"
                    >
                      <Icon
                        className="text-2xl text-muted-foreground/60"
                        onMouseEnter={(e) => { (e.currentTarget as unknown as SVGElement).style.color = s.color; }}
                        onMouseLeave={(e) => { (e.currentTarget as unknown as SVGElement).style.color = ''; }}
                      />
                      <span className="text-[9px] font-mono text-center text-muted-foreground/50 leading-tight">{s.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </motion.div>

          {/* Experience */}
          <motion.div className="md:col-span-3" {...fade(0.16)}>
            <Card className="p-6" glow="#b78bff">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-3.5 h-3.5 text-muted-foreground" />
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Experience</p>
              </div>
              {journey.experiences.map((exp, i) => (
                <div key={i} className="flex flex-col sm:flex-row gap-4 sm:items-start">
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-sm">{exp.role}</h3>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-white/[0.08] text-muted-foreground">{exp.type}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.tech.map((tech) => (
                        <span key={tech} className="font-mono text-[10px] px-2 py-0.5 rounded-md border border-white/[0.07] bg-white/[0.03] text-muted-foreground">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#3B9EF7] bg-[#3B9EF720] border border-[#3B9EF730] px-3 py-1 rounded-full h-fit shrink-0">
                    {exp.period}
                  </span>
                </div>
              ))}
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
