import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { projects } from '@/data/projects';
import type { Project } from '@/types';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectsProps {
  onProjectClick: (project: Project, index: number) => void;
}

export function Projects({ onProjectClick }: ProjectsProps) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-background">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div 
          ref={titleRef}
          className={`mb-16 sm:mb-24 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-orange font-mono text-sm tracking-widest uppercase mb-4 block">
            Selected Work
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground font-bold">
            Projects
          </h2>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index}
              onClick={() => onProjectClick(project, index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: () => void;
}

function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1, rootMargin: '50px' });

  return (
    <div
      ref={ref}
      className={`group cursor-pointer transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onClick={onClick}
    >
      {/* Image container with reveal effect */}
      <div className="relative overflow-hidden aspect-square mb-4">
        {/* Orange mask for reveal */}
        <div 
          className={`absolute inset-0 bg-orange z-10 transition-transform duration-700 origin-right ${
            isVisible ? 'scale-x-0' : 'scale-x-100'
          }`}
          style={{ transitionDelay: `${index * 100 + 200}ms` }}
        />
        
        {/* Image */}
        <div className="w-full h-full image-hover-zoom">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="text-white font-heading text-sm tracking-wider uppercase">
            View Project
          </span>
        </div>
      </div>

      {/* Project info */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-heading text-lg sm:text-xl text-foreground font-medium group-hover:translate-x-2 transition-transform duration-300">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            {project.category}
          </p>
        </div>
        <span className="text-orange font-mono text-xs">
          0{index + 1}
        </span>
      </div>
    </div>
  );
}

interface LightboxProps {
  isOpen: boolean;
  project: Project | null;
  currentIndex: number;
  totalProjects: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function Lightbox({ 
  isOpen, 
  project, 
  currentIndex, 
  totalProjects,
  onClose, 
  onNext, 
  onPrev 
}: LightboxProps) {
  if (!isOpen || !project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/95 lightbox-overlay" />
      
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 p-2 text-white/70 hover:text-white transition-colors"
      >
        <X className="w-8 h-8" />
      </button>

      {/* Navigation buttons */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 sm:left-8 z-50 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 sm:right-8 z-50 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Content */}
      <div 
        className="relative z-10 max-w-5xl max-h-[85vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={project.image}
          alt={project.title}
          className="max-w-full max-h-[70vh] object-contain"
        />
        
        {/* Project info */}
        <div className="mt-6 text-center">
          <h3 className="font-heading text-2xl sm:text-3xl text-white font-bold">
            {project.title}
          </h3>
          <p className="text-orange font-mono text-sm mt-2 uppercase tracking-wider">
            {project.category}
          </p>
          {project.description && (
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
              {project.description}
            </p>
          )}
        </div>

        {/* Counter */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-12 text-white/50 font-mono text-sm">
          {currentIndex + 1} / {totalProjects}
        </div>
      </div>
    </div>
  );
}
