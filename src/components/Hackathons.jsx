import { Trophy } from "lucide-react"
import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { achievement } from "../data/hackathons.js"

export default function Hackathons() {
  return (
    <section id="achievements" className="border-t border-white/5 py-20 sm:py-24">
      <Container>
        <SectionHeading
          label="achievements"
          title="Achievements"
          description="Recognitions from hackathons and build sprints."
        />

        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-accent/40 bg-accent/10">
            <div className="flex flex-wrap items-center gap-3 p-7 sm:p-8">
              <span className="mono inline-flex items-center gap-1.5 rounded-md bg-accent-2 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                <Trophy size={12} /> {achievement.result}
              </span>
              <span className="mono rounded border border-white/15 bg-elevated px-2 py-1 text-xs text-ink-2">
                {achievement.year}
              </span>
              <h3 className="text-xl font-bold text-ink sm:text-2xl">{achievement.name}</h3>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
