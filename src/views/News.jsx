import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  CalendarDays,
  Tag as TagIcon,
  X,
  Share2,
  Mail,
} from 'lucide-react';
import { NEWS } from '../data';
import {
  Container,
  Section,
  SectionHead,
  Eyebrow,
  Btn,
  Card,
  Tag,
  Reveal,
  Modal,
  cx,
  useToast,
} from '../ui';

const CATS = ['All', 'Financial', 'Operations', 'Sustainability', 'Corporate', 'Partnership'];

function PageHeader({ onNavigate }) {
  return (
    <div className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="newsGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0v48" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#newsGrid)" />
        </svg>
      </div>
      <Container className="relative py-12 md:py-14">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
          <button onClick={() => onNavigate('home')} className="transition hover:text-amber-light">Home</button>
          <span>/</span>
          <span className="text-white/70">News</span>
        </div>
        <div className="mt-6 animate-fadeUp">
          <Eyebrow dark>Newsroom &amp; Disclosures</Eyebrow>
          <h1 className="mt-4 max-w-2xl text-[31px] font-extrabold leading-[1.08] tracking-[-0.032em] sm:text-[38px] md:text-[44px]">
            Announcements, results and operational updates.
          </h1>
          <p className="mt-4 max-w-xl text-[14.5px] leading-[1.7] text-white/65">
            Material information is published here simultaneously with submission to the Indonesia
            Stock Exchange.
          </p>
        </div>
      </Container>
    </div>
  );
}

export default function News({ onNavigate, onContact }) {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(null);
  const toast = useToast();

  const list = useMemo(() => {
    let l = cat === 'All' ? NEWS : NEWS.filter((n) => n.cat === cat);
    if (query.trim()) {
      const q = query.toLowerCase();
      l = l.filter((n) => (n.title + n.excerpt + n.cat).toLowerCase().includes(q));
    }
    return l;
  }, [cat, query]);

  const featured = NEWS.find((n) => n.featured);
  const rest = list.filter((n) => !n.featured || cat !== 'All' || query.trim());
  const gridItems = cat === 'All' && !query.trim() ? NEWS.filter((n) => !n.featured) : list;

  return (
    <>
      <PageHeader onNavigate={onNavigate} />

      <Section bg="white" pad="py-14 md:py-16">
        <Container>
          {/* Featured */}
          {cat === 'All' && !query.trim() && featured && (
            <Reveal>
              <button
                onClick={() => setOpen(featured)}
                className="group mb-10 block w-full overflow-hidden border border-line bg-white text-left transition-all hover:shadow-lift"
              >
                <div className="grid md:grid-cols-[1.05fr_0.95fr]">
                  <div className="flex flex-col justify-center p-7 md:p-10">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Tag tone="amber">Featured</Tag>
                      <Tag tone="mist">{featured.cat}</Tag>
                      <span className="text-[11px] font-semibold text-slateink">{featured.date}</span>
                    </div>
                    <h2 className="mt-5 text-[24px] font-extrabold leading-[1.18] tracking-[-0.028em] text-charcoal transition-colors group-hover:text-navy sm:text-[30px]">
                      {featured.title}
                    </h2>
                    <p className="mt-4 max-w-lg text-[14px] leading-[1.75] text-slateink">
                      {featured.excerpt}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.13em] text-navy">
                      Read announcement
                      <ArrowRight
                        size={15}
                        strokeWidth={2.6}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                  <div className="relative min-h-[220px] overflow-hidden border-t border-line bg-navy md:border-l md:border-t-0">
                    <svg viewBox="0 0 400 320" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
                      <defs>
                        <linearGradient id="ng" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#0E2749" />
                          <stop offset="100%" stopColor="#0B1F3A" />
                        </linearGradient>
                      </defs>
                      <rect width="400" height="320" fill="url(#ng)" />
                      <g opacity=".5" stroke="#2A4A78">
                        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                          <line key={i} x1="0" y1={i * 50} x2="400" y2={i * 50} />
                        ))}
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                          <line key={i} x1={i * 55} y1="0" x2={i * 55} y2="320" />
                        ))}
                      </g>
                      {/* rising bars */}
                      {[62, 96, 130, 168, 214].map((h, i) => (
                        <rect
                          key={i}
                          x={62 + i * 58}
                          y={272 - h}
                          width="30"
                          height={h}
                          fill={i === 4 ? '#D97706' : '#1B4079'}
                        />
                      ))}
                      <path
                        d="M77 210 L135 176 L193 142 L251 104 L309 58"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2"
                        strokeDasharray="5 4"
                      />
                      <text x="62" y="300" fill="#7C93B4" fontSize="10" letterSpacing="1.5">9M 2026 RESULTS</text>
                    </svg>
                  </div>
                </div>
              </button>
            </Reveal>
          )}

          {/* filters */}
          <div className="flex flex-col gap-4 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {CATS.map((c) => {
                const active = cat === c;
                const count = c === 'All' ? NEWS.length : NEWS.filter((n) => n.cat === c).length;
                return (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={cx(
                      'flex items-center gap-2 px-3 py-1.5 text-[11.5px] font-bold transition-all',
                      active ? 'bg-navy text-white' : 'bg-mist text-slateink hover:text-navy'
                    )}
                  >
                    {c}
                    <span className={cx('text-[9px] tabular-nums', active ? 'text-white/60' : 'text-slateink/60')}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="relative">
              <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slateink/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search newsroom…"
                aria-label="Search news"
                className="h-9 w-full border border-line bg-white pl-8 pr-3 text-[12px] text-charcoal placeholder:text-slateink/50 focus:border-navy focus:outline-none md:w-[240px]"
              />
            </div>
          </div>

          {/* grid */}
          {gridItems.length === 0 ? (
            <div className="py-20 text-center">
              <TagIcon size={22} className="mx-auto text-slateink/30" />
              <p className="mt-3 text-[13.5px] font-semibold text-charcoal">No announcements found</p>
              <p className="mt-1 text-[12px] text-slateink">Adjust the category filter or search keyword.</p>
              <button
                onClick={() => {
                  setCat('All');
                  setQuery('');
                }}
                className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-amber hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gridItems.map((n, i) => (
                <Reveal key={n.id} delay={(i % 3) * 70}>
                  <button
                    onClick={() => setOpen(n)}
                    className="group flex h-full w-full flex-col border border-line bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-navy/25 hover:shadow-lift"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-amber">{n.cat}</span>
                      <span className="text-[10.5px] font-semibold tabular-nums text-slateink/70">{n.date}</span>
                    </div>
                    <h3 className="mt-4 text-[15px] font-extrabold leading-snug tracking-[-0.018em] text-charcoal transition-colors group-hover:text-navy">
                      {n.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[12.5px] leading-[1.7] text-slateink">{n.excerpt}</p>
                    <span className="mt-5 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slateink/70 transition-colors group-hover:text-navy">
                        Read more
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="text-slateink/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber"
                      />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-line bg-mist/70 p-6 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <Mail size={17} className="mt-0.5 text-amber" />
              <div>
                <p className="text-[13px] font-bold text-charcoal">Media enquiries</p>
                <p className="mt-0.5 text-[12px] text-slateink">
                  Our corporate communications team responds within one business day.
                </p>
              </div>
            </div>
            <Btn variant="primary" icon={ArrowRight} onClick={onContact}>
              Contact Communications
            </Btn>
          </div>
        </Container>
      </Section>

      {/* Article modal */}
      <Modal open={!!open} onClose={() => setOpen(null)} size="lg" label="News announcement">
        {open && (
          <div>
            <div className="border-b border-line bg-mist/60 px-6 py-5 pr-14 md:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <Tag tone="amber">{open.cat}</Tag>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slateink">
                  <CalendarDays size={12} /> {open.date}
                </span>
              </div>
              <h2 className="mt-3 text-[21px] font-extrabold leading-[1.22] tracking-[-0.025em] text-charcoal md:text-[25px]">
                {open.title}
              </h2>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-slateink/70">
                PT. Sorong Energi Tbk. · Corporate Disclosure · SRGE
              </p>
            </div>
            <div className="px-6 py-6 md:px-8">
              <p className="text-[14.5px] font-semibold leading-[1.7] text-charcoal">{open.excerpt}</p>
              <div className="mt-4 space-y-3.5 text-[13.5px] leading-[1.8] text-slateink">
                <p>
                  Sorong, {open.date} — PT. Sorong Energi Tbk. (IDX: SRGE) today released the
                  following update to shareholders and the investing public. The information
                  contained in this announcement is material and has been submitted to the
                  Indonesia Stock Exchange concurrently with publication.
                </p>
                <p>
                  Management will host a briefing for analysts and investors to discuss the
                  implications of this announcement. Presentation materials and a transcript will be
                  made available in the Investor Relations section of this website within two
                  business days.
                </p>
                <p>
                  This announcement may contain forward-looking statements that involve risks and
                  uncertainties. Actual outcomes may differ materially from those expressed or
                  implied. The Company undertakes no obligation to update any forward-looking
                  statement.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                <Btn
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    toast('Full announcement (PDF · 420 KB) saved to your device.', {
                      title: 'Download complete',
                    });
                    setOpen(null);
                  }}
                >
                  Download full PDF
                </Btn>
                <Btn
                  variant="outline"
                  size="sm"
                  icon={Share2}
                  iconRight={false}
                  onClick={() => toast('Link copied to clipboard.', { title: 'Share' })}
                >
                  Copy link
                </Btn>
                <button
                  onClick={() => setOpen(null)}
                  className="ml-auto text-[11px] font-bold uppercase tracking-[0.12em] text-slateink hover:text-navy"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
