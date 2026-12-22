export const stackGroups = [
  {
    id: "languages",
    label: "Programming Languages",
    items: [
      { name: "Python", tag: "Working knowledge" },
      { name: "JavaScript", tag: "Working knowledge" },
      { name: "PHP", tag: "Working knowledge" },
      { name: "C", tag: "College-level" },
      { name: "Java", tag: "College-level" },
    ],
  },
  {
    id: "web-database",
    label: "Web and Database",
    items: [
      { name: "HTML", tag: "Working knowledge" },
      { name: "CSS", tag: "Working knowledge" },
      { name: "SQL", tag: "Working knowledge" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "AI coding tools" },
    ],
  },
  {
    id: "os",
    label: "Operating Systems",
    items: [{ name: "Linux" }, { name: "Windows" }],
  },
  {
    id: "productivity",
    label: "Productivity",
    items: [
      { name: "Microsoft Word" },
      { name: "Excel" },
      { name: "PowerPoint" },
    ],
  },
]

export const tagStyles = {
  "Working knowledge": "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  "College-level": "border-amber-400/30 bg-amber-400/10 text-amber-300",
}
