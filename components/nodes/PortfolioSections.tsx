import { createContext, useContext } from "react";
import { pathFor, type Inspection } from "@/lib/workspace/routes";
import { credentials, posts, profile, projects, type Credential } from "@/lib/content/portfolio";
import { sectionIds, sections, type Section, type View } from "@/lib/workspace/graph";
import { Contact } from "./Contact";

export const Inspect = createContext<(detail: Inspection) => void>(() => {});

function InspectLink({ detail, children }: { detail: Inspection; children: string }) {
  const inspect = useContext(Inspect);
  return (
    <a href={pathFor({ view: detail.collection, detail })} data-inspect={detail.record.id}
      className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-signal hover:underline"
      onClick={event => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        inspect(detail);
      }}>
      {children}<span className="sr-only"> for {detail.record.title}</span><span aria-hidden="true"> ↗</span>
    </a>
  );
}

type Navigate = (view: View) => void;
const label = "text-label uppercase text-signal";
const heading = "mt-4 text-[clamp(2rem,5.4cqw,4rem)] leading-[1.1] font-semibold tracking-tight";
const deck = "mt-3 text-secondary text-[clamp(1rem,1.7cqw,1.125rem)] leading-normal";
const grid = "grid gap-5 @min-[52rem]:grid-cols-3";
const card = "rounded-[14px] border border-line bg-surface p-5 @min-[52rem]:p-7";
const title = "mt-4 text-xl font-semibold text-text @min-[52rem]:text-2xl";
const action = "min-h-12 rounded-[10px] border border-line bg-surface px-5 text-sm";

export function Switch({ go }: { go: Navigate }) {
  return (
    <div>
      <p className={label}>02 / Switch</p>
      <h1 tabIndex={-1} className={heading}>Curiosity detected.</h1>
      <p className={deck}>What would you like to explore? Different intentions, different paths.</p>
      <div className="mt-7 grid gap-4 @min-[42rem]:grid-cols-2">
        {sectionIds.map(id => {
          const { name, question, hint } = sections[id];
          return (
            <button type="button" key={id} onClick={() => go(id)}
              className="flex flex-col items-start gap-2 rounded-[14px] border border-line bg-surface p-5 text-left">
              <span className={label}>{name}</span>
              <strong className="text-xl font-semibold @min-[52rem]:text-2xl">{question}</strong>
              <span className="text-secondary">{hint}</span>
              <span className="mt-auto pt-1 text-label text-signal">Explore ↗</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function About() {
  const skills = [...profile.languages, ...profile.tools];
  return (
    <>
      {profile.background && <p className="mb-5">{profile.background}</p>}
      <div className={grid}>
        {(["Education", "Experience"] as const).map((name, i) => {
          const entries = name === "Education" ? profile.education : profile.experience;
          return (
            <article key={name} className={card}>
              <p className={label}>0{i + 1} / Profile</p>
              <h2 className={title}>{name}</h2>
              {entries.length ? entries.map(entry => (
                <div key={entry.id} className="mt-4">
                  <h3 className="font-medium text-text">{entry.title}</h3>
                  <p>{entry.summary}</p>
                </div>
              )) : <p className="mt-3">{name} details haven’t been published yet.</p>}
            </article>
          );
        })}
        <article className={card}>
          <p className={label}>03 / Profile</p>
          <h2 className={title}>Skills &amp; toolkit</h2>
          <p className="mt-3">{skills.length ? skills.join(" · ") : "Languages and tools haven’t been published yet."}</p>
        </article>
      </div>
    </>
  );
}

function Projects() {
  if (!projects.length) return <p className={card}>No projects have been published yet.</p>;
  return (
    <div className={grid}>
      {projects.map((project, i) => (
        <article key={project.id} id={project.id} className={card}>
          <p className={label}>{project.kind} / {String(i + 1).padStart(2, "0")}</p>
          {project.preview?.length ? (
            <ol aria-label="Workflow preview" className="relative my-7 flex flex-wrap justify-between gap-1 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-signal">
              {project.preview.map((step, index) => (
                <li key={index} className="relative grid min-h-11 min-w-11 place-items-center rounded-lg border border-line bg-raised px-2 text-label text-signal uppercase">{step}</li>
              ))}
            </ol>
          ) : null}
          <h2 className={title}>{project.title}</h2>
          <p className="mt-3">{project.summary}</p>
          {project.tools?.length ? <p className="mt-4 text-sm">{project.tools.join(" · ")}</p> : null}
          <InspectLink detail={{ collection: "projects", record: project }}>View case study</InspectLink>
        </article>
      ))}
    </div>
  );
}

function Blogs() {
  return (
    <div className="grid max-w-4xl gap-4">
      {posts.length ? posts.map(post => (
        <article key={post.id} id={post.id} className={card}>
          <p className={label}>{post.kind}{post.date && <> / <time dateTime={post.date}>{post.date}</time></>}</p>
          <h2 className={title}>{post.title}</h2>
          <p className="mt-3 whitespace-pre-line">{post.summary}</p>
          {post.kind === "Article" && (
            <InspectLink detail={{ collection: "blogs", record: post }}>Read article</InspectLink>
          )}
        </article>
      )) : (
        <div className={card}>
          <h2 className="text-xl font-semibold text-text">Blogs</h2>
          <p className="mt-3">No updates or articles have been published yet.</p>
        </div>
      )}
    </div>
  );
}

const categories: Record<Credential["category"], string> = {
  certification: "Certifications",
  recognition: "Awards & recognition",
  community: "Community involvement",
};

function Achievements() {
  return (
    <div className={grid}>
      {Object.entries(categories).map(([category, name], i) => {
        const items = credentials.filter(item => item.category === category);
        return (
          <article className={card} key={category}>
            <p className={label}>0{i + 1} / Collection</p>
            <h2 className={title}>{name}</h2>
            {items.length ? items.map(item => (
              <div key={item.id} id={item.id} className="mt-4">
                <h3 className="font-medium text-text">{item.title}</h3>
                <p>{[item.issuer, item.date].filter(Boolean).join(" · ")}</p>
                {item.evidence
                  ? <a className="inline-flex min-h-11 items-center text-signal underline" href={item.evidence}>View evidence for {item.title}</a>
                  : <p>Public evidence unavailable.</p>}
                <InspectLink detail={{ collection: "achievements", record: item }}>View details</InspectLink>
              </div>
            )) : <p className="mt-3">No entries published yet.</p>}
          </article>
        );
      })}
    </div>
  );
}

export function PortfolioSection({ id, go }: { id: Section; go: Navigate }) {
  const section = sections[id];
  return (
    <div className="wrap-anywhere">
      <p className={label}>{section.label}</p>
      <h1 tabIndex={-1} className={heading}>{section.heading}</h1>
      <p className={deck}>{section.description}</p>
      <div className="mt-8 leading-normal text-secondary">
        {id === "about" && <About />}
        {id === "projects" && <Projects />}
        {id === "blogs" && <Blogs />}
        {id === "achievements" && <Achievements />}
        {id === "contact" && <Contact home={() => go("meet")} />}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {id === "projects" && (
          <button type="button" className={action + " text-signal"} onClick={() => go("contact")}>Discuss automation services ↗</button>
        )}
        <button type="button" className={action} onClick={() => go("switch")}>← Return to Switch</button>
      </div>
    </div>
  );
}
