/* 22.08 zuc：STEP 05／06 の Must Have の1行（AIバイヤー開拓・案件の詳細・商談・バイヤー）（2026-12-02）
   大森さん「KGI 達成のための Must Have の表記が抜けていないか。抜けていれば、シンプルに・貿易素人でもわかる表記で追記」
   抜けていたもの：
     ・AIバイヤー開拓（STEP 05）・案件の詳細（STEP 06）に、ステップの名前と、何がそろえば完了か が無かった。
     ・STEP 06 の6項目のうち未の「商流（直接貿易／間接貿易）を決める」が、案件の詳細のどこにも出ていなかった。
       商流を決めるカード（#v75tc）は「やりとりを開く」の中にしか無く、案件の詳細では STANDAGE のサービス（xs）の理由の文だけが知らせていた（22.07 で消えていた）。
   この層：貿易ジャーニーの計算（RDX._jny の STEP 05／06）から1行を出す（STEP 04 は辞書で「この画面の中での進め方」を言い直す＝logic_v2208zuc.js の k81）。
     AIバイヤー開拓＝サマリーの上に「STEP 05 販路開拓：相手に連絡し、返事をもらい、商談を記録する 6/6 そろっています」
     案件の詳細＝いちばん上に「STEP 06 見積・契約：見積を出して受注する 5/6 あと：商流を決める」＋［やりとりで決める］（押すとやりとりを開き、商流のカード #v75tc へ）
     商談・バイヤー＝「見積を出す相手と下書き」の「STEP 06 見積・契約：83%（5/6項目）」の横に「あと：商流を決める」
   日本語の画面だけ。V108ZUC.sw = false で外す（0.7秒以内）。最後のエラーは V108ZUC.err。 */
(function () {
  "use strict";
  const W = window, Dc = document;
  if (W.V108ZUC === false) return;
  if (W.V108ZUC && W.V108ZUC.__on) return; // 二重に入れない
  const API = (W.V108ZUC = Object.assign({ sw: true }, W.V108ZUC || {}, { __on: 1, ver: "22.08 zuc", err: null, n: { paint: 0, go: 0, goCard: 0 } }));
  const err = (w, e) => { try { API.err = w + "：" + String((e && (e.stack || e.message)) || e).slice(0, 300); } catch (x) { /* 記録だけ */ } };
  const lang = () => { try { const s = Dc.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^ja/.test(v) ? "ja" : "x"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const key = () => { try { return (W.RDX && W.RDX.curKey && W.RDX.curKey()) || ""; } catch (e) { return ""; } };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // ステップの名前（大森さんの名前）と、何をすれば完了か（貿易素人にもわかる短い言葉）
  const NAME = { 5: ["STEP 05 販路開拓", "相手に連絡し、返事をもらい、商談を記録する"], 6: ["STEP 06 見積・契約", "見積を出して受注する"] };
  // 項目の名前を短く：〔…〕（判定の説明）と（…）（言い換え）を外す
  const short = (t) => String(t || "").replace(/〔[^〕]*〕/g, "").replace(/（[^）]*）/g, "").replace(/\s+/g, " ").trim();
  function step(no) {
    try { const R = W.RDX && W.RDX._jny; const s = R && Array.isArray(R.S) ? R.S.find((x) => x && x.no === no) : null; return s && Array.isArray(s.it) ? s : null; } catch (e) { err("jny", e); return null; }
  }
  function info(no) {
    const s = step(no); if (!s) return null;
    const left = s.it.filter((x) => x && !x.ok);
    return { no, n: s.n, m: s.m, left, route: left.find((x) => /商流/.test(String(x.t || ""))) };
  }
  const leftText = (I) => (I.left.length ? "あと：" + short(I.left[0].t) + (I.left.length > 1 ? " ほか" + (I.left.length - 1) + "つ" : "") : "そろっています");
  // 商流のカードが出る段階の案件か（見積提示より先）。それより前の相手では、やりとりに商流のカードが出ない
  const caseLate = () => { const t = Dc.querySelector("#well .k-cdst"); return !!t && /見積提示|契約交渉|取引中|受注/.test(t.textContent || ""); };

  function clear() { Dc.querySelectorAll("[data-z8c]").forEach((e) => e.remove()); }

  // 1行（p.z8c-step）を作る・中身が同じなら触らない
  function line(where, I, btn) {
    const lt = leftText(I);
    const sig = I.no + "|" + I.n + "/" + I.m + "|" + lt + "|" + (btn ? 1 : 0);
    let p = Dc.querySelector('#well [data-z8c="' + where + '"]');
    if (!p) { p = Dc.createElement("p"); p.className = "z8c-step"; p.setAttribute("data-z8c", where); p.setAttribute("role", "status"); }
    if (p.__sig !== sig) {
      p.innerHTML = `<b>${esc(NAME[I.no][0])}</b><span class="z8c-why">${esc(NAME[I.no][1])}</span><span class="z8c-n">${esc(I.n)}/${esc(I.m)}</span><span class="z8c-left${I.left.length ? "" : " ok"}">${esc(lt)}</span>` + (btn ? `<button type="button" class="btn g z8c-go" data-z8cgo="route">やりとりで決める</button>` : "");
      p.__sig = sig; API.n.paint++;
    }
    return p;
  }
  function paintCase() {
    const main = Dc.querySelector("#well .k-cdmain"); if (!main) return;
    const I = info(6); if (!I) return;
    const p = line("case", I, !!(I.route && caseLate()));
    if (main.firstElementChild !== p) main.prepend(p);
  }
  function paintDb() {
    // サマリーのカード（見出し「開拓・商談のサマリー」）の上。22.03 zs のじょうごの図はカードの中の見出しの後に入るので、ぶつからない
    const h2 = [...Dc.querySelectorAll("#well h2")].find((h) => /^開拓・商談のサマリー/.test(String(h.textContent || "").trim()));
    const card = h2 && h2.closest("section, .rd-card, .c"); if (!card || !card.parentElement) return;
    const I = info(5); if (!I) return;
    const p = line("db", I, false);
    if (card.previousElementSibling !== p) card.before(p);
  }
  function paintDeal() {
    const d6 = Dc.querySelector("#well .v101d-d6"); if (!d6) return;
    const I = info(6); if (!I) return;
    let sp = d6.nextElementSibling && d6.nextElementSibling.matches && d6.nextElementSibling.matches(".z8c-left") ? d6.nextElementSibling : null;
    const t = I.left.length ? leftText(I) : "";
    if (!t) { if (sp) sp.remove(); return; }
    if (sp && sp.textContent === t) return;
    if (!sp) { sp = Dc.createElement("span"); sp.className = "z8c-left"; sp.setAttribute("data-z8c", "deal"); d6.after(sp); }
    sp.textContent = t; API.n.paint++;
  }
  const WHERE = { "dash:case": "case", db: "db", deal: "deal" };
  function paint() {
    try {
      if (!API.sw || lang() !== "ja") { clear(); return; }
      const k = key();
      Dc.querySelectorAll("[data-z8c]").forEach((e) => { if (WHERE[k] !== e.getAttribute("data-z8c")) e.remove(); });
      if (k === "dash:case") paintCase(); else if (k === "db") paintDb(); else if (k === "deal") paintDeal();
    } catch (e) { err("paint", e); }
  }
  // ［やりとりで決める］：この案件の「やりとりを開く」を押し、商流のカード（#v75tc）が出たら、そこへ動いて最初のボタンにフォーカス
  Dc.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-z8cgo]") : null; if (!b) return;
    e.preventDefault();
    try {
      API.n.go++;
      const open = [...Dc.querySelectorAll("#well .k-cdacts button")].find((x) => /やりとりを開く|返信する/.test(x.textContent || ""));
      if (open) open.click();
      let n = 0;
      const tm = setInterval(() => {
        n++; const c = Dc.getElementById("v75tc");
        if (c && c.getClientRects().length) {
          clearInterval(tm); API.n.goCard++;
          try { c.scrollIntoView({ block: "start", behavior: "smooth" }); } catch (x) { c.scrollIntoView(); }
          const f = c.querySelector("button, [role=button]"); if (f) try { f.focus({ preventScroll: true }); } catch (x) { /* 無視 */ }
        } else if (n > 40) clearInterval(tm);
      }, 100);
    } catch (er) { err("go", er); }
  }, true);
  setInterval(paint, 700);
  Dc.addEventListener("DOMContentLoaded", paint);
})();
