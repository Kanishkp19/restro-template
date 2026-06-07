// components/Hero.jsx
import { useEffect, useRef, useState } from 'react';
import { heroText, restaurant } from '../data/restaurantData';
import './Hero.css';

export default function Hero() {
  const [entered, setEntered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Staggered entrance
    const timer = setTimeout(() => setEntered(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReserveClick = (e) => {
    e.preventDefault();
    const target = document.querySelector('#reservations');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollDown = (e) => {
    e.preventDefault();
    const target = document.querySelector('#about');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="hero" className="hero">
      {/* Content */}
      <div className="hero__content">
        <div className="hero__text">
          <span className={`hero__subline ${entered ? 'hero__subline--visible' : ''}`}>
            {heroText.subline}
          </span>

          <h1 className={`hero__headline ${entered ? 'hero__headline--visible' : ''}`}>
            <span>{heroText.line1}</span>
            <span className="hero__headline-italic">{heroText.line2}</span>
          </h1>

          <div className={`hero__actions ${entered ? 'hero__actions--visible' : ''}`}>
            <a href="#reservations" className="hero__cta" onClick={handleReserveClick}>
              {heroText.cta}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          className={`hero__scroll-indicator ${scrolled ? 'hero__scroll-indicator--hidden' : ''} ${entered ? 'hero__scroll-indicator--visible' : ''}`}
          onClick={handleScrollDown}
          aria-label="Scroll down"
        >
          <span className="hero__scroll-label">Scroll</span>
          <span className="hero__scroll-line" />
        </button>
      </div>
    </section>
  );
}
