import type { Project, PublicLink } from "@/lib/content/portfolio";
import { sections } from "@/lib/workspace/destinations";
import type { Inspection } from "@/lib/workspace/routes";

const card = "rounded-2xl border border-line bg-surface p-5 sm:p-6";
const label = "text-label text-signal uppercase";
const heading = "text-2xl font-semibold leading-tight text-text";

function Resources({ links }: { links?: PublicLink[] }) {
  if (!links?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-x-6">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a className="inline-flex min-h-11 items-center text-signal underline" href={href}>{label}</a>
        </li>
      ))}
    </ul>
  );
}

function CaseStudy({ project, children }: { project: Project; children: React.ReactNode }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr] lg:gap-8">
      <div className={card}>
        <h2 className={label}>Workflow architecture</h2>
        {project.workflow?.length ? (
          <ol className="my-6 grid gap-5 sm:my-12 sm:grid-cols-4 sm:gap-6">
            {project.workflow.map((step, i) => (
              <li key={i} className="relative flex min-h-12 items-center rounded-[10px] border border-line bg-raised px-3 text-sm text-text after:absolute after:top-full after:left-1/2 after:h-5 after:w-px after:bg-signal last:after:hidden sm:min-h-20 sm:after:top-1/2 sm:after:left-full sm:after:h-px sm:after:w-6">
                {step}
              </li>
            ))}
          </ol>
        ) : <p className="my-6">Workflow steps haven’t been published.</p>}
        <dl className="grid gap-4">
          {[
            ["Input", project.input],
            ["Output", project.output],
            ["Tools", project.tools?.join(" · ")],
          ].map(([name, value]) => (
            <div key={name}>
              <dt className="mr-3 inline font-medium text-text">{name}</dt>
              <dd className="inline">{value || "Not published"}</dd>
            </div>
          ))}
        </dl>
        <Resources links={project.links} />
      </div>
      <div className={card}>
        <h2 className={label}>Case study</h2>
        <h3 className={heading + " mt-5"}>Problem</h3>
        <p className="mt-2">{project.problem || "No problem statement published."}</p>
        <h3 className={heading + " mt-6"}>Approach</h3>
        <p className="mt-2">{project.approach || project.summary}</p>
        <p className="mt-4 text-sm">{project.results || "No documented tests or results published."}</p>
        {children}
      </div>
    </div>
  );
}

export function InspectionView({ detail, close }: { detail: Inspection; close: () => void }) {
  const collection = sections[detail.collection].name;
  const back = (
    <button type="button" onClick={close}
      className="mt-6 min-h-12 rounded-[10px] border border-line px-6 text-sm text-text hover:border-signal">
      Back to {collection}
    </button>
  );
  return (
    <main data-inspection={detail.collection} aria-labelledby="inspection-title"
      className="col-start-1 row-start-2 min-h-0 overflow-y-auto overscroll-contain px-6 wrap-anywhere md:px-12">
      <article className="mx-auto max-w-[1240px] pt-6 pb-10 leading-normal text-secondary md:pt-8">
        <p className={label}>{detail.collection === "projects" ? "Project / " + detail.record.kind :
          detail.collection === "blogs" ? "Blogs / Article" : "Achievements / Milestone"}</p>
        <h1 id="inspection-title" tabIndex={-1}
          className="mt-5 text-[clamp(2.125rem,5vw,4rem)] leading-[1.1] font-semibold tracking-tight text-text">
          {detail.record.title}
        </h1>
        {detail.collection === "projects" && (
          <>
            <p className="mt-4 mb-8 text-lg md:mb-12">
              {detail.record.kind === "Demo concept" ? "Illustrative case study. No client work or results are claimed." : detail.record.summary}
            </p>
            <CaseStudy project={detail.record}>{back}</CaseStudy>
          </>
        )}
        {detail.collection === "blogs" && (
          <div className="mt-6 max-w-prose space-y-6 text-lg leading-relaxed">
            {detail.record.date && <time className="text-sm" dateTime={detail.record.date}>{detail.record.date}</time>}
            <p className="text-text">{detail.record.summary}</p>
            {detail.record.sections.map(({ heading: name, text }) => (
              <section key={name}>
                <h2 className={heading}>{name}</h2>
                <p className="mt-3 whitespace-pre-line">{text}</p>
              </section>
            ))}
            {!detail.record.sections.length && <p>Full text hasn’t been published yet.</p>}
            <Resources links={detail.record.links} />
            {back}
          </div>
        )}
        {detail.collection === "achievements" && (
          <div className={card + " mt-8 max-w-3xl"}>
            <h2 className={heading}>Credential details</h2>
            {detail.record.description && <p className="mt-4">{detail.record.description}</p>}
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-3">
              <dt className="text-text">Issuer</dt><dd>{detail.record.issuer || "Not published"}</dd>
              <dt className="text-text">Date</dt><dd>{detail.record.date || "Not published"}</dd>
            </dl>
            {detail.record.evidence
              ? <Resources links={[{ label: "View public evidence for " + detail.record.title, href: detail.record.evidence }]} />
              : <p className="mt-5">Public evidence unavailable.</p>}
            {back}
          </div>
        )}
      </article>
    </main>
  );
}
