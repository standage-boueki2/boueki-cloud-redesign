/* 22.12 zz（2026-12-10）：スマホ専用の画面（22.10 mob）のベルの一覧の先頭に、どの会社・商品の知らせかの1行を足す（N5）。
   PC の通知センターには fwd の層（rd_v112fwd.js の coText）が同じ文を足している。スマホ専用の画面の中（rd_v110mob.js の paintBell）は作り直さない。
   文は V112FWD.where()（いま表示している会社・商品）と V112FWD.M（4か国語）で作る。fwd の層が無い・切ってあるときは何もしない。
   見張りは「ベルの一覧の箱（#v110p-main）の子の入れ替え」だけ（繰り返しのタイマーは作らない）。
   切り替え：V112ZZ.opt.bell = false。最後のエラーは V112ZZ.err。数は V112ZZ.n。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = (W.V112ZZ = W.V112ZZ && typeof W.V112ZZ === "object" ? W.V112ZZ : {});
  if (V.__rd) return;
  V.__rd = 1;
  V.opt = Object.assign({ bell: true }, V.opt || {});
  V.n = Object.assign({ bell: 0, attach: 0 }, V.n || {});
  const err = (k, e) => { try { V.err = "rd " + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  const on = () => V.sw !== false && V.opt.bell !== false;
  const F = () => { const f = W.V112FWD; return f && f.sw !== false && typeof f.where === "function" && typeof f.M === "function" ? f : null; };

  // [見出し（太字）, 説明] の2つ。見出し＝どの会社・商品の知らせか／説明＝ベルの数の範囲
  function line() {
    const f = F(); if (!f) return null;
    const P = f.where(); if (!P || !P.co) return null;
    const M = f.M;
    if (P.role === "fwd") return [M(`${P.co}の知らせ`, `Notices for ${P.co}`, `${P.co} 的通知`, `Avisos de ${P.co}`), M("物流会社のベルは、貴社のアカウント全体の分です（荷主の会社・商品では変わりません）。", "The forwarder bell covers your whole account.", "物流公司的铃铛是贵司整个账户的通知。", "La campana cubre toda su cuenta.")];
    const nm = P.item ? M(`${P.co}・${P.item}`, `${P.co} · ${P.item}`, `${P.co}・${P.item}`, `${P.co} · ${P.item}`) : P.co;
    return [M(`${nm}の知らせ`, `Notices for ${nm}`, `${nm} 的通知`, `Avisos de ${nm}`), M("ベルの数は、いま表示している会社・商品の分だけです。ほかの会社の知らせは、その会社に切り替えると見えます。", "The bell counts only the company and product shown now. Switch company to see its notices.", "铃铛的数字只包含当前显示的公司・商品。切换公司即可查看该公司的通知。", "La campana cuenta solo la empresa y el producto actuales. Cambie de empresa para ver sus avisos.")];
  }
  // ベルの一覧（詳しい画面の「通知」）を開いているか：上の帯に「戻る」と題「通知」
  function isBell(main) {
    const root = main.parentElement;
    const hd = root && root.querySelector(".v110p-back") ? root : null;
    if (!hd) return false;
    const t = root.querySelector(".v110p-ttl");
    const f = F(); if (!t || !f) return false;
    return String(t.textContent || "").trim() === f.M("通知", "Notifications", "通知", "Avisos");
  }
  function paint() {
    try {
      const main = D.getElementById("v110p-main");
      if (!main) return;
      const old = main.querySelector(":scope > .v112zz-bco");
      if (!on() || !isBell(main)) { if (old) old.remove(); return; }
      const tx = line();
      if (!tx) { if (old) old.remove(); return; }
      if (old && old.textContent === tx.join("") && old === main.firstElementChild) return;
      if (old) old.remove();
      const p = D.createElement("div");
      p.className = "v112zz-bco";
      p.setAttribute("role", "note");
      const hb = D.createElement("b"); hb.className = "v112zz-bh"; hb.textContent = tx[0];
      const sm = D.createElement("span"); sm.className = "v112zz-bs"; sm.textContent = tx[1];
      p.append(hb, sm);
      main.insertBefore(p, main.firstChild);
      V.n.bell++;
    } catch (e) { err("bell", e); }
  }
  V.paintBell = paint;
  function attach() {
    try {
      const main = D.getElementById("v110p-main");
      if (!main || main.__v112zz) return;
      main.__v112zz = 1;
      new MutationObserver(paint).observe(main, { childList: true });
      V.n.attach++;
      paint();
    } catch (e) { err("attach", e); }
  }
  // ベルの一覧は 🔔 を押して開く＝押した後に1回つなぐ（つないだ後は箱の子の入れ替えで描く）
  D.addEventListener("click", () => { if (!D.getElementById("v110p-main") || !D.getElementById("v110p-main").__v112zz) setTimeout(attach, 0); }, true);
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", attach); else attach();
})();
