/* 22.31 */
(function () {
  "use strict";
  const W = window, Dc = document, V = W.V130PRIO;
  if (!V || typeof V !== "object" || V.__rd) return;
  V.__rd = 1;
  const err = V._err, on = V.on;
  const vis = (e) => !!(e && e.getClientRects().length);
  const nz = (s) => String(s || "").normalize("NFKC").replace(/[\s　]+/g, "").replace(/[（(〔].*$/, "");
  function one() {
    const b = Dc.querySelector("#well .v110m-bar"), o = b && b.querySelector(".v110m-one"); if (!b) return;
    const band = Dc.querySelector("#rdjny .v118jb"), chips = vis(band) ? Array.from(band.querySelectorAll(".v118jb-c:not(.v118jb-more), .v118jb-go")) : [];
    const f = b.__first || b.__v130f, t = nz(f && f.label);
    const dup = on("one") && t && chips.some((c) => { const x = nz(c.title || c.textContent), y = nz(c.textContent); return (x.length > 3 && (t.indexOf(x) === 0 || x.indexOf(t) === 0)) || (y.length > 3 && t.indexOf(y) === 0); });
    if (dup && o) { b.__v130f = b.__first; o.remove(); V._cnt("one"); }
    else if (!dup && !o && b.__v130f && b.__first === b.__v130f) { b.__v130f = null; b.__sig = ""; try { W.V110MUST.bar(); } catch (e) { err("bar", e); } }
  }
  function empty() {
    const w = Dc.getElementById("well"); if (!w) return;
    if (!V.isReg() && !w.querySelector(".v130-none")) return;
    Array.from(w.querySelectorAll("h3")).forEach((h) => {
      if (!/^(出荷の進み具合|Shipping progress|出货进度|Progreso del envío)/.test((h.textContent || "").trim())) return;
      const box = h.closest(".card, section, .blk, .panel") || h.parentElement; if (!box || box === w) return;
      const rows = Array.from(box.querySelectorAll("tbody tr")).filter((r) => r.querySelectorAll("td").length > 1);
      const btn = Array.from(box.querySelectorAll("button, a[href], input, select")).filter((x) => vis(x) && !x.closest("h3") && !/^\?$|全部の列|all columns|全部列|todas las columnas/i.test((x.textContent || "").trim()));
      const hide = on("empty") && V.isReg() && !rows.length && !btn.length;
      box.classList.toggle("v130-none", hide); if (hide) V._cnt("empty");
    });
  }
  V.isReg = function () { try { return W.RDX && typeof W.RDX.curKey === "function" ? W.RDX.curKey() === "ops:reg" : /規制を調べる/.test((Dc.querySelector("#well h2, #well h1") || {}).textContent || ""); } catch (e) { return false; } };
  function none() {
    if (!on("none") || !V.isReg()) return;
    const S = Array.from(Dc.querySelectorAll('#v107cSum td[data-v107l="販売・出荷の前の手続き"] > span.v107c-mu')).map((x) => {
      const t = (x.textContent || "").trim(); if (/^(なし|表で分かる必須の手続きはありません)$/.test(t)) return x;
      return Array.from(x.querySelectorAll("*")).find((e) => !e.children.length && (e.textContent || "").trim() === "なし") || null; // 22.20 zx は、元の文を残して「なし」の部品を並べる
    }).filter(Boolean); if (!S.length) return;
    const T = V.ten(), L = W.V110MUST_LOGIC; if (!T || !L) return;
    if (L.items(T, 3).some((x) => x && x.src !== "base" && !x.done)) S.forEach((x) => { x.textContent = "要確認"; V._cnt("none"); });
  }
  // 「見積に、支払いの条件を入れておきましょう」を押した時：現在地バーの「支払条件」の札と同じ所へ（商品の画面が開いた後に、入れる欄まで連れて行く）
  V.goPay = function () { try { const S = ((W.RDX || {})._jny || {}).S, x = S && S[0] && (S[0].it || []).find((y) => y && /支払/.test(y.t || "")); if (x && x.go && W.V110BALL && typeof W.V110BALL.go === "function") { V._cnt("gopay"); return W.V110BALL.go({ kind: "jny", step: 1, label: x.t, act: x.go }); } } catch (e) { err("gopay", e); } return false; };
  Dc.addEventListener("click", (e) => { const b = e.target && e.target.closest ? e.target.closest('[data-v127p="go"]') : null; if (b && on("pay") && /^Q:pay/.test(b.getAttribute("data-k") || "")) setTimeout(V.goPay, 1100); });
  function post() { try { one(); } catch (e) { err("one", e); } try { empty(); } catch (e) { err("empty", e); } try { none(); } catch (e) { err("none", e); } }
  V.post = post;
  let t1 = 0, t2 = 0, t3 = 0; const later = () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); t1 = setTimeout(post, 250); t2 = setTimeout(post, 1200); t3 = V.isReg() ? setTimeout(post, 3000) : 0; }; // 規制のまとめ表は、後から描かれる
  function hook() {
    const R = W.RDX; if (!R || typeof R.after !== "function") return false; if (R.after.__v130prio) return true;
    const o = R.after, f = function () { const r = o.apply(this, arguments); try { post(); later(); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v130prio = 1; f.__v130orig = o; R.after = f; return true;
  }
  if (!hook()) { Dc.addEventListener("DOMContentLoaded", hook); setTimeout(hook, 1500); }
  later();
})();
