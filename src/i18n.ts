"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ja from "./locales/ja.json";

/**
 * サイト全体の多言語化設定。
 * react-i18nextと連携し、日本語・英語の翻訳データを登録する。
 */
i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ja: { translation: ja },
  },

  // サイトを最初に表示するときの言語。
  lng: "ja",

  // 指定した言語の翻訳が見つからない場合は英語を使用する。
  fallbackLng: "en",

  /**
   * React自身が文字列をエスケープするため、
   * i18next側では二重にエスケープしない。
   */
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;