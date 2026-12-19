export type RepoCategory = "Web" | "Mobile" | "AI/ML" | "Other";

export interface RepoOverride {
  displayName?: string;
  description?: string;
  category?: RepoCategory;
  liveUrl?: string;
  tags?: string[];
  image?: string;
  blurb?: string;
}

export interface ReposConfig {
  username: string;
  excludeForks: boolean;
  excludeArchived: boolean;
  exclude: string[];
  featured: string[];
  overrides: Record<string, RepoOverride>;
}

export const reposConfig: ReposConfig = {
  username: "gary-production-ft",
  excludeForks: true,
  excludeArchived: false,
  exclude: ["gary-production-ft"],
  featured: [
    "bharat_breed_ai",
    "tomato_trade",
    "Data-Poisoning-Simulation-Defense",
    "devfest",
    "corbon-footprint",
  ],
  overrides: {
    bharat_breed_ai: {
      displayName: "Bharat Breed AI",
      description:
        "Mobile application for automated Indian cattle and livestock breed identification using on-device/cloud ML inference.",
      category: "Mobile",
      tags: ["Flutter", "Dart", "Computer Vision", "AI/ML"],
      blurb:
        "Built to bring fast, accessible breed classification to farmers and veterinary workers directly on mobile.",
    },
    tomato_trade: {
      displayName: "Tomato Trade",
      description:
        "Flutter marketplace and supply-chain companion connecting tomato growers directly with buyers and regional price signals.",
      category: "Mobile",
      tags: ["Flutter", "Dart", "Mobile Commerce"],
      blurb:
        "Designed to reduce middleman friction with real-time produce listings and clean mobile-first workflows.",
    },
    "Data-Poisoning-Simulation-Defense": {
      displayName: "Data Poisoning Simulation & Defense",
      description:
        "Adversarial ML sandbox simulating label-flipping and backdoor poisoning attacks alongside robust defense pipelines.",
      category: "AI/ML",
      tags: ["Python", "PyTorch", "Adversarial ML", "Security"],
      blurb:
        "Explores how corrupted training samples degrade model integrity and evaluates sanitization defenses.",
    },
    devfest: {
      displayName: "DevFest",
      description:
        "High-contrast event web experience built with TypeScript for developer community schedules, speakers, and registrations.",
      category: "Web",
      liveUrl: "https://devfest-psi.vercel.app",
      tags: ["TypeScript", "Next.js", "Responsive UI"],
      blurb:
        "Engineered for fast load times on mobile networks with a bold editorial schedule layout.",
    },
    "corbon-footprint": {
      displayName: "Carbon Footprint Tracker",
      description:
        "Interactive web calculator estimating daily lifestyle emissions and highlighting practical reduction levers.",
      category: "Web",
      tags: ["HTML", "CSS", "JavaScript", "Sustainability"],
      blurb:
        "Turns abstract emissions metrics into immediate, legible personal impact breakdowns.",
    },
    "Loan-Repayment-Prediction-System": {
      displayName: "Loan Repayment Prediction System",
      description:
        "End-to-end credit risk classification pipeline benchmarking feature engineering and gradient-boosted models.",
      category: "AI/ML",
      tags: ["Python", "scikit-learn", "Tabular ML"],
    },
    File_Encryptor: {
      displayName: "File Encryptor",
      description:
        "Desktop/CLI utility in Java implementing symmetric file encryption and decryption with deterministic key handling.",
      category: "Other",
      tags: ["Java", "Cryptography", "CLI"],
    },
    king_supremacy: {
      displayName: "King Supremacy",
      description:
        "TypeScript web experience deployed on Vercel with interactive layout architecture and custom styling.",
      category: "Web",
      liveUrl: "https://kingsupremacy.vercel.app",
      tags: ["TypeScript", "Web"],
    },
    artofcoffee: {
      displayName: "Art of Coffee",
      description:
        "Editorial coffee showcase and storefront prototype crafted with TypeScript and clean visual hierarchy.",
      category: "Web",
      liveUrl: "https://artofcoffee-iota.vercel.app",
      tags: ["TypeScript", "Frontend", "UI"],
    },
    roar_extreme: {
      displayName: "Roar Extreme",
      description:
        "Bold, high-energy brand web application built with TypeScript and deployed on Vercel.",
      category: "Web",
      liveUrl: "https://roarextreme.vercel.app",
      tags: ["TypeScript", "Web"],
    },
    hactober2026: {
      displayName: "Hacktober 2026",
      description:
        "Open-source contribution hub and event site built in TypeScript for Hacktoberfest workflows.",
      category: "Web",
      liveUrl: "https://hactober2026.vercel.app",
      tags: ["TypeScript", "Open Source"],
    },
    ELIVAAS: {
      displayName: "Elivaas",
      description:
        "Hospitality and villa showcase web interface focused on clean spatial layout and responsive browsing.",
      category: "Web",
      liveUrl: "https://elivaas-sand.vercel.app",
      tags: ["HTML", "CSS", "Web"],
    },
    "stunning-octo-giggle": {
      displayName: "Stunning Octo Giggle",
      description:
        "Experimental web build exploring layout composition and interactive frontend patterns.",
      category: "Web",
      liveUrl: "https://stunning-octo-giggle-six.vercel.app",
      tags: ["HTML", "Web"],
    },
    Zenith_Crypto: {
      displayName: "Zenith Crypto",
      description:
        "Cryptocurrency market tracker and dashboard interface built with JavaScript.",
      category: "Web",
      tags: ["JavaScript", "Dashboard"],
    },
    Note_Nest: {
      displayName: "Note Nest",
      description:
        "Lightweight browser note-taking application focused on speed and clutter-free writing.",
      category: "Web",
      tags: ["JavaScript", "Productivity"],
    },
    aiml_sumago: {
      displayName: "AIML Sumago",
      description:
        "Applied machine learning and computer vision notebooks and experiments in Python.",
      category: "AI/ML",
      tags: ["Python", "AI/ML"],
    },
    mlsckbtcoe: {
      displayName: "MLSC KBTCOE",
      description:
        "Community chapter web platform built with TypeScript for student developer events and resources.",
      category: "Web",
      tags: ["TypeScript", "Community"],
    },
    portfolio: {
      displayName: "Portfolio (Legacy)",
      description:
        "Previous iteration of my personal developer portfolio built with TypeScript.",
      category: "Web",
      liveUrl: "https://portfolioftgary.vercel.app",
      tags: ["TypeScript", "Portfolio"],
    },
    VSEC_PRAC_ft_123: {
      displayName: "VSEC Practice",
      description: "JavaScript security and web engineering practice exercises.",
      category: "Web",
      tags: ["JavaScript"],
    },
    "VSEC_PRAC-ft-123": {
      displayName: "VSEC Practice",
      description: "JavaScript security and web engineering practice exercises.",
      category: "Web",
      tags: ["JavaScript"],
    },
    fluxa: {
      displayName: "Fluxa",
      description: "Minimal HTML/CSS web layout exploration.",
      category: "Web",
      tags: ["HTML", "CSS"],
    },
    ui_ux: {
      displayName: "UI/UX Explorations",
      description: "Collection of interface studies and responsive web layouts.",
      category: "Web",
      tags: ["HTML", "UI/UX"],
    },
  },
};
