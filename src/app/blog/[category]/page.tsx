import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import PostCard from "../../../components/PostCard";
import { notFound } from "next/navigation";
import type { BlogPostMeta } from "../../../types/blog";

const toSlug = (value: string) => value.toLowerCase().trim().replace(/\s+/g, "-");

type RawFrontMatter = Record<string, unknown> & {
	title?: unknown;
	description?: unknown;
	date?: unknown;
	slug?: unknown;
	category?: unknown;
	categories?: unknown;
};

const normalizePost = (data: RawFrontMatter, fallbackSlug: string): BlogPostMeta => {
	const title = typeof data.title === "string" ? data.title : undefined;
	const description = typeof data.description === "string" ? data.description : undefined;
	const date = typeof data.date === "string" ? data.date : undefined;
	const slugValue = typeof data.slug === "string" ? data.slug.trim() : "";
	const slug = slugValue.length > 0 ? slugValue : fallbackSlug;

	const primaryCategory =
		typeof data.category === "string" && data.category.trim().length > 0
			? data.category
			: "other";

	const categoriesRaw = data.categories;
	const categories = Array.isArray(categoriesRaw)
		? categoriesRaw
				.map((entry) => (typeof entry === "string" ? entry : String(entry ?? "")))
				.filter((entry) => entry.trim().length > 0)
		: typeof categoriesRaw === "string" && categoriesRaw.trim().length > 0
			? [categoriesRaw]
			: [];

	return {
		...data,
		title,
		description,
		date,
		slug,
		category: typeof data.category === "string" ? data.category : undefined,
		categories,
		categorySlug: toSlug(primaryCategory),
	};
};

export default async function CategoryPage({ params }: { params: { category: string } }) {
	// params.category may sometimes arrive percent-encoded (e.g. "%E3%82..."),
	// so decode it safely and normalize (NFC) before comparing.
	const rawParam = params?.category;
	if (!rawParam) return notFound();
	let category = String(rawParam);
	// Try decoding once; if it's double-encoded (contains "%25" sequences), decode again.
	try {
		category = decodeURIComponent(category);
	} catch {
		// ignore decode errors and keep original
	}
	if (category.includes("%25")) {
		try {
			category = decodeURIComponent(category);
		} catch {}
	}
	// Normalize Unicode (NFC) and lowercase for stable comparisons.
	const normCategory = category.normalize ? category.normalize("NFC").toLowerCase().trim() : category.toLowerCase().trim();

	const postsDir = path.join(process.cwd(), "src/posts");
	if (!fs.existsSync(postsDir))
		return (
			<section>
				<h1>カテゴリ: {category}</h1>
				<p>投稿が見つかりません。</p>
			</section>
		);

	const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

	const mapped: BlogPostMeta[] = files.map((filename) => {
		const file = fs.readFileSync(path.join(postsDir, filename), "utf-8");
		const { data } = matter<RawFrontMatter>(file);
		const filenameSlug = filename.replace(/\.mdx?$/, "");
		return normalizePost(data, filenameSlug);
	});

	const posts = mapped.filter((post) => {
		// post may have category (original), categories (array) or categorySlug (slugified)
		const postCat = post.category ?? post.categories ?? post.categorySlug;
		if (!postCat) return false;
		if (Array.isArray(postCat)) {
			return postCat
				.map((c) => String(c).toLowerCase().trim())
				.some((c) => c === normCategory || toSlug(c) === normCategory);
		}
		const normalizedPostCat = String(postCat).toLowerCase().trim();
		const postCatAsSlug = toSlug(normalizedPostCat);
		return normalizedPostCat === normCategory || postCatAsSlug === normCategory;
	});

	// Sort matched posts by date descending (newest first).
	posts.sort((a, b) => {
		const ta = a?.date ? new Date(String(a.date)).getTime() : 0;
		const tb = b?.date ? new Date(String(b.date)).getTime() : 0;
		return tb - ta;
	});

	if (posts.length === 0) {
		return (
			<section>
				<p>投稿が見つかりません。</p>
				<p>
					<Link href="/blog">一覧に戻る</Link>
				</p>
			</section>
		);
	}

	return (
		<section>
			<div className="post-list">
				{posts.map((post) => (
					<PostCard key={post.slug} post={post} />
				))}
			</div>
		</section>
	);
}
