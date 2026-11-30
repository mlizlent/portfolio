const projects = [
  {
    slug: "efpitch",
    name: "EF Pitch",
    tagline:
      "UI/UX design for a platform where football tournaments are created, managed, and shared.",
    tags: ["UI/UX", "Figma", "React"],
    live: "https://efpitch.com",
    body: [
      "I designed the end-to-end user experience for a platform that lets organizers create, manage, and share football tournaments from setup to matchday.",
      "The core flow starts with tournament creation: setting format, teams, venues, and scheduling rules. From there, organizers manage brackets, track results, and publish updates for players and fans to follow in real time.",
      "The interface keeps complex tournament data readable at every level, from the admin dashboard to the public-facing tournament page, using clear hierarchy, consistent spacing, and an interaction model that reduces cognitive load.",
      "I treated the design as a system rather than a collection of screens: tokens, components, and responsive behavior are all consistent so the experience holds across desktop, tablet, and mobile.",
    ],
  },
  {
    slug: "selah",
    name: "Selah",
    tagline:
      "A full-stack web application integrating LLM-powered features with Express.js, PostgreSQL, and React/Vite.",
    tags: ["Express.js", "PostgreSQL", "React", "Vite", "LLM"],
    live: "https://selah-5npb.onrender.com",
    body: [
      "A full-stack application built with Express.js and PostgreSQL on the backend, and React with Vite on the frontend, delivering a responsive and performant user experience.",
      "LLM integration is woven into the core experience, the app connects to language models to generate, summarize, or assist with content in real time, rather than treating AI as an afterthought.",
      "The backend handles authentication, data persistence, and LLM API orchestration, while the frontend manages state, streaming responses, and a polished interface that keeps interactions snappy.",
      "Deployed on Render with a live URL, the project demonstrates end-to-end capability across the full stack and the practical application of LLMs in a production web app.",
    ],
  },
  {
    slug: "regenfeed",
    name: "RegenFeed",
    tagline:
      "A full-stack web application built with Go/Buffalo, Svelte, and PostgreSQL, from backend to UI/UX design.",
    tags: ["Go", "Buffalo", "Svelte", "PostgreSQL", "UI/UX"],
    live: "https://regenfeed.onrender.com",
    body: [
      "I owned the full stack end to end, backend services with Go and the Buffalo framework, a reactive frontend with Svelte, and a PostgreSQL data layer tying everything together.",
      "The backend handles routing, business logic, and database interactions, while the frontend delivers a fast, component-driven interface with Svelte's reactivity model.",
      "I also designed the UI/UX from scratch, mapping user flows, wireframing screens, and building a visual system that keeps the experience intuitive across desktop and mobile.",
      "Deployed live on Render, the project reflects a complete product build: backend, frontend, database, payment integration, and design, all delivered by me.",
    ],
  },
  {
    slug: "repan",
    name: "RePAN",
    tagline:
      "A repository analyzer that inspects codebases, surfaces insights, and helps developers understand project structure and health.",
    tags: ["Full-Stack", "AI/ML", "Docker"],
    live: "https://repan.onrender.com",
    body: [
      "RePAN takes a GitHub repository URL and breaks it down into code, docs, issues, commits, and pull requests, then produces a quality score for the repo as a whole.",
      "Repos can be tracked over time so the quality trend is visible across analyses, and results can be compared against other repos on a shared leaderboard. Branch-level analysis, JSON/PDF export, and report sharing are all built in.",
      "The project is live and deployed, and is the flagship piece of the portfolio, a tool built for developers, by a developer, to make repository health legible at a glance.",
    ],
  },
  {
    slug: "zone01",
    name: "Zone01 Kisumu",
    tagline:
      "SEO and QA work on the Zone01 Kisumu website, improving search visibility and quality assurance.",
    tags: ["SEO", "QA", "Web"],
    live: "https://www.zone01kisumu.ke/",
    body: [
      "Performed SEO optimization on the Zone01 Kisumu website to improve search engine visibility and rankings.",
      "Led quality assurance efforts, testing the site across devices and browsers to catch bugs and ensure a consistent user experience.",
      "Worked on content structure, metadata, and performance improvements so the site ranks better and loads faster.",
      "Collaborated with the team to ship a polished, production-ready website for the Kisumu campus.",
    ],
  },
  {
    slug: "chiro",
    name: "Chiro",
    tagline:
      "An ecommerce platform for online shopping across Western Kenya.",
    tags: ["Ecommerce", "Next.js", "PostgreSQL"],
    live: null,
    body: [
      "An online shopping app built for Western Kenya, connecting buyers with local sellers and vendors.",
      "End-to-end ecommerce experience: product browsing, cart, checkout, and order tracking.",
      "Built with Next.js on the frontend and PostgreSQL on the backend, supporting payments and inventory management.",
      "Designed to serve the Western Kenya region with a localized, accessible shopping experience.",
    ],
  },
  {
    slug: "civicvote",
    name: "CivicVote",
    tagline:
      "A voters companion app — UI/UX design to help citizens navigate elections and make informed choices.",
    tags: ["UI/UX", "Figma", "Design"],
    live: null,
    body: [
      "Designed the UI/UX for CivicVote, a voters companion app that helps citizens navigate elections and make informed choices.",
      "Mapped user flows, wireframed screens, and built a visual system focused on clarity and accessibility.",
      "Created an intuitive interface for browsing candidates, understanding ballots, and accessing voting information.",
      "Delivered high-fidelity designs and a component library ready for development handoff.",
    ],
  },
  {
    slug: "micro-influencer",
    name: "Micro Influencer",
    tagline:
      "A platform connecting business brands with influencers for business campaigns.",
    tags: ["Next.js", "Frontend", "Influencer Marketing"],
    live: "https://micro-influencer-web.fly.dev/",
    body: [
      "Built the frontend for a micro-influencer platform where business brands connect with influencers to run campaigns.",
      "Designed and implemented brand and influencer onboarding flows, campaign discovery, and collaboration dashboards.",
      "Built with Next.js for a fast, responsive, and SEO-friendly user experience.",
      "Enabled brands to find, vet, and partner with influencers while giving influencers a clean way to manage campaigns and earnings.",
    ],
  },
  {
    slug: "guidely",
    name: "Guidely",
    tagline:
      "A RAG (Retrieval-Augmented Generation) system for intelligent document search and Q&A.",
    tags: ["Python", "React", "RAG", "AI/ML"],
    live: "https://github.com/mlizlent/guidely",
    body: [
      "Built Guidely, a RAG system that retrieves relevant context from documents and generates accurate answers using an LLM.",
      "Python backend handles document ingestion, embedding generation, vector storage, and retrieval pipelines.",
      "React frontend provides a clean interface for uploading documents, querying the knowledge base, and viewing sourced answers.",
      "Designed for accurate, citation-backed responses so users can trace answers back to the original documents.",
    ],
  },
  {
    slug: "crownpath",
    name: "CrownPath",
    tagline:
      "A mentorship platform connecting mentees with mentors and enabling structured mentorship requests.",
    tags: ["Go", "React", "PostgreSQL", "Docker"],
    live: "https://mentorship-h3wi.onrender.com/",
    body: [
      "CrownPath is a mentorship platform that helps mentees discover mentors and request meaningful mentorship relationships through a clear, structured experience.",
      "The backend is built with Go and exposes the services needed for mentor profiles, mentee discovery, mentorship requests, and relationship management. PostgreSQL provides reliable persistence for users and application data.",
      "A React frontend gives users an accessible interface for browsing mentors, understanding their expertise, submitting requests, and tracking mentorship interactions from one place.",
      "The application is containerized with Docker and deployed on Render, demonstrating a complete full-stack build across the frontend, API, database, and production hosting environment.",
    ],
  },
];

export default projects;
