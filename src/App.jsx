import React, { useCallback, useEffect, useState } from 'react';
import { ArrowUp, MessageSquare, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DivisionModal from './components/DivisionModal';
import { ToastProvider, cx } from './ui';
import Home from './views/Home';
import About from './views/About';
import Operations from './views/Operations';
import Sustainability from './views/Sustainability';
import Investors from './views/Investors';
import News from './views/News';
import Contact from './views/Contact';

const VALID = ['home', 'about', 'operations', 'sustainability', 'investors', 'news', 'contact'];

const TITLES = {
  home: 'PT. Sorong Energi Tbk. — Powering Eastern Indonesia',
  about: 'About Us — PT. Sorong Energi Tbk.',
  operations: 'Operations & Assets — PT. Sorong Energi Tbk.',
  sustainability: 'Sustainability & ESG — PT. Sorong Energi Tbk.',
  investors: 'Investor Relations — PT. Sorong Energi Tbk.',
  news: 'Newsroom — PT. Sorong Energi Tbk.',
  contact: 'Contact Us — PT. Sorong Energi Tbk.',
};

function readHash() {
  const h = window.location.hash.replace('#/', '').replace('#', '').trim();
  return VALID.includes(h) ? h : 'home';
}

function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={cx(
        'fixed bottom-5 left-5 z-[90] flex h-10 w-10 items-center justify-center border border-line bg-white text-navy shadow-card transition-all duration-300 hover:border-navy hover:bg-navy hover:text-white',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      )}
    >
      <ArrowUp size={16} strokeWidth={2.4} />
    </button>
  );
}

function AppShell() {
  const [view, setView] = useState(readHash);
  const [detail, setDetail] = useState(null);
  const [banner, setBanner] = useState(true);

  const navigate = useCallback((next) => {
    if (!VALID.includes(next)) return;
    setView(next);
    if (window.location.hash !== `#/${next}`) {
      window.history.pushState({ view: next }, '', `#/${next}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  }, []);

  useEffect(() => {
    const onPop = () => {
      setView(readHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  useEffect(() => {
    document.title = TITLES[view] || TITLES.home;
  }, [view]);

  const onContact = useCallback(() => navigate('contact'), [navigate]);

  const pages = {
    home: <Home onNavigate={navigate} onOpenDetail={setDetail} onContact={onContact} />,
    about: <About onNavigate={navigate} onOpenDetail={setDetail} />,
    operations: <Operations onNavigate={navigate} onContact={onContact} onOpenDetail={setDetail} />,
    sustainability: <Sustainability onNavigate={navigate} onContact={onContact} />,
    investors: <Investors onNavigate={navigate} onContact={onContact} />,
    news: <News onNavigate={navigate} onContact={onContact} />,
    contact: <Contact onNavigate={navigate} />,
  };

  return (
    <div className="min-h-screen bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[300] focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {banner && (
        <div className="relative bg-amber text-white">
          <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-2 px-10 py-2 text-center">
            <p className="text-[11px] font-semibold tracking-[0.02em]">
              <span className="mr-2 border border-white/40 px-1.5 py-[1px] text-[9px] font-bold uppercase tracking-[0.1em]">
                Notice
              </span>
              EGMS notice published — 18 December 2026 ·{' '}
              <button
                onClick={() => navigate('news')}
                className="underline decoration-white/50 underline-offset-2 hover:decoration-white"
              >
                View announcement
              </button>
            </p>
          </div>
          <button
            onClick={() => setBanner(false)}
            aria-label="Dismiss notice"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/80 transition hover:text-white"
          >
            <X size={13} />
          </button>
        </div>
      )}

      <Navbar view={view} onNavigate={navigate} onContact={onContact} />

      <main id="main" key={view} className="animate-fadeIn">
        {pages[view] || pages.home}
      </main>

      <Footer onNavigate={navigate} />

      <DivisionModal line={detail} onClose={() => setDetail(null)} onNavigate={navigate} />
      <ScrollTop />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppShell />
    </ToastProvider>
  );
}
