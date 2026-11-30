import PageHeader from '../components/PageHeader';
import { EXPERIENCES, EXTRA_GUEST_RATE, ADD_ONS, money, priceLabel } from '../data/pricing';

export default function Vip() {
  const tables = EXPERIENCES.filter((x) => x.pricing === 'table');
  return (
    <div className="page">
      <PageHeader title="VIP Tables & Sections" sub="BYOB · Ice, mixers & cups on us · 25+" />
      <div className="tier-list">
        {tables.map((x) => (
          <article key={x.id} className={`tier frame${x.popular ? ' is-popular' : ''}`}>
            <div className="inner">
              <div className="tier-head">
                <div>
                  <span className="experience-card-tag">{x.tagline}</span>
                  <h2>{x.name}</h2>
                </div>
                <span className="tier-price">{priceLabel(x)}</span>
              </div>
              <p>{x.description}</p>
              <ul>
                {x.features.map((f) => (
                  <li key={f}><span className="chk">✦</span>{f}</li>
                ))}
                <li><span className="chk">✦</span>Up to {x.max} guests ({money(EXTRA_GUEST_RATE)} each over {x.included})</li>
              </ul>
              <a className="cta-btn primary" href={`/book?experience=${x.id}`}>Reserve {x.name}</a>
            </div>
          </article>
        ))}
      </div>
      <section className="policy">
        <h2>Make It a Moment</h2>
        <ul className="policy-list">
          {ADD_ONS.map((a) => (
            <li key={a.id}><b>{a.name} · {money(a.price)}.</b> {a.note}.</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
