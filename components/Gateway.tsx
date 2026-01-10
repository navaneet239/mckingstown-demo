import React from 'react';
import { ArrowRight } from 'lucide-react';

const Gateway: React.FC = () => {
  return (
    <section id="locations" className="w-full min-h-[90vh] bg-eggshell flex flex-col relative">
      
      {/* Section Header */}
      <div className="w-full py-16 text-center border-b border-charcoal/10">
        <span className="block text-xs font-sans tracking-[0.3em] text-charcoal mb-4 uppercase">
            Global Presence
        </span>
        <h3 className="text-3xl md:text-4xl font-serif text-obsidian">
            Choose Your Region
        </h3>
      </div>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* India Module */}
        <a href="https://mckingstown.in" target="_blank" rel="noopener noreferrer" className="w-full md:w-1/2 relative group border-r border-charcoal/10 min-h-[50vh] overflow-hidden cursor-pointer block flex justify-center items-center">
            <div className="absolute inset-0 bg-eggshell transition-all duration-700 group-hover:bg-[#EAE8E0]"></div>
            
            {/* Map visual */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-30 transition-all duration-700 group-hover:scale-105 p-12">
                 <img 
                  src="https://mapsvg.com/maps/geo-calibrated/india.svg" 
                  alt="India Map" 
                  className="w-full h-full object-contain filter grayscale contrast-100 group-hover:contrast-125 transition-all duration-700" 
                 />
            </div>
            
            <div className="relative h-full flex flex-col items-center justify-center p-12 z-10 pointer-events-none">
              <h3 className="text-4xl md:text-6xl font-serif text-obsidian mb-4 tracking-tight group-hover:italic transition-all duration-500">
                  India
              </h3>

              <div className="inline-flex items-center text-xs font-bold tracking-widest-xl text-obsidian border-b border-charcoal/20 pb-2 group-hover:border-obsidian transition-all duration-300">
                  EXPLORE REGION <ArrowRight size={14} className="ml-3 transform group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
        </a>

        {/* UAE Module */}
        <a href="https://mckingstown.ae" target="_blank" rel="noopener noreferrer" className="w-full md:w-1/2 relative group min-h-[50vh] overflow-hidden cursor-pointer block flex justify-center items-center">
            <div className="absolute inset-0 bg-eggshell transition-all duration-700 group-hover:bg-[#EAE8E0]"></div>
            
             {/* Map visual */}
             <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-30 transition-all duration-700 group-hover:scale-105 p-12">
                 <img 
                  src="https://mapsvg.com/maps/geo-calibrated/united-arab-emirates.svg" 
                  alt="UAE Map" 
                  className="w-full h-full object-contain filter grayscale contrast-100 group-hover:contrast-125 transition-all duration-700" 
                 />
            </div>

            <div className="relative h-full flex flex-col items-center justify-center p-12 z-10 pointer-events-none">
              <h3 className="text-4xl md:text-6xl font-serif text-obsidian mb-4 tracking-tight group-hover:italic transition-all duration-500">
                  UAE
              </h3>

              <div className="inline-flex items-center text-xs font-bold tracking-widest-xl text-obsidian border-b border-charcoal/20 pb-2 group-hover:border-obsidian transition-all duration-300">
                  EXPLORE REGION <ArrowRight size={14} className="ml-3 transform group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
        </a>
      </div>
      
      {/* Central Divider Text - refined */}
      <div className="absolute top-[60%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center pointer-events-none">
        <div className="h-20 w-[1px] bg-charcoal/10 mb-6"></div>
        <span className="font-serif italic text-charcoal/30 text-2xl">&</span>
        <div className="h-20 w-[1px] bg-charcoal/10 mt-6"></div>
      </div>

    </section>
  );
};

export default Gateway;