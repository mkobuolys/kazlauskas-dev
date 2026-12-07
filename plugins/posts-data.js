const fs = require("fs/promises");
const path = require("path");

const BLOG_PLUGIN = "docusaurus-plugin-content-blog";

/** @type {import('@docusaurus/types').PluginModule} */
module.exports = function postsDataPlugin(context) {
  const outDir = path.join(context.generatedFilesDir, "posts-data");
  const outFile = path.join(outDir, "posts.js");

  return {
    name: "posts-data",

    async allContentLoaded({ allContent }) {
      const blog = allContent[BLOG_PLUGIN]?.default;
      const posts = (blog?.blogPosts ?? []).filter((p) => !p.metadata.unlisted);
      const imports = [];
      const entries = posts.map(({ metadata }, i) => {
        const image = metadata.frontMatter.image;
        let imageExpr = "undefined";
        if (typeof image === "string" && /^https?:\/\//.test(image)) {
          imageExpr = JSON.stringify(image);
        } else if (typeof image === "string" && image.startsWith("/")) {
          imageExpr = JSON.stringify(path.posix.join(context.baseUrl, image));
        } else if (typeof image === "string") {
          const request = image.startsWith("@site/")
            ? image
            : path.posix.join(path.posix.dirname(metadata.source), image);
          imports.push(`import image${i} from ${JSON.stringify(request)};`);
          imageExpr = `image${i}`;
        }
        const data = {
          title: metadata.title,
          permalink: metadata.permalink,
          date: new Date(metadata.date).toISOString(),
          readingTime: metadata.readingTime,
          description: metadata.description,
          tags: metadata.tags.map((t) => ({ label: t.label, permalink: t.permalink })),
        };
        return `  { ...${JSON.stringify(data)}, image: ${imageExpr} },`;
      });
      const source = `${imports.join("\n")}\n\nexport default [\n${entries.join("\n")}\n];\n`;
      await fs.mkdir(outDir, { recursive: true });
      const current = await fs.readFile(outFile, "utf8").catch(() => "");
      if (current !== source) await fs.writeFile(outFile, source);
    },

    configureWebpack() {
      return { resolve: { alias: { "@posts-data": outFile } } };
    },
  };
};
