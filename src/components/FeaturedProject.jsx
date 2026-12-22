import { ArrowDown, Database, ExternalLink, Layout, Plug, Server, ShieldCheck, Sparkles, Users } from "lucide-react"
import { GithubIcon } from "./BrandIcons.jsx"
import { Container, Reveal, RevealItem, SectionHeading } from "./Common.jsx"
import { featuredProject } from "../data/projects.js"

const flow = [
  { label: "React", icon: Layout, color: "text-ink-2" },
  { label: "Express", icon: Server, color: "text-accent-2" },
  { label: "Supabase", icon: Database, color: "text-emerald-300" },
  { label: "PostgreSQL", icon: Plug, color: "text-accent" },
]

const sections = [
  { key: "overview", title: "Overview", icon: Layout },
  { key: "tech", title: "Tech", icon: Server },
  { key: "roles", title: "Roles & Management", icon: Users },
  { key: "workflow", title: "Approval Workflow", icon: ShieldCheck },
  { key: "aiAssistance", title: "AI Assistance", icon: Sparkles },
]

export default function FeaturedProject() {
  const data = featuredProject

  return (
    <section id="featured" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          label="featured"
          title="Featured Project"
          description="A closer look at MFGx31 — a multi-organization web application for managing a manufacturer's departments and resources."
        />

        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-card/70 p-6 sm:sticky sm:top-24">
              <p className="mono mb-4 text-[10px] uppercase tracking-widest text-muted">
                Project Stack
              </p>
              <div className="flex flex-col items-center">
                {flow.map((node, i) => (
                  <div key={node.label} className="flex flex-col items-center">
                    <RevealItem
                      variant="scale"
                      delay={i * 0.06}
                      className="flex w-full min-w-[200px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-elevated px-4 py-2.5"
                    >
                      <node.icon size={13} className={node.color} />
                      <span className={`mono text-[11px] tracking-wider ${node.color}`}>{node.label}</span>
                    </RevealItem>
                    {i < flow.length - 1 && <ArrowDown size={11} className="my-1 text-white/25" />}
                  </div>
                ))}
              </div>

              <div className="mono mt-6 space-y-2 border-t border-white/10 pt-4 text-[11px] text-ink-2">
                <p>{data.name}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {data.stack.map((t) => (
                    <span key={t} className="rounded border border-white/10 bg-elevated px-2 py-0.5 text-[10px] text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-white/10 bg-card p-7 sm:p-8">
              <p className="text-base leading-relaxed text-ink-2">{data.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={data.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-elevated px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-white/25"
                >
                  <GithubIcon size={16} className="text-accent" /> View Repo
                </a>
                <a
                  href={data.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-accent-2 px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
              <div className="mt-8 grid gap-4">
                {sections.map((s) => (
                  <div
                    key={s.key}
                    className="rounded-xl border border-white/10 bg-elevated p-5 transition-colors hover:border-white/20"
                  >
                    <div className="flex items-center gap-2.5">
                      <s.icon size={16} className="text-accent" />
                      <h4 className="mono text-sm font-semibold text-ink">{s.title}</h4>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                      {data.sections[s.key].body}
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
