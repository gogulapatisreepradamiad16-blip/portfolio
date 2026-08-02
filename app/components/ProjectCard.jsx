'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, onSelect }) {
  return (
    <motion.article 
      whileHover={{ y: -6 }}
      onClick={() => onSelect(project)}
      className="bg-white border border-cream-200 rounded-xl overflow-hidden cursor-pointer flex flex-col transition-all duration-300 hover:shadow-xl hover:border-terracotta/40 group"
    >
      <div className="h-56 bg-cream-100 flex items-center justify-center font-heading font-medium text-charcoal-muted relative overflow-hidden">
        <span>{project.subtitle}</span>
        <div className="absolute inset-0 bg-terracotta/90 text-white flex items-center justify-center font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 gap-1">
          Explore Case Study <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex gap-2 mb-3 flex-wrap">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs bg-cream-100 text-charcoal-muted px-2.5 py-1 rounded-md font-medium">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-heading text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-sm text-charcoal-muted mb-6">{project.summary}</p>
        <span className="mt-auto font-semibold text-sm text-terracotta flex items-center gap-1">
          View Case Study <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </motion.article>
  );
}