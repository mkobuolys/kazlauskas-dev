import Link from "@docusaurus/Link";
import type { Props } from "@theme/NotFound/Content";
import clsx from "clsx";
import type { ReactNode } from "react";

import styles from "./styles.module.css";

export default function NotFoundContent({ className }: Props): ReactNode {
  return (
    <main className={clsx("kz-container", styles.page, className)}>
      <svg viewBox="0 0 132 120" className={styles.sign} aria-hidden="true">
        <rect x="20" y="56" width="8" height="62" className={styles.post} />
        <rect x="104" y="56" width="8" height="62" className={styles.post} />
        <path d="M6 10 Q6 4 12 4 H120 Q126 4 126 10 V60 Q126 66 120 66 H12 Q6 66 6 60 Z" className={styles.board} />
        <text x="68" y="42" textAnchor="middle" className={styles.shadow}>404</text>
        <text x="66" y="40" textAnchor="middle" className={styles.code}>404</text>
        <text x="66" y="56" textAnchor="middle" className={styles.small}>fairway not found</text>
      </svg>
      <div className={styles.eyebrow}>Out of bounds · +1 stroke</div>
      <h1 className={styles.title}>This page went into the pond.</h1>
      <p className={styles.dek}>
        The link might be old, or the page moved. Take a drop and try one of these instead.
      </p>
      <div className={styles.actions}>
        <Link to="/" className={styles.primary}>
          Back to the tee
        </Link>
        <Link to="/blog/" className={styles.secondary}>
          Read the blog
        </Link>
        <Link to="/blog/archive" className={styles.secondary}>
          Browse the archive
        </Link>
      </div>
    </main>
  );
}
