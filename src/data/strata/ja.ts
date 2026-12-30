import { plan } from './plan';
import type { StrataText } from './types';

const yen = (value: number) => `¥${value.toLocaleString('ja-JP')}`;

export const ja: StrataText = {
  title: 'Strata｜英語の記事を、文の構造から読む iPhone アプリ',
  description:
    'Strata は、英語の記事を一文ずつ読み解く iPhone アプリです。気になる文をタップすると、主語と動詞、節のまとまり、単語、指示語、訳が開きます。読んだ文と単語は、そのまま復習カードになります。',
  ogTitle: 'Strata — 読めない一文の、骨組みが見える。',
  skip: '本文へスキップ',
  nav: { label: 'メインナビゲーション', layers: '解説', materials: '読むもの', review: '復習', pricing: '料金', privacy: 'データの扱い' },
  hero: {
    heading: ['読めない一文の、', '骨組みが見える。'],
    lead: 'Strata は、英語の記事を一文ずつ読み解くアプリです。気になる文をタップすると、どれが主語でどれが動詞か、どこからどこまでが一つのまとまりかが、文の上に描かれます。',
    requirement: `iPhone 対応 · iOS 26 以降 · 初回 ${plan.freeInitialArticles} 本、そのあと週 ${plan.freeWeeklyArticles} 本の記事が無料`,
  },
  comingSoon: 'App Store で公開準備中',
  badgeLabel: 'App Store で Strata をダウンロード',
  demo: {
    label: '文の解説の見本',
    hint: '文をタップすると、解説が切り替わります',
    structure: '文の構造',
    words: '単語・熟語',
    references: '指示語',
    translation: '訳',
    roles: { S: '主語', V: '動詞', O: '目的語', C: '補語', M: '修飾語' },
    note: '説明用の見本です。実際のアプリの画面とは異なります。',
    sentences: [
      {
        translation: '市が去年の春に閉鎖した橋は、市内でいちばん人気のある公園になった。',
        structure: 'that から last spring までは、The bridge の説明です。外して読むと、「橋は公園になった」という骨組みが残ります。',
        words: [{ word: 'close', sound: '/kloʊz/', kind: '動詞', meaning: '（道路や施設を）閉鎖する' }],
        references: [{ word: 'its', refersTo: 'the city’s' }],
      },
      {
        translation: '計画の担当者たちを驚かせたのは、人々がいかに早く車の往来を恋しがらなくなったかだった。',
        structure: 'What から planners までが、ひとまとまりで主語です。was のあとの how 以下も、ひとまとまりで補語になっています。',
        words: [
          { word: 'planner', sound: '/ˈplænər/', kind: '名詞', meaning: '（都市などの）計画の担当者' },
          { word: 'miss', sound: '/mɪs/', kind: '動詞', meaning: '〜がなくて寂しく思う' },
        ],
        references: [],
      },
      {
        translation: 'いつかまた車が通れるようになるかもしれないが、それを望む住民はほとんどいない。',
        structure: 'Although から one day までは前置きで、文の中心は few residents want that です。few は「ほとんどいない」という否定の意味になります。',
        words: [{ word: 'resident', sound: '/ˈrezɪdənt/', kind: '名詞', meaning: '住民' }],
        references: [
          { word: 'it', refersTo: 'the bridge' },
          { word: 'that', refersTo: 'reopening the bridge to cars' },
        ],
      },
    ],
  },
  layers: {
    heading: '一文を、五つの層に分けて読む。',
    lead: 'Strata は「地層」のこと。訳だけを見て終わらせず、どこでつまずいたのかを上から順に確かめられます。',
    items: [
      { name: '構造', text: '主語・動詞・目的語・補語・修飾語に線を引き、従属節をかっこでくくります。要素ごとの訳も付きます。' },
      { name: '単語・熟語', text: '辞書の語義を並べるのではなく、その文での意味を一つ。発音記号と品詞も添えます。' },
      { name: '指示語', text: 'it や that が何を指しているのかを、前の文までさかのぼって示します。' },
      { name: '訳と解説', text: '文の訳と、その文が記事の中で言おうとしていること、読むのに要る背景。' },
      { name: '質問', text: 'まだ引っかかるところは、その場で質問できます。その文に合わせた質問の候補も出ます。' },
    ],
  },
  materials: {
    heading: '教材は、読みたい記事。',
    lead: '見つけた記事で「読みたい」を押すと、本文を iPhone に保存し、全文の解析を始めます。解析が済んだ記事は、電波のない場所でも解説つきで読めます。',
    items: [
      { name: 'メディアを探す', text: '50 の英語メディアを、レベルの目安・分野・無料で読めるかどうかで絞り込めます。選んだサイトは、アプリの中のブラウザで開きます。' },
      { name: 'Safari から送る', text: '読んでいたページを、共有ボタンから Strata へ。' },
      { name: 'PDF・テキスト', text: '手元の資料も、記事と同じ画面で一文ずつ。文字情報のない、スキャンしただけの PDF は取り込めません。' },
    ],
    note: 'レベルと閲覧の条件は Strata による目安です。Strata は各メディアと提携していません。有料の記事を読むには、そのメディアの購読が必要です。',
  },
  review: {
    heading: '読んだ文が、そのまま復習になる。',
    lead: '解説を開いた文と、「覚えたい」を付けた単語がカードになります。初めて出会った文と一緒に思い出せます。',
    items: [
      { name: '出し方は三つ', text: '文と一緒に、単語だけ、穴埋め。覚えた・あやふや・未習得の三段階で答えると、次に出す日が決まります。' },
      { name: '元の記事へ戻れる', text: 'カードから、その文があった場所を開けます。' },
      { name: '毎日の読書が残る', text: '読んだ時間、読み終えた記事、連続日数を記録。1 日の目標も決められます。' },
    ],
  },
  privacy: {
    heading: '送るものと、送らないもの。',
    lead: '解説は AI が作ります。そのために何が iPhone の外へ出るのかを、先にお伝えします。',
    sentTitle: '外へ送るもの',
    sent: [
      '解説を作るための、記事の本文と、文についての質問（Strata のサーバーを通して OpenAI の AI へ送ります。サーバーに文章は残しません。初めて使うときに同意を確認し、同意するまで送りません）',
      '操作の回数や 1 日の読書時間の合計などの利用状況（設定でオフにできます）',
      '使える本数を数えるための、端末ごとの匿名の鍵と使った数、購入の確認に使う情報（支払いの情報は含みません）',
      'ご自分で書いて送ったフィードバック',
    ],
    keptTitle: 'iPhone の中に置くもの',
    kept: ['閲覧の履歴と、保存した記事', '復習カードと単語帳', '記事ごとの読書の記録'],
  },
  pricing: {
    heading: '料金の違いは、解析できる本数だけ。',
    lead: '復習も、読書の記録も、記事の保存も、無料のまま使えます。',
    plans: [
      {
        name: '無料',
        price: yen(0),
        sub: 'まずは気になる記事で。',
        items: [`記事の解析：初回 ${plan.freeInitialArticles} 本、そのあと週 ${plan.freeWeeklyArticles} 本`, '解析した記事の解説と、文についての質問', '復習・単語帳・読書の記録'],
      },
      {
        name: 'Strata Premium',
        price: yen(plan.monthly),
        unit: '/ 月',
        sub: `または年額 ${yen(plan.yearly)}（月あたり ${yen(Math.round(plan.yearly / 12))}）。年額は、初めての方に限り ${plan.trialDays} 日間無料`,
        items: [`記事の解析：月 ${plan.premiumArticles} 本まで`, '使える機能は無料と同じ'],
      },
    ],
    notes: [
      `${plan.sentencesPerArticle} 文までの記事を 1 本と数えます。${plan.sentencesPerArticle * 2} 文なら 2 本、${plan.sentencesPerArticle * 2 + 20} 文なら 3 本です。`,
      `無料では、初回の ${plan.freeInitialArticles} 本を使い切ったあと、毎週月曜日に ${plan.freeWeeklyArticles} 本使えるようになります。使わなかった分は繰り越しません。Premium の本数は、毎月 1 日に数え直します。`,
      '本数を使い切ると、次に本数が戻るまで、新しい解説と、まだ数えていない記事への質問は使えません。解説が済んだ文は、そのまま読めます。',
      '価格は日本の App Store のものです。Premium は自動更新の定期購読で、無料体験のあとは年額の購読に切り替わります。解約は、App Store のサブスクリプション設定からいつでもできます。',
    ],
  },
  faqHeading: 'よくある質問',
  faq: [
    { q: '料金はかかりますか？', a: `初回 ${plan.freeInitialArticles} 本、そのあとは週 ${plan.freeWeeklyArticles} 本の記事まで無料です。もっと読みたいときは、月 ${plan.premiumArticles} 本まで解析できる Strata Premium（月額 ${yen(plan.monthly)}、年額 ${yen(plan.yearly)}）があります。年額は、初めて登録する方に限り ${plan.trialDays} 日間無料です。広告は出ません。` },
    { q: 'どの言語の記事を読めますか？', a: '英語の記事に対応しています。訳と解説は日本語です。' },
    { q: 'どのくらいの英語力が必要ですか？', a: '主語・動詞・目的語といった、中学・高校で習う文法の言葉がわかれば使えます。メディアは、入門から上級までの目安で選べます。' },
    { q: 'AI の解説は正しいですか？', a: '間違えることがあります。大事なところは、元の記事や辞書で確かめてください。' },
    { q: 'アカウント登録は必要ですか？', a: '必要ありません。' },
    { q: 'iPad や Android で使えますか？', a: 'iPhone 専用です。iOS 26 以降が必要です。' },
  ],
  closing: { heading: ['次の一文を、', '自分で読む。'], text: '英語の記事を、文の構造から。' },
  footer: { home: 'Strata', support: 'サポート', privacy: 'プライバシーポリシー', tagline: 'Strata — 英語の記事を、文の構造から読む iPhone アプリ', titleSuffix: ' | Strata', sibling: '同じ作者のアプリ：Reprise（リピーティング）', languages: '言語' },
};
