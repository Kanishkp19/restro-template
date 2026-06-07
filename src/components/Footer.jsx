// components/Footer.jsx
import { restaurant, navLinks, hours } from '../data/restaurantData';
import './Footer.css';

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="footer__social-icon">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="footer__social-icon">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const handleNavClick = (e, href) => {
  e.preventDefault();
  const target = document.querySelector(href);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Footer() {
  const year = new Date().getFullYear();
  const hoursShort = [
    { label: 'Mon – Thu', time: '12:00 PM – 10:00 PM' },
    { label: 'Fri – Sat', time: '12:00 PM – 11:30 PM' },
    { label: 'Sunday',    time: '11:00 AM – 9:00 PM' },
  ];

  return (
    <footer className="footer">
      <div className="footer__top-border" />

      <div className="container footer__inner">
        {/* Col 1 — Brand */}
        <div className="footer__col">
          <span className="footer__logo">{restaurant.name}</span>
          <p className="footer__tagline">{restaurant.tagline}</p>
          <p className="footer__brand-line">
            {restaurant.cuisine} · Est. {restaurant.yearEstablished}
          </p>
        </div>

        {/* Col 2 — Navigation */}
        <div className="footer__col">
          <h4 className="footer__col-heading">Navigate</h4>
          <ul className="footer__nav">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="footer__nav-link"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#reservations"
                className="footer__nav-link"
                onClick={(e) => handleNavClick(e, '#reservations')}
              >
                Reservations
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3 — Hours */}
        <div className="footer__col">
          <h4 className="footer__col-heading">Hours</h4>
          <ul className="footer__hours">
            {hoursShort.map((row) => (
              <li key={row.label} className="footer__hours-row">
                <span className="footer__hours-day">{row.label}</span>
                <span className="footer__hours-time">{row.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 — Contact & Social */}
        <div className="footer__col">
          <h4 className="footer__col-heading">Contact</h4>
          <div className="footer__contact">
            <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`} className="footer__contact-link">
              {restaurant.phone}
            </a>
            <a href={`mailto:${restaurant.email}`} className="footer__contact-link">
              {restaurant.email}
            </a>
            <address className="footer__address">{restaurant.address}</address>
          </div>

          <div className="footer__social">
            <a
              href={restaurant.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={restaurant.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span className="footer__copyright">
            © {year} {restaurant.name}. All rights reserved.
          </span>
          <span className="footer__made-with">
            Crafted with care in {restaurant.city}.
          </span>
        </div>
      </div>
    </footer>
  );
}
