import { useEffect, useRef, useState } from "react"

export function SectionHeading({ index, label, title, description, id }) {
  return (
    <div className="mb-10 max-w-2xl">
      {(index || label) && (
        <div className="mb-3 flex items-center gap-3 text-xs text-muted">
          {index && <span className="mono tabular text-accent-ink">{index}</span>}
          {index && label && <span className="h-px w-4 bg-line-strong" aria-hidden="true" />}
          {label && <span>{label}</span>}
        </div>
      )}
      <h2
        id={id}
        className="text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-2">
          {description}
        </p>
      )}
    </div>
  )
}

export function useInViewOnce() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setInView(true)
      return
    }
    if (typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
            io.disconnect()
            break
          }
        }
      },
      { rootMargin: "0px 0px 240px 0px", threshold: 0.01 }
    )
    io.observe(el)

    const check = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + 240 && rect.bottom > -240) {
        setInView(true)
        io.disconnect()
        window.removeEventListener("scroll", check)
        window.removeEventListener("resize", check)
      }
    }
    const raf = requestAnimationFrame(check)
    const timer = setTimeout(check, 250)
    window.addEventListener("scroll", check, { passive: true })
    window.addEventListener("resize", check)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      window.removeEventListener("scroll", check)
      window.removeEventListener("resize", check)
    }
  }, [])

  return [ref, inView]
}

export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInViewOnce()
  return (
    <div
      ref={ref}
      style={{ "--reveal-delay": `${delay}s` }}
      className={`reveal-wrap ${inView ? "reveal-in" : "reveal-ready"} ${className}`}
    >
      {children}
    </div>
  )
}

export function Tag({ children, className = "" }) {
  return (
    <span
      className={`mono inline-flex items-center rounded-[6px] border border-line bg-elevated px-2.5 py-1 text-xs text-ink-2 ${className}`}
    >
      {children}
    </span>
  )
}

export function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  )
}
