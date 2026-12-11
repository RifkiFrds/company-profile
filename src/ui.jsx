import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { X, Check, AlertCircle, ArrowUpRight } from 'lucide-react';

export const cx = (...a) => a.filter(Boolean).join(' ');

/* ─────────────── Layout primitives ─────────────── */

export function Container({ className, children }) {
  return <div className={cx('mx-auto w-full max-w-[1200px] px-5 sm:px-8', className)}>{children}</div>;
}

export function Section({ id, className, children, bg = 'white', pad = 'py-20 md:py-28' }) {
  const bgc = { white: 'bg-white', mist: 'bg-mist', navy: 'bg-navy text-white' }[bg];
  return (
    <section id={id} className={cx('relative', bgc, pad, className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, dark = false, className }) {
  return (
    <div className={cx('flex items-center gap-3', className)}>
      <span className={cx('h-[2px] w-8', dark ? 'bg-amber-light' : 'bg-amber')} />
      <span
        className={cx(
          'text-[11px] font-bold uppercase tracking-[0.22em]',
          dark ? 'text-amber-light' : 'text-amber'
        )}
      >
        {children}
      </span>
    </div>
  );
}

export function SectionHead({ eyebrow, title, desc, dark = false, align = 'left', className, action }) {
  const center = align === 'center';
  return (
    <div
      className={cx(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        center && 'md:flex-col md:items-center md:justify-center',
        className
      )}
    >
      <div className={cx('max-w-2xl', center && 'text-center')}>
        <Eyebrow dark={dark} className={center ? 'justify-center' : ''}>
          {eyebrow}
        </Eyebrow>
        <h2
          className={cx(
            'mt-4 text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[32px] md:text-[38px]',
            dark ? 'text-white' : 'text-charcoal'
          )}
        >
          {title}
        </h2>
        {desc && (
          <p className={cx('mt-4 text-[15px] leading-relaxed', dark ? 'text-white/65' : 'text-slateink')}>
            {desc}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* ─────────────── Buttons ─────────────── */

export function Btn({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight = true,
  className,
  children,
  ...props
}) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 font-semibold tracking-[-0.01em] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';
  const sizes = {
    sm: 'h-9 px-4 text-[12.5px]',
    md: 'h-11 px-5 text-[13.5px]',
    lg: 'h-[52px] px-7 text-[14px]',
  };
  const variants = {
    primary: 'bg-navy text-white hover:bg-navy-700 shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]',
    amber: 'bg-amber text-white hover:bg-[#B86405]',
    outline: 'border border-navy/20 bg-white text-navy hover:border-navy hover:bg-navy hover:text-white',
    ghostDark: 'border border-white/25 text-white hover:border-white hover:bg-white hover:text-navy',
    white: 'bg-white text-navy hover:bg-mist',
    link: 'text-amber hover:text-[#B86405] px-0 h-auto',
  };
  return (
    <Tag className={cx(base, sizes[size], variants[variant], className)} {...props}>
      {Icon && !iconRight && <Icon size={16} strokeWidth={2.2} />}
      {children}
      {Icon && iconRight && (
        <Icon
          size={16}
          strokeWidth={2.2}
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Tag>
  );
}

/* ─────────────── Small components ─────────────── */

export function Tag({ children, tone = 'mist', className }) {
  const tones = {
    mist: 'bg-mist text-slateink border-line',
    navy: 'bg-navy/5 text-navy border-navy/10',
    amber: 'bg-amber-soft text-[#92590A] border-[#F6D9A0]',
    dark: 'bg-white/10 text-white/80 border-white/15',
  };
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 border px-2.5 py-[5px] text-[10.5px] font-bold uppercase tracking-[0.13em]',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Card({ className, children, hover = false, tone, ...props }) {
  const tones = { navy: 'border-navy bg-navy text-white', mist: 'border-line bg-mist' };
  return (
    <div
      className={cx(
        'border',
        tones[tone] || 'border-line bg-white',
        hover && 'transition-all duration-300 hover:shadow-lift',
        hover && tone !== 'navy' && 'hover:border-navy/25',
        hover && tone === 'navy' && 'hover:border-amber/60',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function Divider({ className }) {
  return <div className={cx('h-px w-full bg-line', className)} />;
}

/* ─────────────── Reveal on scroll ─────────────── */

export function Reveal({ children, delay = 0, className, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    io.observe(el);
    // Safety net: never leave content permanently hidden (print, snapshots,
    // browsers without reliable observer callbacks).
    const fallback = setTimeout(() => setShown(true), 900);
    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, []);
  return (
    <Tag
      ref={ref}
      className={cx(
        'transition-all duration-[700ms] [transition-timing-function:cubic-bezier(.22,.61,.36,1)]',
        shown ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ─────────────── Modal ─────────────── */

export function Modal({ open, onClose, children, size = 'md', label }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  const sizes = { md: 'max-w-2xl', lg: 'max-w-4xl', sm: 'max-w-md' };
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6">
      <div
        className="fixed inset-0 bg-navy/60 backdrop-blur-[3px] animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={cx(
          'relative my-auto w-full animate-fadeUp border border-line bg-white shadow-lift',
          sizes[size]
        )}
      >
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-line bg-white text-slateink transition hover:border-navy hover:bg-navy hover:text-white"
        >
          <X size={16} />
        </button>
        {children}
      </div>
    </div>
  );
}

/* ─────────────── Toast system ─────────────── */

const ToastCtx = createContext(null);
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const toast = useCallback((msg, opts = {}) => {
    const id = Math.random().toString(36).slice(2);
    setItems((s) => [...s, { id, msg, tone: opts.tone || 'success', title: opts.title }]);
    setTimeout(() => setItems((s) => s.filter((t) => t.id !== id)), opts.duration || 3800);
  }, []);
  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed bottom-5 left-1/2 z-[200] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2.5 sm:left-auto sm:right-6 sm:translate-x-0">
        {items.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex animate-toastIn items-start gap-3 border border-line bg-white px-4 py-3.5 shadow-lift"
          >
            <span
              className={cx(
                'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                t.tone === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
              )}
            >
              {t.tone === 'success' ? <Check size={14} strokeWidth={3} /> : <AlertCircle size={14} />}
            </span>
            <div className="min-w-0">
              {t.title && (
                <p className="text-[12.5px] font-bold tracking-[-0.01em] text-charcoal">{t.title}</p>
              )}
              <p className="text-[12.5px] leading-snug text-slateink">{t.msg}</p>
            </div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ─────────────── Arrow link ─────────────── */

export function ArrowLink({ children, onClick, dark = false, className, ...rest }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'group inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] transition-colors',
        dark ? 'text-white/70 hover:text-amber-light' : 'text-navy hover:text-amber',
        className
      )}
      {...rest}
    >
      {children}
      <ArrowUpRight
        size={15}
        strokeWidth={2.4}
        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </button>
  );
}

/* ─────────────── Number ticker ─────────────── */

export function useCountUp(target, { duration = 1400, run = true } = {}) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf;
    const start = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, run]);
  return v;
}
