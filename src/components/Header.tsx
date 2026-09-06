import Link from "next/link";

/**
 * サイト全体で共通して表示するヘッダー。
 *
 * サイト名と、Blog / About / Worksへの
 * ナビゲーションリンクを表示する。
 */
export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex min-h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* サイト名。クリックするとトップページへ戻る */}
        <Link
          href="/"
          className="shrink-0 text-base font-bold tracking-tight !text-gray-900 transition-opacity hover:opacity-60 sm:text-xl"
        >
          Hirsha&apos;s Room
        </Link>

        {/* サイト内の主要ページへのナビゲーション */}
        <nav className="flex min-w-0 items-center gap-4 sm:gap-8">
          <Link
            href="/blog"
            className="text-xs font-medium !text-gray-600 transition-colors hover:!text-gray-950 sm:text-sm"
          >
            Blog
          </Link>

          <Link
            href="/about"
            className="text-xs font-medium !text-gray-600 transition-colors hover:!text-gray-950 sm:text-sm"
          >
            About
          </Link>

          <Link
            href="/works"
            className="text-xs font-medium !text-gray-600 transition-colors hover:!text-gray-950 sm:text-sm"
          >
            Works
          </Link>
        </nav>
      </div>
    </header>
  );
}