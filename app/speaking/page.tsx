import type { Metadata } from "next";
import Link from "next/link";
import { formatTalkDate, talks, type Talk } from "@/data/entries";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Speaking",
  description: "Talks, panels, and workshops by Katherine Burge.",
};

function TalkRow({ talk }: { talk: Talk }) {
  const links = (
    [
      ["Slides", talk.slides],
      ["Video", talk.video],
      ["Event page", talk.eventUrl],
    ] as [string, string | undefined][]
  ).filter((l): l is [string, string] => Boolean(l[1]));

  return (
    <article id={talk.slug} className="talk">
      <div className="talk-when mono">
        <span>{formatTalkDate(talk.date)}</span>
        <span>{talk.role}</span>
      </div>
      <div className="talk-body">
        <span className="mono">{talk.event}</span>
        <h3>{talk.title}</h3>
        <p>{talk.summary}</p>
        {talk.featured && talk.featured.length > 0 && (
          <div className="talk-featured">
            <span className="mono">Shown</span>
            <ul>
              {talk.featured.map((f) => {
                const project = f.slug && projects.find((p) => p.slug === f.slug);
                return (
                  <li key={f.label}>
                    {project ? <Link href={`/work/${project.slug}`}>{f.label}</Link> : f.label}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        {links.length > 0 && (
          <div className="elsewhere">
            {links.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
      {talk.photo && (
        <figure className="talk-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={talk.photo.src} alt={talk.photo.alt} />
        </figure>
      )}
    </article>
  );
}

export default function SpeakingPage() {
  const today = new Date().toISOString().slice(0, 10);
  const sorted = [...talks].sort((a, b) => b.date.localeCompare(a.date));
  const upcoming = sorted.filter((t) => t.date >= today).reverse();
  const past = sorted.filter((t) => t.date < today);

  return (
    <>
      <section className="project-head">
        <div className="crumbs mono">
          <Link href="/">Index</Link>
          <span>/</span>
          <span>Speaking</span>
        </div>
        <h1>Talks, panels, and workshops.</h1>
        <p className="summary">
          I speak about AI agents, building with hardware, and teaching technical things. To invite
          me to a meetup, conference, or class, email{" "}
          <a href="mailto:k@burge.world">k@burge.world</a>.
        </p>
      </section>

      <section className="split talks" aria-labelledby="upcoming-title">
        <h2 id="upcoming-title" className="mono">
          Upcoming
        </h2>
        <div>
          {upcoming.length > 0 ? (
            upcoming.map((t) => <TalkRow key={t.slug} talk={t} />)
          ) : (
            <p className="none">Nothing on the calendar right now.</p>
          )}
        </div>
      </section>

      <section className="split talks" aria-labelledby="past-title">
        <h2 id="past-title" className="mono">
          Past
        </h2>
        <div>
          {past.map((t) => (
            <TalkRow key={t.slug} talk={t} />
          ))}
        </div>
      </section>
    </>
  );
}
