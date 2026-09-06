"use client";

import { useTranslation } from "react-i18next";
import { useState, useRef, useEffect } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import i18nInstance from "../i18n";

/**
 * サイト全体で共通して表示するフッター。
 *
 * 言語切替、日本語/英語のドロップダウン、
 * コピーライト、SNSリンクを表示する。
 */
export default function Footer() {
  const { i18n } = useTranslation();

  // 言語選択ドロップダウンの開閉状態を管理する。
  const [open, setOpen] = useState(false);

  // ドロップダウンの基準位置となる要素を参照する。
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Portalで表示するドロップダウンの位置・スタイルを保持する。
  const [dropdownStyle, setDropdownStyle] =
    useState<CSSProperties | null>(null);

  // ドロップダウンを閉じ、計算済みのスタイルをリセットする。
  const closeDropdown = () => {
    setOpen(false);
    setDropdownStyle(null);
  };

  /**
   * ドロップダウン外をクリックしたときにメニューを閉じる。
   *
   * Portalで描画されたメニューはdropdownRefの外に存在するため、
   * portal-language-dropdownもクリック判定から除外する。
   */
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement;

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        !target.closest("#portal-language-dropdown")
      ) {
        closeDropdown();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    // コンポーネント破棄時にイベントリスナーを解除する。
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /**
   * 表示言語を変更する。
   * 言語変更後はドロップダウンを閉じる。
   */
  const changeLanguage = (lng: string) => {
    if (typeof i18n.changeLanguage === "function") {
      i18n.changeLanguage(lng);
    } else if (typeof i18nInstance?.changeLanguage === "function") {
      i18nInstance.changeLanguage(lng);
    }

    closeDropdown();
  };

  // 現在の言語をJA / ENの形式で表示する。
  // languageが取得できない場合はjaをデフォルト値として使用する。
  const currentLanguageLabel = (
    i18n.language ??
    i18n.resolvedLanguage ??
    "ja"
  ).toUpperCase();

  /**
   * ドロップダウンを開いたときに表示位置を計算する。
   *
   * createPortalによってdocument.body直下へ描画するため、
   * 元のLanguage要素の位置から座標を計算する必要がある。
   *
   * resize / scroll時にも再計算し、
   * Language表示の上にドロップダウンが表示されるようにする。
   */
  useEffect(() => {
    if (!open) {
      return;
    }

    const updatePosition = () => {
      if (!dropdownRef.current) return;

      const rect = dropdownRef.current.getBoundingClientRect();

      setDropdownStyle({
        position: "absolute",
        top: rect.top + window.scrollY - 8,
        left: rect.left + rect.width / 2 + window.scrollX,
        transform: "translate(-50%, -100%)",
        width: 130,
        listStyle: "none",
        margin: 0,
        padding: "6px 0",
        borderRadius: 8,
        border: "1px solid #d1d5db",
        background: "#ffffff",
        boxShadow: "0 12px 30px rgba(15, 23, 42, 0.12)",
        zIndex: 9999,
      });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
    };
  }, [open]);

  return (
    <footer className="footer border-t py-4 bg-white">
      <div className="footer-inner flex items-center px-6">

        {/* 言語切替 */}
        <div
          ref={dropdownRef}
          className="relative text-sm text-gray-600 cursor-pointer select-none flex-shrink-0"
        >
          <div
            onClick={() => {
              if (open) {
                closeDropdown();
              } else {
                setOpen(true);
              }
            }}
            className="underline hover:text-gray-900 flex gap-1 items-center whitespace-nowrap h-6"
          >
            <span>Language:</span>
            <span className="inline-block w-6 text-center">
              {currentLanguageLabel}
            </span>
          </div>

          {/* ドロップダウンはPortalを使ってdocument.body直下へ描画する */}
          {open &&
            dropdownStyle &&
            createPortal(
              <ul
                id="portal-language-dropdown"
                style={dropdownStyle}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <li
                  style={{
                    padding: "6px 12px",
                    cursor: "pointer",
                    fontWeight: i18n.language === "ja" ? 600 : 400,
                    background:
                      i18n.language === "ja"
                        ? "#f1f5f9"
                        : "transparent",
                  }}
                  onClick={() => changeLanguage("ja")}
                >
                  日本語
                </li>

                <li
                  style={{
                    padding: "6px 12px",
                    cursor: "pointer",
                    fontWeight: i18n.language === "en" ? 600 : 400,
                    background:
                      i18n.language === "en"
                        ? "#f1f5f9"
                        : "transparent",
                  }}
                  onClick={() => changeLanguage("en")}
                >
                  English
                </li>
              </ul>,
              document.body
            )}
        </div>

        {/* コピーライト */}
        <p className="flex-shrink-0">© 2026 Hirsha&apos;s Room</p>

        {/* SNSリンク */}
        <div className="flex items-center gap-3 ml-4 flex-shrink-0">
          <a
            className="footer-social"
            href="https://github.com/hirsha8NoLimit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="#181717"
            >
              <path d="M12 0a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.17c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.34-1.76c-1.1-.75.08-.73.08-.73a2.51 2.51 0 0 1 1.83 1.23 2.55 2.55 0 0 0 3.48 1 2.56 2.56 0 0 1 .76-1.6c-2.66-.3-5.47-1.33-5.47-5.93a4.65 4.65 0 0 1 1.24-3.22 4.3 4.3 0 0 1 .12-3.18s1-.32 3.3 1.23a11.34 11.34 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23a4.3 4.3 0 0 1 .12 3.18 4.65 4.65 0 0 1 1.24 3.22c0 4.61-2.81 5.63-5.49 5.93a2.87 2.87 0 0 1 .82 2.23v3.3c0 .32.22.69.83.58A12 12 0 0 0 12 0Z" />
            </svg>
          </a>

          {/* X */}
          <a
            className="footer-social footer-social--x"
            href="https://x.com/naturenin7"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Twitter"
          >
            <i
              className="fa-brands fa-x-twitter fa-lg"
              aria-hidden="true"
            />
          </a>

          {/* YouTube */}
          <a
            className="footer-social flex-shrink-0"
            href="https://www.youtube.com/channel/UCUxQ6W53IhSEAAhnUIXuT_Q"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our YouTube"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="#FF0000"
            >
              <path d="M21.8 8s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C15.7 4.7 12 4.7 12 4.7h-.1s-3.7 0-6.9.3c-.4 0-1.3.1-2.1.9C2.2 6.5 2 8 2 8s-.2 1.7-.2 3.3v1.5C1.8 14.3 2 16 2 16s.2 1.5.8 2.1c.8.8 1.9.8 2.4.9 1.7.2 7 .3 7 .3s3.7 0 6.9-.3c.4 0 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.2-1.7.2-3.3v-1.5C22 9.7 21.8 8 21.8 8zM10 14.7v-5.4l5.1 2.7-5.1 2.7z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}