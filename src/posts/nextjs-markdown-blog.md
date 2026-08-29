---
title: "Next.jsでMarkdownファイルからブログ記事を生成する"
description: "Next.jsでMarkdownファイルを読み込み、gray-matterとmarkedを使ってブログ記事として表示する方法を紹介します。"
date: "2025-09-07"
category: "Tech"
slug: "nextjs-markdown-blog"
---

## はじめに

個人ブログの記事を、ソースコードに直接書くのではなくMarkdownファイルで管理できるようにしました。

この記事では、Next.jsでMarkdownファイルを読み込み、Front Matterから記事情報を取得し、本文をHTMLへ変換して表示するまでの仕組みを紹介します。

今回使用する主なライブラリは以下の2つです。

- `gray-matter`
- `marked`

## Markdownファイルの構成

記事は`src/posts`ディレクトリに、1記事につき1つのMarkdownファイルとして保存しています。

```text
src/
└── posts/
    ├── nextjs-typescript-tailwind-blog.md
    └── nextjs-markdown-blog.md
```

各Markdownファイルは、Front Matterと記事本文で構成しています。

```md
---
title: "記事タイトル"
description: "記事の概要"
date: "2026-08-28"
category: "Tech"
slug: "article-slug"
---

## はじめに

ここから記事本文を書いていきます。
```

## Markdownファイルを読み込む

まず、Node.jsの`fs`と`path`を使ってMarkdownファイルを読み込みます。

```ts
import fs from "fs";
import path from "path";

const filePath = path.join(
  process.cwd(),
  "src/posts",
  `${slug}.md`
);

const file = fs.readFileSync(filePath, "utf-8");
```

`process.cwd()`は、Node.jsが実行されている現在のプロジェクトディレクトリを取得します。

そこから`path.join()`を使って、

```text
プロジェクトルート
└── src/
    └── posts/
        └── [slug].md
```

というMarkdownファイルへのパスを作っています。

最後に`fs.readFileSync()`を使い、指定したMarkdownファイルを文字列として読み込みます。

## gray-matterでFront Matterを取得する

Markdownファイルを読み込んだら、`gray-matter`を使ってFront Matterと記事本文を分離します。

```ts
import matter from "gray-matter";

const { data, content } = matter(file);
```

`matter()`にMarkdownファイルの内容を渡すと、主に`data`と`content`を取得できます。

```text
Markdownファイル
        ↓
     matter()
      ↙    ↘
   data    content
    ↓        ↓
Front Matter  記事本文
```

例えば、以下のMarkdownがあるとします。

```md
---
title: "Next.jsでMarkdownを使う"
date: "2026-08-28"
category: "Tech"
---

## はじめに

ここから記事本文です。
```

このファイルを`matter()`で処理すると、`data`にはFront Matterの情報が入ります。

```ts
data.title
data.date
data.category
```

一方、`content`にはFront Matterを除いたMarkdown本文が入ります。

```md
## はじめに

ここから記事本文です。
```

このように記事のメタデータと本文を分離することで、タイトルや投稿日は記事一覧で利用し、本文は記事詳細ページで表示するといった使い分けができます。

## markedでMarkdownをHTMLに変換する

`gray-matter`で取得した`content`は、まだMarkdown形式の文字列です。

そのため、ブラウザで見出しやリスト、コードブロックとして表示するために、`marked`を使ってHTMLへ変換します。

```ts
import { marked } from "marked";

const htmlContent = marked(content);
```

例えば、Markdownで以下のように書かれている場合、

```md
## 使用技術

- Next.js
- TypeScript
- Tailwind CSS
```

`marked()`によって、イメージとしては以下のようなHTMLに変換されます。

```html
<h2>使用技術</h2>

<ul>
  <li>Next.js</li>
  <li>TypeScript</li>
  <li>Tailwind CSS</li>
</ul>
```

これによって、Markdownで書いた見出しやリストをHTMLとしてブラウザに表示できるようになります。

### 改行を反映する

今回は`marked`に以下の設定も追加しています。

```ts
marked.setOptions({ breaks: true });
```

`breaks: true`を指定すると、Markdown内の改行をHTMLの改行として扱いやすくなります。

これにより、記事を書くときの改行をブラウザ上の表示にも反映しやすくしています。

## 変換したHTMLをReactで表示する

`marked()`で変換したHTMLは、記事詳細ページでReactから表示します。

今回のブログでは、以下のように`dangerouslySetInnerHTML`を使用しています。

```tsx
<div
  className="content"
  dangerouslySetInnerHTML={{ __html: htmlContent }}
/>
```

通常、Reactでは文字列として渡したHTMLは、そのままHTML要素として描画されません。

`dangerouslySetInnerHTML`を使用することで、`marked()`によって生成されたHTMLを実際のHTMLとしてブラウザに描画できます。

今回の処理をまとめると、以下の流れになります。

```text
Markdownファイル
      ↓
fs.readFileSync()
      ↓
gray-matter
   ↙       ↘
data      content
 ↓           ↓
記事情報    Markdown本文
              ↓
           marked()
              ↓
          HTML文字列
              ↓
dangerouslySetInnerHTML
              ↓
        ブラウザに表示
```

### dangerouslySetInnerHTMLを使う際の注意

`dangerouslySetInnerHTML`は、HTML文字列を直接DOMに挿入するため、外部から受け取った信頼できないHTMLをそのまま表示すると、XSSなどのセキュリティ上の問題につながる可能性があります。

今回のブログでは、自分で作成したMarkdownファイルを読み込んで表示する用途で使用しています。

## 存在しない記事を404にする

URLに指定されたslugに対応するMarkdownファイルが存在しない場合は、Next.jsの`notFound()`を使って404ページを表示します。

```ts
import { notFound } from "next/navigation";

const filePath = path.join(
  process.cwd(),
  "src/posts",
  `${slug}.md`
);

if (!fs.existsSync(filePath)) {
  notFound();
}
```

`fs.existsSync()`を使ってMarkdownファイルが存在するか確認し、存在しない場合は`notFound()`を実行します。

これにより、存在しない記事のURLへアクセスした場合に、ファイル読み込みエラーを発生させるのではなく404として処理できます。

## まとめ

今回は、Next.jsでMarkdownファイルを読み込み、ブログ記事として表示する仕組みを実装しました。

処理の流れをまとめると、以下のようになります。

1. `fs`でMarkdownファイルを読み込む
2. `gray-matter`でFront Matterと本文を分離する
3. `marked`でMarkdown本文をHTMLへ変換する
4. `dangerouslySetInnerHTML`でHTMLを表示する
5. 記事が存在しない場合は`notFound()`で404を表示する

この仕組みによって、新しい記事を追加するときは`src/posts`にMarkdownファイルを追加するだけで、ブログの記事として管理できるようになりました。

今回の実装を通して、Next.jsだけでなく、Node.jsによるファイル操作やMarkdownからHTMLへ変換される流れについても理解を深めることができました。