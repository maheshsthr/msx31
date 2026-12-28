import { useState } from "react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { GithubIcon } from "./BrandIcons.jsx"

export default function ProjectCard({ project, index, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const num = String(index + 1).padStart(2, "0")

  return (
    <article className="transition-colors duration-150 hover:bg-card/50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="grid w-full items-start gap-3 py-6 text-left sm:grid-cols-[44px_1fr_auto] sm:gap-6 sm:px-2"
        aria-expanded={open}
      >
        <span className="mono tabular pt-0.5 text-xs text-muted">{num}</span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg font-medium tracking-[-0.01em] text-ink">
              {project.name}
            </h3>
            <span className="text-sm text-ink-2">{project.tagline}</span>
          </div>
          <p className="mono mt-2 text-xs text-muted">
            {project.tech.join(" · ")}
          </p>
        </div>

        <div className="flex items-center gap-2 pt-0.5 text-xs text-muted">
          <span className="hidden sm:inline">{open ? "Hide" : "Details"}</span>
          <ChevronDown
            size={16}
            strokeWidth={1.5}
            className={`transition-transform duration-200 ${open ? "rotate-180 text-ink" : ""}`}
          />
        </div>
      </button>

      <div className="accordion-panel" data-open={open}>
        <div className="accordion-inner">
          <div className="grid gap-6 pb-7 sm:grid-cols-[44px_1fr] sm:gap-6 sm:px-2">
            <div className="hidden sm:block" aria-hidden="true" />
            <div className="max-w-3xl space-y-4">
              <p className="text-sm leading-relaxed text-ink-2">{project.overview}</p>
              <ul className="space-y-2 text-sm leading-relaxed text-ink-2">
                {project.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mono mt-1 text-xs text-muted">—</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-ink px-3.5 text-xs font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98]"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-highlight inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-line bg-elevated px-3.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-line-strong active:scale-[0.98]"
                  >
                    <GithubIcon size={14} />
                    <span>Source</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
