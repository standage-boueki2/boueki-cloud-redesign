/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document, V = W.VC25, RD = W.RDX;
  if (!V || V.LK || !RD) return;
  const { M, esc: E, btn, act: A } = V, L = (V.LK = {});
  const pos = () => V.on("pos") && !!V.UI && !!V.P && V.shipper(), POS = () => M("展示会・催事のレジ", "Event register", "展会收银", "Caja para ferias");
  const mob = () => V.safe(() => { const m = D.getElementById("v110mob"); return !!m && m.getClientRects().length > 0; }, false);
  // スマホ専用の画面から来た時は、レジを閉じたらスマホの画面に戻す
  L.go = () => { if (mob()) V.safe(() => W.V110MOB.toPC(false)); V.safe(() => W.closeDW()); RD.goKey("pos"); };
  A["lk-pos"] = L.go;

  /* ───── 受注・請求・入金：「＋ 受注を登録」の横に1つ ───── */
  function ord() {
    const s = D.querySelector("#well #sec-1"); if (!s || s.querySelector("[data-vc='lk-pos']")) return;
    const b = Array.from(s.querySelectorAll("button")).find((x) => /ordAdd|ordNew|openOrd/.test(x.getAttribute("data-onclick") || "") || /受注を登録|New order|Add order/.test(x.textContent)); if (!b) return;
    const x = D.createElement("span"); x.className = "vc25-in"; x.setAttribute("data-noi18n", "1"); x.innerHTML = btn("lk-pos", POS(), { q: 1 }); b.insertAdjacentElement("afterend", x);
  }
  /* ───── 相手の活動「展示会で販売」：その場の会計はレジへ ───── */
  function expo() { const f = D.getElementById("v103v1ex"); if (!f || f.hidden || f.querySelector("[data-vc='lk-pos']")) return; const x = D.createElement("p"); x.className = "vc25-in"; x.setAttribute("data-noi18n", "1"); x.innerHTML = btn("lk-pos", M("その場の会計は、レジで", "Take payment with the register", "现场收款请用收银", "Cobrar con la caja"), { q: 1 }); f.appendChild(x); }
  D.addEventListener("change", (e) => { if (e.target && e.target.id === "b30lt" && pos()) [0, 150, 500, 1200, 2500].forEach((ms) => setTimeout(() => { try { expo(); } catch (x) { V.err("lkExpo", x); } }, ms)); }); // 重い端末では、この欄が少し後に出る（出ていれば何もしない）

  /* ───── レポート：催事ごとのレジの売上 ───── */
  function rep() {
    const w = D.getElementById("well"); if (!w) return; const S = {}; V.P.all().forEach((s) => { if (s.vd) return; const ev = s.ev || M("催事の名前なし", "No event name", "未填写活动名称", "Sin nombre"), cu = s.cu || "JPY", k = ev + "|" + cu, g = S[k] = S[k] || { k: ev, cu, n: 0, s: 0 }; if (s.k === "ret") g.s -= +s.s || 0; else { g.n++; g.s += +s.s || 0; } });
    const T = Object.keys(S).map((k) => S[k]).sort((a, b) => (a.cu === b.cu ? b.s - a.s : a.cu === "JPY" ? -1 : b.cu === "JPY" ? 1 : a.cu < b.cu ? -1 : 1)).slice(0, 12); let x = D.getElementById("vc25rep"); if (!T.length) { if (x) x.remove(); return; }
    if (!x) { x = D.createElement("section"); x.id = "vc25rep"; x.className = "rd-x vc25"; x.setAttribute("data-noi18n", "1"); x.setAttribute("data-zskeep", "1"); const a = D.getElementById("v103v1expo"); if (a) a.insertAdjacentElement("afterend", x); else w.appendChild(x); }
    const h = `<div class="rd-card"><h3>${E(M("レジの売上（催事ごと）", "Register sales by event", "收银销售（按活动）", "Ventas de caja por evento"))}</h3><table class="vc25-tb"><thead><tr><th scope="col">${E(M("催事", "Event", "活动", "Evento"))}</th><th scope="col">${E(M("件数", "Sales", "笔数", "Ventas"))}</th><th scope="col">${E(M("売上", "Total", "销售额", "Total"))}</th></tr></thead><tbody>${T.map((g) => `<tr><th scope="row">${E(g.k)}</th><td>${g.n}</td><td>${V.P.money(g.s, g.cu)}</td></tr>`).join("")}</tbody></table><div class="vc25-bs">${btn("lk-pos", M("レジを開く", "Open the register", "打开收银", "Abrir la caja"), { q: 1 })}</div></div>`;
    if (x.__h !== h) { x.__h = h; x.innerHTML = h; }
  }

  /* ───── スマホの画面：タスクの下と「その他」に1つ ───── */
  function phone() {
    const m = D.getElementById("v110p-main"); if (!m) return; const old = m.querySelector(":scope>.vc25-mb"), r = D.getElementById("v110mob");
    const task = !!r && !!r.querySelector('.v110p-tabs [data-v110="tab:task"][aria-selected="true"]'), more = !!m.querySelector(".v110p-set"), want = pos() && (task || more); (V.mobs || []).forEach((f) => { try { f(m, { task, more }); } catch (e) { V.err("mobs", e); } });
    if (!want) { if (old) old.remove(); return; } if (old && old === m.lastElementChild && old.getAttribute("data-l") === V.lang()) return; if (old) old.remove();
    const p = D.createElement("p"); p.className = "vc25-mb"; p.setAttribute("data-l", V.lang()); p.setAttribute("data-noi18n", "1"); p.innerHTML = btn("lk-pos", POS(), { q: 1, c: "v110p-btn sec" }); m.appendChild(p);
  }
  function attach() { const m = D.getElementById("v110p-main"); if (!m || m.__vc25) return; m.__vc25 = 1; new MutationObserver(() => { try { phone(); } catch (e) { V.err("lkMob", e); } }).observe(m, { childList: true }); try { phone(); } catch (e) { V.err("lkMob", e); } }
  D.addEventListener("click", () => { const m = D.getElementById("v110p-main"); if (!m || !m.__vc25) setTimeout(attach, 0); }, true);

  /* ───── 描いた後 ───── */
  function paint() { attach(); if (!pos()) return; const k = RD.curKey ? RD.curKey() : V.cur(); if (k === "ops:ord") ord(); else if (k === "dash:rep") { rep(); setTimeout(() => { try { if (RD.curKey() === "dash:rep") rep(); } catch (e) { V.err("lkRep", e); } }, 420); } }
  try { const a0 = RD.after; if (typeof a0 === "function") { const f = function () { const r = a0.apply(this, arguments); try { paint(); } catch (e) { V.err("lkPaint", e); } return r; }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); f.__vc25l = 1; RD.after = f; } } catch (e) { V.err("lkAfter", e); }

  /* ───── 何でも検索（Ctrl+K） ───── */
  V.wrap("uxPalItems", (f0) => function (q) {
    const R = f0.apply(this, arguments); try {
      const s = String(q || "").trim().toLowerCase(); if (!s || !V.pid() || !Array.isArray(R)) return R; const g = M("画面", "Screens", "画面", "Pantallas"), add = (t, sub, ic, k, run) => { if ((t + " " + k).toLowerCase().includes(s) && !R.some((i) => i.t === t)) R.unshift({ g, t, sub, ic, k, run }); };
      if (V.IQ) add(M("問い合わせ", "Inquiries", "询盘", "Consultas"), M("商談・バイヤー", "Deals & buyers", "洽谈・买家", "Negociaciones y compradores"), "📨", "問い合わせ 問合せ お問合せ 引き合い 入口 獲得経路 リード lead inquiry inquiries source qr 询盘 来源 consultas origen", () => V.IQ.go());
      if (pos()) { add(M("問い合わせ用の QR", "Inquiry QR code", "询盘二维码", "QR para consultas"), M("商談・バイヤー", "Deals & buyers", "洽谈・买家", "Negociaciones y compradores"), "📱", "QR 二次元 バーコード カタログ チラシ 名刺 catalog flyer 二维码", () => { V.IQ.go(); setTimeout(() => A["iq-qr"](), 700); }); add(M("補助金・効果報告に出す画面", "Proof-of-use page for the subsidy", "补助金使用证明页", "Página de uso para la subvención"), POS(), "🧾", "補助金 効果報告 スマートレジ インボイス デジタル化 it導入 subsidy 补助金 subvención レジ", () => { L.go(); setTimeout(() => { try { V.proof(); } catch (e) { V.err("lkProof", e); } }, 900); }); }
    } catch (e) { V.err("lkPal", e); } return R;
  });
  Object.assign(L, { paint, phone, ord, rep, expo });
})();
