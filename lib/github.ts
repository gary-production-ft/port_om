import { cacheLife } from "next/cache";
import { reposConfig } from "@/config/repos";
import snapshotData from "@/data/repos.snapshot.json";
import {
  applyRepoFilters,
  getFeaturedRepos,
  type GitHubApiRepo,
  type NormalizedRepo,
  type ReposSnapshot,
} from "./repo-utils";

export interface GitHubReposResult {
  repos: NormalizedRepo[];
  featured: NormalizedRepo[];
  totalPublicCount: number;
  syncedAt: string;
  referenceNowMs: number;
  source: "live" | "snapshot";
}

async function fetchAllPublicRepos(username: string): Promise<GitHubApiRepo[]> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "om-pawar-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const allRepos: GitHubApiRepo[] = [];
  let page = 1;

  while (true) {
    const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&page=${page}`;
    const response = await fetch(url, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(
        `GitHub API responded with ${response.status} ${response.statusText}`
      );
    }

    const batch = (await response.json()) as GitHubApiRepo[];
    if (!Array.isArray(batch) || batch.length === 0) {
      break;
    }

    allRepos.push(...batch);
    if (batch.length < 100) {
      break;
    }
    page += 1;
  }

  return allRepos;
}

export async function getRepos(): Promise<GitHubReposResult> {
  "use cache";
  cacheLife("hours");

  const nowIso = new Date().toISOString();
  const referenceNowMs = Date.parse(nowIso);

  try {
    const rawRepos = await fetchAllPublicRepos(reposConfig.username);
    const repos = applyRepoFilters(rawRepos);
    const featured = getFeaturedRepos(repos);

    return {
      repos,
      featured,
      totalPublicCount: rawRepos.length,
      syncedAt: nowIso,
      referenceNowMs,
      source: "live",
    };
  } catch (error) {
    console.warn(
      "[github] Falling back to data/repos.snapshot.json:",
      error instanceof Error ? error.message : String(error)
    );

    const snapshot = snapshotData as ReposSnapshot;
    const repos = applyRepoFilters(snapshot.repos);
    const featured = getFeaturedRepos(repos);

    return {
      repos,
      featured,
      totalPublicCount: snapshot.repos.length,
      syncedAt: snapshot.syncedAt,
      referenceNowMs,
      source: "snapshot",
    };
  }
}
