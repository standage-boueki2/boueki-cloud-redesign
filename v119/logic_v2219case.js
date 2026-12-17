/* 22.19 case（12/17 大森さん：第28回 UAT〔22.18.1〕の直し・案件の画面）：考えの層（数・判断だけ。画面は rd_v119case.js）
   ・N5（opt.prod）：案件の商品が、選んでいる商品と違う（工業部品 TP-6204ZZ を選んで Sydney＝TP-6206ZZ・Rheinland＝TP-6205ZZ、化粧品 30mL を選んで Marina＝200mL、
     食品 有機抹茶 100g を選んで Sakura＝煎茶ティーバッグ 20P など）。出どころ＝見本の「商談の記録」（fb）は会社の商品ぜんぶの記録で、21.91 の v2191smpThreads が
     会社の記録を全部、表示中の商品の案件にしていた（c.item＝TEN.item・22.16 pi が頭の行だけ記録の品目に替えた）。
     → V119CASE.rel(c)＝{ k: same|multi|other, items, sel }：選んでいる商品と同じ（same）・選んでいる商品を含む（multi：型番の併記・シリーズ・30mL＋10mL）・別の商品（other）。
       見本の商品（src sample/sample2）だけ、記録の品目で判断する（御社の商品の記録の品目は手入力で揺れる＝別の商品と決めつけない）。
       御社の商品は「別の商品（TENS の別の行）の案件」だけ other。
   ・R791（opt.wait）：「21・27・35日待たせています」のに「次にやること（この案件）：いま、この案件でほかにやることはありません」。
     出どころ＝22.13 dash の V113DASH.next(c) が、上の 22.10 ball の1行（あなたの番 X に返信する）と同じものを外していた（同じことを2回並べない）。ball の1行が見えないと何も残らない。
     → V113DASH.next を包み、待たせている日数がある案件（相手の返事に返していない／こちらが送って7日以上返事がない）は、1行目に必ず「返信する」「フォローの連絡」を置く
       （押すとやりとりの画面＝その相手。22.13 の押した先と同じ）。ball の同じ1行は画面の層で高さ0にする（主役を1つに）。
   ・CS1・CS2（opt.lost）・CS3（opt.rec）は画面の層だけ。
   切り替え：読み込む前に window.V119CASE = false で入れない。V119CASE.sw = false で 22.18.1 と同じ。V119CASE.opt.<prod|wait|lost|rec|main> = false で1つずつ外す。 */
(function () {
  "use strict";
  const W = window;
  if (W.V119CASE === false) return;
  const V = W.V119CASE = Object.assign({ ver: "22.19" }, (W.V119CASE && typeof W.V119CASE === "object") ? W.V119CASE : {});
  if (V.__v119caseL) return;
  V.__v119caseL = 1;
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ prod: true, wait: true, lost: true, rec: true, main: true }, V.opt || {});
  V.err = null;
  V.errs = [];
  V.n = {};
  const err = V._err = (where, e) => { const m = where + "：" + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 20) V.errs.shift(); };
  const cnt = V._cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = V.on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const ten = V.ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const lang = () => { try { const l = document.getElementById("lang"); return (l && l.value) || "ja"; } catch (e) { return "ja"; } };
  const M = V.M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; };
  const F = V.F = (s, o) => String(s).replace(/\{(\w+)\}/g, (a, k) => (o && o[k] != null ? String(o[k]) : ""));
  const DAY = 864e5;

  /* ───── N5：案件の商品と、選んでいる商品 ───── */
  const nz = (s) => String(s || "").normalize("NFKC").toLowerCase().replace(/[\s　]+/g, "");
  const first = (s) => nz(String(s || "").normalize("NFKC").trim().split(/[\s　]+/)[0] || "");
  // 型番（TP-6204ZZ・6205ZZ）：数字の芯＋後ろの英字で比べる（「TP-」の有無を問わない）
  //   「720ml」「100g」のような量は型番にしない（前に英字があるか、後ろが単位でない英字2〜3字のときだけ型番）
  const UNIT = /^(ml|l|g|kg|mg|oz|p|mm|cm|m|lb|pcs|pc)$/i;
  const models = (s) => { const o = []; String(s || "").normalize("NFKC").replace(/(?:^|[^A-Za-z0-9])([A-Za-z]{1,4}-?)?(\d{3,6})([A-Za-z]{0,3})(?![A-Za-z0-9])/g, (a, pre, d, x) => { if (pre || (x.length >= 2 && !UNIT.test(x))) o.push((d + x).toLowerCase()); return a; }); return o; };
  // 容量・重さ・入り数（30mL・100g・1kg・20P・720ml）
  const sizes = (s) => { const o = []; String(s || "").normalize("NFKC").replace(/(\d+(?:\.\d+)?)\s*(ml|l|g|kg|oz|p|本|粒|枚|個|缶|袋)(?![a-z])/gi, (a, n, u) => { o.push((n + u).toLowerCase()); return a; }); return o; };
  const SERIES = /シリーズ|全型番|全SKU|全サイズ|全品|series|all\s*(sizes|models|skus)/i;
  const isSmpT = (t) => !!t && (t.src === "sample" || t.src === "sample2");
  function itemsOf(c) {
    try { const P = W.V116PI; if (P && typeof P.caseItems === "function") return P.caseItems(c) || []; } catch (e) { err("items", e); }
    return [];
  }
  // 1つの品目が、選んでいる商品にあたるか：0＝別・1＝同じ・2＝含む（併記・シリーズ）
  function matchItem(it, sel) {
    const a = nz(it), s = nz(sel.item);
    if (!a) return 0;
    if (a === s) return 1;
    const b0 = first(sel.item);
    if (SERIES.test(it) && first(it) === b0) return 2;
    const parts = String(it).split(/\s*[\/／＋+、,]\s*/).filter(Boolean);
    const sm = models(sel.item + " " + (sel.sku || "")), ss = sizes(sel.item);
    let hit = 0;
    parts.forEach((p, i) => {
      if (hit) return;
      if (nz(p) === s) { hit = 1; return; }
      const pm = models(p);
      if (sm.length && pm.length) { if (pm.some((x) => sm.indexOf(x) >= 0)) hit = 1; return; } // 型番が両方にある：型番で決める
      const base = i === 0 ? first(p) : first(parts[0]);
      const ps = sizes(p);
      if (base === b0 && ss.length && ps.length && ps.some((x) => ss.indexOf(x) >= 0)) hit = 1;
    });
    if (!hit) return 0;
    return parts.length > 1 ? 2 : 1;
  }
  // 案件ごと：{ k: same|multi|other, items:[品目], sel:{item,sku} }
  function rel(c) {
    const T = ten();
    const sel = { item: String((T && T.item) || ""), sku: String((T && T.sku) || "") };
    if (!c || !T) return { k: "same", items: [], sel };
    if (c.t && c.t !== T) return { k: "other", items: [String(c.t.item || c.item || "")].filter(Boolean), sel };
    const items = itemsOf(c);
    if (!items.length || !isSmpT(T) || !sel.item) return { k: "same", items, sel };
    let best = 0, miss = 0;
    items.forEach((it) => { const m = matchItem(it, sel); if (!m) miss++; else best = Math.max(best, m); });
    if (!best) return { k: "other", items, sel };
    return { k: best === 2 || miss > 0 ? "multi" : "same", items, sel };
  }
  V.rel = rel;
  V._match = matchItem;

  /* ───── R791：待たせている日数と、次にやること ───── */
  function ballItem(c) {
    try { const D = W.V113DASH; return D && typeof D.ballCaseItem === "function" ? D.ballCaseItem(c) : null; } catch (e) { err("ball", e); return null; }
  }
  function waitOf(c) {
    if (!c) return null;
    const bi = ballItem(c);
    const br = !!(bi && bi.kind === "reply" && bi.side !== "stg");
    if (c.todo || br) {
      let d = br && bi.wait != null && isFinite(+bi.wait) ? +bi.wait : (c.inAt ? Math.max(0, Math.floor((Date.now() - c.inAt) / DAY)) : 0);
      if (!isFinite(d)) d = 0;
      return { kind: "reply", days: d, bi, br };
    }
    if (c.ss !== "失注" && c.next && c.next.kind === "follow") {
      const d = c.lastAt ? Math.max(0, Math.floor((Date.now() - c.lastAt) / DAY)) : 0;
      return { kind: "follow", days: d, bi, br: false };
    }
    return null;
  }
  V.waitOf = waitOf;
  const youTxt = () => { try { const B = W.V110BALL_LOGIC; const t = B && typeof B.mark === "function" ? B.mark("cust").txt : ""; return t || M("あなたの番", "Your turn", "轮到您", "Su turno"); } catch (e) { return M("あなたの番", "Your turn", "轮到您", "Su turno"); } };
  V.last = { key: "", front: "", br: false };
  function addWait(c, L) {
    L = Array.isArray(L) ? L.slice() : [];
    const w = waitOf(c);
    V.last = { key: c ? c.key : "", front: "", br: false };
    if (!w) return L;
    let it = null;
    if (w.kind === "reply") {
      const why = w.days ? F(M("🔵 {y}・{n}日待たせています", "🔵 {y} · waiting {n} days", "🔵 {y}・已让对方等 {n} 天", "🔵 {y} · {n} días esperando"), { y: youTxt(), n: w.days })
        : F(M("🔵 {y}・相手の返事が届いています", "🔵 {y} · the buyer has replied", "🔵 {y}・对方已回复", "🔵 {y} · el comprador respondió"), { y: youTxt() });
      const i = L.findIndex((x) => x && x.kind === "reply");
      if (i >= 0) it = L.splice(i, 1)[0];
      else { it = { kind: "reply", t: F(M("{n} に返信する", "Reply to {n}", "回复 {n}", "Responder a {n}"), { n: c.name }), btn: M("返信する", "Reply", "回复", "Responder") }; cnt("addReply"); }
      it.why = why;
    } else {
      const why = F(M("{n}日 返事がありません", "No reply for {n} days", "{n} 天未回复", "{n} días sin respuesta"), { n: w.days });
      const i = L.findIndex((x) => x && x.kind === "nx" && x.nk === "follow");
      if (i >= 0) it = L.splice(i, 1)[0];
      else { it = { kind: "nx", nk: "follow", t: F(M("{n} にフォローの連絡をする", "Follow up with {n}", "跟进 {n}", "Hacer seguimiento a {n}"), { n: c.name }), btn: M("連絡する", "Contact", "联系", "Contactar") }; cnt("addFollow"); }
      if (!it.why && !/\d/.test(String(it.t || ""))) it.why = why; // 22.13 の「フォローの連絡（n日 返事なし）」は日数が文にある＝足さない
    }
    it.pri = 1; it.over = 0; it.v119 = 1;
    L.unshift(it);
    L.forEach((x, i) => { x.i = i; });
    V.last = { key: c.key, front: it.kind, br: w.kind === "reply" && w.br };
    return L.slice(0, 5);
  }
  V.addWait = addWait;
  function wrapNext() {
    const D = W.V113DASH;
    if (!D || typeof D.next !== "function" || D.next.__v119case) return false;
    const n0 = D.next;
    const f = function (c) {
      const L = n0.apply(this, arguments);
      if (!on("wait") || !c) { V.last = { key: c ? c.key : "", front: "", br: false }; return L; }
      try { return addWait(c, L); } catch (e) { err("next", e); return L; }
    };
    Object.keys(n0).forEach((k) => { if (/^__/.test(k)) f[k] = n0[k]; });
    f.__v119case = 1;
    D.next = f;
    cnt("wrapNext");
    return true;
  }
  V.wrapNext = wrapNext;
  try { wrapNext(); } catch (e) { err("wrapNext", e); }

  /* ───── 画面から外した Nice（フォローの文面の下書き）は AI商社マンの提案へ ───── */
  try {
    const S = W.V116SUG;
    if (S && S !== false && Array.isArray(S.EXTRA) && !S.EXTRA.some((x) => x && x.id === "case:follow")) {
      S.EXTRA.push({
        id: "case:follow", ph: 5, scr: "dash:case",
        tip: "待たせている相手へのフォロー文を下書きしますか？",
        ask: "この案件の相手を待たせています。これまでのやりとりを踏まえて、お詫びは短く、次の一歩（返事の期限・確かめたいこと）が分かるフォローの文面を、相手の言語と日本語の訳で下書きして",
        en: { tip: "Draft a follow-up for a buyer you kept waiting?", ask: "I have kept this buyer waiting. Based on our messages, draft a short follow-up that states the next step (reply deadline, what to confirm), in the buyer's language with a Japanese translation" },
        zh: { tip: "为久等的对方起草跟进文案？", ask: "这个案件的对方已等了很久。请根据往来消息，起草一份简短的跟进文案（说明下一步：回复期限、要确认的事项），用对方的语言并附日语译文" },
        es: { tip: "¿Redactar un seguimiento para un comprador que espera?", ask: "Hice esperar a este comprador. Según los mensajes, redacta un seguimiento breve con el siguiente paso (plazo de respuesta, qué confirmar), en su idioma y con traducción al japonés" },
      });
    }
  } catch (e) { err("extra", e); }
})();
