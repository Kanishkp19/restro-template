// components/Reviews.jsx
import { useState, useEffect, useRef } from 'react';
import { reviews } from '../data/restaurantData';
import './Reviews.css';

function Stars({ count }) {
  return (
    <span className="reviews__stars" aria-label={`${count} out of 5 stars`}>
      {'★'.repeat(count)}
    </span>
  );
}

export default function Reviews() {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);
  const paused = useRef(false);

  const goTo = (index) => {
    if (index === active || fading) return;
    setFading(true);
    setTimeout(() => {
      setActive(index);
      setFading(false);
    }, 300);
  };

  const advance = () => {
    if (paused.current) return;
    goTo((active + 1) % reviews.length);
  };

  useEffect(() => {
    timerRef.current = setInterval(advance, 5000);
    return () => clearInterval(timerRef.current);
  }, [active, fading]);

  const handlePause = () => { paused.current = true; };
  const handleResume = () => { paused.current = false; };

  const review = reviews[active];

  return (
    <section id="reviews" className="reviews section">
      <div className="container">
        {/* Header */}
        <div className="reviews__header reveal-group">
          <span className="section-label reveal">Guest Stories</span>
          <div className="accent-line accent-line--center reveal" />
          <h2 className="section-title reviews__title reveal">
            What They <span className="reviews__title-italic">Say.</span>
          </h2>
        </div>

        {/* Review */}
        <div
          className="reviews__stage reveal"
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
        >
          {/* Decorative quote mark */}
          <div className="reviews__quote-mark" aria-hidden="true">&ldquo;</div>

          <div className={`reviews__content ${fading ? 'reviews__content--fading' : ''}`}>
            <Stars count={review.rating} />
            <blockquote className="reviews__quote">
              <p>{review.quote}</p>
            </blockquote>
            <div className="reviews__attribution">
              <span className="reviews__name">{review.name}</span>
              <span className="reviews__source">{review.source}</span>
            </div>
          </div>

          {/* Dots */}
          <div className="reviews__dots" role="tablist">
            {reviews.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`Review ${i + 1}`}
                className={`reviews__dot ${i === active ? 'reviews__dot--active' : ''}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
