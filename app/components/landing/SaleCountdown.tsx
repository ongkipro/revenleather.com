import {useEffect, useState, type ReactNode} from 'react';

const two = (n: number) => String(n).padStart(2, '0');

/**
 * Time left until the real end of the sale, the same moment for every visitor. It never restarts;
 * outside the sale `fallback` is shown.
 */
export function SaleCountdown({sale, now, label, fallback}: {sale: {start: string; end: string}; now: number; label: string; fallback: ReactNode}) {
  // Starts from the server's time so the first client render matches the HTML.
  const [time, setTime] = useState(now);
  useEffect(() => {
    const tick = () => setTime(Date.now());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const start = Date.parse(sale.start);
  const end = Date.parse(sale.end);
  if (!(time >= start && time < end)) return fallback;
  const left = Math.floor((end - time) / 1000);

  return (
    <div data-countdown="" className="ms-auto w-[44%] shrink-0">
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#E6DDD2]">
        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-[50%]! bg-[#E5A970]" />
        {label}
      </p>
      <p role="timer" className="mt-0.5 text-[clamp(1.5rem,7.8cqw,2.125rem)] leading-[1.12] font-extrabold tracking-[-0.02em] tabular-nums text-white">
        {two(Math.floor(left / 3600))}:{two(Math.floor(left / 60) % 60)}:{two(left % 60)}
      </p>
      {/* The part of the sale that is still ahead. */}
      <span aria-hidden="true" className="block mt-1.5 h-[3px] bg-white/25">
        <span className="block h-full bg-[#E5A970]" style={{width: `${((end - time) / (end - start)) * 100}%`}} />
      </span>
    </div>
  );
}
