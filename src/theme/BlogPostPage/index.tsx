import Link from "@docusaurus/Link";
import { BlogPostProvider, useBlogPost } from "@docusaurus/plugin-content-blog/client";
import { HtmlClassNameProvider, ThemeClassNames } from "@docusaurus/theme-common";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import BlogPostItemContent from "@theme/BlogPostItem/Content";
import type { Props } from "@theme/BlogPostPage";
import BlogPostPageMetadata from "@theme/BlogPostPage/Metadata";
import BlogPostPageStructuredData from "@theme/BlogPostPage/StructuredData";
import ContentVisibility from "@theme/ContentVisibility";
import Layout from "@theme/Layout";
import TOCItems from "@theme/TOCItems";
import clsx from "clsx";
import { type ReactNode, useEffect, useRef, useState } from "react";

import posts, { type PostSummary } from "@posts-data";

import SubscribeForm from "@site/src/components/blog/SubscribeForm";
import { formatDate, formatReadingTime } from "@site/src/components/blog/format";

import styles from "./styles.module.css";

const TOC_LINK = "table-of-contents__link toc-highlight";
const TOC_ACTIVE = "table-of-contents__link--active";

function ReadingProgress({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = target.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(total > 0 ? Math.max(0, Math.min(1, -r.top / total)) : 1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [target]);
  return <div aria-hidden="true" className={styles.progress} style={{ transform: `scaleX(${p})` }} />;
}

function Share({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  const enc = encodeURIComponent;
  return (
    <div className={styles.share}>
      <button
        type="button"
        onClick={copy}
        className={styles.shareBtn}
        aria-label={copied ? "Link copied" : "Copy link"}
        title={copied ? "Copied!" : "Copy link"}
      >
        {copied ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12l5 5L20 7" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
            <path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
          </svg>
        )}
      </button>
      <a
        href={`https://x.com/intent/post?url=${enc(url)}&text=${enc(title)}&via=mkobuolys`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.shareBtn}
        aria-label="Share on X"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.9L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
        </svg>
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={clsx(styles.shareBtn, styles.shareIn)}
        aria-label="Share on LinkedIn"
      >
        in
      </a>
    </div>
  );
}

function pickMore(current: string, tags: string[], exclude: string[]): PostSummary[] {
  const all = posts;
  const idx = Math.max(0, all.findIndex((p) => p.permalink === current));
  const skip = new Set([current, ...exclude]);
  const tagSet = new Set(tags);
  return all
    .map((p, i) => ({
      p,
      shared: p.tags.filter((t) => tagSet.has(t.permalink)).length,
      distance: Math.abs(i - idx),
    }))
    .filter(({ p }) => !skip.has(p.permalink))
    .sort((a, b) => b.shared - a.shared || a.distance - b.distance)
    .slice(0, 3)
    .map(({ p }) => p);
}

const COVERS = [styles.coverBlue, styles.coverSoft, styles.coverAcc];

function PostPageContent({ children }: { children: ReactNode }) {
  const { metadata, toc, assets, frontMatter } = useBlogPost();
  const { siteConfig } = useDocusaurusContext();
  const body = useRef<HTMLDivElement>(null);
  const {
    title,
    description,
    date,
    readingTime,
    tags,
    authors,
    permalink,
    editUrl,
    lastUpdatedAt,
    nextItem,
    prevItem,
  } = metadata;
  const image = assets.image ?? frontMatter.image;
  const showToc = !frontMatter.hide_table_of_contents && toc.length > 0;
  const tocProps = {
    toc,
    minHeadingLevel: frontMatter.toc_min_heading_level,
    maxHeadingLevel: frontMatter.toc_max_heading_level ?? 2,
    linkClassName: TOC_LINK,
    linkActiveClassName: TOC_ACTIVE,
  };
  const author = authors[0];
  const url = `${siteConfig.url}${permalink}`;
  const read = formatReadingTime(readingTime);
  const more = pickMore(
    permalink,
    tags.map((t) => t.permalink),
    [prevItem?.permalink, nextItem?.permalink].filter((p): p is string => !!p),
  );

  return (
    <Layout>
      <ReadingProgress target={body} />
      <main className={styles.page}>
        <article>
          <ContentVisibility metadata={metadata} />
          <header className={styles.head}>
            <div className={styles.crumbs}>
              <Link to="/blog/" className={styles.back}>
                ← All articles
              </Link>
              {tags.length > 0 && <span className={styles.sep}>/</span>}
              {tags.map((t) => (
                <Link key={t.permalink} to={t.permalink} className={styles.tag}>
                  {t.label}
                </Link>
              ))}
            </div>
            <h1 className={styles.title}>{title}</h1>
            {description && <p className={styles.dek}>{description}</p>}
            <div className={styles.byline}>
              <div className={styles.author}>
                <img
                  src={author?.imageURL ?? "/img/mk_avatar.png"}
                  alt=""
                  className={styles.avatar}
                  width={48}
                  height={48}
                />
                <div>
                  <div className={styles.authorName}>{author?.name ?? "Mangirdas Kazlauskas"}</div>
                  <div className={styles.meta}>
                    <time dateTime={date}>{formatDate(date)}</time>
                    {read && ` · ${read} read`}
                  </div>
                </div>
              </div>
              <Share url={url} title={title} />
            </div>
          </header>

          {image && (
            <div className={styles.heroWrap}>
              <img src={image} alt="" className={styles.hero} />
            </div>
          )}

          <div className={styles.bodyRow}>
            <div
              ref={body}
              className={clsx(
                styles.body,
                description && styles.hideDek,
                image && styles.hideHeaderImage,
              )}
            >
              {showToc && (
                <details className={styles.tocMobile}>
                  <summary>On this page</summary>
                  <TOCItems
                    toc={toc}
                    minHeadingLevel={tocProps.minHeadingLevel}
                    maxHeadingLevel={tocProps.maxHeadingLevel}
                    linkClassName="table-of-contents__link"
                  />
                </details>
              )}
              <BlogPostItemContent>{children}</BlogPostItemContent>
              <div className={styles.postMeta}>
                {lastUpdatedAt && (
                  <span>
                    Last updated <time dateTime={new Date(lastUpdatedAt).toISOString()}>{formatDate(new Date(lastUpdatedAt))}</time>
                  </span>
                )}
                {editUrl && (
                  <a href={editUrl} target="_blank" rel="noopener noreferrer">
                    Edit this page on GitHub ↗
                  </a>
                )}
              </div>
              <div className={styles.authorCard}>
                <img src="/img/mk_avatar.png" alt="" className={styles.authorCardImg} width={72} height={72} />
                <div className={styles.authorCardText}>
                  <div className={styles.authorCardName}>Written by Mangirdas Kazlauskas</div>
                  <div className={styles.mut}>
                    Mobile Tech Lead @ Billo, Google Developer Expert, explainer of things, thrower of discs.
                  </div>
                </div>
                <Link to="/#about" className={styles.pill}>
                  More about me
                </Link>
              </div>
            </div>
            {showToc && (
              <aside className={styles.aside}>
                <div className={styles.asideSticky}>
                  <div className={styles.tocLabel}>On this page</div>
                  <nav aria-label="Table of contents" className={styles.toc}>
                    <TOCItems {...tocProps} />
                  </nav>
                  <a href="#subscribe" className={styles.asideBox}>
                    <span className={styles.asideBoxTitle}>Don't miss the next one</span>
                    <span className={styles.asideBoxText}>New articles in your inbox. Subscribe →</span>
                  </a>
                </div>
              </aside>
            )}
          </div>
        </article>

        <section id="subscribe" className={styles.wide}>
          <div className={styles.cta}>
            <div className={styles.ctaText}>
              <h2 className={styles.ctaTitle}>Liked this one? Get the next one in your inbox.</h2>
              <p>Content worth your time. For FREE!</p>
            </div>
            <div className={styles.ctaForm}>
              <SubscribeForm tone="accent" />
            </div>
          </div>
        </section>

        <section className={styles.wide}>
          {(prevItem || nextItem) && (
            <nav aria-label="Blog post page navigation" className={styles.pager}>
              {nextItem && (
                <Link to={nextItem.permalink} className={styles.pagerCard}>
                  <span className={styles.pagerLabel}>← Previous</span>
                  <span className={styles.pagerTitle}>{nextItem.title}</span>
                </Link>
              )}
              {prevItem && (
                <Link to={prevItem.permalink} className={clsx(styles.pagerCard, styles.pagerNext)}>
                  <span className={styles.pagerLabel}>Next →</span>
                  <span className={styles.pagerTitle}>{prevItem.title}</span>
                </Link>
              )}
            </nav>
          )}
          {more.length > 0 && (
            <>
              <h2 className={styles.moreTitle}>Keep reading</h2>
              <div className={styles.more}>
                {more.map((p, i) => (
                  <Link key={p.permalink} to={p.permalink} className={styles.moreCard}>
                    {p.image ? (
                      <img src={p.image} alt="" loading="lazy" className={styles.moreImg} />
                    ) : (
                      <div className={clsx(styles.cover, COVERS[i % COVERS.length])} aria-hidden="true">
                        {new Date(p.date).getUTCFullYear()}
                      </div>
                    )}
                    <div className={styles.moreBody}>
                      <div className={styles.meta}>
                        <time dateTime={p.date}>{formatDate(p.date)}</time>
                        {p.readingTime ? ` · ${formatReadingTime(p.readingTime)}` : ""}
                      </div>
                      <h3 className={styles.moreCardTitle}>{p.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </Layout>
  );
}

export default function BlogPostPage(props: Props): ReactNode {
  const BlogPostContent = props.content;
  return (
    <BlogPostProvider content={props.content} isBlogPostPage>
      <HtmlClassNameProvider
        className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogPostPage)}
      >
        <BlogPostPageMetadata />
        <BlogPostPageStructuredData />
        <PostPageContent>
          <BlogPostContent />
        </PostPageContent>
      </HtmlClassNameProvider>
    </BlogPostProvider>
  );
}
