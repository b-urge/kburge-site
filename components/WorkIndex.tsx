"use client";

import Link from "next/link";
import { useState } from "react";
import { disciplines, entries, entryTypes, type EntryType } from "@/data/entries";
import type { Discipline } from "@/data/projects";

const typeLabel: Record<EntryType, string> = {
  "Work sample": "Work samples",
  Project: "Projects",
  Talk: "Talks",
  Writing: "Writing",
  Community: "Community",
};

type TypeFilter = "All" | EntryType;
type RoleFilter = "All" | Discipline;

export function WorkIndex() {
  const [type, setType] = useState<TypeFilter>("All");
  const [role, setRole] = useState<RoleFilter>("All");
  const [hovered, setHovered] = useState<string | null>(null);

  const numbered = entries.map((e, i) => ({ ...e, no: String(i + 1).padStart(2, "0") }));
  const matchesType = (e: (typeof numbered)[number], t: TypeFilter) => t === "All" || e.type === t;
  const matchesRole = (e: (typeof numbered)[number], r: RoleFilter) => r === "All" || e.discipline === r;
  const visible = numbered.filter((e) => matchesType(e, type) && matchesRole(e, role));
  const current = numbered.find((e) => e.slug === hovered) ?? visible[0];

  // Only offer types that have something in them.
  const types: TypeFilter[] = ["All", ...entryTypes.filter((t) => entries.some((e) => e.type === t))];
  const roles: RoleFilter[] = ["All", ...disciplines];

  return (
    <div className="index">
      <section aria-label="Work index">
        <div className="filters" role="group" aria-label="Filter by type">
          <span className="filter-label mono">Type</span>
          {types.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === type}
              onClick={() => {
                setType(t);
                if (!entries.some((e) => (t === "All" || e.type === t) && e.discipline)) setRole("All");
                setHovered(null);
              }}
            >
              {t === "All" ? "All" : typeLabel[t]}{" "}
              <span className="count">{numbered.filter((e) => matchesType(e, t) && matchesRole(e, role)).length}</span>
            </button>
          ))}
        </div>
        {numbered.some((e) => matchesType(e, type) && e.discipline) && (
        <div className="filters" role="group" aria-label="Filter by focus">
          <span className="filter-label mono">Focus</span>
          {roles.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={r === role}
              onClick={() => {
                setRole(r);
                setHovered(null);
              }}
            >
              {r}{" "}
              <span className="count">{numbered.filter((e) => matchesType(e, type) && matchesRole(e, r)).length}</span>
            </button>
          ))}
        </div>
        )}

        <div className="row row-head" aria-hidden="true">
          <span>No.</span>
          <span>Title</span>
          <span className="discipline">Category</span>
          <span className="context">Format</span>
        </div>
        <div className={`rows${hovered ? " is-hovering" : ""}`} onMouseLeave={() => setHovered(null)}>
          {visible.length === 0 && <p className="empty mono">Nothing here yet with both filters on.</p>}
          {visible.map((e) => {
            const cells = (
              <>
                <span className="mono">{e.no}</span>
                <span className="title">
                  {e.title}
                  {e.external && <span className="ext" aria-label="(opens another site)"> ↗</span>}
                </span>
                <span className="discipline">{e.category}</span>
                <span className="context">{e.detail}</span>
              </>
            );
            const props = {
              className: `row${e.slug === hovered ? " is-active" : ""}`,
              onMouseEnter: () => setHovered(e.slug),
              onFocus: () => setHovered(e.slug),
            };
            return e.external ? (
              <a key={e.slug} href={e.href} target="_blank" rel="noreferrer" {...props}>
                {cells}
              </a>
            ) : (
              <Link key={e.slug} href={e.href} {...props}>
                {cells}
              </Link>
            );
          })}
        </div>
      </section>

      {current && (
        <aside className={`preview${hovered ? " is-live" : ""}`} aria-hidden="true">
          <div className="plate">
            {current.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.image} alt="" />
            ) : (
              <span className="mono">{current.title}</span>
            )}
          </div>
          <div className="preview-meta mono">
            <span>{current.no}</span>
            <span>{current.context}</span>
          </div>
          <p>{current.summary}</p>
        </aside>
      )}
    </div>
  );
}
