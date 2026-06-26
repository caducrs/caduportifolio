import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/sections/Hero';
import { NeuralMap } from '@/sections/NeuralMap';
import { Work } from '@/sections/Work';
import { ProjectsContact } from '@/sections/ProjectsContact';
import { Footer } from '@/sections/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-[hsl(211_100%_50%/0.25)]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <NeuralMap />
        <Work />
        <ProjectsContact />
      </main>
      <Footer />
    </div>
  );
}
