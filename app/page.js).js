'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData, researchDomains } from './data/projects';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <a href="#" className="font-heading font-bold text-xl tracking-tight">Gogulapati Sreeprada</a>
          <nav className="flex gap-8 text-sm font-medium uppercase tracking-wider text-charcoal-muted">
            <a href="#projects" className="hover:text-terracotta transition-colors">Projects</a>
            <a href="#research" className="hover:text-terracotta transition-colors">Research</a>
            <a href="#journey" className="hover:text-terracotta transition-colors">Journey</a>
            <a href="#contact" className="hover:text-terracotta transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 min-h-[calc(100vh-80px)] flex flex-col justify-center py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-block bg-terracotta-soft text-terracotta border border-terracotta/20 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            PMRF Doctoral Scholar • IIT Hyderabad
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1] max-w-5xl mb-6">
            Practice-Based Design, Computational Craft & Human-Centred Product Innovation
          </h1>
          <p className="text-xl text-charcoal-muted max-w-3xl mb-12">
            Investigating computational scripts, vernacular craft wisdom, and spatial ergonomic systems.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-cream-200 max-w-3xl">
            <div>
              <div className="font-heading text-3xl font-bold text-terracotta">6+</div>
              <div className="text-xs uppercase tracking-wider text-charcoal-muted mt-1">Research Domains</div>
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-terracotta">PMRF</div>
              <div className="text-xs uppercase tracking-wider text-charcoal-muted mt-1">Prime Minister's Research Fellow</div>
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-terracotta">CEPT & IITH</div>
              <div className="text-xs uppercase tracking-wider text-charcoal-muted mt-1">Academic Foundations</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-24 scroll-mt-20">
        <div className="mb-12">
          <span className="text-xs uppercase tracking-widest text-terracotta font-bold block mb-2">Selected Portfolio</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold">Case Studies & Practice Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
          ))}
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="max-w-7xl mx-auto px-6 py-24 border-t border-cream-200 scroll-mt-20">
        <div className="mb-12">
          <span className="text-xs uppercase tracking-widest text-terracotta font-bold block mb-2">Scholarship</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold">Research Domains</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchDomains.map((domain, index) => (
            <div key={index} className="p-8 bg-white border border-cream-200 rounded-xl hover:border-terracotta transition-colors">
              <h3 className="font-heading text-xl font-bold mb-3">{domain.title}</h3>
              <p className="text-sm text-charcoal-muted leading-relaxed">{domain.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-charcoal text-white py-16 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex justify-between flex-wrap gap-8">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-2">Gogulapati Sreeprada</h3>
            <p className="text-stone-400">PMRF Doctoral Scholar • IIT Hyderabad</p>
          </div>
          <div className="space-y-2 text-sm text-stone-400">
            <p>Primary: <a href="mailto:gogulapati.sreeprada@alum.cept.ac.in" className="hover:text-white">gogulapati.sreeprada@alum.cept.ac.in</a></p>
            <p>Institutional: <a href="mailto:md20resch11001@iith.ac.in" className="hover:text-white">md20resch11001@iith.ac.in</a></p>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}