/* 22.02 data：刷新版の見せ方。中身は logic_v2202data.js（window.V102DATA）
   No.571 商品情報を登録：新しい商品の資料をどこに入れるか、1つに分かる形に
     症状：上の「① 商品の資料をアップロード」（rd の #rddrop）は、表示中の商品の「読み取り結果」と並ぶので、表示中の商品に資料を足す欄に見える。
           実際は下の「＋ 新しい商品を登録する」（アプリの #drop）と同じ入口で、入れると新しい商品として追加される（11/22 確かめ）。
     直し：表示中の商品があるとき、上の欄の見出しを「① 新しい商品の資料を入れる」にし、「入れた資料は新しい商品として追加します（表示中の商品には
           足しません）。下の『＋ 新しい商品を登録する』と同じ入口です」と書く。真ん中の欄は「表示中の商品の読み取り結果（商品名）」に。
           下の欄の見出しの横にも「上の ① と同じ入口」と書く。入口（押す・ドロップ）の働きは変えない（機能を欠かさない）。
   No.573 ホームの目標の帯「いま『〇〇』」も、現在地のバーと同じステップの名前に（道筋の「いまここ」と同じ数え方）。
   インラインの onclick・style は使わない（CSP）。新しい文言は日・英・中・西（data-noi18n）。 */
(function () {
  "use strict";
  const RD = window.RDX;
  const V = window.V102DATA;
  if (!RD || !V || window.__v102dataRd) return;
  window.__v102dataRd = 1;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const M = V.M, F = V.F, E = V.E;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };

  /* ══════ No.571 ══════ */
  function paintUp() {
    try {
      if (curKey() !== "up") return;
      const T = ten();
      const dz = $("#rddrop");
      if (!dz || !T || !T.item) return;
      const card = dz.closest("section");
      const box = dz.closest("[data-rdprod]");
      if (!card || !box) return;
      // 「既存の商品は表示していません」の形（新しい商品だけの画面）は、上の欄が唯一の入口なので変えない
      const mid = $$("section", box)[1];
      const midH = mid ? $(".rd-ch h2", mid) : null;
      if (midH && !/読み取り結果/.test(midH.textContent || "")) return;
      const h2 = $(".rd-ch h2", card);
      const t1 = M("新しい商品の資料を入れる", "Add files for a new product", "放入新商品的资料", "Añadir archivos de un producto nuevo");
      if (h2 && h2.textContent !== t1) { h2.textContent = t1; h2.setAttribute("data-noi18n", ""); h2.setAttribute("data-v102up", "h"); }
      const note = $("p.rd-note", card);
      const t2 = M("ここに入れた資料は、新しい商品として追加します（表示中の商品には足しません）。下の「＋ 新しい商品を登録する」と同じ入口です。複数のファイルを一度に入れても、1つの商品にまとめます。",
        "Files added here are registered as a new product (not added to the product shown now). This is the same entry as “+ Register a new product” below. Several files at once are combined into one product.",
        "放在这里的资料会作为新商品登记（不会追加到当前显示的商品）。与下方「＋ 登记新商品」是同一个入口。一次放入多个文件也会合并为一个商品。",
        "Los archivos que añada aquí se registran como un producto nuevo (no se añaden al producto mostrado). Es la misma entrada que «+ Registrar un producto nuevo» abajo. Varios archivos a la vez se combinan en un producto.");
      if (note && note.textContent !== t2) { note.textContent = t2; note.setAttribute("data-noi18n", ""); note.setAttribute("data-v102up", "n"); }
      if (dz.getAttribute("aria-label") !== t1) { dz.setAttribute("aria-label", t1); dz.setAttribute("role", "button"); dz.setAttribute("tabindex", "0"); }
      if (midH) {
        const t3 = F(M("表示中の商品の読み取り結果（{n}）", "Read results of the product shown ({n})", "当前商品的读取结果（{n}）", "Resultados del producto mostrado ({n})"), { n: String(T.item) });
        if (midH.textContent !== t3) { midH.textContent = t3; midH.setAttribute("data-noi18n", ""); midH.setAttribute("data-v102up", "m"); midH.classList.add("v102up-mid"); }
      }
      // 下の「＋ 新しい商品を登録する」の見出し
      const low = $$("#well h2, #well h3, #well h4, #well b, #well summary").find((x) => !x.closest("[data-rdprod]") && /^＋\s*新しい商品を登録する/.test((x.textContent || "").trim()));
      if (low && !low.parentNode.querySelector("[data-v102up=low]")) {
        const s = document.createElement("small");
        s.className = "v102up-low";
        s.setAttribute("data-v102up", "low");
        s.setAttribute("data-noi18n", "");
        s.textContent = M("（上の「① 新しい商品の資料を入れる」と同じ入口です）", "(same entry as “① Add files for a new product” above)", "（与上方「① 放入新商品的资料」是同一个入口）", "(misma entrada que «① Añadir archivos de un producto nuevo» arriba)");
        low.insertAdjacentElement("afterend", s);
      }
    } catch (e) { err("571", e); }
  }
  V.paintUp = paintUp;

  /* ══════ No.573 ホームの目標の帯「いま『〇〇』」 ══════ */
  function paintStrip() {
    try {
      const R = V.jny && V.jny();
      if (!R || !R.S || !R.S[R.now]) return;
      const nm = "STEP " + String(R.S[R.now].no).padStart(2, "0") + " " + R.S[R.now].nm;
      $$(".k-rm88g .k-rm88t span").forEach((sp) => {
        const t = sp.textContent || "";
        if (t.indexOf("いま「" + nm + "」") >= 0) return;
        const nx = t.replace(/いま「[^」]*」/, "いま「" + nm + "」");
        if (nx !== t) {
          // 文字だけ差し替える（札〔em〕は残す）
          Array.from(sp.childNodes).forEach((n) => { if (n.nodeType === 3 && /いま「[^」]*」/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/いま「[^」]*」/, "いま「" + nm + "」"); });
          sp.setAttribute("data-v102now", "1");
        }
      });
    } catch (e) { err("573 strip", e); }
  }
  V.paintStrip = paintStrip;

  function paint() { paintUp(); paintStrip(); }
  try {
    if (typeof RD.after === "function" && !RD.after.__v102data) {
      const a0 = RD.after;
      RD.after = function () { const r = a0.apply(this, arguments); try { paint(); setTimeout(paint, 60); } catch (e) { err("after", e); } return r; };
      RD.after.__v102data = 1;
    }
  } catch (e) { err("after wrap", e); }
  try {
    let tm = 0;
    const kick = () => { clearTimeout(tm); tm = setTimeout(paint, 40); };
    const watch = () => { const w = document.getElementById("well") || document.body; new MutationObserver((ms) => { if (ms.some((m) => !(m.target && m.target.closest && m.target.closest("[data-v102up]")))) kick(); }).observe(w, { childList: true, subtree: true }); return true; };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
  } catch (e) { err("watch", e); }
})();
