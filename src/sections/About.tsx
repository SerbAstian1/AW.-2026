import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Award, Users, Briefcase, Coffee } from 'lucide-react';

const stats = [
  { icon: Briefcase, value: '5+', label: 'Years Experience' },
  { icon: Users, value: '50+', label: 'Happy Clients' },
  { icon: Award, value: '120+', label: 'Projects Done' },
  { icon: Coffee, value: '∞', label: 'Cups of Coffee' },
];

export function About() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-background">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div 
          ref={sectionRef}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ${
            sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Text content */}
          <div className="order-2 lg:order-1">
            <span className="text-orange font-mono text-sm tracking-widest uppercase mb-4 block">
              Get to Know Me
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-foreground font-bold mb-8">
              About Me
            </h2>

            {/* Bio text with line reveal */}
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p 
                className={`transition-all duration-700 delay-100 ${
                  sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                I’m a graphic designer and visual storyteller based in Lagos, Nigeria, 
                with over five years of experience crafting bold typography and striking 
                imagery that help artists and brands find their authentic voice.
              </p>
              <p 
                className={`transition-all duration-700 delay-200 ${
                  sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                My work blends timeless design principles with contemporary digital trends 
                across album covers, brand identities, and editorial projects. I’ve had the 
                privilege of partnering with notable clients such as Jutech — a multi-disciplinary 
                construction company, where I developed their full brand identity; 
                REDMUR Digitals — an e-company connecting brands with wider audiences through strategic marketing; 
                and talented musicians Lawly Cho and Feychi, with whom I’ve collaborated closely on multiple projects, 
                creating memorable visual experiences for their music.
              </p>
              <p 
                className={`transition-all duration-700 delay-300 ${
                  sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                Passionate about music and visual culture, I create designs that don’t just look good 
                — they connect emotionally, inspire, and leave a lasting cultural impact. 
                I collaborate with visionary clients worldwide who value creativity, precision, 
                and work that truly resonates.
              </p>
            </div>

            {/* Stats */}
            <div 
              className={`grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 transition-all duration-700 delay-400 ${
                sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <stat.icon className="w-6 h-6 text-orange mb-2 mx-auto sm:mx-0" />
                  <div className="font-heading text-2xl sm:text-3xl text-foreground font-bold">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div 
            ref={imageRef}
            className={`order-1 lg:order-2 transition-all duration-1000 ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative overflow-hidden">
                <img
                  src="/images/profile-1.jpg"
                  alt="Akagha at work"
                  className="w-full aspect-[4/5] object-cover"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-orange -z-10" />
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-orange/10 -z-10" />
              
              {/* Experience badge */}
              <div className="absolute bottom-6 right-6 bg-orange px-4 py-3">
                <span className="font-heading text-white text-sm font-medium">
                  5+ Years Exp.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
