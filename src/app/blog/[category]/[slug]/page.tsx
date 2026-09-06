import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import { notFound } from "next/navigation";

/**
 * markedの設定。
 * Markdown内の単一改行もHTMLの改行として扱う。
 */
marked.setOptions({ breaks: true });

/**
 * Markdownのfrontmatterから取得するメタデータの型。
 *
 * 外部データであるため、まずunknownとして受け取り、
 * 使用するときに型を確認する。
 */
type FrontMatter = Record<string, unknown> & {
  title?: unknown;
  date?: unknown;
  description?: unknown;
};

/**
 * ブログ記事の詳細ページ。
 *
 * URLからslugを取得し、対応するMarkdownファイルを読み込む。
 * gray-matterでfrontmatterと本文を分離し、
 * markedでMarkdown本文をHTMLへ変換して表示する。
 */
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // URLの[slug]部分を取得する。
  const { slug } = await params;

  // slugが存在しない場合は404ページを表示する。
  if (!slug) {
    notFound();
  }

  // slugから対応するMarkdownファイルのパスを作成する。
  // 例: /blog/tech/react-category-filter
  //      → src/posts/react-category-filter.md
  const filePath = path.join(
    process.cwd(),
    "src/posts",
    `${slug}.md`
  );

  // 対応するMarkdownファイルが存在しない場合は404にする。
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  // Markdownファイルを文字列として読み込む。
  const file = fs.readFileSync(filePath, "utf-8");

  /**
   * gray-matterでMarkdownを解析する。
   *
   * data    → titleやdateなどのfrontmatter
   * content → Markdown形式の記事本文
   */
  const { data, content } =
    matter<FrontMatter>(file);

  // titleが存在しない場合に備えてデフォルト値を設定する。
  const title =
    typeof data.title === "string" &&
    data.title.trim().length > 0
      ? data.title
      : "タイトル未設定";

  // dateが存在しない場合はnullとして扱う。
  const date =
    typeof data.date === "string" &&
    data.date.trim().length > 0
      ? data.date
      : null;

  // Markdown形式の記事本文をHTMLへ変換する。
  const htmlContent = marked(content);

  return (
    <article>
      {/* 記事タイトル */}
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
        {title}
      </h1>

      {/* 投稿日 */}
      <p className="mb-8 text-sm text-gray-400">
        {date ?? "日付未設定"}
      </p>

      {/* markedで生成したHTMLを記事本文として描画する */}
      <div
        className="content"
        dangerouslySetInnerHTML={{
          __html: htmlContent,
        }}
      />
    </article>
  );
}