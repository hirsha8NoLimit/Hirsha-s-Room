"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarProps = {
  categories: string[];
};

export default function Sidebar({ categories }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <h3 className="sidebar-heading">カテゴリー</h3>
      <ul className="sidebar-list">
        {categories.map((category) => {
          const isActive = pathname.includes(category);
          return (
            <li key={category} className="sidebar-item">
              <Link
                href={`/blog/${category}`}
                className={`sidebar-link ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {category}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
