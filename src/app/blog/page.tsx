import fs from "fs";
import path from "path";
import matter from "gray-matter";
import BlogFilter from "../../components/BlogFilter";
import type { BlogPostMeta } from "../../types/blog";

const toSlug = (value: string) => value.toLowerCase().trim().replace(/\s+/g, "-");

type RawFrontMatter = Record<string, unknown> & {
  title?: unknown;
  description?: unknown;
  date?: unknown;
  slug?: unknown;
  category?: unknown;
  categories?: unknown;
};

const normalizePost = (data: RawFrontMatter, fallbackSlug: string): BlogPostMeta => {
  const title = typeof data.title === "string" ? data.title : undefined;
  const description = typeof data.description === "string" ? data.description : undefined;
  const date = typeof data.date === "string" ? data.date : undefined;
  const slugValue = typeof data.slug === "string" ? data.slug.trim() : "";
  const slug = slugValue.length > 0 ? slugValue : fallbackSlug;

  const rawCategory = typeof data.category === "string" && data.category.trim().length > 0
    ? data.category
    : "other";
  const categorySlug = toSlug(rawCategory);

  const categoriesRaw = data.categories;
  const categories = Array.isArray(categoriesRaw)
    ? categoriesRaw
        .map((entry) => (typeof entry === "string" ? entry : String(entry ?? "")))
        .filter((entry) => entry.trim().length > 0)
    : typeof categoriesRaw === "string" && categoriesRaw.trim().length > 0
      ? [categoriesRaw]
      : [];

  return {
    ...data,
    title,
    description,
    date,
    slug,
    category: typeof data.category === "string" ? data.category : undefined,
    categories,
    categorySlug,
  };
};

export default function BlogList() {
  const postsDir = path.join(process.cwd(), "src/posts");
  const files = fs.readdirSync(postsDir);

  const posts: BlogPostMeta[] = files
    .filter((filename) => filename.endsWith(".md") || filename.endsWith(".mdx"))
    .map((filename) => {
      const file = fs.readFileSync(path.join(postsDir, filename), "utf-8");
      const { data } = matter<RawFrontMatter>(file);
      const filenameSlug = filename.replace(/\.mdx?$/, "");
      return normalizePost(data, filenameSlug);
    });

  // Sort by date descending (newest first). If date missing or invalid, treat as epoch 0.
  posts.sort((a, b) => {
    const ta = a?.date ? new Date(String(a.date)).getTime() : 0;
    const tb = b?.date ? new Date(String(b.date)).getTime() : 0;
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

      <BlogFilter posts={posts} />
    </section>
  );
}
