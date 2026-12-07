export const EMAIL = "mangirdas@kazlauskas.dev";

export const SUBSCRIBE_FORM_ACTION =
  "https://app.convertkit.com/forms/3672063/subscriptions";

export const SUBSCRIBE_PAGE = "https://pages.kazlauskas.dev/subscribe";

export const YOUTUBE = "https://youtube.com/@mkobuolys";

export const GITHUB = "https://github.com/mkobuolys";

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mangirdas-kazlauskas" },
  { label: "GitHub", href: GITHUB },
  { label: "X", href: "https://x.com/mkobuolys" },
  { label: "YouTube", href: YOUTUBE },
  { label: "Sessionize", href: "https://sessionize.com/mangirdas-kazlauskas" },
];

export const FOOTER_LINKS = [
  ...SOCIAL_LINKS,
  {
    label: "Stack Overflow",
    href: "https://stackoverflow.com/users/15427566/mkobuolys",
  },
];

export type SectionKey = "about" | "talks" | "writing" | "code" | "contact";

export const SECTIONS: { key: SectionKey; label: string; to: string }[] = [
  { key: "about", label: "About", to: "/#about" },
  { key: "talks", label: "Talks", to: "/presentations/" },
  { key: "writing", label: "Writing", to: "/blog/" },
  { key: "code", label: "Code", to: "/#code" },
  { key: "contact", label: "Contact", to: "/#contact" },
];

export const JUMP_EVENT = "kz:jump";
export const ACTIVE_EVENT = "kz:active";
