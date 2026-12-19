/* 22.21.1 pre（12/19・同期サーバー pf5 の A2「ログインの答えに、直後の読みも入れる」のアプリ側）：最上位 window.V121PRE・印 __v121pre・最後のエラー V121PRE.err。
   約束：tmp\qa121\pf5\CONTRACT.md。記録：tmp\qa121\pre\RESULT.md。
   いま（22.21・同期サーバー 50）：ログインの答えが来た直後に、アプリが同期サーバーへ5本の読み（req_list・pull:fwd・llm_get・pool_get・air_me）を別に出し、
     同期サーバーの中で並んで約4.5秒待つ（22.19 fwd の hold はその返事を待ってから最後の描き直しをする）。
   ここでしたこと（画面の中身・押せる部品・締め出し・確かめは変えない）：
   (1) send：login・pw_login（と、パスワードで入った人がページを開き直した時の pw_resume）の本文に pre2:[名前] を足す（pre:1 が付く本文にだけ。
       login は 22.05 V62S が内側で必ず pre:1 を足す〔window.__v62sFetch〕・pw_login は本文の pre:1 を見る・pw_resume は 21.65 v65auth が pre:1 で作る）。
       名前は遅い順（同期サーバーは並びを変えず合わせて 6秒で打ち切るので、後ろほど入らないことがある）：llm_get・req_list・air_me・pool_get・pull_fwd。
       V121PRE.opt.names（並び）で名前ごとに外せる。V121PRE.name("air_me", false) でも外せる。pull_fwd は、体験用の荷主では同期サーバーが入れない（skip demo）・
       prefwd を送っていればそれで済む（読み直さない）＝入れても害は無い。
       足すのはログインの画面から入る時（鍵がかかっている・同期がまだ始まっていない）だけ。同じ kid の pre2 付きの login がまだ返っていない時（22.06 V394 の2本目）は足さない。
       pw_resume は 21.65 v65auth が fetch の中で本文を作り直すので、その同期の間だけ JSON.stringify を包んで pre2 を足す（すぐ戻す・ほかの物は変えない）。
   (2) take：login の答えの pre に入っていた req・llm・pool・air を、ログインの答えが来てから 60秒の間に、
       同じ kid・同じ形の頼み（req_list {kid}・llm_get {kid}・pool_get {kid}・air_me {kid,dev}〔dev はログインの時と同じ端末〕）が来たら、1回だけその答えの写しで返す（同期サーバーへは出さない）。
       2回目・60秒をこえた・kid が違う・形が違う頼みは、今までどおり同期サーバーへ。ログアウト・締め出し（SYNC.kicked）で捨てる。
       答えるのは fetch の所（syncCall の包みの全部の内側）＝ 22.21 fwd の rq（req_list を1本先に出す）・22.06 V394・22.19 fwd の hold・22.21 fwd の srvSet（air_me の aiq）は今のまま動く。
       pull の fwd は、今の 22.05 V62S（v62sPreTake・V62S.pre.fwd）が受ける（この層は受けない。pre2 に pull_fwd を入れて、同期サーバーに pre.fwd を入れてもらうだけ）。
   同期サーバーが 50（pre2 を知らない）なら答えに pre2 の欄が無い → 何も受けない → 今までどおり5本を別に頼む。
   切り替え：V121PRE.sw = false で 22.21 と同じ（何もしない）。V121PRE.opt.send／take／pw = false で1つずつ外す。
   ページの前に window.V121PRE = { sw:false } または { opt:{...} } を置くと、その形で始まる（試験用）。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V121PRE && W.V121PRE.__v121pre) return;
  const seed = (W.V121PRE && typeof W.V121PRE === "object") ? W.V121PRE : {};
  const V = (W.V121PRE = {});
  V.__v121pre = 1;
  V.v = "22.21.1";
  V.err = null;
  V.errs = [];
  // send：pre2 を足した数（sendPw＝pw_resume）・sendSkip：2本目に足さなかった数
  // cap：pre を受け取った数（capDup＝同じ答えをもう一度見た〔コードを打った時の先読みの答えを login が使う〕・capNo＝req・llm・pool・air のどれも無かった）
  // skip：同期サーバーが入れなかった名前の数（pre.pre2.skip・理由 err・ng・time・demo・session は V121PRE.last.skip）
  // take＝使った数（req・llm・pool・air ごと）・使えなかった数：late（60秒をこえた）・used（2回目）・kid・shape（形が違う）・kick（締め出し）
  V.n = { send: 0, sendPw: 0, sendSkip: 0, cap: 0, capDup: 0, capNo: 0, skip: 0, take: 0, req: 0, llm: 0, pool: 0, air: 0, late: 0, used: 0, kid: 0, shape: 0, kick: 0, drop: 0, wait: 0, waitHit: 0 };
  V.LIST = ["llm_get", "req_list", "air_me", "pool_get", "pull_fwd"]; // 知っている名前（既定の並び＝遅い順）
  // 既定の名前は軽い2つ（llm_get・req_list）だけ（12/19 まとめ役・本物で測った：5つ全部だと同期サーバーの中で 荷主 2.1〜2.6秒・物流会社 0.3〜2.1秒かかり、画面が出るのが約1秒遅れた。2つなら中で 0.5秒ほどで、画面が出るまでは揺れの中）
  V.DEF = ["llm_get", "req_list"];
  V.opt = Object.assign({ send: true, take: true, pw: true, names: V.DEF.slice() }, seed.opt || {});
  // 送る名前：opt.names の並びのまま・知っている名前だけ・同じ名前は1回
  const names = () => { const o = []; try { (Array.isArray(V.opt.names) ? V.opt.names : []).forEach((x) => { if (V.LIST.indexOf(x) >= 0 && o.indexOf(x) < 0) o.push(x); }); } catch (e) { /* 空 */ } return o; };
  V.names = names;
  V.name = function (nm, v) { const a = names().filter((x) => x !== nm); if (v !== false && V.LIST.indexOf(nm) >= 0) { a.push(nm); a.sort((x, y) => V.LIST.indexOf(x) - V.LIST.indexOf(y)); } V.opt.names = a; return a; };
  const TTL = 60000;
  V.log = []; // 出来事の時刻（最大40件・試験と確かめ用）
  const lg = (e, x) => { try { if (V.log.length < 40) V.log.push([Math.round(now()), e].concat(x === undefined ? [] : [x])); } catch (er) { /* 無視 */ } };
  const WAITMS = 10000; // pre2 付きの login がまだ返っていない時に、pre2 に入れた読み（ログインの途中で頼まれる req_list など）が待つ長さ（12/19 まとめ役）。
  // 本物で要った待ちは 4.4〜8.6秒（3秒では足りず別に出ていた）。10秒で来なければ今までどおり同期サーバーへ出す。pre2 に入れていない読みは待たない
  let SW = seed.sw !== false;
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (V.on = (k) => SW && (!k || V.opt[k] !== false));
  const now = () => Date.now();
  const J0 = JSON.stringify;
  /* eslint-disable no-undef */
  const sync = () => { try { return typeof SYNC !== "undefined" ? SYNC : null; } catch (e) { return null; } };
  const isSync = (u) => { try { const S = sync(); const s = (S && S.url) || ""; return !!s && String((u && u.url) || u) === s; } catch (e) { return false; } };
  const locked = () => { try { return !!(D.body && D.body.classList.contains("locked")); } catch (e) { return false; } };
  const starting = () => { const S = sync(); return locked() || !(S && S.started); };
  const kicked = () => { const S = sync(); return !!(S && S.kicked); };
  const pwSes = () => { try { return typeof v65authPwSes === "function" && !!v65authPwSes(); } catch (e) { return false; } };
  /* eslint-enable no-undef */
  const KID = /^[0-9a-f]{20,64}$/;
  const devId = (b) => { try { return (b && b.dev && typeof b.dev === "object" && b.dev.id) ? String(b.dev.id) : ""; } catch (e) { return ""; } };

  /* ───── 受け取った先読み ───── */
  // P = { kid, sig, at, dev, it: { req|llm|pool|air: 答えの JSON の文字 }, used: {} }
  let P = null;
  let fly = null; // pre2 を付けて送った login で、まだ返っていないもの { kid, at }
  const MAP = [["req_list", "req"], ["llm_get", "llm"], ["pool_get", "pool"], ["air_me", "air"]];
  const OPK = { req_list: "req", llm_get: "llm", pool_get: "pool", air_me: "air" };
  const SHAPE = { req: "kid", llm: "kid", pool: "kid", air: "dev,kid" };
  const ENV = { op: 1, v: 1, t: 1, cv: 1, stok: 1 }; // syncCall と土台の包みが足す欄（中身の形には数えない）
  function drop(why) { if (P) { V.n.drop++; V.last = Object.assign({}, V.last || {}, { drop: why, dropAt: now() }); } P = null; }
  V.drop = drop;
  V.state = () => P; // 試験・確かめ用（答えの中身は文字のまま）
  function summary() { return P ? { kid: P.kid.slice(0, 6), at: P.at, keys: Object.keys(P.it), used: Object.assign({}, P.used), ms: P.ms || null } : null; }
  V.summary = summary;
  function seen(op, t, body) {
    try {
      if (!on("take")) return;
      let j = null;
      try { j = JSON.parse(t); } catch (e) { return; }
      if (!j || j.ok !== true) return;
      const pre = j.pre;
      if (!pre || typeof pre !== "object" || Array.isArray(pre)) return;
      const kid = String((op === "pw_login" ? (j.kid || (body && body.kid)) : (body && body.kid)) || "");
      if (!KID.test(kid)) return;
      const it = {};
      for (const [, k] of MAP) {
        const x = pre[k];
        if (x && typeof x === "object" && !Array.isArray(x) && !("error" in x)) it[k] = J0(x);
      }
      // 同期サーバー 50 の pre（acct・物流会社の fwd）だけの時は req・llm・pool・air が無い＝受けない（fwd は 22.05 V62S が受ける）
      if (!Object.keys(it).length) { V.n.capNo++; return; }
      const sig = kid + "|" + ((pre.pre2 && +pre.pre2.at) || t.length);
      if (P && P.sig === sig) { V.n.capDup++; lg("capDup", op); return; }
      const sk = (pre.pre2 && pre.pre2.skip && typeof pre.pre2.skip === "object") ? pre.pre2.skip : null;
      P = { kid, sig, at: now(), dev: devId(body), it, used: {}, ms: (pre.pre2 && pre.pre2.ms) || null };
      V.n.cap++; lg("cap", op);
      if (sk) V.n.skip += Object.keys(sk).length;
      V.last = { cap: now(), kid: kid.slice(0, 6), keys: Object.keys(it), ms: P.ms, skip: sk };
    } catch (e) { err("seen", e); }
  }
  function take(op, s) {
    try {
      if (!P || !on("take")) return null;
      const k = OPK[op];
      if (!k || !P.it[k]) return null;
      let j = null;
      try { j = JSON.parse(s); } catch (e) { return null; }
      if (!j || typeof j !== "object") return null;
      if (kicked()) { V.n.kick++; drop("kick"); return null; }
      if (now() - P.at > TTL) { V.n.late++; drop("late"); return null; }
      if (j.kid !== P.kid) { V.n.kid++; return null; }
      if (P.used[k]) { V.n.used++; return null; }
      const ks = Object.keys(j).filter((x) => !ENV[x]).sort().join(",");
      if (ks !== SHAPE[k]) { V.n.shape++; return null; }
      if (k === "air" && P.dev && devId(j) !== P.dev) { V.n.shape++; return null; }
      P.used[k] = now();
      V.n.take++; V.n[k]++;
      const txt = P.it[k];
      if (Object.keys(P.it).every((x) => P.used[x])) { V.last = Object.assign({}, V.last || {}, { allUsed: now(), used: Object.assign({}, P.used) }); }
      return new Response(txt, { status: 200, headers: { "Content-Type": "application/json" } });
    } catch (e) { err("take", e); return null; }
  }
  V.take = (op, body) => { const r = take(op, typeof body === "string" ? body : J0(Object.assign({ op }, body || {}))); return r ? r.text().then((t) => JSON.parse(t)) : null; };

  /* ───── (1) send：login・pw_login・pw_resume に pre2 ───── */
  async function sendLogin(of, self, op, u, init) {
    let body = null;
    try { body = JSON.parse(init.body); } catch (e) { body = null; }
    let init2 = init, pw = false, mine = null;
    try {
      const kid = body && typeof body.kid === "string" ? body.kid : "";
      const nm = names();
      // pre:1 が付く本文にだけ（login は 22.05 V62S が内側で足す・同期サーバーは pre:1 の無い本文の pre2 を見ない）
      const pre1 = !!body && (+body.pre === 1 || (op === "login" && !!W.__v62sFetch));
      const want = on("send") && nm.length > 0 && pre1 && starting() && !("pre2" in body) && init.body.slice(-1) === "}";
      if (want) {
        if (fly && fly.kid === kid && kid && now() - fly.at < 20000) V.n.sendSkip++; // 同じ kid の pre2 付きがまだ返っていない（2本目）
        else {
          init2 = Object.assign({}, init, { body: init.body.slice(0, -1) + ',"pre2":' + J0(nm) + "}" });
          mine = fly = { kid, at: now(), nm: nm.slice() };
          mine.done = new Promise((r) => { mine.rel = r; });
          V.n.send++;
          // パスワードで入った人の読み込み直し：21.65 v65auth がこの login を pw_resume に作り直す（本文はその中で作る）
          if (op === "login" && on("pw") && pwSes()) pw = true;
        }
      }
    } catch (e) { err("send", e); init2 = init; pw = false; }
    let p;
    if (pw) {
      let did = 0;
      const Jc = JSON.stringify; // いまの JSON.stringify（ほかの物が包んでいてもそのまま呼んで、そのまま戻す）
      const J1 = function (v) {
        try {
          if (!did && v && typeof v === "object" && !Array.isArray(v) && v.op === "pw_resume" && +v.pre === 1 && !("pre2" in v)) {
            did = 1; V.n.sendPw++;
            v = Object.assign({}, v, { pre2: names() });
          }
        } catch (e) { err("pw", e); }
        return Jc.apply(JSON, [v].concat(Array.prototype.slice.call(arguments, 1)));
      };
      JSON.stringify = J1;
      try { p = of.call(self, u, init2); } finally { if (JSON.stringify === J1) JSON.stringify = Jc; }
    } else p = of.call(self, u, init2);
    try {
      const res = await p;
      try {
        if (res && typeof res.clone === "function") seen(op, await res.clone().text(), body);
      } catch (e) { err("seen0", e); }
      return res;
    } finally {
      lg("lgEnd", mine ? "mine" : "other");
      if (mine && fly === mine) fly = null;
      try { if (mine && mine.rel) mine.rel(); } catch (e) { /* 無視 */ }
    }
  }

  /* ───── fetch の包み（いちばん外側・1回だけ） ───── */
  const did = {};
  const copyProps = (from, to) => { try { Object.keys(from).forEach((k) => { if (!(k in to)) to[k] = from[k]; }); } catch (e) { /* 無視 */ } };
  const OPRE = /^\{"op":"([a-z_0-9]+)"/;
  function wrapFetch() {
    try {
      const of = W.fetch;
      if (typeof of !== "function") return false;
      if (did.fetch || of.__v121pre) return true;
      did.fetch = 1;
      const f = function (u, init) {
        try {
          if (SW && init && typeof init.body === "string" && init.body.charAt(0) === "{" && isSync(u)) {
            const m = OPRE.exec(init.body), op = m ? m[1] : "";
            if (op === "login" || op === "pw_login") { lg("login", /"pre2"/.test(init.body) ? "has" : "no"); return sendLogin(of, this, op, u, init); }
            if (op === "logout") drop("logout");
            else if (OPK[op]) {
              if (P) { const r = take(op, init.body); lg("take", op + (r ? "+" : "-")); if (r) return Promise.resolve(r); } else lg("noP", op + (fly ? "/fly" : ""));
              // pre2 付きの login がまだ返っていない（V394 の2本目が先に返った）：その答えを WAITMS まで待ってから使う。入っていなければ今までどおり同期サーバーへ
              const f0 = fly;
              if (f0 && f0.done && on("take") && now() - f0.at < 20000 && Array.isArray(f0.nm) && f0.nm.indexOf(op) >= 0) {
                const self = this, args = arguments, b = init.body;
                V.n.wait++;
                return Promise.race([f0.done.then(() => "done"), new Promise((r) => setTimeout(() => r("time"), WAITMS))]).then((why) => {
                  try { const r = take(op, b); lg("waited", op + "/" + why + (r ? "+" : "-")); if (r) { V.n.waitHit++; return r; } } catch (e) { err("wait", e); }
                  return of.apply(self, args);
                });
              }
            }
          }
        } catch (e) { err("fetch", e); }
        return of.apply(this, arguments);
      };
      copyProps(of, f);
      f.__v121pre = 1;
      W.fetch = f;
      return true;
    } catch (e) { err("wrapFetch", e); return false; }
  }

  Object.defineProperty(V, "sw", {
    configurable: true,
    get() { return SW; },
    set(v) { SW = !!v; if (!SW) drop("sw"); }
  });
  V.set = function (k, v) { if (k === "names") { V.opt.names = Array.isArray(v) ? v.slice() : []; return; } V.opt[k] = !!v; if (k === "take" && !v) drop("opt"); };
  wrapFetch();
})();
