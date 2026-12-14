// 変わったページを IndexNow で検索エンジン（Bing など。ChatGPT の検索も Bing の索引を使う）に知らせる。
// 鍵は公開してよい値で、https://reprise.ponzudev.app/<鍵>.txt（public/<鍵>.txt）に置いて、このサイトの持ち主だと示す。
//
//   node scripts/indexnow.mjs                  サイトマップの全ページを送る（はじめて登録したときなど）
//   node scripts/indexnow.mjs <URL> ...        指定したページだけを送る
//   node scripts/indexnow.mjs --after <コミット>  そのコミットのデプロイが本番に出るのを待ち、出る前と中身が変わったページだけを送る
//                                              （.github/workflows/indexnow.yml が main への push のたびに流す）
//
// 送るのは、サイトマップにあるページ（検索に載せるページ）だけ。noindex のページは送らない。
const site = 'https://reprise.ponzudev.app';
const key = 'c345184679ad4dd279f3395dd6705789';
const endpoint = 'https://api.indexnow.org/indexnow';
// デプロイを待つ長さと、見に行く間隔。
const waitLimitMs = 20 * 60 * 1000;
const pollMs = 20 * 1000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function text(url) {
  // キャッシュの古い中身を掴まないよう、毎回取り直す。
  const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache' } });
  if (!res.ok) throw new Error(`${url} が ${res.status} を返した`);
  return res.text();
}

async function sitemapUrls() {
  const xml = await text(`${site}/sitemap.xml`);
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

async function snapshot(urls) {
  const pages = new Map();
  for (const url of urls) pages.set(url, await text(url));
  return pages;
}

async function deployedCommit() {
  try {
    return (await text(`${site}/build.txt`)).trim();
  } catch {
    return '';
  }
}

async function submit(urls) {
  if (urls.length === 0) {
    console.log('変わったページはない。IndexNow には送らない');
    return;
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: urls }),
  });
  // 200 は受け付け済み、202 は受け付けたが鍵の確認待ち。
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow が ${res.status} を返した: ${await res.text()}`);
  }
  console.log(`IndexNow に ${urls.length} ページを送った（${res.status}）`);
  for (const url of urls) console.log(`  ${url}`);
}

const args = process.argv.slice(2);
if (args[0] === '--after') {
  const commit = args[1];
  if (!commit) throw new Error('--after にはコミットを渡す');
  // デプロイが先に終わっていたら、出る前の中身がわからないので、全ページを送る。
  let before = null;
  const previous = await deployedCommit();
  if (previous !== commit) {
    before = await snapshot(await sitemapUrls());
    // 出る前の中身を集めている間にデプロイが出ていたら、新しい中身が混ざっているかもしれないので、全ページを送る。
    if ((await deployedCommit()) !== previous) before = null;
    const started = Date.now();
    while ((await deployedCommit()) !== commit) {
      if (Date.now() - started > waitLimitMs) throw new Error(`${commit} のデプロイが ${waitLimitMs / 60000} 分たっても本番に出ない`);
      await sleep(pollMs);
    }
  }
  const urls = await sitemapUrls();
  if (!before) {
    await submit(urls);
  } else {
    const after = await snapshot(urls);
    await submit(urls.filter((url) => before.get(url) !== after.get(url)));
  }
} else {
  await submit(args.length > 0 ? args : await sitemapUrls());
}
