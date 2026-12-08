import React, { useEffect, useState } from 'react';
import { Store, ShieldCheck, UserCheck } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="top" className="flex flex-col bg-eggshell">
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-obsidian pt-32 md:pt-20">
        {/* Background Image with Parallax & CSS Filters */}
        <div 
          className="absolute inset-0 z-0 will-change-transform"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <img 
            src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop" 
            alt="Master Barber at Work" 
            className="w-full h-full object-cover opacity-50 grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-black/40 to-black/30" />
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex-grow flex flex-col justify-center fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-xs md:text-sm font-sans tracking-[0.4em] text-eggshell mb-6 uppercase opacity-90">
            The Art of Grooming
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-eggshell font-light leading-tight mb-0 drop-shadow-2xl">
            Modern <br/> <span className="italic font-normal">Heritage.</span>
          </h2>
          {/* Reduced margin top for mobile */}
          <div className="w-16 h-[1px] bg-eggshell mx-auto mt-4 md:mt-8 opacity-50"></div>
          
          <div className="mt-12">
              <a href="#locations" className="group relative px-10 py-4 overflow-hidden rounded-none bg-transparent text-eggshell border border-eggshell transition-all hover:bg-eggshell hover:text-obsidian duration-500 inline-block cursor-pointer">
                  <span className="relative z-10 font-sans text-xs tracking-widest-xl font-bold transition-transform duration-300 group-hover:scale-105 inline-block">EXPERIENCE IT</span>
              </a>
          </div>
        </div>

        {/* Achievement Cards */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 mt-12 md:mt-0">
          <AchievementCard 
            icon={<Store size={24} />}
            title="100+ Successful Outlets"
            subtitle="Global Presence"
          />
          <AchievementCard 
            icon={<ShieldCheck size={24} />}
            title="Certified Products"
            subtitle="Hygienic Care"
          />
          <AchievementCard 
            icon={<UserCheck size={24} />}
            title="Trained Professionals"
            subtitle="Trusted Experts"
          />
        </div>
      </section>

      {/* Banner Section - Fixed Width & Static Height */}
      <div className="w-70 bg-eggshell py-6 px-6 md:px-32 md:-mt-16  mx-auto">
        <div className="max-w-7xl  mx-auto relative h-auto overflow-hidden shadow-2xl">
            <img 
            src="https://mckingstown.com/wp-content/uploads/2025/06/mckingston-image.jpeg" 
            alt="McKingstown Interior" 
            className="w-full h-full rounded-md border border-eggshell/10 object-cover opacity-100 hover:scale-105 transition-transform duration-[2s] ease-out m-auto"
            />
            <div className="absolute inset-0 bg-black/10" />
        </div>
      </div>
    </div>
  );
};

interface AchievementCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ icon, title, subtitle }) => (
  <div className="flex flex-col -mt-4 mb-2 items-center text-center p-6 border border-eggshell/10 bg-black/20 backdrop-blur-sm hover:bg-eggshell/5 transition-all duration-300 group">
    <div className="text-eggshell/70 mb-4  group-hover:text-eggshell transition-colors duration-300">
      {icon}
    </div>
    <h3 className="font-serif text-lg text-eggshell mb-1 tracking-wide">{title}</h3>
    <p className="font-sans text-xs text-eggshell/60 tracking-widest uppercase">{subtitle}</p>
  </div>
);

export default Hero;