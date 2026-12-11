# PT. Sorong Energi Tbk. — Corporate Profile Web App

Production-ready, fully interactive corporate website prototype for **PT. Sorong Energi Tbk. (IDX: SRGE)**.

## Deliverables

| File | Purpose |
| --- | --- |
| `sorong-energi-prototype.html` | **Standalone build** — one self-contained file (fonts embedded, no network). Open directly in any browser or drop on a static host. |
| `sorong-energi/` | Vite + React + Tailwind source (modular structure). |

## Run / build

```bash
cd sorong-energi
npm install
npm run dev      # http://localhost:5173
npm run build    # emits dist/index.html — a single inlined file
```

## Architecture

```
src/
  App.jsx                 # view router, hash sync, scroll restore, back-to-top
  data.js                 # single source of truth: company, financials, reports, news, assets
  ui.jsx                  # design-system primitives: Container, Section, Btn, Card, Tag,
                          # Reveal, Modal, ToastProvider, ArrowLink, Eyebrow
  components/
    Navbar.jsx            # sticky nav, live ticker badge, scroll progress, mobile drawer
    Footer.jsx            # 4-column structured corporate footer
    DivisionModal.jsx     # business-line detail dialog
  views/
    Home.jsx  About.jsx  Operations.jsx  Sustainability.jsx
    Investors.jsx  News.jsx  Contact.jsx
```

### Design tokens (Tailwind theme)

| Token | Value | Use |
| --- | --- | --- |
| `navy` | `#0B1F3A` | primary brand / dark sections |
| `mist` | `#F5F7FA` | warm light-gray section backgrounds |
| `slateink` | `#4A5568` | body copy |
| `charcoal` | `#0F172A` | headings |
| `amber` | `#D97706` | single accent (CTAs, eyebrows, highlights) |
| `line` | `#E2E8F0` | 1px hairline borders |

Typography: **Plus Jakarta Sans** (subset, base64-embedded in `src/fonts.css`) with Inter/system fallback. Sharp geometry only — 1px borders, no border radius on cards, no gradients or blobs.

## Interaction inventory (all working)

- **Navigation** — 6 navbar links + Contact CTA + footer quick links, all route views and sync `#/view` in the URL (deep-linkable, browser back/forward supported). Sticky header, scroll-progress bar, dismissible regulatory notice bar, mobile drawer.
- **Home** — hero with dual CTAs, 4-column KPI strip, vision/mission cards, 3 business-line cards opening **detail modals**, navy ESG block, disclosures preview, closing CTA strip, scroll-triggered reveal animations.
- **Investor Relations** — live-style stock card with sparkline, 4 financial KPI cards, **5-year revenue bar chart with hover/focus tooltips and YoY deltas**, 4 working report tabs (Annual / Quarterly / Public Expose / GCG) with document search, empty state and **download toast feedback** (spinner → success toast), shareholding bars, dividend history, IR contact.
- **Operations** — asset register with 5 category filters and live counts, division cards opening modals, operating-model chain.
- **Sustainability** — impact stats, E/S/G pillars, dated pathway targets with status chips, community programmes, ESG report download toast.
- **News** — featured announcement, category filters + search with empty state, article modal (Esc/backdrop close, download + copy-link toasts).
- **Contact** — validated corporate inquiry form: required-field rules, email pattern, 20-char minimum message, inline errors on blur + submit, consent gate, loading state (`Sending…`), success state with generated reference number and reset.

## Supabase wiring

The contact form is **Supabase-ready and currently in demo mode**. `src/views/Contact.jsx`
calls a `SECURITY DEFINER` RPC (`submit_corporate_inquiry`) that inserts the inquiry and
returns only the generated reference — the table itself is unreadable from the browser.
With no credentials present the form simulates the request, shows a **DEMO MODE** badge and
generates a `SRGE-DEMO####` reference. Full status, SQL and the remaining 3-step deploy are in
[`sorong-energi/SUPABASE_SETUP.md`](sorong-energi/SUPABASE_SETUP.md).

> A new project could not be created: the Supabase org is at the free-plan limit
> (2 active free projects — `janjiKuMoney`, `sales-crm`; `padel-book` is inactive).
> No existing project was modified.

To switch it on once a project is available:

```bash
# 1. apply schema + RLS + rate limit
cd sorong-energi && supabase link --project-ref <ref> && supabase db push
#    (or paste supabase/migrations/20261211_create_corporate_inquiries.sql into the SQL editor)

# 2. wire + rebuild
printf 'VITE_SUPABASE_URL=https://<ref>.supabase.co\nVITE_SUPABASE_ANON_KEY=<anon-key>\n' > .env
npm run build && cp dist/index.html ../sorong-energi-prototype.html
```

Schema highlights: `corporate_inquiries` with CHECK constraints on every field, RLS forced,
a single `INSERT` policy for `anon`, BEFORE INSERT trigger for normalisation + server
timestamps, and a **5-per-email-per-hour** rate limit. The publishable key is safe to inline
because nothing is readable without the service role.

## Accessibility & quality

- Semantic landmarks, skip-to-content link, `aria-current`, `aria-expanded`, `aria-invalid`, labelled inputs, focus-visible amber rings.
- Keyboard-operable chart points, modal Esc-to-close + scroll lock, body-scroll handling.
- Verified: 0 console errors, no horizontal overflow at 390 px / 1440 px, font + assets inlined so it renders with no network (works inside the sandboxed preview iframe).

## Content note

All statistics, filings, leadership names, addresses and market data are illustrative sample content created for this prototype and are not real disclosures.
