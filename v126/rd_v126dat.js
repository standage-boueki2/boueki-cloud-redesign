/* 22.26 dat（画面）：F11 案件の詳細のタスクの日付に年・F12 AI の質問の回数の言い方（両版）。中身は logic_v2226dat.js（window.V126DAT）
   原因：案件の詳細（rd_case.js・rd_v92all.js の tRow）と「つないだタスク」（22.03 rd_v103v1.js）は、タスクの日付を「月/日」だけで出す（2025-12-25 →「12/25」）。
         12/21 に「完了・12/25」と出ると、今日より先に完了したように読める（食品 MD-2608-01・相手 Golden Leaf の「規制調査（香港・シンガポール）」）。
   直し（opt.year）：同じ画面のメッセージの日付（今年なら月/日・ほかの年は年から）と同じ物差しで、今年でない日付だけ「完了・2025/12/25」。
         元の日付はタスクのデータ（D.tasks・子の作業）から、名前と月日で探す。見つからない・決められない時は何もしない。今年の日付は今のまま。
   いつ：RDX.after（描いた後）と、その 1秒後・2秒後の2回だけ（案件の詳細の時だけ。つないだタスクの箱が少し遅れて入るため）。常時の見張りはしない。
   sw=false・opt.year=false で元の文に戻す。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  const V = W.V126DAT, RD = W.RDX;
  if (!V || !RD || V.__v126datRd) return;
  V.__v126datRd = 1;
  const on = (k) => V.sw !== false && V.opt[k] !== false;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const err = (k, e) => { V.err = "rd " + k + "：" + String((e && e.message) || e).slice(0, 200); };
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const ORG = new WeakMap();
  const DONE = new WeakSet();
  const RE = /^(.*)・(\d{2})\/(\d{2})$/;
  function yearPass(w) {
    const yNow = new Date().getFullYear();
    w.querySelectorAll("ul.k-tasks > li").forEach((li) => {
      const du = li.querySelector(".k-tdue");
      if (!du) return;
      if (!on("year")) { if (ORG.has(du)) { du.textContent = ORG.get(du); ORG.delete(du); DONE.delete(du); } return; }
      if (DONE.has(du)) return;
      const t = du.textContent || "";
      const m = RE.exec(t);
      if (!m) return;
      const nm = li.querySelector(".k-tn, .v103v1-rgo");
      if (!nm) return;
      const e = V.taskDate(nm.textContent, m[2] + "-" + m[3]);
      if (!e) return;
      const y = +e.slice(0, 4);
      if (!(y > 2000) || y === yNow) { DONE.add(du); return; }
      const nt = m[1] + "・" + y + "/" + m[2] + "/" + m[3];
      if (nt !== t) { ORG.set(du, t); du.textContent = nt; DONE.add(du); cnt("year"); }
    });
  }
  V.yearPass = yearPass;
  /* F12（opt.q）：AI の画面の「質問：このログインで 2回・今月 2回・これまで 2回」の「今月・これまで」は、この端末（ブラウザ）で数えた数（22.17 num・localStorage）。
     ほかの端末・ほかの名前では別の数になる（UAT の「102回／193回」）。成長度（体験用のアカウント）はこのログインの質問で数える（22.20 R803）。
     → 文字の数を増やさずに、何の数かを言い直す：「・今月 2回・これまで 2回」→「・端末で今月 2回・計 2回」（日本語の時だけ・22.20 zx の言い直しの先）。
     数は変えない。0回だけの時の「質問：まだ 0回」はそのまま。 */
  const QRE = /^((?:AI商社マンへの)?質問：このログインで\s*\d+回)・今月\s*(\d+)回・これまで\s*(\d+)回(（[^）]*から）)?$/;
  const QORG = new WeakMap();
  function qPass(w) {
    w.querySelectorAll("span.v97ai-dq").forEach((sp) => {
      // 22.20 zx の言い直し（data-v120xn の span）があればその文、無ければ 22.17 の文（中の <b> ごと）
      const tgt = sp.querySelector(":scope > span[data-v120xn]") || sp;
      if (!on("q")) { if (QORG.has(tgt)) { const o = QORG.get(tgt); QORG.delete(tgt); if (tgt !== sp) tgt.textContent = o; else { sp.textContent = ""; o.forEach((n) => sp.appendChild(n)); } } return; }
      const t = (tgt.textContent || "").replace(/\s+/g, " ").trim();
      const m = QRE.exec(t);
      if (!m) return;
      const nt = m[1] + "・端末で今月 " + m[2] + "回・計 " + m[3] + "回" + (m[4] || "");
      if (nt === t) return;
      if (tgt !== sp) { if (!QORG.has(tgt)) QORG.set(tgt, tgt.textContent); tgt.textContent = nt; }
      else {
        // 22.17 の形（zx を外した時）：「…：<b>このログインで n回</b>・今月 …」の <b> は残し、後ろの文だけ言い直す
        const b = sp.querySelector(":scope > b");
        const last = sp.lastChild;
        if (!b || !last || last.nodeType !== 3) return;
        if (!QORG.has(sp)) QORG.set(sp, Array.from(sp.childNodes).map((n) => n.cloneNode(true)));
        last.nodeValue = last.nodeValue.replace(/・今月\s*(\d+)回・これまで\s*(\d+)回/, "・端末で今月 $1回・計 $2回");
      }
      cnt("q");
    });
  }
  V.qPass = qPass;
  function pass() {
    const k = curKey();
    const w = Dc.getElementById("well");
    if (!w) return;
    if (k === "dash:case") yearPass(w);
    if (k === "ai" && (!V.lang || V.lang() === "ja")) qPass(w);
  }
  V.rdPass = pass;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v126datRd) {
    let t1 = 0, t2 = 0;
    const f = function () {
      const r = a0.apply(this, arguments);
      try { pass(); } catch (e) { err("after", e); }
      try {
        if (curKey() === "dash:case" || curKey() === "ai") {
          clearTimeout(t1); clearTimeout(t2);
          t1 = setTimeout(() => { try { pass(); } catch (e) { err("t1", e); } }, 1000);
          t2 = setTimeout(() => { try { pass(); } catch (e) { err("t2", e); } }, 2000);
        }
      } catch (e) { err("later", e); }
      return r;
    };
    Object.keys(a0).forEach((k) => { try { if (!(k in f)) f[k] = a0[k]; } catch (e) { /* 無視 */ } });
    f.__v126datRd = 1;
    RD.after = f;
  }
})();
