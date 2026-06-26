import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Mail, MapPin, Send, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLang } from '@/i18n/LangContext';

const PROJECTS = [
  {
    title: 'CodeMind',
    description: 'Análise inteligente de repositórios — transforma commits, PRs e issues em insights sobre evolução técnica.',
    image: '/images/project-codemind.jpg',
    tags: ['C#', 'ASP.NET', 'Azure OpenAI', 'LLMs'],
    links: { live: null, github: 'https://github.com/caducrs/CodeMind' },
    accent: '#b78bff',
  },
  {
    title: 'DevMetrics',
    description: 'Dashboard analítico para monitorar commits e qualidade de código com backend Java.',
    image: '/images/project-devmetrics.png',
    tags: ['React', 'Java', 'PostgreSQL'],
    links: { live: null, github: null },
    accent: '#6aaf7a',
  },
  {
    title: 'Next — Agência',
    description: 'Landing page de agência digital com HTML/CSS/JS puro, mobile first.',
    image: '/images/nextfoto.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: { live: 'https://caducrs.github.io/nextt_html/', github: 'https://github.com/caducrs/nextt_html' },
    accent: '#3B9EF7',
  },
];

const SOCIAL = [
  { icon: Github,   href: 'https://github.com/caducrs',          label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/caducrs/', label: 'LinkedIn' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.45, delay },
});

export function ProjectsContact() {
  const { t } = useLang();
  const { projects, contact } = t;

  return (
    <section id="projects-contact" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[hsl(211_100%_50%/0.06)] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-8 relative z-10 space-y-16">

        {/* ── Projects ───────────────────────────────── */}
        <div>
          <motion.div className="mb-8" {...fade(0)}>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">// 02</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{projects.title}</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            {PROJECTS.map((p, i) => (
              <motion.article
                key={i}
                {...fade(0.06 + i * 0.06)}
                className="group flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.03] overflow-hidden hover:border-white/[0.14] transition-all duration-300"
                style={{ boxShadow: `inset 0 0 60px ${p.accent}06` }}
              >
                <div className="relative aspect-video bg-black/30 overflow-hidden">
                  <img
                    src={p.image} alt={p.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    {p.links.github && (
                      <a href={p.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                        className="p-1.5 rounded-lg bg-black/70 backdrop-blur-sm border border-white/10 text-white/80 hover:text-white">
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {p.links.live && (
                      <a href={p.links.live} target="_blank" rel="noopener noreferrer" aria-label="Live"
                        className="p-1.5 rounded-lg bg-black/70 backdrop-blur-sm border border-white/10 text-white/80 hover:text-white">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex flex-col flex-grow p-4">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-sm group-hover:text-white transition-colors">{p.title}</h3>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/30 group-hover:text-muted-foreground shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed flex-grow mb-3">{p.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {p.tags.map((tag) => (
                      <span key={tag} className="font-mono text-[9px] px-1.5 py-0.5 rounded-full border border-white/[0.07] bg-white/[0.03] text-muted-foreground">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="h-px w-0 group-hover:w-full transition-all duration-500" style={{ background: `linear-gradient(90deg, ${p.accent}70, transparent)` }} />
              </motion.article>
            ))}
          </div>
        </div>

        {/* ── Contact ────────────────────────────────── */}
        <div>
          <motion.div className="mb-8" {...fade(0)}>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">// 03</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{contact.title}</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-md">{contact.subtitle}</p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-4">
            {/* Info */}
            <motion.div className="lg:col-span-2 space-y-3" {...fade(0.06)}>
              {[
                { icon: Mail,    label: contact.email_label,    value: 'caducrs1@gmail.com', note: contact.email_response,  href: 'mailto:caducrs1@gmail.com' },
                { icon: MapPin,  label: contact.location_label, value: contact.location_value, note: contact.location_note, href: null },
              ].map(({ icon: Icon, label, value, note, href }) => (
                <div key={label} className="flex items-start gap-3 p-4 rounded-xl border border-white/[0.07] bg-white/[0.03]">
                  <div className="w-8 h-8 rounded-lg bg-[hsl(211_100%_50%/0.1)] border border-[hsl(211_100%_50%/0.18)] flex items-center justify-center text-[hsl(211_100%_65%)] shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-muted-foreground uppercase tracking-wider mb-0.5">{label}</p>
                    {href
                      ? <a href={href} className="text-sm font-medium hover:text-[hsl(211_100%_65%)] transition-colors">{value}</a>
                      : <p className="text-sm font-medium">{value}</p>
                    }
                    <p className="text-[10px] text-muted-foreground/50 mt-0.5">{note}</p>
                  </div>
                </div>
              ))}
              <div className="flex gap-2">
                {SOCIAL.map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] text-muted-foreground hover:text-foreground hover:border-white/[0.16] hover:bg-white/[0.06] transition-all text-xs font-mono">
                    <Icon className="w-3.5 h-3.5" />{label}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div className="lg:col-span-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5" {...fade(0.1)}>
              <form className="space-y-3.5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{contact.form.name}</Label>
                    <Input id="name" placeholder={contact.form.name_placeholder} className="bg-white/[0.03] border-white/[0.08] h-9 text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{contact.form.email}</Label>
                    <Input id="email" type="email" placeholder={contact.form.email_placeholder} className="bg-white/[0.03] border-white/[0.08] h-9 text-sm" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="subject" className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{contact.form.subject}</Label>
                  <Input id="subject" placeholder={contact.form.subject_placeholder} className="bg-white/[0.03] border-white/[0.08] h-9 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{contact.form.message}</Label>
                  <Textarea id="message" placeholder={contact.form.message_placeholder} className="min-h-[110px] bg-white/[0.03] border-white/[0.08] text-sm resize-none" />
                </div>
                <button type="submit"
                  className="w-full h-10 flex items-center justify-center gap-2 rounded-xl bg-[hsl(211_100%_50%)] text-white font-semibold text-sm hover:bg-[hsl(211_100%_45%)] transition-colors"
                  style={{ boxShadow: '0 0 20px hsl(211 100% 50% / 0.3)' }}
                >
                  {contact.form.submit} <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
