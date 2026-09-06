import Link from "next/link";
import type { BlogPostMeta } from "../types/blog";

/**
 * カテゴリ名をURLで使用できるslug形式へ変換する。
 *
 * 例:
 * "Web Development"
 *      ↓
 * "web-development"
 */
const toSlug = (source: string) =>
  source.toLowerCase().trim().replace(/\s+/g, "-");

/**
 * ブログ一覧に表示する1記事分のカード。
 *
 * 親コンポーネントからBlogPostMeta型のpostをPropsとして受け取り、
 * 記事タイトル・カテゴリ・日付・概要を表示する。
 *
 * カード全体をNext.jsのLinkにすることで、
 * クリックすると記事詳細ページへ遷移する。
 */
export default function PostCard({ post }: { post: BlogPostMeta }) {
  /**
   * URLに使用するカテゴリslugを決定する。
   *
   * categorySlugが設定されていればそれを優先し、
   * なければcategoryからslugを生成する。
   * category自体もなければ"other"を使用する。
   */
  const categoryPath =
    post.categorySlug ||
    (post.category ? toSlug(post.category) : "other");

  // Markdownファイルなどから取得した記事固有のslug。
  const articleSlug = post.slug;

  // 記事詳細ページへのURLを組み立てる。
  // 例: /blog/tech/react-category-filter
  const href = `/blog/${categoryPath}/${articleSlug}`;

  /**
   * 各データが想定したstring型でなかった場合でも
   * 画面が崩れないよう、表示用のデフォルト値を設定する。
   */
  const title =
    typeof post.title === "string" ? post.title : "タイトル未設定";

  const formattedDate =
    typeof post.date === "string" ? post.date : "日付未設定";

  const description =
    typeof post.description === "string"
      ? post.description
      : "概要は未設定です。";

  const category =
    typeof post.category === "string" ? post.category : "Other";

  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg"
      aria-label={`Read article ${title}`}
    >
      {/* カテゴリと投稿日 */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
          {category}
        </span>

        <time className="text-sm text-gray-400">
          {formattedDate}
        </time>
      </div>

      {/* 記事タイトル */}
      <h2 className="mb-3 text-xl font-bold tracking-tight text-gray-900 transition-colors group-hover:text-gray-600">
        {title}
      </h2>

      {/* 記事の概要 */}
      <p className="text-sm leading-6 text-gray-500">
        {description}
      </p>

      {/* カードが記事詳細へのリンクであることを示す表示 */}
      <div className="mt-5 text-sm font-medium text-gray-900">
        Read more
        <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}