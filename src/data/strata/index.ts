// Strata の商品案内ページ（/strata）の設定。文言は src/data/strata/<言語>.ts。
// 言語を足すとき: <言語>.ts を作って texts に 1 行足す。/<言語>/strata のページ・言語の切り替え・hreflang・サイトマップに自動で入る。
import type { DocLang } from '../docs';
import { ja } from './ja';
import type { StrataText } from './types';

export const texts: Partial<Record<DocLang, StrataText>> = { ja };

export const strata = {
  name: 'Strata',
  // App Store の製品ページの URL。空のうちは「公開準備中」と出し、ページを検索に載せない（noindex・サイトマップに入れない）。
  // 公開したら入れる。押された回数を数えるなら、管理ダッシュボード（ponzudev/console）に登録した転送リンク（/go/<印>）にする。
  appStoreUrl: '',
  // App Store の Apple ID。公開後（appStoreUrl を入れたあと）は、iPhone の Safari で上に App Store の案内（Smart App Banner）が出る。
  appId: '6837551813',
  // サポートの窓口。Reprise と同じアドレスで受ける。
  supportEmail: 'reprise.app.support@gmail.com',
  icon: '/assets/strata/icon-120.png',
  favicon: '/assets/strata/favicon.png',
  touchIcon: '/assets/strata/apple-touch-icon.png',
  ogImage: '/assets/strata/og.png',
};

export const isReleased = strata.appStoreUrl !== '';

/** Head.astro に渡す値。公開するまでは App Store の案内を出さない。 */
export const strataHead = { ...strata, appId: isReleased ? strata.appId : '' };

export const strataLangs = Object.keys(texts) as DocLang[];

/** その言語の、Strata のページのパス。rest は 'support' など。 */
export function strataPath(lang: DocLang, rest = ''): string {
  return `${lang === 'ja' ? '' : `/${lang}`}/strata${rest && `/${rest}`}`;
}

/** 言語 → パス（言語の切り替えと hreflang に使う）。 */
export const strataAlternates: Partial<Record<DocLang, string>> = Object.fromEntries(
  strataLangs.map((lang) => [lang, strataPath(lang)]),
);

const pages = new Set(
  Object.keys(import.meta.glob('../../pages/**/*.{md,astro}')).map((file) =>
    file.replace(/^.*\/pages/, '').replace(/\.(md|astro)$/, ''),
  ),
);

/** パスが Strata のページ（/strata・/en/strata/support など）か。 */
export function isStrataPath(path: string): boolean {
  return /^(\/[a-z-]+)?\/strata(\/|$)/.test(path);
}

/** サポートとプライバシーポリシーは、ページ（src/pages/strata/support.md など）を置くとフッターにリンクが出る。 */
export function hasStrataPage(lang: DocLang, rest: string): boolean {
  return pages.has(strataPath(lang, rest));
}
