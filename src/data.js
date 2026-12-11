// ─────────────────────────────────────────────────────────────
// PT. Sorong Energi Tbk. — Corporate content & data layer
// ─────────────────────────────────────────────────────────────

export const COMPANY = {
  name: 'PT. Sorong Energi Tbk.',
  short: 'Sorong Energi',
  ticker: 'SRGE',
  exchange: 'IDX',
  price: 2480,
  change: 45,
  changePct: 1.85,
  marketCap: 'IDR 18.6 T',
  prevClose: 2435,
  dayRange: '2,430 – 2,505',
  week52: '1,960 – 2,620',
  volume: '12.4 M shares',
  irEmail: 'ir@sorongenergi.co.id',
  founded: 2000,
};

export const KPIS = [
  { value: '25+', label: 'Years Operating', sub: 'Established 2000' },
  { value: '120 MW', label: 'Clean Energy Capacity', sub: 'Geothermal & solar' },
  { value: 'SRGE', label: 'Listed on IDX', sub: 'Main Board · Energy' },
  { value: 'ISO 14001', label: 'Certified', sub: 'Environmental mgmt.' },
];

export const BUSINESS_LINES = [
  {
    id: 'upstream',
    icon: 'Flame',
    title: 'Upstream Oil & Gas',
    tagline: 'Production · Exploration · Gas Monetisation',
    blurb:
      'Operated and non-operated working interests across the Salawati, Bintuni and Seram basins, delivering steady conventional production with a disciplined brownfield development programme.',
    stats: [
      ['Working interest', '4 PSCs'],
      ['Net production', '18,400 boepd'],
      ['2P reserves', '142 MMboe'],
    ],
    details: [
      'Operate the Salawati Block with a 62% participating interest and 9 producing fields.',
      'Gas sales to domestic power and fertiliser off-takers via the Bintuni pipeline network.',
      'Annual work programme prioritises infill drilling, waterflood optimisation and idle-well reactivation.',
      'Reserve replacement ratio of 118% over the last three reporting years.',
    ],
    accent: 'Flame',
  },
  {
    id: 'renewable',
    icon: 'Sun',
    title: 'Renewable & Clean Energy',
    tagline: 'Geothermal · Solar PV · Hybrid Microgrids',
    blurb:
      'A 120 MW clean energy portfolio combining geothermal baseload in West Papua with distributed solar and battery hybrid systems engineered for island grids.',
    stats: [
      ['Clean capacity', '120 MW'],
      ['Solar pipeline', '64 MWp'],
      ['Avoided CO₂e', '312 kt / yr'],
    ],
    details: [
      'Two geothermal binary-cycle units in the Sorong highlands with 78 MW combined installed capacity.',
      'Solar PV plus 40 MWh battery storage across six district capitals in Papua and West Papua.',
      'Hybrid microgrid controller reduces diesel consumption by up to 61% at remote sites.',
      'Carbon credit origination programme registered under a recognised international standard.',
    ],
    accent: 'Sun',
  },
  {
    id: 'infrastructure',
    icon: 'Network',
    title: 'Energy Distribution & Infrastructure',
    tagline: 'Midstream · Gas Networks · Fuel Logistics',
    blurb:
      'Critical midstream assets — gas pipelines, LPG terminals and marine fuel logistics — that connect Eastern Indonesian supply to the communities and industries that need it most.',
    stats: [
      ['Pipeline', '284 km'],
      ['Terminal capacity', '96,000 m³'],
      ['Households served', '18,500+'],
    ],
    details: [
      '284 km of operated gas transmission pipeline linking the Bintuni hub to regional offtakers.',
      'Two coastal LPG and condensate terminals with 96,000 m³ of combined storage.',
      'Marine bunkering operations serving fishing fleets and inter-island freight operators.',
      'Village electrification programme delivering last-mile connections to 18,500+ households.',
    ],
    accent: 'Network',
  },
];

export const ESG_STATS = [
  { value: '42%', label: 'Emissions Intensity Reduction', sub: 'vs. 2019 baseline (Scope 1 & 2)' },
  { value: '18,500+', label: 'Papua Households Electrified', sub: 'Across 74 villages since 2016' },
  { value: '100%', label: 'Zero Routine Flaring', sub: 'Achieved across all operated assets' },
];

export const FINANCIALS = [
  { label: 'Revenue', value: 'USD 412.8M', delta: '+18.2%', note: 'FY2025 consolidated', positive: true },
  { label: 'EBITDA', value: 'USD 158.5M', delta: '+14.6%', note: '38.4% margin', positive: true },
  { label: 'Net Profit', value: 'USD 74.2M', delta: '+9.4%', note: 'USD 0.021 EPS', positive: true },
  { label: 'Dividend Yield', value: '4.25%', delta: 'IDR 104 / share', note: 'Payout ratio 41%', positive: true },
];

export const REVENUE_SERIES = [
  { year: '2022', value: 312, label: 'USD 312M' },
  { year: '2023', value: 358, label: 'USD 358M' },
  { year: '2024', value: 418, label: 'USD 418M' },
  { year: '2025', value: 486, label: 'USD 486M' },
  { year: '2026E', value: 552, label: 'USD 552M', estimate: true },
];

export const REPORTS = [
  { id: 1, cat: 'annual', title: 'Annual Report 2025 — Integrated Energy Transition', date: '28 Mar 2026', size: 'PDF · 12.4 MB', type: 'Annual Report' },
  { id: 2, cat: 'annual', title: 'Annual Report 2024 — Disciplined Growth', date: '27 Mar 2025', size: 'PDF · 11.8 MB', type: 'Annual Report' },
  { id: 3, cat: 'annual', title: 'Sustainability Report 2025', date: '28 Mar 2026', size: 'PDF · 8.2 MB', type: 'Annual Report' },
  { id: 4, cat: 'annual', title: 'Annual Report 2023 — Resilient Operations', date: '26 Mar 2024', size: 'PDF · 10.1 MB', type: 'Annual Report' },
  { id: 5, cat: 'quarterly', title: 'Q1 2026 Financial Statements', date: '30 Apr 2026', size: 'PDF · 2.1 MB', type: 'Quarterly' },
  { id: 6, cat: 'quarterly', title: 'Q4 & FY2025 Financial Statements', date: '31 Mar 2026', size: 'PDF · 2.8 MB', type: 'Quarterly' },
  { id: 7, cat: 'quarterly', title: 'Q3 2025 Financial Statements', date: '31 Oct 2025', size: 'PDF · 2.4 MB', type: 'Quarterly' },
  { id: 8, cat: 'quarterly', title: 'Q2 2025 Financial Statements', date: '31 Jul 2025', size: 'PDF · 2.3 MB', type: 'Quarterly' },
  { id: 9, cat: 'public', title: 'Public Expose 2026 — Presentation Deck', date: '18 Jun 2026', size: 'PDF · 5.6 MB', type: 'Public Expose' },
  { id: 10, cat: 'public', title: 'Public Expose 2025 — Presentation Deck', date: '20 Jun 2025', size: 'PDF · 5.1 MB', type: 'Public Expose' },
  { id: 11, cat: 'public', title: 'Analyst Briefing — Q1 2026 Transcript', date: '06 May 2026', size: 'PDF · 640 KB', type: 'Public Expose' },
  { id: 12, cat: 'gcg', title: 'Code of Corporate Governance 2026', date: '12 Jan 2026', size: 'PDF · 1.9 MB', type: 'GCG' },
  { id: 13, cat: 'gcg', title: 'Board Charter & Committee Terms of Reference', date: '12 Jan 2026', size: 'PDF · 1.4 MB', type: 'GCG' },
  { id: 14, cat: 'gcg', title: 'Whistleblowing System Policy (WBS)', date: '04 Sep 2025', size: 'PDF · 810 KB', type: 'GCG' },
  { id: 15, cat: 'gcg', title: 'Related Party Transaction Policy', date: '04 Sep 2025', size: 'PDF · 720 KB', type: 'GCG' },
  { id: 16, cat: 'gcg', title: 'Risk Management Framework 2026', date: '12 Jan 2026', size: 'PDF · 2.2 MB', type: 'GCG' },
];

export const REPORT_TABS = [
  { id: 'annual', label: 'Annual Reports', count: 4 },
  { id: 'quarterly', label: 'Quarterly Reports', count: 4 },
  { id: 'public', label: 'Public Expose', count: 3 },
  { id: 'gcg', label: 'GCG', count: 5 },
];

export const NEWS = [
  {
    id: 'n1',
    cat: 'Financial',
    date: '08 Dec 2026',
    title: 'Sorong Energi Reports 9M 2026 Results with 19.4% Revenue Growth',
    excerpt:
      'Consolidated revenue reached USD 336.2 million for the nine months to September 2026, driven by higher geothermal dispatch and stronger gas realisations.',
    featured: true,
  },
  {
    id: 'n2',
    cat: 'Operations',
    date: '27 Nov 2026',
    title: 'Sorong Highlands Geothermal Unit 2 Reaches Commercial Operation',
    excerpt:
      'The 32 MW expansion lifts the Company\'s clean energy portfolio to 120 MW and adds baseload supply for approximately 46,000 households.',
  },
  {
    id: 'n3',
    cat: 'Sustainability',
    date: '14 Nov 2026',
    title: 'Emissions Intensity Down 42% Against 2019 Baseline',
    excerpt:
      'Independent verification confirms the fourth consecutive annual decline in Scope 1 and 2 emissions intensity across all operated assets.',
  },
  {
    id: 'n4',
    cat: 'Corporate',
    date: '02 Nov 2026',
    title: 'Notice of Extraordinary General Meeting of Shareholders',
    excerpt:
      'The Board of Directors invites shareholders to the EGMS to be held on 18 December 2026 at the Company\'s Jakarta head office.',
  },
  {
    id: 'n5',
    cat: 'Partnership',
    date: '21 Oct 2026',
    title: 'Partnership Signed for 64 MWp Distributed Solar Programme',
    excerpt:
      'A framework agreement with regional utilities will deploy rooftop and ground-mount solar across six district capitals in Papua.',
  },
  {
    id: 'n6',
    cat: 'Financial',
    date: '30 Sep 2026',
    title: 'Interim Dividend of IDR 48 per Share Declared',
    excerpt:
      'The Board declared an interim cash dividend payable on 28 October 2026 to shareholders on record as of 14 October 2026.',
  },
  {
    id: 'n7',
    cat: 'Operations',
    date: '12 Sep 2026',
    title: 'Salawati Block Infill Drilling Programme Commences',
    excerpt:
      'Four development wells are scheduled over the next 14 months, targeting 3,200 boepd of incremental net production.',
  },
  {
    id: 'n8',
    cat: 'Corporate',
    date: '05 Aug 2026',
    title: 'Sorong Energi Joins National Methane Reduction Compact',
    excerpt:
      'The Company commits to measurement-based methane reporting and a 60% reduction in operated methane emissions by 2030.',
  },
];

export const CONTACT_OFFICES = [
  {
    id: 'jakarta',
    label: 'Jakarta Head Office',
    lines: [
      'Sorong Energi Tower, 28th Floor',
      'Jl. Jenderal Sudirman Kav. 52-53',
      'Jakarta Selatan 12190, DKI Jakarta',
      'Indonesia',
    ],
    phone: '+62 21 5140 2200',
    email: 'corporate@sorongenergi.co.id',
    hours: 'Mon – Fri · 08:30 – 17:30 WIB',
  },
  {
    id: 'sorong',
    label: 'Sorong Operations Office',
    lines: [
      'Jl. Basuki Rahmat No. 88',
      'Kampung Baru, Sorong',
      'Sorong 98411, Papua Barat Daya',
      'Indonesia',
    ],
    phone: '+62 951 322 480',
    email: 'operations@sorongenergi.co.id',
    hours: 'Mon – Sat · 07:00 – 17:00 WIT',
  },
];

export const CATEGORIES = [
  { id: 'investor', label: 'Investor Relations' },
  { id: 'media', label: 'Media' },
  { id: 'partnership', label: 'Partnership' },
  { id: 'general', label: 'General' },
];

export const LEADERSHIP = [
  { name: 'Rahmat Wijaya', role: 'President Director & CEO', since: '2021', initials: 'RW' },
  { name: 'Siti Nurhaliza Pane', role: 'Director of Finance & CFO', since: '2022', initials: 'SP' },
  { name: 'Yohanes Kambuaya', role: 'Director of Operations', since: '2019', initials: 'YK' },
  { name: 'Maria Tambunan', role: 'Director of Sustainability & Risk', since: '2023', initials: 'MT' },
];

export const MILESTONES = [
  { year: '2000', title: 'Founded in Sorong', text: 'Established as a regional oilfield services company serving the Salawati basin.' },
  { year: '2006', title: 'First PSC Interest', text: 'Acquired a 24% working interest in the Salawati Block.' },
  { year: '2012', title: 'Midstream Expansion', text: 'Commissioned the first gas transmission trunkline in West Papua.' },
  { year: '2016', title: 'Village Electrification', text: 'Launched the Papua last-mile electrification programme.' },
  { year: '2019', title: 'Listed on IDX', text: 'IPO on the Indonesia Stock Exchange under the ticker SRGE.' },
  { year: '2024', title: '120 MW Clean Portfolio', text: 'Geothermal Unit 2 enters commercial operation.' },
];

export const OPERATIONS_ASSETS = [
  { name: 'Salawati Block', type: 'Upstream Oil & Gas', location: 'Sorong, Papua Barat Daya', metric: '62% WI', detail: '9 producing fields · 18,400 boepd net' },
  { name: 'Bintuni Gas Hub', type: 'Midstream Infrastructure', location: 'Teluk Bintuni, Papua Barat', metric: '284 km', detail: 'Trunkline & compression network' },
  { name: 'Sorong Geothermal Complex', type: 'Renewable Energy', location: 'Sorong Highlands', metric: '78 MW', detail: 'Binary cycle Units 1 & 2' },
  { name: 'Raja Ampat Microgrids', type: 'Renewable Energy', location: 'Raja Ampat Regency', metric: '12 MW', detail: 'Solar + 40 MWh battery storage' },
  { name: 'Sorong LPG Terminal', type: 'Distribution', location: 'Sorong Harbour', metric: '96,000 m³', detail: 'Storage, blending & bunkering' },
  { name: 'Seram Exploration Block', type: 'Upstream Oil & Gas', location: 'Maluku', metric: '35% WI', detail: '3D seismic acquisition phase' },
];

export const ESG_PILLARS = [
  {
    letter: 'E',
    title: 'Environment',
    items: ['42% emissions intensity reduction', '100% zero routine flaring', 'Zero produced-water discharge to sea', 'Biodiversity action plans at all sites'],
  },
  {
    letter: 'S',
    title: 'Social',
    items: ['18,500+ households electrified', '1,240 local Papuan employees', 'USD 3.1M community investment', 'Vocational energy academy partnership'],
  },
  {
    letter: 'G',
    title: 'Governance',
    items: ['42% independent board composition', 'Tier-1 ESG rating (MSCI-style)', 'Zero bribery incidents reported', 'Whistleblowing system for all staff'],
  },
];
