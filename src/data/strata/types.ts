// Strata の商品案内ページの文言の型。言語を足すときは、この型をすべて埋めたファイルを src/data/strata/ に置く。

/** 文の要素。アプリの表示と同じ、主語・動詞・目的語・補語・修飾語。 */
export type Role = 'S' | 'V' | 'O' | 'C' | 'M';

/** 図の一片。role は下線と文字、open・close は従属節のかっこ。 */
export interface DiagramPart {
  text?: string;
  role?: Role;
  open?: 'noun' | 'relative' | 'adverbial';
  close?: 'noun' | 'relative' | 'adverbial';
}

/** 見本の 1 文についての解説（読む人の言語で書く。英文そのものは article.ts）。 */
export interface SentenceNote {
  translation: string;
  structure: string;
  words: { word: string; sound: string; kind: string; meaning: string }[];
  references: { word: string; refersTo: string }[];
}

export interface StrataText {
  title: string;
  description: string;
  ogTitle: string;
  skip: string;
  nav: { label: string; layers: string; materials: string; review: string; pricing: string; privacy: string };
  hero: { heading: string[]; lead: string; requirement: string };
  /** 公開前に App Store のボタンの代わりに出す言葉。 */
  comingSoon: string;
  badgeLabel: string;
  demo: {
    label: string;
    hint: string;
    structure: string;
    words: string;
    references: string;
    translation: string;
    roles: Record<Role, string>;
    note: string;
    /** 見本の文（article.ts）と同じ数・同じ順。 */
    sentences: SentenceNote[];
  };
  layers: { heading: string; lead: string; items: { name: string; text: string }[] };
  materials: { heading: string; lead: string; items: { name: string; text: string }[]; note: string };
  review: { heading: string; lead: string; items: { name: string; text: string }[] };
  privacy: { heading: string; lead: string; sentTitle: string; sent: string[]; keptTitle: string; kept: string[] };
  pricing: {
    heading: string;
    lead: string;
    plans: { name: string; price: string; unit?: string; sub: string; items: string[] }[];
    notes: string[];
  };
  faqHeading: string;
  faq: { q: string; a: string }[];
  closing: { heading: string[]; text: string };
  /** フッターと、サポート・プライバシーポリシーのページの枠の言葉。 */
  footer: { home: string; support: string; privacy: string; tagline: string; titleSuffix: string; sibling: string; languages: string };
}
