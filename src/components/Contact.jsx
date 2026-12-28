import { ArrowUpRight, FileText, Mail } from "lucide-react"
import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { developer } from "../data/developer.js"

const details = [
  { label: "Email", value: developer.email, href: `mailto:${developer.email}`, mono: true },
  { label: "Phone", value: developer.phone, href: `tel:${developer.phone.replace(/\s/g, "")}`, mono: true },
  { label: "Location", value: developer.location },
  { label: "GitHub", value: `github.com/${developer.githubUsername}`, href: developer.github, external: true, mono: true },
  { label: "LinkedIn", value: "linkedin.com/in/msx31", href: developer.linkedin, external: true, mono: true },
  { label: "Resume", value: "resume-mahesh.pdf", href: developer.resume, external: true, mono: true },
]

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              index="10"
              label="Contact"
              title="Get in touch"
              description="Available for internships, entry-level software roles, and project collaborations."
            />
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${developer.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-ink px-5 text-sm font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98]"
              >
                <Mail size={16} strokeWidth={1.5} />
                <span>Send email</span>
              </a>
              <a
                href={developer.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-highlight inline-flex h-11 items-center gap-2 rounded-[8px] border border-line bg-elevated px-5 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong active:scale-[0.98]"
              >
                <FileText size={16} strokeWidth={1.5} />
                <span>Resume</span>
              </a>
            </div>
          </div>

          <Reveal delay={0.06} className="lg:col-span-7">
            <dl className="divide-y divide-line border-y border-line">
              {details.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt className="text-xs text-muted">{row.label}</dt>
                  <dd className="min-w-0">
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.external ? "_blank" : undefined}
                        rel={row.external ? "noopener noreferrer" : undefined}
                        className={`inline-flex items-center gap-1.5 text-sm text-ink transition-colors duration-150 hover:text-accent-ink ${
                          row.mono ? "mono" : ""
                        }`}
                      >
                        <span className="truncate">{row.value}</span>
                        {row.external && (
                          <ArrowUpRight size={14} strokeWidth={1.5} className="shrink-0 text-muted" />
                        )}
                      </a>
                    ) : (
                      <span className="text-sm text-ink-2">{row.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
