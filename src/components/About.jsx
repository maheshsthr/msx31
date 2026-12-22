import { Code2, Database, Puzzle, Sparkles } from "lucide-react"
import { Container, MonoBadge, Reveal, SectionHeading } from "./Common.jsx"
import { developer } from "../data/developer.js"

const points = [
  {
    icon: Code2,
    title: "Programming Languages",
    body: "Working knowledge of HTML, CSS, JavaScript, Python, PHP and SQL, plus college-level programming experience in C and Java.",
  },
  {
    icon: Database,
    title: "Web & Database",
    body: "HTML, CSS and SQL — listed with working knowledge alongside the project tech stacks.",
  },
  {
    icon: Sparkles,
    title: "AI-Assisted Development",
    body: "Built multiple software projects using AI-assisted development tools, reviewing and testing AI-generated code.",
  },
  {
    icon: Puzzle,
    title: "Interests",
    body: "Software development, web technologies, backend systems, AI integration and automation.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          label="about"
          title="Software Developer"
          description="Computer Applications student building web, backend, AI and desktop projects with AI-assisted development tools."
        />
        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-card p-7 sm:p-8">
              <div>
                <p className="text-base leading-relaxed text-ink-2 sm:text-lg">
                  {developer.summary}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                <MonoBadge>JavaScript</MonoBadge>
                <MonoBadge>Python</MonoBadge>
                <MonoBadge>PHP</MonoBadge>
                <MonoBadge>HTML</MonoBadge>
                <MonoBadge>CSS</MonoBadge>
                <MonoBadge>SQL</MonoBadge>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4 lg:col-span-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-card p-5 transition-colors hover:border-white/20">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <p.icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-2">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
