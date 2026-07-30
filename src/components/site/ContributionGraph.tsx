import { profile } from "@/data/profile";

// GitHub's public (no-auth) contributions calendar fragment. Scraped
// server-side and re-rendered in the site's own pixel-square style; whole
// graph links out to the GitHub profile. Silently renders nothing if the
// fetch/parse ever breaks (GitHub markup change, rate limit, offline).

type Day = { date: string; level: number; title: string };

const CELL = 8;
const GAP = 2;
const LABEL_W = 20;
const DOW_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""]; // Sun..Sat, sparse like GitHub's own graph

const LEVEL_BG = [
  "var(--color-wash)",
  "color-mix(in srgb, var(--color-green) 30%, transparent)",
  "color-mix(in srgb, var(--color-green) 55%, transparent)",
  "color-mix(in srgb, var(--color-green) 80%, transparent)",
  "var(--color-green)",
];

async function fetchContributions(): Promise<{ days: Day[]; total: string } | null> {
  try {
    const res = await fetch(
      `https://github.com/users/${profile.githubUser}/contributions`,
      {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; PortfolioBot/1.0)" },
        cache: "no-store", // re-scrape on every request so the graph is always current
      },
    );
    if (!res.ok) return null;
    const html = await res.text();

    const dates = [...html.matchAll(/<td[^>]*data-date="([^"]+)"[^>]*data-level="(\d)"[^>]*>/g)];
    const tooltips = [...html.matchAll(/<tool-tip[^>]*>([^<]*)<\/tool-tip>/g)];
    if (dates.length === 0) return null;

    const days: Day[] = dates.map((m, i) => ({
      date: m[1],
      level: Number(m[2]),
      title: tooltips[i]?.[1]?.trim() ?? m[1],
    }));

    const totalMatch = /id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/.exec(html);
    const total = totalMatch ? (/([\d,]+)/.exec(totalMatch[1])?.[1] ?? "") : "";

    return { days, total };
  } catch {
    return null;
  }
}

export async function ContributionGraph() {
  const data = await fetchContributions();
  if (!data || data.days.length === 0) return null;

  // Rebuild the week-column × weekday-row grid from raw dates (source order
  // isn't guaranteed to be week-major, so bucket explicitly).
  const first = new Date(`${data.days[0].date}T00:00:00Z`);
  const firstSunday = new Date(first);
  firstSunday.setUTCDate(first.getUTCDate() - first.getUTCDay());

  const weeks: (Day | null)[][] = [];
  for (const day of data.days) {
    const d = new Date(`${day.date}T00:00:00Z`);
    const dow = d.getUTCDay();
    const weekIndex = Math.round((d.getTime() - firstSunday.getTime()) / (7 * 86400000));
    while (weeks.length <= weekIndex) weeks.push(Array(7).fill(null));
    weeks[weekIndex][dow] = day;
  }

  const months: { week: number; name: string }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, i) => {
    const d = week.find(Boolean);
    if (!d) return;
    const m = new Date(`${d.date}T00:00:00Z`).getUTCMonth();
    if (m !== lastMonth) {
      months.push({ week: i, name: d.date.slice(5, 7) });
      lastMonth = m;
    }
  });
  const MONTH_NAMES: Record<string, string> = {
    "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun",
    "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec",
  };

  const trackWidth = weeks.length * (CELL + GAP);

  return (
    <a
      href={`https://github.com/${profile.githubUser}`}
      target="_blank"
      rel="noopener noreferrer"
      className="border-line bg-bg hover:border-line-strong no-scrollbar group block overflow-x-auto rounded-lg border p-4 transition-colors"
    >
      <div style={{ width: trackWidth + LABEL_W + GAP, maxWidth: "100%" }}>
        {/* month labels */}
        <div
          className="flex text-fg3 mb-1 font-mono text-[10px]"
          style={{ height: 14, paddingLeft: LABEL_W + GAP }}
        >
          {months.map((m, i) => {
            const span = (months[i + 1]?.week ?? weeks.length) - m.week;
            return (
              <span key={m.week} style={{ width: span * (CELL + GAP) }} className="shrink-0">
                {MONTH_NAMES[m.name]}
              </span>
            );
          })}
        </div>

        <div className="flex" style={{ gap: GAP }}>
          {/* weekday labels */}
          <div className="flex shrink-0 flex-col" style={{ width: LABEL_W, gap: GAP }}>
            {DOW_LABELS.map((label, i) => (
              <span
                key={i}
                className="text-fg3 font-mono text-[9px] leading-none"
                style={{ height: CELL }}
              >
                {label}
              </span>
            ))}
          </div>

          {/* the grid itself */}
          <div className="flex" style={{ gap: GAP }}>
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col" style={{ gap: GAP }}>
                {week.map((day, di) => (
                  <span
                    key={di}
                    title={day?.title}
                    style={{
                      width: CELL,
                      height: CELL,
                      background: day ? LEVEL_BG[day.level] ?? LEVEL_BG[0] : "transparent",
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div
          className="text-fg3 mt-2 flex items-center justify-between font-mono text-[10px]"
          style={{ paddingLeft: LABEL_W + GAP }}
        >
          <span className="group-hover:text-fg2 shrink-0 transition-colors">
            {data.total && `${data.total} contributions in the last year`}
          </span>
          <span className="flex shrink-0 items-center gap-1">
            Less
            {LEVEL_BG.map((bg, i) => (
              <span key={i} style={{ width: CELL, height: CELL, background: bg }} />
            ))}
            More
          </span>
        </div>
      </div>
    </a>
  );
}
