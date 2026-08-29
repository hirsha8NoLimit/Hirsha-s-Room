# Hirsha's Room

Next.js / TypeScript / Tailwind CSS で制作した個人ブログ・ポートフォリオサイトです。

技術記事を中心に、趣味の記事や個人で制作したアプリ・Webサイトなどを掲載しています。

## Features

- Markdownによるブログ記事管理
- カテゴリ別の記事絞り込み
- 動的ルーティングによる記事ページ生成
- レスポンシブ対応
- Worksページによる制作物紹介
- 日本語 / 英語の表示切り替え

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Markdown
- gray-matter
- marked

## Screenshot

![Hirsha's Room](public/images/works/hirsha-dev.png)

## Pages

### Blog

Markdownファイルから記事を読み込み、記事一覧・カテゴリ絞り込み・記事詳細ページを表示します。

### About

サイトやプロフィールについて紹介するページです。

### Works

個人で制作したWebサイトやアプリを紹介しています。

現在掲載している制作物：

- Hirsha's Room
- RussianWords

## Project Structure

```text
src/
├── app/
│   ├── about/
│   ├── blog/
│   └── works/
├── components/
├── posts/
├── styles/
└── types/

public/
└── images/
```

ブログ記事は `src/posts/` 配下のMarkdownファイルで管理しています。

## Getting Started

リポジトリをクローンします。

```bash
git clone https://github.com/hirsha8NoLimit/Hirsha-s-Room.git
cd Hirsha-s-Room
```

依存パッケージをインストールします。

```bash
npm install
```

開発サーバーを起動します。

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開きます。

## Build

本番用ビルド：

```bash
npm run build
```

## Author

GitHub: hirsha8NoLimit