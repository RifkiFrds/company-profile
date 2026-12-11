import React from 'react';
import {
  Flame,
  Leaf,
  Users,
  ShieldCheck,
  Target,
  Compass,
  Building2,
  MapPin,
  Quote,
  ArrowRight,
  Handshake,
  Scale,
  Sparkles,
} from 'lucide-react';
import { LEADERSHIP, MILESTONES, COMPANY, BUSINESS_LINES } from '../data';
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

function PageHeader({ onNavigate }) {
  return (
    <div className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="aboutGrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0v48" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aboutGrid)" />
        </svg>
      </div>
      <Container className="relative py-12 md:py-16">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
          <button onClick={() => onNavigate('home')} className="transition hover:text-amber-light">Home</button>
          <span>/</span>
          <span className="text-white/70">About Us</span>
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div className="animate-fadeUp">
            <Eyebrow dark>Company Profile</Eyebrow>
            <h1 className="mt-4 max-w-2xl text-[31px] font-extrabold leading-[1.08] tracking-[-0.032em] sm:text-[40px] md:text-[46px]">
              An Indonesian energy company, built in Papua for Papua.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-white/65">
              PT. Sorong Energi Tbk. has grown from a regional oilfield services provider into an
              integrated energy group with upstream, renewable and infrastructure platforms —
              listed on the IDX since 2019.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15">
            {[
              ['Est. 2000', 'Sorong, Papua'],
              ['IDX: SRGE', 'Listed 2019'],
              ['11 sites', '3 basins'],
              ['1,820', 'Employees'],
            ].map(([a, b]) => (
              <div key={a} className="bg-navy px-4 py-4">
                <p className="text-[14px] font-extrabold tracking-[-0.01em] text-white">{a}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/40">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

function VisionMission() {
  return (
    <Section bg="white">
      <Container>
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="flex flex-col p-7" hover>
            <span className="flex h-11 w-11 items-center justify-center border border-navy/12 bg-navy/5 text-navy">
              <Compass size={19} strokeWidth={2} />
            </span>
            <h3 className="mt-5 text-[11px] font-bold uppercase tracking-[0.15em] text-amber">Vision</h3>
            <p className="mt-3 text-[16px] font-bold leading-[1.55] tracking-[-0.015em] text-charcoal">
              To be the most trusted integrated energy company in Eastern Indonesia.
            </p>
            <p className="mt-3 text-[13.5px] leading-[1.7] text-slateink">
              A partner of choice for reliable, affordable and increasingly clean energy that
              uplifts the communities in which we operate.
            </p>
          </Card>

          <Card className="flex flex-col p-7" hover>
            <span className="flex h-11 w-11 items-center justify-center border border-amber/25 bg-amber-soft text-amber">
              <Target size={19} strokeWidth={2} />
            </span>
            <h3 className="mt-5 text-[11px] font-bold uppercase tracking-[0.15em] text-amber">Mission</h3>
            <ul className="mt-3 space-y-2.5">
              {[
                'Operate safe, reliable assets with best-in-class uptime.',
                'Grow a balanced hydrocarbons and renewables portfolio.',
                'Deliver disciplined returns and transparent reporting.',
                'Advance decarbonisation and local development.',
              ].map((m) => (
                <li key={m} className="flex gap-2.5 text-[13px] leading-relaxed text-slateink">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-amber" />
                  {m}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="flex flex-col p-7" hover>
            <span className="flex h-11 w-11 items-center justify-center border border-navy/12 bg-navy/5 text-navy">
              <Scale size={19} strokeWidth={2} />
            </span>
            <h3 className="mt-5 text-[11px] font-bold uppercase tracking-[0.15em] text-amber">Values</h3>
            <ul className="mt-3 space-y-2.5">
              {[
                ['Integrity first', 'We disclose fully and act consistently.'],
                ['Safety non-negotiable', 'Everyone goes home unharmed.'],
                ['Local by design', 'Papuan talent in every operating layer.'],
                ['Commercial discipline', 'Every rupiah earns its return.'],
              ].map(([t, d]) => (
                <li key={t}>
                  <p className="text-[12.5px] font-bold text-charcoal">{t}</p>
                  <p className="text-[12px] text-slateink">{d}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Container>
    </Section>
  );
}

function Story() {
  return (
    <Section bg="mist">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="mt-4 text-[26px] font-extrabold leading-[1.14] tracking-[-0.028em] text-charcoal sm:text-[32px]">
              From a Sorong service yard to a national energy listing.
            </h2>
            <div className="mt-5 space-y-4 text-[14.5px] leading-[1.75] text-slateink">
              <p>
                The Company began in 2000 as a small oilfield services contractor supporting
                operators in the Salawati basin. Two decades of consistent delivery earned us
                working interests, then operatorship, then the capital to build something larger.
              </p>
              <p>
                Today we operate 11 sites across three basins and three business lines, employ 1,820
                people — 68% of whom are Papuan — and supply approximately 31% of our output from
                renewable sources. Our 2019 IDX listing (ticker SRGE) brought the discipline of
                public-market governance to a business that remains deeply local in how it operates.
              </p>
              <p>
                We are, deliberately, a company of operators rather than promoters. What we commit
                to publicly, we measure privately first.
              </p>
            </div>

            <div className="mt-8 border-l-2 border-amber bg-white p-6">
              <Quote size={18} className="text-amber/60" />
              <p className="mt-3 text-[15px] font-semibold leading-[1.6] text-charcoal">
                &ldquo;Energy transition is not a slogan in Papua. It is the difference between a
                village with a clinic that can refrigerate vaccines and one that cannot.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white">
                  RW
                </span>
                <div>
                  <p className="text-[12px] font-bold text-charcoal">Rahmat Wijaya</p>
                  <p className="text-[10.5px] uppercase tracking-[0.08em] text-slateink">
                    President Director &amp; CEO
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-slateink">
                  Company Milestones
                </p>
                <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slateink/60">
                  2000 — 2026
                </span>
              </div>
              <div className="relative border-l border-line pl-6">
                {MILESTONES.map((m, i) => (
                  <div key={m.year} className={cx('relative pb-7', i === MILESTONES.length - 1 && 'pb-0')}>
                    <span
                      className={cx(
                        'absolute -left-[30px] mt-1 flex h-[13px] w-[13px] items-center justify-center rounded-full border-2 bg-white',
                        i === MILESTONES.length - 1 ? 'border-amber' : 'border-navy/40'
                      )}
                    >
                      <span className={cx('h-1 w-1 rounded-full', i === MILESTONES.length - 1 ? 'bg-amber' : 'bg-navy/50')} />
                    </span>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[13px] font-extrabold tabular-nums text-navy">{m.year}</span>
                      <span className="h-px flex-1 bg-line" />
                    </div>
                    <p className="mt-1.5 text-[13px] font-bold text-charcoal">{m.title}</p>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-slateink">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function Leadership() {
  return (
    <Section bg="white">
      <Container>
        <SectionHead
          eyebrow="Leadership"
          title="The board and management team"
          desc="A leadership group combining operational field experience with public-company governance and capital markets discipline."
        />
        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <div className="group h-full bg-white p-6 transition-colors hover:bg-mist/60">
                <div className="flex h-16 w-16 items-center justify-center bg-navy text-[17px] font-extrabold tracking-[0.02em] text-white transition-colors group-hover:bg-amber">
                  {p.initials}
                </div>
                <p className="mt-5 text-[14px] font-extrabold tracking-[-0.015em] text-charcoal">{p.name}</p>
                <p className="mt-1 text-[11.5px] font-semibold leading-snug text-amber">{p.role}</p>
                <div className="mt-4 flex items-center gap-1.5 border-t border-line pt-3 text-[10.5px] uppercase tracking-[0.08em] text-slateink/70">
                  <Building2 size={11} /> Appointed {p.since}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-[11.5px] italic text-slateink/70">
          Board composition: 5 directors and 4 commissioners, 42% independent. Full profiles are
          disclosed in the Annual Report 2025.
        </p>
      </Container>
    </Section>
  );
}

function Footprint({ onNavigate }) {
  return (
    <Section bg="navy" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.055]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="fpGrid" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M44 0H0v44" fill="none" stroke="#fff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#fpGrid)" />
        </svg>
      </div>
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <Eyebrow dark>Operating Footprint</Eyebrow>
            <h2 className="mt-4 text-[26px] font-extrabold leading-[1.14] tracking-[-0.028em] text-white sm:text-[32px]">
              Three basins. Two provinces. One integrated supply chain.
            </h2>
            <p className="mt-5 max-w-lg text-[14.5px] leading-[1.75] text-white/65">
              Our assets cluster around Sorong, Bintuni Bay, Seram and the Raja Ampat archipelago —
              regions where we hold long-standing social licences and deep logistics capability.
            </p>
            <div className="mt-8 grid gap-px bg-white/12 sm:grid-cols-3">
              {[
                ['Papua Barat Daya', 'HQ ops · 6 sites'],
                ['Papua Barat', 'Gas · 3 sites'],
                ['Maluku', 'Exploration · 2 sites'],
              ].map(([r, d]) => (
                <div key={r} className="bg-navy px-4 py-4">
                  <p className="flex items-center gap-1.5 text-[11.5px] font-bold text-white">
                    <MapPin size={11} className="text-amber-light" /> {r}
                  </p>
                  <p className="mt-1 text-[10.5px] uppercase tracking-[0.07em] text-white/40">{d}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Btn variant="ghostDark" icon={ArrowRight} onClick={() => onNavigate('operations')}>
                See asset detail
              </Btn>
            </div>
          </div>

          {/* schematic map */}
          <div className="border border-white/15 bg-navy-800 p-4">
            <svg viewBox="0 0 440 320" className="block w-full" aria-label="Operating footprint schematic map">
              <g stroke="#2A4A78" strokeWidth="1" opacity=".7">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <line key={i} x1="0" y1={i * 45} x2="440" y2={i * 45} />
                ))}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                  <line key={i} x1={i * 49} y1="0" x2={i * 49} y2="320" />
                ))}
              </g>
              {/* landmass abstraction */}
              <path
                d="M120 40 L190 28 L246 52 L290 44 L330 82 L322 130 L282 152 L296 196 L256 236 L206 254 L162 228 L140 186 L100 168 L88 118 L104 72 Z"
                fill="#0F2440"
                stroke="#3A5F94"
                strokeWidth="1.6"
              />
              <path d="M60 240 L96 226 L118 252 L96 278 L62 268 Z" fill="#0F2440" stroke="#3A5F94" strokeWidth="1.4" />
              <path d="M340 200 L374 188 L392 214 L372 244 L338 234 Z" fill="#0F2440" stroke="#3A5F94" strokeWidth="1.4" />

              {/* pipeline path */}
              <path d="M196 108 L262 148 L300 186" fill="none" stroke="#D97706" strokeWidth="2.2" strokeDasharray="6 5" />

              {[
                [182, 96, 'Sorong', 'HQ'],
                [268, 150, 'Bintuni', 'Gas Hub'],
                [96, 250, 'Seram', 'Exploration'],
                [352, 214, 'Raja Ampat', 'Microgrid'],
              ].map(([x, y, label, tag]) => (
                <g key={label}>
                  <circle cx={x} cy={y} r="12" fill="#D97706" opacity=".16" />
                  <circle cx={x} cy={y} r="5" fill="#D97706" />
                  <circle cx={x} cy={y} r="2" fill="#fff" />
                  <text x={x + 14} y={y + 1} fill="#FFFFFF" fontSize="10.5" fontWeight="700">{label}</text>
                  <text x={x + 14} y={y + 13} fill="#8FA6C4" fontSize="8.5" letterSpacing="1">{tag.toUpperCase()}</text>
                </g>
              ))}
            </svg>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
              <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/40">
                Schematic — not to scale
              </span>
              <span className="flex items-center gap-3 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white/50">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber" /> Asset</span>
                <span className="flex items-center gap-1.5"><span className="h-px w-4 bg-amber/70" /> Pipeline</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default function About({ onNavigate, onOpenDetail }) {
  return (
    <>
      <PageHeader onNavigate={onNavigate} />
      <VisionMission />
      <Story />
      <Leadership />
      <Footprint onNavigate={onNavigate} />
      <section className="border-t border-line bg-white">
        <Container className="flex flex-col items-start justify-between gap-5 py-10 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <Handshake size={18} className="mt-0.5 text-amber" />
            <div>
              <p className="text-[13px] font-bold text-charcoal">
                Interested in working with PT. Sorong Energi Tbk.?
              </p>
              <p className="text-[12px] text-slateink">
                We evaluate partnership and supplier enquiries on a rolling basis.
              </p>
            </div>
          </div>
          <Btn variant="primary" icon={ArrowRight} onClick={() => onNavigate('contact')}>
            Submit an enquiry
          </Btn>
        </Container>
      </section>
    </>
  );
}
