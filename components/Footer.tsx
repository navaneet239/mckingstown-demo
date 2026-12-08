import React from 'react';
import { Instagram, Facebook, Mail, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian text-eggshell py-16 md:py-24 border-t border-charcoal/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-20">
          
          {/* Brand */}
          <div className="md:max-w-sm">
            <h4 className="font-serif text-2xl mb-6">McKingstown</h4>
            <p className="font-sans text-sm text-gray-400 leading-relaxed font-light">
              Defining modern masculinity through the heritage of classic grooming. 
              An experience of quiet luxury.
            </p>
            <a href="#contact" className="inline-block mt-6 font-sans text-xs tracking-widest uppercase text-gray-300 hover:text-white transition-colors">
              Contact now
            </a>
          </div>

           {/* Contact Info */}
           <div className="md:text-right flex flex-col md:items-end">
            <span className="block font-sans text-xs tracking-widest text-gray-500 uppercase mb-6">Contact</span>
            <ul className="space-y-4">
                <li className="flex items-center space-x-3 md:flex-row-reverse md:space-x-reverse">
                    <Mail size={16} className="text-gray-500" />
                    <a href="mailto:info@mckingstown.com" className="font-sans text-sm text-gray-300 hover:text-white transition-colors">
                        info@mckingstown.com
                    </a>
                </li>
                 <li className="flex items-center space-x-3 md:flex-row-reverse md:space-x-reverse">
                    <Clock size={16} className="text-gray-500" />
                    <span className="font-sans text-sm text-gray-300">
                        Mon - Sun: 7 A.M - 12 A.M
                    </span>
                </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-charcoal/50">
          <p className="text-[10px] md:text-xs font-sans text-gray-600 tracking-wider text-center md:text-left">
            Copyrights © McKingstown 2026 | All Rights Reserved – Trinamite Grooming Hub PVT Ltd
          </p>
          
          <div className="flex space-x-6 mt-6 md:mt-0">
            <SocialIcon 
              href="https://instagram.com/mckingstown" 
              icon={<Instagram size={18} />} 
              label="Instagram"
            />
            <SocialIcon 
              href="https://www.facebook.com/mckingstown/" 
              icon={<Facebook size={18} />} 
              label="Facebook"
            />
            <SocialIcon 
              href="https://x.com/mckingstown" 
              icon={
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              }
              label="X (Twitter)"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

interface SocialIconProps {
  icon: React.ReactNode;
  href: string;
  label: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ icon, href, label }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    aria-label={label}
    className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
  >
    {icon}
  </a>
);

export default Footer;