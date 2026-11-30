import PageHeader from '../components/PageHeader';
import { BUSINESS } from '../data/business';

const FAQS = [
  ['When and where is Feature Fridays?', `Every Friday from 10 PM to 4 AM at ${BUSINESS.address}, ${BUSINESS.cityLine}.`],
  ['Is it really free?', 'Yes. Everyone is free until midnight. RSVP online so your name is on the list and you can use the express line.'],
  ['What is the age requirement?', 'Men and women 25 and up. A physical ID is required; photos of IDs are not accepted.'],
  ['What is the dress code?', 'Stylish attire only. No hats with a bib (baseball caps), no athletic wear and no slides.'],
  ['Can I bring my own drinks?', 'Yes, Feature Fridays is BYOB. Booths and sections come with ice, mixers and cups, and you can add a refill at checkout.'],
  ['How do I pay for a VIP section?', 'Book online and pay a 50% deposit or the full amount with Zelle, Cash App or Venmo. Put your booking code in the payment memo so we can match it.'],
  ['Can I celebrate my birthday?', 'Absolutely. The Birthday Package includes a VIP section for 8, a birthday sign, a DJ shout-out and a sparkler presentation.'],
  ['What if I need to change my date?', 'You can move your section to another Friday up to 24 hours before the event. Text us and we will take care of it.'],
];

export default function Faq() {
  return (
    <div className="page">
      <PageHeader title="Frequently Asked Questions" />
      <div className="faq-list">
        {FAQS.map(([q, a]) => (
          <section key={q} className="faq-item">
            <h2>{q}</h2>
            <p>{a}</p>
          </section>
        ))}
      </div>
      <div className="cta-row">
        <a className="cta-btn primary" href="/book">RSVP / Book VIP</a>
        <a className="cta-btn secondary" href={BUSINESS.smsHref}>Text {BUSINESS.phoneDisplay}</a>
      </div>
    </div>
  );
}
