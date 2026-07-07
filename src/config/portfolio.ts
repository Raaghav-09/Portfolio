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
      "Final Year CSE Undergrad @ NIT Raipur. Building scalable systems, solving complex problems, and crafting exceptional digital experiences.",
    email: "raghavmahajan.dev@gmail.com",
    location: "Raipur , India",
    /** Any external link works (Google Drive, etc.) — for Drive, sharing must be "Anyone with the link". A file in /public (e.g. "/resume.pdf") also works. */
    resumeUrl: "https://drive.google.com/drive/folders/15AqmOF-2V-zJCo2kegcr4P8Pnq7ZEVYp",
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
        badge: "Guardian",
      },
    },
    codeforces: {
      handle: "_raaghav_09",
      url: "https://codeforces.com/profile/_raaghav_09",
      stats: {
        problemsSolved: "750+",
        maxRating: "1,643",
        rank: "Expert",
      },
    },
    codechef: {
      handle: "peakyblinder3",
      url: "https://www.codechef.com/users/peakyblinder3",
      stats: {
        rating: "1700",
        stars: "3★",
        division: "Div 2",
      },
    },
  },

  // ── Projects ──────────────────────────────────────────────
  projects: [
    {
      title: "Synapse",
      description: "A full-stack ed-tech platform (course marketplace + LMS) with an AI-powered Course Doubt Assistant.",
      techStack: ["Node.js", "Express.js", "React", "MongoDB", "Gemini API"],
      githubUrl: "https://github.com/Raaghav-09/Synapse",
      liveUrl: "", // TODO: previous value ("nimbus.example.com") didn't match this project — add the real deployed URL
    },
    {
      title: "Paracrypt",
      description:
        "High-performance file encryption tool in C++17 that scans directories, processes files concurrently using a custom thread pool, and secures data with AES-256-GCM encryption and PBKDF2-HMAC-SHA256 key derivation.",
      techStack: ["C++17", "OpenSSL 3", "Multithreading", "CMake"],
      githubUrl: "https://github.com/Raaghav-09/ParaCrypt",
      liveUrl: "",
    },
    {
      title: "CF-Profiler",
      description:
        "Codeforces profile analyzer that visualizes rating trends, contest performance, and problem-solving statistics through an interactive dashboard.",
      techStack: ["React", "Framer Motion", "TypeScript", "Tailwind CSS", "Codeforces API"],
      githubUrl: "https://github.com/Raaghav-09/CF-Profiler",
      liveUrl: "https://cf-profiler.vercel.app/",
    },
    {
      title: "Algozen",
      description:
        "Comprehensive CP & DSA progress tracker for managing topic-wise problem sheets, tracking solved problems, and monitoring learning progress.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/Raaghav-09/PrepForge",
      liveUrl: "https://prep-forge-zeta.vercel.app/",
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
      "I'm a final-year CSE undergrad at NIT Raipur and a CP enthusiast who loves untangling complex problems, from algorithmic challenges to the gritty backend systems that power real products. I've built full-stack projects spanning ed-tech, developer tooling, and systems programming.",
      "I'm equally at home writing competitive C++, optimizing a MongoDB query, or polishing a hover animation. I believe the craft is in the details, and I obsess over them.",
      "Outside of coursework I compete on Codeforces, LeetCode, and CodeChef, and enjoy building tools for the CP community.",
    ],
  },

  // ── Contact Form ─────────────────────────────────────────
  // Accepts either a plain email address (delivered via https://formsubmit.co — the first
  // submission sends you an activation email you must confirm once) or a full endpoint URL
  // such as https://formspree.io/f/xxxxxxx. Leave blank to simulate submissions in dev.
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
    siteUrl: "", // TODO: set to your deployed site URL (e.g. https://yourname.vercel.app) — this is site metadata, not the resume link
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
        "A small set of recent builds spanning ed-tech, systems programming, and developer tooling.",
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