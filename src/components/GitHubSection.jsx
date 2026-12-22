import { GithubIcon } from "./BrandIcons.jsx"
import { Container, MonoBadge, Reveal, SectionHeading } from "./Common.jsx"
import { developer } from "../data/developer.js"

export default function GitHubSection() {
  return (
    <section id="github" className="border-t border-white/5 py-20 sm:py-24">
      <Container>
        <SectionHeading
          label="github"
          title="Code in Public"
          description="Project repositories and code published on GitHub."
        />

        <Reveal>
          <a
            href={developer.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-card p-6 transition-colors hover:border-white/25"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <GithubIcon size={22} />
              </span>
              <div>
                <p className="text-lg font-bold text-ink">{developer.name}</p>
                <p className="mono text-sm text-ink-2">@{developer.githubUsername}</p>
              </div>
            </div>
            <MonoBadge className="hidden sm:inline-flex">view_profile →</MonoBadge>
          </a>
        </Reveal>
      </Container>
    </section>
  )
}
