// Server-side only: imported by server components (GitHub section).

export interface ContributionDay {
  date: string;
  level: number; // 0–4, GitHub's own intensity buckets
  count: number;
  week: number;
  weekday: number;
}

export interface GitHubActivity {
  days: ContributionDay[];
  total: number;
  repos?: number;
  followers?: number;
  stars?: number;
}

const REVALIDATE = 60 * 60 * 6; // refresh every 6 hours

const headers: HeadersInit = {
  'User-Agent': 'ashenafi-portfolio',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];

/** Reads the public contribution calendar (no token needed). */
async function getContributions(username: string) {
  const res = await fetch(`https://github.com/users/${username}/contributions`, {
    headers,
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) throw new Error(`contributions ${res.status}`);
  const html = await res.text();

  const counts = new Map<string, number>();
  for (const match of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = match[2].match(/^(\d+) contribution/);
    counts.set(match[1], n ? Number(n[1]) : 0);
  }

  const days: ContributionDay[] = [];
  for (const [tag] of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
    const id = attr(tag, 'id');
    const date = attr(tag, 'data-date');
    const pos = id?.match(/contribution-day-component-(\d+)-(\d+)/);
    if (!id || !date || !pos) continue;
    days.push({
      date,
      level: Number(attr(tag, 'data-level') ?? 0),
      count: counts.get(id) ?? 0,
      weekday: Number(pos[1]),
      week: Number(pos[2]),
    });
  }
  return days;
}

async function getProfileStats(username: string) {
  const [user, repos] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers, next: { revalidate: REVALIDATE } }),
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`, { headers, next: { revalidate: REVALIDATE } }),
  ]);
  if (!user.ok || !repos.ok) return {};
  const userJson = (await user.json()) as { public_repos: number; followers: number };
  const reposJson = (await repos.json()) as { stargazers_count: number }[];
  return {
    repos: userJson.public_repos,
    followers: userJson.followers,
    stars: reposJson.reduce((sum, repo) => sum + repo.stargazers_count, 0),
  };
}

/** Live GitHub activity, cached. Returns null if GitHub is unreachable so the page still renders. */
export async function getGitHubActivity(username: string): Promise<GitHubActivity | null> {
  try {
    const [days, stats] = await Promise.all([getContributions(username), getProfileStats(username).catch(() => ({}))]);
    if (days.length === 0) return null;
    return { days, total: days.reduce((sum, day) => sum + day.count, 0), ...stats };
  } catch {
    return null;
  }
}
