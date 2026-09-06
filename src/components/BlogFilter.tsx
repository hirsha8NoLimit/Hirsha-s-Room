"use client";

import { useMemo, useState } from "react";
import PostCard from "./PostCard";
import type { BlogPostMeta } from "../types/blog";

type Props = {
  posts: BlogPostMeta[];
};

/**
 * カテゴリによる記事の絞り込みを行うコンポーネント。
 *
 * 選択されたカテゴリをstateで管理し、
 * 対象の記事だけをPostCardとして表示する。
 */
export default function BlogFilter({ posts }: Props) {
  // 現在選択されているカテゴリを保持する。
  // 初期値は"all"なので、最初はすべての記事を表示する。
  const [selectedCategory, setSelectedCategory] = useState("all");

  /**
   * 記事一覧からカテゴリだけを取り出し、
   * Setを使って重複のないカテゴリ一覧を生成する。
   *
   * postsが変化したときだけ再計算する。
   */
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        posts
          .map((post) => post.category)
          .filter((category): category is string => Boolean(category))
      )
    );

    return unique;
  }, [posts]);

  /**
   * "all"が選択されている場合は全記事を表示し、
   * それ以外の場合は選択されたカテゴリの記事だけを抽出する。
   */
  const filteredPosts =
    selectedCategory === "all"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <>
      {/* カテゴリ選択ボタン */}
      <div className="mb-10 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            selectedCategory === "all"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All
        </button>

        {/* 記事から取得したカテゴリごとにボタンを生成する */}
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              selectedCategory === category
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 選択されたカテゴリに該当する記事をカードとして表示する */}
      <div className="grid gap-5">
        {filteredPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}