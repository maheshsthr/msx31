import { ArrowUpRight } from "lucide-react"
import { Container, Reveal, SectionHeading } from "./Common.jsx"
import ProjectCard from "./ProjectCard.jsx"
import { projects } from "../data/projects.js"
import { developer } from "../data/developer.js"

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line bg-bg-2 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index="04"
            label="Projects"
            title="Selected work"
            description="Four shipped projects across manufacturing management, task analysis, campus tooling, and desktop notes."
          />
          <a
            href={developer.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-10 inline-flex shrink-0 items-center gap-1.5 text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
          >
            <span>All repositories</span>
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </a>
        </div>

        <Reveal>
          <div className="divide-y divide-line border-y border-line">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} defaultOpen={i === 0} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
