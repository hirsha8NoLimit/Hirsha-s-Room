export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl">
      {/* タイトル */}
      <div className="mb-12">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-gray-400">
          About
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          About Me
        </h1>
      </div>

      {/* 自己紹介 */}
      <div className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          Profile
        </h2>

        <p className="leading-8 text-gray-600">
          Webエンジニアとして働きながら、モダンなWeb開発について学習しています。
          このサイトでは、開発で学んだことや技術、趣味について発信しています。
        </p>
      </div>

      {/* 技術スタック */}
      <div className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          Tech Stack
        </h2>

        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "TypeScript",
            "Next.js",
            "Tailwind CSS",
            "Java",
            "AWS",
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* このサイトについて */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          About This Site
        </h2>

        <p className="leading-8 text-gray-600">
          React、TypeScript、Next.js、Tailwind CSSの学習を兼ねて制作した
          個人ブログサイトです。記事はMarkdown形式で管理しています。
        </p>
      </div>
    </section>
  );
}