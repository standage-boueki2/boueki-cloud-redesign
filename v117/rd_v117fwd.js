/* 貿易クラウドAI商社マン 22.17 fwd（画面）：No.779 の切り替えの札・No.744 の文（物流会社のホーム・受信箱）
   No.779：<html> に v117f-779 を付け外しする（形は rd_v117fwd.css）。
   No.625（22.06 の決め）の守り：<html> に v117f-625 を付け外しする（22.06 が隠した所〔data-v106h〕を、22.03 zs の畳みの印＋22.07 zu の「畳んだ文を見せる」で出さない・rd_v117fwd.css）。
   No.744：物流会社のホームで、タイルの AI自動回答率は直近30日の依頼が 0件のとき全期間の数（例 64%＝21/33件・22.10 V110FWD.autoLine）を出すのに、
     同じ画面の「次にできること」の箱（22.01 rd_v101fwd paintNextBox）の見出しが「AI自動回答率：直近30日の依頼はまだありません」、
     数え方の段が「（率は出しません）」、22.03 の段（.v103fcnt）が「直近30日に受けた依頼 0件のうち…0件で数えています」と、
     タイルと違う期間で書いていた＝数と文の母数が食い違う（原因：22.10 がタイルだけを全期間に変え、箱の文は 22.01 の決め〔30日〕のまま）。
     直し：直近30日の依頼が 0件のとき（V110FWD.autoLine が数を返すときだけ）、見出し・数え方・.v103fcnt・6ステップの説明・受信箱の内訳の説明を、
           タイルと同じ全期間の数で「どの期間の数か」を1行で書く。22.13 の「AI の自動回答」の数（v101fAutoRate＝全期間）にも「全期間」と書く。
           直近30日に依頼があるとき（タイルが直近30日の数）は、22.13 の段に「全期間」と足すだけで、ほかは今のまま。
     書き換えた所は元の文を覚えておき、切り替え（sw=false・set("per", false)）で元に戻す。データは変えない。
   いつ動くか：描き直しの後（RDX.after）と、物流会社の画面の描き直し（v101fRepaint）の後に1回。見張りは作らない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V117FWD;
  if (!V || V.__v117fwdR) return;
  V.__v117fwdR = 1;
  const err = V._err || (() => {}), cnt = V._cnt || (() => {}), on = V.on, M = V.M;
  const safe = (f, d, w) => { try { return f(); } catch (e) { err(w || "rd", e); return d; } };
  const isFwd = () => safe(() => (typeof FWDON !== "undefined" && !!FWDON) || (typeof SES !== "undefined" && !!SES && SES.role === "fwd"), false, "isFwd"); // eslint-disable-line no-undef
  const tog = (c, v) => { if (H.classList.contains(c) !== !!v) H.classList.toggle(c, !!v); };

  /* ── 書き換え（元に戻せるように元の文を覚える） ── */
  const ORIG = "__v117o";
  function setTxt(el, t) {
    if (!el || el.textContent === t) return false;
    if (!el.hasAttribute("data-v117f744")) { el[ORIG] = el.textContent; el.setAttribute("data-v117f744", "t"); }
    el.textContent = t;
    cnt("744txt");
    return true;
  }
  function setAt(el, a, t) {
    if (!el || el.getAttribute(a) === t) return false;
    const k = ORIG + a;
    if (el[k] == null) el[k] = el.getAttribute(a);
    el.setAttribute("data-v117f744a", ((el.getAttribute("data-v117f744a") || "").split(" ").filter((x) => x && x !== a).concat([a])).join(" "));
    el.setAttribute(a, t);
    cnt("744at");
    return true;
  }
  function restore() {
    D.querySelectorAll('[data-rdsix="1"] .rd-sxn').forEach((el) => { if (TD && el.__v117t) { const v = TD.get.call(el); if (v.indexOf(TALL) >= 0) TD.set.call(el, v.replace(TALL, T30)); } });
    D.querySelectorAll("[data-v117f744]").forEach((el) => { if (el[ORIG] != null) el.textContent = el[ORIG]; el[ORIG] = null; el.removeAttribute("data-v117f744"); });
    D.querySelectorAll("[data-v117f744a]").forEach((el) => { (el.getAttribute("data-v117f744a") || "").split(" ").filter(Boolean).forEach((a) => { const k = ORIG + a; if (el[k] != null) el.setAttribute(a, el[k]); el[k] = null; }); el.removeAttribute("data-v117f744a"); });
  }

  const T30 = "上の「AI自動回答率」は直近30日に受けた依頼の数え方です。", TALL = "上の「AI自動回答率」は、直近30日の依頼が無いため、全期間に受けた依頼の数え方です。";
  function fixTitle(v) { const s = String(v == null ? "" : v); if (!on("per") || s.indexOf(T30) < 0 || !V.autoLine()) return s; return s.replace(T30, TALL); }
  const TD = safe(() => Object.getOwnPropertyDescriptor(HTMLElement.prototype, "title"), null, "td");
  function guardTitle(el) {
    if (!TD || el.__v117t) return;
    el.__v117t = 1;
    try {
      Object.defineProperty(el, "title", { configurable: true, enumerable: true,
        get() { return TD.get.call(this); },
        set(v) { const t = fixTitle(v); if (TD.get.call(this) !== t) TD.set.call(this, t); } });
    } catch (e) { err("guard", e); }
  }
  /* ── No.744：ホームの箱と段 ── */
  function fix744(w) {
    const L = V.autoLine();
    /* 22.13「AI の自動回答」の数（全期間の v101fAutoRate）：期間を書く（30日に依頼があってもなくても） */
    w.querySelectorAll("section.v113f-auto > p.v113f-num").forEach((p) => {
      const s = p[ORIG] != null ? p[ORIG] : p.textContent || "";
      let t = s;
      t = t.replace(/（そのまま出せる見積 (\d+)／受信 (\d+)件）$/, "（全期間・そのまま出せる見積 $1／受信 $2件）")
        .replace(/ \((\d+) ready-to-send quotes \/ (\d+) received\)$/, " (all time: $1 ready-to-send quotes / $2 received)")
        .replace(/（可直接发出的报价 (\d+)／收到 (\d+) 件）$/, "（全期间・可直接发出的报价 $1／收到 $2 件）")
        .replace(/ \((\d+) listas \/ (\d+) recibidas\)$/, " (todo el periodo: $1 listas / $2 recibidas)");
      if (t !== s) setTxt(p, t);
    });
    if (!L) return;
    const A = L.all, rate = L.rate;
    const box = w.querySelector("section.v101fnext");
    if (box) {
      const h = box.querySelector(":scope > h3");
      if (h) {
        const s = h[ORIG] != null ? h[ORIG] : h.textContent || "";
        if (/^AI自動回答率：直近30日の依頼はまだありません|^AI auto-answer rate: no requests in the last 30 days/.test(s)) {
          setTxt(h, M(`AI自動回答率 ${rate}%（全期間・そのまま出せる ${A.clean} / ${A.recv}件。直近30日の依頼は 0件）：受信箱の依頼について、次にできること`,
            `AI auto-answer rate ${rate}% (all time: ${A.clean}/${A.recv} usable as is; no requests in the last 30 days): what to do with the requests in your inbox`,
            `AI 自动回复率 ${rate}%（全期间・可直接发出 ${A.clean} / ${A.recv} 件。近30天无请求）：收件箱中的请求，接下来可以做的事`,
            `Tasa de respuesta automática ${rate}% (todo el periodo: ${A.clean}/${A.recv} listas; sin solicitudes en 30 días): qué hacer con las solicitudes`));
        }
      }
      box.querySelectorAll(":scope > p").forEach((p) => {
        const s = p[ORIG] != null ? p[ORIG] : p.textContent || "";
        let t = s;
        if (/^数え方：直近30日（[^）]*）に受けた依頼はまだありません（率は出しません）。/.test(s)) {
          t = s.replace(/^数え方：直近30日（([^）]*)）に受けた依頼はまだありません（率は出しません）。全期間（受信箱の全部 (\d+)件）では そのまま出せる (\d+)件(（\d+%）)?。/,
            (m0, span, n, c, r) => `数え方：直近30日（${span}）に受けた依頼が無いため、上のタイルと見出しの率は全期間（受信箱の全部 ${n}件）で数えています＝そのまま出せる ${c}件${r || ""}。`);
        } else if (/^Counted over the last 30 days \([^)]*\): 0 requests, 0 ready as is\./.test(s)) {
          t = s.replace(/^Counted over the last 30 days \(([^)]*)\): 0 requests, 0 ready as is\. All time: (\d+) \/ (\d+)\./,
            (m0, span, c, n) => `No requests in the last 30 days (${span}), so the rate above is counted over all time: ${c} / ${n} usable as is.`);
        }
        if (t !== s) setTxt(p, t);
      });
      const cn = box.querySelector(":scope > p.v103fcnt");
      if (cn) {
        const s = cn[ORIG] != null ? cn[ORIG] : cn.textContent || "";
        const t = s.replace(/上のタイルの AI自動回答率は、直近30日に受けた依頼 0件のうち「そのまま出せる」0件で数えています。$/, `上のタイルの AI自動回答率は、直近30日の依頼が無いため、全期間に受けた依頼 ${A.recv}件のうち「そのまま出せる」${A.clean}件で数えています。`)
          .replace(/the AI auto-answer rate = last 30 days, usable as is \(0\/0\)\.$/, `the AI auto-answer rate = all time (no requests in the last 30 days), usable as is (${A.clean}/${A.recv}).`);
        if (t !== s) setTxt(cn, t);
      }
    }
    /* 6ステップ「2. 見積対応」の説明（title）：22.03 が描き直しのたびに「直近30日」の文に戻すので、取り合わないよう、
       その要素の title の書き込みの時に直した文にする（同じ文なら書かない＝変化が起きない） */
    const sx = w.querySelector('[data-rdsix="1"] .rd-sxn');
    if (sx) { guardTitle(sx); if (sx.title) { const t = fixTitle(sx.title); if (t !== sx.title) { sx.title = t; cnt("744title"); } } }
    /* 受信箱の「数字の内訳」（data-kq） */
    w.querySelectorAll("[data-kq]").forEach((b) => {
      const s = b.getAttribute("data-kq") || "";
      const t = s.replace("（全期間。ホームの AI自動回答率は直近30日の数です）", "（全期間。ホームの AI自動回答率も、直近30日の依頼が無いため全期間の数です）");
      if (t !== s) setAt(b, "data-kq", t);
    });
  }

  let LASTON = null;
  function paint() {
    const o779 = on("h3");
    tog("v117f-779", o779);
    tog("v117f-625", on("hide"));
    const o = on("per");
    if (LASTON === true && !o) safe(restore, null, "restore");
    LASTON = o;
    if (!o || !isFwd()) return;
    const w = D.getElementById("well");
    if (!w) return;
    safe(() => fix744(w), null, "744");
  }
  V.paint = paint;
  V._onApply(() => { safe(paint, null, "apply"); if (!on("per")) safe(restore, null, "restore2"); });

  function hook() {
    const r = W.RDX;
    if (!r || typeof r.after !== "function") { setTimeout(hook, 1000); return; } /* 1秒より細かい見張りは作らない */
    if (!r.after.__v117fwd) {
      const old = r.after;
      const f = function () { const x = old.apply(this, arguments); safe(paint, null, "after"); return x; };
      f.__v117fwd = 1;
      r.after = f;
    }
    const rp = W.v101fRepaint;
    if (typeof rp === "function" && !rp.__v117fwdRd) {
      const g = function () { const x = rp.apply(this, arguments); safe(paint, null, "rp"); return x; };
      g.__v117fwdRd = 1;
      W.v101fRepaint = g;
    }
  }
  tog("v117f-779", on("h3"));
  tog("v117f-625", on("hide"));
  hook();
})();
