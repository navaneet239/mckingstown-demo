import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="min-h-screen scroll-mt-24 bg-eggshell px-6 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 md:mb-20">
          <span className="block text-xs font-sans tracking-[0.3em] text-charcoal mb-4 uppercase">
            We’re here to help
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-obsidian leading-tight">
            Contact <span className="italic">McKingstown.</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-charcoal/70 leading-relaxed mt-6 max-w-xl">
            Questions about a service or visit? Send us a note and our team will be happy to help.
          </p>
        </div>

        <div className="grid md:grid-cols-[0.8fr_1.2fr] border border-charcoal/10">
          <aside className="bg-obsidian text-eggshell p-8 md:p-12">
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-eggshell/50 mb-8">
              Get in touch
            </p>
            <div className="space-y-7">
              <a href="mailto:info@mckingstown.com" className="flex items-start gap-4 text-eggshell/80 hover:text-white transition-colors">
                <Mail size={18} className="mt-1 shrink-0" />
                <span>
                  <span className="block text-xs uppercase tracking-widest text-eggshell/50 mb-1">Email</span>
                  <span className="font-sans text-sm">info@mckingstown.com</span>
                </span>
              </a>
              <a href="https://mckingstown.in" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 text-eggshell/80 hover:text-white transition-colors">
                <MapPin size={18} className="mt-1 shrink-0" />
                <span>
                  <span className="block text-xs uppercase tracking-widest text-eggshell/50 mb-1">Find a location</span>
                  <span className="font-sans text-sm">Explore our India locations</span>
                </span>
              </a>
              <a href="https://mckingstown.ae" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 text-eggshell/80 hover:text-white transition-colors">
                <Phone size={18} className="mt-1 shrink-0" />
                <span>
                  <span className="block text-xs uppercase tracking-widest text-eggshell/50 mb-1">Regional website</span>
                  <span className="font-sans text-sm">Explore our UAE locations</span>
                </span>
              </a>
            </div>
            <p className="font-sans text-xs leading-relaxed text-eggshell/40 mt-12">
              For appointment requests, use the booking preview below. Location availability may vary.
            </p>
          </aside>

          <div className="bg-white p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <label className="block font-sans text-xs tracking-widest uppercase text-charcoal">
                  Your name
                  <input required name="name" autoComplete="name" className="mt-3 w-full border-b border-charcoal/20 bg-transparent py-3 text-sm normal-case tracking-normal outline-none focus:border-obsidian" placeholder="Name" />
                </label>
                <label className="block font-sans text-xs tracking-widest uppercase text-charcoal">
                  Email address
                  <input required type="email" name="email" autoComplete="email" className="mt-3 w-full border-b border-charcoal/20 bg-transparent py-3 text-sm normal-case tracking-normal outline-none focus:border-obsidian" placeholder="you@example.com" />
                </label>
              </div>
              <label className="block font-sans text-xs tracking-widest uppercase text-charcoal">
                How can we help?
                <textarea required name="message" rows={5} className="mt-3 w-full resize-y border-b border-charcoal/20 bg-transparent py-3 text-sm normal-case tracking-normal outline-none focus:border-obsidian" placeholder="Write your message..." />
              </label>
              <button type="submit" className="bg-obsidian px-8 py-4 font-sans text-xs font-bold tracking-widest uppercase text-eggshell transition-colors hover:bg-charcoal">
                Send inquiry
              </button>
              {submitted && (
                <p role="status" className="font-sans text-sm text-charcoal/70">
                  This contact form is a preview and does not send messages yet. Please email info@mckingstown.com.
                </p>
              )}
              <p className="font-sans text-xs leading-relaxed text-charcoal/50">
                Demo form only — your details are not submitted or stored.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
