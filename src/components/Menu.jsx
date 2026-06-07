// components/Menu.jsx
import { useState, useCallback } from 'react';
import { menuData } from '../data/restaurantData';
import './Menu.css';

const TABS = [
  { key: 'starters', label: 'Starters' },
  { key: 'mains',    label: 'Mains' },
  { key: 'desserts', label: 'Desserts' },
  { key: 'drinks',   label: 'Drinks' },
];

function MenuCard({ item, index }) {
  return (
    <article
      className="menu-card reveal"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="menu-card__image-wrap">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="menu-card__image"
        />
      </div>
      <div className="menu-card__body">
        <h3 className="menu-card__name">{item.name}</h3>
        <p className="menu-card__desc">{item.desc}</p>
        <div className="menu-card__divider" />
        <span className="menu-card__price">{item.price}</span>
      </div>
    </article>
  );
}

export default function Menu() {
  const [active, setActive] = useState('starters');
  const [fading, setFading] = useState(false);
  const [displayed, setDisplayed] = useState('starters');

  const switchTab = useCallback((key) => {
    if (key === active || fading) return;
    setFading(true);
    setTimeout(() => {
      setDisplayed(key);
      setActive(key);
      setFading(false);
      // Re-trigger reveal for new cards
      requestAnimationFrame(() => {
        document.querySelectorAll('.menu-card').forEach((el) => {
          el.classList.remove('visible');
        });
        requestAnimationFrame(() => {
          document.querySelectorAll('.menu-card').forEach((el) => {
            el.classList.add('visible');
          });
        });
      });
    }, 200);
  }, [active, fading]);

  const items = menuData[displayed] || [];

  return (
    <section id="menu" className="menu section">
      <div className="container">
        {/* Header */}
        <div className="menu__header reveal-group">
          <span className="section-label reveal">Our Menu</span>
          <div className="accent-line reveal" />
          <h2 className="section-title reveal">
            Seasonal <span className="menu__title-italic">Delights.</span>
          </h2>
          <p className="section-subtitle reveal">
            Every dish crafted from ingredients sourced within 100km of our kitchen.
          </p>
        </div>

        {/* Tabs */}
        <nav className="menu__tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              role="tab"
              aria-selected={active === tab.key}
              className={`menu__tab ${active === tab.key ? 'menu__tab--active' : ''}`}
              onClick={() => switchTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Grid */}
        <div className={`menu__grid reveal-group ${fading ? 'menu__grid--fading' : ''}`}>
          {items.map((item, i) => (
            <MenuCard key={`${displayed}-${i}`} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
