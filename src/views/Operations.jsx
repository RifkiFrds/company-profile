import React, { useMemo, useState } from 'react';
import {
  Flame,
  Sun,
  Network,
  MapPin,
  ArrowRight,
  Gauge,
  Activity,
  Ship,
  Factory,
  Droplets,
  Wind,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  Users,
} from 'lucide-react';
import { OPERATIONS_ASSETS, BUSINESS_LINES, MILESTONES } from '../data';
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
} from '../ui';

const TYPE_META = {
  'Upstream Oil & Gas': { icon: Flame, tone: 'text-amber' },
  'Midstream Infrastructure': { icon: Network, tone: 'text-navy' },
  'Renewable Energy': { icon: Sun, tone: 'text-emerald-600' },
  Distribution: { icon: Ship, tone: 'text-navy' },
};

const FILTERS = ['All Assets', 'Upstream Oil & Gas', 'Renewable Energy', 'Midstream Infrastructure', 'Distribution'];

function PageHeader({ onNavigate }) {
  return (
    <div className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="opsGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0v48" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#opsGrid)" />
        </svg>
      </div>
      <Container className="relative py-12 md:py-16">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
          <button onClick={() => onNavigate('home')} className="transition hover:text-amber-light">Home</button>
          <span>/</span>
          <span className="text-white/70">Operations</span>
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="animate-fadeUp">
            <Eyebrow dark>Operations &amp; Assets</Eyebrow>
            <h1 className="mt-4 max-w-2xl text-[31px] font-extrabold leading-[1.08] tracking-[-0.032em] sm:text-[40px] md:text-[46px]">
              Eleven operating sites.<br />Three integrated platforms.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-white/65">
              Every asset below is operated or jointly controlled by PT. Sorong Energi Tbk., with
              disclosed working interests, capacity and the operational metric that matters most at
              each site.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-px border border-white/15 bg-white/15">
            {[
              ['18,400', 'boepd net'],
              ['120 MW', 'clean energy'],
              ['284 km', 'pipeline'],
            ].map(([v, l]) => (
              <div key={l} className="bg-navy px-4 py-4">
                <p className="text-[17px] font-extrabold tracking-[-0.02em] text-white tabular-nums">{v}</p>
                <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-white/40">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

function AssetPortfolio() {
  const [filter, setFilter] = useState('All Assets');
  const list = useMemo(
    () => (filter === 'All Assets' ? OPERATIONS_ASSETS : OPERATIONS_ASSETS.filter((a) => a.type === filter)),
    [filter]
  );

  return (
    <Section bg="white">
      <Container>
        <SectionHead
          eyebrow="Asset Register"
          title="Portfolio by asset"
          desc="Filter by business line to review operated assets, locations and headline operational metrics."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f;
            const count =
              f === 'All Assets' ? OPERATIONS_ASSETS.length : OPERATIONS_ASSETS.filter((a) => a.type === f).length;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cx(
                  'flex items-center gap-2 border px-3.5 py-2 text-[12px] font-bold transition-all',
                  active
                    ? 'border-navy bg-navy text-white'
                    : 'border-line bg-white text-slateink hover:border-navy/40 hover:text-navy'
                )}
              >
                {f}
                <span className={cx('text-[9.5px] tabular-nums', active ? 'text-white/60' : 'text-slateink/60')}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 border border-line">
          <div className="hidden grid-cols-[1.6fr_1fr_1fr_110px] gap-4 border-b border-line bg-mist/70 px-5 py-2.5 lg:grid">
            {['Asset', 'Type', 'Location', 'Metric'].map((h) => (
              <span key={h} className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-slateink/60">
                {h}
              </span>
            ))}
          </div>

          <div className="divide-y divide-line">
            {list.map((a, i) => {
              const meta = TYPE_META[a.type] || { icon: Layers, tone: 'text-navy' };
              const Icon = meta.icon;
              return (
                <div
                  key={a.name}
                  className="group grid grid-cols-1 gap-2 px-5 py-4 transition-colors hover:bg-mist/60 lg:grid-cols-[1.6fr_1fr_1fr_110px] lg:items-center lg:gap-4"
                  style={{ animation: `fadeIn .35s ease both`, animationDelay: `${i * 40}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-white text-navy transition-colors group-hover:border-amber/40 group-hover:bg-amber-soft group-hover:text-amber">
                      <Icon size={14} strokeWidth={2.2} />
                    </span>
                    <div>
                      <p className="text-[13.5px] font-bold tracking-[-0.01em] text-charcoal">{a.name}</p>
                      <p className="text-[11px] text-slateink">{a.detail}</p>
                    </div>
                  </div>
                  <div className="pl-11 lg:pl-0">
                    <span className={cx('text-[11.5px] font-bold', meta.tone)}>{a.type}</span>
                  </div>
                  <div className="flex items-center gap-1.5 pl-11 text-[11.5px] text-slateink lg:pl-0">
                    <MapPin size={11} className="shrink-0 text-slateink/50" />
                    {a.location}
                  </div>
                  <div className="pl-11 lg:pl-0 lg:text-right">
                    <span className="inline-flex items-baseline gap-1 border border-line bg-mist px-2.5 py-1 text-[11.5px] font-extrabold tabular-nums text-navy">
                      {a.metric}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-line bg-mist/60 px-5 py-3">
            <p className="text-[11px] text-slateink">
              Showing <span className="font-bold text-charcoal">{list.length}</span> of{' '}
              {OPERATIONS_ASSETS.length} disclosed assets · 5 additional non-operated interests held
              through joint ventures.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Divisions({ onOpenDetail }) {
  return (
    <Section bg="mist">
      <Container>
        <SectionHead
          eyebrow="Business Lines"
          title="How the three platforms work together"
          desc="Upstream cash flow funds the renewables build-out; infrastructure monetises both. Select a division for the full operating detail."
        />
        <div className="mt-10 space-y-4">
          {BUSINESS_LINES.map((b, idx) => {
            const Icon = { Flame, Sun, Network }[b.icon];
            return (
              <Reveal key={b.id} delay={idx * 80}>
                <Card className="group grid gap-6 p-6 md:grid-cols-[190px_1fr_auto] md:items-center md:p-7" hover>
                  <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-navy/12 bg-navy text-white transition-colors group-hover:border-amber group-hover:bg-amber">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <div>
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-amber">
                        Division 0{idx + 1}
                      </p>
                      <h3 className="mt-1 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-charcoal">
                        {b.title}
                      </h3>
                    </div>
                  </div>

                  <div>
                    <p className="text-[13px] leading-[1.7] text-slateink">{b.blurb}</p>
                    <div className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-3">
                      {b.stats.map(([k, v]) => (
                        <div key={k} className="flex items-baseline justify-between gap-2 border-t border-line pt-2 sm:block sm:border-t-0 sm:pt-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slateink/70">{k}</p>
                          <p className="text-[13px] font-extrabold tabular-nums text-navy">{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenDetail(b)}
                    className="flex items-center justify-center gap-2 border border-line px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white md:justify-start"
                  >
                    Details <ArrowUpRight size={13} strokeWidth={2.6} />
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

function OperatingModel() {
  const steps = [
    {
      icon: Droplets,
      title: 'Produce',
      text: 'Operated upstream assets deliver 18,400 boepd net from mature basins with infill and waterflood programmes.',
    },
    {
      icon: Factory,
      title: 'Convert',
      text: 'Gas is monetised through domestic offtake while geothermal and solar convert regional heat and sunlight into baseload power.',
    },
    {
      icon: Network,
      title: 'Distribute',
      text: '284 km of pipeline and two coastal terminals move product to utilities, industry and last-mile community networks.',
    },
    {
      icon: Users,
      title: 'Uplift',
      text: 'Electrification and community investment convert energy access into measurable social outcomes in 74 villages.',
    },
  ];
  return (
    <Section bg="white">
      <Container>
        <SectionHead
          eyebrow="Operating Model"
          title="An integrated value chain, not a collection of assets"
          desc="Each stage of the chain is designed to reinforce the next — from subsurface risk management through to last-mile service quality."
        />
        <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group h-full bg-white p-6 transition-colors hover:bg-mist/50">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border border-line bg-mist text-navy transition-colors group-hover:border-amber/40 group-hover:bg-amber-soft group-hover:text-amber">
                    <s.icon size={17} strokeWidth={2} />
                  </span>
                  <span className="text-[10px] font-bold tabular-nums tracking-[0.1em] text-slateink/30">
                    STEP 0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-[14px] font-extrabold uppercase tracking-[0.1em] text-navy">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.7] text-slateink">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Gauge, 'Fleet uptime', '97.4%'],
            [Activity, 'Production efficiency', '94.1%'],
            [Wind, 'Flaring intensity', '0.0'],
            [CheckCircle2, 'HSE incidents', '0 LTI'],
          ].map(([Icon, k, v]) => (
            <div key={k} className="flex items-center justify-between bg-white px-5 py-4">
              <span className="flex items-center gap-2 text-[11.5px] font-semibold text-slateink">
                <Icon size={14} className="text-amber" /> {k}
              </span>
              <span className="text-[13px] font-extrabold tabular-nums text-navy">{v}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default function Operations({ onNavigate, onContact, onOpenDetail }) {
  return (
    <>
      <PageHeader onNavigate={onNavigate} />
      <AssetPortfolio />
      <Divisions onOpenDetail={onOpenDetail} />
      <OperatingModel />
      <section className="border-t border-line bg-mist">
        <Container className="flex flex-col items-start justify-between gap-5 py-10 md:flex-row md:items-center">
          <div>
            <p className="text-[13.5px] font-bold text-charcoal">
              Supplier, offtaker or joint-venture enquiry?
            </p>
            <p className="mt-1 text-[12px] text-slateink">
              Our procurement and business development teams review submissions each week.
            </p>
          </div>
          <Btn variant="primary" icon={ArrowRight} onClick={onContact}>
            Contact Operations
          </Btn>
        </Container>
      </section>
    </>
  );
}
