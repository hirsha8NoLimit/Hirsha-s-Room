export type BlogPostMeta = {
  title?: string;
  description?: string;
  date?: string;
  slug: string;
  category?: string;
  categories?: string[];
  categorySlug: string;
  [key: string]: unknown;
};
