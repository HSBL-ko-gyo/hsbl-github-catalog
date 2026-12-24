export const SITE = {
  name: "ハシビロ工業のソフトウェア・サービス一覧",
  origin: "https://github.hsbl-ko-gyo.com",
  description:
    "ハシビロ工業のアプリ、Webサービス、ブラウザツールを名前や用途から探せます。Androidアプリ「バクスイ」の配布先や、ミュー速！、手書きメモの公開サイトへ直接アクセスできます。",
  githubProfile: "https://github.com/HSBL-ko-gyo",
  parentSite: "https://sites.google.com/view/hsbl-industrial-hp/home",
} as const;

export const CATEGORIES = {
  app: {
    label: "アプリ",
    description: "スマホやPCにインストールして使うソフト。",
  },
  website: {
    label: "Webサイト",
    description: "記事や読み物を集めたサイト。気になる話題からどうぞ。",
  },
  "web-app": {
    label: "Webアプリ",
    description: "天気の確認や投稿、ゲームをブラウザで楽しめるサービス。",
  },
  "browser-tool": {
    label: "ブラウザツール",
    description: "インストールなし。ブラウザだけで動く小物。",
  },
  "browser-extension": {
    label: "ブラウザ拡張",
    description: "普段使うWebサービスへ、足りない操作を少し足すもの。",
  },
  "electronics-tool": {
    label: "電子回路・CAD支援",
    description: "KiCadや部品データまわり。基板設計で自分が欲しかったもの。",
  },
  "web-art": {
    label: "Web作品",
    description: "役に立つとは限らない、眺めたり触ったりするもの。",
  },
  "hardware-software": {
    label: "電子工作・連携ソフト",
    description: "自作の基板やアダプタ、実機と連携して使うソフト。",
  },
} as const;

export type CategorySlug = keyof typeof CATEGORIES;

export const STATUS_LABELS = {
  public: "公開中",
  beta: "ベータ",
  development: "開発中",
  archived: "アーカイブ",
} as const;

export function canonicalUrl(pathname: string): string {
  return new URL(pathname, SITE.origin).toString();
}
