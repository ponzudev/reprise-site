// サイトマップ。ページを足したら自動で入る（404 と、共有のリンクの行き先 /s は除く）。外部パッケージを増やさないため手書きにしている。
// 検索に載せない文書ページ（noindex。src/data/docs.ts の isDocIndexed）も除く。
import { canonical } from '../data/site';
import { languages, langs } from '../data/i18n';
import { isPathIndexed } from '../data/docs';
import { isReleased, isStrataPath, strataLangs, strataPath } from '../data/strata';

const pages = import.meta.glob('./**/*.{astro,md}');

export function GET() {
  const urls = Object.keys(pages)
    .map((file) => file.slice(1).replace(/\.(astro|md)$/, '').replace(/\/index$/, '/'))
    .filter((path) => path !== '/404' && path !== '/s' && !path.includes('['))
    // Strata の商品案内は、App Store で公開するまで載せない（src/data/strata/index.ts）
    .filter((path) => isReleased || !isStrataPath(path))
    .concat(isReleased ? strataLangs.filter((lang) => lang !== 'ja').map((lang) => strataPath(lang)) : [])
    // 言語ごとのトップページ（[lang].astro が作る /en など）
    .concat(langs.map((lang) => languages[lang].path))
    .filter((path) => isPathIndexed(path))
    .map((path) => canonical(path))
    .sort();
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
