/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document, V = W.VC25;
  if (!V || V.AP) return;
  const { M, esc: E, act: A } = V, P = (V.AP = {}), T = () => M("依頼を取り消す", "Cancel the request", "撤回申请", "Cancelar la solicitud"), WAIT = "承認待ち";
  const me = () => V.safe(() => W.v30Me(), "") || V.who(), adm = () => V.safe(() => V.ses().t === "admin", false);
  P.mine = (by) => { by = String(by || "").trim(); return !by || by === me() || by === V.who() || adm(); };
  const ask = (n) => W.confirm(M(`「${n}」の承認の依頼を取り消しますか？`, `Cancel the approval request for “${n}”?`, `要撤回“${n}”的审批申请吗？`, `¿Cancelar la solicitud de aprobación de «${n}»?`));
  // 操作の記録（ゴミ箱の画面の「操作の記録」）にも残す
  const LOG = "承認の依頼を取り消し"; V.safe(() => { if (typeof V33AU_ACT !== "undefined" && V33AU_ACT) V33AU_ACT.apr_cancel = LOG; const T = { en: "Approval request canceled", zh: "撤回审批申请", es: "Solicitud de aprobación cancelada" }; Object.keys(T).forEach((l) => { (I18N.dict[l] = I18N.dict[l] || {})[LOG] = T[l]; }); });
  const done = (n) => { V.safe(() => W.v33AuLog("apr_cancel", n, "")); V.say(M("依頼を取り消しました。直して、もう一度依頼できます", "Request canceled. You can edit it and ask again", "已撤回申请。修改后可以重新申请", "Solicitud cancelada. Puede corregir y volver a pedirla")); };
  const no = (s) => String(s == null ? "" : s), redraw = () => { try { W.render(); } catch (e) { V.err("aprRender", e); } };

  /* ───── 商談の記録 ───── */
  P.fb = (i) => {
    const f = V.safe(() => W.fbRec(i), null); if (!f || !f.apr || f.apr.st !== WAIT || !P.mine(f.apr.reqMe || f.apr.req)) return false;
    const n = (V.safe(() => W.v38FbName(f), "") || M("商談の記録", "Meeting record", "商谈记录", "Registro")).slice(0, 40); if (!ask(n)) return false;
    f.apr = { st: "下書き", cx: me(), cxAt: V.ymd(V.now()) }; W.v16Persist(); redraw(); done(n); return true;
  };
  V.wrap("fbAprBtns", (f0) => function (i, f) { const h = String(f0.apply(this, arguments)); try { if (V.on("apr") && f && f.apr && f.apr.st === WAIT && P.mine(f.apr.reqMe || f.apr.req)) return h + `<button type="button" class="btn g vc25-cx" data-vc="apr-fb" data-a="${+i}">${E(T())}</button>`; } catch (e) { V.err("aprFb", e); } return h; });
  A["apr-fb"] = (a) => P.fb(+a);

  /* ───── 受注 ───── */
  P.ord = (n) => {
    const o = V.safe(() => W.ordApprAll().find((x) => x && x.no === n), null); if (!o || !o.appr || o.appr.st !== WAIT || !P.mine(o.appr.req)) return false; if (!ask(n)) return false;
    const d = V.ymd(V.now()); o.appr = Object.assign({}, o.appr, { st: "未承認", at: d, req: "", log: (o.appr.log || []).concat([[d, "依頼を取り消し"]]).slice(-8) }); V.safe(() => { o.st = W.v56docOrdSt(o); });
    V.safe(() => W.saveTen()); redraw(); done(n); return true;
  };
  // だれが頼んだかを残す（今までは残っていなかった）
  V.wrap("ordApprSet", (f0) => function (n, st) { const r = f0.apply(this, arguments); try { if (st === WAIT) { const o = W.ordApprAll().find((x) => x && x.no === n); if (o && o.appr && o.appr.st === WAIT && o.appr.req !== me()) { o.appr.req = me(); W.saveTen(); } } } catch (e) { V.err("aprOrdReq", e); } return r; });
  V.wrap("ordApprBtns", (f0) => function (o) { const h = String(f0.apply(this, arguments)); try { if (V.on("apr") && o && o.appr && o.appr.st === WAIT && P.mine(o.appr.req)) return h + `<button type="button" class="btn g vc25-cx" data-vc="apr-ord" data-a="${E(o.no)}">${E(T())}</button>`; } catch (e) { V.err("aprOrd", e); } return h; });
  A["apr-ord"] = (a) => P.ord(a);

  /* ───── タスク ───── */
  P.task = (key, sig) => {
    const R = V.safe(() => W.k30Resolve(key, sig), null), a = R && R.view && R.view.apr; if (!a || a.st !== WAIT || !P.mine(a.by)) return false; if (!ask(no(R.view.n).slice(0, 40))) return false;
    W.k30Patch(R, { apr: null }); V.safe(() => { if (V.cur() === "task") W.render(); }); done(no(R.view.n).slice(0, 40)); W.k30Open(R.rec && R.rec.id ? "t:" + R.rec.id : key, sig); return true;
  };
  V.wrap("k30Open", (f0) => function (key, sig) {
    const r = f0.apply(this, arguments); try {
      const R = V.on("apr") ? W.k30Resolve(key, sig) : null, a = R && R.view && R.view.apr, dw = D.getElementById("dw"); if (!a || a.st !== WAIT || !P.mine(a.by) || !dw || dw.querySelector("[data-vc='apr-task']")) return r;
      const b = Array.from(dw.querySelectorAll("button")).find((x) => /k30AprDo\(.*'差戻し'/.test(x.getAttribute("data-onclick") || "")); if (!b) return r;
      const x = D.createElement("button"); x.type = "button"; x.className = "btn g vc25-cx"; x.setAttribute("data-vc", "apr-task"); x.textContent = T(); x.__a = [key, sig]; b.insertAdjacentElement("afterend", x);
    } catch (e) { V.err("aprTask", e); } return r;
  });
  A["apr-task"] = (a, b) => { const k = b.__a || []; P.task(k[0], k[1]); };
  // 表の行を押した時の動き（記録を開く）より先に受ける
  D.addEventListener("click", (e) => { const b = e.target && e.target.closest ? e.target.closest(".vc25-cx") : null; if (!b) return; e.preventDefault(); e.stopPropagation(); const f = A[b.getAttribute("data-vc")]; try { if (f) f(b.getAttribute("data-a") || "", b); } catch (x) { V.err("apr", x); } }, true);
  P.T = T;
})();
