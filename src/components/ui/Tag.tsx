/** Ember mono tech tag chip. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-ink-600 bg-surface-2 rounded-md px-2.5 py-1 font-mono text-[11px]">
      {children}
    </span>
  );
}

/** Row of tags from a string list. */
export function TagRow({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}
