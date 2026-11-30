import Logo from './Logo';
import HouseRules from './HouseRules';
import { BUSINESS, upcomingFridays } from '../data/business';
import { EXPERIENCES, priceLabel } from '../data/pricing';

export default function Homepage() {
  const fridays = upcomingFridays(4);
  const next = fridays[0];

  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-eyebrow">Chicago&apos;s Grown &amp; Sexy Friday</div>
            <Logo size="xl" as="h1" />
            <div className="hero-edition">
              <span className="ln" aria-hidden="true" />
              {next.theme}
              <span className="ln" aria-hidden="true" />
            </div>
            <div className="hero-date">{next.long}</div>
            <div className="hero-time">
              <span className="ln" aria-hidden="true" />
              {BUSINESS.hours}
              <span className="ln" aria-hidden="true" />
            </div>
            <div className="free-pill">
              <b>Everyone Free</b>
              <span>Until Midnight</span>
            </div>
            <div className="cta-row">
              <a className="cta-btn primary" href={`/book?date=${next.iso}&experience=rsvp`}>RSVP Free</a>
              <a className="cta-btn secondary" href={`/book?date=${next.iso}`}>Book a VIP Section</a>
            </div>
          </div>
          <a className="hero-flyer" href={`/book?date=${next.iso}`} aria-label="Book this Friday">
            <img src="/images/flyer.jpg" alt="Feature Fridays flyer: everyone free until midnight, 10 PM to 4 AM, 25 and up, BYOB" />
          </a>
        </div>
      </section>

      <section className="band" aria-label="House rules">
        <HouseRules />
      </section>

      <section className="panels" aria-label="Upcoming Fridays">
        <div className="sec-head">
          <div className="sec-eyebrow">Mark Your Calendar</div>
          <h2>Upcoming Fridays</h2>
        </div>
        <div className="fridays-grid">
          {fridays.map((f) => (
            <a key={f.iso} className="friday-card" href={`/book?date=${f.iso}`}>
              <span className="friday-month">{f.month}</span>
              <span className="friday-day">{f.day}</span>
              <span className="friday-theme">{f.theme}</span>
              <span className="friday-cta">Reserve</span>
            </a>
          ))}
        </div>
      </section>

      <section className="panels" aria-label="RSVP, VIP tables and sections">
        <div className="sec-head">
          <div className="sec-eyebrow">For RSVP, VIP Tables &amp; Sections</div>
          <h2>Choose Your Night</h2>
        </div>
        <div className="experiences-grid">
          {EXPERIENCES.map((x) => (
            <a key={x.id} className={`experience-card${x.popular ? ' is-popular' : ''}`} href={`/book?date=${next.iso}&experience=${x.id}`}>
              {x.popular && <span className="experience-card-badge">Most Booked</span>}
              <span className="experience-card-tag">{x.tagline}</span>
              <span className="experience-card-label">{x.name}</span>
              <span className="experience-card-price">{priceLabel(x)}</span>
              <span className="experience-card-note">{x.description}</span>
              <span className="experience-card-cta">{x.pricing === 'free' ? 'Get on the list' : 'Reserve now'}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="panels location" aria-label="Location">
        <div className="location-inner frame">
          <div className="inner">
            <div className="sec-eyebrow">Pull Up</div>
            <h2 className="location-addr">{BUSINESS.address}</h2>
            <p className="location-city">{BUSINESS.cityLine} · Every Friday · {BUSINESS.hours}</p>
            <div className="cta-row">
              <a className="cta-btn secondary" href={BUSINESS.mapHref} target="_blank" rel="noreferrer">Get Directions</a>
              <a className="cta-btn primary" href={BUSINESS.smsHref}>Text {BUSINESS.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
