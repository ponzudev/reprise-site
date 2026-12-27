# reprise-site

Reprise（リプライズ）のサイト。Astro でビルドし、Cloudflare Workers（静的アセット）で
`https://reprise.ponzudev.app` として配信する。

| URL | ファイル | 内容 |
|---|---|---|
| `/` | `src/pages/index.astro` | ランディングページ（スタイルは `src/styles/lp.css`、体験版の動きは `src/scripts/demo.js`） |
| `/en`・`/ko`・`/zh-hans`・`/zh-hant`・`/es`・`/pt-br`・`/pt-pt`・`/fr`・`/de`・`/it`・`/nl`・`/sv`・`/ru` | `src/pages/[lang].astro` | 日本語以外の 13 言語のトップページ（スタイルは `src/styles/intl.css`）。下の「ほかの言語のページ」 |
| `/<言語>/guides`・`/<言語>/guides/◯◯`・`/<言語>/support`・`/<言語>/privacy` | `src/pages/<言語>/` | 日本語のほかの 13 言語の練習ガイド・サポート・プライバシーポリシー（`/en/support`、`/fr/privacy` など） |
| `/guides` | `src/pages/guides/index.astro` | 練習ガイドの一覧 |
| `/guides/◯◯` | `src/pages/guides/*.md` | 練習ガイド（シャドーイング・リピーティングなど。検索から来る人向けの記事） |
| `/support` | `src/pages/support.md` | サポート・よくある質問（ストアの「サポート URL」） |
| `/privacy` | `src/pages/privacy.md` | プライバシーポリシー（ストアの「プライバシーポリシー URL」） |
| `/strata`（ほかの言語は `/<言語>/strata`） | `src/components/StrataPage.astro` | 英語リーディングアプリ Strata の商品案内（スタイルは `src/styles/strata.css`）。下の「Strata の商品案内」 |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | サイトマップ（ページを足すと自動で入る）。`public/robots.txt` から案内している |
| `/build.txt` | `src/pages/build.txt.ts` | 公開中のサイトをビルドしたコミット。IndexNow の送信でデプロイが終わったかを見分けるのに使う |
| `/c345184679ad4dd279f3395dd6705789.txt` | `public/` | IndexNow の鍵（公開してよい値） |
| それ以外 | `src/pages/404.astro` | ページが見つからないとき |

- 文書ページ（サポート・プライバシーポリシー・練習ガイド）は Markdown で書き、見た目は `src/layouts/DocLayout.astro` で揃える
- 画像・音声は `public/assets/`
- サポートとプライバシーポリシーの原稿の元はアプリ側リポジトリ（`ponzudev/ShadowPlayer`）の `docs/support.md`・`docs/privacy-policy.md`。直すときは両方に反映する（こちらでは先頭に `layout`・`title`・`description` を足し、プライバシーポリシーへのリンクを `/privacy` にする）
- 外部のパッケージは Astro と Wrangler（デプロイ用）だけ。足すときは、本当に必要かを先に考える

## 検索エンジンとクローラー

- `public/robots.txt` は、OAI-SearchBot（ChatGPT の検索）・ChatGPT-User・Bingbot・Googlebot を名前で許可している。Cloudflare の「AI ボットのブロック」やマネージド robots.txt を有効にすると、これらが止められたり robots.txt が書き換えられたりするので、使わない
- **IndexNow**: main へ push すると `.github/workflows/indexnow.yml` が、Cloudflare のデプロイが本番に出るのを `/build.txt` で待ち、出る前と中身が変わったページだけを `scripts/indexnow.mjs` で IndexNow に送る（Bing などがすぐ読みに来る）。全ページを送り直すときは `node scripts/indexnow.mjs`、ページを選ぶときは `node scripts/indexnow.mjs <URL> ...`
- サイトマップには、検索に載せる・200 を返す・正規 URL のページだけを入れる（noindex・リダイレクト・404 は入れない）
- 末尾にスラッシュの付いた URL（`/guides/`）は、`public/_redirects` で付かない URL へ 301 で転送する（Cloudflare の `html_handling` に任せると 307 になるため）。サイトのパスを 4 段以上にするときは、ここに 1 行足す
- `http://` で来た要求は、`src/worker.js` が `https://` へ 301 で転送する。サイトのほかの配信は静的ファイルのまま（`wrangler.jsonc` の `assets`）
- Google は Search Console、Bing は Bing Webmaster Tools で、サイトマップとインデックスの様子を見る

## ほかの言語のページ

アプリは 15 の言語、App Store の文面は 18 ロケールに対応している。サイトのトップページは、そのうちベトナム語を除く 14 の言語にある（日本語のほか、英語・韓国語・中国語（簡体字・繁体字）・スペイン語・ポルトガル語（ブラジル・ポルトガル）・フランス語・ドイツ語・イタリア語・オランダ語・スウェーデン語・ロシア語）。

- **紹介文は App Store の文面をそのまま使う。** `src/data/store-text.json` は、アプリ側リポジトリ（`ponzudev/ShadowPlayer`）の `store/metadata/<ロケール>/`（名前・サブタイトル・プロモーション用テキスト・説明文）から `node scripts/store-text.mjs <ShadowPlayer の store フォルダ>` で作る。ストアの文面を変えたら流し直す（訳をこちらで書き直さない）。各言語のトップページの `<title>` は「ストアの名前 | サブタイトル」、構造化データのアプリ名はストアの名前なので、名前を変えたときも流し直すだけでよい（日本語のトップの `<title>` は `src/pages/index.astro` に手で書いている）。スクリーンショットの題と説明は `src/data/slides.json`
- **画面は App Store と同じ紹介画像**（`public/assets/store/<言語>-1-split.webp` 〜 `7-privacy.webp` と高精細版 `@2x`。幅 660 と 1320）。App Store に出ている画像を取り込んだもので、ストアの画像を変えたら同じ名前で置き換える
- **枠の言葉**（見出し・ボタン・案内）と、言語ごとの URL・App Store の国は `src/data/i18n.ts`。App Store のバッジは `public/assets/app-store-badge-<言語>.svg`（出どころは `docs/app-store-badge.md`）
- **言語を足すとき**: `scripts/store-text.mjs` の `languages` と `src/data/i18n.ts` の `Lang`・`languages`・`strings` に足し、バッジ・紹介画像・QR コードを置く。`/s`（`src/pages/s.astro`）の言語の振り分けにも足す。ページ・サイトマップ・言語の切り替え・hreflang には自動で入る
- App Store のリンクは、英語は国コードなし（見る人の国のストアが開く）、日本語は日本のストア、ほかはその言語でページが出る国のストア（韓国・中国・台湾・スペイン・ブラジル・ポルトガル・フランス・ドイツ・イタリア・オランダ・スウェーデン・ロシア）。スペイン語のページはスペイン向けの文面を使う（メキシコ向けのストアの文面との違いは言い回しだけ）
- 練習ガイド・サポート・プライバシーポリシーは 14 言語すべてにある。ほかの言語の文書は `src/pages/<言語>/` に置き、先頭に `lang: <言語>` を書く。ナビゲーション・フッター・アプリの案内などの枠の言葉は `src/data/docs/<言語>.json`。同じ文書のほかの言語版は自動でフッターの言語の切り替えに出る（`src/data/docs.ts`）
- **検索に載せるのは、日本語と英語のトップページ・練習ガイド・サポートだけ**（`src/data/docs.ts` の `indexedDocLangs`・`isTopIndexed`・`isDocIndexed`）。ほかの言語のトップページと文書ページ、全言語のプライバシーポリシーは noindex にし、サイトマップと hreflang から外している（ページは残す。フッターの言語の切り替えと、App Store の各ロケールの URL からは開ける）。訳しただけのページを一度に増やすと、サイト全体が量産したページと見られてインデックスされにくくなるため（2026-12 に日本語・英語のページも含めて 1 ページもインデックスされていなかったので、トップページも外した）。言語を戻すときは、その国から来る人がいて、ネイティブが読んで直し、その言語の学習者向けの例に書き換えてから、`indexedDocLangs` に 1 言語ずつ足し、Search Console でインデックスの様子を数週間見てから次へ進む
- `/privacy` の後半には英語版も残している（アプリの購読画面と、ストアの説明文の「プライバシーポリシー」が `/privacy` を指しているため）
- ほかの言語の文書は日本語の文書の訳。画面の言葉（ボタン・メニュー名）は、アプリのその言語の表示（String Catalog）と同じにする。日本語を直したら、ほかの言語も直す
- App Store Connect の各ロケールの「マーケティング URL」「サポート URL」「プライバシーポリシー URL」は、アプリ側リポジトリの `store/metadata/<ロケール>/marketing_url.txt`・`support_url.txt` で、その言語のページへ向ける

## Strata の商品案内

- 文言は言語ごとに `src/data/strata/<言語>.ts`（型は `types.ts`）。見本の英文と構造は `article.ts` にあり、どの言語でも同じものを使う
- **言語を足すとき**: `<言語>.ts` を作り、`src/data/strata/index.ts` の `texts` に 1 行足す。`/<言語>/strata`・言語の切り替え・hreflang・サイトマップに自動で入る
- **App Store で公開したとき**: `src/data/strata/index.ts` の `appStoreUrl` と `appId` を入れる（押された回数を数えるなら、console に登録した `/go/strata-site-ja`）。「公開準備中」が App Store のバッジに変わり、noindex が外れてサイトマップに入る
- 料金と本数は `src/data/strata/plan.ts`。案内ページの料金の節とよくある質問に使う。変えたら `src/pages/strata/support.md` の「料金と購読」も直す
- サポートとプライバシーポリシーは `src/pages/strata/support.md`・`privacy.md`（ほかの言語は `src/pages/<言語>/strata/`）。先頭に `app: strata` と書くと、枠が Strata のものになる。アプリの設定画面と App Store の申請欄がこの URL を指すので、パスを変えない
- 解説のしくみや送るデータがアプリで変わったら、案内ページの「送るものと、送らないもの」とプライバシーポリシーの両方を直す
- アイコンはアプリの `AppIcon-1024.png` を縮小したもの、SNS 共有用の画像は `scripts/strata-og.html` を 1200×630 で撮ったもの（どちらも `public/assets/strata/`）

## 検索・共有のための設定

- 各ページの `<head>`（タイトル・説明・正規 URL・OGP・Smart App Banner・構造化データ）は `src/components/Head.astro` にまとめている
- App Store の URL・料金・対応言語は `src/data/site.ts`、トップの「よくある質問」は `src/data/faq.ts`（画面と構造化データの両方に使う）。料金や機能が変わったら、この 2 つとトップの料金表を直す
- 練習ガイドを足すときは、`src/pages/guides/`（ほかの言語は `src/pages/<言語>/guides/`）に Markdown を置く。先頭に `layout`・`title`・`description`・`order`（並び順）・`published`（公開日）を書くと、一覧・サイトマップ・ほかのガイドからのリンクに自動で入る
- ガイドの終わりに出す「ほかの練習ガイド」は、並び順で次の 3 本のタイトルだけ（`src/layouts/GuideLayout.astro`）。全部を説明文つきで出すと、短いガイドどうしが似たページになるため
- 日本語と英語のシャドーイング・リピーティングのガイドには、例文・詰まる原因の表・進め方の例がある。訳ではなく、読む人の学習言語に合わせて別々に書いたもの（日本語は英語の例文、英語はスペイン語・フランス語の例文）なので、検索に載せていないほかの言語には訳さない。中身を直したら、先頭の `updated` を直した日にする
- SNS 共有用の画像は `public/assets/og.png`（1200×630）。元は `scripts/og.html` で、`npx -p playwright node scripts/og.mjs` で作り直す
- `/s`（`src/pages/s.astro`）は、アプリの学習記録の共有で投稿文に入るリンクの行き先。iPhone なら App Store へ、それ以外はブラウザーの言語に合うトップページへ送る（検索には出さない）。アプリが投稿文に入れる URL なので、パスを変えない。`src/data/site.ts` の `appStoreProviderId` に App Store Connect のプロバイダ ID を入れると、サイトの App Store へのリンクすべてにキャンペーンの印が付き、どこから来た人がダウンロードしたかを App Store Connect の「App アナリティクス」で見られる（言語ごとのページは `site-<言語>`（`site-ja`・`site-en`・`site-de` など。言語は URL のパスと同じ）、QR コードは `qr-<言語>`、学習記録の共有は `share`）
- App Store へのボタンとリンクは、このサイトの転送リンク `https://reprise.ponzudev.app/go/<印>` を通す（`src/data/site.ts` の `storeLink`）。`/go/*` は管理ダッシュボード（`ponzudev/console`）の Worker が受け、押された回数を数えてから、その言語のストアへキャンペーンの印を付けて送る。印（`site-<言語>`・`share`）と送り先の国は console の `links` に登録してある。言語を足したら console にも `site-<言語>` を足す（登録のない印は、印なしの製品ページへ送られる）。QR コードは画像なので、これまでどおり App Store の URL を直接指す
- 訪問数は Cloudflare Web Analytics で数える（`src/components/Head.astro` がタグを出す。タグは `src/data/site.ts` の `webAnalyticsToken`）。Cookie は使わない。数字は管理ダッシュボードで見る。計測の内容を変えたら、プライバシーポリシーの「このサイトでの計測」を全言語で直す
- 最後の案内に出す QR コード（日本語は `public/assets/appstore-qr.svg`、ほかの言語は `appstore-qr-<言語>.svg`）は App Store の URL から作ったもの。URL を変えたら `swift scripts/qr.swift <URL> <出力する .svg>` で作り直す（Mac の Core Image で作り、読み取れることを確かめてから書き出す）。URL は、その言語のストアの短い URL にキャンペーンの印を付けたもの（例: `https://apps.apple.com/kr/app/id6825080777?pt=<プロバイダ ID>&ct=qr-ko&mt=8`。`ct` は `qr-<言語>`。`qr-ja`・`qr-en`・`qr-pt-br` など）。QR コードは画像なので、プロバイダ ID を変えたら作り直す

## スクリーンショットを差し替えるとき

トップの画面は、スクリーンショットを iPhone の枠（`scripts/iphone-frame.png`）にはめ込んだ画像を使っている。
元のスクリーンショット（原寸の PNG がいちばんきれいに仕上がる。`public/assets/04-player-playing.webp` などの縮小版でもよい）から、次で枠つきの画像を作り直す
（Python に Pillow と NumPy が要る）。

```sh
python3 scripts/frame.py scripts/iphone-frame.png public/assets/04-player-playing.webp public/assets/phone-04-player-playing.webp
```

| 枠つきの画像 | 使っている場所 |
|---|---|
| `public/assets/phone-04-player-playing.webp` | 最初の画面、SNS 共有用の画像 |
| `public/assets/phone-13-podcast-picker.webp` | 「使える教材」 |
| `public/assets/phone-07-study-log.webp` | 学習記録 |
| `public/assets/phone-11-player-text-hidden.webp`・`phone-06-sentence-editor.webp`・`phone-14-podcast-episodes.webp`・`phone-08-study-log-graph.webp` | 「特徴」の下に並べた 4 枚（`src/pages/index.astro` の `screens`） |

App Store と同じ紹介画像（文字入り）は `public/assets/store-1-split.webp`・`store-2-podcast.webp`・`store-3-check.webp`（幅 660 × 高さ 1434）。
ストアの画像を変えたら、同じ名前で置き換える。`src/pages/index.astro` の `gallery` に、画像の中の文字を代替テキストとして書いている。

画素密度の高い画面向けに、どの画像にも高精細版（`◯◯@2x.webp`）を置いている。枠つきは末尾に幅 `1260` を付けて作り、
紹介画像は原寸（幅 1320）のまま WebP にする。差し替えるときは両方を作り直す。

```sh
python3 scripts/frame.py scripts/iphone-frame.png 画面.png public/assets/phone-04-player-playing@2x.webp 1260
```

最初の画面の画像を変えたら、SNS 共有用の画像（`public/assets/og.png`）も作り直す。
