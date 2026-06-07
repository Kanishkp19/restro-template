// components/About.jsx
import { useEffect, useRef, useState } from 'react';
import { about, restaurant } from '../data/restaurantData';
import './About.css';

function CountUpStat({ value, prefix, suffix, label }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const isDecimal = value % 1 !== 0;
          const duration = 1500;
          const steps = 60;
          const step = value / steps;
          let current = 0;
          let count = 0;
          const timer = setInterval(() => {
            count++;
            current += step;
            if (count >= steps) {
              setDisplay(value);
              clearInterval(timer);
            } else {
              setDisplay(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="about__stat" ref={ref}>
      <div className="about__stat-accent-line" />
      <span className="about__stat-value">
        {prefix}{display}{suffix}
      </span>
      <span className="about__stat-label">{label}</span>
    </div>
  );
}

export default function About() {
  const headlineParts = about.headline.split('\n');

  return (
    <section id="about" className="about section">
      <div className="container about__inner">
        {/* Image column */}
        <div className="about__image-wrap reveal">
          <div className="about__image-frame">
            <img
              src={about.image}
              alt="Chef at Ember & Salt"
              loading="lazy"
              className="about__image"
            />
          </div>
        </div>

        {/* Text column */}
        <div className="about__text reveal-group">
          <span className="section-label reveal">{about.label}</span>
          <div className="accent-line reveal" />
          <h2 className="section-title about__headline reveal">
            {headlineParts.map((part, i) => (
              <span key={i} className={i === 1 ? 'about__headline-italic' : ''}>{part}</span>
            ))}
          </h2>
          <p className="about__body reveal">{about.body}</p>

          <div className="about__stats reveal">
            {about.stats.map((stat) => (
              <CountUpStat key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
