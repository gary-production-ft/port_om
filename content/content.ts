export interface SkillGroup {
  id: "web" | "mobile" | "ai-ml";
  title: string;
  subtitle: string;
  items: string[];
}

export interface BeyondBlock {
  id: string;
  kicker: string;
  title: string;
  body: string;
  statLabel: string;
  statPlaceholder: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const siteContent = {
  person: {
    name: "Om Devidas Pawar",
    shortName: "Om Pawar",
    handle: "gary-production-ft",
    location: "Based in Pune, India",
    tagline: "Polymath.",
    roleLine: "Full-stack, Flutter and AI/ML developer",
    email: "ompawar2897@gmail.com",
  },
  seo: {
    title: "Om Pawar | Full-stack, Flutter and AI/ML Developer",
    description:
      "Polymath. Full-stack, Flutter and AI/ML developer based in Pune, India. Building web systems, mobile apps, and applied machine learning.",
    url: "https://ompawar.dev", // TODO(Om): update with final custom domain
  },
  hero: {
    eyebrow: "Polymath.",
    name: "Om Devidas Pawar",
    role: "Full-stack, Flutter and AI/ML developer",
    pitch:
      "I don't just ship tickets—I bring product instinct, cross-stack range, and execution speed from browser to model weights.",
    location: "Based in India",
    scrollCue: "Scroll to explore",
  },
  about: {
    index: "01",
    heading: "Philosophy",
    headline: "Built across disciplines, not boxed into one.",
    paragraphs: [
      "I work across the entire surface area of modern software—from type-safe Next.js interfaces and cross-platform Flutter apps to PyTorch pipelines. Moving between stacks sharpens my judgment: frontend constraints inform API design, and model behavior shapes the product.",
      "I don't just execute specs; I question assumptions, cut unnecessary complexity, and ship things that feel sharp in the hand. Alongside web, mobile, and AI/ML, I also build with Java, Django/Flask, Firebase, and Docker when the system calls for it.",
    ],
    skillsHeading: "Core Disciplines",
    skills: [
      {
        id: "web",
        title: "Web",
        subtitle: "Interfaces & Full-Stack",
        items: [
          "React",
          "Next.js",
          "TypeScript",
          "Django / Flask",
          "Docker",
          "Java",
        ],
      },
      {
        id: "mobile",
        title: "Mobile",
        subtitle: "Cross-Platform Apps",
        items: ["Flutter", "Dart", "Firebase", "Mobile UI Architecture"],
      },
      {
        id: "ai-ml",
        title: "AI / ML",
        subtitle: "Models & Intelligent Systems",
        items: [
          "Python",
          "PyTorch",
          "TensorFlow",
          "scikit-learn",
          "OpenCV",
          "LangChain",
          "Agents",
        ],
      },
    ] satisfies SkillGroup[],
  },
  selectedWorks: {
    index: "02",
    heading: "Selected Works",
    headline: "Curated builds across web, mobile, and applied ML.",
    subcopy:
      "A focused selection from my repositories—prioritizing real-world utility, clean architecture, and direct execution.",
  },
  allRepos: {
    index: "03",
    heading: "All Repositories",
    headline: "Every public repository, indexed live.",
    subcopy:
      "Pulled directly from GitHub and categorized automatically. Filter by discipline or sort by recent activity.",
  },
  beyondCode: {
    index: "04",
    heading: "Beyond the Code",
    headline: "Discipline outside the editor.",
    intro:
      "How I train and compete shapes how I engineer: composure under pressure, pattern recognition, and showing up daily.",
    blocks: [
      {
        id: "fitness",
        kicker: "Physical Conditioning",
        title: "Built on daily discipline",
        body: "Training isn't a hobby on the side—it's the baseline. Progressive overload, recovery, and showing up when motivation dips translate directly into long-horizon engineering stamina.",
        statLabel: "Training metric",
        // TODO(Om): add real stat (e.g., weekly training split, PR, or streak)
        statPlaceholder: "Add training benchmark",
      },
      {
        id: "gaming",
        kicker: "Competitive Gaming",
        title: "Reflexes, strategy, composure",
        body: "High-level competitive play demands split-second reads, macro awareness, and zero tilt when rounds swing. That same calm decision-making carries into debugging production systems.",
        statLabel: "Competitive record",
        // TODO(Om): add real stat (e.g., peak rank, tournament placement, or title)
        statPlaceholder: "Add competitive rank",
      },
      {
        id: "consistency",
        kicker: "The Common Thread",
        title: "Consistency compounds",
        body: "Whether dialing in form at the gym, reviewing match VODs, or refactoring a training loop, the edge comes from tight feedback loops and honest self-review.",
        statLabel: "Daily habit",
        // TODO(Om): add real stat (e.g., coding/training cadence)
        statPlaceholder: "Add cadence note",
      },
    ] satisfies BeyondBlock[],
  },
  currently: {
    index: "05",
    heading: "Now",
    headline: "And still working on plenty more.",
    building: {
      label: "Currently Building",
      name: "Smriti Saathi",
      description:
        "An active product build focused on thoughtful, dependable user workflows—iterating in public and shipping fast.",
      href: "https://smritisathi90.netlify.app",
      cta: "Visit Smriti Saathi",
    },
    learning: {
      label: "Currently Learning",
      topics: ["LangChain", "Autonomous Agents", "Tool-Use Orchestration"],
      description:
        "Deepening my work in LLM agent architectures—moving from single-prompt wrappers to reliable, observable multi-step reasoning loops.",
    },
  },
  contact: {
    index: "06",
    heading: "Get in Touch",
    headline: "Let's build something sharp.",
    subcopy:
      "Open to full-stack, Flutter, and AI/ML engineering roles, ambitious product collaborations, and technical conversations.",
    links: [
      {
        label: "GitHub",
        handle: "@gary-production-ft",
        href: "https://github.com/gary-production-ft",
      },
      {
        label: "LinkedIn",
        handle: "Om Pawar",
        href: "https://www.linkedin.com/in/om-pawar-b6337b320",
      },
      {
        label: "Kaggle",
        handle: "@ompawarjojoj",
        href: "https://kaggle.com/ompawarjojoj",
      },
      {
        label: "LeetCode",
        handle: "@pcwrqet4ur",
        href: "https://www.leetcode.com/pcwrqet4ur",
      },
      {
        label: "Instagram",
        handle: "@ompawar_31",
        href: "https://instagram.com/ompawar_31",
      },
      {
        label: "Previous Portfolio",
        handle: "portfolioftgary.vercel.app",
        href: "https://portfolioftgary.vercel.app",
      },
    ] satisfies SocialLink[],
  },
  footer: {
    copyright: "© 2026 Om Pawar",
    privacyNote: "No cookies. No analytics trackers.",
    backToTop: "Back to top",
  },
} as const;
