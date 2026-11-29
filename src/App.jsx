import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import Landing from './Landing.jsx';
import { Nav, Footer } from './ui.jsx';
import { applyPageMeta, navigate } from './seo.js';
import './index.css';
import './v3.css';
import './theme.css';
import './v2dark.css';
import './v2inner.css';
import './v4.css';

const LegalPage = lazy(() => import('./LegalPage.jsx'));

// Smooth scrolling, matching the site feel while respecting reduced-motion preferences.
function useLenis() {
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);
}

// Old links used hash routes (#/servers, #/legal#privacy-notice) — the app
// still links to some. Rewrite them to real paths before the first render.
if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
  const [, route, anchor] = window.location.hash.split('#');
  window.history.replaceState(null, '', route + (anchor ? '#' + anchor : ''));
}

// The site is one page plus the legal page. vercel.json forwards the old addresses on the server; this does the
// same for old hash links (voxelport.in/#/support), which never reach the server.
const OLD_PAGES = {
  '/features': '#why', '/compare': '#compare', '/faq': '#faq', '/download': '#download', '/terminal': '#terminal',
  '/support': '#support', '/community': '#community', '/about': '#about', '/team': '#team', '/new-app': '#new-app',
  '/status': '#architecture', '/uptime': '#architecture', '/servers': '', '/guides': '', '/blog': '',
};
if (typeof window !== 'undefined') {
  const old = window.location.pathname.replace(/\/+$/, '').match(/^\/[\w-]+/)?.[0];
  if (old && Object.hasOwn(OLD_PAGES, old)) window.history.replaceState(null, '', '/' + OLD_PAGES[old]);
}

function routeFromPath() {
  if (typeof window === 'undefined') return 'home';
  const p = window.location.pathname.replace(/\/+$/, '');
  if (p === '') return 'home';
  return p === '/legal' ? 'legal' : 'notfound';
}

function PageFallback({ onBack, children }) {
  return (
    <div className="zine hb">
      <Nav onLogo={onBack} />
      <main lang="en" id="main-content" tabIndex={-1} className="wrap" style={{ paddingTop: 60, paddingBottom: 120, minHeight: '60vh' }}>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(routeFromPath);
  useLenis();

  useEffect(() => {
    const onNav = () => setPage(routeFromPath());
    window.addEventListener('popstate', onNav);
    return () => window.removeEventListener('popstate', onNav);
  }, []);

  useEffect(() => { applyPageMeta(page); }, [page]);

  // Arriving with a section anchor (an old address, or a link from the legal page): jump there, and again while the
  // live numbers load above it and push it down. The first touch, wheel or key press ends that.
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (page !== 'home' || !/^[\w-]+$/.test(h)) return undefined;
    const jump = () => document.getElementById(h)?.scrollIntoView({ behavior: 'instant' });
    const timers = [50, 400, 1000, 2000, 3500].map((ms) => setTimeout(jump, ms));
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    const stop = () => { timers.forEach(clearTimeout); events.forEach((e) => window.removeEventListener(e, stop)); };
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    return stop;
  }, [page]);

  const goHome = (e) => {
    if (e) e.preventDefault();
    navigate('/');
    window.scrollTo(0, 0);
  };

  if (page === 'home') return <Landing />;

  return (
    <div className="v2d v2d-inner">
    <Suspense fallback={<PageFallback onBack={goHome} />}>
      {page === 'legal' && <LegalPage onBack={goHome} />}
      {page === 'notfound' && <PageFallback onBack={goHome}><h1>Page not found</h1><p><a href="/">Back to the home page</a></p></PageFallback>}
    </Suspense>
    </div>
  );
}
