---
title: "React + TypeScriptでカテゴリ絞り込み機能を実装する"
description: "ReactのuseStateやuseMemo、filterを使って、ブログ記事をカテゴリごとに絞り込む機能を実装する方法を紹介します。"
date: "2026-02-21"
category: "Tech"
slug: "react-category-filter"
---

## はじめに

ブログの記事が増えてくると、カテゴリごとに記事を絞り込める機能があると便利です。

今回制作したブログでは、記事一覧の上部にカテゴリボタンを配置し、選択したカテゴリの記事だけを表示できるようにしました。

この記事では、ReactとTypeScriptを使ってカテゴリ絞り込み機能を実装する方法を紹介します。

今回主に使用するReactの機能は以下です。

- `useState`
- `useMemo`
- `props`
- `filter()`

## コンポーネントの構成

カテゴリ絞り込み機能は、`BlogFilter.tsx`というコンポーネントとして実装しました。

記事一覧ページから記事データを`props`として受け取り、そのデータをカテゴリによって絞り込みます。

```tsx
type Props = {
  posts: BlogPostMeta[];
};

export default function BlogFilter({ posts }: Props) {
  // カテゴリ絞り込み処理
}
```

`BlogPostMeta[]`は、複数の記事データが入った配列を表しています。

記事一覧ページからは、以下のように記事データを渡します。

```tsx
<BlogFilter posts={posts} />
```

これによって、記事データを取得する処理と、画面上で記事を絞り込む処理を別のコンポーネントに分けています。

## useStateで選択中のカテゴリを管理する

現在どのカテゴリが選択されているかは、Reactの`useState`を使って管理しています。

```tsx
const [selectedCategory, setSelectedCategory] = useState("all");
```

`selectedCategory`には現在選択されているカテゴリが入り、`setSelectedCategory`を使ってその値を変更します。

初期値には`"all"`を指定しているため、最初にページを開いたときはすべての記事が表示されます。

例えば、`Tech`カテゴリのボタンをクリックした場合は、

```tsx
setSelectedCategory("Tech");
```

が実行され、`selectedCategory`の値が`"Tech"`に変わります。

Stateが更新されるとReactがコンポーネントを再レンダリングするため、選択されたカテゴリに応じて表示内容を切り替えることができます。

## useMemoでカテゴリ一覧を作る

カテゴリボタンは固定で記述するのではなく、記事データからカテゴリ一覧を生成しています。

```tsx
const categories = useMemo(() => {
  return Array.from(
    new Set(
      posts
        .map((post) => post.category)
        .filter((category): category is string => Boolean(category))
    )
  );
}, [posts]);
```

まず`map()`を使って、それぞれの記事から`category`だけを取り出します。

```tsx
posts.map((post) => post.category)
```

例えば記事データが以下の場合、

```text
Tech
Tech
Life
Tech
```

このままでは同じカテゴリが複数存在します。

そこで`Set`を使って重複を取り除き、

```text
Tech
Life
```

というカテゴリ一覧を作ります。

最後に`Array.from()`を使って、`Set`を配列へ変換しています。

`useMemo`を使うことで、`posts`が変わったときにカテゴリ一覧を再計算するようにしています。

## filter()で記事を絞り込む

選択されたカテゴリに応じて表示する記事を変更するために、JavaScriptの`filter()`を使用しています。

```tsx
const filteredPosts =
  selectedCategory === "all"
    ? posts
    : posts.filter(
        (post) => post.category === selectedCategory
      );
```

`selectedCategory`が`"all"`の場合は、絞り込みを行わず`posts`をそのまま使用します。

それ以外のカテゴリが選択されている場合は、`filter()`を使ってカテゴリが一致する記事だけを取り出します。

例えば`selectedCategory`が`"Tech"`の場合、

```tsx
posts.filter(
  (post) => post.category === "Tech"
);
```

という処理になり、`category`が`"Tech"`の記事だけが新しい配列として返されます。

元の`posts`自体を書き換えるのではなく、条件に一致した記事から新しい配列を作っているのもポイントです。

## カテゴリボタンでStateを更新する

カテゴリボタンをクリックすると、`setSelectedCategory()`を使って選択中のカテゴリを変更します。

例えば、カテゴリ一覧は以下のように表示しています。

```tsx
{categories.map((category) => (
  <button
    key={category}
    onClick={() => setSelectedCategory(category)}
  >
    {category}
  </button>
))}
```

ボタンがクリックされると、

```tsx
setSelectedCategory(category);
```

が実行され、`selectedCategory`の値が変更されます。

Stateが更新されるとReactがコンポーネントを再レンダリングするため、先ほど作った`filteredPosts`も新しいカテゴリを使って再計算されます。

そして、絞り込まれた記事を`PostCard`として表示します。

```tsx
{filteredPosts.map((post) => (
  <PostCard
    key={post.slug}
    post={post}
  />
))}
```

この流れによって、ページ遷移を行わずにカテゴリごとの記事表示を切り替えることができます。

## 選択中のカテゴリのスタイルを変更する

現在選択されているカテゴリが分かるように、`selectedCategory`の値によってボタンのスタイルを切り替えています。

```tsx
className={`rounded-full px-4 py-2 text-sm font-medium transition ${
  selectedCategory === category
    ? "bg-gray-900 text-white"
    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
}`}
```

`selectedCategory`とボタンの`category`が一致している場合は、背景を黒、文字を白にします。

一致していない場合は、グレーの背景を表示します。

これによって、現在どのカテゴリが選択されているのかを視覚的に確認できるようにしています。

ReactのStateは記事の絞り込みだけでなく、UIのスタイル切り替えにも利用できます。

## まとめ

今回は、ReactとTypeScriptを使ってブログの記事をカテゴリごとに絞り込む機能を実装しました。

処理の流れをまとめると、以下のようになります。

1. `props`で記事データを受け取る
2. `useState`で選択中のカテゴリを管理する
3. `useMemo`で記事からカテゴリ一覧を生成する
4. `filter()`で選択されたカテゴリの記事を取り出す
5. Stateの変更によってReactが再レンダリングする
6. 絞り込まれた記事を`PostCard`として表示する

今回の実装を通して、ReactのState管理だけでなく、`props`によるデータの受け渡しや、配列の`map()`、`filter()`、`Set`などについても学ぶことができました。

シンプルな機能ですが、Reactで「Stateが変わるとUIも変わる」という基本的なデータの流れを理解する良い題材になりました。

