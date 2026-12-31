// QUXO: MetaMask on Solana. MetaMask announces its Solana account through the Wallet Standard; this gives it the same
// functions as the other wallets (connect, disconnect, signMessage, signTransaction). window.QXMM.get() = the wallet or null.
(() => {
  if (window.QXMM) return;
  const CH = 'solana:mainnet', all = [];
  let P = null;
  const wrap = w => {
    const H = {}, fire = (n, v) => { for (const f of [...(H[n] || [])]) try { f(v); } catch {} };
    const F = w.features, acc = () => (w.accounts || []).find(a => a.chains?.includes(CH)) || null;
    const key = a => ({ toString: () => a.address, toBase58: () => a.address, toJSON: () => a.address, toBytes: () => new Uint8Array(a.publicKey), equals: o => String(o) === a.address });
    let on = false;
    const p = {
      isMetaMask: true, std: true, get isConnected() { return on && !!acc(); }, get publicKey() { const a = on && acc(); return a ? key(a) : null; },
      on(n, f) { (H[n] ||= new Set()).add(f); return p; }, off(n, f) { H[n]?.delete(f); return p; }, removeListener(n, f) { return p.off(n, f); },
      // quiet: only an account that MetaMask already shares with this site. connect() would open a window
      async resume() { for (let i = 0; i < 8 && !acc(); i++) await new Promise(r => setTimeout(r, 200)); const a = acc(); if (a) on = true; return a ? key(a) : null; },
      async connect(o) {
        if (o?.onlyIfTrusted) { const k = await p.resume(); if (!k) throw no(); return { publicKey: k }; }
        await F['standard:connect'].connect(); const a = acc(); if (!a) throw Error('no solana account'); on = true; return { publicKey: key(a) };
      },
      async disconnect() { on = false; try { await F['standard:disconnect']?.disconnect(); } catch {} fire('disconnect'); },
      async signMessage(m) { const account = acc(); if (!on || !account) throw Error('not connected'); const [r] = await F['solana:signMessage'].signMessage({ account, message: m }); return { signature: new Uint8Array(r.signature), publicKey: key(account) }; },
      async signTransaction(tx) { const account = acc(); if (!on || !account) throw Error('not connected'); const [r] = await F['solana:signTransaction'].signTransaction({ account, chain: CH, transaction: new Uint8Array(tx.serialize({ requireAllSignatures: false, verifySignatures: false })) }); return tx.constructor.from(new Uint8Array(r.signedTransaction)); },
    };
    F['standard:events']?.on('change', () => { if (!on) return; const a = acc(); if (a) fire('accountChanged', key(a)); else { on = false; fire('disconnect'); } });
    return p;
  };
  const no = () => Object.assign(Error('User rejected the request.'), { code: 4001 });
  const add = (...ws) => { for (const w of ws) { all.push(w?.name); if (!P && /^MetaMask/.test(w?.name || '') && w.features?.['standard:connect'] && w.features['solana:signTransaction'] && w.features['solana:signMessage']) P = wrap(w); } return () => {}; };
  const api = Object.freeze({ register: add });
  addEventListener('wallet-standard:register-wallet', e => { try { e.detail(api); } catch {} });
  try { dispatchEvent(new CustomEvent('wallet-standard:app-ready', { detail: api })); } catch {}
  // address that opens url u inside the MetaMask app
  window.QXMM = { get: () => P, names: all, app: u => 'https://link.metamask.io/dapp/' + u.replace(/^https:\/\//, '') };
})();
