// QUXO: keep the last-used wallet connected when a page on quxo.me is opened again.
// Remembers only which wallet app was used ('p' = Phantom, 's' = Solflare, 't' = Trust Wallet, 'm' = MetaMask). No keys, no addresses.
(() => {
  if (window.QXKeep) return;
  const K = 'quxo-wallet';
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch {}
  const get = () => { try { return localStorage.getItem(K); } catch { return null; } };
  const save = k => { try { if (k === 'p' || k === 's' || k === 't' || k === 'm') localStorage.setItem(K, k); } catch {} };
  const clear = () => { try { localStorage.removeItem(K); } catch {} };
  const nap = ms => new Promise(r => setTimeout(r, ms));
  // Trust Wallet on iPhone goes through WalletConnect (wc/trust-ios.js adds window.trustwallet there)
  const late = {}, me = document.currentScript?.src, isIOS = !/Android/i.test(navigator.userAgent) && (/iPhone|iPad|iPod/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  if (isIOS && me && !window.trustwallet?.solana) { const s = document.createElement('script'); s.src = new URL('wc/trust-ios.js?v=2', me).href; late.t = new Promise(r => { s.onload = s.onerror = r; }); document.head.append(s); }
  // MetaMask announces its Solana account in its own way (wc/metamask.js adds window.QXMM)
  if (me && !window.QXMM) { const s = document.createElement('script'); s.src = new URL('wc/metamask.js?v=1', me).href; late.m = new Promise(r => { s.onload = s.onerror = r; }); document.head.append(s); }
  const meta = () => window.QXMM?.get() || null;
  const trust = () => window.trustwallet?.solana?.isTrust ? window.trustwallet.solana : null;
  // address that opens url u inside the wallet's own app on a phone
  const app = (k, u) => k === 'm' ? 'https://link.metamask.io/dapp/' + u.replace(/^https:\/\//, '') : k === 't' ? 'https://link.trustwallet.com/open_url?coin_id=501&url=' + encodeURIComponent(u)
    : (k === 'p' ? 'https://phantom.com/ul/browse/' : 'https://solflare.com/ul/v1/browse/') + encodeURIComponent(u) + '?ref=' + encodeURIComponent(location.origin);
  // Trust Wallet on iPhone has no in-app browser: ios('t') returns a message to show there, '' everywhere else
  const IOS = ["Trust Wallet on iPhone cannot open this page yet. Please use Phantom or Solflare, or Trust Wallet on a computer.", "아이폰의 트러스트월렛에서는 아직 이 페이지를 열 수 없어요. 팬텀이나 솔플레어를 쓰거나, PC의 트러스트월렛을 이용해 주세요.", "iPhoneのTrust Walletではまだこのページを開けません。PhantomかSolflare、またはパソコンのTrust Walletをご利用ください。", "iPhone 上的 Trust Wallet 暂时无法打开此页面。请使用 Phantom 或 Solflare，或在电脑上使用 Trust Wallet。", "Trust Wallet en iPhone aún no puede abrir esta página. Usa Phantom o Solflare, o Trust Wallet en un ordenador.", "Trust Wallet sur iPhone ne peut pas encore ouvrir cette page. Utilisez Phantom ou Solflare, ou Trust Wallet sur un ordinateur."];
  const ios = k => { if (k !== 't' || /Android/i.test(navigator.userAgent) || !(/iPhone|iPad|iPod/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform))) return '';
    let l = ''; try { l = localStorage.getItem('quxo-lang'); } catch {} l = String(l || document.documentElement.lang || navigator.language || 'en').toLowerCase();
    return IOS[Math.max(0, ['en', 'ko', 'ja', 'zh', 'es', 'fr'].indexOf(l.slice(0, 2)))]; };
  // wallets(): { p: phantomProvider|null, s: solflareProvider|null, t: trustProvider|null, m: metamaskProvider|null }
  // hadLogin: true when the page still holds a QUXO game login, so it is worth trying either wallet quietly.
  async function restore(wallets, hadLogin) {
    let k = get(); if (k !== 'p' && k !== 's' && k !== 't' && k !== 'm') k = null;
    const order = k ? [k] : hadLogin ? ['p', 's'] : [];
    if (!order.length) return null;
    if (late[k]) await late[k];   // the helper file for this wallet has to be here first
    for (let i = 0; i < 12 && !order.some(x => wallets()[x]); i++) await nap(250);   // wallets inject a little late
    for (const x of order) {
      const p = wallets()[x]; if (!p) continue;
      try {
        let pk = p.isConnected && p.publicKey;
        if (!pk && (p.wc || p.std)) pk = await p.resume();
        else if (!pk) {
          if (x === 'p') { const r = await p.connect({ onlyIfTrusted: true }); pk = (r && r.publicKey) || p.publicKey; }
          else if (k === x) { const r = await p.connect(); pk = (r && r.publicKey) || p.publicKey; }   // only when this was the wallet used last
        }
        if (pk) { save(x); return { k: x, prov: p, addr: String(pk) }; }
      } catch {}
    }
    return null;
  }
  window.QXKeep = { get, save, clear, restore, trust, meta, app, ios };
})();
