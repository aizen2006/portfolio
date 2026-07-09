/** Small mono chip for tech/tools. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-fg2 bg-wash rounded-md px-2 py-0.5 font-mono text-[11px]">
      {children}
    </span>
  );
}

/** Row of tags from a string list. */
export function TagRow({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}
