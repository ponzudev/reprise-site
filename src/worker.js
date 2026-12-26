// http:// で来た要求を、同じ場所の https:// へ恒久的に（301）転送する。
// 静的ファイルの配信（public/_redirects）では、http か https かを見分けた転送ができないため、ここで行う。
// 手元の確認（localhost）やプレビューの URL は転送しない。
const productionHost = 'reprise.ponzudev.app';

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === 'http:' && url.hostname === productionHost) {
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
