// ユーザー提供の実機スクリーンショット。元画像を加工せず使用する。
// today だけは、アプリ 1.3.1 をシミュレータ（iPhone 17 Pro Max）で動かして撮った画面（「習得した文」の欄が無くなったあとの学習記録）。
export const featureScreens = {
  check: { id: 'IMG-CHECK-RESULT', src: '/assets/IMG_7581.JPG', width: 1179, height: 2556, alt: '録音後、お手本と聞き取られた語を比較した「伝わるかチェック」の結果画面', label: '伝わるかチェックの結果画面' },
  review: { id: 'IMG-REVIEW', src: '/assets/IMG_7582.JPG', width: 1179, height: 2556, alt: 'ブックマークした文を教材をまたいで練習する復習モードの画面', label: 'ブックマークした文の復習画面' },
  log: { id: 'IMG-LOG', src: '/assets/IMG_7580.PNG', width: 1179, height: 4885, alt: '直近 7 日の学習時間のグラフ、教材ごとの学習時間、日ごとの再生した文の数を表示した実機画面', label: '期間別・教材別の学習時間', crop: true },
  today: { id: 'IMG-LOG-SUMMARY', src: '/assets/study-log-today.png', width: 1320, height: 2868, alt: '今日の学習時間、再生した文、連続日数、これまでの累計とカレンダーを表示した学習記録の画面', label: '今日の学習とカレンダー' },
};
