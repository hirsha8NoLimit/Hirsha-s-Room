"use client";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import '../i18n';

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <section className="p-8 space-y-4 min-h-screen pb-24">
        <h1 className="text-3xl font-bold">{t("home.title")}</h1>
        <p className="text-lg">{t("home.description")}</p>
        <Link href="/blog" className="btn px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          {t("home.blogLink")}
        </Link>
      </section>
    </>
  );
}
