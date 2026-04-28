import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { services } from '@/data/projects';
import { Send, Instagram, X, Phone, Layers, Music, Mail, Check } from 'lucide-react';
import type { ContactFormData } from '@/types';

export function Contact() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 });
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    service: '',
    tier: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedService = services.find(s => s.id === formData.service);
  const selectedTier = selectedService?.tiers.find(t => t.id === formData.tier);

  const handleServiceChange = (serviceId: 'branding' | 'album-cover') => {
    setFormData(prev => ({
      ...prev,
      service: serviceId,
      tier: '',
    }));
  };

  const handleTierSelect = (tierId: string) => {
    setFormData(prev => ({
      ...prev,
      tier: tierId,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const selectedService = services.find(s => s.id === formData.service);
  const selectedTier = selectedService?.tiers.find(t => t.id === formData.tier);

  const payload = {
    name: formData.name,
    email: formData.email,
    service: selectedService?.name || "",
    package: selectedTier?.name || "",
    price: selectedTier?.usdPrice || "",
    message: formData.message,
  };

  try {
    const response = await fetch("https://formspree.io/f/mdawdrwo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setIsSubmitted(true);

      setFormData({
        name: "",
        email: "",
        service: "",
        tier: "",
        message: "",
      });

      setTimeout(() => setIsSubmitted(false), 3000);
    } else {
      console.error("Form submission failed");
    }
  } catch (error) {
    console.error("Error submitting form:", error);
  }
};

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-background">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div 
          ref={titleRef}
          className={`text-center mb-16 sm:mb-24 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-orange font-mono text-sm tracking-widest uppercase mb-4 block">
            Get in Touch
          </span>
          <h2 
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground font-bold tracking-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Let's Work
            <br />
            <span className="text-orange">Together</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form */}
          <div className={`transition-all duration-700 delay-200 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-mono text-muted-foreground uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-transparent border-b border-border py-3 text-foreground focus:outline-none focus:border-orange transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-mono text-muted-foreground uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-transparent border-b border-border py-3 text-foreground focus:outline-none focus:border-orange transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="block text-sm font-mono text-muted-foreground uppercase tracking-wider mb-4">
                  Select Service
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleServiceChange('branding')}
                    className={`p-4 border text-left transition-all ${
                      formData.service === 'branding'
                        ? 'border-orange bg-orange/10'
                        : 'border-border hover:border-orange/50'
                    }`}
                  >
                    <span className={`font-heading text-lg ${
                      formData.service === 'branding' ? 'text-orange' : 'text-foreground'
                    }`}>
                      Branding
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleServiceChange('album-cover')}
                    className={`p-4 border text-left transition-all ${
                      formData.service === 'album-cover'
                        ? 'border-orange bg-orange/10'
                        : 'border-border hover:border-orange/50'
                    }`}
                  >
                    <span className={`font-heading text-lg ${
                      formData.service === 'album-cover' ? 'text-orange' : 'text-foreground'
                    }`}>
                      Album Cover
                    </span>
                  </button>
                </div>
              </div>

              {/* Tier Selection - Shows when service is selected */}
              {selectedService && (
                <div className={`transition-all duration-500 ${
                  selectedService ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <label className="block text-sm font-mono text-muted-foreground uppercase tracking-wider mb-4">
                    Select Package
                  </label>
                  <div className="space-y-3">
                    {selectedService.tiers.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => handleTierSelect(tier.id)}
                        className={`w-full p-4 border text-left transition-all flex items-center justify-between ${
                          formData.tier === tier.id
                            ? 'border-orange bg-orange/10'
                            : 'border-border hover:border-orange/50'
                        }`}
                      >
                        <div>
                          <span className={`font-heading font-medium ${
                            formData.tier === tier.id ? 'text-orange' : 'text-foreground'
                          }`}>
                            {tier.name}
                          </span>
                          <p className="text-muted-foreground text-sm mt-1">
                            {tier.description}
                          </p>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className={`font-heading text-2xl font-bold ${
                            formData.tier === tier.id ? 'text-orange' : 'text-foreground'
                          }`}>
                            {tier.usdPrice}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Message */}
              <div>
                <label className="block text-sm font-mono text-muted-foreground uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground focus:outline-none focus:border-orange transition-colors resize-none"
                  rows={4}
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitted}
                className={`group w-full sm:w-auto px-8 py-4 font-heading font-medium text-sm tracking-wider uppercase overflow-hidden transition-all duration-300 flex items-center justify-center gap-3 ${
                  isSubmitted 
                    ? 'bg-green-500 text-white' 
                    : 'bg-orange text-white hover:shadow-glow'
                }`}
              >
                {isSubmitted ? (
                  <>
                    <Check className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className={`space-y-12 transition-all duration-700 delay-300 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            {/* Selected package summary */}
            {selectedTier && (
              <div className="p-6 bg-card border border-orange/30">
                <h4 className="font-mono text-sm text-muted-foreground uppercase tracking-wider mb-4">
                  Selected Package
                </h4>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-heading text-2xl text-foreground">{selectedTier.name}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading text-3xl text-orange font-bold">{selectedTier.usdPrice}</span>
                  </div>
                </div>
                <ul className="space-y-2">
                  {selectedTier.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Check className="w-4 h-4 text-orange" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Contact details */}
            <div>
              <h4 className="font-mono text-sm text-muted-foreground uppercase tracking-wider mb-6">
                Contact Info
              </h4>
              <div className="space-y-4">
                <a 
                  href="mailto:akaghawisdom5@gmail.com" 
                  className="flex items-center gap-4 text-foreground hover:text-orange transition-colors group"
                >
                  <Mail className="w-5 h-5 text-muted-foreground group-hover:text-orange transition-colors" />
                  akaghawisdom5@gmail.com
                </a>
              </div>
            </div>

            {/* Social links */}
            <div>
              <h4 className="font-mono text-sm text-muted-foreground uppercase tracking-wider mb-6">
                Follow Me
              </h4>
                <div className="flex gap-4">
                <a
                  href="https://wa.me/+2347039517283"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/serb.psd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://x.com/serbmecha"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
                >
                  <X className="w-5 h-5" />
                </a>
                <a
                  href="https://www.behance.net/serbastian"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance"
                  className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
                >
                  <Layers className="w-5 h-5" />
                </a>
                <a
                  href="https://www.tiktok.com/@serb_astian"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-orange hover:border-orange transition-all"
                >
                  <Music className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Availability */}
            <div className="p-6 bg-card">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="font-heading text-foreground">Available for Work</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Currently accepting new projects. Response time: within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
