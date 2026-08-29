import Image from "next/image";

export default function WorksPage() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Works
          </h1>

          <p className="mt-3 text-gray-500">
            個人で制作したアプリやWebサイトを紹介します。
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Blog */}
          <article className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-5 overflow-hidden rounded-xl border border-gray-200">
                <Image
                    src="/images/works/hirsha-dev.png"
                    alt="hirsha.devのスクリーンショット"
                    width={1200}
                    height={750}
                    loading="eager"
                    className="h-auto w-full"
                />
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              hirsha's Room（当サイト）
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Next.jsで制作した個人ブログ・ポートフォリオサイト。
              Markdownによる記事管理やカテゴリ絞り込み、
              レスポンシブ対応などを実装しています。
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Next.js", "TypeScript", "Tailwind CSS", "Markdown"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </article>

          {/* RussianWords */}
          <article className="rounded-2xl border border-gray-200 bg-white p-6">
            <div className="mb-5 h-52 overflow-hidden rounded-xl border border-gray-200">
                <Image
                    src="/images/works/russian-words.png"
                    alt="RussianWordsのスクリーンショット"
                    width={1200}
                    height={750}
                    className="h-full w-full object-contain"
                />
            </div>
            
            <h2 className="text-xl font-bold text-gray-900">
              RussianWords
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              ロシア語学習用に制作したiOS単語帳アプリ。
              単語登録・検索・お気に入り・並び替え・
              四択クイズなどを実装しています。
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Swift", "SwiftUI", "SwiftData", "iOS"].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}