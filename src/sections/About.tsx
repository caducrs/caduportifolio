import React from 'react';
import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="journey" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Sobre mim</h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-muted-foreground text-lg leading-relaxed"
          >
        <p>
       Olá! Sou Carlos (caducrs), Desenvolvedor Full Stack. Gosto de criar aplicações web modernas, funcionais e bem estruturadas.
</p>

<p>
  Trabalho principalmente com <strong> C#, SQL Server, React, e TypeScript</strong>. Tenho foco em construir interfaces responsivas no frontend e APIs bem organizadas no backend.
</p>

<p>
  No meu tempo livre, gosto de aprender novas tecnologias e melhorar minhas habilidades como desenvolvedor, sempre buscando evoluir em boas práticas e performance.
</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 max-w-md mx-auto group">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10" />
              <img 
                src="../images/avatar.png" 
                alt="Carlos Corrêa (Caducrs) - Full Stack Developer" 
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            
            {/* Stats */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border p-6 rounded-xl shadow-xl backdrop-blur-xl">
              <div className="flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-primary">1+</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Anos de<br/>Experiência</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">10+</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Projetos<br/>Entregues</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
