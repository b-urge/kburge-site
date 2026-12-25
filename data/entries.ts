import { disciplines, formatOf, projects, type Discipline } from "./projects";

/** The kinds of thing that can sit in the index. */
export type EntryType = "Work sample" | "Project" | "Talk" | "Writing" | "Community";

export const entryTypes: EntryType[] = ["Work sample", "Project", "Talk", "Writing", "Community"];

export type Talk = {
  slug: string;
  title: string;
  event: string;
  /** ISO date, YYYY-MM-DD. Talks after today are listed as upcoming. */
  date: string;
  /** Optional date text to show instead of the exact date, such as "May 2026" for a multi-week workshop. */
  when?: string;
  /** Speaker, Panelist, Instructor, Workshop lead. */
  role: string;
  summary: string;
  /** Projects or pieces shown in the talk. Use a project slug when it has a page. */
  featured?: { label: string; slug?: string }[];
  photo?: { src: string; alt: string };
  /** Give the talk its own page and link to it from the home page. */
  page?: boolean;
  /** Recap shown on the talk's own page, one paragraph per entry. Add it any time after the talk. */
  recap?: string[];
  /** More photos for the talk page. */
  gallery?: { src: string; alt: string }[];
  slides?: string;
  video?: string;
  eventUrl?: string;
};

export const talks: Talk[] = [
  {
    slug: "devfest-old-ideas-new-agents",
    title: "Old Ideas, New Agents: Rebuilding Historic Visualizations as Interactive Web Art",
    event: "Google DevFest",
    date: "2026-12-05",
    role: "Speaker",
    page: true,
    summary:
      "Rebuilding historic visualizations as interactive web art, and a workflow for directing AI agents on creative work.",
    featured: [
      { label: "Clockwork Garden, a three.js piece" },
      { label: "Kafkaesque Plazas, a deck.gl map of Broward strip plazas with Kafka\u2019s code as buildings" },
    ],
  },
  {
    slug: "ai-salon-agents-that-say-no",
    title: "AI Agents That Say No",
    event: "AI Salon Miami",
    date: "2026-10-08",
    role: "Speaker",
    summary:
      "A 30-minute talk with live demos of agents that refuse: budgets, tool gates, confirmation steps, replay, and revalidation.",
  },
  {
    slug: "startup-ole-women-in-tech",
    title: "Women in Tech & Ecosystem Impact",
    event: "Startup Ol\u00e9",
    date: "2026-06-25",
    role: "Panelist",
    summary: "A panel on women in tech and their impact on the startup ecosystem.",
  },
  {
    slug: "deepstation-vibe-code-zero-to-launch",
    title: "DeepStation Vibe Code: Zero to Launch",
    event: "DeepStation",
    date: "2026-05-30",
    when: "May 2026",
    role: "Instructor, four-week workshop",
    summary:
      "A four-week workshop taking students from zero to a deployed, paid web app built with AI coding assistants. I taught the Stripe integration, wrote the facilitation runbook and setup guides, and supported students in person and online.",
  },
];

export type CommunityEntry = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  href: string;
};

export const community: CommunityEntry[] = [
  {
    slug: "hardware-meetup-miami",
    title: "Hardware Meetup Miami",
    context: "Organizer",
    summary:
      "I run Hardware Meetup Miami and moderate its Discord, a community of 1,000+ people who build with hardware.",
    href: "https://luma.com/mia-hardware-meetup",
  },
  {
    slug: "mel-ambassador",
    title: "Mel",
    context: "Ambassador",
    summary:
      "Ambassador for Mel, an agentic terminal. I moderate the Discord and design builder challenges.",
    href: "https://openmel.dev",
  },
];

/** Writing goes here: { slug, title, date, outlet, summary, href }. */
export const writing: { slug: string; title: string; context: string; summary: string; href: string }[] = [];

/** One row of the home index. */
export type Entry = {
  slug: string;
  title: string;
  type: EntryType;
  discipline?: Discipline;
  /** Second column: the role category, or the type for entries without one. */
  category: string;
  /** Third column: format, event, or role. */
  detail: string;
  summary: string;
  href: string;
  external?: boolean;
  image?: string;
  /** Shown in the preview beside the row. */
  context: string;
};

const month = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" });

export const formatTalkDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export const entries: Entry[] = [
  ...projects.map<Entry>((p) => {
    const type: EntryType = p.view.kind === "build" ? "Project" : "Work sample";
    return {
      slug: p.slug,
      title: p.title,
      type,
      discipline: p.discipline,
      category: p.discipline,
      detail: formatOf(p),
      summary: p.summary,
      href: `/work/${p.slug}`,
      image: p.image,
      context: p.context,
    };
  }),
  ...talks.map<Entry>((t) => ({
    slug: t.slug,
    title: t.title,
    type: "Talk",
    category: "Talk",
    detail: `${t.event}, ${month(t.date)}`,
    summary: t.summary,
    href: `/speaking#${t.slug}`,
    image: t.photo?.src,
    context: `${t.role}, ${t.event}`,
  })),
  ...writing.map<Entry>((w) => ({
    ...w,
    type: "Writing",
    category: "Writing",
    detail: w.context,
    external: true,
  })),
  ...community.map<Entry>((c) => ({
    slug: c.slug,
    title: c.title,
    type: "Community",
    category: "Community",
    detail: c.context,
    summary: c.summary,
    href: c.href,
    external: true,
    context: c.context,
  })),
];

/** Pinned to the Spotlight strip on the home page, in order. One to three slugs. */
export const spotlight = ["devfest-old-ideas-new-agents", "blase-plaza-archives", "freshfridge"];

export { disciplines };
