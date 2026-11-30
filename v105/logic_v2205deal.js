/* 22.05 deal（2026-11-30 第18回 UAT〔刷新版 22.04・build 21a842ec784b〕の直し）：見積・PI・文面の署名・案件番号の中身。見せ方は rd_v105deal.js（window.V105DEAL）
   土台・22.04 までの層は書き換えず、前の関数を控えてから包む（包んだ印 __v105deal・何度通っても同じ結果）。最後のエラーは window.V105DEAL.err、一覧は .errs。
   切り替え：window.V105DEAL.sw.{pick, win, note, place, sig, no, xc}（false でその直しを外す＝直す前の動き）

   No.609（最優先・6回目）見積・条件の下書き →「この下書きで作った見積書（PI）を見る」で、その商品の案件の PI が開き、PI 番号と下書きの値が見えること
     22.04 の直し（下書き→PI・logic_v2204deal.js の plan）は、まっさらな画面で1社分なら効く（手元で確かめた）。効かなかった道：
       ① 下書きが2社分あると、PI は「いちばん新しく保存した下書き」で作る。1社目の下書きを開き直して「PI を見る」を押しても、2社目の相手・数量の PI が出る
          （利用者には「別の案件の PI のまま」に見える）。→ 押した下書きを「PI に使う下書き」として控え（TEN.v105pi）、PI はその下書きで作る。
          そのあとで別の下書きを保存したり「受注内容を編集」で保存したりしたら、あとの方を正とする（22.04 と同じ「あとで保存した方」）。
       ② 「PI を見る」は rd_v101deal の closeWin() → RD.goKey("ops:doc") だけで、表示中の商品（TEN）・案件のタブ（SHIPA）が下書きの商品のものかを確かめていない。
          窓を開いてから押すまでに表示中の商品が替わる（22.05 core の「同期で商品が消えて別の商品に替わる」・案件一覧で別の商品の案件を開いた）と、
          別の商品の PI が出る。案件のタブで「＋新しい案件」など別の案件を選んでいると（SHIPA≠0）、その案件の PI が出る（下書きは入らない）。
          → 窓を開いたときの商品（uid）を控え、押したらその商品へ切り替え、下書きが入る案件（自動の案件＝タブの1つ目）を選び、案件を作り直してから
            「書類をつくる」の PI を開く。PI の番号・相手・数量・単価を知らせ（トースト・画面の1行・読み上げ）、PI の見出しへ移す。
            商品が一覧から消えていたら、黙って別の商品の PI を出さず、理由を出す。
       ③ 窓の商品と表示中の商品が違うまま「下書きを保存」すると、表示中の別の商品に下書きが入っていた → 窓の商品に保存する。
     切り替え sw.pick（①）・sw.win（②③）
   No.684 PI の注記「見積書の日付から30日・あなたが30日を選びました」（実際は3か月後＝2027-02-28）
     原因：22.04 deal は下書きの有効期限を PI に入れるとき、有効期限の決め方（v92docValid の why）を "quote" にしたが、
           注記を作る v92docValidNote（22.00 flow の包み）は "quote" を知らず、最後の「30日」の文（価格の有効期限があれば「あなたが30日を選びました」、
           無ければ「価格の有効期限が未設定のため30日」）を出していた。日付（2027-02-28）だけ正しく、理由の文が食い違った。
           ほかにも、価格の有効期限が見積書の日付からちょうど30日のとき（例 11/30 に「1か月後」＝12/30）も「あなたが30日を選びました」と出ていた。
     直し：注記を、実際に入れた有効期限の出どころ（見積・条件の下書き〔相手・保存日〕・商品の価格の有効期限・PI の画面で選んだ「30日」・既定の30日）と
           日付・日数（見積書の日付から何日）・価格の有効期限との関係に合わせて書く。切り替え sw.note
   No.706 見積の文面の建値の場所（英語）が空だと「FOB 」「FOB 【建値の場所を入れてください】」→ PI と同じく仕出港から入れる
     直し：下書きの既定の建値の場所が空なら、PI と同じ決め方（v92docPolOf：取引条件の港 → 商品情報の仕出港 → 価格表の建値の港）で入れ、英語の名前も入れる。
           前に保存した下書き（場所が空）も、文面を作るときに同じ決め方で入れる（PI とそろう）。切り替え sw.place
   No.685（高）・624 文面の署名・連絡先が最初の会社（A）のまま全会社で使われる（会社名だけ当該会社）
     原因：土台の v79obSig は、表示中の商品に署名（TEN.v79sig）が無いと「ほかのどれかの商品の署名」（v79obTens().find）を使う。会社を見ていないので、
           A（みなと酒造）で入れたメール・電話・住所が、メディコア衛生材料・倉敷デニムワークスなどの文面にも入った。22.04 deal は英文社名だけ直していた。
     直し：署名は会社ごと。表示中の商品に無ければ、同じ会社のほかの商品の署名（利用者が入れたものを先に）だけを使う。同じ会社に無ければ、ログインの名前と、
           その会社の登録（営業資料の連絡先〔各社で正しい〕・書類の Seller）から作る（v101 buyer の regInfo）。英文社名もその会社のものだけ。切り替え sw.sig
   No.678・698 PI 番号は会社の中で一意（22.04 で直した）・見本の案件と実案件の番号が重なる
     手元の再現：UAT の条件（見本の会社に足す・A→H を続けて）で、自動の案件の番号は MSB-2611-01／02・見本の商品は MN-JD7-2608-01 で重ならなかった（再現できなかった）。
     ふさいだ経路：① 22.04 の連番（renum）は「ほかの商品の v104no」だけを見て、ほかの商品の案件（＋新しい案件・発注書・控えの番号）や、まだ番号を控えていない
           見本の商品の案件の番号を見ていなかった → 案件を作るたびに、会社の全部の案件の番号と重なったら次の番号にする。
           ② 新しい案件の番号の重なりの確かめ（v68trNoSet）が、ほかの商品の自動の案件の番号（v104no）を見ていなかった → 足す。切り替え sw.no
   No.690 該非判定の説明文が化学品の B（除菌スプレー）・D（美容液）でも「化学品などではないため」→ 商品の実態に合った文（rd）。種類の判定 V105DEAL.xcKind */
(function () {
  "use strict";
  const W = window;
  if (W.V105DEAL && W.V105DEAL.__logic) return;
  const V = (W.V105DEAL = W.V105DEAL || {});
  V.__logic = 1;
  V.v = "22.05";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { pick: 0, topi: 0, win: 0, note: 0, place: 0, sig: 0, no: 0, nset: 0 };
  V.sw = Object.assign({ pick: true, win: true, note: true, place: true, sig: true, no: true, xc: true }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  V.M = M; V.F = F; V.lang = lang;
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.E = E;
  const NK = (s) => { let x = String(s == null ? "" : s); try { x = x.normalize("NFKC"); } catch (e) { /* そのまま */ } return x; };
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const all = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const userT = (t) => !!(t && (t.src === "upload" || t.src === "sample2"));
  const numOf = (s) => { const m = NK(s).replace(/[,，]/g, "").match(/(\d+(?:\.\d+)?)/); return m ? +m[1] : null; };
  V.numOf = numOf;
  const coKey = (t) => NK((t && t.co) || "").replace(/\s+/g, "").replace(/^(株式会社|有限会社|合同会社)|(株式会社|有限会社|合同会社)$/g, "").toLowerCase();
  V.coKey = coKey;
  let saveT = 0;
  const saveLater = () => { if (saveT) return; saveT = setTimeout(() => { saveT = 0; try { if (typeof saveTen === "function") saveTen(); } catch (e) { err("save", e); } }, 400); }; // eslint-disable-line no-undef
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v105deal) return false;
      const f = mk(o);
      f.__v105deal = 1;
      Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  function wrapIn(obj, name, mk, tag) {
    try {
      if (!obj) return false;
      const o = obj[name];
      if (typeof o !== "function" || o.__v105deal) return false;
      const f = mk(o);
      f.__v105deal = 1;
      obj[name] = f;
      return true;
    } catch (e) { err("wrapIn " + (tag || name), e); return false; }
  }
  V.wrap = wrap;
  const ymdOf = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const dayN = (a, b) => { try { return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5); } catch (e) { return null; } };
  const mdh = (ms) => { try { const d = new Date(+ms); return isNaN(d) ? "" : (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); } catch (e) { return ""; } };
  V.mdh = mdh;
  const X1 = () => W.V101DEAL || null;
  const X4 = () => W.V104DEAL || null;
  const qAt = (q) => +(q && (q.upd || q.at)) || 0;
  function drafts(t) {
    try { const X = X4(); if (X && typeof X.drafts === "function") return X.drafts(t) || []; } catch (e) { /* 下へ */ }
    try { const Q = t && t.v101q && typeof t.v101q === "object" ? t.v101q : {}; return Object.keys(Q).map((k) => Q[k]).filter((q) => q && q.pid && numOf(q.qty) > 0 && numOf(q.price) > 0); } catch (e) { return []; }
  }
  V.drafts = drafts;
  const byUid = (uid) => { const L = all(); const i = uid ? L.findIndex((x) => x && String(x.uid || "") === String(uid)) : -1; return { i, t: i >= 0 ? L[i] : null }; };
  V.byUid = byUid;

  /* ══════════════ No.609 ①：押した下書きを「PI に使う下書き」に ══════════════ */
  V.pick = function (t, pid) {
    try {
      t = t || ten(); if (!t || !pid) return false;
      if (!drafts(t).some((q) => q.pid === pid)) return false;
      t.v105pi = { pid: String(pid), at: Date.now() };
      saveLater();
      V.n.pick++;
      return true;
    } catch (e) { err("pick", e); return false; }
  };
  (function () {
    const X = X4();
    if (!X || typeof X.latest !== "function") return;
    wrapIn(X, "latest", (o) => function (t) {
      const base = o.apply(this, arguments);
      try {
        if (!V.sw.pick || !t) return base;
        const pk = t.v105pi;
        if (!pk || !pk.pid) return base;
        const q = drafts(t).find((x) => x.pid === pk.pid);
        if (!q) return base;
        if (base && base !== q && qAt(base) > +pk.at) return base; // 選んだあとで別の下書きを保存した＝あとの方
        if (qAt(q) >= +pk.at) return q;
        // 選んだ時を、この下書きの時とみなす（受注内容の編集とのあと先の比べ）。値は下書きのまま
        return Object.assign({}, q, { upd: +pk.at, v105saved: qAt(q), v105pick: 1 });
      } catch (e) { err("latest", e); return base; }
    }, "V104DEAL.latest");
  })();
  // PI に入った下書き（案件の印 S.v104q）の保存日を、選んだ時ではなく下書きの保存日に戻す（PI の上の1行の「保存」の日）
  function fixQ(d, t) {
    try {
      const S = d && d.ship; const Q = S && S.v104q;
      if (!Q || !t) return;
      const q = drafts(t).find((x) => x.pid === Q.pid);
      if (q && qAt(q) !== Q.at) { Q.pickAt = Q.at; Q.at = qAt(q); }
      if (t.v105pi && t.v105pi.pid === Q.pid) Q.v105pick = 1;
    } catch (e) { err("fixQ", e); }
  }

  /* ══════════════ No.609 ②③：窓の商品を控え、PI を見るでその商品・その案件へ ══════════════ */
  V.win = V.win || null;
  // 窓（見積・条件の下書き）に、開いたときの商品を印す（あとで表示中の商品が替わっても、窓の商品が分かる）
  const QW = '[data-v101-deal-win="quote"]';
  function tagWin(w0) {
    try { document.querySelectorAll(QW).forEach((el) => { if (!el.getAttribute("data-v105-uid") && w0 && w0.uid) { el.setAttribute("data-v105-uid", w0.uid); el.setAttribute("data-v105-item", w0.item); } }); } catch (e) { err("tagWin", e); }
  }
  V.tagWin = tagWin;
  V.winUid = function () { try { const el = document.querySelector(QW + "[data-v105-uid]"); if (el) return el.getAttribute("data-v105-uid"); } catch (e) { /* 下へ */ } return V.win && Date.now() - V.win.at < 6 * 3600e3 ? V.win.uid : ""; };
  (function () {
    const X = X1();
    if (!X) return;
    // quoteWin は窓を描く前に V.qDefaults(t) を呼ぶ（表示中の商品）＝窓の商品
    wrapIn(X, "qDefaults", (o) => function (t) {
      const r = o.apply(this, arguments);
      try {
        const tt = t || ten();
        if (tt && tt === ten()) { V.win = { uid: String(tt.uid || ""), item: String(tt.item || ""), co: String(tt.co || ""), at: Date.now() }; const w0 = V.win; Promise.resolve().then(() => tagWin(w0)).catch(() => { /* 無視 */ }); }
        // No.706：建値の場所が空なら、PI と同じ決め方（取引条件の港 → 仕出港 → 価格表の建値の港）で
        if (V.sw.place && r && tt) {
          if (!String(r.place || "").trim()) {
            const P = polOf(tt, r.term);
            if (P.port) { r.place = P.port; r.placeEn = portEn(P.port); r.v105place = P.from || "pol"; V.n.place++; }
          } else if (!String(r.placeEn || "").trim()) r.placeEn = portEn(r.place);
        }
      } catch (e) { err("qDefaults", e); }
      return r;
    }, "V101DEAL.qDefaults");
    wrapIn(X, "qSave", (o) => function (t, pid, data) {
      const a = Array.prototype.slice.call(arguments);
      try {
        // 窓（見積・条件の下書き）が開いているときだけ（窓の印の商品）
        let wu = ""; try { const el = document.querySelector(QW + "[data-v105-uid]"); wu = el ? String(el.getAttribute("data-v105-uid") || "") : ""; } catch (e) { wu = ""; }
        const tt = t || ten();
        if (V.sw.win && wu && tt && String(tt.uid || "") !== wu) {
          const R = byUid(wu);
          // 窓の商品へ切り替えてから保存する（中の層〔22.03 deal の数量帯の単価など〕は表示中の商品を見るため、引数だけ替えると別の商品の価格表で決まる）
          if (R.t) { try { if (fn("switchTen")) W.switchTen(R.i); } catch (e) { err("qSave switch", e); } a[0] = ten() === R.t ? R.t : R.t; V.n.win++; V.switched = { at: Date.now(), item: R.t.item }; } else { V.lastErr = { k: "gone", item: (V.win && V.win.item) || "", at: Date.now() }; return null; }
        }
        // No.706：場所（日本語）だけ入れて英語が空なら、英語の名前を入れて保存する（文面・PI とそろえる）
        if (V.sw.place && data && typeof data === "object" && String(data.place || "").trim() && !String(data.placeEn || "").trim()) {
          const en = portEn(data.place);
          if (en) a[2] = Object.assign({}, data, { placeEn: en });
        }
      } catch (e) { err("qSave pre", e); }
      const q = o.apply(this, a);
      try { if (q && a[0] && a[0].uid) q.uid = String(a[0].uid); } catch (e) { /* 控えだけ */ }
      return q;
    }, "V101DEAL.qSave");
  })();
  // 「この下書きで作った見積書（PI）を見る」：pid の下書き・uid の商品の PI を開く。返り値 {ok, why, no, ...}
  V.toPi = function (pid, uid) {
    const R = { ok: false, why: "", pid: pid || "", uid: uid || "" };
    try {
      let t = ten();
      uid = uid || V.winUid() || (t && t.uid) || "";
      if (V.sw.win && uid && (!t || String(t.uid || "") !== String(uid))) {
        const B = byUid(uid);
        if (!B.t) { R.why = "gone"; R.item = (V.win && V.win.item) || ""; return R; }
        if (fn("switchTen")) { W.switchTen(B.i); R.switched = 1; }
        t = ten();
      }
      if (!t) { R.why = "noten"; return R; }
      if (!pid) { const q0 = X4() && X4().latest ? X4().latest(t) : null; pid = q0 ? q0.pid : ""; R.pid = pid; }
      if (V.sw.pick && pid) V.pick(t, pid);
      // 案件を作り直す（下書きを入れる）→ 自動の案件（タブの1つ目）を選ぶ
      try { if (fn("syncTenant")) W.syncTenant(); } catch (e) { err("toPi sync", e); }
      try {
        if (V.sw.win && typeof SHIPS !== "undefined" && SHIPS && SHIPA !== 0 && SHIPS[0] && SHIPS[0].seed) { // eslint-disable-line no-undef
          const c0 = SHIPS[SHIPA]; if (c0) { c0.step = shipStep; c0.qa = SHIPQA; } // eslint-disable-line no-undef
          SHIPA = 0; shipStep = SHIPS[0].step || 0; SHIPQA = SHIPS[0].qa || []; // eslint-disable-line no-undef, no-global-assign
          R.tab0 = 1;
        }
        if (fn("shipEnsure")) W.shipEnsure();
      } catch (e) { err("toPi tab", e); }
      const S = dd() && dd().ship;
      if (!S) { R.why = "noship"; return R; }
      R.no = docNo(S, "PI"); R.buyer = S.buyer; R.qty = S.qty; R.up = S.unitPrice; R.tot = S.total; R.item = t.item;
      if (S.v104q && S.v104q.pid === pid) R.ok = true;
      else if (S.v104qSkip) R.why = S.v104qSkip.why === "cty" ? "cty" : "edit";
      else R.why = pid ? "nodraft" : "nopid";
      if (S.v104qSkip) R.skip = S.v104qSkip;
      V.n.topi++;
      V.last = Object.assign({ at: Date.now() }, R);
      return R;
    } catch (e) { err("toPi", e); R.why = "error"; return R; }
  };
  const docNo = (S, k) => { try { const X = X4(); if (X && typeof X.docNo === "function") return X.docNo(S, k); } catch (e) { /* 下へ */ } return String((S && S.no) || "").replace(/^([A-Z]+)-/, "$1-" + k + "-"); };
  V.docNo = docNo;
  // 下書きの窓に出す「この下書きで作る PI の番号」（表示中の商品の案件の番号）
  V.piNoNow = function () { try { const S = dd() && dd().ship; if (!S || S.poNo) return ""; let no = S.no; try { if (typeof SHIPS !== "undefined" && SHIPS && SHIPS[0] && SHIPS[0].seed && SHIPS[0].ship) no = SHIPS[0].ship.no || no; } catch (e) { /* そのまま */ } return docNo({ no }, "PI"); } catch (e) { return ""; } }; // eslint-disable-line no-undef

  /* ══════════════ No.706 建値の場所（英語） ══════════════ */
  // 港の英語の名前：見積の文面の辞書（v101 deal）→ 書類（PI・CI）と同じ辞書（v56docPortEn）。どちらにも無ければ空（推し量らない）
  function portEn(p) {
    let r = "";
    try { const X = X1(); if (X && typeof X.portEn === "function") r = X.portEn(p) || ""; } catch (e) { /* 下へ */ }
    try { if (!r && fn("v56docPortEn")) { const x = W.v56docPortEn(p) || {}; const t2 = String(x.t || "").trim(); if (t2 && !x.miss && !/[^\x00-\x7F]/.test(t2)) r = t2; } } catch (e) { /* 下へ */ }
    if (!r && String(p || "").trim() && !/[^\x00-\x7F]/.test(String(p))) r = String(p).trim();
    return r;
  }
  V.portEn = portEn;
  function polOf(t, term) {
    try {
      if (!fn("v92docPolOf")) return { port: String((t && t.pol) || "").trim(), from: "pol" };
      const code = String(term || "").toUpperCase().match(/\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/);
      const P = W.v92docPolOf(t, code ? code[1] : "FOB") || {};
      return { port: String(P.port || "").trim(), from: P.from || "" };
    } catch (e) { err("polOf", e); return { port: "", from: "" }; }
  }
  V.polOf = polOf;
  // 文面を作るとき：場所（英語）が空なら、場所（日本語）の英語 → PI と同じ決め方の港の英語
  const placeFix = (q, t) => {
    if (!V.sw.place || !q || String(q.placeEn || "").trim()) return q;
    let en = portEn(q.place);
    if (!en) { const P = polOf(t || ten(), q.term); if (P.port) en = portEn(P.port); }
    return en ? Object.assign({}, q, { placeEn: en, v105placeEn: 1 }) : q;
  };
  V.placeFix = placeFix;
  (function () {
    const X = X1();
    if (!X) return;
    wrapIn(X, "qTextRaw", (o) => function (q, t) { const a = Array.prototype.slice.call(arguments); try { a[0] = placeFix(q, t); } catch (e) { err("qTextRaw", e); } return o.apply(this, a); }, "V101DEAL.qTextRaw");
    wrapIn(X, "qMissing", (o) => function (q, t) { const a = Array.prototype.slice.call(arguments); try { a[0] = placeFix(q, t); } catch (e) { err("qMissing", e); } return o.apply(this, a); }, "V101DEAL.qMissing");
  })();

  /* ══════════════ No.684 PI の有効期限の注記 ══════════════ */
  if (fn("v92docValidNote")) {
    wrap("v92docValidNote", (o) => function (S) {
      try {
        const X = S && S.v92valid;
        if (!V.sw.note || !X || !X.until || ["quote", "30", "30-set"].indexOf(X.why) < 0) return o.apply(this, arguments);
        const n = dayN(X.date, X.until);
        const nTxt = n != null ? F(M("見積書の日付 {d} から {n}日", "{n} days from the PI date {d}", "自报价单日期 {d} 起 {n}天", "{n} días desde la fecha de la PI {d}"), { d: E(X.date), n }) : "";
        let why = "";
        const b = (how, t) => `<button type="button" class="btn g v100f-pib" data-v100pi="${how}">${E(t)}</button>`;
        let btn = "";
        if (X.why === "quote") {
          const Q = S.v104q || {};
          why = F(M("見積・条件の下書き（相手：{n}・{d} に保存）で入れた有効期限です", "the validity you entered in the quote draft (buyer: {n}, saved {d})", "这是在报价・条件草稿（对象：{n}・{d} 保存）中填写的有效期", "la validez indicada en el borrador (comprador: {n}, guardado {d})"), { n: E(Q.name || "—"), d: E(mdh(Q.at)) });
          if (X.d30 && X.d30 !== X.until) btn = b("d30", M("30日（" + X.d30 + " まで）にする", "Use 30 days (until " + X.d30 + ")", "改为30天（至 " + X.d30 + "）", "Usar 30 días (hasta " + X.d30 + ")"));
          if (X.pu && X.pu !== X.until) btn += " " + b("price", M("価格の有効期限（" + X.pu + " まで）にそろえる", "Align with price validity (until " + X.pu + ")", "与价格有效期（至 " + X.pu + "）一致", "Igualar a la validez del precio (" + X.pu + ")"));
        } else if (X.why === "30-set") {
          why = M("PI の画面で「30日にする」を選びました", "you chose “30 days” on this PI", "您在 PI 画面选择了“改为30天”", "eligió «30 días» en esta PI");
          if (X.pu && X.pu > X.until) btn = b("price", M("価格の有効期限（" + X.pu + " まで）にそろえる", "Align with price validity (until " + X.pu + ")", "与价格有效期（至 " + X.pu + "）一致", "Igualar a la validez del precio (" + X.pu + ")"));
        } else { // "30"：既定の30日
          if (X.freight) why = F(M("{c} は運賃を含み、運賃が変わるため30日にしています（運賃の見積の有効期限も確かめてください）", "{c} includes freight, which can change, so 30 days is used", "{c} 含运费，运费可能变动，因此设为30天", "{c} incluye flete, por eso se usan 30 días"), { c: E(X.code ? M("取引条件 " + X.code, "trade term " + X.code, "贸易条件 " + X.code, "el término " + X.code) : M("取引条件", "the trade term", "贸易条件", "el término")) });
          else if (!X.pu) { why = M("商品の価格の有効期限が未設定のため30日にしています", "price validity is not set, so 30 days is used", "商品价格有效期未设置，因此设为30天", "no hay validez de precio, se usan 30 días"); btn = b("setpu", M("価格の有効期限を設定する", "Set price validity", "设置价格有效期", "Fijar la validez del precio")); }
          else if (X.pu === X.until) why = M("見積書の日付から30日で、商品の価格の有効期限と同じ日です", "30 days from the PI date, the same day as the price validity", "自报价单日期起30天，与商品价格有效期是同一天", "30 días desde la fecha, el mismo día que la validez del precio");
          else why = M("見積書の日付から30日です", "30 days from the PI date", "自报价单日期起30天", "30 días desde la fecha de la PI");
        }
        let h = F(M("有効期限は <b>{u}</b> までです（{n}・{w}）。", "Valid until <b>{u}</b> ({n}; {w}).", "有效期至 <b>{u}</b>（{n}・{w}）。", "Válida hasta <b>{u}</b> ({n}; {w})."), { u: E(X.until), n: nTxt, w: why });
        if (X.pu) {
          h += " " + (X.pu === X.until ? F(M("商品の価格の有効期限も {p} です。", "The price validity is also {p}.", "商品价格有效期也是 {p}。", "La validez del precio también es {p}."), { p: E(X.pu) })
            : F(M("商品の価格の有効期限は {p} です。", "Price validity: {p}.", "商品价格有效期为 {p}。", "Validez del precio: {p}."), { p: E(X.pu) }));
        }
        if (X.pu && X.until > X.pu) h += ` <span class="v92doc-warn">${E(M("⚠ 有効期限が商品の価格の有効期限より後です。価格が変わるおそれがあります（要確認）。", "⚠ This is later than the price validity; prices may change (please check).", "⚠ 有效期晚于商品价格有效期，价格可能变动（需确认）。", "⚠ Es posterior a la validez del precio (revise)."))}</span>`;
        V.n.note++;
        return `<span data-v100pinote="1" data-v105-deal-note="${E(X.why)}">${h}</span> ${btn}`;
      } catch (e) { err("validNote", e); return o.apply(this, arguments); }
    });
  }
  // 仕出港の注記：下書きから入れた建値の港なのに「受注内容の編集で入れた取引条件の港」と出ていた（22.04 は下書きを受注内容の編集の形で入れるため）
  if (fn("v92docPolNote")) {
    wrap("v92docPolNote", (o) => function (S) {
      let h = o.apply(this, arguments);
      try {
        if (V.sw.note && S && S.v104q && S.v92pol && S.v92pol.from === "edit") h = String(h).replace(/仕出港（積出港）は、受注内容の編集で入れた取引条件の港 /, M("仕出港（積出港）は、見積・条件の下書きで入れた建値の場所（港） ", "The port of loading is the named place in your quote draft: ", "装运港为报价・条件草稿中填写的价格条件地点（港口）", "El puerto de carga es el lugar del borrador: "));
      } catch (e) { err("polNote", e); }
      return h;
    });
  }

  /* ══════════════ No.685・624 署名は会社ごと ══════════════ */
  const sameCo = (t) => { const k = coKey(t); return k ? all().filter((x) => x && coKey(x) === k) : (t ? [t] : []); };
  V.sameCo = sameCo;
  const isLatin = (s) => !!String(s || "").trim() && !/[^\x00-\x7FÀ-ɏ’]/.test(String(s)) && /[A-Za-z]{2,}/.test(String(s));
  function coEnSame(t) {
    t = t || ten() || {};
    let c = String(t.coEn || "").trim();
    try { if (!isLatin(c) && fn("dk3CoEn")) c = String(W.dk3CoEn(t) || "").trim(); } catch (e) { /* 下へ */ }
    try { if (!isLatin(c)) { const o = sameCo(t).find((x) => isLatin(x.coEn)); if (o) c = String(o.coEn).trim(); } } catch (e) { /* 下へ */ }
    return isLatin(c) ? c : "";
  }
  V.coEnSame = coEnSame;
  V.sigSrc = null;
  if (fn("v79obSig")) {
    wrap("v79obSig", (o) => function () {
      if (!V.sw.sig) return o.apply(this, arguments);
      const t = ten();
      const own = !!(t && t.v79sig && typeof t.v79sig === "object" && t.v79sig.name);
      let src = own ? "own" : "";
      const was = W.v79obTens;
      let s;
      try {
        if (!own && typeof was === "function") {
          // 土台が「ほかの商品の署名」を探すとき、同じ会社の商品だけを見せる（利用者が入れた商品を先に・見本の商品は後に）
          W.v79obTens = function () {
            const Lx = sameCo(t).filter((x) => x !== t);
            const pick = Lx.filter((x) => x.src === "upload").concat(Lx.filter((x) => x.src !== "upload"));
            const hit = pick.find((x) => x && x.v79sig && x.v79sig.name);
            src = hit ? "co:" + String(hit.item || "") : "login";
            return pick;
          };
        }
        s = o.apply(this, arguments) || {};
      } finally { if (W.v79obTens !== was) W.v79obTens = was; }
      try {
        // 英文社名：この会社のものだけ（ほかの会社の英文社名は入れない）
        const ce = coEnSame(t);
        if (ce) s.co = ce;
        else if (s.co && isLatin(s.co) && !sameCo(t).some((x) => String(x.coEn || "").trim() === String(s.co).trim())) s.co = String((t && t.co) || "");
        // 名前（差出人＝ログインしている人）だけは会社をまたいで使ってよい：この会社に署名が無く、名前が空か英字でない（ローマ字の候補）ときは、
        //   ほかの会社の署名で利用者が英字で入れた名前を使う（メール・電話・住所・役職は使わない）
        if (!own && src === "login" && (!isLatin(s.name) || s.v104rom)) {
          const o2 = all().filter((x) => x && x !== t && x.v79sig && isLatin(x.v79sig.name)).sort((a, b) => (a.src === "upload" ? 0 : 1) - (b.src === "upload" ? 0 : 1))[0];
          if (o2) { s.name = String(o2.v79sig.name).trim(); delete s.v104rom; s.v105name = String(o2.co || ""); }
        }
        s.v105src = src;
        V.sigSrc = { src, co: (t && t.co) || "", at: Date.now() };
        if (!own) V.n.sig++;
      } catch (e) { err("sig", e); }
      return s;
    });
  }

  /* ══════════════ No.678・698 案件の番号は会社の中（アカウントの中）で重ならない ══════════════ */
  // アカウントの中で使っている案件の番号（自分の商品の自動の案件は除く）
  function usedNos(t) {
    const S = new Set();
    const add = (n) => { n = String(n == null ? "" : n).trim(); if (n) S.add(n); };
    all().forEach((x) => {
      if (!x || !userT(x)) return;
      try {
        (Array.isArray(x.shipCases) ? x.shipCases : []).forEach((r) => add(r && r.ship && r.ship.no));
        (Array.isArray(x.poCases) ? x.poCases : []).forEach((r) => { add(r && r.no); add(r && r.ship && r.ship.no); });
        if (x === t) return;
        add(x.v104no);
        // 見本の商品は付け直さないので、見本のままの番号（土台の決め方の候補）も使っている番号に入れる
        if (x.src === "sample2") { add(x.v105smpNo); try { const X = X4(); if (X && typeof X.autoNos === "function") X.autoNos(x).forEach(add); } catch (e) { /* 無視 */ } }
        if (x.shipSeed && x.shipSeed.no && !x.v104no) add(x.shipSeed.no);
      } catch (e) { /* 次へ */ }
    });
    try { if (typeof SHIPS !== "undefined" && Array.isArray(SHIPS) && t === ten()) SHIPS.forEach((c) => { if (c && c.custom && c.ship) add(c.ship.no); }); } catch (e) { /* 無い */ } // eslint-disable-line no-undef
    return S;
  }
  V.usedNos = usedNos;
  if (fn("tenantToD")) {
    wrap("tenantToD", (o) => function (t) {
      // 見本の会社の見本の商品（src sample2）の案件の番号は、見本のまま（物流会社の見積依頼の見本と共有している番号）。
      //   22.04 の連番は、見本の商品の番号の控え（v104no）が無いときに「物流会社と共有した番号か」を FWDB の読み込みの早い遅いで決めていたため、
      //   見本の案件の番号が MN-JD7-2608-01 → MSB-2611-01 のように変わり、UAT の商品（実案件）の番号と重なった（No.698）→ 見本の商品は付け直さない
      const X = X4();
      let off = false;
      try { if (V.sw.no && t && t.src === "sample2" && X && X.opt && X.opt.renum) { X.opt.renum = false; off = true; } } catch (e) { off = false; }
      let d;
      try { d = o.apply(this, arguments); } finally { if (off) { try { X.opt.renum = true; } catch (e) { /* 無視 */ } } }
      try { if (off && d && d.ship && d.ship.no) Object.defineProperty(t, "v105smpNo", { value: String(d.ship.no), writable: true, configurable: true, enumerable: false }); } catch (e) { /* 控えだけ（保存しない） */ }
      try { if (V.sw.pick) fixQ(d, t); } catch (e) { err("ttd fixQ", e); }
      try {
        if (!V.sw.no || !userT(t)) return d;
        const S = d && d.ship;
        if (!S || S.poNo || typeof S.no !== "string" || !t.v104no || S.no !== t.v104no) return d;
        const U = usedNos(t);
        if (!U.has(S.no)) return d;
        const m = S.no.match(/^([A-Z0-9]+(?:-[A-Z0-9]+)*?)-(\d{4})-(\d+)$/);
        if (!m) return d;
        let k = +m[3], no = S.no, g = 0;
        while (U.has(no) && g++ < 200) { k++; no = m[1] + "-" + m[2] + "-" + String(k).padStart(2, "0"); }
        const was = S.no;
        t.v104no = no; S.no = no;
        try { if (Array.isArray(d.pipeline) && d.pipeline[0] && String(d.pipeline[0][0]) === was) d.pipeline[0][0] = no; } catch (e) { /* 一覧の行だけ */ }
        try { if (t.v100piValid && t.v100piValid[was] && !t.v100piValid[no]) { t.v100piValid[no] = t.v100piValid[was]; delete t.v100piValid[was]; } } catch (e) { /* 控えだけ */ }
        try { if (t.v85docs && t.v85docs.cases && t.v85docs.cases[was] && !t.v85docs.cases[no]) { t.v85docs.cases[no] = t.v85docs.cases[was]; delete t.v85docs.cases[was]; } } catch (e) { /* 控えだけ */ }
        V.n.no++;
        saveLater();
      } catch (e) { err("ttd no", e); }
      return d;
    });
  }
  // 新しい案件（＋新しい案件・発注書）の番号の重なりの確かめに、ほかの商品の自動の案件の番号も入れる
  if (fn("v68trNoSet")) {
    wrap("v68trNoSet", (o) => function () {
      const S = o.apply(this, arguments);
      try {
        if (!V.sw.no || !(S instanceof Set)) return S;
        all().forEach((x) => { if (x && userT(x) && x.v104no) S.add(String(x.v104no)); });
        const s0 = dd() && dd().ship; if (s0 && s0.no) S.add(String(s0.no));
        V.n.nset++;
      } catch (e) { err("noSet", e); }
      return S;
    });
  }

  /* ══════════════ No.690 該非判定の説明：商品の種類 ══════════════ */
  // chem＝化学品（除菌剤・化粧品・薬品・塗料など：HS 28〜38 類か、名前・成分・分類から）／mach＝機械・電子・精密（HS 84・85・90 類か、名前・分類）／other
  V.xcKind = function (t) {
    try {
      t = t || ten() || {};
      const hs = String(t.hs || t.hsGuess || "").replace(/[^\d]/g, "");
      const ch = hs.length >= 2 ? +hs.slice(0, 2) : 0;
      if (ch >= 28 && ch <= 38) return "chem";
      if (ch === 84 || ch === 85 || ch === 90 || ch === 93) return "mach";
      if (ch) return "other"; // HS が分かっていれば HS で決める（食品・ペットフードの「グリセリン」などで化学品にしない）
      const txt = NK([t.item, t.itemEn, t.cat, t.catRaw, t.catKey, JSON.stringify(t.compRows || "").slice(0, 600)].join(" "));
      if (/化粧|美容液|化粧水|乳液|クリーム|セラム|serum|cosme|除菌|消毒|殺菌|抗菌剤|洗剤|溶剤|塗料|接着剤|薬品|医薬|試薬|エアゾール|除菌スプレー|次亜塩素|disinfect|sanitiz|chemical|detergent|solvent|aerosol/i.test(txt)) return "chem";
      if (/軸受|ベアリング|bearing|モーター|motor|電子|基板|センサー|sensor|半導体|工作機械|ポンプ|pump|バルブ|valve|ドローン|drone|レーザー|laser|カメラ|camera/i.test(txt)) return "mach";
      return "other";
    } catch (e) { err("xcKind", e); return "other"; }
  };
})();
