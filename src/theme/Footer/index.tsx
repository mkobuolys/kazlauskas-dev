import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import type { ReactNode } from "react";

import { FOOTER_LINKS } from "@site/src/data/site";

import styles from "./styles.module.css";

export default function Footer(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const year = String(siteConfig.customFields?.buildYear ?? "");
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>
          © {year} Mangirdas Kazlauskas ·{" "}
          <a href="/blog/rss.xml">RSS</a> · <Link to="/blog/archive">Archive</Link>
        </span>
        <ul className={styles.links}>
          {FOOTER_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <span className={styles.magic}>Built with Docusaurus &amp; black magic.</span>
      </div>
    </footer>
  );
}
