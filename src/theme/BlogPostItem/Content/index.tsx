import { useBlogPost } from "@docusaurus/plugin-content-blog/client";
import type { WrapperProps } from "@docusaurus/types";
import Content from "@theme-original/BlogPostItem/Content";
import type ContentType from "@theme/BlogPostItem/Content";
import type { ReactNode } from "react";

type Props = WrapperProps<typeof ContentType>;

export default function ContentWrapper(props: Props): ReactNode {
  const { isBlogPostPage } = useBlogPost();

  return (
    <>
      <Content {...props} />
      {isBlogPostPage && <p className="kz-signoff">Save trees. Stay SOLID. Thanks for reading.</p>}
    </>
  );
}
