/**
 * ブログ記事のメタデータを表す型。
 *
 * Markdownのfrontmatterから取得したデータを、
 * 記事一覧・カテゴリページ・PostCardなどで共通して使用する。
 */
export type BlogPostMeta = {
  title?: string;
  description?: string;
  date?: string;

  // 記事を識別し、URLを生成するためのslug。
  slug: string;

  // 記事のカテゴリ情報。
  category?: string;
  categories?: string[];
  categorySlug: string;

  // frontmatterに追加の項目があっても保持できるようにする。
  [key: string]: unknown;
};