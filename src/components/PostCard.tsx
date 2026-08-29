import Link from "next/link";
import type { BlogPostMeta } from "../types/blog";

const toSlug = (source: string) =>
  source.toLowerCase().trim().replace(/\s+/g, "-");

export default function PostCard({ post }: { post: BlogPostMeta }) {
  const categoryPath =
    post.categorySlug ||
    (post.category ? toSlug(post.category) : "other");

  const articleSlug = post.slug;
  const href = `/blog/${categoryPath}/${articleSlug}`;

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
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
          {category}
        </span>

        <time className="text-sm text-gray-400">
          {formattedDate}
        </time>
      </div>

      <h2 className="mb-3 text-xl font-bold tracking-tight text-gray-900 transition-colors group-hover:text-gray-600">
        {title}
      </h2>

      <p className="text-sm leading-6 text-gray-500">
        {description}
      </p>

      <div className="mt-5 text-sm font-medium text-gray-900">
        Read more
        <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}