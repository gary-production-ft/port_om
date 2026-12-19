import { reposConfig, type RepoCategory } from "@/config/repos";

export interface GitHubApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

export interface NormalizedRepo {
  name: string;
  displayName: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  pushedAt: string;
  isFork: boolean;
  isArchived: boolean;
  category: RepoCategory;
  thumbnail: string;
  tags: string[];
  blurb?: string;
}

export interface ReposSnapshot {
  syncedAt: string;
  username: string;
  repos: GitHubApiRepo[];
}

const UPPERCASE_TOKENS = new Set([
  "ai",
  "ml",
  "aiml",
  "ui",
  "ux",
  "api",
  "cli",
  "sdk",
  "css",
  "html",
  "vsec",
  "mlsc",
  "kbtcoe",
  "elivaas",
]);

export function formatRepoName(rawName: string): string {
  return rawName
    .split(/[_-]+/)
    .filter(Boolean)
    .map((part) => {
      const lower = part.toLowerCase();
      if (UPPERCASE_TOKENS.has(lower)) {
        return lower.toUpperCase();
      }
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ");
}

export function categorizeRepo(
  language: string | null,
  topics: string[] = []
): RepoCategory {
  const lang = (language ?? "").toLowerCase();
  const normalizedTopics = topics.map((t) => t.toLowerCase());

  if (
    lang === "dart" ||
    lang === "flutter" ||
    normalizedTopics.some((t) => t === "flutter" || t === "dart")
  ) {
    return "Mobile";
  }

  if (
    lang === "python" ||
    lang === "jupyter notebook" ||
    normalizedTopics.some((t) =>
      ["ml", "ai", "deep-learning", "langchain", "pytorch", "tensorflow"].includes(t)
    )
  ) {
    return "AI/ML";
  }

  if (
    ["typescript", "javascript", "html", "css", "vue", "next", "scss"].includes(
      lang
    )
  ) {
    return "Web";
  }

  return "Other";
}

export function normalizeRepo(raw: GitHubApiRepo): NormalizedRepo {
  const override = reposConfig.overrides[raw.name];
  const topics = raw.topics ?? [];
  const category = override?.category ?? categorizeRepo(raw.language, topics);
  const displayName = override?.displayName ?? formatRepoName(raw.name);
  const description =
    override?.description ??
    raw.description?.trim() ??
    `${displayName} — ${raw.language ?? "Software"} project by ${reposConfig.username}.`;

  const homepage =
    override?.liveUrl ?? (raw.homepage && raw.homepage.trim() ? raw.homepage.trim() : null);

  const thumbnail =
    override?.image ??
    `https://opengraph.githubassets.com/1/${reposConfig.username}/${raw.name}`;

  const tags =
    override?.tags && override.tags.length > 0
      ? override.tags
      : topics.length > 0
        ? topics.slice(0, 4)
        : raw.language
          ? [raw.language]
          : [category];

  return {
    name: raw.name,
    displayName,
    description,
    url: raw.html_url,
    homepage,
    language: raw.language,
    topics,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    updatedAt: raw.updated_at,
    pushedAt: raw.pushed_at,
    isFork: raw.fork,
    isArchived: raw.archived,
    category,
    thumbnail,
    tags,
    blurb: override?.blurb,
  };
}

export function applyRepoFilters(rawRepos: GitHubApiRepo[]): NormalizedRepo[] {
  const excluded = new Set(reposConfig.exclude);

  return rawRepos
    .filter((repo) => {
      if (excluded.has(repo.name)) return false;
      if (reposConfig.excludeForks && repo.fork) return false;
      if (reposConfig.excludeArchived && repo.archived) return false;
      return true;
    })
    .map(normalizeRepo);
}

export function getFeaturedRepos(repos: NormalizedRepo[]): NormalizedRepo[] {
  const byName = new Map(repos.map((r) => [r.name, r]));
  const ordered: NormalizedRepo[] = [];

  for (const name of reposConfig.featured) {
    const match = byName.get(name);
    if (match) ordered.push(match);
  }

  return ordered;
}

export function formatRelativeTime(isoDate: string, nowMs = Date.now()): string {
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return "recently";

  const diffSeconds = Math.max(0, Math.floor((nowMs - parsed) / 1000));
  if (diffSeconds < 60) return "just now";

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths}mo ago`;

  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears}y ago`;
}
