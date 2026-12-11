import React, { useState } from 'react';
import {
  Leaf,
  Users,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Flame,
  Droplets,
  Wind,
  TreePine,
  GraduationCap,
  HeartPulse,
  Scale,
  FileText,
  Target,
  ArrowUpRight,
} from 'lucide-react';
import { ESG_STATS, ESG_PILLARS } from '../data';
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
} from '../ui';

const PILLAR_ICONS = { E: Leaf, S: Users, G: Scale };

const TARGETS = [
  { year: '2026', title: 'Zero routine flaring', status: 'Achieved', detail: 'All operated assets', icon: Flame },
  { year: '2028', title: '50% emissions intensity cut', status: 'On track', detail: 'vs. 2019 baseline', icon: Wind },
  { year: '2030', title: 'Universal village electrification', status: 'In progress', detail: '74 target villages', icon: Target },
  { year: '2035', title: '200 MW clean energy portfolio', status: 'Planned', detail: 'Geothermal + solar', icon: Leaf },
  { year: '2050', title: 'Net zero Scope 1 & 2', status: 'Committed', detail: 'SBTi-aligned pathway', icon: TreePine },
];

function PageHeader({ onNavigate }) {
  return (
    <div className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="susGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0v48" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#susGrid)" />
        </svg>
      </div>
      <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full bg-emerald-400/[0.06] blur-[90px]" />
      <Container className="relative py-12 md:py-16">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
          <button onClick={() => onNavigate('home')} className="transition hover:text-amber-light">Home</button>
          <span>/</span>
          <span className="text-white/70">Sustainability</span>
        </div>
        <div className="mt-6 max-w-3xl animate-fadeUp">
          <Eyebrow dark>ESG &amp; Sustainability</Eyebrow>
          <h1 className="mt-4 text-[31px] font-extrabold leading-[1.08] tracking-[-0.032em] sm:text-[40px] md:text-[46px]">
            Decarbonisation measured in tonnes, not adjectives.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-white/65">
            Our sustainability framework is built on independently verified metrics across
            environment, social and governance — reported annually and assured by a third party
            since 2021.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-3">
          {ESG_STATS.map((s, i) => (
            <div key={s.label} className="bg-navy px-6 py-6">
              <div className="flex items-center gap-2">
                <span className="h-[2px] w-5 bg-amber" />
                <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/40">
                  Impact 0{i + 1}
                </span>
              </div>
              <p className="mt-4 text-[34px] font-extrabold leading-none tracking-[-0.035em] text-amber-light tabular-nums">
                {s.value}
              </p>
              <p className="mt-3 text-[12.5px] font-bold leading-snug text-white">{s.label}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-white/45">{s.sub}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

function Pillars() {
  return (
    <Section bg="white">
      <Container>
        <SectionHead
          eyebrow="Framework"
          title="Three pillars, twenty-two tracked indicators"
          desc="Reporting follows the POJK 51/2017 sustainability report standard and is aligned with GRI Universal Standards and TCFD climate disclosure."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ESG_PILLARS.map((p, i) => {
            const Icon = PILLAR_ICONS[p.letter];
            return (
              <Reveal key={p.letter} delay={i * 90}>
                <Card className="group h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center border border-navy/12 bg-navy text-white transition-colors group-hover:border-amber group-hover:bg-amber">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="text-[30px] font-extrabold leading-none tracking-[-0.04em] text-line">
                      {p.letter}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[16px] font-extrabold tracking-[-0.015em] text-charcoal">{p.title}</h3>
                  <ul className="mt-4 space-y-2.5 border-t border-line pt-4">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-2.5 text-[12.5px] leading-relaxed text-slateink">
                        <CheckCircle2 size={13} className="mt-[3px] shrink-0 text-emerald-600" strokeWidth={2.6} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

function Targets() {
  const toast = useToast();
  return (
    <Section bg="mist">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Eyebrow>2030 Pathway</Eyebrow>
            <h2 className="mt-4 text-[26px] font-extrabold leading-[1.14] tracking-[-0.028em] text-charcoal sm:text-[32px]">
              Five dated commitments, publicly tracked.
            </h2>
            <p className="mt-5 text-[14.5px] leading-[1.75] text-slateink">
              We publish progress against each target in the quarterly sustainability appendix.
              Where a target slips, we say so and explain why — credibility compounds more slowly
              than emissions fall, but it matters more.
            </p>
            <div className="mt-7 space-y-3">
              {[
                ['Independent assurance', 'Since FY2021, limited assurance on Scope 1 & 2'],
                ['Reporting standard', 'POJK 51/2017, GRI Universal, TCFD-aligned'],
                ['Certification', 'ISO 14001:2015 · ISO 45001:2018'],
              ].map(([k, v]) => (
                <div key={k} className="border-l-2 border-amber/60 pl-4">
                  <p className="text-[12px] font-bold text-charcoal">{k}</p>
                  <p className="text-[11.5px] text-slateink">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Btn
                variant="primary"
                icon={FileText}
                onClick={() => toast('Sustainability Report 2025 · PDF · 8.2 MB saved.', { title: 'Download complete' })}
              >
                Download ESG Report
              </Btn>
            </div>
          </div>

          <Reveal delay={80}>
            <div className="border border-line bg-white">
              {TARGETS.map((t, i) => {
                const Icon = t.icon;
                const tone =
                  t.status === 'Achieved'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : t.status === 'On track'
                    ? 'bg-amber-soft text-[#92590A] border-[#F6D9A0]'
                    : 'bg-mist text-slateink border-line';
                return (
                  <div
                    key={t.title}
                    className={cx(
                      'group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-mist/60',
                      i !== TARGETS.length - 1 && 'border-b border-line'
                    )}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-white text-navy transition-colors group-hover:border-amber/50 group-hover:text-amber">
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[11px] font-extrabold tabular-nums text-amber">{t.year}</span>
                        <p className="truncate text-[13px] font-bold tracking-[-0.01em] text-charcoal">
                          {t.title}
                        </p>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slateink">{t.detail}</p>
                    </div>
                    <span className={cx('shrink-0 border px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.1em]', tone)}>
                      {t.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function Community() {
  const programs = [
    {
      icon: GraduationCap,
      title: 'Sorong Energy Academy',
      stat: '340 graduates',
      text: 'A two-year vocational programme with regional polytechnics training Papuan technicians in power systems, instrumentation and HSE.',
    },
    {
      icon: HeartPulse,
      title: 'Clinic Electrification',
      stat: '28 clinics',
      text: 'Solar plus battery systems ensuring continuous refrigeration for vaccines and emergency lighting at remote health posts.',
    },
    {
      icon: Droplets,
      title: 'Clean Water Access',
      stat: '41 villages',
      text: 'Solar-powered pumping and filtration infrastructure delivered in partnership with regional government agencies.',
    },
  ];
  return (
    <Section bg="white">
      <Container>
        <SectionHead
          eyebrow="Community Impact"
          title="Where the energy actually lands"
          desc="Community investment is managed locally through a Sorong-based foundation with an independent audit of disbursement each year."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <Card className="group h-full p-6" hover>
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-line bg-mist text-navy transition-colors group-hover:border-amber/40 group-hover:bg-amber-soft group-hover:text-amber">
                    <p.icon size={18} strokeWidth={2} />
                  </span>
                  <span className="text-[12px] font-extrabold tabular-nums text-amber">{p.stat}</span>
                </div>
                <h3 className="mt-5 text-[14.5px] font-extrabold tracking-[-0.015em] text-charcoal">{p.title}</h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.7] text-slateink">{p.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['USD 3.1M', 'Community investment FY2025'],
            ['1,240', 'Local Papuan employees'],
            ['68%', 'Local workforce share'],
            ['0', 'Community land disputes'],
          ].map(([v, l]) => (
            <div key={l} className="bg-white px-5 py-5">
              <p className="text-[21px] font-extrabold tracking-[-0.02em] tabular-nums text-navy">{v}</p>
              <p className="mt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-slateink">{l}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default function Sustainability({ onNavigate, onContact }) {
  return (
    <>
      <PageHeader onNavigate={onNavigate} />
      <Pillars />
      <Targets />
      <Community />
      <section className="border-t border-line bg-mist">
        <Container className="flex flex-col items-start justify-between gap-5 py-10 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <ShieldCheck size={18} className="mt-0.5 text-amber" />
            <div>
              <p className="text-[13.5px] font-bold text-charcoal">
                ESG analysts &amp; rating agencies
              </p>
              <p className="mt-1 text-[12px] text-slateink">
                Request underlying data, assurance statements or our CDP submission.
              </p>
            </div>
          </div>
          <Btn variant="primary" icon={ArrowRight} onClick={onContact}>
            Request ESG Data
          </Btn>
        </Container>
      </section>
    </>
  );
}
