import { useCallback, useEffect, useState } from "react"
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import About from "./components/About.jsx"
import BackendStack from "./components/BackendStack.jsx"
import AIWorkflow from "./components/AIWorkflow.jsx"
import Projects from "./components/Projects.jsx"
import FeaturedProject from "./components/FeaturedProject.jsx"
import Hackathons from "./components/Hackathons.jsx"
import Education from "./components/Education.jsx"
import GitHubSection from "./components/GitHubSection.jsx"
import PortfolioAssistant from "./components/PortfolioAssistant.jsx"
import Contact from "./components/Contact.jsx"
import Footer from "./components/Footer.jsx"
import CommandPalette from "./components/CommandPalette.jsx"

function getInitialTheme() {
  if (typeof document !== "undefined") {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark"
  }
  return "dark"
}

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)
  const openPalette = useCallback(() => setPaletteOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])
  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === "light" ? "dark" : "light")),
    []
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("theme", theme)
    } catch {
      // Ignore storage errors (e.g. private browsing)
    }
  }, [theme])

  return (
    <div className="min-h-screen overflow-x-hidden bg-bg text-ink transition-colors duration-200">
      <Navbar onOpenPalette={openPalette} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero
          onExplore={() =>
            document
              .querySelector("#projects")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        />
        <About />
        <BackendStack />
        <AIWorkflow />
        <Projects />
        <FeaturedProject />
        <Hackathons />
        <Education />
        <GitHubSection />
        <PortfolioAssistant />
        <Contact />
      </main>
      <Footer />
      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  )
}

export default App
