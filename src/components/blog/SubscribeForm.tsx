import clsx from "clsx";
import { type ReactNode, useId } from "react";

import { SUBSCRIBE_FORM_ACTION } from "@site/src/data/site";

import styles from "./blog.module.css";

export default function SubscribeForm({
  tone = "default",
}: {
  tone?: "default" | "accent";
}): ReactNode {
  const id = useId();
  return (
    <form
      action={SUBSCRIBE_FORM_ACTION}
      method="post"
      target="_blank"
      className={clsx(styles.subForm, tone === "accent" && styles.subFormAccent)}
    >
      <label htmlFor={id} className="kz-visually-hidden">
        Email address
      </label>
      <input
        id={id}
        name="email_address"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        className={styles.subInput}
      />
      <button type="submit" className={styles.subButton}>
        Subscribe
      </button>
    </form>
  );
}
