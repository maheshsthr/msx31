import { ArrowUpRight } from "lucide-react"
import { GithubIcon } from "./BrandIcons.jsx"
import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { developer } from "../data/developer.js"

export default function GitHubSection() {
  return (
    <section id="github" className="border-t border-line py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHeading index="08" label="Source" title="GitHub" />
          </div>
          <Reveal className="lg:col-span-8 lg:mt-7">
            <a
              href={developer.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border-y border-line py-6 transition-colors duration-150 hover:border-line-strong"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-line bg-card text-ink-2 transition-colors duration-150 group-hover:text-ink">
                  <GithubIcon size={18} />
                </span>
                <div>
                  <p className="text-base font-medium text-ink">{developer.name}</p>
                  <p className="mono text-xs text-muted">github.com/{developer.githubUsername}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-2 transition-colors duration-150 group-hover:text-ink">
                <span>View profile</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </span>
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
