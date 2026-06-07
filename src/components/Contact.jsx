// components/Contact.jsx
import { hours, restaurant } from '../data/restaurantData';
import './Contact.css';

// JS day: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
// hours array: 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri, 5=Sat, 6=Sun
const todayIndex = (() => {
  const d = new Date().getDay(); // 0=Sun
  return d === 0 ? 6 : d - 1;   // convert to Mon-based index
})();

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="contact__icon">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="contact__icon">
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="var(--color-accent)" strokeWidth="1.5"/>
      <path d="M2 8l10 6 10-6" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="contact__icon">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="var(--color-accent)" strokeWidth="1.5"/>
      <circle cx="12" cy="9" r="2.5" stroke="var(--color-accent)" strokeWidth="1.5"/>
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        {/* Header */}
        <div className="contact__header reveal-group">
          <span className="section-label reveal">Find Us</span>
          <div className="accent-line reveal" />
          <h2 className="section-title reveal">
            Hours &amp; <span className="contact__title-italic">Location.</span>
          </h2>
        </div>

        <div className="contact__grid">
          {/* Hours */}
          <div className="contact__hours-wrap reveal">
            <h3 className="contact__sub-heading">Opening Hours</h3>
            <table className="contact__hours-table">
              <tbody>
                {hours.map((row, i) => (
                  <tr
                    key={row.day}
                    className={`contact__hours-row ${i === todayIndex ? 'contact__hours-row--today' : ''}`}
                  >
                    <td className="contact__hours-day">
                      {row.day}
                      {i === todayIndex && (
                        <span className="contact__today-badge">Today</span>
                      )}
                    </td>
                    <td className={`contact__hours-time ${row.closed ? 'contact__hours-time--closed' : ''}`}>
                      {row.closed ? 'Closed' : row.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right column — map + info */}
          <div className="contact__right reveal">
            {/* Map */}
            <div className="contact__map-wrap">
              <iframe
                title="Ember & Salt Location"
                src={restaurant.googleMapsUrl}
                className="contact__map"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Info */}
            <div className="contact__info">
              <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`} className="contact__info-row">
                <PhoneIcon />
                <span>{restaurant.phone}</span>
              </a>
              <a href={`mailto:${restaurant.email}`} className="contact__info-row">
                <MailIcon />
                <span>{restaurant.email}</span>
              </a>
              <div className="contact__info-row">
                <MapPinIcon />
                <address className="contact__address">{restaurant.address}</address>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
