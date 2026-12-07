import Link from "@docusaurus/Link";
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
  translateTagsPageTitle,
} from "@docusaurus/theme-common";
import type { Props } from "@theme/BlogTagsListPage";
import Layout from "@theme/Layout";
import SearchMetadata from "@theme/SearchMetadata";
import clsx from "clsx";
import type { ReactNode } from "react";

import styles from "@site/src/components/blog/listing.module.css";

export default function BlogTagsListPage({ tags }: Props): ReactNode {
  const title = translateTagsPageTitle();
  const sorted = [...tags].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  return (
    <HtmlClassNameProvider
      className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogTagsListPage)}
    >
      <PageMetadata title={title} />
      <SearchMetadata tag="blog_tags_list" />
      <Layout>
        <main>
          <header className={clsx("kz-container", styles.head)}>
            <div className={styles.eyebrow}>
              <Link to="/blog/">The blog</Link> · {tags.length} topics
            </div>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.dek}>Pick a topic, get every article about it.</p>
          </header>
          <div className={clsx("kz-container", styles.body)}>
            <ul className={styles.topics}>
              {sorted.map((t) => (
                <li key={t.permalink}>
                  <Link to={t.permalink} className={styles.topic}>
                    <span className={styles.topicName}>{t.label}</span>
                    {t.description && <span className={styles.topicDesc}>{t.description}</span>}
                    <span className={styles.topicCount}>
                      {t.count} {t.count === 1 ? "article" : "articles"} →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
