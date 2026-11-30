import PageHeader from '../components/PageHeader';
import HouseRules from '../components/HouseRules';
import { BUSINESS } from '../data/business';
import { DEPOSIT_RATE, EXTRA_GUEST_RATE, money } from '../data/pricing';

const STEPS = [
  { n: 'I', title: 'Pick your Friday', body: 'Choose the night and the theme you want to pull up to.' },
  { n: 'II', title: 'RSVP or go VIP', body: 'Get on the free list, prepay after-midnight entry, or lock in a booth or section.' },
  { n: 'III', title: 'Pay your way', body: `Pay with Zelle, Cash App or Venmo. Sections need a ${DEPOSIT_RATE * 100}% deposit to hold. Free RSVPs pay nothing.` },
  { n: 'IV', title: 'Pull up', body: 'Show your booking code and physical ID at the door. Your host walks you to your section.' },
];

export default function HowItWorks() {
  return (
    <div className="page">
      <PageHeader title="How It Works" sub="From the guest list to your section" />
      <div className="steps">
        {STEPS.map((s) => (
          <div key={s.n} className="step frame">
            <div className="inner">
              <div className="step-n">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="rules-wrap"><HouseRules /></div>
      <section className="policy">
        <h2>Booking Policies</h2>
        <ul className="policy-list">
          <li><b>Free RSVP.</b> Good for entry before midnight. After 12 AM, standard door price applies.</li>
          <li><b>Sections.</b> A {DEPOSIT_RATE * 100}% deposit holds your booth or section. The balance is due by 6 PM the Friday of the event.</li>
          <li><b>Arrival.</b> Sections are held until 12:30 AM. After that, they may be released without a refund.</li>
          <li><b>Extra guests.</b> {money(EXTRA_GUEST_RATE)} each over the guests included, up to the section maximum.</li>
          <li><b>Cancellations.</b> Full refund 72+ hours before the event, or move to another Friday up to 24 hours before.</li>
          <li><b>BYOB.</b> Guests 25+ only. No glass bottles on the dance floor. Management may refuse entry to anyone not meeting the dress code.</li>
        </ul>
      </section>
      <div className="cta-row">
        <a className="cta-btn primary" href="/book">RSVP / Book VIP</a>
        <a className="cta-btn secondary" href={BUSINESS.smsHref}>Questions? Text {BUSINESS.phoneDisplay}</a>
      </div>
    </div>
  );
}
