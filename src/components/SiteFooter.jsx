import Logo from './Logo';
import { BUSINESS } from '../data/business';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Logo size="sm" />
      <div className="foot-rule" aria-hidden="true"><span className="ln" /><span className="diamond" /><span className="ln r" /></div>
      <div className="foot-line">Every Friday · {BUSINESS.hours} · Free until {BUSINESS.freeUntil}</div>
      <a className="foot-addr" href={BUSINESS.mapHref} target="_blank" rel="noreferrer">{BUSINESS.address} · {BUSINESS.cityLine}</a>
      <div className="foot-row">
        <a href={BUSINESS.smsHref}>Text {BUSINESS.phoneDisplay}</a>
        <a href="/book">RSVP free</a>
        <a href="/vip">VIP sections</a>
      </div>
      <div className="foot-small">25+ · Physical ID required · BYOB · We accept Zelle · Cash App · Venmo</div>
    </footer>
  );
}
