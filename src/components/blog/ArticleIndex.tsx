import Link from "@docusaurus/Link";
import type { BlogPaginatedMetadata, BlogSidebar } from "@docusaurus/plugin-content-blog";
import type { PropBlogPostContent as BlogPostContent } from "@docusaurus/plugin-content-blog";
import clsx from "clsx";
import { type ReactNode, useMemo, useState } from "react";

import PostCard from "./PostCard";
import { formatDate } from "./format";

import styles from "./blog.module.css";

export const FILTERS = [
  { label: "All", to: "/blog/" },
  { label: "Flutter", to: "/blog/tags/flutter/" },
  { label: "Dart", to: "/blog/tags/dart/" },
  { label: "AI", to: "/blog/tags/ai/" },
  { label: "UI & animation", to: "/blog/tags/ui/" },
  { label: "Firebase", to: "/blog/tags/firebase/" },
  { label: "Design patterns", to: "/blog/tags/design-patterns/" },
  { label: "Soft skills", to: "/blog/tags/soft-skills/" },
];

const normalize = (s: string) => s.replace(/\/$/, "");

export default function ArticleIndex({
  title,
  activeFilter,
  items,
  sidebar,
  metadata,
  totalCount,
  shownOffset = 0,
}: {
  title: ReactNode;
  activeFilter: string;
  items: readonly { content: BlogPostContent }[];
  sidebar: BlogSidebar;
  metadata: BlogPaginatedMetadata;
  totalCount: number;
  shownOffset?: number;
}): ReactNode {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      q
        ? sidebar.items.filter((p) => !p.unlisted && p.title.toLowerCase().includes(q))
        : [],
    [q, sidebar.items],
  );
  const { page, postsPerPage } = metadata;
  const from = (page - 1) * postsPerPage + 1;
  const to = Math.min(totalCount, from - 1 + items.length + shownOffset);

  return (
    <section className={clsx("kz-container", styles.index)} aria-labelledby="all-articles">
      <h2 id="all-articles" className={styles.indexTitle}>
        {title}
      </h2>
      <div className={styles.toolbar}>
        <nav aria-label="Filter by topic" className={styles.filters}>
          {FILTERS.map((f) => {
            const active = normalize(f.to) === normalize(activeFilter);
            return (
              <Link
                key={f.to}
                to={f.to}
                className={clsx(styles.chip, active && styles.chipActive)}
                aria-current={active ? "page" : undefined}
              >
                {f.label}
              </Link>
            );
          })}
        </nav>
        <div className={styles.searchRow}>
          <span className={styles.count} aria-live="polite">
            {q
              ? `${results.length} ${results.length === 1 ? "match" : "matches"}`
              : `Showing ${page === 1 ? to : `${from}–${to}`} of ${totalCount}`}
          </span>
          <label className={styles.search}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input
              type="search"
              aria-label="Search articles"
              placeholder="Search articles"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
      </div>

      {q ? (
        results.length > 0 ? (
          <ul className={styles.results}>
            {results.map((p) => (
              <li key={p.permalink}>
                <Link to={p.permalink} className={styles.result}>
                  <span className={styles.resultTitle}>{p.title}</span>
                  <time dateTime={new Date(p.date).toISOString()} className={styles.resultDate}>
                    {formatDate(p.date)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>
            Nothing matches “{query.trim()}”. Try another word or browse the{" "}
            <Link to="/blog/archive">archive</Link>.
          </p>
        )
      ) : (
        <>
          <div className={styles.grid}>
            {items.map(({ content }) => (
              <PostCard key={content.metadata.permalink} content={content} />
            ))}
          </div>
          {(metadata.previousPage || metadata.nextPage) && (
            <nav aria-label="Blog list page navigation" className={styles.pager}>
              {metadata.previousPage && (
                <Link to={metadata.previousPage} className={styles.pagerBtn}>
                  ← Newer articles
                </Link>
              )}
              {metadata.nextPage && (
                <Link to={metadata.nextPage} className={styles.pagerBtn}>
                  {page === 1 ? "Load more articles" : "Older articles →"}
                </Link>
              )}
            </nav>
          )}
          <p className={styles.archiveHint}>
            Looking for something older? <Link to="/blog/archive">Browse the archive</Link>.
          </p>
        </>
      )}
    </section>
  );
}
