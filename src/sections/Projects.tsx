import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const PROJECTS = [
{
  title: "CodeMind",
  description: "Sistema de análise inteligente de repositórios que transforma histórico de código (commits, PRs e issues) em insights sobre evolução, decisões e possíveis problemas.",  image: "/images/project-codemind.jpg",
  tags: ["C#", "ASP.NET Web API", "Azure OpenAI","LLMs", ],
  links: {
    live: "#",
    github: "https://github.com/caducrs/CodeMind"
  }
},
{
  title: "Next - Agência Digital",
  description: "Landing page de apresentação para uma agência de marketing digital, desenvolvida como desafio utilizando HTML, CSS e JavaScript puro, com foco em layout moderno, responsividade e performance.",
  image: "/images/nextfoto.png",
  tags: ["HTML", "CSS", "JavaScript", "Mobile First"],
  links: {
    live: "https://caducrs.github.io/nextt_html/",
    github: "https://github.com/caducrs/nextt_html"
  }
},
 {
  title: "DevMetrics",
  description: "Dashboard analítico para desenvolvedores monitorarem commits, produtividade e métricas de qualidade de código. Desenvolvido com backend em Java para processamento de dados e APIs de suporte ao dashboard.",
  image: "/images/project-devmetrics.png",
  tags: ["React", "Java", "PostgreSQL"],
  links: {
    live: "#",
    github: "#"
  }
}
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Projetos em Destaque</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {PROJECTS.map((project, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="overflow-hidden h-full border-border/50 hover:border-primary/50 transition-colors duration-300 group bg-card hover:shadow-2xl hover:shadow-primary/5">
                <div className="relative overflow-hidden aspect-video">
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors z-10 duration-300" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                    <a href={project.links.github} className="bg-background/80 backdrop-blur text-foreground p-2 rounded-full hover:text-primary hover:bg-background transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href={project.links.live} className="bg-background/80 backdrop-blur text-foreground p-2 rounded-full hover:text-primary hover:bg-background transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <CardContent className="p-6 flex flex-col h-[calc(100%-auto)]">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-secondary/50 font-mono text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
