import { useState } from "react"
import { ArrowRight, Check, RotateCcw } from "lucide-react"
import { Container } from "./Common.jsx"
import { developer } from "../data/developer.js"

const initialTransfers = [
  {
    id: "TR-104",
    item: "Lathe unit #04",
    route: "Production → Maintenance",
    requester: "R. Patel",
    status: "Pending",
  },
  {
    id: "TR-103",
    item: "Vernier caliper set",
    route: "Quality → Assembly",
    requester: "N. Joshi",
    status: "Approved",
  },
  {
    id: "TR-102",
    item: "Hydraulic pallet jack",
    route: "Warehouse → Dispatch",
    requester: "K. Mehta",
    status: "Pending",
  },
  {
    id: "TR-101",
    item: "Torque wrench kit",
    route: "Maintenance → Production",
    requester: "S. Verma",
    status: "Approved",
  },
]

function StatusLabel({ status }) {
  const isApproved = status === "Approved"
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-ink-2">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isApproved ? "bg-positive" : "bg-caution"
        }`}
        aria-hidden="true"
      />
      <span className={isApproved ? "text-positive" : "text-caution"}>{status}</span>
    </span>
  )
}

function MFGx31Preview() {
  const [role, setRole] = useState("Admin")
  const [rows, setRows] = useState(initialTransfers)

  const toggleApproval = (id) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, status: row.status === "Approved" ? "Pending" : "Approved" }
          : row
      )
    )
  }

  const pendingCount = rows.filter((r) => r.status === "Pending").length

  return (
    <div className="surface-highlight overflow-hidden rounded-[16px] border border-line bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-bg-deep px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 text-xs">
          <span className="font-medium text-ink">MFGx31</span>
          <span className="text-muted">/</span>
          <span className="text-ink-2">Transfers</span>
        </div>

        <div
          className="inline-flex rounded-[8px] border border-line bg-card p-1"
          role="group"
          aria-label="Preview role"
        >
          {["Dept head", "Admin"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setRole(option)}
              className={`rounded-[6px] px-2.5 py-1 text-xs transition-colors duration-150 ${
                role === option
                  ? "bg-elevated text-ink"
                  : "text-muted hover:text-ink-2"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
        <p className="text-xs text-ink-2">
          Sample workflow view for department resource transfers
        </p>
        <span className="mono tabular shrink-0 text-xs text-muted">
          {pendingCount} pending
        </span>
      </div>

      <div className="divide-y divide-line">
        {rows.map((row) => {
          const isApproved = row.status === "Approved"
          return (
            <div
              key={row.id}
              className="flex flex-col gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-elevated/40 sm:flex-row sm:items-center sm:justify-between sm:px-5"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="mono tabular text-xs text-muted">{row.id}</span>
                  <span className="truncate text-sm font-medium text-ink">{row.item}</span>
                </div>
                <p className="mt-1 truncate text-xs text-ink-2">
                  {row.route} · {row.requester}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <StatusLabel status={row.status} />
                {role === "Admin" && (
                  <button
                    type="button"
                    onClick={() => toggleApproval(row.id)}
                    className="inline-flex h-7 w-[88px] items-center justify-center gap-1 rounded-[6px] border border-line bg-elevated text-xs text-ink transition-colors duration-150 hover:border-line-strong active:scale-[0.98]"
                    aria-label={isApproved ? `Reopen ${row.id}` : `Approve ${row.id}`}
                  >
                    {isApproved ? (
                      <>
                        <RotateCcw size={12} strokeWidth={1.5} className="text-muted" />
                        <span>Reopen</span>
                      </>
                    ) : (
                      <>
                        <Check size={12} strokeWidth={1.5} className="text-positive" />
                        <span>Approve</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-bg-deep px-4 py-2.5 text-xs text-muted sm:px-5">
        <span className="mono">React · Express · Supabase</span>
        <span>Illustrative UI preview</span>
      </div>
    </div>
  )
}

export default function Hero({ onExplore }) {
  return (
    <section id="home" className="border-b border-line pt-16">
      <Container className="py-16 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p
              className="anim-entrance text-sm text-ink-2"
              style={{ animationDelay: "0ms" }}
            >
              {developer.roleLine}
            </p>

            <h1
              className="anim-entrance mt-4 text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[56px]"
              style={{ animationDelay: "50ms" }}
            >
              {developer.heroHeading}
            </h1>

            <p
              className="anim-entrance mt-5 max-w-[34rem] text-base leading-relaxed text-ink-2 sm:text-lg"
              style={{ animationDelay: "100ms" }}
            >
              {developer.heroDescription}
            </p>

            <div
              className="anim-entrance mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "150ms" }}
            >
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-ink px-5 text-sm font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98]"
              >
                <span>Explore projects</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
              <a
                href={developer.github}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-highlight inline-flex h-11 items-center rounded-[8px] border border-line bg-elevated px-5 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong active:scale-[0.98]"
              >
                GitHub
              </a>
              <a
                href={developer.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-0 py-2 text-sm text-ink-2 underline-offset-4 transition-colors duration-150 hover:text-ink hover:underline sm:px-2"
              >
                Resume
              </a>
            </div>
          </div>

          <div
            className="anim-entrance lg:col-span-6"
            style={{ animationDelay: "120ms" }}
          >
            <MFGx31Preview />
          </div>
        </div>
      </Container>
    </section>
  )
}
