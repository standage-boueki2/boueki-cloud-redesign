/* 22.10 smp（画面）：家具の見本の見せ方（最上位 window.V110SMP の .rd・最後のエラーは V110SMP.err）
   ・見本の窓（サンプルで試す）の家具の行に「新しい見本」の札（窓を開いたときだけ・1回）
   ・家具の見本を初めて開いたとき：土台の「サンプル環境を作成しました」の知らせに、入っている見本の数（デモだけ：バイヤー・商談の記録・見積の下書き）を書き足す
   インラインの onclick・style は使わない（CSP）。文字は textContent。見張り・タイマーは作らない（押したときだけ）。
   切り替え：V110SMP.sw の newTag・toast（false で外す）。 */
(function () {
  "use strict";
  const W = window;
  const V = (W.V110SMP = W.V110SMP || {});
  if (V.__rd) return;
  V.__rd = 1;
  V.errs = V.errs || [];
  V.sw = Object.assign({ newTag: true, toast: true }, V.sw || {});
  V.opt = V.sw;
  const err = (k, e) => { try { const s = "rd " + k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh : l === "es" ? es : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => (o && o[k] != null ? String(o[k]) : ""));
  V.rd = { n: { tag: 0, toast: 0 } };

  // 見本の窓：家具の行に「新しい見本」の札
  function tagFurn() {
    if (!V.sw.newTag) return;
    const b = document.querySelector('.v84smp-row[data-arg="s2:furn"]');
    if (!b || b.querySelector(".v110smp-new")) return;
    const t = b.querySelector(".v84smp-t b") || b;
    const s = document.createElement("span");
    s.className = "v110smp-new";
    s.textContent = M("新しい見本", "New sample", "新样例", "Muestra nueva");
    t.appendChild(s);
    V.rd.n.tag++;
  }
  V.rd.tagFurn = tagFurn;
  try {
    const o = W.v84SmpOpen;
    if (typeof o === "function" && !o.__v110smprd) {
      const g = function () { const r = o.apply(this, arguments); try { tagFurn(); } catch (e) { err("tag", e); } return r; };
      Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 写せない印は無視 */ } } });
      g.__v110smprd = 1;
      W.v84SmpOpen = g;
    }
  } catch (e) { err("wrap open", e); }

  // 家具の見本を初めて開いたとき：知らせに入っている見本の数を書き足す（デモだけ・数は入っているデータから数える）
  try {
    const o = W.adoptSample2;
    if (typeof o === "function" && !o.__v110smprd) {
      const g = function (k) {
        let had = true;
        try { const S = typeof SAMPLES2 !== "undefined" ? SAMPLES2 : null; const x = S && S[k]; had = !x || (typeof TENS !== "undefined" && Array.isArray(TENS) && TENS.some((t) => t && t.src === "sample2" && t.co === x.co && t.item === x.item)); } catch (e) { had = true; } // eslint-disable-line no-undef
        const r = o.apply(this, arguments);
        try {
          if (!had && k === "furn" && V.sw.toast && typeof W.toast === "function") {
            const d = typeof V.depth === "function" ? V.depth() : null;
            const co = (d && d.co) || "";
            let m = F(M("家具の見本（架空の会社：{co}）を開きました。", "Opened the furniture sample (fictional company: {co}).", "已打开家具样例（虚构公司：{co}）。", "Se abrió la muestra de muebles (empresa ficticia: {co})."), { co });
            if (d && d.fb) m += F(M("見本のバイヤー {b}社・商談の記録 {f}件・見積の下書き {q}件が入っています（架空・送っていません）。", "It includes {b} sample buyers, {f} deal records and {q} draft quote(s) (fictional — nothing is sent).", "含样例买家 {b} 家・商谈记录 {f} 条・报价草稿 {q} 份（虚构・未发送）。", "Incluye {b} compradores de muestra, {f} registros de negociación y {q} borrador(es) de cotización (ficticio; no se envía nada)."), { b: d.myb, f: d.fb, q: d.qSmp });
            W.toast(m);
            V.rd.n.toast++;
          }
        } catch (e) { err("toast", e); }
        return r;
      };
      Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 写せない印は無視 */ } } });
      g.__v110smprd = 1;
      W.adoptSample2 = g;
    }
  } catch (e) { err("wrap adopt", e); }
})();
