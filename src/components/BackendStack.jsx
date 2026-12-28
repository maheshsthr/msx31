import { Container, Reveal, SectionHeading } from "./Common.jsx"
import { stackGroups, tagStyles } from "../data/technologies.js"

export default function BackendStack() {
  return (
    <section id="stack" className="border-t border-line py-20 sm:py-24">
      <Container>
        <SectionHeading
          index="02"
          label="Skills"
          title="Technical skills"
          description="Languages, web and database fundamentals, tools, and environments used in coursework and projects."
        />
        <Reveal>
          <div className="divide-y divide-line border-y border-line">
            {stackGroups.map((group) => (
              <div
                key={group.id}
                className="grid gap-4 py-6 md:grid-cols-12 md:gap-8"
              >
                <h3 className="text-sm font-medium text-ink md:col-span-4">
                  {group.label}
                </h3>
                <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2 md:col-span-8">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <span className="text-ink-2">{item.name}</span>
                      {item.tag && (
                        <span className={`shrink-0 text-xs ${tagStyles[item.tag]}`}>
                          {item.tag}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
