import "../styles/globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "leaflet/dist/leaflet.css";

/**
 * サイト全体で使用するメタデータ。
 * Next.jsによってHTMLのtitleやdescriptionとして使用される。
 */
export const metadata = {
  title: "My Simple Blog",
  description: "ホワイトベースのシンプルブログ",
};

/**
 * アプリ全体の共通レイアウト。
 *
 * 各ページの内容はchildrenとして受け取り、
 * HeaderとFooterの間に表示する。
 *
 * app配下の各ページで共通して使用されるため、
 * HeaderやFooterを各page.tsxで個別に配置する必要がない。
 */
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="flex flex-col min-h-screen">
        {/* サイト全体で共通のヘッダー */}
        <Header />

        {/* 各page.tsxの内容を表示するメイン領域 */}
        <div className="layout-row flex-1 flex">
          <main className="container flex-1 min-h-0 pb-24">
            {children}
          </main>
        </div>

        {/* サイト全体で共通のフッター */}
        <Footer />
      </body>
    </html>
  );
}