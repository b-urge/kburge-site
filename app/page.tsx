import Link from "next/link";
import { community, formatTalkDate, talks } from "@/data/entries";
import { projects, type Project } from "@/data/projects";

type Kind = Project["view"]["kind"];

const groups: { id: string; heading: string; kind: Kind; note?: string }[] = [
  { id: "courses", heading: "E-learning courses", kind: "course", note: "These have sound, so turn your volume up." },
  { id: "apps", heading: "Interactive apps", kind: "app" },
  { id: "videos", heading: "Explainer videos", kind: "video" },
  { id: "docs", heading: "Technical writing", kind: "document" },
  { id: "builds", heading: "Recent builds", kind: "build", note: "These open on GitHub." },
];

/** Dated news at the top of the page, newest first. Add a line here when something happens. */
const news: { date: string; text: React.ReactNode }[] = [
  {
    date: "2026-12-05",
    text: (
      <>
        Spoke at Google DevFest: <Link href="/talks/devfest-old-ideas-new-agents">Old Ideas, New Agents</Link> (more coming soon).
      </>
    ),
  },
];

const short = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

function Card({ p }: { p: Project }) {
  const href = p.view.kind === "build" ? p.view.repo : `/work/${p.slug}`;
  return (
    <li className="card">
      <Link href={href} className="thumb">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt="" loading="lazy" />
        ) : (
          <span>{p.title}</span>
        )}
      </Link>
      <Link href={href} className="card-title">
        {p.title}
      </Link>
      <p>{p.summary}</p>
    </li>
  );
}

export default function Home() {
  const sortedTalks = [...talks].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <div className="top">
        <div className="top-text">
      <section className="intro">
        <p className="hello">
          I&rsquo;m a builder who makes technical things easier to learn: interactive applications,
          courses, documentation, and explainer videos.
        </p>
        <p className="toc">
          <b>On this page:</b>{" "}
          {groups.map((g) => (
            <span key={g.id}>
              <a href={`#${g.id}`}>{g.heading}</a> &middot;{" "}
            </span>
          ))}
          <a href="#talks">Talks and workshops</a> &middot; <a href="#community">Community</a> &middot;{" "}
          <a href="#about">About</a>
        </p>
      </section>

      <section className="box news" aria-labelledby="news-title">
        <h2 id="news-title">What&rsquo;s new</h2>
        <ul>
          {news.map((n) => (
            <li key={n.date}>
              <span className="date">{short(n.date)}</span> {n.text}
            </li>
          ))}
        </ul>
      </section>
        </div>
        <figure className="portrait top-portrait">
          <picture>
            <source srcSet="/images/portrait-still.jpg" media="(prefers-reduced-motion: reduce)" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/portrait.webp" alt="Engraved portrait of Katherine Burge" width={400} height={400} />
          </picture>
        </figure>
      </div>

      <div id="work" className="sections">
        {groups.map((g) => {
          const items = projects.filter((p) => p.view.kind === g.kind);
          if (items.length === 0) return null;
          return (
            <section key={g.id} id={g.id} className="group">
              <h2>{g.heading}</h2>
              {g.note && <p className="note">{g.note}</p>}
              {g.kind === "build" ? (
                <ul className="talk-list">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <b>
                        <a href={p.view.kind === "build" ? p.view.repo : "#"}>{p.title}</a>
                      </b>
                      <span className="where">{p.context}</span>
                      <span className="what">{p.summary}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="cards">
                  {items.map((p) => (
                    <Card key={p.slug} p={p} />
                  ))}
                </ul>
              )}
            </section>
          );
        })}

        <section id="talks" className="group">
          <h2>Talks and workshops</h2>
          <p className="note">
            Want me to speak at your meetup or class? Email{" "}
            <a href="mailto:k@burge.world">k@burge.world</a>.
          </p>
          <ul className="talk-list">
            {sortedTalks.map((t) => (
              <li key={t.slug} id={t.slug}>
                <span className="date">{t.when ?? formatTalkDate(t.date)}</span>
                <b>{t.page ? <Link href={`/talks/${t.slug}`}>{t.title}</Link> : t.title}</b>
                <span className="where">
                  {t.role}, {t.event}
                </span>
                <span className="what">{t.summary}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="community" className="group">
          <h2>Community</h2>
          <ul className="plain">
            {community.map((c) => (
              <li key={c.slug}>
                <a href={c.href}>{c.title}</a> ({c.context}). {c.summary}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section id="about" className="about" aria-labelledby="about-title">
        <div className="about-body">
          <h2 id="about-title">About</h2>
          <p>
            I&rsquo;m a learning developer and technical writer with 10+ years of experience making
            complex technical concepts easier to understand.
          </p>
          <p>
            My background is in instructional design and enablement, but my work extends into
            developer education, cloud infrastructure, AI, and building interactive tools. I&rsquo;m
            driven by curiosity and enjoy figuring out how things work, experimenting with new
            technologies, and documenting what I learn along the way.
          </p>
          <p>
            My work focuses on enablement, developer education, and technical
            writing.
          </p>
          <p>
            Outside of work, I love all things radio, I&rsquo;m a big fan of movies, hackathons, and I
            run <a href="https://luma.com/mia-hardware-meetup">Hardware Meetup Miami</a>.
          </p>
          <p>
            Want to demo something, or just say hi? Email me at{" "}
            <a href="mailto:k@burge.world">k@burge.world</a>.
          </p>
          <p>
            Elsewhere:{" "}
            <a href="https://www.youtube.com/@kburge">YouTube</a>,{" "}
            <a href="https://www.linkedin.com/in/kburge/">LinkedIn</a>,{" "}
            <a href="https://github.com/b-urge">GitHub</a>.
          </p>
        </div>
      </section>
    </>
  );
}
