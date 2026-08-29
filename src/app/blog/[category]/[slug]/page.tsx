import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
// Treat single newlines as hard breaks (GitHub-like behavior)
marked.setOptions({ breaks: true });
import { notFound } from "next/navigation";

type FrontMatter = Record<string, unknown> & {
  title?: unknown;
  date?: unknown;
  description?: unknown;
};

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // If slug is missing, return 404 instead of trying to read an "undefined.md" file.
  if (!slug) {
    notFound();
  }

  const filePath = path.join(process.cwd(), "src/posts", `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    notFound();
  }
  const file = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter<FrontMatter>(file);
  const title = typeof data.title === "string" && data.title.trim().length > 0 ? data.title : "タイトル未設定";
  const date = typeof data.date === "string" && data.date.trim().length > 0 ? data.date : null;
  const htmlContent = marked(content);

  return (
    <article>
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
        {title}
      </h1>
      <p className="mb-8 text-sm text-gray-400">
        {date ?? "日付未設定"}
      </p>
      <div className="content" dangerouslySetInnerHTML={{ __html: htmlContent }} />
    </article>
  );
}
