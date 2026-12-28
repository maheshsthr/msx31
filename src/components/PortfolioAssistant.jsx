import { useEffect, useRef, useState } from "react"
import { Send } from "lucide-react"
import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { findAnswer } from "../data/assistantKnowledge.js"

const suggestions = [
  "Technical skills",
  "Projects built",
  "Education",
  "AI-assisted workflow",
]

const suggestionPrompts = {
  "Technical skills": "What technical skills does Mahesh have?",
  "Projects built": "What projects has he built?",
  Education: "What is his education?",
  "AI-assisted workflow": "How does he use AI assistance?",
}

export default function PortfolioAssistant() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Ask about Mahesh's skills, projects, education, achievements, or contact details.",
    },
  ])
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const [live, setLive] = useState(false)
  const [apiDown, setApiDown] = useState(false)
  const boxRef = useRef(null)

  useEffect(() => {
    const box = boxRef.current
    if (box) box.scrollTop = box.scrollHeight
  }, [messages, typing])

  async function ask(text) {
    if (!text.trim()) return
    setMessages((m) => [...m, { role: "user", text }])
    setInput("")
    setTyping(true)

    const fallback = () => {
      setApiDown(true)
      setMessages((m) => [...m, { role: "bot", text: findAnswer(text) }])
    }

    try {
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), 20000)
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
        signal: ctrl.signal,
      })
      clearTimeout(timer)
      const data = await res.json().catch(() => null)
      if (res.ok && data?.answer) {
        setLive(true)
        setApiDown(false)
        setMessages((m) => [...m, { role: "bot", text: data.answer }])
      } else {
        fallback()
      }
    } catch {
      fallback()
    } finally {
      setTyping(false)
    }
  }

  return (
    <section id="assistant" className="border-t border-line bg-bg-2 py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHeading
              index="09"
              label="Assistant"
              title="Ask the portfolio"
              description="Answers strictly from resume facts via a serverless OpenRouter proxy, with a local knowledge base fallback when offline."
            />
            <div className="flex flex-wrap gap-2">
              {suggestions.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => ask(suggestionPrompts[label])}
                  className="rounded-[8px] border border-line bg-card px-3 py-1.5 text-xs text-ink-2 transition-colors duration-150 hover:border-line-strong hover:text-ink"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <Reveal delay={0.06} className="lg:col-span-8">
            <div className="surface-highlight overflow-hidden rounded-[16px] border border-line bg-card">
              <div className="flex items-center justify-between gap-3 border-b border-line bg-bg-deep px-5 py-3">
                <span className="text-xs font-medium text-ink">Portfolio assistant</span>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      live ? "bg-positive" : "bg-muted"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{live ? "Live API" : "Local fallback"}</span>
                </span>
              </div>

              {apiDown && (
                <div className="border-b border-line bg-elevated/60 px-5 py-2.5 text-xs leading-relaxed text-ink-2">
                  Live API unreachable — answering from the local knowledge base.
                </div>
              )}

              <div ref={boxRef} className="flex h-72 flex-col gap-3 overflow-y-auto p-5">
                {messages.map((m, i) => (
                  <div
                    key={`${m.role}-${i}`}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-[10px] px-4 py-2.5 text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-ink text-bg"
                          : "border border-line bg-elevated text-ink-2"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex justify-start">
                    <div className="rounded-[10px] border border-line bg-elevated px-4 py-2.5 text-xs text-muted">
                      Thinking…
                    </div>
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  ask(input)
                }}
                className="flex items-center gap-3 border-t border-line bg-bg-deep p-3 pl-5"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question"
                  aria-label="Ask the portfolio assistant"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-ink text-bg transition-[background-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98]"
                >
                  <Send size={15} strokeWidth={1.5} />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
