import React from 'react';
import { Flame, Sun, Network, CheckCircle2, ArrowRight, MapPin } from 'lucide-react';
import { Modal, Btn, Tag, cx } from '../ui';

const ICONS = { Flame, Sun, Network };

const EXTRA = {
  upstream: [
    ['Basins', 'Salawati · Bintuni · Seram'],
    ['Fields', '9 producing'],
    ['Operatorship', 'Operated (62% WI)'],
  ],
  renewable: [
    ['Geothermal', '78 MW installed'],
    ['Solar', '42 MW / 64 MWp pipeline'],
    ['Storage', '40 MWh battery'],
  ],
  infrastructure: [
    ['Pipelines', '284 km operated'],
    ['Terminals', '2 coastal facilities'],
    ['Villages', '74 connected'],
  ],
};

export default function DivisionModal({ line, onClose, onNavigate }) {
  if (!line) return null;
  const Icon = ICONS[line.icon] || Flame;
  return (
    <Modal open={!!line} onClose={onClose} size="lg" label={`${line.title} detail`}>
      <div className="border-b border-line bg-navy px-6 py-7 pr-14 text-white md:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center border border-white/25 bg-white/10 text-amber-light">
            <Icon size={20} strokeWidth={2} />
          </span>
          <div>
            <p className="text-[9.5px] font-bold uppercase tracking-[0.17em] text-amber-light">
              Core Business Line
            </p>
            <h2 className="mt-1 text-[20px] font-extrabold leading-tight tracking-[-0.025em] text-white">
              {line.title}
            </h2>
          </div>
        </div>
        <p className="mt-4 text-[13.5px] leading-[1.7] text-white/65">{line.blurb}</p>
      </div>

      <div className="px-6 py-6 md:px-8">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slateink">
          Operating detail
        </p>
        <ul className="mt-3 space-y-2.5">
          {line.details.map((d) => (
            <li key={d} className="flex gap-2.5 text-[13px] leading-[1.7] text-slateink">
              <CheckCircle2 size={14} className="mt-[3px] shrink-0 text-emerald-600" strokeWidth={2.6} />
              {d}
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-3">
          {(EXTRA[line.id] || line.stats).map(([k, v]) => (
            <div key={k} className="bg-white px-4 py-3.5">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.11em] text-slateink/70">{k}</p>
              <p className="mt-1 text-[13px] font-extrabold leading-snug tabular-nums text-navy">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
          <Btn
            variant="primary"
            size="sm"
            icon={ArrowRight}
            onClick={() => {
              onClose();
              onNavigate('operations');
            }}
          >
            View asset register
          </Btn>
          <Btn
            variant="outline"
            size="sm"
            onClick={() => {
              onClose();
              onNavigate('contact');
            }}
          >
            Contact this division
          </Btn>
        </div>
      </div>
    </Modal>
  );
}
