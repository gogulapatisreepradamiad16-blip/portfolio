'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-md">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-y-auto p-8 relative shadow-2xl"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-cream-100 rounded-full hover:bg-terracotta hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-terracotta font-bold">
              {project.tags.join(" • ")}
            </span>
            <h2 className="font-heading text-3xl font-bold mt-2 mb-4">{project.title}</h2>
            <p className="text-lg text-charcoal-muted leading-relaxed">{project.overview}</p>
          </div>

          <div className="my-8 p-6 bg-cream-100 rounded-xl border border-cream-200 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h4 className="font-heading font-bold text-lg">Interactive Publication</h4>
              <p className="text-sm text-charcoal-muted">Launch the high-resolution flipbook documentation.</p>
            </div>
            <a 
              href={project.flipbookUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-terracotta hover:bg-terracotta-dark text-white font-semibold px-6 py-3 rounded-lg flex items-center gap-2 transition-transform hover:-translate-y-0.5"
            >
              Open Interactive Flipbook <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}