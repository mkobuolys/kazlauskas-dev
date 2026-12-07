import Link from "@docusaurus/Link";
import type { PropBlogPostContent as BlogPostContent } from "@docusaurus/plugin-content-blog";
import type { ReactNode } from "react";

import { formatDate, formatReadingTime } from "./format";

import styles from "./blog.module.css";

export default function PostCard({
  content,
  headingLevel = "h3",
}: {
  content: BlogPostContent;
  headingLevel?: "h2" | "h3";
}): ReactNode {
  const { metadata, assets, frontMatter } = content;
  const image = assets.image ?? frontMatter.image;
  const Heading = headingLevel;
  const read = formatReadingTime(metadata.readingTime);
  return (
    <article className={styles.card}>
      {image ? (
        <img src={image} alt="" loading="lazy" className={styles.cardImg} />
      ) : (
        <div className={styles.cardCover} aria-hidden="true">
          <span>{metadata.tags[0]?.label ?? "kazlauskas.dev"}</span>
        </div>
      )}
      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <time dateTime={metadata.date}>{formatDate(metadata.date)}</time>
          {read && ` · ${read}`}
        </div>
        <Heading className={styles.cardTitle}>
          <Link to={metadata.permalink} className={styles.cardLink}>
            {metadata.title}
          </Link>
        </Heading>
        {metadata.description && <p className={styles.cardDek}>{metadata.description}</p>}
        {metadata.tags.length > 0 && (
          <ul className={styles.cardTags}>
            {metadata.tags.slice(0, 3).map((t) => (
              <li key={t.permalink}>
                <Link to={t.permalink} className={styles.cardTag}>
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
