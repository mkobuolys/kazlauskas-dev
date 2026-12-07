import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { useColorMode } from "@docusaurus/theme-common";
import clsx from "clsx";
import { type MouseEvent, type ReactNode, useEffect, useState } from "react";

import {
  ACTIVE_EVENT,
  JUMP_EVENT,
  SECTIONS,
  type SectionKey,
} from "@site/src/data/site";

import styles from "./styles.module.css";

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function routeSection(pathname: string): SectionKey | null {
  if (pathname.startsWith("/blog")) return "writing";
  if (pathname.startsWith("/presentations")) return "talks";
  return null;
}

export default function Navbar(): ReactNode {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const { colorMode, setColorMode } = useColorMode();
  const dark = colorMode === "dark";
  const [homeActive, setHomeActive] = useState(-1);

  useEffect(() => {
    if (!isHome) return undefined;
    const onActive = (e: Event) => setHomeActive((e as CustomEvent<number>).detail);
    window.addEventListener(ACTIVE_EVENT, onActive);
    return () => window.removeEventListener(ACTIVE_EVENT, onActive);
  }, [isHome]);

  const active = isHome ? homeActive : SECTIONS.findIndex((s) => s.key === routeSection(pathname));

  const onHomeJump = (index: number, key: SectionKey) => (e: MouseEvent) => {
    e.preventDefault();
    window.history.replaceState(null, "", `#${key}`);
    window.dispatchEvent(new CustomEvent(JUMP_EVENT, { detail: index }));
  };

  const onLogo = (e: MouseEvent) => {
    if (!isHome) return;
    e.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className={clsx("navbar", styles.wrap, isHome && styles.wrapOverlay)}>
      <nav aria-label="Main" className={styles.nav}>
        <Link to="/" onClick={onLogo} className={styles.logo} aria-label="kazlauskas.dev home">
          <span className={styles.full}>kazlauskas</span>
          <span className={styles.short}>mk</span>
          <span className={clsx(styles.full, styles.tld)}>.dev</span>
        </Link>
        <div className={styles.right}>
          <ul className={clsx(styles.items, isHome && styles.dim)}>
            {SECTIONS.map((s, i) => (
              <li key={s.key}>
                {isHome ? (
                  <a
                    href={`#${s.key}`}
                    onClick={onHomeJump(i, s.key)}
                    className={clsx(styles.item, active === i && styles.itemActive)}
                    aria-current={active === i ? "true" : undefined}
                  >
                    {s.label}
                  </a>
                ) : (
                  <Link
                    to={s.to}
                    className={clsx(styles.item, active === i && styles.itemActive)}
                    aria-current={active === i ? "page" : undefined}
                  >
                    {s.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setColorMode(dark ? "light" : "dark")}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </nav>
    </header>
  );
}
