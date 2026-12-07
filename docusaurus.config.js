// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const codeTheme = {
  plain: { color: "#E6E9E3", backgroundColor: "var(--kz-code)" },
  styles: [
    {
      types: ["comment", "prolog", "doctype", "cdata"],
      style: { color: "#7D7F96", fontStyle: "italic" },
    },
    {
      types: ["keyword", "builtin", "important", "atrule", "selector"],
      style: { color: "#FF8FA3" },
    },
    {
      types: ["string", "char", "attr-value", "regex", "inserted", "url"],
      style: { color: "#9BE39B" },
    },
    { types: ["function", "class-name"], style: { color: "#8BD5FF" } },
    {
      types: ["number", "boolean", "constant", "symbol"],
      style: { color: "#FFB86B" },
    },
    { types: ["operator", "punctuation"], style: { color: "#B9BACB" } },
    {
      types: ["variable", "parameter", "property", "tag", "attr-name"],
      style: { color: "#C6F432" },
    },
    { types: ["deleted"], style: { color: "#FF6B4A" } },
    { types: ["annotation", "decorator"], style: { color: "#C8B6FF" } },
  ],
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Mangirdas Kazlauskas, Expert Flutter Developer",
  tagline: "My personal blog about Flutter, Dart, and tech in general.",
  headTags: [
    {
      tagName: "link",
      attributes: { rel: "preconnect", href: "https://fonts.googleapis.com" },
    },
    {
      tagName: "link",
      attributes: {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "anonymous",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Unbounded:wght@500;600;700&display=swap",
      },
    },
    {
      tagName: "meta",
      attributes: {
        name: "keywords",
        content:
          "Mangirdas Kazlauskas, Google Developer Expert, GDE, Expert Flutter Developer, Flutter Development, Dart Development, Cross-platform App Development, Mobile App Development",
      },
    },
    {
      tagName: "meta",
      attributes: { name: "author", content: "Mangirdas Kazlauskas" },
    },
    {
      tagName: "meta",
      attributes: { property: "og:site_name", content: "kazlauskas.dev" },
    },
    {
      tagName: "meta",
      attributes: { name: "twitter:site", content: "@mkobuolys" },
    },
    {
      tagName: "meta",
      attributes: { name: "twitter:creator", content: "@mkobuolys" },
    },
    {
      tagName: "script",
      attributes: { type: "application/ld+json" },
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": "https://kazlauskas.dev/#person",
            name: "Mangirdas Kazlauskas",
            alternateName: "mkobuolys",
            url: "https://kazlauskas.dev/",
            image: "https://kazlauskas.dev/img/mk_avatar.png",
            jobTitle: "Mobile Tech Lead",
            worksFor: { "@type": "Organization", name: "Billo" },
            description:
              "Google Developer Expert for Flutter & Dart. Mobile Tech Lead, conference speaker, and Flutter Vilnius organiser based in Lithuania.",
            knowsAbout: [
              "Flutter",
              "Dart",
              "Mobile App Development",
              "Cross-platform Development",
              "Software Architecture",
              "Public Speaking",
            ],
            sameAs: [
              "https://x.com/mkobuolys",
              "https://linkedin.com/in/mangirdas-kazlauskas",
              "https://github.com/mkobuolys",
              "https://youtube.com/@mkobuolys",
              "https://sessionize.com/mangirdas-kazlauskas",
              "https://stackoverflow.com/users/15427566/mkobuolys",
            ],
          },
          {
            "@type": "WebSite",
            "@id": "https://kazlauskas.dev/#website",
            url: "https://kazlauskas.dev/",
            name: "kazlauskas.dev",
            description:
              "Mangirdas Kazlauskas personal site about Flutter, Dart, and tech in general.",
            inLanguage: "en",
            publisher: { "@id": "https://kazlauskas.dev/#person" },
            author: { "@id": "https://kazlauskas.dev/#person" },
          },
        ],
      }),
    },
  ],
  url: "https://kazlauskas.dev",
  baseUrl: "/",
  trailingSlash: true,
  onBrokenAnchors: "throw",
  onBrokenLinks: "throw",
  onDuplicateRoutes: "throw",
  favicon: "img/favicon.ico",
  customFields: { buildYear: new Date().getFullYear() },
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
  },

  plugins: [require.resolve("./plugins/posts-data")],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: {
          blogTitle: "Mangirdas Kazlauskas Blog",
          blogDescription:
            "My personal blog about Flutter, Dart, and tech in general.",
          blogSidebarTitle: "All blog posts",
          blogSidebarCount: "ALL",
          editUrl: "https://github.com/mkobuolys/kazlauskas-dev/tree/main",
          onInlineAuthors: "throw",
          onInlineTags: "throw",
          onUntruncatedBlogPosts: "throw",
          showReadingTime: true,
          showLastUpdateTime: true,
        },
        gtag: {
          trackingID: "G-23PB6WRXH9",
          anonymizeIP: true,
        },
        sitemap: {
          lastmod: "date",
          ignorePatterns: [
            "/blog/tags/**",
            "/blog/page/**",
            "/blog/archive",
            "/blog/archive/**",
            "/blog/authors/**",
          ],
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },
      image: "img/mk_avatar.png",
      navbar: {
        title: "kazlauskas.dev",
      },
      prism: {
        theme: codeTheme,
        darkTheme: codeTheme,
        additionalLanguages: ["bash", "dart", "diff", "json"],
      },
      metadata: [],
    }),
};

module.exports = config;
