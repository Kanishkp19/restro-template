// components/Reservations.jsx
import { useState } from 'react';
import { reservationTimes } from '../data/restaurantData';
import './Reservations.css';

const INITIAL = {
  name: '', email: '', phone: '', date: '', time: '', partySize: '', requests: '',
};

function Field({ label, id, error, children }) {
  return (
    <div className={`res-form__field ${error ? 'res-form__field--error' : ''}`}>
      <label htmlFor={id} className="res-form__label">{label}</label>
      {children}
      {error && <span className="res-form__error" role="alert">{error}</span>}
    </div>
  );
}

export default function Reservations() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!form.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.date) {
      errs.date = 'Please select a date.';
    } else if (form.date < today) {
      errs.date = 'Date cannot be in the past.';
    }
    if (!form.time) errs.time = 'Please select a time.';
    if (!form.partySize) errs.partySize = 'Please select party size.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <section id="reservations" className="reservations section">
      <div className="reservations__inner">
        {/* Image panel */}
        <div className="reservations__image-panel">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
            alt="Ember & Salt dining room"
            loading="lazy"
            className="reservations__image"
          />
          <div className="reservations__image-overlay" />
          <div className="reservations__image-text">
            <span className="section-label">Make a Reservation</span>
            <h2 className="section-title reservations__image-title">
              Join Us for<br />
              <span className="reservations__image-title-italic">an Evening.</span>
            </h2>
          </div>
        </div>

        {/* Form panel */}
        <div className="reservations__form-panel">
          <div className="reservations__form-wrap">
            <div className="reservations__form-header reveal-group">
              <span className="section-label reveal">Book Your Table</span>
              <div className="accent-line reveal" />
              <p className="section-subtitle reveal">
                For groups over 10, please call us directly at{' '}
                <a href="tel:+919876543210" className="reservations__phone">+91 98765 43210</a>.
              </p>
            </div>

            {success ? (
              <div className="res-form__success">
                <div className="res-form__success-check" aria-hidden="true">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="15" stroke="var(--color-accent)" strokeWidth="1.5"/>
                    <path d="M10 16.5l4 4 8-8" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="res-form__success-title">Reservation Confirmed</h3>
                <p className="res-form__success-body">
                  Your table is reserved for <strong>{form.date}</strong> at <strong>{form.time}</strong>.<br />
                  We'll see you at Ember &amp; Salt.
                </p>
                <button className="res-form__success-reset" onClick={() => { setSuccess(false); setForm(INITIAL); }}>
                  Make Another Reservation
                </button>
              </div>
            ) : (
              <form className="res-form" onSubmit={handleSubmit} noValidate>
                <div className="res-form__row">
                  <Field label="Full Name" id="name" error={errors.name}>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="res-form__input"
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Email Address" id="email" error={errors.email}>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="res-form__input"
                      placeholder="your@email.com"
                      autoComplete="email"
                    />
                  </Field>
                </div>

                <div className="res-form__row">
                  <Field label="Phone Number" id="phone" error={errors.phone}>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="res-form__input"
                      placeholder="+91 …"
                      autoComplete="tel"
                    />
                  </Field>
                  <Field label="Party Size" id="partySize" error={errors.partySize}>
                    <select
                      id="partySize"
                      name="partySize"
                      value={form.partySize}
                      onChange={handleChange}
                      className="res-form__input res-form__select"
                    >
                      <option value="">Select guests</option>
                      {[1,2,3,4,5,6,7,8,9,10].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                      ))}
                      <option value="10+">10+ guests</option>
                    </select>
                  </Field>
                </div>

                <div className="res-form__row">
                  <Field label="Date" id="date" error={errors.date}>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className="res-form__input"
                      min={today}
                    />
                  </Field>
                  <Field label="Time" id="time" error={errors.time}>
                    <select
                      id="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className="res-form__input res-form__select"
                    >
                      <option value="">Select time</option>
                      {reservationTimes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Special Requests (optional)" id="requests" error={errors.requests}>
                  <textarea
                    id="requests"
                    name="requests"
                    value={form.requests}
                    onChange={handleChange}
                    className="res-form__input res-form__textarea"
                    placeholder="Dietary requirements, occasions, seating preferences…"
                    rows={3}
                  />
                </Field>

                <button
                  type="submit"
                  className={`res-form__submit ${submitting ? 'res-form__submit--loading' : ''}`}
                  disabled={submitting}
                >
                  {submitting ? 'Reserving…' : 'Reserve My Table'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
