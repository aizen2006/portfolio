// Small monochrome social icon row (inline SVGs, no icon dependency).

const ICONS: Record<string, React.ReactNode> = {
  GitHub: (
    <path d="M8 .2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.42 7.42 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8 8 0 0 0 8 .2Z" />
  ),
  X: (
    <path d="M9.52 6.77 15.48.5h-1.41L8.89 5.94 4.76.5H0l6.24 8.22L0 15.5h1.41l5.46-5.74 4.36 5.74H16L9.52 6.77Zm-1.93 2.03-.63-.82-5.04-6.62h2.17l4.06 5.34.63.82 5.28 6.94h-2.17L7.59 8.8Z" />
  ),
  LinkedIn: (
    <path d="M13.63 13.63h-2.37V9.92c0-.89-.02-2.02-1.23-2.02-1.24 0-1.43.96-1.43 1.96v3.77H6.23V6h2.28v1.04h.03a2.5 2.5 0 0 1 2.25-1.23c2.4 0 2.85 1.58 2.85 3.64v4.18ZM3.56 4.95a1.38 1.38 0 1 1 0-2.75 1.38 1.38 0 0 1 0 2.75Zm1.19 8.68H2.37V6h2.38v7.63ZM14.82 0H1.18C.53 0 0 .52 0 1.16v13.68C0 15.48.53 16 1.18 16h13.64c.65 0 1.18-.52 1.18-1.16V1.16C16 .52 15.47 0 14.82 0Z" />
  ),
  Email: (
    <path d="M1.5 2h13c.83 0 1.5.67 1.5 1.5v9c0 .83-.67 1.5-1.5 1.5h-13A1.5 1.5 0 0 1 0 12.5v-9C0 2.67.67 2 1.5 2Zm.5 1.7v.44L8 8.4l6-4.26V3.7L8 7.96 2 3.7Zm0 8.6h12V5.9L8 10.14 2 5.9v6.4Z" />
  ),
  Resume: (
    <path d="M4 1h5.6L14 5.4V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Zm5 1.5V6h3.5L9 2.5ZM5.5 8.5h5V10h-5V8.5Zm0 3h5V13h-5v-1.5Z" />
  ),
};

export function SocialLinks({
  items,
}: {
  items: { label: string; href: string }[];
}) {
  return (
    <ul className="flex items-center gap-1">
      {items.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className="text-fg3 hover:text-fg hover:bg-wash block rounded-md p-2 transition-colors"
          >
            <svg viewBox="0 0 16 16" width={15} height={15} fill="currentColor" aria-hidden>
              {ICONS[s.label] ?? ICONS.Resume}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
