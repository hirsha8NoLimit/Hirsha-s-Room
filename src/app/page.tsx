"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import "../i18n";

/**
 * ブログサイトのトップページ。
 *
 * react-i18nextを利用して、選択されている言語に応じた
 * タイトルや説明文を表示する。
 *
 * useTranslation()はReact Hookを使用するため、
 * このコンポーネントはClient Componentとして動作する。
 */
export default function HomePage() {
  // t()を使って翻訳ファイル内のキーから表示する文章を取得する。
  const { t } = useTranslation();

  return (
    <>
      <section className="p-8 space-y-4 min-h-screen pb-24">
        <h1 className="text-3xl font-bold">{t("home.title")}</h1>

        <p className="text-lg">{t("home.description")}</p>

        {/* Next.jsのLinkを使い、ページ全体を再読み込みせずBlogページへ遷移する */}
        <Link
          href="/blog"
          className="inline-block rounded bg-blue-500 px-4 py-2 !text-white no-underline hover:bg-blue-600 hover:no-underline"
        >
          {t("home.blogLink")}
        </Link>
      </section>
    </>
  );
}