// components/Gallery.jsx
import { useState, useEffect, useCallback } from 'react';
import { galleryImages } from '../data/restaurantData';
import './Gallery.css';

function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const image = images[index];

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.classList.add('no-scroll');
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.classList.remove('no-scroll');
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onClick={onClose}
    >
      <button className="lightbox__close" onClick={onClose} aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M2 2l16 16M18 2L2 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>

      <button
        className="lightbox__arrow lightbox__arrow--prev"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous image"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <div className="lightbox__image-wrap" onClick={(e) => e.stopPropagation()}>
        <img
          src={image.src.replace('w=800', 'w=1600')}
          alt={image.alt}
          className="lightbox__image"
        />
        <div className="lightbox__caption">
          <span>{image.caption}</span>
          <span className="lightbox__counter">{index + 1} / {images.length}</span>
        </div>
      </div>

      <button
        className="lightbox__arrow lightbox__arrow--next"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next image"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = useCallback((i) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const goPrev = useCallback(() =>
    setLightboxIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length),
  []);
  const goNext = useCallback(() =>
    setLightboxIndex((i) => (i + 1) % galleryImages.length),
  []);

  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        {/* Header */}
        <div className="gallery__header reveal-group">
          <span className="section-label reveal">Our Gallery</span>
          <div className="accent-line reveal" />
          <h2 className="section-title reveal">
            Life at <span className="gallery__title-italic">Ember & Salt.</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="gallery__grid">
          {galleryImages.map((image, i) => (
            <button
              key={i}
              className={`gallery__item reveal ${image.tall ? 'gallery__item--tall' : ''}`}
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() => openLightbox(i)}
              aria-label={`View ${image.caption}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="gallery__image"
              />
              <div className="gallery__item-overlay">
                <div className="gallery__item-border" />
                <span className="gallery__caption">{image.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </section>
  );
}
