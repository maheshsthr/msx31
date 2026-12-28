export const stackGroups = [
  {
    id: "languages",
    label: "Programming languages",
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
    label: "Web and database",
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
    label: "Operating systems",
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
  "Working knowledge": "text-positive",
  "College-level": "text-muted",
}
