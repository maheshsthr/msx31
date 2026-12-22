import { GraduationCap, Languages } from "lucide-react"
import { Container, MonoBadge, Reveal, SectionHeading } from "./Common.jsx"
import { developer } from "../data/developer.js"

export default function Education() {
  return (
    <section id="education" className="border-t border-white/5 py-20 sm:py-24">
      <Container>
        <SectionHeading
          label="education"
          title="Education & Languages"
          description="Academic background and languages listed on the resume."
        />

        <div className="grid gap-6">
          {developer.education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.07}>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-card p-6 sm:p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <GraduationCap size={18} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">{item.degree}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{item.institution}</p>
                <p className="mono mt-auto pt-4 text-[11px] text-muted">{item.period}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-card p-6">
            <span className="mono flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
              <Languages size={15} className="text-accent" /> Languages
            </span>
            {developer.languages.map((language) => (
              <MonoBadge key={language}>{language}</MonoBadge>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
