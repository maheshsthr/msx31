const knowledge = [
  {
    keywords: ["technolog", "stack", "use", "tools", "skills", "language", "programming"],
    answer:
      "Per his resume: working knowledge of HTML, CSS, JavaScript, Python, PHP and SQL, plus college-level programming experience in C and Java. Tools: Git, GitHub, VS Code and AI coding tools. OS: Linux and Windows. Productivity: Microsoft Word, Excel and PowerPoint.",
  },
  {
    keywords: ["database", "data", "postgres", "postgresql", "sql", "mongo", "mongodb", "sqlite", "supabase"],
    answer:
      "Databases in his projects: Supabase (PostgreSQL) in MFGx31, MongoDB Atlas in Deadline Guardian AI and NexCAMPUS, and SQLite (local desktop storage) in x31Desk. He also lists SQL under Web and Database in his skills.",
  },
  {
    keywords: ["ai", "agent", "agents", "prompt", "vibe", "generative", "llm", "groq", "llama", "assisted"],
    answer:
      "He has built multiple software projects using AI-assisted development tools. Resume highlights: reviewed and tested AI-generated code in MFGx31, and integrated AI task analysis with Groq API (Llama 3.3) producing risk scores, day-by-day action plans and an AI chat assistant in Deadline Guardian AI.",
  },
  {
    keywords: ["project", "projects", "built", "build", "made", "mfgx31", "deadline", "guardian", "nexcampus", "x31desk"],
    answer:
      "Projects (built with AI assistance): 1) MFGx31 — Manufacturing Management System (React, Express, Supabase/PostgreSQL; mfgx31.vercel.app). 2) Deadline Guardian AI — AI-Powered Task Manager (React, Express, MongoDB Atlas, Groq API/Llama 3.3; ms-deadlineguardian.vercel.app). 3) NexCAMPUS — Campus Management Platform (React, Express, MongoDB Atlas; nexcampus-31.vercel.app). 4) x31Desk — Desktop Productivity Workspace (React, TypeScript, Electron, SQLite; x31desk.vercel.app).",
  },
  {
    keywords: ["mfgx31", "manufacturing", "department", "approval"],
    answer:
      "MFGx31 is a multi-organization web application for managing a manufacturer's departments and resources, built with React, Express and Supabase (PostgreSQL). It includes admin and department-head roles, employee, machinery and resource management, and an approval workflow for transfer requests between departments. He reviewed and tested AI-generated code.",
  },
  {
    keywords: ["deadline", "guardian", "task", "risk"],
    answer:
      "Deadline Guardian AI is an AI-powered task manager built with React, Express, MongoDB Atlas and Groq API (Llama 3.3). He worked on integrating AI task analysis that produces risk scores and day-by-day action plans. The app includes JWT authentication, password hashing and an AI chat assistant.",
  },
  {
    keywords: ["nexcampus", "campus"],
    answer:
      "NexCAMPUS is a campus management platform built with React, Express and MongoDB Atlas. He worked on campus modules and integrations including notices, events and student-facing features, plus complaints, lost-and-found and study material modules with role-based access.",
  },
  {
    keywords: ["x31desk", "desktop", "electron", "sqlite", "productivity"],
    answer:
      "x31Desk is a desktop productivity workspace built with React, TypeScript, Electron and SQLite for organizing notes, tasks and code snippets on one device. It has search and archive, and the desktop build stores data locally in SQLite.",
  },
  {
    keywords: ["auth", "authentication", "jwt", "hash", "password", "role"],
    answer:
      "JWT authentication and password hashing are part of Deadline Guardian AI. Role-based access is part of NexCAMPUS. Admin and department-head roles are part of MFGx31.",
  },
  {
    keywords: ["hackathon", "hackathons", "odoo", "finalist", "achievement", "award"],
    answer:
      "Finalist at Odoo Hackathon 2026.",
  },
  {
    keywords: ["education", "college", "university", "bsc", "bachelor", "degree", "school", "class xii", "class x", "marks", "percentage", "gujarat university"],
    answer:
      "Bachelor of Science (Computer Applications), 2024 – Expected 2027, at L J College of Computer Applications, Gujarat University.",
  },
  {
    keywords: ["languages", "english", "hindi", "speak"],
    answer:
      "Languages: English, Hindi.",
  },
  {
    keywords: ["github", "code", "repo", "repository", "open source"],
    answer:
      "GitHub: github.com/maheshsthr. Project repositories include mfgx31, deadline-guardian, NexCAMPUS and x31desk.",
  },
  {
    keywords: ["contact", "email", "phone", "reach", "hire", "linkedin", "resume"],
    answer:
      "Email: msx31.mahesh@gmail.com. Phone: +91 9820413940. LinkedIn: linkedin.com/in/msx31. GitHub: github.com/maheshsthr. Portfolio: msx31.vercel.app. The resume is available on the site as resume-mahesh.pdf.",
  },
  {
    keywords: ["location", "where", "live", "ahmedabad", "gujarat", "india"],
    answer:
      "Mahesh is based in Ahmedabad, Gujarat, India.",
  },
  {
    keywords: ["hello", "hi", "hey", "yo", "namaste", "who", "about", "introduce", "yourself", "mahesh", "name"],
    answer:
      "Hey! I'm Mahesh Suthar's portfolio assistant. Mahesh is a Software Developer and Computer Applications student. Ask me about his skills, projects, education, hackathon achievement or contact details — all answered from his resume.",
  },
]

export function findAnswer(question) {
  const text = ` ${question.toLowerCase()} `

  const scored = knowledge
    .map((k) => {
      let score = 0
      for (const word of k.keywords) if (text.includes(word)) score += 1
      return { k, score }
    })
    .sort((a, b) => b.score - a.score)

  if (scored[0].score > 0) return scored[0].k.answer

  return (
    "That isn't in the resume. I can answer about: technical skills, projects, databases, AI-assisted development, hackathon achievement, education, languages or contact info — e.g. 'What projects has he built?' or pick a suggestion below."
  )
}
