import "../styles/globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "leaflet/dist/leaflet.css";

export const metadata = {
  title: "My Simple Blog",
  description: "ホワイトベースのシンプルブログ",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="flex flex-col min-h-screen">
        <Header />

        {/* メインとサイドバーを横並びに */}
        <div className="layout-row flex-1 flex">
          <main className="container flex-1 min-h-0 pb-24" style={{ flex: 1, paddingRight: "2rem" }}>
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}