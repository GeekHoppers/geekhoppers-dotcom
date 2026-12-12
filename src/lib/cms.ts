/**
 * Content managed in the geekhoppers-backend admin.
 *
 * The backend commits a snapshot of published jobs and posts into this repo
 * (src/data/cms/*.json, images in public/cms-media/), and the static build reads only
 * those files. The site therefore never depends on the backend being awake: if the API
 * sleeps (free-tier hosting) or disappears, pages and rebuilds keep the last published
 * content.
 *
 * Job applications are not handled by the backend: candidates email HR directly.
 */

export type CmsJob = {
  slug: string;
  title: string;
  department: string | null;
  location: string;
  type: string;
  stipend: string | null;
  summary: string | null;
  description: string;
  /** Markdown (rich text). Older snapshots held string[]; renderMarkdown accepts both. */
  requirements: string | string[];
  niceToHave: string | string[];
  sortOrder: number;
  updatedAt: string;
};

export type CmsPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  readTime: string;
  cover: string | null;
  coverAlt: string | null;
  body: string;
  publishedAt: string;
  updatedAt: string;
};

const snapshots = import.meta.glob<{ jobs?: CmsJob[]; posts?: CmsPost[] }>("../data/cms/*.json", {
  eager: true,
  import: "default",
});

/** Published jobs from the CMS snapshot, or undefined if the backend has never published. */
export function getCmsJobs(): CmsJob[] | undefined {
  return snapshots["../data/cms/jobs.json"]?.jobs;
}

/** Published blog posts from the CMS snapshot (empty if none have been published). */
export function getCmsPosts(): CmsPost[] {
  return snapshots["../data/cms/posts.json"]?.posts ?? [];
}
