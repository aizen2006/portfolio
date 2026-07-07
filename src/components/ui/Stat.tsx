/** Ember stat block: Newsreader value + mono uppercase label. */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div
        data-stat-value
        className="text-ink-900 font-newsreader text-[38px] leading-none font-medium tracking-[-0.01em]"
      >
        {value}
      </div>
      <div className="text-ink-400 mt-2 font-mono text-[10px] tracking-[0.14em] uppercase">
        {label}
      </div>
    </div>
  );
}
