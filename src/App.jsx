// App.jsx
import { useEffect } from 'react';
import { useScrollReveal } from './hooks/useScrollReveal';

import ScrollVideoBackground from './components/ScrollVideoBackground';
import Nav          from './components/Nav';
import Hero         from './components/Hero';
import About        from './components/About';
import Menu         from './components/Menu';
import Gallery      from './components/Gallery';
import Reservations from './components/Reservations';
import Reviews      from './components/Reviews';
import Contact      from './components/Contact';
import Footer       from './components/Footer';
import BackToTop    from './components/BackToTop';

export default function App() {
  // Boot the global IntersectionObserver for all .reveal elements
  useScrollReveal();

  // Re-run reveal observer after any dynamic content mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
          el.classList.add('visible');
        }
      });
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ScrollVideoBackground />
      <Nav />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Reservations />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
