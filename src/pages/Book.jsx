import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { BUSINESS, upcomingFridays } from '../data/business';
import {
  EXPERIENCES,
  ADD_ONS,
  GRATUITY_OPTIONS,
  PAYMENT_METHODS,
  EXTRA_GUEST_RATE,
  DEPOSIT_RATE,
  SERVICE_FEE_RATE,
  money,
  priceLabel,
  quote,
} from '../data/pricing';

const ARRIVALS = ['10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM', '12:00 AM', '12:30 AM', '1:00 AM'];
const OCCASIONS = ['Just vibes', 'Birthday', 'Girls night', 'Guys night', 'Date night', 'Celebration', 'Work outing'];

function stepsFor(x) {
  if (!x) return ['Friday', 'Experience'];
  if (x.pricing === 'free') return ['Friday', 'Experience', 'Party', 'Details'];
  if (x.pricing === 'per-person') return ['Friday', 'Experience', 'Party', 'Details', 'Checkout'];
  return ['Friday', 'Experience', 'Party', 'Extras', 'Details', 'Checkout'];
}

function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'FF-';
  for (let i = 0; i < 5; i += 1) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export default function Book() {
  const fridays = useMemo(() => upcomingFridays(8), []);
  const params = new URLSearchParams(window.location.search);
  const startDate = fridays.some((f) => f.iso === params.get('date')) ? params.get('date') : '';
  const startExp = EXPERIENCES.some((x) => x.id === params.get('experience')) ? params.get('experience') : '';

  const [date, setDate] = useState(startDate);
  const [expId, setExpId] = useState(startExp);
  const experience = EXPERIENCES.find((x) => x.id === expId);
  const steps = stepsFor(experience);
  const [stepName, setStepName] = useState(!startDate ? 'Friday' : !startExp ? 'Experience' : 'Party');
  const step = Math.max(steps.indexOf(stepName), 0);

  const [party, setParty] = useState({ guests: experience ? Math.min(experience.included, 4) : 4, arrival: '10:30 PM', occasion: 'Just vibes', names: '', notes: '' });
  const [addOns, setAddOns] = useState([]);
  const [contact, setContact] = useState({ name: '', phone: '', email: '', instagram: '' });
  const [gratuity, setGratuity] = useState(18);
  const [payInFull, setPayInFull] = useState(false);
  const [method, setMethod] = useState('');
  const [agree, setAgree] = useState(false);
  const [booking, setBooking] = useState(null);
  const [errors, setErrors] = useState({});

  const friday = fridays.find((f) => f.iso === date);
  const maxGuests = experience ? experience.max : 10;
  const guests = Math.min(Math.max(party.guests, 1), maxGuests);
  const q = useMemo(() => quote({ experience, guests, addOns, gratuity, payInFull }), [experience, guests, addOns, gratuity, payInFull]);
  const isFree = experience?.pricing === 'free';

  function go(name) {
    setErrors({});
    setStepName(name);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function chooseDate(iso) {
    setDate(iso);
    go(expId ? 'Party' : 'Experience');
  }

  function chooseExperience(id) {
    const x = EXPERIENCES.find((e) => e.id === id);
    setExpId(id);
    setParty((p) => ({ ...p, guests: x.pricing === 'table' ? x.included : Math.min(p.guests, x.max) }));
    setAddOns([]);
    go('Party');
  }

  function validate(name) {
    const e = {};
    if (name === 'Details') {
      if (!contact.name.trim()) e.name = 'Enter your name';
      if (contact.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a 10-digit phone';
      if (!/^\S+@\S+\.\S+$/.test(contact.email)) e.email = 'Enter a valid email';
      if (isFree && !agree) e.agree = 'Please confirm the house rules';
    }
    if (name === 'Checkout') {
      if (!method) e.method = 'Choose Zelle, Cash App or Venmo';
      if (!agree) e.agree = 'Please accept the house rules & booking policies';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (!validate(stepName)) return;
    if (step === steps.length - 1) return place();
    go(steps[step + 1]);
  }

  function place() {
    setBooking({ code: makeCode(), method: PAYMENT_METHODS.find((m) => m.id === method), quote: q });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const setP = (k) => (ev) => setParty((p) => ({ ...p, [k]: k === 'guests' ? Number(ev.target.value) : ev.target.value }));
  const setC = (k) => (ev) => setContact((c) => ({ ...c, [k]: ev.target.value }));
  const toggleAddOn = (id) => setAddOns((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  if (booking) {
    return <Confirmation booking={booking} experience={experience} friday={friday} party={{ ...party, guests }} contact={contact} />;
  }

  const last = step === steps.length - 1;
  const nextLabel = !experience
    ? 'Continue'
    : !last
    ? stepName === 'Extras' && addOns.length === 0 ? 'Skip extras' : 'Continue'
    : isFree ? 'Put me on the list' : `Reserve & pay ${money(q.dueNow)}`;

  return (
    <div className="page book-page">
      <PageHeader title={isFree ? 'RSVP' : 'Reserve Your Night'} sub="RSVP free · VIP tables & sections · Pay with Zelle, Cash App or Venmo" />

      <ol className="stepper" style={{ '--steps': steps.length }} aria-label="Booking progress">
        {steps.map((label, i) => (
          <li key={label} className={i === step ? 'is-current' : i < step ? 'is-done' : ''}>
            <button type="button" disabled={i > step} onClick={() => go(label)}>
              <span className="stepper-n">{i < step ? '✓' : i + 1}</span>
              <span className="stepper-label">{label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className={`book-layout${step < 2 ? ' is-wide' : ''}`}>
        <div className="book-main">
          {stepName === 'Friday' && (
            <div className="fridays-grid fridays-grid-book" role="radiogroup" aria-label="Choose a Friday">
              {fridays.map((f, i) => (
                <button key={f.iso} type="button" role="radio" aria-checked={date === f.iso} className={`friday-card${date === f.iso ? ' selected' : ''}`} onClick={() => chooseDate(f.iso)}>
                  {i === 0 && <span className="experience-card-badge">This Friday</span>}
                  <span className="friday-month">{f.month}</span>
                  <span className="friday-day">{f.day}</span>
                  <span className="friday-theme">{f.theme}</span>
                  <span className="friday-cta">Select</span>
                </button>
              ))}
            </div>
          )}

          {stepName === 'Experience' && (
            <>
              {friday && <p className="chosen-night">{friday.long} · <em>{friday.theme}</em></p>}
              <div className="service-grid" role="radiogroup" aria-label="Experience">
                {EXPERIENCES.map((x) => (
                  <button key={x.id} type="button" role="radio" aria-checked={expId === x.id} className={`service-card${expId === x.id ? ' selected' : ''}${x.popular ? ' is-popular' : ''}`} onClick={() => chooseExperience(x.id)}>
                    {x.popular && <span className="experience-card-badge">Most Booked</span>}
                    <span className="service-tag">{x.tagline}</span>
                    <span className="service-name">{x.name}</span>
                    <span className="service-price">{priceLabel(x)}</span>
                    <ul>
                      {x.features.map((f) => (
                        <li key={f}><span className="chk">✦</span>{f}</li>
                      ))}
                    </ul>
                    <span className="service-select">{x.pricing === 'free' ? 'RSVP' : 'Select'}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {stepName === 'Party' && experience && (
            <div className="form-card">
              <h2>Your party</h2>
              <p className="form-sub">{experience.name} · {experience.description}</p>
              <div className="form-grid">
                <Field label={experience.pricing === 'table' ? `Guests (${experience.included} included, max ${experience.max})` : `Guests (max ${experience.max})`}>
                  <select value={guests} onChange={setP('guests')}>
                    {Array.from({ length: experience.max }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'guest' : 'guests'}
                        {experience.pricing === 'table' && n > experience.included ? ` (+${money((n - experience.included) * EXTRA_GUEST_RATE)})` : ''}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Arrival time">
                  <select value={party.arrival} onChange={setP('arrival')}>
                    {ARRIVALS.filter((a) => (experience.id === 'rsvp' ? !a.includes('AM') : experience.id === 'ga' ? a.includes('AM') : true)).map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Occasion">
                  <select value={party.occasion} onChange={setP('occasion')}>
                    {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </Field>
                <Field label="Names on the list (optional)" wide>
                  <textarea rows="3" placeholder="One name per line, matching each guest's ID" value={party.names} onChange={setP('names')} />
                </Field>
                {!isFree && (
                  <Field label="Notes for your host (optional)" wide>
                    <textarea rows="2" placeholder="Birthday name for the banner, song requests, anything we should know..." value={party.notes} onChange={setP('notes')} />
                  </Field>
                )}
              </div>
              {experience.id === 'rsvp' && <p className="note-gold">Free entry is good until 12 AM. Arrive by midnight!</p>}
            </div>
          )}

          {stepName === 'Extras' && (
            <div className="form-card">
              <h2>Make it a moment</h2>
              <p className="form-sub">Optional extras for your section. Skip this step if you don&apos;t need any.</p>
              <div className="addon-grid">
                {ADD_ONS.map((a) => (
                  <label key={a.id} className={`addon${addOns.includes(a.id) ? ' selected' : ''}`}>
                    <input type="checkbox" checked={addOns.includes(a.id)} onChange={() => toggleAddOn(a.id)} />
                    <span className="addon-name">{a.name}</span>
                    <span className="addon-price">+{money(a.price)}</span>
                    <span className="addon-note">{a.note}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {stepName === 'Details' && (
            <div className="form-card">
              <h2>Your details</h2>
              <p className="form-sub">We&apos;ll text your {isFree ? 'RSVP' : 'booking'} confirmation here.</p>
              <div className="form-grid">
                <Field label="Full name (as on your ID)" error={errors.name} wide>
                  <input type="text" autoComplete="name" value={contact.name} onChange={setC('name')} />
                </Field>
                <Field label="Mobile phone" error={errors.phone}>
                  <input type="tel" autoComplete="tel" placeholder="(312) 555-0123" value={contact.phone} onChange={setC('phone')} />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input type="email" autoComplete="email" value={contact.email} onChange={setC('email')} />
                </Field>
                <Field label="Instagram (optional)" wide>
                  <input type="text" placeholder="@yourhandle" value={contact.instagram} onChange={setC('instagram')} />
                </Field>
              </div>
              <Review experience={experience} friday={friday} party={{ ...party, guests }} />
              {isFree && <Agree agree={agree} setAgree={setAgree} error={errors.agree} />}
            </div>
          )}

          {stepName === 'Checkout' && (
            <div className="form-card">
              <h2>Checkout</h2>
              <p className="form-sub">Choose how much to pay now and which app to pay with.</p>

              {experience.pricing === 'table' && (
                <>
                  <h3 className="form-h3">Gratuity for your section host</h3>
                  <div className="chip-row" role="radiogroup" aria-label="Gratuity">
                    {GRATUITY_OPTIONS.map((g) => (
                      <button key={g} type="button" role="radio" aria-checked={gratuity === g} className={`chip${gratuity === g ? ' selected' : ''}`} onClick={() => setGratuity(g)}>
                        {g === 0 ? 'Cash on the night' : `${g}%`}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {q.canDeposit && (
                <>
                  <h3 className="form-h3">Amount due today</h3>
                  <div className="chip-row" role="radiogroup" aria-label="Payment amount">
                    <button type="button" role="radio" aria-checked={!payInFull} className={`chip chip-lg${!payInFull ? ' selected' : ''}`} onClick={() => setPayInFull(false)}>
                      <b>{DEPOSIT_RATE * 100}% deposit</b><span>{money(Math.round(q.total * DEPOSIT_RATE * 100) / 100)} today</span>
                    </button>
                    <button type="button" role="radio" aria-checked={payInFull} className={`chip chip-lg${payInFull ? ' selected' : ''}`} onClick={() => setPayInFull(true)}>
                      <b>Pay in full</b><span>{money(q.total)} today</span>
                    </button>
                  </div>
                </>
              )}

              <h3 className="form-h3">Payment method</h3>
              <div className="pay-grid" role="radiogroup" aria-label="Payment method">
                {PAYMENT_METHODS.map((m) => (
                  <button key={m.id} type="button" role="radio" aria-checked={method === m.id} className={`pay-card${method === m.id ? ' selected' : ''}`} style={{ '--brand': m.color }} onClick={() => setMethod(m.id)}>
                    <span className="pay-dot" aria-hidden="true" />
                    <span className="pay-name">{m.name}</span>
                    <span className="pay-handle">{m.handle}</span>
                  </button>
                ))}
              </div>
              {errors.method && <p className="field-error">{errors.method}</p>}
              <Agree agree={agree} setAgree={setAgree} error={errors.agree} policies />
            </div>
          )}

          {step > 0 && (
            <div className="book-actions">
              <button type="button" className="cta-btn secondary" onClick={() => go(steps[step - 1])}>Back</button>
              {step > 1 && <button type="button" className="cta-btn primary" onClick={next}>{nextLabel}</button>}
            </div>
          )}
        </div>

        {step >= 2 && experience && (
          <aside className="summary frame" aria-label="Price summary">
            <div className="inner">
              <div className="summary-eyebrow">{isFree ? 'Your RSVP' : 'Your reservation'}</div>
              <h3>{experience.name}</h3>
              {friday && <p className="summary-when">{friday.long} · {friday.theme}</p>}
              <p className="summary-when">{guests} {guests === 1 ? 'guest' : 'guests'} · arriving {party.arrival}</p>
              {isFree ? (
                <div className="summary-total"><span>Total</span><span>Free</span></div>
              ) : (
                <>
                  <ul className="summary-lines">
                    {q.lines.map((l) => (
                      <li key={l.label}><span>{l.label}</span><span>{money(l.amount)}</span></li>
                    ))}
                    <li className="muted"><span>Booking fee ({(SERVICE_FEE_RATE * 100).toFixed(1)}%)</span><span>{money(q.fee)}</span></li>
                    {q.tip > 0 && <li className="muted"><span>Host gratuity ({gratuity}%)</span><span>{money(q.tip)}</span></li>}
                  </ul>
                  <div className="summary-total"><span>Total</span><span>{money(q.total)}</span></div>
                  {stepName === 'Checkout' && (
                    <>
                      <div className="summary-due"><span>Due today</span><span>{money(q.dueNow)}</span></div>
                      {q.balance > 0 && <div className="summary-bal"><span>Balance (by 6 PM Friday)</span><span>{money(q.balance)}</span></div>}
                    </>
                  )}
                </>
              )}
              <p className="summary-help">Questions? Text <a href={BUSINESS.smsHref}>{BUSINESS.phoneDisplay}</a></p>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function Field({ label, error, wide, children }) {
  return (
    <label className={`field${wide ? ' wide' : ''}${error ? ' has-error' : ''}`}>
      <span className="field-label">{label}</span>
      {children}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

function Agree({ agree, setAgree, error, policies }) {
  return (
    <>
      <label className="agree">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span>
          Everyone in my party is 25+ with a physical ID and will follow the dress code
          {policies && <> and the <a href="/how-it-works" target="_blank" rel="noreferrer">booking policies</a></>}.
        </span>
      </label>
      {error && <p className="field-error">{error}</p>}
    </>
  );
}

function Review({ experience, friday, party }) {
  return (
    <div className="review">
      <h3>Night summary</h3>
      <dl>
        <dt>Night</dt><dd>{friday?.long} · {friday?.theme}</dd>
        <dt>Experience</dt><dd>{experience?.name}</dd>
        <dt>Guests</dt><dd>{party.guests}</dd>
        <dt>Arrival</dt><dd>{party.arrival}</dd>
        <dt>Occasion</dt><dd>{party.occasion}</dd>
      </dl>
    </div>
  );
}

function Confirmation({ booking, experience, friday, party, contact }) {
  const { code, method, quote: q } = booking;
  const isFree = experience.pricing === 'free';
  const [copied, setCopied] = useState('');

  function copy(text, key) {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(key);
      window.setTimeout(() => setCopied(''), 1600);
    });
  }

  return (
    <div className="page book-page">
      <PageHeader
        title={isFree ? "You're on the List" : "You're Almost Booked"}
        sub={isFree ? `${friday.long} · Free until midnight` : `Send ${money(q.dueNow)} with ${method.name} to lock in your ${experience.name}`}
      />
      <div className="confirm-wrap">
        <div className="confirm-card frame">
          <div className="inner">
            <div className="summary-eyebrow">{isFree ? 'RSVP code' : 'Booking code'}</div>
            <div className="confirm-code">
              {code}
              <button type="button" className="copy-btn" onClick={() => copy(code, 'code')}>{copied === 'code' ? 'Copied' : 'Copy'}</button>
            </div>

            {isFree ? (
              <div className="free-pill free-pill-confirm">
                <b>Everyone Free</b>
                <span>Until Midnight</span>
              </div>
            ) : (
              <div className="pay-box" style={{ '--brand': method.color }}>
                <div className="pay-box-head"><span className="pay-dot" aria-hidden="true" /><span>Pay with {method.name}</span></div>
                <div className="pay-box-amount">{money(q.dueNow)}</div>
                <div className="pay-box-handle">
                  <span>{method.handleLabel}</span>
                  <b>{method.handle}</b>
                  <button type="button" className="copy-btn" onClick={() => copy(method.handle, 'handle')}>{copied === 'handle' ? 'Copied' : 'Copy'}</button>
                </div>
                <ol className="pay-steps">
                  {method.steps.map((s) => <li key={s}>{s.replace('your booking code', code)}</li>)}
                </ol>
              </div>
            )}

            <p className="confirm-note">
              {isFree ? (
                <>Show this code and your physical ID at the door before <b>12 AM</b>. We&apos;ll text a reminder to {contact.phone} on Friday afternoon.</>
              ) : (
                <>
                  Your {experience.name.toLowerCase()} is held for <b>2 hours</b> while we wait for payment. Once it arrives, we&apos;ll text a confirmation to {contact.phone}.
                  {q.balance > 0 && <> The remaining <b>{money(q.balance)}</b> is due by 6 PM on {friday.long}.</>}
                </>
              )}
            </p>
          </div>
        </div>

        <div className="review confirm-review">
          <h3>Reservation</h3>
          <dl>
            <dt>Name</dt><dd>{contact.name}</dd>
            <dt>Night</dt><dd>{friday.long} · {friday.theme}</dd>
            <dt>Experience</dt><dd>{experience.name}</dd>
            <dt>Guests</dt><dd>{party.guests}</dd>
            <dt>Arrival</dt><dd>{party.arrival}</dd>
            <dt>Where</dt><dd>{BUSINESS.address}, {BUSINESS.cityLine}</dd>
            {!isFree && <><dt>Total</dt><dd>{money(q.total)}</dd></>}
          </dl>
          <div className="cta-row">
            <a className="cta-btn secondary" href={BUSINESS.mapHref} target="_blank" rel="noreferrer">Directions</a>
            <a className="cta-btn secondary" href={BUSINESS.smsHref}>Text {BUSINESS.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
