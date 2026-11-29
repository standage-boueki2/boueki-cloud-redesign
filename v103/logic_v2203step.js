/* 22.03 step：中身（データ・数え方・判定）。見せ方は rd_v103step.js（刷新版）。2026-11-29 第15回・第16回 UAT（刷新版 22.01.4）の直し
   荷主の STEP01〜05 の数え方・表示・押した反応。
   取り決め：window.V103STEP03() → {total, done, items, pct, per, chosen, src}
     STEP03（規制を確かめる）の項目の数・確かめ済みの数。数え方は現在地バーの STEP 03・規制の画面の「STEP 03 規制を確かめる」の箱と同じ
     （V100FLOW.step3＝確定した国ごとの「表で確かめる」・必要な手続き・書類の判断の表・未調査や要確認の確かめ・該非判定）。
     deal の担当（書類の画面の規制の進み・No.615）、規制の画面のタブと帯（No.631）、バイヤー画面の準備点（No.649）は、これを読む。
   No.649 バイヤー画面の「規制調査 8/8点」：8 は準備点（25点満点の内訳）の配点で、項目の数ではない → STEP 03 の項目の数（n/m項目）を出す。
   No.650 バイヤー表：相手を選んでいる間は、公式サイトの確かめが終わっても行の順を動かさない（選んだ行と別の会社が並び替わって入れ替わらない）。
          チェックの読み上げ名に会社名を入れる（「選ぶ：会社名」）。
   No.653 ヒアリングの答えの登録先：「パレット・コンテナ入数」に「1箱50枚入り」（1箱の中身）と答えたら、入数を別に控えて、パレット・コンテナ入数は未確認に。
          「成分表・材質表」に「内容量200g」と答えたら、内容量として控えて、材質・成分の表に入れない。
   No.637 材質・素材表：「不明」「わからない」「記載なし」と答えた項目を、内容「—」の行として入れない（未確認の項目として別に控える）。
   No.635 写真を後から足したとき、名前の空白・全角半角だけが違う同じ会社の商品（「美容液30ml」と「美容液 30ml」）に分けず、もとの商品に写真をまとめる。
   No.655 AI が埋めた欄の「確かめた」：1回で反映（値の控えが古いときも、いまの値で確かめた印を付ける・押したら必ず知らせる）。
   No.612 ヒアリングの件数の文：「N項目」「N件」と並んだ項目の数がちがうときは、並んだ数にそろえる（rd）。
   失敗しても画面が止まらないよう try/catch。最後のエラーは window.V103STEP.err。切り替えは window.V103STEP.sw（RESULT.md の「決め」）。 */
var V103STEP = window.V103STEP || { err: null, errs: [], ver: "22.03-step", n: {} };
window.V103STEP = V103STEP;
(function () {
  "use strict";
  const W = window;
  if (W.__v103stepLogic) return;
  W.__v103stepLogic = 1;
  const V = V103STEP;
  V.n = V.n || {};
  // 切り替え（決め）。0 にすると、その直しを外す（直す前の動きに戻る）
  V.sw = Object.assign({ s631: 1, s649: 1, s650: "sel", s650aria: 1, s653: 1, s637: 1, s635: 1, s636: 1, s655: 1, s612: 1 }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const fn = (n) => { try { const f = W[n]; return typeof f === "function" ? f : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } }; // eslint-disable-line no-undef
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? o[k] : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const NF = (s) => String(s == null ? "" : s).normalize("NFKC");
  V.M = M; V.F = F; V.E = E; V.lang = lang;
  const userT = (t) => !!(t && (t.src === "upload" || t.src === "sample2"));
  const UNK = /^(?:不明|わからない|分からない|わかりません|分かりません|未確認|未定|記載なし|資料に記載なし|資料に記載がない|不明（資料に記載なし）|n\/a|unknown|—|-|ー|－)$/i;
  const UNKIN = /不明|わから(?:ない|ず)|分から(?:ない|ず)|わかりません|分かりません|記載(?:が|は)?(?:な|無)|未記載|未確認|資料に(?:な|無)/;
  function isUnk(v) {
    try { if (fn("v101isUnk")) return !!W.v101isUnk(v); } catch (e) { /* 下へ */ }
    const s = NF(v).replace(/[（(][^）)]*[）)]/g, "").replace(/[。．.\s]/g, "").trim();
    return !s || UNK.test(s);
  }
  V.isUnk = isUnk;
  // 包み（同じ包みを二度かけない・前の関数を控える）
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v103step) return false;
      const g = mk(o);
      g.__v103step = 1;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;

  /* ══════ 取り決め：STEP03 の項目の数・確かめ済みの数 ══════ */
  function step3raw() {
    let s = null;
    try { if (W.V100FLOW && typeof W.V100FLOW.step3 === "function") s = W.V100FLOW.step3(); } catch (e) { err("step3", e); s = null; }
    if (s && Array.isArray(s.it)) return { s, src: "V100FLOW.step3" };
    try { const R = W.RDX && typeof W.RDX.jnyNow === "function" ? W.RDX.jnyNow() : null; if (R && R.S && R.S[2] && Array.isArray(R.S[2].it)) return { s: R.S[2], src: "RDX.jnyNow" }; } catch (e) { err("jny3", e); }
    return null;
  }
  W.V103STEP03 = function () {
    try {
      const r = step3raw();
      if (!r) return { total: 0, done: 0, items: [], pct: 0, per: {}, chosen: [], src: "none" };
      const s = r.s;
      const items = s.it.map((x) => ({ t: String(x.t || ""), lb: String(x.lb || x.t || ""), ok: !!x.ok, cty: String(x.cty || ""), k: String(x.k || ""), at: String(x.at || "") }));
      const total = items.length, done = items.filter((x) => x.ok).length;
      const per = {};
      items.forEach((x) => { if (!x.cty) return; const p = per[x.cty] || (per[x.cty] = { total: 0, done: 0 }); p.total++; if (x.ok) p.done++; });
      const chosen = Array.isArray(s.chosen) ? s.chosen.slice() : Object.keys(per);
      return { total, done, items, pct: total ? Math.round((done / total) * 100) : 0, per, chosen, core: !!s.core, src: r.src };
    } catch (e) { err("V103STEP03", e); return { total: 0, done: 0, items: [], pct: 0, per: {}, chosen: [], src: "error" }; }
  };
  V.step3 = W.V103STEP03;

  /* ══════ No.649 バイヤー画面の準備点：規制は STEP 03 の項目の数で ══════ */
  // run.cty の国の n/m と、STEP 03 全体の n/m
  V.regLine = function (cty) {
    const S = W.V103STEP03();
    const p = cty && S.per[cty] ? S.per[cty] : null;
    const xc = S.items.find((x) => x.k === "xc");
    return { S, p, cty: cty || "", xc };
  };
  if (fn("v71obReadyHtml")) {
    wrap("v71obReadyHtml", (o) => function (run) {
      let h = o.apply(this, arguments);
      try {
        if (!V.sw.s649) return h;
        const R = V.regLine(run && run.cty);
        if (!R.S.total) return h;
        const S = R.S;
        const done = S.done >= S.total;
        const part = !done && S.done > 0;
        const lbl = M("規制調査", "Regulations", "法规调查", "Normativa");
        const whole = F(M("STEP 03 の確かめ {n}/{m}項目", "STEP 03 checks {n}/{m}", "STEP 03 确认 {n}/{m}项", "PASO 03: {n}/{m}"), { n: S.done, m: S.total });
        const one = R.p && R.cty ? F(M("（うち{c} {n}/{m}項目）", " ({c}: {n}/{m})", "（其中{c} {n}/{m}项）", " ({c}: {n}/{m})"), { c: R.cty, n: R.p.done, m: R.p.total }) : "";
        const st = done ? M("・済み", " — done", "・已完成", " — hecho") : part ? M("・途中", " — in progress", "・进行中", " — en curso") : M("・未確認", " — not checked", "・未确认", " — sin revisar");
        // 準備点（25点満点の内訳）の配点は、項目の数と分けて書く
        const pts = (h.match(/<span class="v71rd[^"]*">[^<]*(?:規制調査|Regulation|法规|Regula)[^<]*<small>\s*(\d+)\s*\/\s*(\d+)/) || []);
        const ptxt = pts[1] != null ? F(M("準備点 {a}点（配点{b}点）", "readiness {a} of {b} pts", "准备分 {a}分（满分{b}分）", "preparación {a} de {b} pts"), { a: pts[1], b: pts[2] }) : "";
        const tip = M("規制調査の数は、現在地バーの STEP 03・規制を調べる画面の「STEP 03 規制を確かめる」と同じ項目の数です。準備点は、貴社の準備（25点満点）のうち規制の配点です（項目の数ではありません）。",
          "The count is the same as STEP 03 in the journey bar and the regulation screen. Readiness points are the regulation share of the 25-point readiness score (not the number of items).",
          "项目数与进度条 STEP 03、法规画面的“STEP 03 确认法规”相同。准备分是25分准备度中法规的分值（不是项目数）。",
          "El número coincide con el PASO 03 de la barra y de la pantalla de normativa. Los puntos son la parte de normativa de los 25 puntos de preparación.");
        const span = `<span class="v71rd${done ? " ok" : ""}${part ? " v100f-part" : ""} v103s-reg" data-v103s-reg="${S.done}/${S.total}" title="${E(tip)}">${done ? "✓" : part ? "△" : "✕"} ${E(lbl)}：${E(whole)}${E(one)}${E(st)}${ptxt ? ` <small>${E(ptxt)}</small>` : ""}</span>`;
        const re = /<span class="v71rd[^"]*">[^<]*(?:規制調査|Regulation|法规|Regula)[^<]*(?:<small>[^<]*<\/small>)?[^<]*<\/span>/;
        if (re.test(String(h))) { h = String(h).replace(re, span); cnt("ready649"); }
      } catch (e) { err("ready649", e); }
      return h;
    });
  }

  /* ══════ No.650 バイヤー表：選んでいる間は行の順を動かさない・チェックに会社名 ══════ */
  V.ord = V.ord || {};
  V.held = V.held || {};
  const runKey = (run) => String((run && (run.id || run.at)) || "") + "|" + String((run && run.cty) || "") + "|" + String((run && run.bizNm) || "");
  V.runKey = runKey;
  if (fn("v71obTable")) {
    wrap("v71obTable", (o) => function (run) {
      const h = o.apply(this, arguments);
      try {
        if (!run || !Array.isArray(run.leads) || !run.leads.length) return h;
        const tpl = document.createElement("template");
        tpl.innerHTML = String(h || "");
        const tb = tpl.content.querySelector("table.v71tb tbody") || tpl.content.querySelector("tbody");
        if (!tb) return h;
        const rows = Array.from(tb.querySelectorAll(":scope > tr[data-v71row]"));
        if (!rows.length) return h;
        const ids = rows.map((r) => r.getAttribute("data-v71row"));
        const sel = (typeof V71OB !== "undefined" && V71OB && V71OB.sel) || {}; // eslint-disable-line no-undef
        const anySel = ids.some((id) => sel[id]);
        const k = runKey(run);
        const mode = V.sw.s650;
        const st = V.ord[k];
        let moved = false;
        if (mode && mode !== "off" && st && (anySel || mode === "always")) {
          const pos = new Map(st.map((id, i) => [id, i]));
          const order = rows.slice().sort((a, b) => {
            const ia = pos.has(a.getAttribute("data-v71row")) ? pos.get(a.getAttribute("data-v71row")) : 1e6 + ids.indexOf(a.getAttribute("data-v71row"));
            const ib = pos.has(b.getAttribute("data-v71row")) ? pos.get(b.getAttribute("data-v71row")) : 1e6 + ids.indexOf(b.getAttribute("data-v71row"));
            return ia - ib;
          });
          moved = order.some((r, i) => r !== rows[i]);
          if (moved) { order.forEach((r) => tb.appendChild(r)); cnt("hold650"); V.held[k] = Date.now(); }
          V.ord[k] = order.map((r) => r.getAttribute("data-v71row"));
        } else {
          V.ord[k] = ids.slice();
          if (!anySel) delete V.held[k];
        }
        // チェックの読み上げ名・選んだ行の印
        if (V.sw.s650aria) {
          Array.from(tb.querySelectorAll(":scope > tr[data-v71row]")).forEach((tr, i) => {
            const id = tr.getAttribute("data-v71row");
            const nmEl = tr.querySelector("td:nth-child(3) b") || tr.querySelector("b");
            const nm = String((nmEl && nmEl.textContent) || "").replace(/^\[見本\]\s*/, "").trim();
            const cb = tr.querySelector("input[type=checkbox][data-v71sel]");
            if (cb && nm) {
              const al = F(M("選ぶ：{n}（{i}行目）", "Select: {n} (row {i})", "选择：{n}（第{i}行）", "Elegir: {n} (fila {i})"), { n: nm, i: i + 1 });
              cb.setAttribute("aria-label", al); cb.setAttribute("title", al);
              cb.setAttribute("data-v103s-nm", nm);
            }
            tr.classList.toggle("v103s-on", !!sel[id]);
            if (sel[id]) tr.setAttribute("aria-selected", "true"); else tr.removeAttribute("aria-selected");
          });
        }
        // 順を止めているときは、そのことと「並べ替える」ボタンを出す（597 の並べ方は、押せばいつでも）
        if (V.held[k] && anySel) {
          const bar = tpl.content.querySelector(".v71bar");
          const p = document.createElement("p");
          p.className = "v103s-hold"; p.setAttribute("data-v103s-hold", "1"); p.setAttribute("role", "status"); p.setAttribute("data-noi18n", "1");
          p.innerHTML = `${E(M("相手を選んでいる間は、行の順を動かしません（公式サイトの確かめが終わっても、選んだ行と別の会社が入れ替わらないように）。", "While you are selecting, the row order stays fixed (so rows do not swap when the website checks finish).", "选择期间不改变行的顺序（官网确认完成后，所选行也不会与其他公司互换）。", "Mientras selecciona, el orden de las filas no cambia."))}<button type="button" class="btn g" data-v103s-resort="${E(k)}">${E(M("確かめた順に並べ替える", "Re-sort by verification", "按确认结果重新排序", "Reordenar por verificación"))}</button>`;
          if (bar && bar.parentNode) bar.parentNode.insertBefore(p, bar.nextSibling); else tpl.content.insertBefore(p, tpl.content.firstChild);
        }
        return tpl.innerHTML;
      } catch (e) { err("table650", e); return h; }
    });
  }
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v103s-resort]");
    if (!b) return;
    try { const k = b.getAttribute("data-v103s-resort"); delete V.ord[k]; delete V.held[k]; cnt("resort650"); if (fn("v71obPaint")) W.v71obPaint(); } catch (x) { err("resort", x); }
  }, false);

  /* ══════ No.653 ヒアリングの答えの登録先 ══════ */
  // 1箱（袋・パック）の中身の数：「1箱50枚入り」「50枚入」「1袋 20個入り」。パレット・ケース・カートン・コンテナの言葉が無いもの
  const PERPACK = /(?:^|[^\d])(?:1|一)\s*(?:箱|袋|パック|個装|包装|缶|本|セット)\s*(?:あたり|に|で|当たり)?\s*\d+(?:[.,]\d+)?\s*(?:枚|個|本|袋|粒|包|錠|足|組|セット|ml|mL|g)?\s*入|\d+(?:[.,]\d+)?\s*(?:枚|個|本|袋|粒|包|錠|足|組)\s*入り?/;
  const BIGPACK = /パレット|ﾊﾟﾚｯﾄ|コンテナ|ft|フィート|ケース|カートン|外装|段ボール|ctn|carton|pallet|container|case/i;
  function perPack(v) { const s = NF(v); return PERPACK.test(s) && !BIGPACK.test(s); }
  V.perPack = perPack;
  // 内容量（正味の量）：「内容量200g」「内容量：200g」「200g」「容量 500ml」
  const NETQ = /^(?:内容量|正味量|正味重量|内容|容量|入り数|入数|net\s*(?:weight|content|volume))\s*[:：]?\s*\d+(?:[.,]\d+)?\s*(?:g|kg|mg|ml|mL|l|L|リットル|グラム|枚|個|本|袋|粒|包|錠)(?:\s*入り?)?\s*$|^\d+(?:[.,]\d+)?\s*(?:g|kg|ml|mL|l|L)\s*$/i;
  function isNetQ(s) { return NETQ.test(NF(s).replace(/[（(][^）)]*[）)]/g, "").trim()); }
  V.isNetQ = isNetQ;
  const fillO = () => { try { return typeof FILL !== "undefined" ? FILL : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function lastAiLog(re) { const Fl = fillO(); if (!Fl || !Array.isArray(Fl.log)) return null; for (let i = Fl.log.length - 1; i >= 0 && i >= Fl.log.length - 6; i--) { const x = Fl.log[i]; if (x && x.who === "ai" && typeof x.html === "string" && re.test(x.html)) return x; } return null; }
  wrap("fillAnswer", (o) => function (v) {
    try {
      const Fl = fillO(), t = ten();
      const k = Fl && Fl.cur && !Fl.cur.x ? String(Fl.cur.k || "") : "";
      if (V.sw.s653 && t && k === "ctn" && perPack(v)) {
        // 1箱の中身の数は、パレット・コンテナ入数ではない → 入数として控え、パレット・コンテナ入数は未確認のまま次へ
        t.v103pack = { txt: String(v).trim().slice(0, 60), at: Date.now(), by: "hear" };
        cnt("perPack653");
        try { if (typeof fillSay === "function") fillSay("u", E(v)); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
        const nm = String((Fl.cur && Fl.cur.n) || "パレット・コンテナ入数").replace(/<[^>]+>/g, "");
        const msg = F(M("「{v}」は、1箱（1袋）の中身の数（入数）として控えました。{n}（1パレットに外装が何ケース載るか・コンテナに何パレット入るか）とは別の数なので、{n}には入れていません（未確認のまま）。分かったら、商品情報の画面から入れられます。",
          "“{v}” is kept as the quantity per box (pack). It is not the {n} (cases per pallet / pallets per container), so the {n} stays unconfirmed. You can enter it later on the product page.",
          "“{v}”已作为每盒（袋）的入数记录。它与{n}（每托盘装几箱・每集装箱装几托盘）不同，因此未填入{n}（仍为未确认）。之后可在商品信息画面填写。",
          "«{v}» se guarda como cantidad por caja. No es la {n} (cajas por palé / palés por contenedor), que queda sin confirmar."), { v: E(String(v).trim().slice(0, 40)), n: E(nm) });
        try { if (fn("saveTen")) W.saveTen(); } catch (e) { /* 無視 */ }
        if (fn("skipCurrent")) { W.skipCurrent(msg); return; }
      }
      if (V.sw.s653 && t && k === "compRows") {
        const parts = String(v).split(/[\n、,／\/]/).map((s) => s.trim()).filter(Boolean);
        const net = parts.filter(isNetQ);
        if (net.length) {
          t.v103netq = { txt: net.join("・").slice(0, 80), at: Date.now(), by: "hear" };
          cnt("netq653");
          const rest = parts.filter((s) => !isNetQ(s));
          if (!rest.length && V.__netAsk === String(t.uid || t.item || "") && fn("skipCurrent")) {
            // 2回続けて内容量だけ：材質・成分は未確認のまま次へ（同じ問いを繰り返さない）
            try { if (typeof fillSay === "function") fillSay("u", E(v)); } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
            V.__netAsk = "";
            try { if (fn("saveTen")) W.saveTen(); } catch (e) { /* 無視 */ }
            W.skipCurrent(F(M("「{v}」は内容量として控えました。原材料・成分（材質）は「未確認」のままにします（材質・成分の表は空のまま）。分かったら、商品情報の画面の ③ から入れられます。", "“{v}” is kept as the net content. Ingredients/materials stay unconfirmed; you can add them later on the product page (③).", "“{v}”已作为内容量记录。原材料・成分（材质）保持“未确认”，之后可在商品信息画面③中填写。", "«{v}» se guarda como contenido neto. Los ingredientes quedan sin confirmar."), { v: E(net.join("・")) }));
            return;
          }
          if (!rest.length) {
            V.__netAsk = String(t.uid || t.item || "");
            // 内容量だけの答え：材質・成分の表には入れず、もう一度、原材料・成分を聞く
            try { if (typeof fillSay === "function") { fillSay("u", E(v)); fillSay("ai", F(M("「{v}」は内容量として控えました（材質・成分の表には入れません）。続けて、原材料・成分（化粧品は全成分、工業部品は材質）を教えてください。分からなければ「わからない」で大丈夫です。", "“{v}” is kept as the net content (not put in the materials/ingredients table). Please tell me the ingredients or materials next. If you do not know, answer “I don't know”.", "“{v}”已作为内容量记录（不放入材质・成分表）。接下来请告诉我原材料・成分。不知道的话回答“不知道”即可。", "«{v}» se guarda como contenido neto. Indique ahora los ingredientes o materiales."), { v: E(net.join("・")) })); } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
            try { if (fn("saveTen")) W.saveTen(); } catch (e) { /* 無視 */ }
            try { if (fn("render")) W.render(); } catch (e) { /* 無視 */ }
            return;
          }
          const r = o.call(this, rest.join("／"));
          try { const x = lastAiLog(/を登録しました/); if (x && x.html.indexOf("v103s-netq") < 0) x.html += `<br><span class="v103s-netq">${F(M("「{v}」は内容量として控えました（材質・成分の表には入れていません）。", "“{v}” is kept as the net content (not in the materials table).", "“{v}”已作为内容量记录（未放入材质・成分表）。", "«{v}» se guarda como contenido neto."), { v: E(net.join("・")) })}</span>`; } catch (e) { /* 無視 */ }
          return r;
        }
      }
    } catch (e) { err("fa653", e); }
    return o.apply(this, arguments);
  });

  /* ══════ No.637 材質・素材表に「不明」の行を入れない ══════ */
  // 行が「不明」だけ：①「項目：不明」「項目は資料に記載がなく不明」 ②項目名だけで内容の欄が「—」「不明」
  function rowUnk(r) {
    if (!Array.isArray(r)) return null;
    const c = r.map((x) => NF(x == null ? "" : x).trim());
    const a = c[0] || "";
    const rest = c.slice(1).filter((x) => x && !/^[—\-ー－]+$/.test(x) && !isUnk(x));
    const dashOnly = c.slice(1).some((x) => /^[—\-ー－]+$/.test(x) || isUnk(x)) && !c.slice(1).some((x) => x && !/^[—\-ー－]+$/.test(x) && !isUnk(x));
    const m = a.match(/^(.{1,40}?)\s*[:：]\s*(.+)$/);
    if (m && !rest.length && (isUnk(m[2]) || (UNKIN.test(m[2]) && m[2].length <= 30))) return m[1].trim();
    if (!m && !rest.length && UNKIN.test(a) && /(?:は|が)?(?:資料に)?(?:記載|不明|わから|分から)/.test(a)) return a.replace(/\s*(?:は|が)?\s*(?:資料に)?(?:記載(?:が|は)?(?:な|無)く|記載なし)?\s*(?:、|。)?\s*(?:不明|わからない|分からない)\s*[。.]?$/, "").replace(/[のは]$/, "").trim() || a;
    if (a && dashOnly && rest.length === 0 && c.slice(1).some((x) => x)) return a.replace(/\s*[:：]\s*$/, "");
    if (a && c.length >= 2 && rest.length === 0 && isUnk(c[1]) && c[1]) return a;
    return null;
  }
  V.rowUnk = rowUnk;
  function compClean(t, by) {
    if (!V.sw.s637 || !t || !Array.isArray(t.compRows) || !t.compRows.length) return false;
    const keep = [], gone = [];
    t.compRows.forEach((r) => { const u = rowUnk(r); if (u) gone.push(u); else keep.push(r); });
    if (!gone.length) return false;
    // 全部が「不明」なら、空の表にせず「未確認」として控えるだけ（表は空＝未登録のまま）
    t.compRows = keep;
    const L = Array.isArray(t.v103compUnk) ? t.v103compUnk : [];
    gone.forEach((g) => { if (L.indexOf(g) < 0) L.push(g); });
    t.v103compUnk = L.slice(0, 20);
    t.v103compUnkAt = Date.now();
    // 「不明」と答えた事柄として控える（fact の担当の unkList が読む TEN.v101unk と同じ形：資料・文面でその事柄を断定しない）
    try {
      const U = Array.isArray(t.v101unk) ? t.v101unk : (t.v101unk = []);
      gone.forEach((g) => { if (!U.some((u) => u && String(u.q || "") === g)) U.push({ k: "compRows", q: g, n: g, a: "不明", at: Date.now(), by: "v103step" }); });
    } catch (e) { err("unk637", e); }
    cnt("compUnk637");
    V.lastComp = { at: Date.now(), gone, by };
    return true;
  }
  V.compClean = compClean;
  wrap("applyAnswer", (o) => function (t, k) {
    const r = o.apply(this, arguments);
    try { if (r && t && k === "compRows") compClean(t, "hear"); } catch (e) { err("aa637", e); }
    return r;
  });

  /* ══════ No.635 写真を後から足しても、同じ商品を2つに分けない ══════ */
  const nk = (s) => NF(s).replace(/[\s　・･\-－_]+/g, "").toLowerCase();
  V.nk = nk;
  function sameCo(a, b) { const x = NF(a && a.co).trim(), y = NF(b && b.co).trim(); return !x || !y || x === y; }
  function mergeTwin(keep, dup) {
    try { if (fn("mergeTen")) W.mergeTen(keep, dup); } catch (e) { err("merge", e); }
    // 写真・ロゴ（営業資料の枠）は、もとの商品にまとめる
    try {
      const A = dup.assets;
      if (A && typeof A === "object") {
        const K = (keep.assets = keep.assets && typeof keep.assets === "object" ? keep.assets : { logo: null, ph: [] });
        K.ph = Array.isArray(K.ph) ? K.ph : [];
        if (A.logo && !(K.logo && (K.logo.b64 || K.logo.hid))) K.logo = A.logo;
        const max = typeof DK_NPH !== "undefined" ? DK_NPH : 10; // eslint-disable-line no-undef
        (Array.isArray(A.ph) ? A.ph : []).forEach((p) => {
          if (!p) return;
          const sig = String(p.name || "") + "|" + String((p.b64 || "").length);
          if (K.ph.some((q) => q && String(q.name || "") + "|" + String((q.b64 || "").length) === sig)) return;
          const i = K.ph.findIndex((q) => !q || !(q.b64 || q.hid));
          if (i >= 0) K.ph[i] = p; else if (K.ph.length < max) K.ph.push(p);
        });
      }
    } catch (e) { err("assets", e); }
    // 読んだ資料の名前（出どころ）
    try {
      const f1 = String(keep.file || ""), f2 = String(dup.file || "");
      if (f2 && f1.indexOf(f2) < 0) keep.v103files = Array.from(new Set((keep.v103files || []).concat([f2]))).slice(0, 20);
    } catch (e) { /* 無視 */ }
    keep.at = Date.now();
  }
  function twinSweep() {
    if (!V.sw.s635) return null;
    const L = tens();
    if (L.length < 2) return null;
    const now = Date.now();
    // いちばん新しく足された商品（2分以内）が、同じ会社の前からある商品と同じ名前（空白・全角半角だけの違い）なら、まとめる
    const fresh = L.filter((t) => t && String(t.item || "").trim() && now - (+t.at || +t._born || 0) < 120000 && !t.v103twinOk);
    for (const d of fresh) {
      const key = nk(d.item);
      if (!key) continue;
      // まとめ先：同じ名前・同じ会社の、前からある商品のうち、中身（価格表・成分・項目）のいちばん多いもの（写真だけの商品には寄せない）
      const rich = (x) => (Array.isArray(x.priceRows) && x.priceRows.length ? 8 : 0) + (Array.isArray(x.compRows) && x.compRows.length ? 4 : 0) + (Array.isArray(x.dimRows) && x.dimRows.length ? 2 : 0) + ["hs", "moq", "origin", "itemEn", "sku", "cert", "shelf"].filter((f) => String(x[f] || "").trim()).length * 0.1;
      const cands = L.filter((x) => x && x !== d && x.item && nk(x.item) === key && sameCo(x, d) && (+x.at || 0) <= (+d.at || 0) && !x.v92dsid);
      cands.sort((a, b) => (rich(b) - rich(a)) || ((+a.at || 0) - (+b.at || 0)));
      let k2 = cands[0];
      if (!k2) continue;
      // 新しい方が中身が多い（写真を先に・資料をあとから足した）ときは、新しい方にまとめる
      let dd = d;
      if (rich(d) > rich(k2)) { dd = k2; k2 = d; }
      // 見本（完成形）の商品どうしは触らない
      if (!userT(dd) && !userT(k2)) continue;
      const wasCur = ten() === dd;
      mergeTwin(k2, dd);
      const i = L.indexOf(dd);
      if (i >= 0) {
        try { if (fn("v17TombAdd") && fn("v17TenSig")) W.v17TombAdd("ten", W.v17TenSig(dd)); } catch (e) { /* 無視 */ }
        L.splice(i, 1);
        try {
          /* eslint-disable no-undef, no-global-assign */
          if (wasCur) { const j = L.indexOf(k2); if (j >= 0) { TIDX = j; TEN = k2; } }
          else { const j = L.indexOf(TEN); if (j >= 0) TIDX = j; }
          /* eslint-enable no-undef, no-global-assign */
        } catch (e) { err("cur", e); }
      }
      cnt("twin635");
      V.lastTwin = { at: Date.now(), keep: String(k2.item), dup: String(dd.item) };
      try { if (fn("syncTenant")) W.syncTenant(); } catch (e) { /* 無視 */ }
      try { const s = W.saveTen; if (typeof s === "function") s(); } catch (e) { /* 無視 */ }
      try { if (fn("toast")) W.toast(F(M("「{a}」は登録済みの「{b}」と同じ商品なので、写真・資料を「{b}」にまとめました（商品を分けません）", "“{a}” is the same product as “{b}”, so the photos/files were added to “{b}”."), { a: dd.item, b: k2.item })); } catch (e) { /* 無視 */ }
      return V.lastTwin;
    }
    return null;
  }
  V.twinSweep = twinSweep;
  // 保存の前に：No.637 材質・素材表の「不明」の行を外す → No.635 同じ商品の2つ目をまとめる（包みは1つ）
  wrap("saveTen", (o) => function () {
    try { const t = ten(); if (t && userT(t)) compClean(t, "save"); } catch (e) { err("save637", e); }
    try { if (!V.__twinBusy) { V.__twinBusy = 1; try { twinSweep(); } finally { V.__twinBusy = 0; } } } catch (e) { err("twin", e); }
    return o.apply(this, arguments);
  });

  /* ══════ No.655 AI が埋めた欄の「確かめた」：1回で反映 ══════ */
  try {
    if (typeof V84CF !== "undefined" && V84CF && V84CF.acts && typeof V84CF.acts["conf.ok"] === "function" && !V84CF.acts["conf.ok"].__v103step) { // eslint-disable-line no-undef
      const o = V84CF.acts["conf.ok"]; // eslint-disable-line no-undef
      const g = function (el, ev) {
        if (!V.sw.s655) return o.apply(this, arguments);
        let a = null; try { a = fn("v84cfArg") ? W.v84cfArg(el) : null; } catch (e) { a = null; }
        // 連打（同じ欄を 700ms 以内）は1回に数える
        const key = a && a.t ? (String(a.t.uid || a.t.item || "") + "|" + a.k) : "";
        if (key && V.__cfLast && V.__cfLast.k === key && Date.now() - V.__cfLast.at < 700) { cnt("cfDouble"); return; }
        V.__cfLast = { k: key, at: Date.now() };
        const r = o.apply(this, arguments);
        try {
          if (a && a.t && a.k && fn("v84cfState") && fn("v84cfGet")) {
            let st = W.v84cfState(a.t, a.k);
            if (st !== "ok") {
              // 1回目で印が付かなかった（値の控え〔fp〕が、表示のあとに直された値と合わない など）→ いまの値で確かめた印を付け直す
              const m = W.v84cfGet(a.t, a.k);
              if (m) {
                if (m.by === "chg" && m.was) { /* 値が変わった欄：確かめた印は、いまの値に付ける */ }
                m.ok = { by: fn("v84cfMe") ? W.v84cfMe() : "", at: Date.now(), how: "ok" };
                if (m.by === "chg") m.by = "v103ok";
                try { m.fp = W.v84cfFp(a.t, a.k); } catch (e) { /* 無視 */ }
                try { if (fn("v84cfSaveT")) W.v84cfSaveT(a.t); } catch (e) { /* 無視 */ }
                cnt("cfRetry655");
                st = W.v84cfState(a.t, a.k);
                try { if (fn("v84cfToast")) W.v84cfToast(M("確かめた印を付けました", "Marked as confirmed")); } catch (e) { /* 無視 */ }
                try { if (fn("render")) W.render(); } catch (e) { /* 無視 */ }
              }
            }
            V.lastCf = { k: a.k, st, at: Date.now() };
          }
        } catch (e) { err("cf655", e); }
        return r;
      };
      g.__v103step = 1;
      V84CF.acts["conf.ok"] = g; // eslint-disable-line no-undef
    }
  } catch (e) { err("cfwrap", e); }
})();
