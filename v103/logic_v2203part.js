/* ═══ 22.03 分野 part（改修一覧で「一部対応」のまま残っていた9件の残り）の中身。見せ方は rd_v103part.js・rd_v103part.css
   No.324 物流会社：要確認の案件の「この案件を完了にする」→ 完了の控え（いつ・誰が・どの依頼）を案件に残し、あとで「対応中」に戻ったら
          案件のカードと知らせで気づける（誰が・いつ戻したか）。もう一度完了にするボタン。
   No.334 荷主：通知のボタン（ベル）に重なる表示を、どの深さの要素でもヘッダーの下へずらし、何が重なったかを記録する（rd）。
   No.344 管理者：知識の変更履歴に、ほかの PC・管理者の変更も出す（同期サーバーの一覧の変化から。誰が、は同期サーバーの記録待ち）。
   No.397 物流会社：見本レートの整理案（重複・表記ゆれ・突出・日数未登録）と、保存できるとき（自社のレート・管理者の初期状態の編集）の「整理する」。価格は作らない。
   No.403 管理者：利用の推移・利用内訳の母数（アカウントの数と台帳の行の数）を1行で（数え方は adm の V103admCount）（rd）。
   No.409 管理者：API コストの日次推移を、日付の軸（記録の無い日も 0 の棒）にし、日付の文字を棒の真ん中に。日ごと・エンジンごとの金額を合計と同じに（rd）。
   No.430 荷主→物流会社：見積の依頼に荷主の商品情報の HS（と出どころ）を載せる。物流会社の明細・案件のカード・B/L の欄で、正は荷主の HS。
   No.452 資料の作成：残り時間をこの回の進み方（終わった段の実際の時間）で見直す。はじめての目安を UAT の実測（約8〜15分）に。
   No.526 管理者：Ver1.0 の週次の取込が届かないときの直し方（認証切れのときの入れ直し）を1行足す（rd）。
   書き方：前の層の関数は控えてから包む（何度通っても1回だけ＝印 __v103part）。登録の値・同期サーバー（GAS）は変えない。
   切り替え（決め）：window.V103PART.sw.<名前> = 0 で外せる。最後のエラーは window.V103PART.err。 */
var V103PART = window.V103PART || { v: "22.03-part", err: null, errs: [], n: {} };
window.V103PART = V103PART;
(function () {
  "use strict";
  const W = window, V = V103PART;
  if (W.__v103partLogic) return;
  W.__v103partLogic = 1;
  V.n = V.n || {};
  V.sw = Object.assign({ p324: 1, p334: 1, p344: 1, p397: 1, p397apply: 1, p403: 1, p409: 1, p409alloc: 1, p409axis: 1, p430: 1, p452: 1, p452first: 1, p526: 1 }, W.V103PART_SW || {}, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.message || e)) || e).slice(0, 220); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => { try { return !!(V.sw && V.sw[k]); } catch (e) { return false; } };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((W.I18N && W.I18N.lang) || (el && el.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const Y = (n) => "¥" + Math.round(+n || 0).toLocaleString("en-US");
  const Z = (n) => String(n).padStart(2, "0");
  const MDHM = (t) => { const d = new Date(+t || 0); return (d.getMonth() + 1) + "/" + d.getDate() + " " + Z(d.getHours()) + ":" + Z(d.getMinutes()); };
  const ymd = (t) => { const d = new Date(+t || Date.now()); return d.getFullYear() + "-" + Z(d.getMonth() + 1) + "-" + Z(d.getDate()); };
  const fnOf = (n) => { try { const f = W[n]; return typeof f === "function" ? f : null; } catch (e) { return null; } };
  const toast = (m) => { try { if (typeof W.toast === "function") W.toast(m); } catch (e) { /* 無視 */ } };
  /* 包む（何度通っても1回だけ）。関数の宣言（グローバル）は window の名前で呼ばれる */
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v103part) return false;
      const f = mk(o); f.__v103part = 1;
      W[name] = f;
      cnt("wrap");
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.M = M; V.E = E; V.Y = Y; V.MDHM = MDHM; V.ymd = ymd; V.e = err; V.cnt = cnt; V.on = on;

  /* ══════════ No.324 案件の完了の控え ══════════ */
  const C324 = V.c324 = { last: null, warned: {} };
  C324.cases = () => { try { return typeof W.v33Cases === "function" ? W.v33Cases() : []; } catch (e) { return []; } };
  C324.caseOf = (cid) => C324.cases().find((k) => { try { return W.v33CsId(k.key) === cid; } catch (e) { return false; } }) || null;
  C324.st = (r) => { try { return W.v33FwdState(r); } catch (e) { return "none"; } };
  C324.rec = (cid) => { try { const cs = W.v33One("cs", cid) || {}; return cs.v103done && Array.isArray(cs.v103done.ids) ? cs.v103done : null; } catch (e) { return null; } };
  C324.save = (cid, c) => {
    try {
      const ids = c.reqs.map((r) => String(r.id));
      const me = (typeof W.v33Me === "function") ? W.v33Me() : "";
      W.v33Put("cs", cid, { v103done: { at: Date.now(), by: me, ids } });
      C324.last = { cid, ok: 1, n: ids.length, at: Date.now() };
      delete C324.warned[cid];
      cnt("324save");
    } catch (e) { err("324save", e); }
  };
  /* いまの状態：控え・戻った依頼（誰が・いつ）・控えの後に届いた依頼 */
  C324.state = (cid, c) => {
    c = c || C324.caseOf(cid);
    const rec = C324.rec(cid);
    if (!c || !rec) return null;
    const by = new Map(c.reqs.map((r) => [String(r.id), r]));
    const rev = [];
    rec.ids.forEach((id) => {
      const r = by.get(String(id));
      if (!r || C324.st(r) === "done") return;
      let fa = {}; try { fa = W.v33FaOf(id) || {}; } catch (e) { fa = {}; }
      const t = +((fa._t && fa._t.st) || fa._m || 0);
      rev.push({ id: String(id), by: String(fa._by || ""), at: t > rec.at ? t : 0, st: C324.st(r) });
    });
    const add = c.reqs.filter((r) => rec.ids.indexOf(String(r.id)) < 0 && C324.st(r) !== "done").map((r) => String(r.id));
    return { rec, rev, add, ok: !rev.length && !add.length };
  };
  /* 押したあと（v69 の処理のあと＝泡の段）に、全部の依頼が完了なら控える。v73 の確かめの窓で止まったときは、ここまで来ない */
  document.addEventListener("click", (e) => {
    try {
      if (!on("p324")) return;
      const b = e.target && e.target.closest && e.target.closest("[data-v69fcsdone]");
      if (!b) return;
      const cid = b.dataset.v69fcsdone;
      setTimeout(() => {
        try {
          const c = C324.caseOf(cid);
          if (!c || !c.reqs.length) return;
          if (c.reqs.every((r) => C324.st(r) === "done")) C324.save(cid, c);
          else C324.last = { cid, ok: 0, miss: c.reqs.filter((r) => C324.st(r) !== "done").map((r) => r.id), at: Date.now() };
          if (typeof W.v103partPaint === "function") W.v103partPaint();
        } catch (x) { err("324after", x); }
      }, 0);
    } catch (x) { err("324click", x); }
  }, false);
  /* 刷新版の案件の画面（rd_v92all の casesSummary・casesKanban）は、案件の欄の「対応済み n/m件」の文字から完了を数える。
     全部が完了になると、欄の札は「対応：完了」（数なし）になるため、刷新版は完了と数えず、案件は「見積対応中」の列・「すべて対応済み 0件」のまま
     ＝押しても「完了にならない」に見えていた（No.324 の刷新版での形）。→ 全部が完了の札を「対応済み n/n件（完了）」にする（数え方の文字をそろえる）。 */
  wrap("vCase33", (o) => function () {
    const s = o.apply(this, arguments);
    try {
      if (!on("p324") || typeof s !== "string" || s.indexOf("v69fcs") < 0) return s;
      const tp = document.createElement("template");
      tp.innerHTML = s;
      let n = 0;
      tp.content.querySelectorAll("section.v33case").forEach((sec) => {
        const lb = sec.querySelector(".v69fcs");
        if (!lb || /\d+\s*\/\s*\d+/.test(lb.textContent || "")) return;
        const m = sec.querySelectorAll("ul.v33list > li.v33li").length;
        if (!m) return;
        lb.textContent = M(`対応済み ${m}/${m}件（完了）`, `Handled ${m}/${m} (done)`);
        lb.setAttribute("data-v103done", "1");
        n++;
      });
      if (!n) return s;
      cnt("324label");
      return tp.innerHTML;
    } catch (e) { err("324label", e); return s; }
  });
  /* 同期のあと・ほかの画面の変更のあとで、完了にした依頼が戻っていたら1回だけ知らせる */
  C324.check = (src) => {
    const out = [];
    try {
      if (!on("p324") || !(typeof FWDON !== "undefined" && FWDON)) return out;   // eslint-disable-line no-undef
      C324.cases().forEach((c) => {
        let cid = ""; try { cid = W.v33CsId(c.key); } catch (e) { return; }
        const S = C324.state(cid, c);
        if (!S || !S.rev.length) return;
        const sig = S.rev.map((x) => x.id + "@" + x.at).join(",");
        if (C324.warned[cid] === sig) return;
        C324.warned[cid] = sig;
        out.push({ cid, S });
      });
      if (out.length && src) {
        const x = out[0];
        toast(M(`完了にした依頼のうち ${x.S.rev.map((r) => r.id).join("・")} が「対応中」に戻っています${x.S.rev[0].by ? "（変えた人：" + x.S.rev[0].by + (x.S.rev[0].at ? "・" + MDHM(x.S.rev[0].at) : "") + "）" : ""}。「案件」の画面で確かめてください`,
          `${x.S.rev.map((r) => r.id).join(", ")} went back to “in progress” after you marked the case done. Please check the Cases screen`));
        cnt("324warn");
      }
    } catch (e) { err("324check", e); }
    return out;
  };
  try { if (typeof V33 !== "undefined" && V33 && Array.isArray(V33.onChange)) V33.onChange.push((src) => { if (src === "sync") setTimeout(() => C324.check("sync"), 50); }); } catch (e) { err("324on", e); }   // eslint-disable-line no-undef

  /* ══════════ No.344 知識の変更履歴：ほかの PC・管理者の変更も ══════════
     同期サーバーは知識の一覧（stdkb_get の items と updated）だけを返し、変更履歴（hist）は返さない（v2.30kbhist の前）。
     → この PC が最後に見た一覧（控え）と比べ、違っていれば「ほかの PC・管理者の変更」として履歴に足す（中身は分かる・誰が、はサーバーの記録待ち）。
     この PC で保存したときは、控えを保存した一覧にする（自分の変更を「ほかの PC」と数えない）。 */
  const K344 = "bc20_v103part_kbseen";
  const kbPick = (x) => ({ id: String(x.id || "").replace(/[^0-9a-z]/g, "").slice(0, 24), q: String(x.q || "").slice(0, 300), a: String(x.a || "").slice(0, 2000), src: String(x.src || "").slice(0, 500), at: String(x.at || "").slice(0, 20), tags: String(x.tags || "").slice(0, 120), cat: String(x.cat || "").slice(0, 40) });
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  V.kb = { seen: () => lsGet(K344) };
  function kbSaw(items, u) { lsSet(K344, { u: u || 0, at: Date.now(), items: (items || []).map(kbPick) }); }
  function kbGot(r) {
    if (!on("p344") || !r || !r.ok || !Array.isArray(r.items)) return;
    if (Array.isArray(r.hist)) { kbSaw(r.items, r.updated); return; }   /* サーバーが履歴を返す版なら、それが全員の記録 */
    const prev = lsGet(K344);
    const cur = r.items.map(kbPick);
    if (prev && Array.isArray(prev.items) && typeof W.v82admKbDiff === "function") {
      const ch = W.v82admKbDiff(prev.items, cur);
      if (ch.length) {
        const L = (typeof W.v82admKbLocal === "function") ? W.v82admKbLocal() : [];
        const t = +r.updated > 0 ? +r.updated : Date.now();
        L.push({ id: "o" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t, by: M("ほかの PC・管理者", "another PC / administrator"), dev: "", other: 1, cv: "", ch });
        try { localStorage.setItem("bc20_v82kbh", JSON.stringify(L.slice(-100))); } catch (e) { /* 無視 */ }
        V.kb.last = { n: ch.length, t };
        cnt("344other");
      }
    }
    kbSaw(r.items, r.updated);
  }
  wrap("syncCall", (o) => async function (op, body) {
    const r = await o.apply(this, arguments);
    try { if (op === "stdkb_get" && body && body.pw) kbGot(r); } catch (e) { err("344get", e); }
    return r;
  });
  wrap("v82admKbSend", (o) => async function (list) {
    const x = await o.apply(this, arguments);
    try { if (x && on("p344")) { const prev = lsGet(K344); kbSaw(list, prev && prev.u); } } catch (e) { err("344send", e); }
    return x;
  });
  wrap("v82admKbHistHtml", (o) => function () {
    let h = o.apply(this, arguments);
    try {
      if (!on("p344") || typeof h !== "string") return h;
      const srv = typeof V82ADM !== "undefined" && V82ADM && V82ADM.kbSrvHist;   // eslint-disable-line no-undef
      if (srv) return h;
      /* 引き算：1行の要点＋くわしくは ⓘ（title） */
      const t = M("この PC とほかの PC・管理者の変更です（ほかの PC の「誰が」は同期サーバーの対応待ち）", "Changes on this PC and by other PCs / administrators (who changed it on other PCs: pending server support)");
      const more = M("ほかの PC・管理者の変更は、同期サーバーの一覧が変わった時刻と中身から出しています。「誰が」は、同期サーバーが変更履歴を返すようになると出ます（それまでは同期サーバーのセキュリティの記録 admin.op・stdkb_set）。この PC で初めて知識を開く前の変更は出ません。",
        "Other PCs’ changes come from when and how the server list changed. Who made them appears once the sync server returns a change history (until then, see the server’s security log admin.op · stdkb_set).");
      h = h.replace(/(<p class="v33mute">)[^<]*(<\/p>)/, `<p class="v33mute">${E(t)} <span class="v103p-i" title="${E(more)}" aria-label="${E(more)}">ⓘ</span>$2`);
    } catch (e) { err("344html", e); }
    return h;
  });

  /* ══════════ No.397 見本レートの整理案 ══════════ */
  const R397 = V.r397 = {};
  /* 同じ国・港の別の書き方（名前だけの違い）。地域の区分（（西部）など）は「同じ国の地域の区分」として別に扱う */
  R397.ALIAS = { "大韓民国": "韓国", "中華人民共和国": "中国", "アメリカ合衆国": "アメリカ", "米国": "アメリカ", "アメリカ、LA港": "ロサンゼルス", "LA港": "ロサンゼルス", "ロサンゼルス港": "ロサンゼルス", "ロスアンゼルス": "ロサンゼルス", "台湾（中華民国）": "台湾" };
  R397.ZONE = /^(.+?)（(?:西部|東部|その他|中部|南部|北部|本土)）$/;
  R397.canon = (pod) => {
    const s = String(pod || "").replace(/\s+/g, "").trim();
    if (R397.ALIAS[s]) return { c: R397.ALIAS[s], how: "alias" };
    const z = R397.ZONE.exec(s);
    if (z) return { c: R397.ALIAS[z[1]] || z[1], how: "zone" };
    return { c: s, how: "" };
  };
  R397.today = () => { try { return (typeof TODAYS !== "undefined" && /^\d{4}-\d{2}-\d{2}$/.test(String(TODAYS))) ? String(TODAYS) : ymd(Date.now()); } catch (e) { return ymd(Date.now()); } };   // eslint-disable-line no-undef
  R397.exp = (r) => { const v = String((r && r.valid) || "").replace(/\//g, "-"); return /^\d{4}-\d{2}-\d{2}$/.test(v) && v < R397.today(); };
  R397.key = (r) => { try { return typeof W.fwdRateKey === "function" ? W.fwdRateKey(r) : [r.co || "", r.pol, r.pod, r.mode].join("|"); } catch (e) { return [r.co || "", r.pol, r.pod, r.mode].join("|"); } };
  R397.rates = () => { try { return (typeof FWDB !== "undefined" && FWDB && Array.isArray(FWDB.rates)) ? FWDB.rates : []; } catch (e) { return []; } };   // eslint-disable-line no-undef
  R397.unitOf = (r) => String(r.mode || "") + String(r.unit || "");
  /* 整理案：del（消す）・ren（書き方をそろえる）・days（日数が未登録＝計算では一律 10日） */
  R397.plan = () => {
    const A = R397.rates(), out = { del: [], ren: [], days: [], groups: 0, rows: A.length };
    const G = new Map();
    A.forEach((r, i) => {
      if (!r) return;
      const cn = R397.canon(r.pod);
      const k = [r.co || "", String(r.pol || "").trim(), String(r.mode || ""), cn.c].join("|");
      if (!G.has(k)) G.set(k, []);
      G.get(k).push({ r, i, cn });
    });
    /* 形態・単位ごとの真ん中の運賃（突出を見るため） */
    const MED = {};
    const byU = {};
    A.forEach((r) => { if (r && +r.price > 0 && !R397.exp(r)) (byU[R397.unitOf(r)] = byU[R397.unitOf(r)] || []).push(+r.price); });
    Object.keys(byU).forEach((u) => { const s = byU[u].sort((a, b) => a - b); MED[u] = s[s.length >> 1]; });
    G.forEach((L) => {
      if (L.length > 1) {
        out.groups++;
        /* 残すもの：有効なもの → 書き方が基本の名前のもの → 同じ形態の真ん中の運賃に近いもの → 期限の新しいもの */
        const score = (x) => [R397.exp(x.r) ? 1 : 0, x.cn.how ? 1 : 0, Math.abs(Math.log((+x.r.price || 1) / (MED[R397.unitOf(x.r)] || +x.r.price || 1))), -Date.parse(String(x.r.valid || "1970-01-01").replace(/\//g, "-") || 0)];
        const S = L.slice().sort((a, b) => { const p = score(a), q = score(b); for (let j = 0; j < p.length; j++) { if (p[j] !== q[j]) return p[j] - q[j]; } return 0; });
        const keep = S[0];
        S.slice(1).forEach((x) => {
          const ratio = (+keep.r.price > 0 && +x.r.price > 0) ? x.r.price / keep.r.price : 1;
          let why;
          if (R397.exp(x.r) && !R397.exp(keep.r)) why = M(`期限切れ（${x.r.valid}）。同じ区間に有効なレート（${Y(keep.r.price)}${keep.r.unit || ""}・${keep.r.pod}）があります`, `Expired (${x.r.valid}); a valid rate exists for the same lane`);
          else if (ratio >= 5 || ratio <= 0.2) why = M(`同じ区間（${keep.r.pod}）の ${Y(keep.r.price)}${keep.r.unit || ""} の約${ratio >= 1 ? Math.round(ratio) + "倍" : Math.round(1 / ratio) + "分の1"}で、桁違いの可能性`, `About ${ratio >= 1 ? Math.round(ratio) + "×" : "1/" + Math.round(1 / ratio)} of the same lane’s rate; possibly a wrong number of digits`);
          else why = M(`同じ区間の重複（${x.r.pod} と ${keep.r.pod}）`, `Duplicate of the same lane (${x.r.pod} / ${keep.r.pod})`);
          out.del.push({ i: x.i, r: x.r, key: R397.key(x.r), keep: keep.r, why });
        });
        if (keep.cn.how === "alias") out.ren.push({ i: keep.i, r: keep.r, key: R397.key(keep.r), to: keep.cn.c, why: M(`書き方をそろえる：${keep.r.pod} → ${keep.cn.c}`, `Use one name: ${keep.r.pod} → ${keep.cn.c}`) });
      } else {
        const x = L[0];
        if (x.cn.how === "alias") out.ren.push({ i: x.i, r: x.r, key: R397.key(x.r), to: x.cn.c, why: M(`書き方をそろえる：${x.r.pod} → ${x.cn.c}`, `Use one name: ${x.r.pod} → ${x.cn.c}`) });
      }
    });
    /* 日数：小包（COURIER）の日数が、会社ごとに全部同じ（例：全 36本が 10日）か未登録 → 仮の値の可能性（値は作らない・入れてもらう） */
    const byCo = {};
    A.forEach((r, i) => { if (r && /COURIER/i.test(String(r.mode || "")) && !out.del.some((d) => d.r === r)) (byCo[r.co || ""] = byCo[r.co || ""] || []).push({ i, r }); });
    Object.keys(byCo).forEach((co) => {
      const L = byCo[co], tts = new Set(L.map((x) => +x.r.tt || 0));
      if (L.length >= 5 && tts.size === 1) L.forEach((x) => out.days.push({ i: x.i, r: x.r, tt: +x.r.tt || 0, all: L.length }));
      else L.filter((x) => !(+x.r.tt > 0)).forEach((x) => out.days.push({ i: x.i, r: x.r, tt: 0, all: L.length }));
    });
    out.n = out.del.length + out.ren.length;
    return out;
  };
  /* 保存できるか：自社のレート（実の物流会社）・STANDAGE の管理者が「初期状態の編集」中。体験用（見本）はこの PC の変更が保存されない */
  R397.can = () => {
    try {
      if (V.sw.p397force) return { ok: 1 };
      const pub = typeof W.v82fPub === "function" && W.v82fPub();
      const D = (typeof V57DEMO !== "undefined" && V57DEMO) || null;   // eslint-disable-line no-undef
      const master = !!(D && (D.master || (D.on && D.adm)));
      if (master) return { ok: 1, master: 1 };
      if (pub || (D && D.on)) return { ok: 0, why: M("見本（体験用のアカウント）は、この PC で変えても保存されません。STANDAGE の管理者が「初期状態の更新」で編集しているときに「整理する」を押すと、見本そのものが直ります", "Sample data is not saved from this PC. A STANDAGE administrator can tidy it while editing the initial state") };
      return { ok: 1 };
    } catch (e) { return { ok: 0, why: String(e) }; }
  };
  /* 整理する（消す・書き方をそろえる）。運賃・日数の値は作らない・変えない */
  R397.apply = () => {
    const P = R397.plan(), A = R397.rates();
    if (!P.n) return { del: 0, ren: 0 };
    const C = R397.can();
    if (!C.ok) { toast(C.why); return { del: 0, ren: 0, no: 1 }; }
    const now = Date.now();
    const tomb = [];
    P.ren.forEach((x) => { tomb.push({ k: x.key, t: now }); x.r.pod = x.to; x.r.note = String(x.r.note || "") + (x.r.note ? "・" : "") + M("書き方をそろえた（22.03）", "name unified (22.03)"); });
    const delSet = new Set(P.del.map((x) => x.r));
    P.del.forEach((x) => tomb.push({ k: x.key, t: now }));
    try { FWDB.rateDel = (FWDB.rateDel || []).concat(tomb).slice(-200); } catch (e) { err("397tomb", e); }   // eslint-disable-line no-undef
    for (let i = A.length - 1; i >= 0; i--) if (delSet.has(A[i])) A.splice(i, 1);
    try { if (typeof W.fwdReevalPending === "function") W.fwdReevalPending(); } catch (e) { err("397reeval", e); }
    try { if (typeof W.fwdSave === "function") W.fwdSave(); } catch (e) { err("397save", e); }
    try { if (typeof W.fwdRender === "function") W.fwdRender(); } catch (e) { err("397render", e); }
    V.r397.lastApply = { del: P.del.length, ren: P.ren.length, at: now };
    toast(M(`見本レートを整理しました（消した ${P.del.length}本・書き方をそろえた ${P.ren.length}本。運賃の値は変えていません）`, `Rates tidied (${P.del.length} removed, ${P.ren.length} renamed; prices unchanged)`));
    cnt("397apply");
    return { del: P.del.length, ren: P.ren.length };
  };

  /* ══════════ No.430 見積の依頼に荷主の商品情報の HS ══════════
     同期サーバーは荷主の依頼（r）をそのまま預かる（fwdShipperPush_）ので、欄を足すだけで物流会社に届く。 */
  const H430 = V.h430 = {};
  H430.hsOf = (d) => { try { const h = String((d && (d.hs || d.hsCode)) || "").trim(); return /\d{4}/.test(h) ? h : ""; } catch (e) { return ""; } };
  /* 依頼を作った直後の保存（fwdSave）で載せる＝明細（openFwdQuote）を開く前に載っている。v100 の「依頼を送りますか？」の後でも同じ */
  H430.stamp = () => {
    const P = H430.pend;
    if (!P || !on("p430") || (typeof FWDON !== "undefined" && FWDON)) return 0;   // eslint-disable-line no-undef
    const hs = H430.hsOf(P.d0);
    let n = 0;
    ((typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []).forEach((r) => {   // eslint-disable-line no-undef
      if (!r || P.ids0.has(r.id) || r.hsSrc) return;
      if (hs) { r.hs = hs; r.hsSrc = "荷主の商品情報"; } else { r.hs = ""; r.hsSrc = "未登録"; }
      r._m = Date.now(); n++;
    });
    if (n) { H430.last = { hs, n }; cnt("430stamp"); }
    return n;
  };
  wrap("fwdSave", (o) => function () {
    try { H430.stamp(); } catch (e) { err("430stamp", e); }
    return o.apply(this, arguments);
  });
  wrap("fwdRequest", (o) => async function () {
    try { if (!(typeof FWDON !== "undefined" && FWDON)) H430.pend = { d0: (typeof D !== "undefined") ? D : null, ids0: new Set(((typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []).map((r) => r && r.id)) }; } catch (e) { H430.pend = null; }   // eslint-disable-line no-undef
    try { return await o.apply(this, arguments); }
    finally {
      try { if (H430.stamp()) { W.fwdSave(); if (typeof W.syncSchedule === "function") W.syncSchedule("fwd"); } } catch (e) { err("430req", e); }
      H430.pend = null;
    }
  });
  /* 物流会社の側：案件の依頼から荷主の HS（最初の1つ・違う値があれば全部） */
  H430.ofReqs = (reqs) => {
    const L = [...new Set((reqs || []).map((r) => String((r && r.hs) || "").trim()).filter(Boolean))];
    return { hs: L[0] || "", all: L, src: (reqs || []).some((r) => r && r.hsSrc === "荷主の商品情報") ? "荷主の商品情報" : "" };
  };
  H430.ofCase = (cid) => { const c = C324.caseOf(cid); return c ? H430.ofReqs(c.reqs) : { hs: "", all: [] }; };
  H430.note = (item, hs, ref) => { try { return typeof W.v90docHsNote === "function" ? W.v90docHsNote(item, hs, ref) : null; } catch (e) { return null; } };
  /* B/L・出荷の情報の窓：HS が空なら荷主の HS を入れて、そう書く（値は利用者が直せる） */
  wrap("v33CaseEdit", (o) => function (cid) {
    const r = o.apply(this, arguments);
    try {
      if (!on("p430")) return r;
      const S = H430.ofCase(cid);
      if (!S.hs) return r;
      setTimeout(() => {
        try {
          const el = document.getElementById("v33sheet");
          const inp = el && el.querySelector('input[name="hs"],#v33cs_hs,[data-v44k="hs"] input');
          if (!inp || el.querySelector(".v103p-hsin")) return;
          if (!String(inp.value || "").trim()) { inp.value = S.hs; inp.dispatchEvent(new Event("input", { bubbles: true })); }
          const p = document.createElement("small"); p.className = "v103p-hsin"; p.setAttribute("data-noi18n", "");
          p.textContent = M(`荷主の商品情報の HS：${S.hs}${S.all.length > 1 ? "（依頼により " + S.all.join("・") + "）" : ""}。正は荷主の HS です`, `Shipper’s HS (product info): ${S.hs}. The shipper’s HS is the reference`);
          inp.insertAdjacentElement("afterend", p);
        } catch (e) { err("430edit", e); }
      }, 60);
    } catch (e) { err("430edit0", e); }
    return r;
  });

  /* ══════════ No.452 資料の作成の残り時間：この回の進み方で見直す ══════════
     元の残り（v80docLeftMs）は、最初の目安（est）×段の重みで決め打ち。UAT では各段が目安を超えた（はじめての目安 6〜12分・実測 8〜15分）。
     → 終わった段の実際の時間 ÷ その段の見込み＝進み方（0.6〜3倍）で、残りの段の見込みを掛け直す。 */
  try {
    if (Array.isArray(W.V82DOC_FIRST) || typeof V82DOC_FIRST !== "undefined") {   // eslint-disable-line no-undef
      const F = W.V82DOC_FIRST || V82DOC_FIRST;   // eslint-disable-line no-undef
      if (on("p452first") && F[0] < 8) { V.first452 = F.slice(); F[0] = 8; F[1] = 15; }
    }
  } catch (e) { err("452first", e); }
  V.pace = (R) => {
    try {
      if (!R || !R.est || !R.est.hi || !R.st || typeof W.v80docWeights !== "function") return null;
      const mid = (R.est.lo + R.est.hi) / 2, w = W.v80docWeights(R), now = Date.now();
      let act = 0, exp = 0;
      ((typeof DK3G !== "undefined" && DK3G.steps) || []).forEach((s) => {   // eslint-disable-line no-undef
        const x = R.st[s.k] || {}, e = (w[s.k] || 0) * mid;
        if (!e || !x.on) return;
        if ((s.st === "ok" || s.st === "ng") && x.end) { act += x.end - x.on; exp += e; }
        else if (s.st === "on" && now - x.on > e) { act += now - x.on; exp += e; }   /* いま動いている段が見込みを超えていれば、それも進み方に入れる */
      });
      if (exp < mid * 0.08) return null;   /* まだ進み方を言えるほど終わっていない */
      return Math.max(0.6, Math.min(3, act / exp));
    } catch (e) { err("pace", e); return null; }
  };
  wrap("v80docLeftMs", (o) => function (R) {
    const base = o.apply(this, arguments);
    try {
      if (!on("p452") || base == null) return base;
      const k = V.pace(R);
      if (k == null || Math.abs(k - 1) < 0.1) return base;
      /* 前の層の直し（照合の回数から見直す v97 など）を消さないよう、同じ式で「進み方あり／なし」を出して、その比を元の答えに掛ける */
      const mid = (R.est.lo + R.est.hi) / 2, w = W.v80docWeights(R), now = Date.now();
      const sum = (kk) => {
        let left = 0;
        ((DK3G.steps) || []).forEach((s) => {   // eslint-disable-line no-undef
          if (s.k === "tr" && R.tr) return;
          const x = R.st[s.k] || {}, e = (w[s.k] || 0) * mid * kk;
          if (s.st === "ok" || s.st === "ng") return;
          if (s.st === "on") left += Math.max(e - (now - (x.on || now)), e * 0.15);
          else left += e;
        });
        if (R.tr && !R.tr.done) left = Math.max(left, (w.tr || 0) * mid * kk);
        return left;
      };
      const a1 = sum(1), ak = sum(k);
      if (!(a1 > 0)) return base;
      R.v103pace = k;
      cnt("452pace");
      return base * (ak / a1);
    } catch (e) { err("452left", e); return base; }
  });

  /* ══════════ No.409 API コストの金額を合計と同じに（配り方） ══════════ */
  V.alloc = (total, parts) => {
    try {
      if (typeof W.v82admAlloc === "function") { const a = W.v82admAlloc(total, parts); if (a) return a; }
      const fl = parts.map((v) => Math.floor(v)); let rem = total - fl.reduce((s, v) => s + v, 0);
      if (rem < 0 || rem > parts.length) return parts.map((v) => Math.round(v));
      const ord = parts.map((v, i) => [v - Math.floor(v), i]).sort((x, y) => y[0] - x[0]);
      for (let k = 0; k < rem; k++) fl[ord[k][1]]++;
      return fl;
    } catch (e) { return parts.map((v) => Math.round(v)); }
  };
})();
