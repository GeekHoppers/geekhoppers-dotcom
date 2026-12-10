/**
 * Build-time client for the Geek Hoppers backend (separate repo: geekhoppers-backend).
 *
 * The site stays fully static: blog posts and job openings are fetched once at build time.
 * If the API is unset or unreachable, callers fall back to the local markdown / site.ts data
 * so a backend outage can never break a deploy.
 */
export const API_URL = (import.meta.env.PUBLIC_API_URL ?? process.env.PUBLIC_API_URL ?? "").replace(/\/$/, "");

export type ApiJob = {
  id: string;
  slug: string;
  title: string;
  department: string | null;
  location: string;
  type: string;
  stipend: string | null;
  summary: string | null;
  description: string;
  requirements: string[];
  niceToHave: string[];
  status: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type ApiPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  readTime: string;
  cover: string | null;
  coverAlt: string | null;
  body: string;
  status: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

async function getJson<T>(path: string): Promise<T | undefined> {
  if (!API_URL) return undefined;
  try {
    const response = await fetch(`${API_URL}${path}`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return (await response.json()) as T;
  } catch (error) {
    console.warn(`[backend] ${path} unavailable, using local content: ${(error as Error).message}`);
    return undefined;
  }
}

let jobsCache: Promise<ApiJob[] | undefined> | undefined;

/** Published jobs from the backend, or undefined when the backend isn't available. */
export function fetchJobs() {
  jobsCache ??= getJson<{ jobs: ApiJob[] }>("/api/jobs").then((data) => data?.jobs);
  return jobsCache;
}

/** Published posts (with markdown body) from the backend, or [] when unavailable. */
export async function fetchPosts(): Promise<ApiPost[]> {
  const list = await getJson<{ posts: Omit<ApiPost, "body">[] }>("/api/posts?limit=500");
  if (!list?.posts.length) return [];
  const posts = await Promise.all(
    list.posts.map((summary) => getJson<{ post: ApiPost }>(`/api/posts/${encodeURIComponent(summary.slug)}`)),
  );
  return posts.flatMap((item) => (item ? [item.post] : []));
}
