import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { developer } from "../data/developer.js"

export default function Education() {
  return (
    <section id="education" className="border-t border-line py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHeading index="07" label="Education" title="Education" />
          </div>
          <Reveal className="lg:col-span-8 lg:mt-7">
            <div className="divide-y divide-line border-y border-line">
              {developer.education.map((item) => (
                <div
                  key={item.degree}
                  className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <div>
                    <h3 className="text-base font-medium text-ink">{item.degree}</h3>
                    <p className="mt-1 text-sm text-ink-2">{item.institution}</p>
                  </div>
                  <span className="mono tabular shrink-0 text-xs text-muted">
                    {item.period}
                  </span>
                </div>
              ))}
              <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="text-sm text-ink-2">Spoken languages</span>
                <span className="text-sm text-ink">{developer.languages.join(", ")}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
