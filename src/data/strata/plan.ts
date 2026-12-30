// Strata の料金と本数。案内ページの料金の節とよくある質問は、ここの数字から作る。変えたらサポート（src/pages/strata/support.md）も直す。
export const plan = {
  // 日本の App Store の価格（円）
  monthly: 1500,
  yearly: 12000,
  /** 無料体験の日数（年額だけ）。 */
  trialDays: 7,
  /** 無料で解析できる記事の本数。初回と、使い切ったあとの毎週月曜日。 */
  freeInitialArticles: 3,
  freeWeeklyArticles: 1,
  /** Premium で 1 か月に解析できる記事の本数。 */
  premiumArticles: 60,
  /** この文の数までを 1 本と数える。 */
  sentencesPerArticle: 50,
};
