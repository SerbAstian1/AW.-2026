import { useState, useCallback } from 'react';
import type { Project } from '@/types';

export function useLightbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = useCallback((project: Project, index: number) => {
    setCurrentProject(project);
    setCurrentIndex(index);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, []);

  const nextImage = useCallback((totalProjects: number) => {
    setCurrentIndex((prev) => {
      const next = (prev + 1) % totalProjects;
      return next;
    });
  }, []);

  const prevImage = useCallback((totalProjects: number) => {
    setCurrentIndex((prev) => {
      const next = (prev - 1 + totalProjects) % totalProjects;
      return next;
    });
  }, []);

  return {
    isOpen,
    currentProject,
    currentIndex,
    openLightbox,
    closeLightbox,
    nextImage,
    prevImage,
  };
}
