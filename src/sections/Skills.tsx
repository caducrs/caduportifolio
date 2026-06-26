import React from 'react';
import { motion } from 'framer-motion';
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiPostgresql,
  SiMongodb, SiGit, SiDocker, SiKubernetes, SiGitlab, SiPhp, SiLaravel, SiMysql, SiGithubactions,
} from 'react-icons/si';
import { FaAws, FaJava } from 'react-icons/fa';
import { FaGolang } from 'react-icons/fa6';
import { PiFileCSharpDuotone } from 'react-icons/pi';
import { IoLogoIonic } from 'react-icons/io';
import { DiMsqlServer } from 'react-icons/di';
import { RiSupabaseFill } from 'react-icons/ri';
import { useLang } from '@/i18n/LangContext';

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'TailwindCSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Ionic', icon: IoLogoIonic, color: '#3880FF' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'C#', icon: PiFileCSharpDuotone, color: '#512BD4' },
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
      { name: 'Java', icon: FaJava, color: '#007396' },
      { name: 'Golang', icon: FaGolang, color: '#00ADD8' },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'SQL Server', icon: DiMsqlServer, color: '#CC2927' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Supabase', icon: RiSupabaseFill, color: '#3ECF8E' },
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'CI/CD', icon: SiGithubactions, color: '#2088FF' },
      { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
      { name: 'GitLab', icon: SiGitlab, color: '#FC6D26' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
    ],
  },
];

export function Skills() {
  const { t } = useLang();

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{t.skills.title}</h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-colors duration-300"
            >
              <h3 className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest mb-5">
                {category.title}
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-muted/50 transition-colors group cursor-default"
                      whileHover={{ scale: 1.08 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                    >
                      <Icon
                        className="text-3xl text-muted-foreground group-hover:scale-110 transition-all duration-200"
                        style={{ color: undefined }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as unknown as SVGElement).style.color = skill.color;
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as unknown as SVGElement).style.color = '';
                        }}
                      />
                      <span className="text-[10px] font-medium text-center text-muted-foreground leading-tight">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
