import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Hero } from '@/sections/Hero';
import { Projects, Lightbox } from '@/sections/Projects';
import { Services } from '@/sections/Services';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Navigation } from '@/sections/Navigation';
import { Footer } from '@/sections/Footer';
import { useLightbox } from '@/hooks/useLightbox';
import { projects } from '@/data/projects';
import './App.css';

function App() {
  const {
    isOpen,
    currentProject,
    currentIndex,
    openLightbox,
    closeLightbox,
    nextImage,
    prevImage,
  } = useLightbox();

  // Update current project when index changes
  useEffect(() => {
    if (isOpen && projects[currentIndex]) {
      // The lightbox will re-render with the new project
    }
  }, [currentIndex, isOpen]);

  // Get the current project based on index
  const displayedProject = projects[currentIndex] || currentProject;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main>
        <Hero />
        <Projects onProjectClick={openLightbox} />
        <Services />
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Lightbox */}
      <Lightbox
        isOpen={isOpen}
        project={displayedProject}
        currentIndex={currentIndex}
        totalProjects={projects.length}
        onClose={closeLightbox}
        onNext={() => nextImage(projects.length)}
        onPrev={() => prevImage(projects.length)}
      />

      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
}

export default App;
