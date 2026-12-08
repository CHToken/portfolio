import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const PROOF = [
  { value: 98, suffix: '%', label: 'Infrastructure cost reduction', context: 'Miraton Matador' },
  { value: 4, suffix: '', label: 'LLM training pipeline stages owned', context: 'Qwen 22B' },
  { value: 15, suffix: 'ms', label: 'Order auto-accept latency', context: 'QuickTouch' },
  { value: 9, suffix: ' yrs', label: 'Shipping production systems', context: '2017 — present' },
];

function CountUp({ to, suffix, start }) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : 0);
  const frame = useRef();

  useEffect(() => {
    if (!start || reduced) {
      setValue(to);
      return;
    }

    const duration = 900;
    const began = performance.now();

    const tick = (now) => {
      const p = Math.min((now - began) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(to * eased));
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [start, to, reduced]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export default function ProofLedger() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref} className="border-t border-ink-900">
      <dl className="grid grid-cols-2 lg:grid-cols-4">
        {PROOF.map((item, i) => (
          <div
            key={item.label}
            className={`border-ink-900 py-6 pr-4 ${
              i % 2 === 1 ? '' : 'border-r'
            } ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i > 0 ? 'lg:border-l lg:pl-6' : ''}`}
          >
            <dt className="sr-only">{item.label}</dt>
            <dd>
              <span className="block font-display text-4xl leading-none text-ink-100 md:text-5xl">
                <CountUp to={item.value} suffix={item.suffix} start={inView} />
              </span>
              <span className="mt-3 block text-xs leading-relaxed text-ink-500">
                {item.label}
              </span>
              <span className="mt-1 block font-mono text-2xs uppercase tracking-[0.16em] text-ink-600">
                {item.context}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
