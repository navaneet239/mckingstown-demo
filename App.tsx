import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Gateway from './components/Gateway';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Contact from './components/Contact';
import BookingCalendar from './components/BookingCalendar';

function App() {
  return (
    <div className="antialiased text-obsidian bg-eggshell selection:bg-charcoal selection:text-eggshell">
      <Navbar />
      <main>
        <Hero />
        <Gateway />
        <Features />
        <Contact />
        <BookingCalendar />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;