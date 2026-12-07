import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";

import Landing from "../components/landing/Landing";

export default function Home() {
  const description =
    "Mangirdas Kazlauskas — Google Developer Expert for Flutter & Dart from Lithuania. Articles, talks, videos, and open-source projects on Flutter, Dart, and cross-platform mobile development.";

  return (
    <Layout description={description}>
      <Head>
        <meta property="og:type" content="website" />
      </Head>
      <main>
        <Landing />
      </main>
    </Layout>
  );
}
