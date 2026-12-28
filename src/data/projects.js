export const projects = [
  {
    id: "mfgx31",
    name: "MFGx31",
    tagline: "Manufacturing Management System",
    overview:
      "Multi-organization web application for managing a manufacturer's departments and resources.",
    tech: ["React", "Express", "Supabase (PostgreSQL)"],
    features: [
      "Admin and department-head roles, and employee, machinery and resource management.",
      "Approval workflow for transfer requests between departments; reviewed and tested AI-generated code.",
    ],
    github: "https://github.com/maheshsthr/mfgx31",
    live: "https://mfgx31.vercel.app",
  },
  {
    id: "deadline-guardian",
    name: "Deadline Guardian AI",
    tagline: "AI-Powered Task Manager",
    overview: "Task management application that flags deadline risk and suggests action plans.",
    tech: ["React", "Express", "MongoDB Atlas", "Groq API (Llama 3.3)"],
    features: [
      "Worked on integrating AI task analysis, which produces risk scores and day-by-day action plans.",
      "Application includes JWT authentication, password hashing and an AI chat assistant.",
    ],
    github: "https://github.com/maheshsthr/deadline-guardian",
    live: "https://ms-deadlineguardian.vercel.app",
  },
  {
    id: "nexcampus",
    name: "NexCAMPUS",
    tagline: "Campus Management Platform",
    overview: "Web platform that brings campus information and student services together.",
    tech: ["React", "Express", "MongoDB Atlas"],
    features: [
      "Worked on campus modules and integrations, including notices, events and student-facing features.",
      "Application includes complaints, lost-and-found and study material modules with role-based access.",
    ],
    github: "https://github.com/maheshsthr/NexCAMPUS",
    live: "https://nexcampus-31.vercel.app",
  },
  {
    id: "x31desk",
    name: "x31Desk",
    tagline: "Desktop Productivity Workspace",
    overview: "Workspace for organizing notes, tasks and code snippets on one device.",
    tech: ["React", "TypeScript", "Electron", "SQLite"],
    features: [
      "Worked on a desktop workspace with search and archive; the desktop build stores data locally in SQLite.",
    ],
    github: "https://github.com/maheshsthr/x31desk",
    live: "https://x31desk.vercel.app",
  },
]

export const featuredProject = {
  name: "MFGx31 — Manufacturing Management System",
  tagline:
    "Multi-organization web application for managing a manufacturer's departments and resources.",
  stack: ["React", "Express", "Supabase (PostgreSQL)"],
  github: "https://github.com/maheshsthr/mfgx31",
  live: "https://mfgx31.vercel.app",
  architectureFlow: [
    { label: "React", detail: "Frontend of the multi-organization web application." },
    { label: "Express", detail: "Server-side application for departments and resources." },
    { label: "Supabase (PostgreSQL)", detail: "Database backing the application's data." },
  ],
  sections: {
    overview: {
      title: "Overview",
      body: "Multi-organization web application for managing a manufacturer's departments and resources.",
    },
    tech: {
      title: "Tech",
      body: "React, Express, Supabase (PostgreSQL).",
    },
    roles: {
      title: "Roles and management",
      body: "Includes admin and department-head roles, along with employee, machinery and resource management.",
    },
    workflow: {
      title: "Approval workflow",
      body: "Includes an approval workflow for transfer requests between departments.",
    },
    aiAssistance: {
      title: "AI assistance",
      body: "Reviewed and tested AI-generated code.",
    },
  },
}
