'use strict';
/* QUXO swap: before the listing a countdown, after it Jupiter's own swap window. This page never handles funds and takes no fee. */
(() => {
  const MINT = 'GNDQ2pVynsc3eB1NJsXqmEJ7JX2ctvucepjUNEWmVVeT', USDT = 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', OPEN = Date.UTC(2027, 1, 8, 9);
  const $ = i => document.getElementById(i), Q = new URLSearchParams(location.search), PREVIEW = Q.has('preview'), T0 = window.SWAP_NOW ? window.SWAP_NOW - Date.now() : 0, now = () => Date.now() + T0;
  const store = k => { try { return localStorage.getItem(k); } catch { return null; } }, norm = x => x && (/^zh/i.test(x) ? 'zh-Hans' : x.slice(0, 2).toLowerCase());
  let L = [norm(Q.get('lang')), norm(store('quxo-lang'))].find(x => TXT[x]) || 'en'; const t = k => TXT[L][k], esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  let state = '', open = false;
  const show = s => { state = s; const w = $('wt'), pair = `<div class="pair"><img src="solana.webp" alt="SOL"><img src="usdt.svg" alt="USDT"><img src="../logo.png" alt=""></div>`; w.hidden = s === 'open'; $('jx').hidden = s !== 'open'; $('pw').hidden = s === 'open'; $('tst').hidden = !(PREVIEW && s === 'open');
    if (s === 'wait') { w.innerHTML = `${pair}<b class="t">${esc(t('soon'))}</b><p>${esc(t('when'))}</p><div class="cd" role="timer">${t('d').map((x, i) => `<div><span id="c${i}">0</span><small>${esc(x)}</small></div>`).join('')}</div><a class="b s" href="https://app.quxo.me/">${esc(t('pre'))}</a>`; tick(); }
    if (s === 'prep') w.innerHTML = `${pair}<b class="t">${esc(t('prep'))}</b><p>${esc(t('prepd'))}</p>`;
    if (s === 'load') w.innerHTML = `${pair}<p>${esc(t('load'))}</p>`;
    if (s === 'fail') { w.innerHTML = `${pair}<p>${esc(t('fail'))}</p><button class="b" id="ag">${esc(t('again'))}</button>`; $('ag').onclick = start; }
    const phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent), here = encodeURIComponent(location.origin + '/swap/'), ref = encodeURIComponent(location.origin), wl = $('wl'); wl.hidden = !(s === 'open' && phone && !window.phantom?.solana && !window.solflare); if (!wl.hidden) wl.innerHTML = `<p>${esc(t('ph'))}</p><a class="b s" href="https://phantom.com/ul/browse/${here}?ref=${ref}">Phantom</a><a class="b s" href="https://solflare.com/ul/v1/browse/${here}?ref=${ref}">Solflare</a>`; };
  const tick = () => { if (state !== 'wait') return; const s = Math.max(0, Math.floor((OPEN - now()) / 1e3)); [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].forEach((v, i) => { const e = $('c' + i); if (e) e.textContent = Math.floor(v); }); if (!s) check(); };
  // listed = Jupiter knows a pool for the official QUXO address
  const listed = async () => { const r = await fetch('https://api.jup.ag/_datapi/v1/assets/search?query=' + MINT, { cache: 'no-store' }); if (!r.ok) throw Error(r.status); const a = (await r.json()).find(x => x.id === MINT); return !!(a && a.firstPool && a.liquidity > 0); };
  let busy = false; const check = async () => { if (busy || open) return; busy = true; try { if (state !== 'prep') show('prep'); if (await listed()) await start(); } catch { /* asked again in a minute */ } finally { busy = false; } };
  const script = () => new Promise((ok, no) => { if (window.Jupiter) return ok(); const s = document.createElement('script'); s.src = 'https://plugin.jup.ag/plugin-v1.js'; s.dataset.preload = ''; s.onload = ok; s.onerror = () => { s.remove(); no(Error('load')); }; document.head.append(s); });
  async function start() { show('load'); try { await script(); show('open'); window.Jupiter.init({ displayMode: 'integrated', integratedTargetId: 'jx', containerStyles: { width: '100%', height: '100%' }, formProps: { initialInputMint: USDT, initialOutputMint: MINT, fixedMint: MINT }, branding: { logoUri: 'https://quxo.me/logo.png', name: 'QUXO' } }); open = true; } catch { open = false; show('fail'); } }
  const draw = () => { document.documentElement.lang = L; document.title = t('h'); document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); }); $('hs').innerHTML = t('hs').map(x => `<li>${esc(x)}</li>`).join(''); $('ns').innerHTML = t('ns').map(x => `<li>${esc(x)}</li>`).join(''); if (state) show(state); };
  $('mint').textContent = MINT; $('lang').innerHTML = Object.keys(TXT).map(l => `<option value="${l}"${l === L ? ' selected' : ''}>${TXT[l].n}</option>`).join(''); $('lang').onchange = e => { L = e.target.value; try { localStorage.setItem('quxo-lang', L); } catch {} draw(); };
  $('cp').onclick = async () => { try { await navigator.clipboard.writeText(MINT); $('cp').textContent = t('copied'); setTimeout(() => { $('cp').textContent = t('copy'); }, 1500); } catch { getSelection().selectAllChildren($('mint')); } };
  draw(); if (PREVIEW) start(); else if (now() < OPEN) show('wait'); else check(); setInterval(tick, 1000); setInterval(() => { if (state === 'prep') check(); }, 60000);
})();
