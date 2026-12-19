import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const USERNAME = "gary-production-ft";

interface GitHubRepoRaw {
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

async function fetchAllRepos(): Promise<GitHubRepoRaw[]> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "om-pawar-portfolio-snapshot",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const all: GitHubRepoRaw[] = [];
  let page = 1;

  while (true) {
    const url = `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?per_page=100&sort=updated&page=${page}`;
    const res = await fetch(url, { headers });

    if (!res.ok) {
      throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
    }

    const batch = (await res.json()) as GitHubRepoRaw[];
    if (!Array.isArray(batch) || batch.length === 0) {
      break;
    }

    for (const r of batch) {
      all.push({
        name: r.name,
        description: r.description,
        html_url: r.html_url,
        homepage: r.homepage,
        language: r.language,
        topics: r.topics ?? [],
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        updated_at: r.updated_at,
        pushed_at: r.pushed_at,
        fork: r.fork,
        archived: r.archived,
      });
    }

    if (batch.length < 100) {
      break;
    }
    page += 1;
  }

  return all;
}

async function main() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const outPath = path.resolve(__dirname, "../data/repos.snapshot.json");

  console.log(`Fetching public repositories for ${USERNAME}...`);
  const repos = await fetchAllRepos();

  const payload = {
    syncedAt: new Date().toISOString(),
    username: USERNAME,
    repos,
  };

  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Saved ${repos.length} repositories to ${outPath}`);
}

main().catch((err) => {
  console.error("Failed to generate snapshot:", err);
  process.exit(1);
});
