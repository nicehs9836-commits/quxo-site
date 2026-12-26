'use strict';
window.LANGS = [['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['zh', '简体中文'], ['es', 'Español'], ['fr', 'Français']].filter(l => window.TXT && TXT[l[0]]);
window.LANG = (() => { const ok = l => LANGS.some(x => x[0] === l); const q = new URLSearchParams(location.search).get('lang'); if (ok(q)) return q; try { const s = localStorage.getItem('qr_lang'); if (ok(s)) return s; } catch (e) {} return ok(window.DEFLANG) ? DEFLANG : ok('en') ? 'en' : 'ko'; })();
window.t = (k, v) => { let o = TXT[LANG]; for (const p of k.split('.')) o = o == null ? o : o[p]; if (o == null) { o = TXT.ko; for (const p of k.split('.')) o = o == null ? o : o[p]; } if (o == null) return k; if (v && typeof o === 'string') for (const n in v) o = o.split('{' + n + '}').join(v[n]); return o; };
document.documentElement.lang = LANG === 'zh' ? 'zh-Hans' : LANG;
