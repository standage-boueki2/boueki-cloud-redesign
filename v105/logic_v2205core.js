/* 22.05 core（2026-11-30 第18回 UAT〔刷新版 22.04・build 21a842ec784b〕の直し）：全分野の土台＝商品の一覧が同期で勝手に替わらないようにする。
   土台・22.04 までの層は書き換えず、前の関数を控えてから包む（包んだ印 __v105core・何度通っても同じ結果）。最後のエラーは window.V105CORE.err。
   切り替え：window.V105CORE.sw.{surv, watch}（false でその直しを外す＝直す前の動き）

   No.609 の根（「PI を見る」を押しても別の案件の PI のまま・会社をまたいだ混ざり〔685・686・697 の一部〕）
     症状（手元で再現）：同じ会社・同じ名前の商品がある所へヒアリングで同じ商品を登録すると、数秒後の同期のあとで、その商品が一覧から消え、
           表示中の商品が別の商品（例：滅菌ガーゼ）に替わる。そのまま販売先国・バイヤー・見積の下書き・PI が別の商品で作られる。
     原因：22.03 step の twinSweep（No.635「同じ商品の2つ目をまとめる」・logic_v2203step.js）が、2つを1つにまとめるとき、消した方の墓標を
           「会社名|商品名」（v17TenSig）で付ける。残した方も同じ「会社名|商品名」で、更新時刻（at）は墓標より前（同じミリ秒か前）なので、
           次の同期の刈り取り（v16UnionInto → v17PruneList）で残した方まで消える。表示中の商品が消えると、土台は一覧の別の商品を黙って表示する。
           （同じ名前の商品の片方を「削除」したときも、もう片方が次の同期で消える＝同じ根）
     直し：① 墓標を付けた（v17TombAdd）とき、同じ「会社名|商品名」の商品がこの端末の一覧に残っていれば、それを「残した方」として控え、
             更新時刻を墓標より後にする（以後の同期・ほかの端末でも消えない）。消した方（一覧に無い uid）は今まで通り消える。
           ② 同期の刈り取り（v17PruneList）で、控えた「残した方」の uid は墓標があっても残す（控える前の一瞬に同期が来ても）。
           ③ 表示中の商品が、利用者の操作（商品の切り替え・削除・登録）なしに一覧から消えたら、黙って替えず、何が起きたかを知らせる（信頼の決まり6）。
     効く所：信頼（入力した商品で最後まで進める）・伴走（見積→PI が同じ商品の案件で続く） */
(function () {
  "use strict";
  const W = window;
  if (W.V105CORE && W.V105CORE.__logic) return;
  const V = (W.V105CORE = W.V105CORE || {});
  V.__logic = 1;
  V.v = "22.05";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || { tomb: 0, surv: 0, keep: 0, gone: 0 };
  V.sw = Object.assign({ surv: true, watch: true }, V.sw || {});
  V.surv = V.surv || {}; // uid → 墓標の時刻（この時刻までの墓標では消さない）
  V.pend = V.pend || []; // 墓標を付けた直後で、まだ「残した方」を決めていないもの
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  V.M = M; V.F = F;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const all = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const sigOf = (t) => { try { return fn("v17TenSig") ? W.v17TenSig(t) : [t && t.co || "", t && t.item || ""].join("|"); } catch (e) { return ""; } };
  let saveT = 0;
  const saveLater = () => { if (saveT) return; saveT = setTimeout(() => { saveT = 0; try { if (typeof saveTen === "function") saveTen(); } catch (e) { err("save", e); } }, 300); }; // eslint-disable-line no-undef
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v105core) return false;
      const f = mk(o);
      f.__v105core = 1;
      Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
      W[name] = f;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;

  /* ══════ ① 墓標を付けたとき：同じ「会社名|商品名」で残った商品を控える ══════ */
  function settle() {
    try {
      const now = all();
      const L = V.pend.splice(0, V.pend.length);
      L.forEach((p) => {
        const left = now.filter((t) => t && t.uid && sigOf(t) === p.sig && p.uids.indexOf(t.uid) >= 0);
        // 1つも消えていない（墓標だけ付いた）ときは、どれが消す方か分からないので控えない（今まで通り）。消したあとに墓標を付けた道（after）は残った方を控える
        if (!left.length || (!p.after && left.length >= p.uids.length)) return;
        left.forEach((t) => {
          V.surv[t.uid] = Math.max(+V.surv[t.uid] || 0, +p.ts || 0);
          t.v105tombSafe = Math.max(+t.v105tombSafe || 0, +p.ts || 0);
          if (!(+t.at > +p.ts)) t.at = +p.ts + 1;
          V.n.surv++;
        });
        saveLater();
      });
    } catch (e) { err("settle", e); }
  }
  V.settle = settle;
  // 直前の一覧（uid → 「会社名|商品名」）。削除のあとに墓標を付ける道（resetTen など）でも、消した方と残った方を分けられるように
  V.snap = V.snap || {};
  const snapNow = () => { try { const o = {}; all().forEach((t) => { if (t && t.uid) o[t.uid] = sigOf(t); }); V.snap = o; } catch (e) { err("snap", e); } };
  V.snapNow = snapNow;
  wrap("v17TombAdd", (o) => function (type, id) {
    let pre = null;
    try {
      if (V.sw.surv && type === "ten" && id) {
        const u = all().filter((t) => t && t.uid && sigOf(t) === id).map((t) => t.uid);
        const goneB = Object.keys(V.snap || {}).filter((k) => V.snap[k] === id && u.indexOf(k) < 0);
        if (u.length >= 2) pre = { sig: id, uids: u };
        else if (u.length === 1 && goneB.length) pre = { sig: id, uids: u, after: 1 }; // 消したあとに墓標：残っている1つが残した方
      }
    } catch (e) { err("tomb pre", e); }
    const r = o.apply(this, arguments);
    try {
      if (pre) {
        let ts = Date.now();
        try { const g = fn("v17TombGet") ? W.v17TombGet() : null; if (g && g.ten && g.ten[id]) ts = +g.ten[id]; } catch (e) { /* 今の時刻 */ }
        pre.ts = ts;
        V.pend.push(pre);
        V.n.tomb++;
        setTimeout(settle, 0);
      }
    } catch (e) { err("tomb post", e); }
    return r;
  });

  /* ══════ ② 同期の刈り取り：残した方は墓標があっても残す ══════ */
  wrap("v17PruneList", (o) => function (list, tomb) {
    try {
      if (V.sw.surv && Array.isArray(list) && list.length) {
        tomb = tomb || (fn("v17TombGet") ? W.v17TombGet() : null);
        const T = tomb && tomb.ten ? tomb.ten : null;
        if (T) {
          const live = new Set(all().map((t) => t && t.uid).filter(Boolean));
          list.forEach((t) => {
            if (!t || !t.uid) return;
            const s = sigOf(t), ts = +T[s] || 0;
            if (!ts || (t.at && +t.at > ts)) return;
            const ok = (+V.surv[t.uid] >= ts) || (+t.v105tombSafe >= ts) || V.pend.some((p) => p.sig === s && p.uids.indexOf(t.uid) >= 0 && live.has(t.uid) && Math.abs((+p.ts || 0) - ts) < 5000);
            if (ok) { t.at = ts + 1; t.v105tombSafe = Math.max(+t.v105tombSafe || 0, ts); V.n.keep++; }
          });
          return o.call(this, list, tomb);
        }
      }
    } catch (e) { err("prune", e); }
    return o.apply(this, arguments);
  });

  /* ══════ ③ 表示中の商品が、操作なしに一覧から消えたら知らせる ══════ */
  const OPS = { at: 0 };
  const mark = () => { OPS.at = Date.now(); };
  const markPre = () => { OPS.at = Date.now(); snapNow(); };
  ["switchTen", "resetTen", "pushTen", "v1811Manual", "adoptReal", "v65csvDel", "v65csvRedo", "loadSample", "v70prodDel", "v70prodDelete"].forEach((nm) => {
    wrap(nm, (o) => function () { markPre(); try { return o.apply(this, arguments); } finally { mark(); } });
  });
  const st = { uid: "", item: "", co: "" };
  function watch() {
    try {
      if (!V.sw.watch) return;
      const t = ten();
      const uid = t && t.uid ? String(t.uid) : "";
      if (uid === st.uid) return;
      const prevUid = st.uid, prevItem = st.item;
      st.uid = uid; st.item = t ? String(t.item || t.file || "") : ""; st.co = t ? String(t.co || "") : "";
      if (!prevUid || !uid) return;
      if (all().some((x) => x && x.uid === prevUid)) return; // 前の商品は一覧にある（利用者が切り替えた）
      if (Date.now() - OPS.at < 4000) return; // 切り替え・削除・登録の直後
      try { const tw = W.V103STEP && W.V103STEP.lastTwin; if (tw && Date.now() - (+tw.at || 0) < 4000) return; } catch (e) { /* 無視 */ }
      V.n.gone++;
      V.lastGone = { at: Date.now(), was: prevItem, now: st.item };
      const msg = F(M("表示中だった商品「{a}」が同期で一覧から外れたため、いまは「{b}」を表示しています（ほかの端末で削除された可能性があります）。続ける前に、上の商品の切り替えで商品を確かめてください。",
        "The product you were viewing (“{a}”) was removed from the list by a sync, so “{b}” is shown now (it may have been deleted on another device). Check the product before you continue.",
        "正在显示的商品“{a}”在同步后已从列表中移除，现在显示的是“{b}”（可能已在其他设备上删除）。继续之前，请先确认商品。",
        "El producto «{a}» se quitó de la lista al sincronizar; ahora se muestra «{b}». Compruebe el producto antes de continuar."), { a: prevItem || "—", b: st.item || "—" });
      try { if (fn("toast")) W.toast(msg); } catch (e) { /* 無視 */ }
      try {
        let n = document.querySelector("[data-v105-core-gone]");
        if (!n) { n = document.createElement("p"); n.className = "v105c-gone"; n.setAttribute("data-v105-core-gone", "1"); n.setAttribute("role", "alert"); n.setAttribute("data-noi18n", "1"); n.setAttribute("data-zskeep", "1"); const m0 = document.querySelector("main") || document.body; m0.insertBefore(n, m0.firstChild); }
        n.textContent = msg;
        clearTimeout(V.__goneT); V.__goneT = setTimeout(() => { try { n.remove(); } catch (e) { /* 無視 */ } }, 60000);
      } catch (e) { /* 知らせだけ */ }
    } catch (e) { err("watch", e); }
  }
  V.watch = watch;
  setInterval(() => { watch(); snapNow(); }, 400);
})();
