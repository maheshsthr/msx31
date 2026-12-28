import { ArrowUpRight } from "lucide-react"
import { GithubIcon } from "./BrandIcons.jsx"
import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { featuredProject } from "../data/projects.js"

const layerKeys = ["overview", "roles", "workflow", "aiAssistance"]

export default function FeaturedProject() {
  const data = featuredProject

  return (
    <section id="featured" className="border-t border-line py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <SectionHeading
                index="05"
                label="Case study"
                title="MFGx31"
                description={data.tagline}
              />

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={data.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-[8px] bg-ink px-4 text-sm font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98]"
                >
                  <span>Live demo</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>
                <a
                  href={data.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-highlight inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-line bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong active:scale-[0.98]"
                >
                  <GithubIcon size={15} />
                  <span>Repository</span>
                </a>
              </div>
            </div>
          </div>

          <Reveal delay={0.06} className="lg:col-span-8">
            <div className="surface-highlight rounded-[16px] border border-line bg-card p-6 sm:p-8">
              <p className="text-xs text-muted">Architecture</p>
              <ol className="mt-4 divide-y divide-line border-y border-line">
                {data.architectureFlow.map((node, i) => (
                  <li
                    key={node.label}
                    className="grid gap-1 py-4 sm:grid-cols-[36px_190px_1fr] sm:items-baseline sm:gap-4"
                  >
                    <span className="mono tabular text-xs text-accent-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-ink">{node.label}</span>
                    <span className="text-sm text-ink-2">{node.detail}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {layerKeys.map((key) => (
                  <div key={key}>
                    <h3 className="text-sm font-medium text-ink">
                      {data.sections[key].title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                      {data.sections[key].body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
