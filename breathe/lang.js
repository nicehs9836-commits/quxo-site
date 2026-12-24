'use strict';
// language: ?lang= > saved choice > English
window.LANGS = [['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['zh', '简体中文'], ['es', 'Español'], ['fr', 'Français']];
window.LANG = (() => { const ok = l => LANGS.some(x => x[0] === l); const q = new URLSearchParams(location.search).get('lang'); if (ok(q)) return q; try { const s = localStorage.getItem('qw_lang'); if (ok(s)) return s; } catch (e) {} return 'en'; })();
window.t = (k, v) => { let o = TXT[LANG]; for (const p of k.split('.')) o = o == null ? o : o[p]; if (o == null) return k; if (v && typeof o === 'string') for (const n in v) o = o.replaceAll('{' + n + '}', v[n]); return o; };
document.documentElement.lang = LANG === 'zh' ? 'zh-Hans' : LANG;
