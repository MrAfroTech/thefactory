import SiteNav from './components/SiteNav';
import SiteFooter from './components/SiteFooter';
import Homepage from './components/Homepage';
import Vip from './pages/Vip';
import HowItWorks from './pages/HowItWorks';
import Faq from './pages/Faq';
import Book from './pages/Book';

/** Minimal path routing (no react-router), same as Tampa Luxury Shuttles. */
function resolvePage() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/vip' || path === '/sections') return 'vip';
  if (path === '/how-it-works') return 'how';
  if (path === '/faq') return 'faq';
  if (path === '/book' || path === '/rsvp') return 'book';
  return 'home';
}

export default function App() {
  const page = resolvePage();
  let content = <Homepage />;
  if (page === 'vip') content = <Vip />;
  else if (page === 'how') content = <HowItWorks />;
  else if (page === 'faq') content = <Faq />;
  else if (page === 'book') content = <Book />;

  return (
    <>
      <SiteNav />
      {content}
      <SiteFooter />
    </>
  );
}
