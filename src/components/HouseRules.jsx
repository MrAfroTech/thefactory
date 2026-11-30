import { HOUSE_RULES } from '../data/business';

export default function HouseRules() {
  return (
    <ul className="rules" aria-label="House rules">
      {HOUSE_RULES.map((r) => (
        <li key={r.big} className={r.big === 'BYOB' ? 'rules-byob' : ''}>
          <b>{r.big}</b>
          <span>{r.small}</span>
        </li>
      ))}
    </ul>
  );
}
