import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import WhatWeDo from './components/WhatWeDo.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Industries from './components/Industries.jsx';
import Insights from './components/Insights.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // Sections are rendered client-side, so the browser's native hash scroll on first load
  // happens before the target exists. Re-run it after mount for deep links like /#services.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const frame = requestAnimationFrame(() => {
      // smooth scrolling is for in-page clicks; a deep link should land immediately
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <WhatWeDo />
        <About />
        <Services />
        <Industries />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
