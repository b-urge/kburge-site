import Link from "next/link";
import { entries, spotlight } from "@/data/entries";

export function Spotlight() {
  const items = spotlight
    .map((slug) => entries.find((e) => e.slug === slug))
    .filter((e): e is (typeof entries)[number] => Boolean(e))
    .slice(0, 3);
  if (items.length === 0) return null;

  return (
    <section className="spotlight" aria-labelledby="spotlight-title">
      <h2 id="spotlight-title" className="mono">
        Spotlight
      </h2>
      <ul>
        {items.map((e) => {
          const inner = (
            <>
              <span className="mono">
                {e.type}, {e.type === "Talk" ? e.detail : e.context}
              </span>
              <span className="spot-title">{e.title}</span>
              <span className="spot-summary">{e.summary}</span>
            </>
          );
          return (
            <li key={e.slug}>
              {e.external ? (
                <a href={e.href} target="_blank" rel="noreferrer">
                  {inner}
                </a>
              ) : (
                <Link href={e.href}>{inner}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
