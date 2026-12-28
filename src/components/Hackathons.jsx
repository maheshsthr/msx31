import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { achievement } from "../data/hackathons.js"

export default function Hackathons() {
  return (
    <section id="achievements" className="border-t border-line py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHeading index="06" label="Achievements" title="Recognition" />
          </div>
          <Reveal className="lg:col-span-8 lg:mt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-y border-line py-6">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="mono tabular text-xs text-muted">{achievement.year}</span>
                <h3 className="text-lg font-medium text-ink">{achievement.name}</h3>
              </div>
              <span className="text-sm text-accent-ink">{achievement.result}</span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
