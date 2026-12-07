declare module "@posts-data" {
  export type PostSummary = {
    title: string;
    permalink: string;
    date: string;
    readingTime?: number;
    description?: string;
    tags: { label: string; permalink: string }[];
    image?: string;
  };
  const posts: PostSummary[];
  export default posts;
}
