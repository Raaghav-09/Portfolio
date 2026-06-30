// ============================================================
//  PORTFOLIO CONFIG — edit this ONE file to update your site.
//  No other file needs to be touched for personal information.
// ============================================================

export const portfolio = {
  // ── Personal ─────────────────────────────────────────────
  personal: {
    name: "Raghav Mahajan",
    /** Used in the navbar logo / initials badge */
    initials: "RM",
    /** Rotating titles shown under your name in Hero */
    titles: [
      "Software Engineer",
      "Competitive Programmer",
      "Full Stack Developer",
    ],
    tagline:
      "Final Year CSE Undergrad @NIT Raipur . Building scalable systems, solving complex problems, and crafting exceptional digital experiences.",
    email: "raghavmahajan.dev@gmail.com",
    location: "Bengaluru, India",
    resumeUrl: "https://example.com/resume.pdf",
    /** Text inside the availability badge in the Hero section */
    availabilityText: "Available for Full-Time Opportunities",
  },

  // ── Social Links ──────────────────────────────────────────
  // Leave a field as "" to hide that icon in the Footer/Contact.
  socials: {
    github: "https://github.com/Raaghav-09",
    linkedin: "https://www.linkedin.com/in/raaghav09/",
    twitter: "",
  },

  // ── Coding Profiles ───────────────────────────────────────
  codingProfiles: {
    leetcode: {
      handle: "_raaghav_09",
      url: "https://leetcode.com/u/_raaghav_09/",
      stats: {
        problemsSolved: "1100+",
        contestRating: "2,149",
        Badge : "Guardian",
      },
    },
    codeforces: {
      handle: "_raaghav_09",
      url: "https://codeforces.com/profile/_raaghav_09",
      stats: {
        currentRating: "1,643",
        maxRating: "1,643",
        rank: "Expert",
      },
    },
    codechef: {
      handle: "peakyblinder3",
      url: "https://www.codechef.com/users/peakyblinder3",
      stats: {
        rating: "1820",
        stars: "4★",
        division: "Div 2",
      },
    },
  },

  // ── Projects ──────────────────────────────────────────────
  projects: [
    {
      title: "TradeNexus",
      description:
        "A low-latency collaborative editing platform handling 10k concurrent sessions. Built on a custom CRDT engine with WebSocket fan-out and Redis-backed presence.",
      techStack: ["TypeScript", "Node.js", "WebSockets", "Redis", "PostgreSQL"],
      githubUrl: "https://github.com/Raaghav-09/TradeNexus",
      liveUrl: "https://nimbus.example.com",
    },
    {
      title: "Synapse",
      description:
        "An event analytics pipeline ingesting 50M events/day. Stream processing with Kafka, columnar storage, and a fast dashboard with sub-second query times.",
      techStack: ["Go", "Kafka", "ClickHouse", "React", "Docker"],
      githubUrl: "https://github.com/Raaghav-09/Synapse",
      liveUrl: "",
    },
    {
      title: "CF-Profiler",
      description:
        "A toolkit for debugging distributed systems — visualizes traces, replays requests, and surfaces anomalies. Used internally to cut incident resolution time in half.",
      techStack: ["React", "TypeScript", "Rust", "WASM", "OpenTelemetry"],
      githubUrl: "https://github.com/Raaghav-09/CF-Profiler",
      liveUrl: "https://atlas.example.com",
    },
  ],

  // ── Skills ────────────────────────────────────────────────
  skills: [
    "C++",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "React",
    "Node.js",
    "Express",
    "PostgreSQL",
    "MongoDB",
    "Git",
  ],

  // ── About ─────────────────────────────────────────────────
  about: {
    /** Each string is a separate paragraph */
    bio: [
      "I'm a software engineer who loves the intersection of beautiful interfaces and the gritty backend systems that power them. Over the past five years I've shipped products at scale — payments, realtime collaboration, and developer tooling.",
      "I'm equally at home writing competitive C++, optimizing a Postgres query, or polishing a hover animation. I believe the craft is in the details, and I obsess over them.",
      "Outside of work I compete on Codeforces, write about systems design, and mentor engineers breaking into the industry.",
    ],
  },

  // ── Contact Form ─────────────────────────────────────────
  // Get a free endpoint at https://formspree.io — leave blank to simulate submissions in dev.
  contact: {
    formEndpoint: "raghavmahajan.dev@gmail.com",
  },

  // ── Navigation ────────────────────────────────────────────
  // Used by both Navbar and Footer. Edit here, updates everywhere.
  navigation: [
    { id: "home", label: "Home" },
    { id: "profiles", label: "Profiles" },
    { id: "projects", label: "Projects" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],

  // ── Site Metadata ─────────────────────────────────────────
  site: {
    title: "Raghav Mahajan — Portfolio",
    description:
      "Building scalable systems, solving complex problems, and crafting exceptional digital experiences.",
    siteUrl: "https://raghavmahajan.dev",
    /** Path to your Open Graph / social preview image */
    ogImage: "",
  },

  // ── Section Copy ──────────────────────────────────────────
  // Edit section headings, eyebrows, and descriptions here.
  sections: {
    hero: {
      primaryCta: "View Projects",
      secondaryCta: "Download Resume",
      scrollHint: "scroll to explore",
    },
    profiles: {
      eyebrow: "Coding Profiles",
      title: "Where I sharpen the craft",
      description:
        "Consistent practice across the major competitive platforms — algorithms, data structures, and contest performance.",
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Projects I'm proud of",
      description:
        "A small set of recent builds spanning realtime systems, data pipelines, and developer tooling.",
    },
    about: {
      eyebrow: "About",
      title: "A bit about me",
      skillsLabel: "Stack & Tools",
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Let's build something exceptional",
      description:
        "Have a project in mind or just want to say hi? My inbox is always open.",
      reachMeLabel: "Reach me",
    },
  },
} as const;

export type Portfolio = typeof portfolio;
