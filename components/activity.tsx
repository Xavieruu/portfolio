import { github } from "./data";
export default async function Activity() {
  const html = await fetch("https://github.com/users/Xavieruu/contributions", {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(5000),
  })
    .then((r) => (r.ok ? r.text() : ""))
    .catch(() => "");
  const days = Array.from(
    html.matchAll(/data-date="([\d-]+)"[^>]*data-level="([0-4])"/g),
    (m) => ({ date: m[1], level: Number(m[2]) }),
  ).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <section className="split">
      <h2>GitHub activity</h2>
      <div>
        {days.length > 0 && (
          <div
            className="calendar"
            aria-label="Daily contribution intensity over the past year"
            role="img"
          >
            {days.map((d) => (
              <i
                key={d.date}
                title={d.date}
                style={{
                  background: d.level ? "var(--blue)" : "var(--line)",
                  opacity: d.level ? 0.22 + d.level * 0.195 : 1,
                }}
              />
            ))}
          </div>
        )}
        <a href={github}>View @Xavieruu on GitHub ↗</a>
      </div>
    </section>
  );
}
