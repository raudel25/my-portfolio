export const cvLinks = [
  { label: "CV (EN)", url: "https://raudel25.github.io/my-cv/document.pdf" },
  { label: "CV (ES)", url: "https://raudel25.github.io/my-cv/document-es.pdf" },
];

export const email = "raudel.gmolina@gmail.com";

export const phone = "+53 59253662";

export const socials = [
  {
    name: "GitHub",
    handle: "raudel25",
    url: "https://github.com/raudel25",
    icon: "github",
  },
  {
    name: "LinkedIn",
    handle: "raudel25",
    url: "https://www.linkedin.com/in/raudel25/",
    icon: "linkedin",
  },
  {
    name: "Codeforces",
    handle: "raudel25",
    url: "https://codeforces.com/profile/raudel25",
    icon: "codeforces",
  },
];

export const projects = [
  {
    title: "Travel Agency",
    stack: ["React", "TypeScript", "Ant Design", ".NET", "PostgreSQL", "OData", "Stripe"],
    description:
      "Marketplace where travel agencies publish hotel, flight and excursion offers, bundle them into packages and sell them online with Stripe or at the counter. Reserves lock offers in the database so the last places are never oversold, plus dashboards and CSV/Excel exports. React and TypeScript client on an ASP.NET Core (.NET 10) API with OData over PostgreSQL, with integration tests on Testcontainers.",
    image: "projects/TravelAgency.webp",
    sourceUrl: "https://github.com/ARJ-Code/Travel-Agency",
    liveUrl: "https://travel-agency-client.onrender.com/",
  },
  {
    title: "Rusty HULK",
    stack: ["Rust", "Compilers", "ARM64", "x86-64"],
    description:
      "Compiler for HULK, the teaching language of MatCom. Type inference, an intermediate representation, MIPS32 and native ARM64/x86-64 code generation, a garbage collector and a language server.",
    image: "projects/rusty-hulk.webp",
    sourceUrl: "https://github.com/raudel25/rusty-hulk",
    liveUrl: "https://github.com/raudel25/rusty-hulk/releases",
    liveLabel: "Releases",
  },
  {
    title: "Chess",
    stack: ["Rust", "egui", "Flutter", "flutter_rust_bridge"],
    description:
      "Chess with MiniMax (alpha-beta, PVS, transposition table) and Monte Carlo tree search engines, plus Stockfish over UCI. Desktop app in egui and an iOS and Android app in Flutter that runs the same Rust engines through flutter_rust_bridge. Rust port of my earlier Python version.",
    image: "projects/chess-rs.webp",
    sourceUrl: "https://github.com/raudel25/chess-rs",
    liveUrl: "https://github.com/raudel25/chess-rs/releases",
    liveLabel: "Releases",
  },
  {
    title: "Expression",
    stack: ["C#", "WebAssembly", "React", "TypeScript"],
    description:
      "Parses math expressions, differentiates them, expands Taylor series and plots them. Evaluates with BigNum, my own arbitrary-precision library in C#, compiled to WebAssembly so it all runs in the browser.",
    image: "projects/Expression.webp",
    sourceUrl: "https://github.com/raudel25/Expression",
    liveUrl: "https://raudel25-expression.vercel.app/",
  },
  {
    title: "Matcom Social",
    stack: ["React", "Material UI", "Go", "PostgreSQL"],
    description:
      "Social network with profiles, posts and followers, backed by a Go API.",
    image: "projects/social-network.webp",
    sourceUrl: "https://github.com/raudel25/social-network",
    liveUrl: "https://social-network-client-6f8h.onrender.com",
  },
  {
    title: "Undergraduate Thesis",
    stack: ["Formal languages", "Complexity theory", "SAT"],
    description:
      "An approximation to the language of all satisfiable Boolean formulas. Links SAT with formal language theory and shows that Range Concatenation Grammars capture all NP problems.",
    image: "projects/thesis.webp",
  },
  {
    title: "devclean",
    stack: ["Rust", "CLI", "rayon", "TOML"],
    description:
      "CLI that reclaims disk space from developer projects and Xcode on macOS and Linux. Deletes only what git ignores and the toolchain regenerates, at three levels (caches, build output, dependencies), across 19 built-in toolchains defined in TOML and extensible per user or project.",
    image: "projects/devclean.webp",
    sourceUrl: "https://github.com/raudel25/devclean-rs",
    liveUrl: "https://github.com/raudel25/devclean-rs/releases",
    liveLabel: "Releases",
  },
  {
    title: "Cinemapedia",
    stack: ["Flutter", "Dart"],
    description:
      "Mobile client for The Movie Database that shows what's playing in theaters.",
    image: "projects/Cinemapedia.webp",
    sourceUrl: "https://github.com/raudel25/cinemapedia_app",
    liveUrl: "https://github.com/raudel25/cinemapedia_app/releases",
    liveLabel: "Releases",
  },
  {
    title: "Teslo Shop",
    stack: ["React", "Next.js", "Tailwind CSS", "PostgreSQL"],
    description: "Clothing e-commerce store built with Next.js.",
    image: "projects/teslo-shop.webp",
    sourceUrl: "https://github.com/raudel25/teslo-shop",
    liveUrl: "https://teslo-shop-phi.vercel.app/",
  },
];

// Grouped by company like LinkedIn, most recent first.
// Dates are "MM/YYYY" or "Present".
export const experience = [
  {
    company: "biZne",
    image: "bizne.jpg",
    roles: [
      {
        title: "Senior Software Engineer, Mobile & Web",
        dates: ["06/2026", "Present"],
        location: "Mexico City, Mexico (Remote)",
        description:
          "I build scalable mobile and web interfaces with Flutter, Dart and modern web frameworks, delivering core features end to end, from UI implementation to state management and performance. I build web apps with Next.js following a Backend for Frontend (BFF) architecture and integrate them into the mobile apps through a native shell. I use AI agents and AI-driven workflows to speed up development and refactoring while keeping code quality and testability high.",
        skills: ["Dart", "Flutter", "GetX", "Next.js", "BFF", "AI-assisted development"],
      },
      {
        title: "Mobile Developer",
        dates: ["09/2025", "05/2026"],
        location: "Mexico City, Mexico (Remote)",
        description:
          "I built features for the biZne mobile app with Flutter and Dart, from UI implementation to state management with GetX.",
        skills: ["Dart", "Flutter", "GetX"],
      },
    ],
  },
  {
    company: "University of Havana",
    image: "uh_logo.jpg",
    roles: [
      {
        title: "Professor of Data Structures and Algorithms",
        dates: ["03/2025", "Present"],
        location: "Havana, Cuba",
        description: "I teach the Data Structures and Algorithms course.",
        skills: ["Data Structures and Algorithms", "Competitive Programming"],
      },
      {
        title: "Student Assistant",
        dates: ["04/2022", "03/2025"],
        location: "Havana, Cuba",
        description:
          "Teaching assistant for the Algebra and Data Structures and Algorithms courses during my degree.",
        skills: ["Algebra", "Data Structures and Algorithms"],
      },
    ],
  },
  {
    company: "jobs2live",
    image: "./jobs2live_logo.jpg",
    roles: [
      {
        title: "Full Stack Developer",
        dates: ["09/2023", "09/2025"],
        location: "Madrid, Spain (Remote)",
        description:
          "I helped build the company platform from the ground up, modeling the domain and structuring the website. I designed an N-layer architecture with the CQRS pattern and automated code generation for entity models, designed the PostgreSQL data model and built the React UI with Antd. I also built LinkedIn scrapers and bots that automate interaction with the website.",
        skills: [
          "TypeScript",
          "React",
          "Antd",
          "Next.js",
          "C#",
          ".NET",
          "PostgreSQL",
          "OData",
          "Playwright",
          "Nodriver",
          "Web Scraping",
        ],
      },
    ],
  },
  {
    company: "Business Seed",
    image: "business_seed_logo.jpg",
    roles: [
      {
        title: "Mobile Developer",
        dates: ["02/2024", "12/2024"],
        location: "Mexico City, Mexico (Remote)",
        description:
          "I built hybrid Android and iOS apps from scratch and integrated them with REST APIs, shipping MVPs in short timeframes. I implemented push notifications, location, Google Maps, camera, QR scanning and local controllers for the Android client of the collection machine, applying Clean Architecture, design patterns and SOLID principles. Apps: user, collector and machine apps for the Loop project, and a delivery app for the El Navegante project.",
        skills: ["Dart", "Flutter", "GetX"],
      },
    ],
  },
];

export const education = [
  {
    company: "University of Havana",
    image: "uh_logo.jpg",
    roles: [
      {
        title: "Bachelor's degree in Computer Science",
        dates: ["11/2021", "03/2025"],
        location: "Havana, Cuba",
        description:
          "Graduated Summa Cum Laude, with a focus on programming, algorithms and mathematics.",
        skills: [
          "Programming",
          "Algebra",
          "Data Structures",
          "Algorithms",
          "Databases",
          "Distributed systems",
        ],
      },
    ],
  },
];

const icon = (id) => `https://skillicons.dev/icons?i=${id}`;

export const skillGroups = [
  {
    name: "Languages",
    skills: [
      { text: "C#", icon: icon("cs") },
      { text: "TypeScript", icon: icon("ts") },
      { text: "JavaScript", icon: icon("js") },
      { text: "Dart", icon: icon("dart") },
      { text: "Python", icon: icon("python") },
      { text: "Go", icon: icon("go") },
      { text: "C++", icon: icon("cpp") },
      { text: "C", icon: icon("c") },
      { text: "Rust", icon: icon("rust") },
    ],
  },
  {
    name: "Frontend and mobile",
    skills: [
      { text: "React", icon: icon("react") },
      { text: "Next.js", icon: icon("next") },
      { text: "Redux", icon: icon("redux") },
      { text: "Flutter", icon: icon("flutter") },
      { text: "Tailwind CSS", icon: icon("tailwind") },
      { text: "SASS", icon: icon("sass") },
      { text: "HTML", icon: icon("html") },
      { text: "CSS", icon: icon("css") },
    ],
  },
  {
    name: "Backend and data",
    skills: [
      { text: ".NET", icon: icon("dotnet") },
      { text: "PostgreSQL", icon: icon("postgresql") },
      { text: "MySQL", icon: icon("mysql") },
      { text: "Supabase", icon: icon("supabase") },
    ],
  },
  {
    name: "AI-assisted development",
    skills: [
      { text: "Claude Code", icon: "skills/claude-code.svg" },
      { text: "AI agent orchestration", icon: "skills/ai-agents.svg" },
      { text: "Spec-driven development", icon: "skills/spec-driven.svg" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { text: "Git", icon: icon("git") },
      { text: "GitHub", icon: icon("github") },
      { text: "Docker", icon: icon("docker") },
      { text: "Linux", icon: icon("linux") },
      { text: "LaTeX", icon: icon("latex") },
    ],
  },
];

// Most recent first; year is null when unknown.
export const achievements = [
  {
    year: "2025",
    title: "Summa Cum Laude",
    event: "Bachelor's degree, also awarded the Scientific Merit Award",
  },
  {
    year: "2023",
    title: "Silver medal",
    event: "ICPC Caribbean Finals",
  },
  {
    year: "2022",
    title: "12th place",
    event: "ICPC Caribbean Finals",
  },
  {
    year: "2021",
    title: "10th place",
    event: "ICPC Caribbean Finals",
  },
  {
    year: null,
    title: "National pre-selection team (2 years)",
    event: "Mathematical Olympiad",
  },
];
