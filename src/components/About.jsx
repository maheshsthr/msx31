import { Code2, Database, Layers, Wrench } from "lucide-react"
import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { developer } from "../data/developer.js"

const points = [
  {
    icon: Code2,
    title: "Programming languages",
    body: "Working knowledge of Python, JavaScript, and PHP, plus college-level experience in C and Java.",
  },
  {
    icon: Database,
    title: "Web and database",
    body: "HTML, CSS, and SQL used across full-stack coursework and shipped web projects.",
  },
  {
    icon: Wrench,
    title: "AI-assisted workflow",
    body: "Builds with AI coding tools and reviews, edits, and tests generated code before shipping.",
  },
  {
    icon: Layers,
    title: "Focus areas",
    body: "Software development, web technologies, backend systems, AI integration, and automation.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              label="About"
              title="Background"
            />
            <Reveal>
              <p className="text-base leading-relaxed text-ink-2">
                {developer.summary}
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-sm">
                <div>
                  <dt className="text-xs text-muted">Location</dt>
                  <dd className="mt-1 text-ink">Ahmedabad, India</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Degree</dt>
                  <dd className="mt-1 text-ink">B.Sc. Computer Applications</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Graduation</dt>
                  <dd className="mono tabular mt-1 text-ink">Expected 2027</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Languages</dt>
                  <dd className="mt-1 text-ink">{developer.languages.join(", ")}</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.06} className="lg:col-span-7 lg:mt-7">
            <div className="divide-y divide-line border-y border-line">
              {points.map((p) => (
                <div
                  key={p.title}
                  className="grid gap-2 py-5 sm:grid-cols-[20px_180px_1fr] sm:items-start sm:gap-4"
                >
                  <p.icon
                    size={16}
                    strokeWidth={1.5}
                    className="mt-0.5 hidden text-muted sm:block"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-medium text-ink">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-2">{p.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
