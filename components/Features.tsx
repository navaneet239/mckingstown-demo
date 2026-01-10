import React from 'react';
import { Scissors, Droplet, Armchair } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section id="story" className="py-24 bg-eggshell px-6 border-b border-charcoal/5">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="block text-xs font-sans tracking-[0.3em] text-charcoal mb-4 uppercase">
            The Philosophy
          </span>
          <h3 className="text-3xl md:text-5xl font-serif text-obsidian leading-tight">
            Tradition meets <span className="italic text-gray-500">Precision.</span>
          </h3>
        </div>
        
        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 px-4">
          <FeatureMinimal 
            icon={<Scissors size={32} strokeWidth={1} />} 
            title="Masterful Precision" 
            text="Every cut is a calculated sculptural process, tailored to your bone structure." 
          />
          <FeatureMinimal 
            icon={<Droplet size={32} strokeWidth={1} />} 
            title="Curated Rituals" 
            text="Premium organic oils and hot towel treatments that revitalize and restore." 
          />
          <FeatureMinimal 
            icon={<Armchair size={32} strokeWidth={1} />} 
            title="The Sanctuary" 
            text="A private, soundproofed environment designed for silence and ultimate relaxation." 
          />
        </div>
      </div>
    </section>
  );
};

const FeatureMinimal: React.FC<{ icon: React.ReactNode; title: string; text: string }> = ({ icon, title, text }) => (
  <div className="flex flex-col items-center text-center group">
    <div className="mb-6 p-4 rounded-full border border-charcoal/10 text-obsidian group-hover:bg-obsidian group-hover:text-eggshell transition-all duration-500">
      {icon}
    </div>
    <h4 className="font-serif text-2xl text-obsidian mb-4">{title}</h4>
    <p className="font-sans text-sm text-charcoal/70 leading-relaxed max-w-xs font-light">
      {text}
    </p>
  </div>
);

export default Features;