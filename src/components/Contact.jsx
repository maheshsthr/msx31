import { FileText, Mail, MapPin, Phone } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./BrandIcons.jsx"
import { Container, Reveal } from "./Common.jsx"
import { developer } from "../data/developer.js"

export default function Contact() {
  const links = [
    { icon: GithubIcon, label: "GitHub", href: developer.github },
    { icon: LinkedinIcon, label: "LinkedIn", href: developer.linkedin },
    { icon: Mail, label: "Email", href: `mailto:${developer.email}` },
    { icon: Phone, label: "Phone", href: `tel:${developer.phone.replace(/\s/g, "")}` },
    { icon: FileText, label: "Resume", href: developer.resume },
  ]

  return (
    <section id="contact" className="border-t border-white/5 py-20 sm:py-24">
      <Container>
        <div className="rounded-3xl border border-white/10 bg-card p-8 sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="mono mb-3 flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-accent">
                <span className="h-px w-8 bg-accent" /> contact
              </p>
              <h2 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                Get in Touch.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink-2">
                Reach out via email, phone or LinkedIn, or download the resume for full details.
              </p>
              <div className="mt-3 flex items-center gap-2 text-sm text-ink-2">
                <MapPin size={15} className="text-muted" />
                {developer.location}
              </div>
              <div className="mt-4 flex flex-col gap-1.5 text-sm text-ink-2">
                <a href={`mailto:${developer.email}`} className="flex items-center gap-2 hover:text-ink">
                  <Mail size={15} className="text-muted" />
                  <span className="mono text-xs">{developer.email}</span>
                </a>
                <a
                  href={`tel:${developer.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 hover:text-ink"
                >
                  <Phone size={15} className="text-muted" />
                  <span className="mono text-xs">{developer.phone}</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-elevated px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-white/25"
                  >
                    <l.icon size={16} className="text-accent" />
                    {l.label}
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mono grid gap-2.5 rounded-xl border border-white/10 bg-bg p-6 text-xs leading-relaxed text-ink-2">
                <p className="text-muted">// profile</p>
                <p>name: "{developer.name}"</p>
                <p>role: "{developer.role}"</p>
                <p>location: "{developer.location}"</p>
                <p>languages: {developer.languages.join(", ")}</p>
                <p className="pt-2 text-muted">// find me</p>
                <p>github: {developer.github}</p>
                <p>linkedin: {developer.linkedin}</p>
                <p>email: {developer.email}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
