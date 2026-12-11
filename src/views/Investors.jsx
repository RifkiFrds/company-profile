import React, { useMemo, useRef, useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Download,
  FileText,
  ArrowRight,
  ArrowUpRight,
  Search,
  CalendarClock,
  Landmark,
  PieChart,
  ShieldCheck,
  Wallet,
  Building2,
  Mail,
} from 'lucide-react';
import { COMPANY, FINANCIALS, REVENUE_SERIES, REPORTS, REPORT_TABS } from '../data';
import {
  Container,
  Section,
  SectionHead,
  Eyebrow,
  Btn,
  Card,
  Tag,
  Reveal,
  cx,
  useToast,
  ArrowLink,
} from '../ui';

/* ───────── Page header + stock card ───────── */

function PageHeader() {
  const up = COMPANY.changePct >= 0;
  return (
    <div className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="invGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0v48" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#invGrid)" />
        </svg>
      </div>
      <div className="pointer-events-none absolute right-0 top-0 h-[380px] w-[380px] rounded-full bg-amber/[0.06] blur-[90px]" />

      <Container className="relative pb-14 pt-12 md:pb-16 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-center">
          <div className="animate-fadeUp">
            <Eyebrow dark>Investor Relations</Eyebrow>
            <h1 className="mt-4 text-[31px] font-extrabold leading-[1.08] tracking-[-0.032em] sm:text-[40px] md:text-[46px]">
              Transparent disclosure.
              <br />
              Disciplined capital allocation.
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-[1.7] text-white/65">
              Financial results, reports and governance materials for shareholders and analysts of
              PT. Sorong Energi Tbk.
            </p>
          </div>

          {/* Stock information card */}
          <div className="animate-fadeUp border border-white/15 bg-white/[0.04] backdrop-blur-sm [animation-delay:100ms]">
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Landmark size={14} className="text-amber-light" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/60">
                  Stock Information
                </span>
              </div>
              <span className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-emerald-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Live
              </span>
            </div>

            <div className="px-5 pb-4 pt-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
                    {COMPANY.exchange}: <span className="text-amber-light">{COMPANY.ticker}</span>
                  </p>
                  <p className="mt-1.5 text-[34px] font-extrabold leading-none tracking-[-0.035em] tabular-nums">
                    IDR {COMPANY.price.toLocaleString('en-US')}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={cx(
                      'inline-flex items-center gap-1 text-[14px] font-bold tabular-nums',
                      up ? 'text-emerald-400' : 'text-red-400'
                    )}
                  >
                    {up ? <TrendingUp size={14} strokeWidth={2.6} /> : <TrendingDown size={14} />}
                    +{COMPANY.change} / +{COMPANY.changePct.toFixed(2)}%
                  </p>
                  <p className="mt-1 text-[10.5px] text-white/40">vs. prev. close {COMPANY.prevClose.toLocaleString('en-US')}</p>
                </div>
              </div>

              {/* sparkline */}
              <svg viewBox="0 0 320 54" className="mt-4 block w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34D399" stopOpacity=".28" />
                    <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 44 L28 40 L52 44 L78 32 L104 36 L128 26 L154 30 L180 20 L206 25 L232 15 L258 20 L284 10 L320 14 V54 H0 Z" fill="url(#spark)" />
                <path
                  d="M0 44 L28 40 L52 44 L78 32 L104 36 L128 26 L154 30 L180 20 L206 25 L232 15 L258 20 L284 10 L320 14"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="320" cy="14" r="3" fill="#34D399" />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-px border-t border-white/12 bg-white/12">
              {[
                ['Market Cap', COMPANY.marketCap],
                ['Day Range', COMPANY.dayRange],
                ['52-Week Range', COMPANY.week52],
                ['Volume', COMPANY.volume],
              ].map(([k, v]) => (
                <div key={k} className="bg-navy px-4 py-3">
                  <p className="text-[9.5px] font-bold uppercase tracking-[0.13em] text-white/40">{k}</p>
                  <p className="mt-1 text-[12px] font-bold tabular-nums text-white">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

/* ───────── Financial highlights ───────── */

function Highlights() {
  return (
    <Section bg="white" pad="py-14 md:py-16">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>FY2025 Financial Highlights</Eyebrow>
            <h2 className="mt-3 text-[22px] font-extrabold tracking-[-0.025em] text-charcoal sm:text-[26px]">
              Consolidated performance
            </h2>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slateink/70">
            Audited · USD reported · FY ended 31 December 2025
          </p>
        </div>

        <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {FINANCIALS.map((f, i) => (
            <Reveal key={f.label} delay={i * 70}>
              <div className="group h-full bg-white p-6 transition-colors hover:bg-mist/60">
                <div className="flex items-start justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-slateink">
                    {f.label}
                  </p>
                  <span className="text-[10px] font-bold tabular-nums text-slateink/30">0{i + 1}</span>
                </div>
                <p className="mt-5 text-[25px] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-navy">
                  {f.value}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 bg-emerald-50 px-1.5 py-0.5 text-[10.5px] font-bold text-emerald-700">
                    <TrendingUp size={10} strokeWidth={3} />
                    {f.delta}
                  </span>
                </div>
                <p className="mt-2 text-[11px] text-slateink">{f.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ───────── Interactive revenue chart ───────── */

function RevenueChart() {
  const [hover, setHover] = useState(null);
  const max = Math.max(...REVENUE_SERIES.map((d) => d.value));
  const ceiling = 600;
  const active = hover !== null ? REVENUE_SERIES[hover] : null;
  const yoy =
    active && hover > 0
      ? (((active.value - REVENUE_SERIES[hover - 1].value) / REVENUE_SERIES[hover - 1].value) * 100).toFixed(1)
      : null;

  return (
    <Section bg="mist" pad="py-16 md:py-20">
      <Container>
        <SectionHead
          eyebrow="Revenue Growth"
          title="Five-year consolidated revenue trajectory"
          desc="Revenue has compounded at 15.3% annually since 2022, supported by geothermal capacity additions and improved gas realisations. FY2026 is presented at the mid-point of company guidance."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_290px]">
          <Card className="p-5 sm:p-7">
            {/* y axis label */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-slateink">
                Revenue · USD millions
              </p>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-[10.5px] font-semibold text-slateink">
                  <span className="h-2.5 w-2.5 bg-navy" /> Actual
                </span>
                <span className="flex items-center gap-1.5 text-[10.5px] font-semibold text-slateink">
                  <span className="h-2.5 w-2.5 bg-amber" /> Estimate
                </span>
              </div>
            </div>

            <div className="relative">
              {/* gridlines */}
              <div className="absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between">
                {[600, 450, 300, 150, 0].map((g) => (
                  <div key={g} className="flex items-center gap-3">
                    <span className="w-8 shrink-0 text-right text-[9.5px] font-semibold tabular-nums text-slateink/45">
                      {g}
                    </span>
                    <span className="h-px flex-1 bg-line" />
                  </div>
                ))}
              </div>

              {/* bars */}
              <div className="relative flex h-[268px] items-end gap-3 pl-11 pr-1 sm:gap-6">
                {REVENUE_SERIES.map((d, i) => {
                  const h = (d.value / ceiling) * 100;
                  const isHover = hover === i;
                  return (
                    <div
                      key={d.year}
                      className="group relative flex h-full flex-1 cursor-pointer items-end"
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(i)}
                      onBlur={() => setHover(null)}
                      tabIndex={0}
                      role="img"
                      aria-label={`${d.year}: ${d.label}`}
                    >
                      {/* tooltip */}
                      <div
                        className={cx(
                          'pointer-events-none absolute left-1/2 z-20 w-[128px] -translate-x-1/2 border border-navy/10 bg-white px-3 py-2.5 shadow-lift transition-all duration-200',
                          isHover ? 'bottom-[calc(100%+8px)] opacity-100' : 'bottom-[calc(100%+2px)] opacity-0'
                        )}
                        style={{ bottom: `calc(${h}% + 10px)` }}
                      >
                        <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-slateink/60">
                          {d.year}
                          {d.estimate ? ' Estimate' : ''}
                        </p>
                        <p className="mt-1 text-[15px] font-extrabold tabular-nums text-navy">{d.label}</p>
                        {i > 0 && (
                          <p className="mt-0.5 text-[10px] font-bold text-emerald-600">
                            {(
                              ((d.value - REVENUE_SERIES[i - 1].value) / REVENUE_SERIES[i - 1].value) *
                              100
                            ).toFixed(1)}
                            % YoY
                          </p>
                        )}
                        <span className="absolute -bottom-[5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-navy/10 bg-white" />
                      </div>

                      <div
                        className={cx(
                          'w-full origin-bottom animate-growBar transition-all duration-300',
                          d.estimate ? 'bg-amber' : 'bg-navy',
                          isHover ? 'opacity-100 brightness-110' : 'opacity-90'
                        )}
                        style={{
                          height: `${h}%`,
                          animationDelay: `${i * 90}ms`,
                          boxShadow: isHover ? 'inset 0 -4px 0 rgba(217,119,6,.9)' : 'none',
                        }}
                      >
                        <span className="absolute inset-x-0 -top-6 text-center text-[11px] font-bold tabular-nums text-navy opacity-0 transition-opacity group-hover:opacity-100">
                          {d.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* x labels */}
              <div className="mt-3 flex gap-3 pl-11 pr-1 sm:gap-6">
                {REVENUE_SERIES.map((d) => (
                  <div key={d.year} className="flex-1 text-center">
                    <span
                      className={cx(
                        'text-[11.5px] font-bold tracking-[0.02em]',
                        d.estimate ? 'text-amber' : 'text-slateink'
                      )}
                    >
                      {d.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* side panel */}
          <div className="flex flex-col gap-px bg-line">
            <div className="flex flex-col justify-center bg-white p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-slateink">
                5-Year CAGR
              </p>
              <p className="mt-2 flex items-baseline gap-1 text-[30px] font-extrabold leading-none tracking-[-0.03em] text-navy tabular-nums">
                15.3<span className="text-[15px] font-bold text-slateink">%</span>
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-slateink">
                2022–2026E compound annual growth in consolidated revenue.
              </p>
            </div>
            <div className="flex flex-col justify-center bg-white p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-slateink">
                FY2026 Guidance
              </p>
              <p className="mt-2 text-[19px] font-extrabold leading-none tracking-[-0.02em] text-charcoal tabular-nums">
                USD 530 – 575M
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-slateink">
                Mid-point USD 552M, implying 13.6% growth year on year.
              </p>
            </div>
            <div className="flex flex-col justify-center bg-navy p-5 text-white">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-white/50">
                Segment mix
              </p>
              <div className="mt-3 space-y-2.5">
                {[
                  ['Upstream', 54],
                  ['Renewables', 27],
                  ['Infrastructure', 19],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] font-semibold text-white/75">{k}</span>
                      <span className="text-[11px] font-bold tabular-nums text-white">{v}%</span>
                    </div>
                    <div className="mt-1 h-[3px] w-full bg-white/15">
                      <div className="h-full bg-amber" style={{ width: `${v}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ───────── Reports table ───────── */

function ReportsTable() {
  const toast = useToast();
  const [tab, setTab] = useState('annual');
  const [query, setQuery] = useState('');
  const [downloading, setDownloading] = useState(null);

  const rows = useMemo(() => {
    const base = REPORTS.filter((r) => r.cat === tab);
    if (!query.trim()) return base;
    const q = query.toLowerCase();
    return base.filter((r) => (r.title + r.type + r.date).toLowerCase().includes(q));
  }, [tab, query]);

  const handleDownload = (r) => {
    if (downloading) return;
    setDownloading(r.id);
    toast(`Preparing “${r.title}” (${r.size.replace('PDF · ', '')})`, { title: 'Download started' });
    setTimeout(() => {
      setDownloading(null);
      toast(
        `${r.title} · ${r.size.replace('PDF · ', '')} saved to your device.`,
        { title: 'Download complete' }
      );
    }, 1100);
  };

  const countFor = (id) => REPORTS.filter((r) => r.cat === id).length;

  return (
    <Section bg="white">
      <Container>
        <SectionHead
          eyebrow="Reports & Governance"
          title="Financial reports, public expose and GCG documents"
          desc="All filings are published in Bahasa Indonesia and English where applicable. Documents are archived for a minimum of five reporting years."
        />

        <div className="mt-9 border border-line">
          {/* tabs */}
          <div className="flex flex-col gap-3 border-b border-line bg-mist/70 p-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Report categories">
              {REPORT_TABS.map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(t.id)}
                    className={cx(
                      'flex items-center gap-2 px-3.5 py-2 text-[12px] font-bold tracking-[-0.005em] transition-all duration-200',
                      active
                        ? 'bg-navy text-white shadow-sm'
                        : 'bg-white text-slateink hover:bg-white hover:text-navy'
                    )}
                  >
                    {t.label}
                    <span
                      className={cx(
                        'rounded-full px-1.5 py-[1px] text-[9.5px] font-bold tabular-nums',
                        active ? 'bg-white/20 text-white' : 'bg-mist text-slateink'
                      )}
                    >
                      {countFor(t.id)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <Search
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slateink/50"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documents…"
                aria-label="Search documents"
                className="h-9 w-full border border-line bg-white pl-8 pr-3 text-[12px] text-charcoal placeholder:text-slateink/50 focus:border-navy focus:outline-none md:w-[220px]"
              />
            </div>
          </div>

          {/* header row */}
          <div className="hidden grid-cols-[1fr_130px_140px_92px] gap-4 border-b border-line bg-white px-5 py-2.5 md:grid">
            {['Document', 'Published', 'File', ''].map((h, i) => (
              <span
                key={i}
                className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-slateink/60"
              >
                {h}
              </span>
            ))}
          </div>

          {/* rows */}
          <div className="divide-y divide-line">
            {rows.length === 0 && (
              <div className="px-5 py-14 text-center">
                <FileText size={22} className="mx-auto text-slateink/30" />
                <p className="mt-3 text-[13px] font-semibold text-charcoal">No documents match your search</p>
                <p className="mt-1 text-[12px] text-slateink">
                  Try a different keyword or select another category.
                </p>
                <button
                  onClick={() => setQuery('')}
                  className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-amber hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}

            {rows.map((r) => (
              <div
                key={r.id}
                className="group grid grid-cols-1 items-center gap-2 px-5 py-4 transition-colors hover:bg-mist/60 md:grid-cols-[1fr_130px_140px_92px] md:gap-4"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-mist text-navy transition-colors group-hover:border-amber/40 group-hover:bg-amber-soft group-hover:text-amber">
                    <FileText size={14} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold leading-snug tracking-[-0.01em] text-charcoal">
                      {r.title}
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-amber">
                      {r.type}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 pl-11 text-[11.5px] font-semibold tabular-nums text-slateink md:pl-0">
                  <CalendarClock size={12} className="text-slateink/50 md:hidden" />
                  {r.date}
                </div>
                <div className="pl-11 text-[11px] font-medium tabular-nums text-slateink/80 md:pl-0">
                  {r.size}
                </div>
                <div className="pl-11 md:pl-0 md:text-right">
                  <button
                    onClick={() => handleDownload(r)}
                    disabled={downloading === r.id}
                    className={cx(
                      'inline-flex h-8 items-center gap-1.5 border px-3 text-[10.5px] font-bold uppercase tracking-[0.1em] transition-all',
                      downloading === r.id
                        ? 'cursor-wait border-line bg-mist text-slateink'
                        : 'border-line text-navy hover:border-navy hover:bg-navy hover:text-white'
                    )}
                  >
                    {downloading === r.id ? (
                      <>
                        <span className="h-3 w-3 animate-spin rounded-full border-[1.5px] border-slateink/30 border-t-slateink" />
                        Wait
                      </>
                    ) : (
                      <>
                        <Download size={12} strokeWidth={2.6} />
                        PDF
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 border-t border-line bg-mist/60 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] text-slateink">
              Showing <span className="font-bold text-charcoal">{rows.length}</span>{' '}
              {rows.length === 1 ? 'document' : 'documents'} · {REPORT_TABS.find((t) => t.id === tab).label}
            </p>
            <p className="text-[10.5px] text-slateink/70">
              Last updated 08 December 2026 · IDX disclosure ID SRGE-DISC-2026-114
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ───────── Shareholder & governance info ───────── */

function GovernanceInfo() {
  const shareholders = [
    ['PT Papua Energi Investama', 41.2],
    ['Public — institutional', 28.6],
    ['Public — retail', 16.4],
    ['Regional Government of Papua Barat Daya', 8.8],
    ['Employee stock allocation', 5.0],
  ];
  return (
    <Section bg="mist">
      <Container>
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="p-6 lg:col-span-2" hover>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <PieChart size={16} className="text-amber" />
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                  Shareholding Composition
                </h3>
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slateink/60">
                as of 30 Nov 2026
              </span>
            </div>
            <div className="mt-5 space-y-3.5">
              {shareholders.map(([name, pct]) => (
                <div key={name}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[12.5px] font-semibold text-charcoal">{name}</span>
                    <span className="shrink-0 text-[12px] font-bold tabular-nums text-navy">{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-[5px] w-full bg-mist">
                    <div
                      className="h-full bg-navy transition-all duration-700"
                      style={{ width: `${pct}%`, backgroundColor: pct > 30 ? '#0B1F3A' : undefined }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="flex flex-col gap-5">
            <Card className="p-6" hover>
              <div className="flex items-center gap-2.5">
                <Wallet size={16} className="text-amber" />
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                  Dividend History
                </h3>
              </div>
              <div className="mt-4 space-y-2.5">
                {[
                  ['2025', 'IDR 104'],
                  ['2024', 'IDR 92'],
                  ['2023', 'IDR 78'],
                  ['2022', 'IDR 64'],
                ].map(([y, v]) => (
                  <div key={y} className="flex items-center justify-between border-b border-line pb-2 last:border-0 last:pb-0">
                    <span className="text-[12px] text-slateink">{y}</span>
                    <span className="text-[12.5px] font-bold tabular-nums text-charcoal">{v}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card tone="navy" className="p-6" hover>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-amber-light" />
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                  Investor Contact
                </h3>
              </div>
              <a
                href={`mailto:${COMPANY.irEmail}`}
                className="mt-4 block break-all text-[13.5px] font-bold text-white underline decoration-amber/60 decoration-2 underline-offset-4 transition hover:text-amber-light"
              >
                {COMPANY.irEmail}
              </a>
              <p className="mt-3 text-[11.5px] leading-relaxed text-white/55">
                Corporate Secretary &amp; Investor Relations
                <br />
                +62 21 5140 2200 ext. 128
              </p>
              <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-4">
                <ShieldCheck size={13} className="text-amber-light" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white/60">
                  IDX ESG Leaders constituent
                </span>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 md:flex-row md:items-center">
          <p className="max-w-xl text-[12px] leading-relaxed text-slateink/80">
            This page contains forward-looking statements. Actual results may differ materially.
            Nothing herein constitutes an offer to sell or a solicitation to buy securities.
          </p>
          <ArrowLink onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top
          </ArrowLink>
        </div>
      </Container>
    </Section>
  );
}

export default function Investors({ onNavigate, onContact }) {
  return (
    <>
      <PageHeader />
      <Highlights />
      <RevenueChart />
      <ReportsTable />
      <GovernanceInfo />
      <section className="border-t border-line bg-white">
        <Container className="flex flex-col items-start justify-between gap-5 py-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Building2 size={18} className="text-amber" />
            <p className="text-[13px] font-semibold text-charcoal">
              Need a document that isn&rsquo;t listed? Our IR team responds within two business days.
            </p>
          </div>
          <Btn variant="primary" icon={ArrowRight} onClick={onContact}>
            Contact Investor Relations
          </Btn>
        </Container>
      </section>
    </>
  );
}
