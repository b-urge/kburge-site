import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatTalkDate, talks } from "@/data/entries";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return talks.filter((t) => t.page).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const talk = talks.find((t) => t.slug === slug);
  if (!talk) return {};
  return { title: talk.title, description: talk.summary };
}

export default async function TalkPage({ params }: Props) {
  const { slug } = await params;
  const talk = talks.find((t) => t.slug === slug && t.page);
  if (!talk) notFound();
  const upcoming = talk.date >= new Date().toISOString().slice(0, 10);
  const links = (
    [
      ["Slides", talk.slides],
      ["Video", talk.video],
      ["Event page", talk.eventUrl],
    ] as [string, string | undefined][]
  ).filter((l): l is [string, string] => Boolean(l[1]));
  const photos = [...(talk.photo ? [talk.photo] : []), ...(talk.gallery ?? [])];

  return (
    <article className="talk-page">
      <p className="crumbs-plain">
        <Link href="/#talks">&larr; All talks</Link>
      </p>
      <p className="date">
        {talk.when ?? formatTalkDate(talk.date)}
        {upcoming ? " (upcoming)" : ""}
      </p>
      <h1>{talk.title}</h1>
      <p className="where">
        {talk.role}, {talk.event}
      </p>
      <p>{talk.summary}</p>

      {links.length > 0 && (
        <p>
          {links.map(([label, href], i) => (
            <span key={label}>
              <a href={href}>{label}</a>
              {i < links.length - 1 ? " \u00b7 " : ""}
            </span>
          ))}
        </p>
      )}

      {photos.map((ph) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={ph.src} src={ph.src} alt={ph.alt} className="talk-photo-lg" />
      ))}

      {talk.featured && talk.featured.length > 0 && (
        <>
          <h2>What I showed</h2>
          <ul className="plain">
            {talk.featured.map((f) => {
              const project = f.slug && projects.find((p) => p.slug === f.slug);
              return (
                <li key={f.label}>
                  {project ? <Link href={`/work/${project.slug}`}>{f.label}</Link> : f.label}
                </li>
              );
            })}
          </ul>
        </>
      )}

      {talk.recap && talk.recap.length > 0 && (
        <>
          <h2>Recap</h2>
          {talk.recap.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </>
      )}
    </article>
  );
}
