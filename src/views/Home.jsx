import React, { useState } from 'react';
import {
  ArrowRight,
  Flame,
  Sun,
  Network,
  CheckCircle2,
  Gauge,
  Leaf,
  Users,
  ShieldCheck,
  FileText,
  TrendingUp,
  Quote,
  MapPin,
  Zap,
  BarChart3,
  CalendarDays,
} from 'lucide-react';
import {
  COMPANY,
  KPIS,
  BUSINESS_LINES,
  ESG_STATS,
  REVENUE_SERIES,
  NEWS,
  FINANCIALS,
  MILESTONES,
} from '../data';
import {
  Container,
  Section,
  SectionHead,
  Eyebrow,
  Btn,
  Card,
  Tag,
  Reveal,
  ArrowLink,
  Divider,
  cx,
} from '../ui';

const ICONS = { Flame, Sun, Network };

/* ───────── Hero ───────── */

function HeroVisual() {
  return (
    <div className="relative">
      <div className="absolute -right-3 -top-3 hidden h-full w-full border border-white/15 sm:block" />
      <div className="relative overflow-hidden border border-white/20 bg-navy-800">
        {/* topographic / site line art */}
        <svg viewBox="0 0 520 420" className="block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0E2749" />
              <stop offset="100%" stopColor="#0B1F3A" />
            </linearGradient>
            <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.15" />
            </linearGradient>
            <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M26 0H0v26" fill="none" stroke="#ffffff" strokeOpacity="0.045" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="520" height="420" fill="url(#sky)" />
          <rect width="520" height="420" fill="url(#grid)" />
          {/* sun */}
          <circle cx="368" cy="150" r="62" fill="url(#sun)" />
          <circle cx="368" cy="150" r="86" fill="none" stroke="#F59E0B" strokeOpacity="0.18" />
          <circle cx="368" cy="150" r="112" fill="none" stroke="#F59E0B" strokeOpacity="0.08" />
          {/* ridge layers */}
          <path d="M0 262 L70 232 L128 250 L186 210 L250 244 L318 200 L392 238 L448 214 L520 246 V420 H0 Z" fill="#0A1A31" opacity=".9" />
          <path d="M0 300 L60 278 L124 294 L182 266 L246 292 L310 262 L374 288 L436 268 L520 296 V420 H0 Z" fill="#081627" />
          {/* turbine */}
          <g stroke="#E2E8F0" strokeWidth="2.2" fill="none" opacity=".95">
            <path d="M120 258 V196" />
            <circle cx="120" cy="194" r="3.4" fill="#D97706" stroke="none" />
            <path d="M120 194 L120 158" stroke="#F59E0B" />
            <path d="M120 194 L152 212" stroke="#F59E0B" />
            <path d="M120 194 L88 212" stroke="#F59E0B" />
            <path d="M112 300 h16 l-3 -44 h-10 Z" fill="#0F2440" />
          </g>
          {/* gas platform silhouette */}
          <g opacity=".85">
            <path d="M330 330 h96 l-12 -52 h-72 Z" fill="#0F2440" stroke="#2A4A78" />
            <path d="M352 278 v-46 h8 v46 M392 278 v-62 h8 v62" fill="#0F2440" stroke="#2A4A78" />
            <circle cx="396" cy="210" r="4" fill="#F59E0B" />
            <path d="M330 330 h96" stroke="#2A4A78" strokeWidth="2" />
          </g>
          {/* pipeline */}
          <path d="M0 350 H182 Q196 350 200 336 L208 300" fill="none" stroke="#D97706" strokeWidth="2.4" strokeDasharray="7 7" opacity=".85" />
          <path d="M0 350 H182" fill="none" stroke="#F59E0B" strokeWidth="2.4" opacity=".6" />
          {/* data points */}
          {[
            [78, 112],
            [212, 88],
            [452, 118],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill="#F59E0B" />
              <circle cx={x} cy={y} r="7" fill="none" stroke="#F59E0B" strokeOpacity=".35" />
            </g>
          ))}
        </svg>

        {/* overlay data plate */}
        <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-navy/85 backdrop-blur-sm">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            {[
              ['Assets', '11 sites'],
              ['Basins', '3 operated'],
              ['Grid', '74 villages'],
            ].map(([k, v]) => (
              <div key={k} className="px-4 py-3">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/45">{k}</p>
                <p className="mt-1 text-[12.5px] font-bold text-white">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 -left-4 hidden items-center gap-2 border border-white/20 bg-navy px-3 py-2 sm:flex">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-400" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
          Operations live
        </span>
      </div>
    </div>
  );
}

function Hero({ onNavigate }) {
  return (
    <div className="relative overflow-hidden bg-navy text-white">
      {/* fine line texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="heroGrid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M56 0H0v56" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
        </svg>
      </div>
      <div className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-amber/[0.07] blur-[100px]" />

      <Container className="relative pb-0 pt-14 md:pt-20">
        <div className="grid items-center gap-12 pb-14 md:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="animate-fadeUp">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-amber/40 bg-amber/10 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-amber-light">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-light" />
                IDX: SRGE · FY2026 Outlook
              </span>
              <span className="text-[11px] font-medium tracking-[0.08em] text-white/45">
                Sorong, Papua Barat Daya
              </span>
            </div>

            <h1 className="mt-7 text-[32px] font-extrabold leading-[1.07] tracking-[-0.035em] [text-wrap:balance] sm:text-[44px] md:text-[50px] lg:text-[54px] xl:text-[58px]">
              Powering Eastern Indonesia&rsquo;s{' '}
              <span className="relative inline-block text-amber-light">
                Sustainable Future
                <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-amber/50" />
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-[14.5px] leading-[1.7] text-white/70 sm:text-[15px] md:mt-7 md:text-[16px]">
              An integrated Indonesian energy company operating across upstream oil &amp; gas,
              renewable generation and critical energy infrastructure — delivering reliable energy
              and measurable decarbonisation across Papua and Maluku.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-9">
              <Btn
                variant="amber"
                size="lg"
                icon={ArrowRight}
                onClick={() => onNavigate('operations')}
              >
                Explore Operations
              </Btn>
              <Btn
                variant="ghostDark"
                size="lg"
                icon={FileText}
                onClick={() => onNavigate('investors')}
              >
                Annual Report 2026
              </Btn>
            </div>

            <div className="mt-12 flex items-center gap-6 border-t border-white/10 pt-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Consolidated Revenue
                </p>
                <p className="mt-1.5 text-[19px] font-bold tabular-nums">
                  USD 412.8M{' '}
                  <span className="ml-1 text-[12px] font-bold text-emerald-400">+18.2%</span>
                </p>
              </div>
              <div className="h-9 w-px bg-white/10" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Clean Energy Capacity
                </p>
                <p className="mt-1.5 text-[19px] font-bold tabular-nums">
                  120 MW <span className="ml-1 text-[12px] font-bold text-amber-light">↑ 32 MW</span>
                </p>
              </div>
            </div>
          </div>

          <div className="animate-fadeUp [animation-delay:120ms] hidden md:block">
            <HeroVisual />
          </div>
        </div>
      </Container>

      {/* KPI strip */}
      <div className="relative border-t border-white/10 bg-navy-800/60">
        <Container>
          <div className="grid grid-cols-2 divide-white/10 md:grid-cols-4 md:divide-x">
            {KPIS.map((k, i) => (
              <div
                key={k.label}
                className={cx(
                  'px-1 py-6 md:px-7 md:py-7',
                  i < 2 && 'border-b border-white/10 md:border-b-0',
                  i === 0 && 'pr-4 md:pl-0',
                  i === 1 && 'border-l border-white/10 pl-4 md:border-l-0 md:pl-7',
                  i === 2 && 'pr-4 md:pl-7',
                  i === 3 && 'border-l border-white/10 pl-4 md:border-l-0 md:pl-7'
                )}
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-[26px] font-extrabold leading-none tracking-[-0.03em] text-white md:text-[30px]">
                    {k.value}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-amber" />
                </div>
                <p className="mt-2.5 text-[12px] font-bold uppercase tracking-[0.11em] text-white/75">
                  {k.label}
                </p>
                <p className="mt-1 text-[11px] text-white/40">{k.sub}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}

/* ───────── About snapshot ───────── */

function AboutSnapshot({ onNavigate }) {
  return (
    <Section bg="white">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <Eyebrow>About the Company</Eyebrow>
            <h2 className="mt-4 text-[26px] font-extrabold leading-[1.14] tracking-[-0.025em] text-charcoal sm:text-[32px] md:text-[38px]">
              Two decades of building energy capacity where it matters most.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-slateink">
              Founded in Sorong in 2000 and listed on the Indonesia Stock Exchange in 2019,
              PT. Sorong Energi Tbk. operates an integrated portfolio spanning exploration and
              production, geothermal and solar generation, and the midstream infrastructure that
              connects them.
            </p>
            <p className="mt-4 text-[15px] leading-[1.75] text-slateink">
              We hold a simple operating conviction: Eastern Indonesia&rsquo;s energy future should
              be built by people who live and work there — with capital discipline, technical
              rigor, and a measurable commitment to decarbonisation.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
              {[
                ['2000', 'Year founded'],
                ['2019', 'IDX listing'],
                ['1,240', 'Papuan employees'],
                ['11', 'Operating sites'],
              ].map(([v, l]) => (
                <div key={l} className="bg-white px-5 py-4">
                  <p className="text-[21px] font-extrabold tracking-[-0.02em] text-navy">{v}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-slateink">
                    {l}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <ArrowLink onClick={() => onNavigate('about')}>Read our full profile</ArrowLink>
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={80}>
              <Card className="relative overflow-hidden p-7 md:p-8" hover>
                <div className="absolute right-0 top-0 h-full w-1 bg-navy" />
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-navy/15 bg-navy/5 text-navy">
                    <Gauge size={17} strokeWidth={2.2} />
                  </span>
                  <h3 className="text-[15px] font-extrabold uppercase tracking-[0.13em] text-navy">
                    Our Vision
                  </h3>
                </div>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-charcoal">
                  To be the most trusted integrated energy company in Eastern Indonesia — a partner
                  of choice for reliable, affordable and increasingly clean energy that uplifts the
                  communities where we operate.
                </p>
              </Card>
            </Reveal>

            <Reveal delay={160}>
              <Card className="relative overflow-hidden p-7 md:p-8" hover>
                <div className="absolute right-0 top-0 h-full w-1 bg-amber" />
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-amber/25 bg-amber-soft text-amber">
                    <CheckCircle2 size={17} strokeWidth={2.2} />
                  </span>
                  <h3 className="text-[15px] font-extrabold uppercase tracking-[0.13em] text-navy">
                    Our Mission
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {[
                    'Operate safe, reliable assets with best-in-class uptime and integrity.',
                    'Grow a balanced portfolio across hydrocarbons and renewable generation.',
                    'Deliver disciplined financial returns and transparent shareholder reporting.',
                    'Advance decarbonisation and local economic development in Papua.',
                  ].map((m) => (
                    <li key={m} className="flex gap-2.5 text-[13.5px] leading-relaxed text-slateink">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber" />
                      {m}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ───────── Business lines ───────── */

function BusinessLines({ onOpenDetail, onNavigate }) {
  return (
    <Section bg="mist">
      <Container>
        <SectionHead
          eyebrow="Core Business Lines"
          title="Three integrated platforms, one operating system."
          desc="Each business line is commercially independent yet operationally connected — sharing engineering standards, HSE practice and access to regional infrastructure."
          action={
            <Btn variant="outline" icon={ArrowRight} onClick={() => onNavigate('operations')}>
              View all assets
            </Btn>
          }
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {BUSINESS_LINES.map((b, i) => {
            const Icon = ICONS[b.icon] || Flame;
            return (
              <Reveal key={b.id} delay={i * 90}>
                <Card className="group flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy/25 hover:shadow-lift">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center border border-navy/12 bg-navy text-white transition-colors duration-300 group-hover:border-amber group-hover:bg-amber">
                      <Icon size={21} strokeWidth={2} />
                    </span>
                    <span className="text-[11px] font-bold tabular-nums tracking-[0.1em] text-slateink/35">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[18px] font-extrabold leading-snug tracking-[-0.02em] text-charcoal">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-amber">
                    {b.tagline}
                  </p>
                  <p className="mt-4 flex-1 text-[13.5px] leading-[1.7] text-slateink">{b.blurb}</p>

                  <div className="mt-6 space-y-2 border-t border-line pt-4">
                    {b.stats.map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-3">
                        <span className="text-[11.5px] uppercase tracking-[0.06em] text-slateink/80">
                          {k}
                        </span>
                        <span className="text-[13px] font-bold tabular-nums text-navy">{v}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => onOpenDetail(b)}
                    className="mt-6 flex items-center justify-between border border-line px-4 py-3 text-[11.5px] font-bold uppercase tracking-[0.12em] text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white"
                  >
                    Explore division
                    <ArrowRight
                      size={15}
                      strokeWidth={2.4}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

/* ───────── ESG block ───────── */

function EsgBlock({ onNavigate }) {
  return (
    <Section bg="navy" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.055]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="esgGrid" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M44 0H0v44" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#esgGrid)" />
        </svg>
      </div>
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-emerald-400/[0.05] blur-[90px]" />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <Eyebrow dark>Sustainability &amp; ESG</Eyebrow>
            <h2 className="mt-4 max-w-xl text-[27px] font-extrabold leading-[1.13] tracking-[-0.028em] text-white sm:text-[34px] md:text-[40px]">
              Decarbonisation measured in tonnes, not adjectives.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-[1.75] text-white/65">
              Our 2030 pathway is anchored on three verifiable outcomes: a materially lower
              emissions intensity, universal access to electricity in the communities we serve, and
              the elimination of routine flaring across every operated asset.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn variant="white" icon={ArrowRight} onClick={() => onNavigate('sustainability')}>
                Read the ESG report
              </Btn>
              <Btn variant="ghostDark" icon={ShieldCheck} onClick={() => onNavigate('sustainability')}>
                ISO 14001 policy
              </Btn>
            </div>
          </div>

          <div className="grid gap-px bg-white/15 sm:grid-cols-3">
            {ESG_STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <div className="h-full bg-navy px-5 py-6">
                  <div className="flex items-center gap-2">
                    <span className="h-[2px] w-5 bg-amber" />
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/40">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-[32px] font-extrabold leading-none tracking-[-0.035em] text-amber-light tabular-nums">
                    {s.value}
                  </p>
                  <p className="mt-3 text-[12.5px] font-bold leading-snug text-white">{s.label}</p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-white/45">{s.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Leaf, 'Net Zero target', '2050 commitment'],
            [Users, 'Local workforce', '68% Papuan'],
            [ShieldCheck, 'Safety record', '4.1M hrs LTI-free'],
            [Zap, 'Renewable share', '31% of output'],
          ].map(([Icon, t, s]) => (
            <div key={t} className="flex items-center gap-3.5 bg-navy px-5 py-4">
              <Icon size={17} className="shrink-0 text-amber-light" strokeWidth={2} />
              <div>
                <p className="text-[12px] font-bold text-white">{t}</p>
                <p className="text-[10.5px] uppercase tracking-[0.08em] text-white/40">{s}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ───────── Disclosures preview ───────── */

function DisclosuresPreview({ onNavigate }) {
  return (
    <Section bg="white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <SectionHead
              eyebrow="Latest Disclosures"
              title="Results, reports and regulatory announcements."
              action={<ArrowLink onClick={() => onNavigate('news')}>All disclosures</ArrowLink>}
            />

            <div className="mt-8 divide-y divide-line border-y border-line">
              {NEWS.slice(0, 4).map((n, i) => (
                <button
                  key={n.id}
                  onClick={() => onNavigate('news')}
                  className="group flex w-full items-start gap-5 py-5 text-left transition-colors hover:bg-mist/70"
                >
                  <span className="mt-0.5 w-[64px] shrink-0 text-[11px] font-bold uppercase tracking-[0.06em] text-slateink/70">
                    {n.date}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="mb-1.5 block text-[9.5px] font-bold uppercase tracking-[0.14em] text-amber">
                      {n.cat}
                    </span>
                    <span className="block text-[14.5px] font-bold leading-snug tracking-[-0.012em] text-charcoal transition-colors group-hover:text-navy">
                      {n.title}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    className="mt-1 shrink-0 text-slateink/30 transition-all group-hover:translate-x-1 group-hover:text-amber"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Card tone="navy" className="p-6" hover>
              <div className="flex items-center justify-between">
                <Tag tone="dark">Financial Highlight</Tag>
                <BarChart3 size={16} className="text-amber-light" />
              </div>
              <div className="mt-6 space-y-4">
                {FINANCIALS.slice(0, 3).map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <span className="text-[11.5px] uppercase tracking-[0.08em] text-white/50">
                      {f.label}
                    </span>
                    <span className="text-[15px] font-bold tabular-nums text-white">{f.value}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('investors')}
                className="mt-6 flex w-full items-center justify-between border border-white/20 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.13em] text-white transition hover:border-amber hover:bg-amber"
              >
                Investor Relations <ArrowRight size={14} />
              </button>
            </Card>

            <Card className="p-6" hover>
              <div className="flex items-center gap-2.5">
                <CalendarDays size={16} className="text-amber" />
                <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                  Financial Calendar
                </h4>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  ['18 Dec 2026', 'Extraordinary GMS'],
                  ['31 Mar 2027', 'FY2026 Full Year Results'],
                  ['28 Apr 2027', 'Annual General Meeting'],
                ].map(([d, t]) => (
                  <div key={t} className="flex items-start gap-3">
                    <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-amber" />
                    <div>
                      <p className="text-[12.5px] font-semibold leading-snug text-charcoal">{t}</p>
                      <p className="text-[11px] text-slateink">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ───────── Revenue mini chart ───────── */

function CtaStrip({ onNavigate, onContact }) {
  return (
    <section className="relative overflow-hidden border-y border-line bg-mist">
      <Container className="py-14 md:py-16">
        <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h3 className="text-[23px] font-extrabold leading-tight tracking-[-0.025em] text-charcoal sm:text-[28px]">
              Partner with an energy company built for the next decade.
            </h3>
            <p className="mt-2.5 text-[14px] leading-relaxed text-slateink">
              Speak with our investor relations or business development team about partnerships,
              offtake and capital projects.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Btn variant="primary" icon={ArrowRight} onClick={() => onNavigate('investors')}>
              Investor Relations
            </Btn>
            <Btn variant="outline" onClick={onContact}>
              Contact Us
            </Btn>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function Home({ onNavigate, onOpenDetail, onContact }) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <AboutSnapshot onNavigate={onNavigate} />
      <BusinessLines onOpenDetail={onOpenDetail} onNavigate={onNavigate} />
      <EsgBlock onNavigate={onNavigate} />
      <DisclosuresPreview onNavigate={onNavigate} />
      <CtaStrip onNavigate={onNavigate} onContact={onContact} />
    </>
  );
}
