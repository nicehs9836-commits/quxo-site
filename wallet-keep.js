// QUXO: keep the last-used wallet connected when a page on quxo.me is opened again.
// Remembers only which wallet app was used ('p' = Phantom, 's' = Solflare, 't' = Trust Wallet). No keys, no addresses.
(() => {
  if (window.QXKeep) return;
  const K = 'quxo-wallet';
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch {}
  const get = () => { try { return localStorage.getItem(K); } catch { return null; } };
  const save = k => { try { if (k === 'p' || k === 's' || k === 't') localStorage.setItem(K, k); } catch {} };
  const clear = () => { try { localStorage.removeItem(K); } catch {} };
  const nap = ms => new Promise(r => setTimeout(r, ms));
  // wallets(): { p: phantomProvider|null, s: solflareProvider|null }
  // hadLogin: true when the page still holds a QUXO game login, so it is worth trying either wallet quietly.
  async function restore(wallets, hadLogin) {
    let k = get(); if (k !== 'p' && k !== 's') k = null;
    const order = k ? [k] : hadLogin ? ['p', 's'] : [];
    if (!order.length) return null;
    for (let i = 0; i < 12 && !order.some(x => wallets()[x]); i++) await nap(250);   // wallets inject a little late
    for (const x of order) {
      const p = wallets()[x]; if (!p) continue;
      try {
        let pk = p.isConnected && p.publicKey;
        if (!pk) {
          if (x === 'p') { const r = await p.connect({ onlyIfTrusted: true }); pk = (r && r.publicKey) || p.publicKey; }
          else if (k === 's') { const r = await p.connect(); pk = (r && r.publicKey) || p.publicKey; }   // only when Solflare was the wallet used last
        }
        if (pk) { save(x); return { k: x, prov: p, addr: String(pk) }; }
      } catch {}
    }
    return null;
  }
  window.QXKeep = { get, save, clear, restore };
})();
