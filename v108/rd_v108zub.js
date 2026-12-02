/* 22.08 zub：画面の部品（2026-12-02）
   ① 商品情報の「AIはこの資料をこう理解しました」（アプリのまとめ＝buildSummary の決まった文）の段落に印（data-v108zubs）を付ける。
      消すかどうかは辞書（logic_v2208zub.js の i807〜i812＝エンジンの sel・drop）が決める＝英語などの画面・V107ZU.sw=false では消えない。
      段落は「<br><br>」で区切られている。印を付けるのは決まった文の型だけ（見本の商品の手書きのまとめ・AI の気づき・HS の推定／未登録・足りない項目・完了の文には付けない）。
   ② 切り替え：window.V108ZUB.sw = false で 22.08 zub の全部（辞書の行・22.07 の行に変えた所・印）を外して直す前（22.07.1）に戻す。true で戻す。
   前の関数（vItem）は包むだけ（二重に包まない印 __v108zub）。window.V108ZUB.err に最後のエラー。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  if (W.__v108zubjs) return;
  W.__v108zubjs = 1;
  const pre = W.V108ZUB;
  const API = (W.V108ZUB = { ver: "22.08 zub", sw: !(pre === false || (pre && pre.sw === false)), err: null, n: { mark: 0, toggle: 0 } });
  const err = (w, e) => { API.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  function lang() { try { const s = DOC.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  const on = () => API.sw !== false && lang() === "ja";

  /* ① まとめの段落に印 */
  const strip = (h) => String(h || "").replace(/<[^>]+>/g, "").replace(/\{([^{}]+)\}/g, "$1").replace(/\s+/g, " ").trim();
  const KIND = [
    ["str", /^資料から強みを\d+点読み取りました。.*AIはここを引用して商談準備の答えを作ります。$/],
    ["price", /^価格表は\d+行を取り込みました。 ?数量帯があるので、「その数量ならいくら」を即答できます。$/],
    ["price0", /^価格表は\d+行を取り込みました。 ?数量帯があるとさらに精度が上がります。$/],
    ["dim", /^寸法・重量は\d+行。 ?これで運賃の見積依頼と梱包明細の自動作成ができます。$/],
    ["comp", /^[^。]{1,30}は\d+項目。 ?各国の規制に通るかどうかの判定に使います。$/],
    ["hs", /^HSコードは[^。]{1,24}。 ?関税率と必要書類がここから決まります。$/]
  ];
  function mark(s) {
    if (typeof s !== "string" || s.indexOf("data-v108zubs") >= 0) return s;
    const P = s.split("<br><br>");
    if (P.length < 2) return s;
    let n = 0;
    const out = P.map((p, i) => {
      const t = strip(p); const k = KIND.find(([, re]) => re.test(t));
      if (!k || i === P.length - 1) return p + (i < P.length - 1 ? "<br><br>" : "");
      n++; return '<span data-v108zubs="' + k[0] + '">' + p + "<br><br></span>";
    });
    if (!n) return s;
    API.n.mark += n;
    return out.join("");
  }
  API.mark = mark;
  try {
    if (typeof vItem === "function" && !vItem.__v108zub) { // eslint-disable-line no-undef
      const __vi108 = vItem; // eslint-disable-line no-undef
      const wrap = function () {
        let s0 = null;
        try {
          if (on() && typeof D !== "undefined" && D && typeof D.itemSummary === "string") { // eslint-disable-line no-undef
            const s1 = mark(D.itemSummary); // eslint-disable-line no-undef
            if (s1 !== D.itemSummary) { s0 = D.itemSummary; D.itemSummary = s1; } // eslint-disable-line no-undef
          }
        } catch (e) { err("mark", e); }
        try { return __vi108.apply(this, arguments); }
        finally { if (s0 !== null) try { D.itemSummary = s0; } catch (e) { /* 無視 */ } } // eslint-disable-line no-undef
      };
      wrap.__v108zub = 1;
      vItem = wrap; // eslint-disable-line no-global-assign, no-undef
    }
  } catch (e) { err("wrap", e); }

  /* ② 切り替え（0.7秒ごとに見る） */
  let last = API.sw;
  function rerender() { try { if (typeof render === "function") render(); } catch (e) { err("render", e); } } // eslint-disable-line no-undef
  setInterval(() => {
    try {
      if (API.sw === last) return;
      last = API.sw; API.n.toggle++;
      const X = W.V108ZUB_DICT;
      if (X) { if (API.sw === false) X.off(); else X.on(); }
      const Z = W.V107ZU;
      if (Z && Z.restore && Z.run) { Z.restore(); rerender(); Z.run(); } else rerender();
    } catch (e) { err("sw", e); }
  }, 700);
})();
