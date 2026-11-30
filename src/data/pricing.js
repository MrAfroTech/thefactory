// MOCKUP PRICING - placeholder numbers until the client confirms real rates.

export const EXPERIENCES = [
  {
    id: 'rsvp',
    name: 'Free RSVP',
    tagline: 'Everyone free until midnight',
    pricing: 'free',
    price: 0,
    included: 6,
    max: 6,
    description: 'Get your name on the list. Arrive before midnight and walk in free.',
    features: ['Free entry before 12 AM', 'Up to 6 names on the list', 'Express RSVP line', 'BYOB welcome'],
  },
  {
    id: 'ga',
    name: 'After Midnight Entry',
    tagline: 'Pull up late',
    pricing: 'per-person',
    price: 50,
    included: 1,
    max: 10,
    description: 'Skip the door price. Prepaid admission for arrivals after midnight.',
    features: ['Entry after 12 AM', 'Skip the cash line', 'Priced per person', 'BYOB welcome'],
  },
  {
    id: 'booth',
    name: 'VIP Booth',
    tagline: 'Up to 6 guests',
    pricing: 'table',
    price: 375,
    included: 6,
    max: 8,
    description: 'A reserved booth for you and your crew, set up with ice and mixers on arrival.',
    features: ['Reserved booth', '6 guests included', 'Ice, mixers & cups', 'Priority entry all night'],
  },
  {
    id: 'section',
    name: 'VIP Section',
    tagline: 'Up to 10 guests',
    pricing: 'table',
    price: 750,
    included: 10,
    max: 14,
    popular: true,
    description: 'Your own roped-off section with a section host and a view of the floor.',
    features: ['Private roped section', '10 guests included', 'Dedicated section host', 'Ice, mixers & cups'],
  },
  {
    id: 'premier',
    name: 'Premier Section',
    tagline: 'Up to 15 guests',
    pricing: 'table',
    price: 1250,
    included: 15,
    max: 20,
    description: 'The best section in the house, next to the DJ, with a sparkler presentation.',
    features: ['Section next to the DJ', '15 guests included', 'Sparkler presentation', 'Host + security escort'],
  },
  {
    id: 'birthday',
    name: 'Birthday Package',
    tagline: 'Celebrate in style',
    pricing: 'table',
    price: 625,
    included: 8,
    max: 12,
    description: 'A VIP section for the birthday crew, with a DJ shout-out, sign and sparklers.',
    features: ['VIP section for 8', 'Birthday sign & DJ shout-out', 'Sparkler presentation', 'Cake table setup'],
  },
];

export const EXTRA_GUEST_RATE = 62.5;

export const ADD_ONS = [
  { id: 'refill', name: 'Ice & Mixer Refill', price: 100, note: 'A second round of ice, juice & soda' },
  { id: 'sparklers', name: 'Sparkler Presentation', price: 87.5, note: 'Lights-down sparkler walk-out' },
  { id: 'hookah', name: 'Hookah', price: 150, note: 'Premium flavor, delivered to your table' },
  { id: 'banner', name: 'Custom Banner', price: 75, note: 'Name & occasion, hung at your section' },
  { id: 'photo', name: 'Photo & Video Package', price: 187.5, note: 'Photographer stop + edited clips' },
  { id: 'parking', name: 'Reserved Parking', price: 62.5, note: '2 spots near the entrance' },
];

export const GRATUITY_OPTIONS = [0, 15, 18, 20];
export const DEPOSIT_RATE = 0.5;
export const SERVICE_FEE_RATE = 0.035; // booking fee (mock)

// PLACEHOLDER payment handles - replace with the client's real accounts before launch.
export const PAYMENT_METHODS = [
  {
    id: 'zelle',
    name: 'Zelle',
    handle: '312-287-3209',
    handleLabel: 'Send to',
    color: '#6d1ed4',
    steps: ['Open your banking app and choose Zelle', 'Send to 312-287-3209 (Feature Fridays)', 'Put your booking code in the memo'],
  },
  {
    id: 'cashapp',
    name: 'Cash App',
    handle: '$FeatureFridaysChi',
    handleLabel: 'Cashtag',
    color: '#00d64f',
    steps: ['Open Cash App and tap Pay', 'Send to $FeatureFridaysChi', 'Put your booking code in the note'],
  },
  {
    id: 'venmo',
    name: 'Venmo',
    handle: '@FeatureFridaysChi',
    handleLabel: 'Username',
    color: '#008cff',
    steps: ['Open Venmo and tap Pay / Request', 'Send to @FeatureFridaysChi', 'Put your booking code in the note'],
  },
];

export function money(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: n % 1 ? 2 : 0 });
}

export function priceLabel(x) {
  if (x.pricing === 'free') return 'Free';
  if (x.pricing === 'per-person') return `${money(x.price)}/person`;
  return money(x.price);
}

export function quote({ experience, guests, addOns, gratuity, payInFull }) {
  if (!experience) return null;
  const lines = [];
  let base = 0;
  if (experience.pricing === 'free') {
    lines.push({ label: `${experience.name} · ${guests} on the list`, amount: 0 });
  } else if (experience.pricing === 'per-person') {
    base = guests * experience.price;
    lines.push({ label: `${experience.name} · ${guests} × ${money(experience.price)}`, amount: base });
  } else {
    base = experience.price;
    lines.push({ label: experience.name, amount: base });
    if (guests > experience.included) {
      const extra = (guests - experience.included) * EXTRA_GUEST_RATE;
      lines.push({ label: `Extra guests · ${guests - experience.included} × ${money(EXTRA_GUEST_RATE)}`, amount: extra });
      base += extra;
    }
  }
  for (const id of addOns) {
    const a = ADD_ONS.find((x) => x.id === id);
    if (a) lines.push({ label: a.name, amount: a.price });
  }
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const fee = Math.round(subtotal * SERVICE_FEE_RATE * 100) / 100;
  const tip = experience.pricing === 'table' ? Math.round(base * (gratuity / 100) * 100) / 100 : 0;
  const total = Math.round((subtotal + fee + tip) * 100) / 100;
  const canDeposit = experience.pricing === 'table';
  const dueNow = payInFull || !canDeposit ? total : Math.round(total * DEPOSIT_RATE * 100) / 100;
  return { lines, subtotal, fee, tip, total, dueNow, canDeposit, balance: Math.round((total - dueNow) * 100) / 100 };
}
