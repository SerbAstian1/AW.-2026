import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col items-center text-center">
          {/* Meta info */}
          <div 
            className={`flex items-center gap-4 mb-8 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="text-xs sm:text-sm font-mono text-muted-foreground tracking-widest uppercase">
              Based in Lagos, Nigeria
            </span>
            <span className="w-1 h-1 rounded-full bg-orange" />
            <span className="text-xs sm:text-sm font-mono text-muted-foreground tracking-widest uppercase">
              Portfolio 2026
            </span>
          </div>

          {/* Main heading */}
          <h1 
            className={`font-heading font-bold text-foreground uppercase tracking-tighter transition-all duration-1000 delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ fontSize: 'clamp(3rem, 15vw, 12rem)', lineHeight: 0.9 }}
          >
            Akagha Wisdom
          </h1>

          {/* Subheading */}
          <p 
            className={`mt-4 text-orange font-heading text-lg sm:text-xl md:text-2xl tracking-[0.3em] uppercase transition-all duration-1000 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Creative Designer
          </p>

          {/* Portrait image */}
          <div 
            className={`relative mt-12 mb-16 transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="relative w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 overflow-hidden">
              <div className="absolute inset-0 bg-orange/20 mix-blend-overlay z-10" />
              <img
                src="/images/profile-2.jpg"
                alt="Akagha Wisdom - Creative Designer"
                className="w-full h-full object-cover grayscale contrast-125"
              />
              {/* Orange accent border */}
              <div className="absolute -bottom-2 -right-2 w-full h-full border-2 border-orange -z-10" />
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={scrollToContact}
            className={`group relative px-8 py-4 bg-orange text-white font-heading font-medium text-sm tracking-wider uppercase overflow-hidden transition-all duration-500 hover:shadow-glow ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <span className="relative z-10 flex items-center gap-3">
              Start a Project
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
            </span>
            <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            <span className="absolute inset-0 flex items-center justify-center gap-3 text-black font-heading font-medium text-sm tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Start a Project
              <ArrowDown className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

