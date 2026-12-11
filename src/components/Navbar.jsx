import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, TrendingUp, ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY } from '../data';
import { cx, Container } from '../ui';

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'operations', label: 'Operations' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'investors', label: 'Investor Relations' },
  { id: 'news', label: 'News' },
];

export function Logomark({ className, tone = 'navy' }) {
  const navy = tone === 'navy' ? '#0B1F3A' : '#FFFFFF';
  return (
    <svg viewBox="0 0 40 40" className={cx('h-9 w-9', className)} aria-hidden="true">
      <rect x="0.5" y="0.5" width="39" height="39" fill={tone === 'navy' ? '#0B1F3A' : '#FFFFFF'} />
      <path d="M11 29V11h4.2v14h8.6v4H11Z" fill={tone === 'navy' ? '#FFFFFF' : '#0B1F3A'} />
      <path d="M27.4 11v18" stroke="#D97706" strokeWidth="2.6" />
      <path d="M23.4 15.2 31.4 11v4.6l-8 4.2v-4.6Z" fill="#D97706" />
      <path d="M23.4 24.8 31.4 20.6V25.2l-8 4.2v-4.6Z" fill="#D97706" opacity=".55" />
    </svg>
  );
}

export function TickerBadge({ compact = false, className }) {
  const up = COMPANY.changePct >= 0;
  return (
    <div
      className={cx(
        'flex items-center gap-2.5 border border-line bg-mist px-2.5 py-[7px]',
        compact && 'px-2 py-1.5',
        className
      )}
    >
      <span className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 sm:block" />
      <span className="whitespace-nowrap text-[11.5px] font-bold tracking-[0.04em] text-charcoal">
        {COMPANY.exchange}: <span className="text-navy">{COMPANY.ticker}</span>
      </span>
      <span className="h-3 w-px bg-line" />
      <span className="whitespace-nowrap text-[11.5px] font-semibold tabular-nums text-slateink">
        IDR {COMPANY.price.toLocaleString('en-US')}
      </span>
      <span
        className={cx(
          'flex items-center gap-1 whitespace-nowrap text-[11.5px] font-bold tabular-nums',
          up ? 'text-emerald-600' : 'text-red-600'
        )}
      >
        <TrendingUp size={12} strokeWidth={2.6} className={up ? '' : 'rotate-180'} />
        {up ? '+' : ''}
        {COMPANY.changePct.toFixed(2)}%
      </span>
    </div>
  );
}

export default function Navbar({ view, onNavigate, onContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
      lastScroll.current = window.scrollY;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* utility strip */}
      <div className="hidden bg-navy md:block">
        <Container className="flex h-9 items-center justify-between">
          <p className="text-[11px] font-medium tracking-[0.06em] text-white/55">
            Indonesia Stock Exchange · Main Board · Energy Sector · Constituent of IDX ESG Leaders
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${COMPANY.irEmail}`}
              className="text-[11px] font-semibold tracking-[0.04em] text-white/70 transition hover:text-amber-light"
            >
              {COMPANY.irEmail}
            </a>
            <span className="h-3 w-px bg-white/15" />
            <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-white/70">
              <Phone size={11} /> +62 21 5140 2200
            </span>
          </div>
        </Container>
      </div>

      <header
        className={cx(
          'sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300',
          scrolled ? 'border-line shadow-[0_4px_20px_-12px_rgba(11,31,58,0.25)]' : 'border-line/70'
        )}
      >
        <Container className="flex h-[70px] items-center justify-between gap-4">
          {/* Brand */}
          <button
            onClick={() => go('home')}
            className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            aria-label="PT. Sorong Energi Tbk. — Home"
          >
            <Logomark className="shrink-0 transition-transform duration-300 group-hover:scale-[1.04]" />
            <span className="whitespace-nowrap leading-none">
              <span className="block whitespace-nowrap text-[14px] font-extrabold tracking-[-0.02em] text-navy xl:text-[15px]">
                PT. Sorong Energi <span className="text-amber">Tbk.</span>
              </span>
              <span className="mt-[5px] block whitespace-nowrap text-[8.5px] font-bold uppercase tracking-[0.15em] text-slateink/70 xl:text-[9px] xl:tracking-[0.17em]">
                Powering Eastern Indonesia
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0 xl:flex" aria-label="Main navigation">
            {NAV.map((n) => {
              const active = view === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  aria-current={active ? 'page' : undefined}
                  className={cx(
                    'relative whitespace-nowrap px-2.5 py-2 text-[12.5px] font-semibold tracking-[-0.01em] transition-colors 2xl:px-3.5 2xl:text-[13px]',
                    active ? 'text-navy' : 'text-slateink hover:text-navy'
                  )}
                >
                  {n.label}
                  <span
                    className={cx(
                      'absolute inset-x-2.5 -bottom-[1px] h-[2px] origin-left bg-amber transition-transform duration-300 2xl:inset-x-3.5',
                      active ? 'scale-x-100' : 'scale-x-0'
                    )}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right cluster */}
          <div className="flex shrink-0 items-center gap-3">
            <TickerBadge className="hidden xl:flex 2xl:flex" />
            <button
              onClick={onContact}
              className="group hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap bg-amber px-3.5 text-[12px] font-bold tracking-[0.01em] text-white transition-colors hover:bg-[#B86405] sm:inline-flex xl:px-4 xl:text-[12.5px]"
            >
              Contact Us
              <ArrowUpRight
                size={15}
                strokeWidth={2.6}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex h-10 w-10 items-center justify-center border border-line text-navy transition hover:border-navy xl:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </Container>

        {/* scroll progress */}
        <div className="absolute inset-x-0 -bottom-px h-[2px] bg-transparent">
          <div className="h-full bg-amber/80 transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm animate-fadeIn" onClick={() => setOpen(false)} />
          <div className="absolute inset-x-0 top-0 max-h-[92vh] overflow-y-auto bg-white shadow-lift animate-fadeUp">
            <div className="flex h-[70px] items-center justify-between border-b border-line px-5">
              <div className="flex items-center gap-2.5">
                <Logomark className="h-8 w-8" />
                <span className="text-[13.5px] font-extrabold tracking-[-0.02em] text-navy">
                  PT. Sorong Energi Tbk.
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center border border-line text-navy"
                aria-label="Close menu"
              >
                <X size={17} />
              </button>
            </div>
            <div className="px-5 py-3">
              <TickerBadge className="w-full justify-between" />
            </div>
            <nav className="flex flex-col border-t border-line">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  className={cx(
                    'flex items-center justify-between border-b border-line px-5 py-4 text-left text-[14.5px] font-semibold transition-colors',
                    view === n.id ? 'bg-mist text-navy' : 'text-charcoal hover:bg-mist'
                  )}
                >
                  {n.label}
                  <ArrowUpRight size={16} className={view === n.id ? 'text-amber' : 'text-slateink/40'} />
                </button>
              ))}
            </nav>
            <div className="p-5">
              <button
                onClick={() => {
                  setOpen(false);
                  onContact();
                }}
                className="flex h-12 w-full items-center justify-center gap-2 bg-amber text-[13px] font-bold uppercase tracking-[0.1em] text-white"
              >
                Contact Us <ArrowUpRight size={16} strokeWidth={2.6} />
              </button>
              <p className="mt-4 text-center text-[11px] text-slateink">{COMPANY.irEmail}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
