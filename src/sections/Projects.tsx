import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { useLang } from '@/i18n/LangContext';

const PROJECTS = [
  {
    title: 'CodeMind',
    description:
      'Análise inteligente de repositórios que transforma histórico de código — commits, PRs e issues — em insights sobre evolução e decisões técnicas.',
    image: '/images/project-codemind.jpg',
    tags: ['C#', 'ASP.NET Web API', 'Azure OpenAI', 'LLMs'],
    links: { live: null, github: 'https://github.com/caducrs/CodeMind' },
    accent: 'hsl(270,70%,60%)',
    featured: true,
  },
  {
    title: 'DevMetrics',
    description:
      'Dashboard analítico para monitorar commits, produtividade e métricas de qualidade de código com backend em Java.',
    image: '/images/project-devmetrics.png',
    tags: ['React', 'Java', 'PostgreSQL'],
    links: { live: null, github: null },
    accent: 'hsl(160,70%,45%)',
    featured: false,
  },
  {
    title: 'Next — Agência Digital',
    description:
      'Landing page de agência de marketing com HTML, CSS e JavaScript puro. Foco em layout moderno e responsividade.',
    image: '/images/nextfoto.png',
    tags: ['HTML', 'CSS', 'JavaScript', 'Mobile First'],
    links: {
      live: 'https://caducrs.github.io/nextt_html/',
      github: 'https://github.com/caducrs/nextt_html',
    },
    accent: 'hsl(211,100%,55%)',
    featured: false,
  },
];

export function Projects() {
  const { t } = useLang();
  const { projects } = t;

  return (
    <section id="projects" className="py-16 md:py-24 relative">
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-[hsl(270_70%_60%/0.06)] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-8">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
            // 03
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{projects.title}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.03] overflow-hidden hover:border-white/[0.14] transition-all duration-300"
              style={{
                boxShadow: `inset 0 0 80px ${project.accent}06`,
              }}
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden bg-black/30">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(135deg, ${project.accent}15, transparent)` }}
                />

                {/* Link icons */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="p-2 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-white/80 hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={projects.live}
                      className="p-2 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-white/80 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-4 h-4 text-muted-foreground/40 group-hover:text-muted-foreground shrink-0 mt-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-grow mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[9px] px-2 py-0.5 rounded-full border border-white/[0.07] bg-white/[0.03] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom accent line */}
              <div
                className="h-px w-0 group-hover:w-full transition-all duration-500 mt-auto"
                style={{ background: `linear-gradient(90deg, ${project.accent}60, transparent)` }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
