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
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">

        {/* サイト名。クリックするとトップページへ戻る */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight !text-gray-900 transition-opacity hover:opacity-60"
        >
          Hirsha&apos;s Room
        </Link>

        {/* サイト内の主要ページへのナビゲーション */}
        <nav className="flex items-center gap-8">
          <Link
            href="/blog"
            className="text-sm font-medium !text-gray-600 transition-colors hover:!text-gray-950"
          >
            Blog
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium !text-gray-600 transition-colors hover:!text-gray-950"
          >
            About
          </Link>

          <Link
            href="/works"
            className="text-sm font-medium !text-gray-600 transition-colors hover:!text-gray-950"
          >
            Works
          </Link>
        </nav>
      </div>
    </header>
  );
}