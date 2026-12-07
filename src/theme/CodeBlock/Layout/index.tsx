import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { useCodeBlockContext } from "@docusaurus/theme-common/internal";
import Container from "@theme/CodeBlock/Container";
import Content from "@theme/CodeBlock/Content";
import WordWrapButton from "@theme/CodeBlock/Buttons/WordWrapButton";
import type { Props } from "@theme/CodeBlock/Layout";
import styles from "./styles.module.css";

const SHELL = new Set(["bash", "sh", "shell", "console", "zsh", "terminal"]);
const PLAIN = new Set(["text", "plaintext", "txt"]);

function label(title: ReactNode, language: string | undefined): ReactNode {
  if (title) return title;
  if (!language || PLAIN.has(language)) return "text";
  if (SHELL.has(language)) return "terminal";
  return language;
}

function CopyButton({ code }: { code: string }): ReactNode {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | undefined>(undefined);
  const copy = useCallback(() => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => setCopied(false), 1500);
    });
  }, [code]);
  useEffect(() => () => window.clearTimeout(timeout.current), []);
  return (
    <button
      type="button"
      className={styles.copy}
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code to clipboard"}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function CodeBlockLayout({ className }: Props): ReactNode {
  const { metadata, wordWrap } = useCodeBlockContext();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <Container as="div" className={clsx(className, metadata.className)}>
      <div className={styles.head}>
        <span className={styles.label}>
          {label(metadata.title, metadata.language)}
        </span>
        {mounted && <CopyButton code={metadata.code} />}
      </div>
      <div className={styles.content}>
        <Content />
        {mounted && wordWrap.isCodeScrollable && (
          <div className={styles.wrapButton}>
            <WordWrapButton />
          </div>
        )}
      </div>
    </Container>
  );
}
