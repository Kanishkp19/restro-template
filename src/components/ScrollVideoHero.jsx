// components/ScrollVideoHero.jsx
import { useEffect, useRef, useState } from 'react';
import { heroText } from '../data/restaurantData';
import './Hero.css';

export default function ScrollVideoHero() {
  // Video-specific state
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);

  // Preserved existing state from Hero.jsx
  const [entered, setEntered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Staggered entrance animation (preserved from Hero.jsx)
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Scroll indicator visibility logic (preserved from Hero.jsx)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Video metadata loaded handler
  const handleVideoMetadata = () => {
    if (videoRef.current) {
      setVideoDuration(videoRef.current.duration);
    }
  };

  // Video error handler
  const handleVideoError = () => {
    console.warn('Video failed to load, using fallback image');
    setVideoError(true);
  };

  // Preserved click handlers from Hero.jsx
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
      {/* Video Background */}
      <div className="hero__video-wrap">
        {!videoError ? (
          <video
            ref={videoRef}
            className="hero__video"
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={handleVideoMetadata}
            onError={handleVideoError}
          >
            <source src="hero.mp4" type="video/mp4" />
          </video>
        ) : null}
        <img
          className={`hero__fallback ${!videoError ? 'hero__fallback--hidden' : ''}`}
          src="https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=1920&q=80"
          alt="Restaurant interior"
        />
        <div className="hero__overlay" />
      </div>

      {/* Content (preserved from Hero.jsx) */}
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

        {/* Scroll Indicator (preserved from Hero.jsx) */}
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
