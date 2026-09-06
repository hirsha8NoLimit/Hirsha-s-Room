import { promises as fs } from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * Markdown記事からカテゴリ一覧を取得する。
 *
 * src/posts 内の .md / .mdx ファイルを読み込み、
 * frontmatterに設定されている category または categories を取得する。
 *
 * Setを使用することで、同じカテゴリが複数の記事に存在していても
 * 重複しないカテゴリ一覧を返す。
 */
export async function getCategories(): Promise<string[]> {
  // process.cwd()を基準にsrc/postsの絶対パスを作成する。
  const postsDir = path.join(process.cwd(), "src", "posts");

  // src/postsが存在しない場合は、カテゴリなしとして空配列を返す。
  try {
    await fs.access(postsDir);
  } catch {
    return [];
  }

  // postsディレクトリ内からMarkdownファイルだけを取得する。
  const files = (await fs.readdir(postsDir)).filter(
    (f) => f.endsWith(".md") || f.endsWith(".mdx")
  );

  // Setを使い、同じカテゴリが重複して追加されるのを防ぐ。
  const set = new Set<string>();

  // Markdownファイルを1件ずつ読み込む。
  for (const file of files) {
    try {
      const raw = await fs.readFile(
        path.join(postsDir, file),
        "utf8"
      );

      // gray-matterでMarkdownのfrontmatterを解析する。
      const { data } = matter(raw);

      /**
       * categoryが単一の値でも配列でも扱えるようにする。
       *
       * category: Tech
       *
       * のような形式だけでなく、
       *
       * categories:
       *   - Tech
       *   - React
       *
       * のような形式にも対応できる。
       */
      const add = (c: unknown) => {
        if (Array.isArray(c)) {
          c.forEach((v) => set.add(String(v)));
        } else if (c != null) {
          set.add(String(c));
        }
      };

      // categoryを優先し、なければcategoriesを使用する。
      if (data?.category) {
        add(data.category);
      } else if (data?.categories) {
        add(data.categories);
      }
    } catch {
      // 1つの記事の読み込みに失敗しても、
      // 他の記事からカテゴリを取得できるよう処理を継続する。
    }
  }

  // Setを通常のstring[]へ変換して返す。
  return Array.from(set);
}

export default getCategories;