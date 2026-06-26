import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/i18n/LangContext';

interface Cluster {
  id: string;
  labelPt: string;
  labelEn: string;
  href: string;
  cx: number;
  cy: number;
  r: number;
  color: string;
}

const CLUSTERS: Cluster[] = [
  { id: 'work',     labelPt: 'Jornada',  labelEn: 'Journey',  href: '#work',    cx: 200, cy: 130, r: 54, color: '#3B9EF7' },
  { id: 'projects-contact', labelPt: 'Projetos', labelEn: 'Projects', href: '#projects-contact', cx: 390, cy: 100, r: 46, color: '#b78bff' },
  { id: 'work2',    labelPt: 'Stack',    labelEn: 'Stack',    href: '#work',    cx: 460, cy: 230, r: 42, color: '#6aaf7a' },
  { id: 'contact',  labelPt: 'Contato',  labelEn: 'Contact',  href: '#projects-contact', cx: 270, cy: 270, r: 40, color: '#f5c06b' },
];

const EDGES: [string, string][] = [
  ['work', 'projects-contact'],
  ['work', 'work2'],
  ['work2', 'projects-contact'],
  ['work', 'contact'],
  ['contact', 'projects-contact'],
];

// Floating particle
interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
}

function useParticles(count = 28, w = 600, h = 360) {
  const [particles, setParticles] = useState<Particle[]>(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 1 + Math.random() * 1.5,
      opacity: 0.15 + Math.random() * 0.25,
    })),
  );

  const rafRef = useRef<number>(0);

  useEffect(() => {
    const tick = () => {
      setParticles((prev) =>
        prev.map((p) => {
          let nx = p.x + p.vx;
          let ny = p.y + p.vy;
          if (nx < 0 || nx > w) { nx = Math.max(0, Math.min(w, nx)); p = { ...p, vx: -p.vx }; }
          if (ny < 0 || ny > h) { ny = Math.max(0, Math.min(h, ny)); p = { ...p, vy: -p.vy }; }
          return { ...p, x: nx, y: ny };
        }),
      );
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [w, h]);

  return particles;
}

export function NeuralMap() {
  const { lang } = useLang();
  const [hovered, setHovered] = useState<string | null>(null);
  const particles = useParticles(28, 600, 360);

  const label = (c: Cluster) => lang === 'pt' ? c.labelPt : c.labelEn;

  const scrollTo = useCallback((href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const getCluster = (id: string) => CLUSTERS.find((c) => c.id === id)!;

  return (
    <section
      id="neural-map"
      className="relative py-10 md:py-14 overflow-hidden"
      aria-label="Neural Map — navegação interativa"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,hsl(211_100%_50%/0.07)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-8">
        <motion.p
          className="text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/50 mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {lang === 'pt' ? '— clique para navegar —' : '— click to navigate —'}
        </motion.p>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <svg
            viewBox="0 0 600 360"
            className="w-full max-w-2xl"
            role="navigation"
            aria-label="Mapa de seções"
          >
            {/* Particles */}
            {particles.map((p) => (
              <circle
                key={p.id}
                cx={p.x}
                cy={p.y}
                r={p.r}
                fill="hsl(211 100% 70%)"
                opacity={p.opacity}
              />
            ))}

            {/* Particle connections (close ones) */}
            {particles.map((a, i) =>
              particles.slice(i + 1).map((b) => {
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist > 80) return null;
                return (
                  <line
                    key={`${a.id}-${b.id}`}
                    x1={a.x} y1={a.y}
                    x2={b.x} y2={b.y}
                    stroke="hsl(211 100% 70%)"
                    strokeWidth="0.4"
                    opacity={(1 - dist / 80) * 0.15}
                  />
                );
              }),
            )}

            {/* Cluster edges */}
            {EDGES.map(([aId, bId]) => {
              const a = getCluster(aId);
              const b = getCluster(bId);
              if (!a || !b || a === b) return null;
              const active = hovered === aId || hovered === bId;
              return (
                <motion.line
                  key={`${aId}-${bId}`}
                  x1={a.cx} y1={a.cy}
                  x2={b.cx} y2={b.cy}
                  stroke={active ? a.color : 'hsl(0 0% 55%)'}
                  strokeWidth={active ? 1.5 : 0.6}
                  opacity={active ? 0.6 : 0.2}
                  animate={{ opacity: active ? 0.6 : 0.2 }}
                  transition={{ duration: 0.2 }}
                />
              );
            })}

            {/* Clusters */}
            {CLUSTERS.filter((c, i, arr) => arr.findIndex(x => x.cx === c.cx && c.cy === c.cy) === i).map((c) => {
              const isHov = hovered === c.id;
              return (
                <g
                  key={c.id}
                  style={{ cursor: 'pointer' }}
                  role="link"
                  aria-label={label(c)}
                  tabIndex={0}
                  onClick={() => scrollTo(c.href)}
                  onKeyDown={(e) => e.key === 'Enter' && scrollTo(c.href)}
                  onMouseEnter={() => setHovered(c.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(c.id)}
                  onBlur={() => setHovered(null)}
                >
                  {/* Outer pulse ring */}
                  <motion.circle
                    cx={c.cx} cy={c.cy}
                    r={c.r + (isHov ? 18 : 10)}
                    fill="none"
                    stroke={c.color}
                    strokeWidth="1"
                    opacity={isHov ? 0.35 : 0.1}
                    animate={{ r: isHov ? c.r + 18 : c.r + 10, opacity: isHov ? 0.35 : 0.1 }}
                    transition={{ duration: 0.25 }}
                  />
                  {/* Inner glow fill */}
                  <motion.circle
                    cx={c.cx} cy={c.cy} r={c.r}
                    fill={isHov ? `${c.color}22` : `${c.color}0d`}
                    stroke={c.color}
                    strokeWidth={isHov ? 1.5 : 1}
                    animate={{ scale: isHov ? 1.1 : 1 }}
                    style={{ originX: `${c.cx}px`, originY: `${c.cy}px`, filter: isHov ? `drop-shadow(0 0 8px ${c.color})` : 'none' }}
                    transition={{ duration: 0.2 }}
                  />
                  {/* Label */}
                  <text
                    x={c.cx} y={c.cy + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="12"
                    fontWeight={isHov ? '700' : '500'}
                    fontFamily="'JetBrains Mono', monospace"
                    fill={isHov ? c.color : '#888'}
                    style={{ transition: 'fill 0.2s, font-weight 0.2s' }}
                  >
                    {label(c)}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
