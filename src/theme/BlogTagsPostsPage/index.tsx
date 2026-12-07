import Link from "@docusaurus/Link";
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from "@docusaurus/theme-common";
import { useBlogTagsPostsPageTitle } from "@docusaurus/theme-common/internal";
import type { Props } from "@theme/BlogTagsPostsPage";
import Unlisted from "@theme/ContentVisibility/Unlisted";
import Layout from "@theme/Layout";
import SearchMetadata from "@theme/SearchMetadata";
import clsx from "clsx";
import type { ReactNode } from "react";

import ArticleIndex from "@site/src/components/blog/ArticleIndex";

import styles from "./styles.module.css";

export default function BlogTagsPostsPage({ tag, items, sidebar, listMetadata }: Props): ReactNode {
  const title = useBlogTagsPostsPageTitle(tag);
  return (
    <HtmlClassNameProvider
      className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogTagPostListPage)}
    >
      <PageMetadata title={title} description={tag.description} />
      <SearchMetadata tag="blog_tags_posts" />
      <Layout>
        <main>
          {tag.unlisted && <Unlisted />}
          <header className={clsx("kz-container", styles.head)}>
            <div className={styles.eyebrow}>
              <Link to="/blog/">The blog</Link> · <Link to={tag.allTagsPath}>All topics</Link>
            </div>
            <h1 className={styles.title}>
              <span className={styles.hash}>#</span>
              {tag.label}
            </h1>
            <p className={styles.dek}>
              {tag.description ? `${tag.description} ` : ""}
              {tag.count} {tag.count === 1 ? "article" : "articles"}.
            </p>
          </header>
          <ArticleIndex
            title={<span className="kz-visually-hidden">{title}</span>}
            activeFilter={tag.permalink}
            items={items}
            sidebar={sidebar}
            metadata={listMetadata}
            totalCount={tag.count}
          />
          <div className={styles.spacer} />
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
