import { Container, Reveal, SectionHeading } from "./Common.jsx"

const workflow = [
  { step: "01", label: "Idea", detail: "Scope the problem and roles" },
  { step: "02", label: "Draft", detail: "Generate initial structure with AI tools" },
  { step: "03", label: "Build", detail: "Connect frontend, API, and database" },
  { step: "04", label: "Review", detail: "Inspect generated code line by line" },
  { step: "05", label: "Test", detail: "Verify flows, edge cases, and data" },
  { step: "06", label: "Ship", detail: "Deploy and document the repository" },
]

const applications = [
  {
    title: "Manufacturing management",
    detail: "MFGx31 department and transfer workflows — generated code reviewed and tested.",
  },
  {
    title: "Task risk analysis",
    detail: "Deadline Guardian AI uses Groq API (Llama 3.3) for risk scores, action plans, and chat.",
  },
  {
    title: "Campus platform",
    detail: "NexCAMPUS modules for notices, events, complaints, and study material.",
  },
  {
    title: "Desktop productivity",
    detail: "x31Desk workspace with search, archive, and local SQLite storage.",
  },
]

export default function AIWorkflow() {
  return (
    <section id="ai" className="border-t border-line py-20 sm:py-24">
      <Container>
        <SectionHeading
          index="03"
          label="Process"
          title="How projects are built"
          description="AI-assisted coding speeds up scaffolding and iteration. Every project goes through manual review and testing before deployment."
        />

        <Reveal>
          <div className="grid grid-cols-2 border-y border-line sm:grid-cols-3 lg:grid-cols-6">
            {workflow.map((item, i) => (
              <div
                key={item.step}
                className={`flex flex-col gap-2 py-5 pr-4 ${
                  i >= 2 ? "border-t border-line lg:border-t-0" : ""
                } ${i > 0 ? "lg:border-l lg:border-line lg:pl-4" : ""}`}
              >
                <span
                  className={`mono tabular text-xs ${
                    item.step === "02" ? "text-accent-ink" : "text-muted"
                  }`}
                >
                  {item.step}
                </span>
                <span className="text-sm font-medium text-ink">{item.label}</span>
                <p className="text-xs leading-relaxed text-ink-2">{item.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {applications.map((item) => (
              <div key={item.title} className="border-l border-line pl-4">
                <h3 className="text-sm font-medium text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{item.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
