import { Instagram, X, Phone, Layers, Music, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-16 sm:py-24 bg-background border-t border-border">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & copyright */}
          <div className="text-center md:text-left">
            <span className="font-heading text-2xl text-foreground font-bold">
              AW.
            </span>
            <p className="text-muted-foreground text-sm mt-2">
              © 2026 Akagha Wisdom. All rights reserved.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a 
              href="https://wa.me/+2347039517283" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
              aria-label="WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a 
              href="https://www.instagram.com/serb.psd" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="https://x.com/serbmecha" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
              aria-label="X"
            >
              <X className="w-4 h-4" />
            </a>
            <a 
              href="https://www.behance.net/serbastian" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
              aria-label="Behance"
            >
              <Layers className="w-4 h-4" />
            </a>
            <a 
              href="https://www.tiktok.com/@serb_astian" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
              aria-label="TikTok"
            >
              <Music className="w-4 h-4" />
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-muted-foreground hover:text-orange transition-colors"
          >
            <span className="font-mono text-sm uppercase tracking-wider">Back to Top</span>
            <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>

        {/* Bottom text */}
        <div className="mt-12 pt-8 border-t border-border/50 text-center">
          <p className="text-muted-foreground text-xs">
            Designed & Built with passion in Lagos, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
