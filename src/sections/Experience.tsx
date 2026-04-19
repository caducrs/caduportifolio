import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    role: "Analista Desenvolvedor",
    company: "Agenda Assessoria (Hibrido)",
    period: "2025 – Presente",
    description: "Atuo na Fábrica de Software da CODES como Analista Desenvolvedor, integrando os ecossistemas de Novos Requisitos (NR) e Incidentes (BUG). Sou responsável por analisar demandas, propor soluções técnicas e implementar melhorias contínuas em sistemas corporativos.",
    tech: ["C#", "SQL Server", ".NET", "Code Review", "AWS"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div 
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Experiência Profissional</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="relative border-l border-border/50 ml-3 md:ml-6 space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <motion.div 
              key={index}
              className="relative pl-8 md:pl-12"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Timeline Dot */}
              <div className="absolute w-4 h-4 rounded-full bg-background border-2 border-primary -left-[9px] top-1.5 shadow-[0_0_10px_rgba(0,123,255,0.5)]"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                  {exp.period}
                </span>
              </div>
              
              <div className="text-lg font-medium text-muted-foreground mb-4">
                {exp.company}
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                {exp.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech) => (
                  <span key={tech} className="text-xs font-mono text-muted-foreground border border-border px-2 py-1 rounded-md bg-background/50">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
