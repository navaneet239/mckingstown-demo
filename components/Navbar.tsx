import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'OUR STORY', href: '#story' },
    { label: 'LOCATIONS', href: '#locations' },
    { label: 'CONTACT', href: '#contact' },
    { label: 'BOOK NOW', href: '#book' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out ${
          scrolled ? 'bg-eggshell/95 backdrop-blur-sm py-4 shadow-sm' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center relative">
          
          {/* Desktop Links - Left */}
          <div className="hidden md:flex justify-start space-x-12">
            <a href="#story" className={`text-xs font-sans font-medium tracking-widest-xl transition-colors duration-300 ${scrolled ? 'text-charcoal hover:text-obsidian' : 'text-eggshell/80 hover:text-white'}`}>
              OUR STORY
            </a>
          </div>

          {/* Logo - Centered (Both Mobile & Desktop) */}
          <div className="col-span-2 md:col-span-1 flex justify-start md:justify-center">
              <a
                href="#top"
                aria-label="McKingstown home"
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 font-serif text-2xl md:text-3xl tracking-tight transition-colors duration-500 ${
                  scrolled ? 'text-obsidian' : 'text-eggshell'
                }`}
              >
                McKingstown
              </a>
          </div>

          {/* Mobile Menu Button - Right aligned on mobile */}
          <div className="md:hidden flex justify-end col-span-1">
              <button 
                  className={`transition-colors p-2 z-50 relative ${scrolled ? 'text-obsidian' : 'text-eggshell'}`}
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open Menu"
              >
                  <Menu size={28} />
              </button>
          </div>

          {/* Desktop Links - Right */}
          <div className="hidden md:flex justify-end space-x-12 items-center">
            <a href="#locations" className={`text-xs font-sans font-medium tracking-widest-xl transition-colors duration-300 ${scrolled ? 'text-charcoal hover:text-obsidian' : 'text-eggshell/80 hover:text-white'}`}>
              LOCATIONS
            </a>
            <a href="#contact" className={`text-xs font-sans font-medium tracking-widest-xl transition-colors duration-300 ${scrolled ? 'text-charcoal hover:text-obsidian' : 'text-eggshell/80 hover:text-white'}`}>
              CONTACT
            </a>
            <a 
              href="#book" 
              className={`text-xs font-sans font-bold tracking-widest-xl border-b pb-1 hover:opacity-70 transition-all duration-300 ${scrolled ? 'text-obsidian border-obsidian' : 'text-eggshell border-eggshell'}`}
            >
              BOOK NOW
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Solid Black Background */}
      <div 
        className={`fixed inset-0 bg-obsidian z-[60] flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
         <button 
          className="absolute top-6 right-6 text-eggshell bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors duration-300"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close Menu"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col items-center space-y-8">
            {navLinks.map((link, index) => (
            <a 
                key={link.label}
                href={link.href} 
                className={`text-3xl font-serif italic text-eggshell hover:text-white/60 transition-all duration-700 transform ${
                  mobileMenuOpen 
                    ? 'translate-y-0 opacity-100' 
                    : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${150 + index * 100}ms` }}
                onClick={() => setMobileMenuOpen(false)}
            >
                {link.label}
            </a>
            ))}
            
            <div 
              className={`w-12 h-[1px] bg-white/20 my-6 transition-all duration-700 delay-500 ${
                mobileMenuOpen ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`} 
            />
            
            <p 
              className={`font-sans text-xs tracking-widest text-white/50 uppercase transition-all duration-700 delay-700 ${
                mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
                Est. 1985
            </p>
        </div>

        {/* Designer Credit */}
        <div className={`absolute bottom-8 left-0 w-full text-center transition-all duration-700 delay-1000 ${mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <a 
              href="https://jnavaneet.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-sans text-[10px] tracking-widest uppercase text-white/30 hover:text-white transition-colors duration-300"
            >
              Designed and Created by J. Navaneet
            </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;