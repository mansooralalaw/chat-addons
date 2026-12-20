// وسيط https لمشغّل القنوات (Cloudflare Worker)
// يستلم رابط بث http من الشات ويرجعه بـ https مع السماح للمتصفح. يقبل الطلبات من موقعك بس.
// الاستخدام: https://اسم-الوركر.workers.dev/?u=رابط_البث_مشفّر

// ===== الإعدادات =====
const ALLOWED_ORIGINS = ['https://chat113.com', 'https://www.chat113.com'];   // المواقع المسموح لها تستخدم الوسيط
const EXTRA_ORIGINS = [];   // للتجربة المحلية بس (اتركها فاضية)
// =====================

function allowedOrigin(request) {
  const list = ALLOWED_ORIGINS.concat(EXTRA_ORIGINS);
  let o = request.headers.get('Origin');
  if (!o) { const r = request.headers.get('Referer'); if (r) { try { o = new URL(r).origin; } catch (e) {} } }
  return o && list.indexOf(o) > -1 ? o : null;
}
function cors(origin, extra) {
  const h = new Headers(extra || {});
  h.set('Access-Control-Allow-Origin', origin);
  h.set('Access-Control-Allow-Headers', 'Range, Content-Type');
  h.set('Access-Control-Expose-Headers', 'Content-Length, Content-Range, Content-Type');
  h.set('Vary', 'Origin');
  return h;
}
function badTarget(u) {
  if (!/^https?:$/.test(u.protocol)) return true;
  const h = u.hostname.toLowerCase();
  return h === 'localhost' || /\.local$|\.internal$/.test(h) || /^(127|10|0)\./.test(h) || /^192\.168\./.test(h) || /^169\.254\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h) || h === '[::1]';
}
function wrap(self, abs) { return self + '?u=' + encodeURIComponent(abs); }
function rewritePlaylist(text, base, self) {
  return text.split(/\r?\n/).map(function(line) {
    if (!line.trim()) return line;
    if (line.charAt(0) === '#') {
      return line.replace(/URI="([^"]+)"/g, function(m, uri) {
        try { return 'URI="' + wrap(self, new URL(uri, base).href) + '"'; } catch (e) { return m; }
      });
    }
    try { return wrap(self, new URL(line.trim(), base).href); } catch (e) { return line; }
  }).join('\n');
}

export default {
  async fetch(request) {
    const origin = allowedOrigin(request);
    if (!origin) return new Response('Forbidden', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: cors(origin) });
    const self = new URL(request.url);
    const raw = self.searchParams.get('u');
    let target;
    try { target = new URL(raw); } catch (e) { return new Response('Bad url', { status: 400, headers: cors(origin) }); }
    if (badTarget(target)) return new Response('Blocked target', { status: 400, headers: cors(origin) });
    const selfBase = self.origin + self.pathname;
    const up = new Headers();
    const range = request.headers.get('Range');
    if (range) up.set('Range', range);
    up.set('User-Agent', 'Mozilla/5.0 (compatible; NawarRelay)');
    let res;
    try { res = await fetch(target.href, { headers: up, redirect: 'follow' }); }
    catch (e) { return new Response('Upstream error', { status: 502, headers: cors(origin) }); }
    const ct = res.headers.get('Content-Type') || '';
    const finalUrl = res.url || target.href;
    if (/mpegurl/i.test(ct) || /\.m3u8?(\?|$)/i.test(finalUrl)) {
      const body = await res.text();
      if (body.indexOf('#EXTM3U') > -1) {
        return new Response(rewritePlaylist(body, finalUrl, selfBase), { status: res.status, headers: cors(origin, { 'Content-Type': 'application/vnd.apple.mpegurl', 'Cache-Control': 'no-store' }) });
      }
      return new Response(body, { status: res.status, headers: cors(origin, { 'Content-Type': ct || 'text/plain' }) });
    }
    const h = cors(origin, { 'Content-Type': ct || 'application/octet-stream', 'Cache-Control': 'no-store' });
    ['Content-Length', 'Content-Range', 'Accept-Ranges'].forEach(function(k) { const v = res.headers.get(k); if (v) h.set(k, v); });
    return new Response(res.body, { status: res.status, headers: h });
  }
};
