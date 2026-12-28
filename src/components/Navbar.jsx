import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Container } from "./Common.jsx"
import { useActiveSection } from "../hooks/useActiveSection.js"

const links = [
  { id: "about", label: "About" },
  { id: "stack", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "assistant", label: "Assistant" },
  { id: "contact", label: "Contact" },
]

function BrandMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="24" height="24" rx="5" fill="#18191d" stroke="#eceef2" strokeOpacity="0.14" />
      <path
        d="M6.5 16.5V7.5L12 12.75L17.5 7.5V16.5"
        stroke="#eceef2"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="16.5" y="16" width="2.5" height="2.5" fill="#5b9cf6" />
    </svg>
  )
}

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(["home", ...links.map((l) => l.id)])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        onOpenPalette()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onOpenPalette])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-200 ${
        scrolled
          ? "border-b border-line bg-bg"
          : "border-b border-transparent bg-bg/90"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.01em] text-ink"
        >
          <BrandMark />
          <span>Mahesh Suthar</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`rounded-[8px] px-3 py-1.5 text-sm transition-colors duration-150 ${
                active === l.id
                  ? "bg-elevated text-ink"
                  : "text-ink-2 hover:text-ink"
              }`}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenPalette}
            className="ml-2 flex items-center gap-2 rounded-[8px] border border-line bg-card px-2.5 py-1.5 text-xs text-muted transition-colors duration-150 hover:border-line-strong hover:text-ink"
            aria-label="Open command palette"
          >
            <span>Jump</span>
            <kbd className="mono tabular rounded-[4px] border border-line bg-elevated px-1.5 py-0.5 text-[12px] leading-none text-ink-2">
              ⌘K
            </kbd>
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-line text-ink-2 transition-colors duration-150 hover:border-line-strong hover:text-ink md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-line bg-bg md:hidden">
          <Container className="py-3">
            <nav className="grid gap-1" aria-label="Mobile">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-[8px] px-3 py-2 text-sm transition-colors duration-150 ${
                    active === l.id ? "bg-elevated text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {l.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  onOpenPalette()
                }}
                className="mt-2 flex items-center justify-between rounded-[8px] border border-line bg-card px-3 py-2 text-sm text-ink-2"
              >
                <span>Jump to section</span>
                <kbd className="mono rounded-[4px] border border-line bg-elevated px-1.5 py-0.5 text-xs text-ink-2">
                  ⌘K
                </kbd>
              </button>
            </nav>
          </Container>
        </div>
      )}
    </header>
  )
}
