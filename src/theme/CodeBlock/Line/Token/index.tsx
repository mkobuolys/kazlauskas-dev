import type { Props } from "@theme/CodeBlock/Line/Token";
import type { ReactNode } from "react";

const isUrl = (str: string): boolean => {
  try {
    return Boolean(new URL(str));
  } catch {
    return false;
  }
};

const extractUrlFromString = (str: string): string | null => {
  const urlRegex = /(https?:\/\/[^\s'"]+)/g;
  const match = str.match(urlRegex);
  return match ? match[0] : null;
};

export default function CodeBlockLineToken({
  line,
  token,
  ...props
}: Props): ReactNode {
  const url = extractUrlFromString(token.content);
  if (url && isUrl(url)) {
    return (
      <a {...props} href={url} target="_blank" rel="noopener noreferrer" />
    );
  }
  return <span {...props} />;
}
