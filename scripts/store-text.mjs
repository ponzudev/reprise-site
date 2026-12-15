// 各言語のトップページ（src/pages/[lang].astro）に使う文面を、アプリ側リポジトリ（ponzudev/ShadowPlayer）の
// App Store の文面から取り込み、src/data/store-text.json に書き出す。
//
//   node scripts/store-text.mjs <ShadowPlayer の store フォルダ>
//
// ストアの文面（store/metadata/<ロケール>/ の名前・サブタイトル・プロモーション用テキスト・説明文）をそのまま使うので、
// ストアの文面を変えたらこれを流し直す。訳はここでは作らない。
// スクリーンショットの見出し（スライドの題と説明）は、アプリ側の 7 枚の型（store/screenshots/captions.json）が
// 4 枚の型に替わって無くなったので、サイトの src/data/slides.json に持つ（ここでは取り込まない）。
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const store = process.argv[2];
if (!store) {
  console.error('使い方: node scripts/store-text.mjs <ShadowPlayer の store フォルダ>');
  process.exit(1);
}

// サイトの言語 → ストアの文面のロケール。
const languages = {
  en: 'en-US',
  ko: 'ko',
  'zh-hans': 'zh-Hans',
  'zh-hant': 'zh-Hant',
  // スペイン語はスペインの文面を使う（メキシコ向けとの違いは言い回しが 3 か所だけ）。
  es: 'es-ES',
  'pt-br': 'pt-BR',
  'pt-pt': 'pt-PT',
  fr: 'fr-FR',
  de: 'de-DE',
  it: 'it',
  nl: 'nl-NL',
  sv: 'sv',
  ru: 'ru',
};

const read = (...parts) => readFileSync(join(store, ...parts), 'utf8').trim();

/**
 * 説明文を、前書きの段落と「■ 見出し」ごとの項目に分ける。
 * 見出しの下は、箇条書き（・）でも段落でも 1 項目とする。利用規約・プライバシーポリシーの URL の行は、
 * ページ側でリンクにするので取り込まない。
 */
function parseDescription(text) {
  const preamble = [];
  const sections = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith('■')) sections.push({ title: line.slice(1).trim(), items: [] });
    else if (sections.length === 0) preamble.push(line);
    else if (!/https?:\/\//.test(line)) sections.at(-1).items.push(line.replace(/^・/, '').trim());
  }
  return { preamble, sections };
}

/**
 * 説明文の形（2026-12 時点、ロケールによって見出しの数が違う）:
 *   前書き: ひとこと・アプリの説明・◆ の凡例 の段落
 *   見出し: 機能の見出しがいくつか → （無料の範囲）→ Reprise Premium（購読の条件）→ 動作環境
 * 機能の見出しは数を決めず、Premium と動作環境のほかをすべて機能として扱う。
 */
function toPage(lang, { preamble, sections }) {
  const legend = preamble.find((p) => p.includes('◆'));
  const intro = preamble.filter((p) => p !== legend).join(lang.startsWith('zh') ? '' : ' ');
  const premiumIndex = sections.findLastIndex((s) => s.title.includes('Reprise Premium'));
  const requirement = sections.at(-1);
  if (!legend || !intro || premiumIndex < 0 || premiumIndex === sections.length - 1 || sections.length < 5) {
    throw new Error(`${lang}: 説明文の形が変わっています（前書き ${preamble.length} 段落・見出し ${sections.length} 個・Premium の見出し ${premiumIndex}）。ページ側の並びも見直してください`);
  }
  // Premium の欄には、購読の条件（支払いは Apple のアカウントに…）より前の項目（価格の案内など）だけを出す
  const premium = sections[premiumIndex];
  const billing = premium.items.findIndex((item) => item.includes('Apple'));
  const premiumItems = premium.items.slice(0, billing > 0 ? billing : 1);
  return {
    intro,
    premiumLegend: legend,
    features: sections.filter((_, i) => i !== premiumIndex && i !== sections.length - 1),
    premium: { title: premium.title, items: premiumItems },
    requirement: requirement.items[0],
  };
}

const out = {};
for (const [lang, locale] of Object.entries(languages)) {
  const page = toPage(lang, parseDescription(read('metadata', locale, 'description.txt')));
  out[lang] = {
    // 名前とサブタイトルは、ページの <title>（「名前 | サブタイトル」）と構造化データのアプリ名にも使う
    name: read('metadata', locale, 'name.txt'),
    subtitle: read('metadata', locale, 'subtitle.txt'),
    promotionalText: read('metadata', locale, 'promotional_text.txt'),
    ...page,
  };
}

writeFileSync(new URL('../src/data/store-text.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`src/data/store-text.json を書き出しました（${Object.keys(out).join('・')}）`);
