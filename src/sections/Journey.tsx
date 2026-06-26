import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/i18n/LangContext';

export function Journey() {
  const { t } = useLang();
  const { journey } = t;

  return (
    <section id="journey" className="py-16 md:py-24 relative">
      {/* Subtle side glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-[hsl(211_100%_50%/0.06)] rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-8">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
            // 01
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{journey.title}</h2>
        </motion.div>

        <div className="space-y-4 max-w-3xl">
          {journey.experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-[hsl(211_100%_50%/0.04)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-base font-bold">{exp.role}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5 flex items-center gap-2">
                      {exp.company}
                      <span className="font-mono text-[9px] border border-white/[0.08] px-1.5 py-0.5 rounded-full">
                        {exp.type}
                      </span>
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[hsl(211_100%_65%)] bg-[hsl(211_100%_50%/0.1)] border border-[hsl(211_100%_50%/0.2)] px-3 py-1 rounded-full shrink-0 h-fit">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2.5 py-1 rounded-md border border-white/[0.08] bg-white/[0.04] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
