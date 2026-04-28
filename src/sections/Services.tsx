import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { services } from '@/data/projects';
import { Check, ChevronDown, Palette, Disc } from 'lucide-react';

export function Services() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 });
  const [expandedService, setExpandedService] = useState<string | null>('branding');

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-background">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div 
          ref={titleRef}
          className={`mb-16 sm:mb-24 transition-all duration-700 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-orange font-mono text-sm tracking-widest uppercase mb-4 block">
            What I Do
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground font-bold">
            Services
          </h2>
        </div>

        {/* Services list */}
        <div className="space-y-4">
          {services.map((service, index) => (
            <ServiceAccordion
              key={service.id}
              service={service}
              isExpanded={expandedService === service.id}
              onToggle={() => setExpandedService(
                expandedService === service.id ? null : service.id
              )}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Service } from '@/types';

interface ServiceAccordionProps {
  service: Service;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}

function ServiceAccordion({ service, isExpanded, onToggle, index }: ServiceAccordionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const Icon = service.id === 'branding' ? Palette : Disc;

  return (
    <div
      ref={ref}
      className={`border-t border-border transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Service header */}
      <button
        onClick={onToggle}
        className="w-full py-6 sm:py-8 flex items-center justify-between group service-row px-4 -mx-4"
      >
        <div className="flex items-center gap-4 sm:gap-6">
          <Icon className={`w-6 h-6 sm:w-8 sm:h-8 transition-colors ${
            isExpanded ? 'text-orange' : 'text-muted-foreground group-hover:text-orange'
          }`} />
          <h3 className={`service-title font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase transition-colors ${
            isExpanded ? 'text-orange' : 'text-foreground'
          }`}>
            {service.name}
          </h3>
        </div>
        <ChevronDown 
          className={`w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground transition-transform duration-300 ${
            isExpanded ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {/* Expanded content */}
      <div 
        className={`overflow-hidden transition-all duration-500 ${
          isExpanded ? 'max-h-[2000px] pb-8' : 'max-h-0'
        }`}
      >
        <p className="text-muted-foreground text-lg mb-8 ml-10 sm:ml-14">
          {service.description}
        </p>

        {/* Pricing tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 ml-0 sm:ml-14">
          {service.tiers.map((tier, tierIndex) => (
            <div
              key={tier.id}
              className={`pricing-card p-6 bg-card rounded-lg transition-all duration-500 ${
                isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${tierIndex * 100 + 200}ms` }}
            >
              {/* Tier header */}
              <div className="mb-6">
                <h4 className="font-heading text-xl text-foreground font-medium mb-2">
                  {tier.name}
                </h4>
                <div className="flex items-baseline gap-1">
                  <span className="text-orange font-heading text-4xl font-bold">
                    {tier.usdPrice}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm mt-2">
                  {tier.description}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
