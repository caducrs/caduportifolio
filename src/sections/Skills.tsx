import React from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,SiPostgresql, SiMongodb, SiGit, SiDocker, SiKubernetes, SiGitlab,  SiPhp, SiLaravel} from 'react-icons/si';
import { FaAws } from 'react-icons/fa'
import { SiMysql } from "react-icons/si";
import { PiFileCSharpDuotone } from "react-icons/pi";
import { IoLogoIonic } from "react-icons/io";
import { SiGithubactions } from "react-icons/si";
import { FaGolang } from "react-icons/fa6";
import { DiMsqlServer } from "react-icons/di";
import { FaJava } from "react-icons/fa";
import { RiSupabaseFill } from "react-icons/ri";


const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Ionic", icon: IoLogoIonic, color: "#3880FF" },

    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "C#", icon: PiFileCSharpDuotone, color: "#512BD4" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
      { name: "Java", icon: FaJava, color: "#007396" },
      { name: "Golang", icon: FaGolang, color: "#00ADD8" },

    ]
  },
  {
    title: "Database",
    skills: [
      { name: "SQL Server", icon: DiMsqlServer, color: "#CC2927" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Supabase", icon: RiSupabaseFill, color: "#3ECF8E" },

    ]
  },
  {
    title: "Tools & DevOps",
    skills: [
      { name: "GitLab", icon: SiGitlab, color: "#FC6D26" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
      { name: "CI/CD", icon: SiGithubactions, color: "#2088FF" },
      { name: "AWS", icon: FaAws, color: "#FF9900" },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="mb-12 md:mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Habilidades & Tecnologias</h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="bg-card border border-border/50 rounded-2xl p-8 hover:border-primary/30 transition-colors"
            >
              <h3 className="text-xl font-bold mb-6 font-mono text-muted-foreground">{category.title}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {category.skills.map((skill, skillIdx) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div 
                      key={skill.name}
                      className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl hover:bg-muted/50 transition-colors group cursor-default"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <Icon className="text-4xl text-muted-foreground group-hover:text-primary transition-colors" style={{ '--hover-color': skill.color } as any} />
                      <span className="text-sm font-medium text-center">{skill.name}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
