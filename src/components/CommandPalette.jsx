import { useCallback, useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Moon, Search, Sun } from "lucide-react"

const commands = [
  { id: "01", label: "About", target: "#about" },
  { id: "02", label: "Technical skills", target: "#stack" },
  { id: "03", label: "How projects are built", target: "#ai" },
  { id: "04", label: "Selected work", target: "#projects" },
  { id: "05", label: "MFGx31 case study", target: "#featured" },
  { id: "06", label: "Achievements", target: "#achievements" },
  { id: "07", label: "Education", target: "#education" },
  { id: "08", label: "GitHub", target: "#github" },
  { id: "09", label: "Portfolio assistant", target: "#assistant" },
  { id: "10", label: "Contact", target: "#contact" },
]

export default function CommandPalette({ open, onClose, theme, onToggleTheme }) {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState(0)

  const items = useMemo(
    () => [
      ...commands,
      {
        id: "T",
        label: theme === "light" ? "Switch to dark mode" : "Switch to light mode",
        action: "toggle-theme",
      },
    ],
    [theme]
  )

  const results = useMemo(() => {
    if (!query.trim()) return items
    const q = query.toLowerCase()
    return items.filter((c) => `${c.id} ${c.label}`.toLowerCase().includes(q))
  }, [query, items])

  const activeIndex = results.length ? Math.min(selected, results.length - 1) : 0

  const run = useCallback(
    (item) => {
      if (item.action === "toggle-theme") {
        onToggleTheme?.()
      } else {
        document.querySelector(item.target)?.scrollIntoView({ behavior: "smooth" })
      }
      onClose()
    },
    [onClose, onToggleTheme]
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose()
      } else if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelected((i) => (results.length ? (Math.min(i, results.length - 1) + 1) % results.length : 0))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelected((i) => (results.length ? (Math.min(i, results.length - 1) - 1 + results.length) % results.length : 0))
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault()
        run(results[activeIndex])
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose, results, activeIndex, run])

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => {
        document.getElementById("cmd-input")?.focus()
        setQuery("")
        setSelected(0)
      }, 40)
      return () => clearTimeout(t)
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop-bg)] px-4 pt-24 sm:pt-32"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Jump to section"
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-highlight w-full max-w-lg overflow-hidden rounded-[16px] border border-line-strong bg-card"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search size={16} strokeWidth={1.5} className="shrink-0 text-muted" />
              <input
                id="cmd-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections"
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <kbd className="keycap">Esc</kbd>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {results.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => run(c)}
                  onMouseEnter={() => setSelected(i)}
                  className={`flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left transition-colors duration-100 ${
                    activeIndex === i ? "bg-elevated text-ink" : "text-ink-2"
                  }`}
                >
                  <span className="mono tabular flex w-6 items-center text-xs text-muted">
                    {c.action === "toggle-theme" ? (
                      theme === "light" ? (
                        <Moon size={13} strokeWidth={1.5} />
                      ) : (
                        <Sun size={13} strokeWidth={1.5} />
                      )
                    ) : (
                      c.id
                    )}
                  </span>
                  <span className="text-sm">{c.label}</span>
                  {activeIndex === i && (
                    <ArrowRight size={14} strokeWidth={1.5} className="ml-auto text-muted" />
                  )}
                </button>
              ))}
              {results.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-muted">
                  No matching sections
                </p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-bg-deep px-4 py-2.5 text-xs text-muted">
              <div className="flex items-center gap-2">
                <kbd className="keycap">↑</kbd>
                <kbd className="keycap">↓</kbd>
                <span>Move</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="keycap">Enter</kbd>
                <span>Jump</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
