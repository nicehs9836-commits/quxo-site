// QUXO: Trust Wallet on iPhone. The iPhone app has no built-in browser, so the page talks to it through WalletConnect.
// It adds window.trustwallet.solana with the same functions as the Trust Wallet extension. The big library (wc.js) loads only when it is needed.
(() => {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/i.test(ua) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform) && !/Android/i.test(ua);
  if (!ios || window.trustwallet?.solana) return;
  const PID = '5ee9977bc8208d6a0febb11860430567', CH = 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp', APP = 'trust://wc', LIB = window.QXWC_LIB || 'https://quxo.me/wc/wc.js?v=1', SRI = 'sha384-HrUx2VJWPw9DYscwJN8hrZ8LaNXhjBi7lhZIXB/8DCFlSM55RUXJZH7hLFIyyYmd';
  const LX = ['en', 'ko', 'ja', 'zh', 'es', 'fr'], TX = {
    prep: ['Getting ready…', '준비하고 있어요…', '準備しています…', '正在准备…', 'Preparando…', 'Préparation…'],
    hc: ['Connect Trust Wallet', '트러스트월렛 연결', 'Trust Walletに接続', '连接 Trust Wallet', 'Conectar Trust Wallet', 'Connecter Trust Wallet'],
    hs: ['Approve in Trust Wallet', '트러스트월렛에서 승인', 'Trust Walletで承認', '在 Trust Wallet 中批准', 'Aprueba en Trust Wallet', 'Approuver dans Trust Wallet'],
    s1: ['Tap the button below to open the app.', '아래 버튼을 눌러 앱을 여세요.', '下のボタンを押してアプリを開きます。', '点击下方按钮打开应用。', 'Pulsa el botón para abrir la app.', 'Appuyez sur le bouton pour ouvrir l’app.'],
    s2c: ['Approve the connection.', '연결을 승인하세요.', '接続を承認します。', '批准连接。', 'Aprueba la conexión.', 'Approuvez la connexion.'],
    s2m: ['Approve the free signature. No tokens move.', '무료 서명을 승인하세요. 토큰은 움직이지 않아요.', '無料の署名を承認します。トークンは動きません。', '批准免费签名，不会转移代币。', 'Aprueba la firma gratuita. No se mueve ningún token.', 'Approuvez la signature gratuite. Aucun jeton ne bouge.'],
    s2t: ['Check the payment and approve it within a minute.', '결제 내용을 확인하고 1분 안에 승인하세요.', '支払い内容を確認し、1分以内に承認します。', '核对付款内容，并在一分钟内批准。', 'Revisa el pago y apruébalo en menos de un minuto.', 'Vérifiez le paiement et approuvez-le en moins d’une minute.'],
    s3: ['Come back to this page yourself. The app does not return for you.', '이 페이지로 직접 돌아오세요. 앱이 자동으로 돌려보내지 않아요.', 'このページにご自身で戻ってください。自動では戻りません。', '请自行返回本页面，应用不会自动返回。', 'Vuelve tú a esta página. La app no regresa sola.', 'Revenez vous-même sur cette page. Le retour n’est pas automatique.'],
    open: ['Open Trust Wallet', '트러스트월렛 열기', 'Trust Walletを開く', '打开 Trust Wallet', 'Abrir Trust Wallet', 'Ouvrir Trust Wallet'],
    copy: ['App opened but nothing appears? Copy the connection code', '앱은 열렸는데 승인 창이 안 뜨나요? 연결 코드 복사', 'アプリに何も出ない場合：接続コードをコピー', '应用中没有弹窗？复制连接代码', '¿No aparece nada en la app? Copia el código de conexión', 'Rien ne s’affiche dans l’app ? Copiez le code de connexion'],
    copied: ['Copied. In Trust Wallet, open WalletConnect and paste it.', '복사했어요. 트러스트월렛의 WalletConnect 메뉴에 붙여 넣으세요.', 'コピーしました。Trust WalletのWalletConnectに貼り付けてください。', '已复制。请在 Trust Wallet 的 WalletConnect 中粘贴。', 'Copiado. En Trust Wallet, abre WalletConnect y pégalo.', 'Copié. Dans Trust Wallet, ouvrez WalletConnect et collez-le.'],
    get: ['Get Trust Wallet', '앱이 없나요? 트러스트월렛 설치', 'Trust Walletを入手', '下载 Trust Wallet', 'Descargar Trust Wallet', 'Télécharger Trust Wallet'],
    wait: ['Waiting for your approval…', '승인을 기다리고 있어요…', '承認を待っています…', '正在等待您的批准…', 'Esperando tu aprobación…', 'En attente de votre approbation…'],
    x: ['Cancel', '취소', 'キャンセル', '取消', 'Cancelar', 'Annuler'],
    err: ['Could not reach Trust Wallet. Please close this and try again.', '트러스트월렛에 연결하지 못했어요. 닫고 다시 시도해 주세요.', 'Trust Walletに接続できませんでした。閉じてもう一度お試しください。', '无法连接 Trust Wallet。请关闭后重试。', 'No se pudo conectar con Trust Wallet. Cierra e inténtalo de nuevo.', 'Connexion à Trust Wallet impossible. Fermez et réessayez.'],
  };
  const t = k => { let l = ''; try { l = localStorage.getItem('quxo-lang'); } catch {} l = String(l || document.documentElement.lang || navigator.language || 'en').toLowerCase().slice(0, 2); return TX[k][Math.max(0, LX.indexOf(l))]; };
  const no = () => Object.assign(Error('User rejected the request.'), { code: 4001 });
  const el = (n, css, text) => { const e = document.createElement(n); e.style.cssText = css; if (text) e.textContent = text; return e; };
  // sheet: a dialog above the page (also above the page's own dialogs). show(link) turns the button on
  let sheet = null;
  function open(head, step2) {
    sheet?.end();
    const d = el('dialog', 'box-sizing:border-box;width:min(92vw,400px);max-height:92vh;overflow:auto;margin:auto;padding:22px 20px;border:1px solid #2f5f86;border-radius:20px;background:#0a1026;color:#eaf6ff;font:16px/1.5 system-ui,-apple-system,sans-serif;text-align:left;box-shadow:0 20px 80px #000c');
    const ol = el('ol', 'margin:12px 0 18px;padding-left:22px;color:#c9d7f2;list-style:decimal');
    for (const x of [t('s1'), step2, t('s3')]) ol.append(el('li', 'margin:7px 0;padding:0;border:0;border-radius:0;background:none;display:list-item', x));
    const btn = 'display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-height:52px;padding:0 14px;border-radius:14px;font:700 17px system-ui,-apple-system,sans-serif;text-decoration:none;cursor:pointer;';
    const a = el('a', btn + 'background:#24305c;color:#9fb0d6;border:0', t('prep')), say = el('p', 'margin:12px 0 0;min-height:24px;color:#ffd866;font-size:15px;text-align:center'), small = 'display:block;box-sizing:border-box;width:100%;min-height:44px;margin:4px 0 0;padding:8px 4px;background:none;border:0;color:#9fdcff;font:15px/1.4 system-ui,-apple-system,sans-serif;text-align:center;text-decoration:underline;cursor:pointer;', cp = el('button', small, t('copy')), dl = el('a', small, t('get')), c = el('button', btn + 'margin-top:8px;background:none;color:#c9d7f2;border:1px solid #3a4a7d', t('x'));
    cp.type = 'button'; cp.hidden = true; cp.style.display = 'none'; dl.href = 'https://trustwallet.com/download'; dl.target = '_blank'; dl.rel = 'noreferrer noopener'; say.setAttribute('role', 'status'); c.type = 'button';
    const h = el('h2', 'margin:0;font:800 21px/1.3 system-ui,-apple-system,sans-serif;color:#fff;letter-spacing:0;text-align:left', head); h.id = 'qxwc-h'; d.setAttribute('aria-labelledby', 'qxwc-h');
    d.append(h, ol, a, say, cp, dl, c); document.body.append(d);
    for (const e of ['click', 'touchstart', 'touchmove', 'touchend', 'pointerdown', 'pointerup', 'keydown', 'keyup']) d.addEventListener(e, x => x.stopPropagation());
    let rej; const gone = new Promise((_, r) => { rej = r; }); gone.catch(() => {});
    const s = { gone, end() { if (sheet === s) sheet = null; try { d.close(); } catch {} d.remove(); },
      show(link, code) { a.href = link; if (code) { cp.hidden = false; cp.style.display = 'block'; cp.onclick = async () => { try { await navigator.clipboard.writeText(code); say.textContent = t('copied'); } catch { prompt('WalletConnect', code); } }; } a.textContent = t('open'); a.style.background = '#5dfaf6'; a.style.color = '#060b1f'; a.onclick = () => { say.textContent = t('wait'); }; },
      fail() { say.textContent = t('err'); a.remove(); return gone; } };
    c.onclick = () => { s.end(); rej(no()); }; d.addEventListener('cancel', e => { e.preventDefault(); c.click(); });
    d.showModal(); return sheet = s;
  }
  let cl = null, S = null, pk = null;
  const lib = () => window.QXWC ? Promise.resolve() : new Promise((ok, bad) => { const s = document.createElement('script'); s.src = LIB; s.integrity = SRI; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = () => { s.remove(); bad(Error('load')); }; document.head.append(s); });
  const client = () => cl ||= (async () => {
    await lib();
    const c = await QXWC.SignClient.init({ projectId: PID, relayUrl: window.QXWC_RELAY, telemetryEnabled: false, metadata: { name: 'QUXO', description: 'QUXO', url: location.origin, icons: ['https://quxo.me/quxo-200.png'] } });
    c.on('session_delete', e => { if (e.topic === S?.topic) off(); }); c.on('session_expire', e => { if (e.topic === S?.topic) off(); });
    return c;
  })().catch(e => { cl = null; throw e; });
  const fire = (n, v) => { for (const f of [...(H[n] || [])]) try { f(v); } catch {} }, H = {};
  const off = () => { S = null; pk = null; P.isConnected = false; P.publicKey = null; fire('disconnect'); };
  const key = a => ({ toString: () => a, toBase58: () => a, toJSON: () => a, toBytes: () => QXWC.bs58.decode(a), equals: o => String(o) === a });
  const use = s => { const a = s.namespaces?.solana?.accounts?.find(x => x.startsWith(CH + ':')); if (!a) return null; S = s; pk = key(a.split(':')[2]); P.publicKey = pk; P.isConnected = true; return pk; };
  // the phone puts the page to sleep while the wallet app is open: reconnect as soon as the person is back
  let hid = 0; document.addEventListener('visibilitychange', async () => { if (document.hidden) { hid = Date.now(); return; } if (!cl || !sheet || Date.now() - hid < 1500) return; try { await (await cl).core.relayer.restartTransport(); } catch {} });
  const live = c => c.session.getAll().filter(s => s.expiry * 1e3 > Date.now() + 6e4 && s.namespaces?.solana).sort((a, b) => b.expiry - a.expiry)[0];
  async function ask(method, params, step) {
    if (!S) throw Error('not connected');
    const sh = open(t('hs'), step);
    try {
      const c = await Promise.race([client(), sh.gone]), topic = S.topic;
      const sent = new Promise(r => { const f = e => { if (e.topic !== topic) return; c.off('session_request_sent', f); r(e.id); }; c.on('session_request_sent', f); });
      const res = c.request({ topic, chainId: CH, request: { method, params } }); res.catch(() => {});
      sent.then(id => sh.show(`${APP}?requestId=${id}&sessionTopic=${topic}`));
      const r = await Promise.race([res, sh.gone]); sh.end(); return r;
    } catch (e) { if (e?.code === 4001 || /reject|denied|cancel/i.test(e?.message || '')) { sh.end(); throw no(); } console.warn('trust', e?.message); return await sh.fail(); }
  }
  const b64 = u => { let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s); };
  const P = {
    isTrust: true, wc: true, isConnected: false, publicKey: null,
    on(n, f) { (H[n] ||= new Set()).add(f); return P; }, off(n, f) { H[n]?.delete(f); return P; }, removeListener(n, f) { return P.off(n, f); },
    // quiet: only picks up a connection that is still alive, never opens anything
    async resume() { if (pk) return pk; const c = await client(), s = live(c); return s ? use(s) : null; },
    async connect(o) {
      if (pk) return { publicKey: pk };
      if (o?.onlyIfTrusted) { const p = await P.resume(); if (!p) throw no(); return { publicKey: p }; }
      const sh = open(t('hc'), t('s2c'));
      try {
        const c = await Promise.race([client(), sh.gone]), old = live(c); if (old && use(old)) { sh.end(); return { publicKey: pk }; }
        const { uri, approval } = await Promise.race([c.connect({ optionalNamespaces: { solana: { chains: [CH], methods: ['solana_signTransaction', 'solana_signMessage'], events: [] } } }), sh.gone]);
        const ap = approval(); ap.catch(() => {}); sh.show(`${APP}?uri=${encodeURIComponent(uri)}`, uri);
        const s = await Promise.race([ap, sh.gone]); if (!use(s)) throw Error('no solana account'); sh.end(); return { publicKey: pk };
      } catch (e) { if (e?.code === 4001 || e?.code === 5000 || /reject|denied|cancel/i.test(e?.message || '')) { sh.end(); throw no(); } console.warn('trust', e?.message); return await sh.fail(); }
    },
    async disconnect() { const s = S; off(); try { if (s) await (await client()).disconnect({ topic: s.topic, reason: { code: 6000, message: 'User disconnected.' } }); } catch {} },
    async signMessage(m) { const r = await ask('solana_signMessage', { pubkey: String(pk), message: QXWC.bs58.encode(m) }, t('s2m')); return { signature: QXWC.bs58.decode(r.signature), publicKey: pk }; },
    async signTransaction(tx) {
      const r = await ask('solana_signTransaction', { ...tx, transaction: b64(tx.serialize({ requireAllSignatures: false, verifySignatures: false })) }, t('s2t'));
      if (r.transaction) return tx.constructor.from(Uint8Array.from(atob(r.transaction), c => c.charCodeAt(0)));
      tx.addSignature(tx.signatures.find(s => String(s.publicKey) === String(pk))?.publicKey || tx.feePayer, tx.serializeMessage().constructor.from(QXWC.bs58.decode(r.signature))); return tx;
    },
  };
  window.trustwallet = { ...(window.trustwallet || {}), solana: P };
})();
