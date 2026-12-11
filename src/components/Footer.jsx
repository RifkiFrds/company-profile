import React from 'react';
import { Mail, Phone, MapPin, Globe, FileText, Radio, Clock } from 'lucide-react';
import { COMPANY, CONTACT_OFFICES } from '../data';
import { Container, cx } from '../ui';
import { Logomark, NAV } from './Navbar';

const QUICK = [
  ['Company Profile', 'about'],
  ['Operations & Assets', 'operations'],
  ['Sustainability & ESG', 'sustainability'],
  ['Investor Relations', 'investors'],
  ['Newsroom', 'news'],
  ['Contact Us', 'contact'],
];

const IR_LINKS = [
  'Annual Reports',
  'Quarterly Reports',
  'Public Expose',
  'GCG Documents',
  'Shareholder Information',
  'Financial Calendar',
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="footGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0v40" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footGrid)" />
        </svg>
      </div>

      <Container className="relative">
        {/* top strip */}
        <div className="flex flex-col gap-5 border-b border-white/10 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <Logomark tone="white" className="h-10 w-10" />
            <div>
              <p className="text-[15px] font-extrabold tracking-[-0.02em] text-white">
                PT. Sorong Energi <span className="text-amber-light">Tbk.</span>
              </p>
              <p className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-white/40">
                Integrated Energy · Eastern Indonesia
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">
              IDX: SRGE
            </span>
            <span className="border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/60">
              ISO 14001
            </span>
            <span className="border border-amber/40 bg-amber/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-light">
              IDR 2,480 · +1.85%
            </span>
          </div>
        </div>

        {/* 4 columns */}
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* col 1 */}
          <div>
            <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-amber-light">
              Company
            </h3>
            <p className="mt-4 text-[12.5px] leading-[1.75] text-white/55">
              An integrated Indonesian energy company operating across upstream oil &amp; gas,
              renewable generation and energy infrastructure in Eastern Indonesia.
            </p>
            <div className="mt-5 flex gap-2">
              {[Globe, FileText, Radio].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={['Corporate website', 'Annual reports', 'Media releases'][i]}
                  className="flex h-8 w-8 items-center justify-center border border-white/15 text-white/55 transition hover:border-amber hover:bg-amber hover:text-white"
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* col 2 */}
          <div>
            <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-amber-light">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK.map(([label, id]) => (
                <li key={id}>
                  <button
                    onClick={() => onNavigate(id)}
                    className="group flex items-center gap-1.5 text-[12.5px] text-white/60 transition hover:text-white"
                  >
                    <span className="h-px w-0 bg-amber transition-all duration-200 group-hover:w-2.5" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* col 3 */}
          <div>
            <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-amber-light">
              Investor Relations
            </h3>
            <ul className="mt-4 space-y-2.5">
              {IR_LINKS.map((l) => (
                <li key={l}>
                  <button
                    onClick={() => onNavigate('investors')}
                    className="group flex items-center gap-1.5 text-left text-[12.5px] text-white/60 transition hover:text-white"
                  >
                    <span className="h-px w-0 bg-amber transition-all duration-200 group-hover:w-2.5" />
                    {l}
                  </button>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${COMPANY.irEmail}`}
              className="mt-5 inline-flex items-center gap-2 border border-white/15 px-3 py-2 text-[11px] font-semibold text-white/75 transition hover:border-amber hover:text-white"
            >
              <Mail size={12} className="text-amber-light" />
              {COMPANY.irEmail}
            </a>
          </div>

          {/* col 4 */}
          <div>
            <h3 className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-amber-light">
              Offices
            </h3>
            <div className="mt-4 space-y-5">
              {CONTACT_OFFICES.map((o) => (
                <div key={o.id}>
                  <p className="flex items-center gap-1.5 text-[11.5px] font-bold text-white">
                    <MapPin size={11} className="shrink-0 text-amber-light" />
                    {o.label}
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-[1.65] text-white/50">
                    {o.lines.slice(0, 3).join(', ')}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/45">
                    <Phone size={10} /> {o.phone}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 break-all text-[11px] text-white/45">
                    <Mail size={10} className="shrink-0 text-amber-light/70" /> {o.email}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[10.5px] text-white/35">
                    <Clock size={10} /> {o.hours}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* legal bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[11px] text-white/45">
            © 2026 PT. Sorong Energi Tbk. All rights reserved. Registered in the Republic of
            Indonesia.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {['Privacy Policy', 'Terms of Use', 'Whistleblowing', 'Cookie Notice'].map((l) => (
              <button
                key={l}
                onClick={() => onNavigate('contact')}
                className="text-[11px] text-white/45 transition hover:text-amber-light"
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <p className="pb-6 text-[10px] leading-[1.7] text-white/30">
          PT. Sorong Energi Tbk. is listed on the Indonesia Stock Exchange under the ticker SRGE.
          This website is provided for information purposes only and does not constitute an offer to
          sell or a solicitation of an offer to buy any securities. Forward-looking statements
          reflect management&rsquo;s current expectations and are subject to risks and uncertainties.
        </p>
      </Container>

      {/* amber rule */}
      <div className="h-[3px] w-full bg-gradient-to-r from-amber via-amber to-amber/20" />
    </footer>
  );
}
