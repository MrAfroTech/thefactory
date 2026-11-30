export const BUSINESS = {
  name: 'Feature Fridays',
  city: 'Chicago',
  phoneDisplay: '312-287-3209',
  phoneHref: 'tel:+13122873209',
  smsHref: 'sms:+13122873209',
  address: '12054 S. Doty Rd.',
  cityLine: 'Chicago, IL',
  mapHref: 'https://maps.google.com/?q=12054+S+Doty+Rd+Chicago+IL',
  hours: '10 PM – 4 AM',
  freeUntil: 'Midnight',
};

export const HOUSE_RULES = [
  { big: '25+', small: 'Men & women' },
  { big: 'Stylish', small: 'Attire only' },
  { big: 'No hats', small: 'With a bib' },
  { big: 'Physical', small: 'ID required' },
  { big: 'BYOB', small: 'Bring your own' },
];

// Upcoming Fridays. Themes are mockup placeholders.
const DATED_THEMES = {
  '2026-12-04': 'All Black Affair',
  '2026-12-11': 'Ugly Sweater Edition',
  '2026-12-18': 'Holiday Edition',
  '2026-12-25': 'Christmas Night Edition',
  '2027-01-01': "New Year's Day Recovery",
};
const ROTATING_THEMES = ['Grown & Sexy Night', 'Black & Gold Edition', 'Ladies Night Out', 'R&B vs Hip-Hop'];

export function upcomingFridays(count = 8, from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  // A Friday night runs until 4 AM Saturday, so before 4 AM Saturday the
  // current Friday still counts.
  const day = d.getDay();
  let add = (5 - day + 7) % 7;
  if (day === 6 && from.getHours() < 4) add = -1;
  d.setDate(d.getDate() + add);
  return Array.from({ length: count }, (_, i) => {
    const f = new Date(d);
    f.setDate(d.getDate() + i * 7);
    const iso = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;
    return {
      iso,
      theme: DATED_THEMES[iso] || ROTATING_THEMES[i % ROTATING_THEMES.length],
      weekday: 'Friday',
      month: f.toLocaleDateString('en-US', { month: 'short' }),
      day: f.getDate(),
      long: f.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
    };
  });
}
