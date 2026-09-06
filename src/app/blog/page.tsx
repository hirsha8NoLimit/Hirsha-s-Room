import fs from "fs";
import path from "path";
import matter from "gray-matter";
import BlogFilter from "../../components/BlogFilter";
import type { BlogPostMeta } from "../../types/blog";

/**
 * 文字列をURLで使用するslug形式へ変換する。
 *
 * 例:
 * "Web Development"
 *      ↓
 * "web-development"
 */
const toSlug = (value: string) =>
  value.toLowerCase().trim().replace(/\s+/g, "-");

/**
 * Markdownのfrontmatterから取得する生データの型。
 *
 * 外部データであるMarkdownの内容は必ずしも期待した型とは限らないため、
 * まずunknownとして受け取り、後から型を確認して正規化する。
 */
type RawFrontMatter = Record<string, unknown> & {
  title?: unknown;
  description?: unknown;
  date?: unknown;
  slug?: unknown;
  category?: unknown;
  categories?: unknown;
};

/**
 * Markdownから取得したfrontmatterを、
 * アプリ内で使用するBlogPostMeta型へ変換する。
 */
const normalizePost = (
  data: RawFrontMatter,
  fallbackSlug: string
): BlogPostMeta => {
  // 各値がstringの場合だけ使用する。
  const title =
    typeof data.title === "string" ? data.title : undefined;

  const description =
    typeof data.description === "string"
      ? data.description
      : undefined;

  const date =
    typeof data.date === "string" ? data.date : undefined;

  // slugが設定されていなければMarkdownのファイル名を使用する。
  const slugValue =
    typeof data.slug === "string" ? data.slug.trim() : "";

  const slug =
    slugValue.length > 0 ? slugValue : fallbackSlug;

  // categoryがない場合は"other"としてURL用slugを生成する。
  const rawCategory =
    typeof data.category === "string" &&
    data.category.trim().length > 0
      ? data.category
      : "other";

  const categorySlug = toSlug(rawCategory);

  /**
   * categoriesは配列・文字列の両方に対応し、
   * 最終的にstring[]へ統一する。
   */
  const categoriesRaw = data.categories;

  const categories = Array.isArray(categoriesRaw)
    ? categoriesRaw
        .map((entry) =>
          typeof entry === "string"
            ? entry
            : String(entry ?? "")
        )
        .filter((entry) => entry.trim().length > 0)
    : typeof categoriesRaw === "string" &&
        categoriesRaw.trim().length > 0
      ? [categoriesRaw]
      : [];

  return {
    ...data,
    title,
    description,
    date,
    slug,
    category:
      typeof data.category === "string"
        ? data.category
        : undefined,
    categories,
    categorySlug,
  };
};

/**
 * ブログ記事一覧ページ。
 *
 * src/posts内のMarkdownファイルを読み込み、
 * frontmatterをBlogPostMeta型へ変換してから
 * 新しい記事順に並べてBlogFilterへ渡す。
 */
export default function BlogList() {
  // src/postsディレクトリのパスを作成する。
  const postsDir = path.join(process.cwd(), "src/posts");

  // postsディレクトリ内のファイル一覧を取得する。
  const files = fs.readdirSync(postsDir);

  const posts: BlogPostMeta[] = files
    // Markdownファイルだけを対象にする。
    .filter(
      (filename) =>
        filename.endsWith(".md") ||
        filename.endsWith(".mdx")
    )
    .map((filename) => {
      // Markdownファイルを文字列として読み込む。
      const file = fs.readFileSync(
        path.join(postsDir, filename),
        "utf-8"
      );

      // gray-matterでfrontmatterを解析する。
      const { data } = matter<RawFrontMatter>(file);

      // slug未設定時に使用するため、拡張子を除いたファイル名を取得する。
      const filenameSlug = filename.replace(/\.mdx?$/, "");

      return normalizePost(data, filenameSlug);
    });

  /**
   * 投稿日の新しい順に記事を並べる。
   * 日付が存在しない、または不正な場合は0として扱う。
   */
  posts.sort((a, b) => {
    const ta = a?.date
      ? new Date(String(a.date)).getTime()
      : 0;

    const tb = b?.date
      ? new Date(String(b.date)).getTime()
      : 0;

    return tb - ta;
  });

  return (
    <section>
      <div className="mb-10">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-gray-400">
          Blog
        </p>

        <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900">
          記事一覧
        </h1>

        <p className="max-w-2xl text-gray-500">
          開発や技術、趣味について書いています。
        </p>
      </div>

      {/* 読み込んだ記事一覧をカテゴリフィルターへ渡す */}
      <BlogFilter posts={posts} />
    </section>
  );
}