import { promises as fs } from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * サイト内の markdown 投稿からカテゴリ一覧を抽出して返す（重複除去）
 * - frontmatter の `category` または `categories` をサポート
 * - カテゴリが見つからない投稿は無視する（空配列を返す可能性あり）
 */
export async function getCategories(): Promise<string[]> {
  const postsDir = path.join(process.cwd(), "src", "posts");
   // postsDir が無いときは空配列
  try {
    await fs.access(postsDir);
  } catch {
    return [];
  }

  // md / mdx のみを取得
  const files = (await fs.readdir(postsDir)).filter(
    (f) => f.endsWith(".md") || f.endsWith(".mdx")
  );

  const set = new Set<string>();

  for (const file of files) {
    try {
      const raw = await fs.readFile(path.join(postsDir, file), "utf8");
      const { data } = matter(raw);

      const add = (c: unknown) => {
        if (Array.isArray(c)) {
          c.forEach((v) => set.add(String(v)));
        } else if (c != null) {
          set.add(String(c));
        }
      };

      if (data?.category) add(data.category);
      else if (data?.categories) add(data.categories);
    } catch {
      // 読み込み失敗は無視
    }
  }

  return Array.from(set);
}

export default getCategories;
