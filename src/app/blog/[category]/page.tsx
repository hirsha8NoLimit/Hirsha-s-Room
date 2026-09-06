import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import PostCard from "../../../components/PostCard";
import { notFound } from "next/navigation";
import type { BlogPostMeta } from "../../../types/blog";

/**
 * カテゴリ名をURLで使用できるslug形式へ変換する。
 */
const toSlug = (value: string) =>
  value.toLowerCase().trim().replace(/\s+/g, "-");

/**
 * Markdownのfrontmatterから取得する生データの型。
 * 値はまずunknownとして受け取り、normalizePostで型を確認する。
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
 * Markdownから取得したfrontmatterを
 * アプリ内で使用するBlogPostMeta型へ変換する。
 */
const normalizePost = (
  data: RawFrontMatter,
  fallbackSlug: string
): BlogPostMeta => {
  const title =
    typeof data.title === "string" ? data.title : undefined;

  const description =
    typeof data.description === "string"
      ? data.description
      : undefined;

  const date =
    typeof data.date === "string" ? data.date : undefined;

  // slugが未設定の場合はMarkdownのファイル名を使用する。
  const slugValue =
    typeof data.slug === "string" ? data.slug.trim() : "";

  const slug =
    slugValue.length > 0 ? slugValue : fallbackSlug;

  // メインカテゴリが存在しない場合はotherとして扱う。
  const primaryCategory =
    typeof data.category === "string" &&
    data.category.trim().length > 0
      ? data.category
      : "other";

  // categoriesをstring[]へ統一する。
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
    categorySlug: toSlug(primaryCategory),
  };
};

/**
 * カテゴリ別の記事一覧ページ。
 *
 * URLの[category]を受け取り、
 * src/posts内のMarkdownから該当カテゴリの記事だけを抽出する。
 */
export default async function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  /**
   * URLに含まれるカテゴリ名はパーセントエンコードされている
   * 場合があるため、比較前にデコードする。
   */
  const rawParam = params?.category;

  if (!rawParam) {
    return notFound();
  }

  let category = String(rawParam);

  // URLエンコードされたカテゴリ名をデコードする。
  try {
    category = decodeURIComponent(category);
  } catch {
    // デコードできない場合は元の値をそのまま使用する。
  }

  // 二重エンコードされている場合に備えて、もう一度デコードする。
  if (category.includes("%25")) {
    try {
      category = decodeURIComponent(category);
    } catch {
      // デコードできない場合は現在の値をそのまま使用する。
    }
  }

  /**
   * Unicode表現・大文字小文字・前後の空白による違いをなくし、
   * カテゴリ比較用の文字列へ統一する。
   */
  const normCategory = category.normalize
    ? category.normalize("NFC").toLowerCase().trim()
    : category.toLowerCase().trim();

  const postsDir = path.join(
    process.cwd(),
    "src/posts"
  );

  // postsディレクトリが存在しない場合は投稿なしとして表示する。
  if (!fs.existsSync(postsDir)) {
    return (
      <section>
        <h1>カテゴリ: {category}</h1>
        <p>投稿が見つかりません。</p>
      </section>
    );
  }

  // Markdownファイルだけを取得する。
  const files = fs
    .readdirSync(postsDir)
    .filter(
      (f) =>
        f.endsWith(".md") ||
        f.endsWith(".mdx")
    );

  /**
   * 各Markdownを読み込み、
   * BlogPostMeta型へ変換する。
   */
  const mapped: BlogPostMeta[] = files.map(
    (filename) => {
      const file = fs.readFileSync(
        path.join(postsDir, filename),
        "utf-8"
      );

      const { data } =
        matter<RawFrontMatter>(file);

      const filenameSlug =
        filename.replace(/\.mdx?$/, "");

      return normalizePost(
        data,
        filenameSlug
      );
    }
  );

  /**
   * URLで指定されたカテゴリと一致する記事だけを抽出する。
   *
   * category / categories / categorySlugの
   * いずれの形式でも比較できるようにしている。
   */
  const posts = mapped.filter((post) => {
    const postCat =
      post.category ??
      post.categories ??
      post.categorySlug;

    if (!postCat) {
      return false;
    }

    // 複数カテゴリの場合は、どれか1つが一致すれば対象とする。
    if (Array.isArray(postCat)) {
      return postCat
        .map((c) =>
          String(c).toLowerCase().trim()
        )
        .some(
          (c) =>
            c === normCategory ||
            toSlug(c) === normCategory
        );
    }

    const normalizedPostCat =
      String(postCat).toLowerCase().trim();

    const postCatAsSlug =
      toSlug(normalizedPostCat);

    return (
      normalizedPostCat === normCategory ||
      postCatAsSlug === normCategory
    );
  });

  // 該当記事を投稿日が新しい順に並べる。
  posts.sort((a, b) => {
    const ta = a?.date
      ? new Date(String(a.date)).getTime()
      : 0;

    const tb = b?.date
      ? new Date(String(b.date)).getTime()
      : 0;

    return tb - ta;
  });

  // 該当カテゴリの記事が0件の場合。
  if (posts.length === 0) {
    return (
      <section>
        <p>投稿が見つかりません。</p>

        <p>
          <Link href="/blog">
            一覧に戻る
          </Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <div className="post-list">
        {/* 該当カテゴリの記事をカードとして表示する */}
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            post={post}
          />
        ))}
      </div>
    </section>
  );
}