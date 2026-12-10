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

export const SECTION_KEYS = ["about", "talks", "writing", "code", "contact"] as const;

export const NAV_LINKS = [
  { label: "Blog", to: "/blog/", match: "/blog" },
  { label: "Talks", to: "/presentations/", match: "/presentations" },
  { label: "Contact", to: "/#contact", section: SECTION_KEYS.indexOf("contact") },
];

export const JUMP_EVENT = "kz:jump";
