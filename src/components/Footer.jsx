import { Container } from "./Common.jsx"
import { developer } from "../data/developer.js"

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-ink-2">
          <span className="text-ink">{developer.name}</span>
          <span className="mx-2 text-muted">·</span>
          <span>{developer.location}</span>
        </p>
        <div className="flex items-center gap-5 text-sm text-muted">
          <a
            href={developer.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={developer.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${developer.email}`}
            className="transition-colors duration-150 hover:text-ink"
          >
            Email
          </a>
        </div>
      </Container>
    </footer>
  )
}
