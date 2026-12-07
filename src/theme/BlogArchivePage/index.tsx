import Link from "@docusaurus/Link";
import { PageMetadata } from "@docusaurus/theme-common";
import type { Props } from "@theme/BlogArchivePage";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import clsx from "clsx";
import type { ReactNode } from "react";

import styles from "@site/src/components/blog/listing.module.css";

const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

type Post = Props["archive"]["blogPosts"][number];

function byYear(posts: readonly Post[]) {
  const map = new Map<string, Post[]>();
  for (const post of posts) {
    const year = post.metadata.date.split("-")[0];
    map.set(year, [...(map.get(year) ?? []), post]);
  }
  return Array.from(map, ([year, list]) => ({ year, list }));
}

export default function BlogArchivePage({ archive }: Props): ReactNode {
  const years = byYear(archive.blogPosts);
  const total = archive.blogPosts.length;
  return (
    <>
      <PageMetadata
        title="Archive"
        description={`Every article on kazlauskas.dev, by year. ${total} articles since 2019.`}
      />
      <Layout>
        <main>
          <header className={clsx("kz-container", styles.head)}>
            <div className={styles.eyebrow}>
              <Link to="/blog/">The blog</Link> · <Link to="/blog/tags/">All topics</Link>
            </div>
            <h1 className={styles.title}>Archive</h1>
            <p className={styles.dek}>Every article, newest first. {total} and counting.</p>
          </header>
          <div className={clsx("kz-container", styles.body)}>
            <nav aria-label="Years" className={styles.jump}>
              {years.map(({ year, list }) => (
                <Link key={year} to={`#${year}`} className={styles.chip}>
                  {year} <span className={styles.chipCount}>{list.length}</span>
                </Link>
              ))}
            </nav>
            {years.map(({ year, list }) => (
              <section key={year} className={styles.year} aria-labelledby={year}>
                <div>
                  <Heading as="h2" id={year} className={styles.yearTitle}>
                    {year}
                  </Heading>
                  <div className={styles.yearCount}>
                    {list.length} {list.length === 1 ? "article" : "articles"}
                  </div>
                </div>
                <ul className={styles.posts}>
                  {list.map((post) => (
                    <li key={post.metadata.permalink}>
                      <Link to={post.metadata.permalink} className={styles.post}>
                        <time dateTime={post.metadata.date} className={styles.postDate}>
                          {dayFormat.format(new Date(post.metadata.date))}
                        </time>
                        <span className={styles.postTitle}>{post.metadata.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </main>
      </Layout>
    </>
  );
}
