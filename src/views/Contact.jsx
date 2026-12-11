import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Building2,
  ShieldCheck,
  Send,
  ChevronDown,
  RotateCcw,
  Copy,
} from 'lucide-react';
import { CATEGORIES, CONTACT_OFFICES, COMPANY } from '../data';
import {
  Container,
  Section,
  Eyebrow,
  Btn,
  Card,
  Tag,
  Reveal,
  cx,
  useToast,
} from '../ui';

/* ───────── Supabase submit layer ─────────
   1. If VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY are set, the form calls the
      `submit_corporate_inquiry` RPC (SECURITY DEFINER) which inserts the row
      and returns only the generated reference number. The table itself has no
      SELECT policy, so browsers can never read other people's inquiries.
   2. Otherwise it falls back to a simulated request so the prototype stays
      fully interactive without a backend.

   See supabase/migrations/*.sql for the schema, RLS policies and rate limit. */

const SUPABASE_URL = (import.meta.env?.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_KEY = import.meta.env?.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

function classifyError(status, body) {
  const text = typeof body === 'string' ? body : JSON.stringify(body || {});
  if (/rate_limit_exceeded/i.test(text)) {
    return 'Too many inquiries sent from this email in the last hour. Please try again shortly.';
  }
  if (status === 400 || status === 422) {
    return 'Some details were rejected — please review the highlighted fields and try again.';
  }
  if (status === 401 || status === 403) {
    return 'This form is not authorised to submit right now. Please email us directly.';
  }
  if (status === 429) {
    return 'Too many requests. Please wait a moment and try again.';
  }
  if (status >= 500) {
    return 'Our system is temporarily unavailable. Please try again or email us directly.';
  }
  return 'Something went wrong while sending your inquiry. Please try again.';
}

async function submitInquiry(payload) {
  if (!isSupabaseConfigured) {
    await new Promise((r) => setTimeout(r, 1250));
    return { reference: `SRGE-DEMO${Math.floor(Math.random() * 9000 + 1000)}`, simulated: true };
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_corporate_inquiry`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      Accept: 'application/json',
    },
    body: JSON.stringify({
      p_full_name: payload.full_name,
      p_email: payload.email,
      p_company: payload.company,
      p_category: payload.category,
      p_message: payload.message,
      p_user_agent: payload.user_agent,
    }),
  });

  if (!res.ok) {
    let body = '';
    try {
      body = await res.text();
    } catch (_) {
      /* noop */
    }
    const err = new Error(classifyError(res.status, body));
    err.status = res.status;
    throw err;
  }

  const rows = await res.json();
  const row = Array.isArray(rows) ? rows[0] : rows;
  return { reference: row?.reference || 'SRGE-PENDING', submittedAt: row?.submitted_at };
}

const EMPTY = { name: '', email: '', company: '', category: '', message: '', consent: false };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your full name.';
  else if (v.name.trim().length < 3) e.name = 'Name must be at least 3 characters.';

  if (!v.email.trim()) e.email = 'An email address is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.email.trim()))
    e.email = 'Enter a valid email address, e.g. name@company.com';

  if (!v.company.trim()) e.company = 'Company or institution is required.';
  if (!v.category) e.category = 'Select an inquiry category.';
  if (!v.message.trim()) e.message = 'Please describe your inquiry.';
  else if (v.message.trim().length < 20) e.message = `Please add detail — ${20 - v.message.trim().length} more characters.`;
  if (!v.consent) e.consent = 'Please accept the data processing notice.';
  return e;
}

function Field({ label, id, error, children, hint, required = true }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-[11px] font-bold uppercase tracking-[0.1em] text-navy">
          {label} {required && <span className="text-amber">*</span>}
        </label>
        {hint && <span className="text-[10px] text-slateink/60">{hint}</span>}
      </div>
      <div className="mt-2">{children}</div>
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-red-600">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (error) =>
  cx(
    'h-11 w-full border bg-white px-3.5 text-[13.5px] text-charcoal transition-colors placeholder:text-slateink/45 focus:outline-none',
    error
      ? 'border-red-400 focus:border-red-500'
      : 'border-line hover:border-navy/30 focus:border-navy focus:ring-1 focus:ring-navy/10'
  );

function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [ref, setRef] = useState('');
  const [serverError, setServerError] = useState('');
  const toast = useToast();

  const set = (k, v) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (touched[k]) {
      const next = validate({ ...values, [k]: v });
      setErrors((e) => ({ ...e, [k]: next[k] }));
    }
  };

  const blur = (k) => {
    setTouched((t) => ({ ...t, [k]: true }));
    const next = validate(values);
    setErrors((e) => ({ ...e, [k]: next[k] }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])));
    if (Object.keys(next).length) {
      const first = document.querySelector('[aria-invalid="true"]');
      first?.focus();
      toast('Please correct the highlighted fields before submitting.', { tone: 'error', title: 'Check your details' });
      return;
    }
    setStatus('loading');
    setServerError('');
    try {
      const res = await submitInquiry({
        full_name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        company: values.company.trim(),
        category: values.category,
        message: values.message.trim(),
        user_agent: typeof navigator !== 'undefined' ? navigator.userAgent.slice(0, 300) : null,
      });
      setRef(String(res.reference).toUpperCase());
      setStatus('success');
      toast(
        `Reference ${res.reference} logged with our ${CATEGORIES.find((c) => c.id === values.category)?.label} team.`,
        { title: 'Inquiry received' }
      );
    } catch (err) {
      setStatus('idle');
      setServerError(err.message);
      toast(err.message, { tone: 'error', title: 'Submission failed' });
    }
  };

  if (status === 'success') {
    return (
      <Card className="flex min-h-[520px] flex-col items-center justify-center p-8 text-center md:p-12">
        <div className="animate-fadeUp">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={28} strokeWidth={2.4} />
          </span>
          <h3 className="mt-6 text-[22px] font-extrabold tracking-[-0.025em] text-charcoal">
            Thank you — your inquiry is in.
          </h3>
          <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-slateink">
            A member of the {CATEGORIES.find((c) => c.id === values.category)?.label} team will
            respond to <span className="font-semibold text-charcoal">{values.email}</span> within two
            business days.
          </p>

          <div className="mx-auto mt-6 max-w-sm border border-line bg-mist/70 p-4 text-left">
            <div className="flex items-center justify-between border-b border-line pb-2.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slateink">
                Reference
              </span>
              <span className="font-mono text-[12px] font-bold text-navy">{ref}</span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              {[
                ['Name', values.name],
                ['Company', values.company],
                ['Category', CATEGORIES.find((c) => c.id === values.category)?.label],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 text-[11.5px]">
                  <span className="text-slateink">{k}</span>
                  <span className="truncate font-semibold text-charcoal">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slateink/60">
            {isSupabaseConfigured ? 'Logged to secure database' : 'Demo mode — not stored remotely'}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Btn
              variant="outline"
              size="sm"
              icon={RotateCcw}
              iconRight={false}
              onClick={() => {
                setValues(EMPTY);
                setErrors({});
                setTouched({});
                setServerError('');
                setStatus('idle');
              }}
            >
              Send another inquiry
            </Btn>
            <Btn
              variant="primary"
              size="sm"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(ref);
                  toast(`Reference ${ref} copied to clipboard.`, { title: 'Copied' });
                } catch (_) {
                  toast(`Your reference is ${ref}`, { title: 'Reference number' });
                }
              }}
              icon={Copy}
              iconRight={false}
            >
              Copy reference
            </Btn>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[19px] font-extrabold tracking-[-0.022em] text-charcoal">
            Corporate inquiry form
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-slateink">
            Fields marked <span className="font-bold text-amber">*</span> are required. We respond
            within two business days.
          </p>
        </div>
        <span
          className={cx(
            'hidden shrink-0 items-center gap-1.5 border px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.1em] sm:flex',
            isSupabaseConfigured
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : 'border-line bg-mist text-slateink'
          )}
          title={isSupabaseConfigured ? 'Submissions are written to Supabase with RLS' : 'No database configured — submissions are simulated'}
        >
          <ShieldCheck size={11} /> {isSupabaseConfigured ? 'Secure DB' : 'Demo mode'}
        </span>
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-7 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full Name" id="name" error={touched.name && errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => set('name', e.target.value)}
              onBlur={() => blur('name')}
              aria-invalid={!!(touched.name && errors.name)}
              placeholder="e.g. Andi Pratama"
              className={inputCls(touched.name && errors.name)}
            />
          </Field>

          <Field label="Email Address" id="email" error={touched.email && errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => set('email', e.target.value)}
              onBlur={() => blur('email')}
              aria-invalid={!!(touched.email && errors.email)}
              placeholder="name@company.com"
              className={inputCls(touched.email && errors.email)}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Company / Institution" id="company" error={touched.company && errors.company}>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              value={values.company}
              onChange={(e) => set('company', e.target.value)}
              onBlur={() => blur('company')}
              aria-invalid={!!(touched.company && errors.company)}
              placeholder="e.g. Bumi Capital Partners"
              className={inputCls(touched.company && errors.company)}
            />
          </Field>

          <Field label="Inquiry Category" id="category" error={touched.category && errors.category}>
            <div className="relative">
              <select
                id="category"
                name="category"
                value={values.category}
                onChange={(e) => {
                  set('category', e.target.value);
                  setTouched((t) => ({ ...t, category: true }));
                }}
                onBlur={() => blur('category')}
                aria-invalid={!!(touched.category && errors.category)}
                className={cx(
                  'h-11 w-full appearance-none border bg-white pl-3.5 pr-9 text-[13.5px] transition-colors focus:outline-none',
                  values.category ? 'text-charcoal' : 'text-slateink/60',
                  touched.category && errors.category
                    ? 'border-red-400 focus:border-red-500'
                    : 'border-line hover:border-navy/30 focus:border-navy focus:ring-1 focus:ring-navy/10'
                )}
              >
                <option value="">Select a category…</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slateink/60"
              />
            </div>
          </Field>
        </div>

        <Field
          label="Message"
          id="message"
          error={touched.message && errors.message}
          hint={`${values.message.trim().length} / 1000`}
        >
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={1000}
            value={values.message}
            onChange={(e) => set('message', e.target.value)}
            onBlur={() => blur('message')}
            aria-invalid={!!(touched.message && errors.message)}
            placeholder="Please describe your inquiry, including any relevant context, timelines or reference documents."
            className={cx(
              'w-full resize-none border bg-white px-3.5 py-3 text-[13.5px] leading-relaxed text-charcoal transition-colors placeholder:text-slateink/45 focus:outline-none',
              touched.message && errors.message
                ? 'border-red-400 focus:border-red-500'
                : 'border-line hover:border-navy/30 focus:border-navy focus:ring-1 focus:ring-navy/10'
            )}
          />
        </Field>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5">
            <input
              type="checkbox"
              checked={values.consent}
              onChange={(e) => {
                set('consent', e.target.checked);
                setTouched((t) => ({ ...t, consent: true }));
              }}
              onBlur={() => blur('consent')}
              aria-invalid={!!(touched.consent && errors.consent)}
              className="mt-0.5 h-4 w-4 shrink-0 border-line text-navy accent-navy"
            />
            <span className="text-[11.5px] leading-relaxed text-slateink">
              I consent to PT. Sorong Energi Tbk. processing the information above for the purpose
              of responding to this inquiry, in accordance with applicable Indonesian personal data
              protection regulations.
            </span>
          </label>
          {touched.consent && errors.consent && (
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-red-600">
              <AlertCircle size={11} /> {errors.consent}
            </p>
          )}
        </div>

        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-200 bg-red-50 px-3.5 py-3"
          >
            <AlertCircle size={15} className="mt-0.5 shrink-0 text-red-600" />
            <div>
              <p className="text-[12px] font-bold text-red-700">Your inquiry was not sent</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-red-600">{serverError}</p>
              <p className="mt-1 text-[11px] text-red-600/80">
                You can also email{' '}
                <a href={`mailto:${COMPANY.irEmail}`} className="font-semibold underline">
                  {COMPANY.irEmail}
                </a>
                .
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] leading-relaxed text-slateink/80">
            Protected by server-side validation.
            <br className="hidden sm:block" /> Never share sensitive financial credentials.
          </p>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="group inline-flex h-12 items-center justify-center gap-2 bg-amber px-6 text-[12.5px] font-bold uppercase tracking-[0.11em] text-white transition-all hover:bg-[#B86405] disabled:cursor-wait disabled:opacity-80"
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={15} className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                Submit inquiry
                <Send size={14} strokeWidth={2.4} className="transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </div>
      </form>
    </Card>
  );
}

function OfficeCard({ office, i }) {
  const toast = useToast();
  return (
    <Reveal delay={i * 90}>
      <Card className="h-full p-6" hover>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center border border-navy/12 bg-navy text-white">
              <MapPin size={17} strokeWidth={2} />
            </span>
            <div>
              <h3 className="text-[13.5px] font-extrabold tracking-[-0.01em] text-charcoal">
                {office.label}
              </h3>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-amber">
                {office.id === 'jakarta' ? 'Corporate HQ' : 'Operations Base'}
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold tabular-nums text-slateink/30">0{i + 1}</span>
        </div>

        <address className="mt-5 not-italic">
          {office.lines.map((l) => (
            <p key={l} className="text-[12.5px] leading-[1.7] text-slateink">
              {l}
            </p>
          ))}
        </address>

        <div className="mt-5 space-y-2.5 border-t border-line pt-4">
          <a
            href={`tel:${office.phone.replace(/\s/g, '')}`}
            className="group flex items-center gap-2.5 text-[12px] text-slateink transition hover:text-navy"
          >
            <Phone size={13} className="text-amber" />
            <span className="font-semibold tabular-nums">{office.phone}</span>
          </a>
          <a
            href={`mailto:${office.email}`}
            className="group flex items-center gap-2.5 break-all text-[12px] text-slateink transition hover:text-navy"
          >
            <Mail size={13} className="shrink-0 text-amber" />
            <span className="font-semibold">{office.email}</span>
          </a>
          <div className="flex items-center gap-2.5 text-[12px] text-slateink">
            <Clock size={13} className="text-amber" />
            {office.hours}
          </div>
        </div>

        <button
          onClick={() => toast(`${office.label} address copied.`, { title: 'Copied' })}
          className="mt-5 flex w-full items-center justify-center gap-2 border border-line py-2.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-navy transition hover:border-navy hover:bg-navy hover:text-white"
        >
          <Copy size={12} /> Copy address
        </button>
      </Card>
    </Reveal>
  );
}

export default function Contact({ onNavigate }) {
  return (
    <>
      <div className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="contactGrid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M48 0H0v48" fill="none" stroke="#fff" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#contactGrid)" />
          </svg>
        </div>
        <Container className="relative py-12 md:py-14">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
            <button onClick={() => onNavigate('home')} className="transition hover:text-amber-light">Home</button>
            <span>/</span>
            <span className="text-white/70">Contact Us</span>
          </div>
          <div className="mt-6 animate-fadeUp">
            <Eyebrow dark>Contact Us</Eyebrow>
            <h1 className="mt-4 max-w-2xl text-[31px] font-extrabold leading-[1.08] tracking-[-0.032em] sm:text-[38px] md:text-[44px]">
              Talk to the right team, directly.
            </h1>
            <p className="mt-4 max-w-xl text-[14.5px] leading-[1.7] text-white/65">
              Investor relations, media, partnerships or general enquiries — select a category and
              your message is routed to the responsible team on submission.
            </p>
          </div>
        </Container>
      </div>

      <Section bg="mist" pad="py-14 md:py-16">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <ContactForm />

            <div className="flex flex-col gap-4">
              <Card tone="navy" className="p-6" hover>
                <div className="flex items-center gap-2.5">
                  <Building2 size={16} className="text-amber-light" />
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                    Direct Investor Relations
                  </h3>
                </div>
                <a
                  href={`mailto:${COMPANY.irEmail}`}
                  className="mt-4 block break-all text-[14px] font-bold text-white underline decoration-amber/60 decoration-2 underline-offset-4 transition hover:text-amber-light"
                >
                  {COMPANY.irEmail}
                </a>
                <p className="mt-3 text-[11.5px] leading-relaxed text-white/55">
                  Corporate Secretary &amp; Investor Relations Division
                  <br />
                  +62 21 5140 2200 ext. 128
                </p>
                <div className="mt-4 border-t border-white/15 pt-4">
                  <p className="text-[10.5px] leading-relaxed text-white/45">
                    For time-sensitive disclosure matters, please mark your subject line
                    &ldquo;URGENT — DISCLOSURE&rdquo;.
                  </p>
                </div>
              </Card>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {CONTACT_OFFICES.map((o, i) => (
                  <OfficeCard key={o.id} office={o} i={i} />
                ))}
              </div>
            </div>
          </div>

          {/* response matrix */}
          <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Investor Relations', '2 business days', 'ir@sorongenergi.co.id'],
              ['Media & Press', '1 business day', 'media@sorongenergi.co.id'],
              ['Partnership', '5 business days', 'partnership@sorongenergi.co.id'],
              ['General', '3 business days', 'corporate@sorongenergi.co.id'],
            ].map(([k, v, e]) => (
              <div key={k} className="bg-white px-5 py-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-navy">{k}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slateink">
                  <Clock size={11} className="text-amber" /> {v}
                </p>
                <p className="mt-0.5 break-all text-[10.5px] text-slateink/70">{e}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
