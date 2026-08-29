---
title: "Next.js + TypeScript + Tailwind CSSで個人ブログを作ってみた"
description: "Next.js、TypeScript、Tailwind CSSを使って個人ブログを制作したので、構成や実装について紹介します。"
date: "2025-03-16"
category: "Tech"
slug: "nextjs-typescript-tailwind-blog"
---
## はじめに

Next.js、TypeScript、Tailwind CSSの学習を兼ねて、個人ブログサイトを制作しました。

このブログでは、Markdownファイルから記事を読み込み、記事一覧やカテゴリごとの絞り込み、記事詳細ページなどを表示できるようにしています。

今回は、ブログ制作で使用した技術や構成、実装した機能についてまとめます。

## 使用技術

今回のブログでは、主に以下の技術を使用しています。

- Next.js
- React
- TypeScript
- Tailwind CSS
- Markdown
- gray-matter

## ブログの構成

このブログは、Next.jsのApp Routerを使用して構築しています。

主なディレクトリ構成は以下のようになっています。

```text
src/
├── app/
│   ├── blog/
│   ├── about/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── PostCard.tsx
│   └── BlogFilter.tsx
├── posts/
├── styles/
│   └── globals.css
└── types/
 ```

### ここで覚えておきたいところ

今回の構成だと、

- `app` → **ページ・URLを作る**
- `components` → **HeaderやPostCardなどの再利用可能な部品**
- `posts` → **記事そのもの**
- `styles` → **CSS**
- `types` → **TypeScriptの型定義**

という役割分担になっています。

特にNext.jsの **App Router** では、

```text
app/
└── about/
    └── page.tsx
```

## Markdownから記事を読み込む仕組み

ブログの記事は、`src/posts`ディレクトリにMarkdownファイルとして保存しています。

各Markdownファイルの先頭には、Front Matterを記述しています。

```yaml
---
title: "記事タイトル"
description: "記事の概要"
date: "2026-08-26"
category: "Tech"
slug: "article-slug"
---
```

記事一覧を表示するときは、Node.jsの`fs`を使ってMarkdownファイルを読み込み、`gray-matter`を使ってFront Matterを取得しています。

これにより、記事を追加するときは新しいMarkdownファイルを`posts`ディレクトリに追加するだけで管理できるようにしました。

## カテゴリ絞り込み機能

記事一覧では、カテゴリごとに記事を絞り込める機能を実装しました。

カテゴリの選択状態は、Reactの`useState`を使って管理しています。

```tsx
const [selectedCategory, setSelectedCategory] = useState("all");
```

`All`が選択されている場合はすべての記事を表示し、それ以外の場合は`filter()`を使って選択されたカテゴリの記事だけを取得します。

```tsx
const filteredPosts =
  selectedCategory === "all"
    ? posts
    : posts.filter((post) => post.category === selectedCategory);
```

カテゴリのボタンをクリックすると`selectedCategory`が更新され、それに合わせて表示される記事も切り替わります。

この機能は`BlogFilter.tsx`としてコンポーネント化し、記事データを`props`で受け取る構成にしました。

## 記事カードのUI

記事一覧では、各記事をカード形式で表示しています。

記事カードには、カテゴリ、投稿日、タイトル、概要を表示し、カード全体をクリックすると記事詳細ページへ移動できるようにしています。

Tailwind CSSを使って、角丸、ボーダー、余白、ホバー時の影などを設定しました。

```tsx
<Link
  href={href}
  className="group block rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg"
>
```

`group`を指定することで、カードにホバーしたときに子要素にもスタイルを適用できるようにしています。

例えば、記事タイトルには以下のような指定をしています。

```tsx
<h2 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-gray-600">
  {title}
</h2>
```

また、「Read more」の矢印には`group-hover:translate-x-1`を指定し、ホバー時に少し右へ動くようにしました。

大きなアニメーションは使わず、シンプルなデザインの中で操作できる部分が分かるようにしています。

## レスポンシブ対応

PCだけでなく、スマートフォンでも読みやすいようにレスポンシブ対応を行いました。

Tailwind CSSのレスポンシブ用クラスを使い、画面幅に応じて文字サイズやレイアウトが変わるようにしています。

例えば、記事タイトルは以下のようにしています。

```tsx
<h1 className="text-3xl font-bold md:text-4xl">
  {title}
</h1>
```

`md:text-4xl`を指定することで、通常は`text-3xl`、一定以上の画面幅では`text-4xl`が適用されます。

また、カテゴリボタンには`flex-wrap`を使用し、画面幅が狭い場合は自動的に折り返されるようにしました。

スマートフォンの表示も確認し、横スクロールが発生しないことや、記事カードやFooterが画面からはみ出さないことを確認しました。

## まとめ

今回は、Next.js、TypeScript、Tailwind CSSを使って個人ブログを制作しました。

Markdownによる記事管理、カテゴリ絞り込み、記事カード、レスポンシブ対応など、ブログとして必要な基本機能を実装することができました。

特に、ReactのState管理やコンポーネント分割、Next.jsのApp Router、Tailwind CSSによるスタイリングなど、実際にサイトを作りながら学ぶことができました。

今後もこのブログに技術記事を追加しながら、機能改善や新しい技術の学習に活用していきたいと思います。