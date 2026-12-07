import Link from "@docusaurus/Link";
import {
  HtmlClassNameProvider,
  PageMetadata,
  ThemeClassNames,
} from "@docusaurus/theme-common";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import type { Props } from "@theme/BlogListPage";
import BlogListPageStructuredData from "@theme/BlogListPage/StructuredData";
import Layout from "@theme/Layout";
import SearchMetadata from "@theme/SearchMetadata";
import clsx from "clsx";
import type { ReactNode } from "react";

import ArticleIndex from "@site/src/components/blog/ArticleIndex";
import SubscribeForm from "@site/src/components/blog/SubscribeForm";
import { formatDate, formatReadingTime } from "@site/src/components/blog/format";
import { YOUTUBE } from "@site/src/data/site";

import rotaryThumb from "../../../blog/2024-02-15-rotary-passcode-animations/img/header.png";

import styles from "./styles.module.css";

const START_HERE = [
  "11-things-to-remember-for-your-next-flutter-project",
  "publishing-new-flutter-package",
  "10-tips-for-speaking-at-tech-conferences",
  "dart-type-you-have-never-used",
];

function BlogListPageMetadata({ metadata }: Props): ReactNode {
  const {
    siteConfig: { title: siteTitle },
  } = useDocusaurusContext();
  const { blogDescription, blogTitle, permalink, page } = metadata;
  const baseTitle = permalink === "/" ? siteTitle : blogTitle;
  const title = page > 1 ? `${baseTitle} — page ${page}` : baseTitle;
  return (
    <>
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function Hero({ totalCount }: { totalCount: number }) {
  return (
    <section className={clsx("kz-container", styles.hero)}>
      <div className={styles.heroText}>
        <div className={styles.eyebrow}>The blog · est. 2019</div>
        <h1 className={styles.h1}>
          Notes from the <span className={styles.hl}>trenches</span>.
        </h1>
        <p className={styles.dek}>
          Deep dives, lessons learned, and the occasional confession. {totalCount}{" "}
          articles on building software, speaking on stage, and staying (mostly) sane.
        </p>
      </div>
      <div id="subscribe" className={styles.subCard}>
        <div className={styles.subHead}>
          <img src="/img/mk_avatar.png" alt="" className={styles.subAvatar} />
          <div>
            <div className={styles.subTitle}>New posts in your inbox</div>
            <div className={styles.subText}>Content worth your time. For FREE!</div>
          </div>
        </div>
        <SubscribeForm />
      </div>
    </section>
  );
}

function Featured({ item, sidebar }: Pick<Props, "sidebar"> & { item: Props["items"][number] }) {
  const { metadata, assets, frontMatter } = item.content;
  const image = assets.image ?? frontMatter.image;
  const picks = START_HERE.map((slug) =>
    sidebar.items.find((p) => p.permalink.replace(/\/$/, "").endsWith(`/${slug}`)),
  ).filter((p) => p !== undefined);
  return (
    <section className={clsx("kz-container", styles.featuredRow)}>
      <article className={styles.featured}>
        {image && <img src={image} alt="" className={styles.featuredImg} />}
        <div className={styles.featuredBody}>
          <div className={styles.featuredMeta}>
            <span className={styles.featuredPill}>Featured</span>
            <span>
              {[metadata.tags[0]?.label, formatReadingTime(metadata.readingTime)]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </div>
          <h2 className={styles.featuredTitle}>
            <Link to={metadata.permalink} className={styles.stretched}>
              {metadata.title}
            </Link>
          </h2>
          {metadata.description && <p className={styles.featuredDek}>{metadata.description}</p>}
          <time dateTime={metadata.date} className={styles.featuredDate}>
            {formatDate(metadata.date)}
          </time>
        </div>
      </article>
      {picks.length > 0 && (
        <nav aria-labelledby="start-here" className={styles.startHere}>
          <div id="start-here" className={styles.startLabel}>
            New here? Start with
          </div>
          <ol className={styles.startList}>
            {picks.map((p, i) => (
              <li key={p.permalink}>
                <Link to={p.permalink} className={styles.startItem}>
                  <span className={styles.startNum}>{String(i + 1).padStart(2, "0")}</span>
                  <span>{p.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </section>
  );
}

function Series() {
  return (
    <section className={clsx("kz-container", styles.series)} aria-label="Series">
      <Link to="/blog/flutter-design-patterns-1-singleton/" className={clsx(styles.seriesCard, styles.seriesAccent)}>
        <div className={styles.seriesLabel}>Series · 23 parts</div>
        <h3 className={styles.seriesTitle}>Flutter Design Patterns</h3>
        <p className={styles.seriesText}>
          Every classic OOP pattern, from Singleton to Observer, explained and implemented in Dart.
        </p>
        <div className={styles.bars} aria-hidden="true">
          {Array.from({ length: 23 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <div className={styles.seriesCta}>Start with part 1: Singleton →</div>
      </Link>
      <Link
        to="/blog/flutter-ui-challenge-rotary-passcode-static-design/"
        className={clsx(styles.seriesCard, styles.seriesPlain)}
      >
        <div className={styles.seriesCol}>
          <div className={styles.eyebrow}>Series · 2 parts</div>
          <h3 className={styles.seriesTitle}>UI challenge: rotary passcode</h3>
          <p className={clsx(styles.seriesText, styles.mut)}>
            A retro rotary-phone passcode, from static layout to buttery animations. Videos included.
          </p>
          <div className={styles.seriesCta}>Part 1: static design →</div>
        </div>
        <img src={rotaryThumb} alt="" className={styles.seriesImg} loading="lazy" />
      </Link>
    </section>
  );
}

function YouTubeCta() {
  return (
    <section className={clsx("kz-container", styles.ctaWrap)}>
      <div className={styles.cta}>
        <div className={styles.ctaText}>
          <h2 className={styles.ctaTitle}>Prefer watching? There's a YouTube channel too.</h2>
          <p>UI challenges, AI experiments and talk recordings.</p>
        </div>
        <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className={styles.ctaBtn}>
          Watch on YouTube ↗
        </a>
      </div>
    </section>
  );
}

function BlogListPageContent(props: Props): ReactNode {
  const { metadata, items, sidebar } = props;
  const isFirstPage = metadata.page === 1;
  const [first, ...rest] = items;
  return (
    <Layout>
      <main className={styles.page}>
        {isFirstPage ? (
          <>
            <Hero totalCount={metadata.totalCount} />
            {first && <Featured item={first} sidebar={sidebar} />}
            <Series />
          </>
        ) : (
          <header className={clsx("kz-container", styles.pageHead)}>
            <div className={styles.eyebrow}>The blog · page {metadata.page} of {metadata.totalPages}</div>
            <h1 className={styles.h1Small}>Notes from the trenches.</h1>
          </header>
        )}
        <ArticleIndex
          title="All articles"
          activeFilter="/blog/"
          items={isFirstPage ? rest : items}
          shownOffset={isFirstPage && first ? 1 : 0}
          sidebar={sidebar}
          metadata={metadata}
          totalCount={metadata.totalCount}
        />
        <YouTubeCta />
      </main>
    </Layout>
  );
}

export default function BlogListPage(props: Props): ReactNode {
  return (
    <HtmlClassNameProvider
      className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogListPage)}
    >
      <BlogListPageMetadata {...props} />
      <BlogListPageStructuredData {...props} />
      <BlogListPageContent {...props} />
    </HtmlClassNameProvider>
  );
}
