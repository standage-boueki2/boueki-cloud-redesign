/* 22.08 zud：Must Have の抜けを足す（2026-12-02 大森さん「KGI のための Must Have の表記が抜けていないか・素人でも分かる言葉で」）
   1. STEP 07 の名前と完了の条件の1行（書類をつくる・出荷を進める・受注・請求・入金 の今日の1手のすぐ下。いまの数つき）
      例「STEP 07 書類・出荷・入金：必須の書類を全部「確認済み」にする（いま 0/8）」
   2. 物流会社・通関業者・発行機関が出す書類（B/L・輸出許可など）と販売前の手続きの行に「済みにする」のボタン
      （これまで、下書きの無い書類は「確認済み」にする道が無く、STEP 07 と出荷の「必須の書類 確認済み n/m」がそろわなかった）
      押すと、その書類が「確認済み」になる（書類の下書きの「確かめた（確認済みにする）」と同じ印・もう一度押すと取り消す）
   3. 出荷を進めるの「この手続きでやっていること」の開け閉め（すべて開く／すべて閉じる／▲ 閉じる／▼ 詳細）をなくし、いつも開いた形にする（畳む記号 0）
   切り替え：window.V108ZUD.sw = false で全部戻る（1・2 の部品を外し、3 の開け閉めを戻す）。読み込む前に window.V108ZUD_OFF = true でこの層を読まない。
   言葉：日本語・英語・中国語・スペイン語（アプリの言葉に合わせる） */
(function () {
  "use strict";
  if (window.V108ZUD_OFF) return;
  const W = window, D = document, H = D.documentElement;
  const Z = (W.V108ZUD = W.V108ZUD || {});
  if (Z.__rd) return; // 二重に読まない
  Z.__rd = 1;
  Z.ver = "22.08 zud";
  Z.err = null;
  Z.n = {};
  if (Z.sw === undefined) Z.sw = true;
  const cnt = (k) => { Z.n[k] = (Z.n[k] || 0) + 1; };
  const err = (w, e) => { Z.err = w + "：" + String((e && e.message) || e).slice(0, 200); };
  const O = () => W.V107ORD || null;
  const lang = () => { try { const o = O(); if (o && o.lang) return o.lang(); } catch (e) { /* 下へ */ } const s = D.getElementById("lang"); return (s && s.value) || "ja"; };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? zh || en : l === "es" ? es || en : ja; };
  const key = () => { try { return W.RDX && RDX.curKey ? RDX.curKey() : ""; } catch (e) { return ""; } };
  const on = () => Z.sw !== false && !(W.V107ZU && W.V107ZU.sw === false);
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ══════ 1. STEP 07 の名前と完了の条件の1行 ══════ */
  const NM = () => M("STEP 07 書類・出荷・入金", "STEP 07 Documents, shipping & payment", "STEP 07 单证・出货・收款", "PASO 07 Documentos, envío y cobro");
  function stepLine(k) {
    const o = O(); if (!o) return null;
    if (k === "ops:doc") {
      const dc = o.docsOf ? o.docsOf() : null;
      if (!dc || !dc.m) return { t: M("出荷の案件を決めて、要る書類を書き出す", "Choose the shipment and list the documents", "确定出货案件并列出所需单证", "Elija el envío y liste los documentos"), c: "" };
      return { t: M("必須の書類を全部「確認済み」にする", "Mark every required document as confirmed", "把全部必需单证设为“已确认”", "Confirme todos los documentos obligatorios"), c: dc.n + "/" + dc.m, done: dc.n >= dc.m };
    }
    if (k === "ops:ship") {
      const st = o.shipSteps ? o.shipSteps() : null;
      if (!st) return null;
      return { t: M("7つを済ませ、B/L 番号を入れて出荷を完了にする", "Finish the 7 steps and complete with the B/L number", "完成7个步骤，填写提单号完成出货", "Complete los 7 pasos y cierre con el B/L"), c: st.n + "/7", done: st.n >= 7 };
    }
    if (k === "ops:ord") {
      const S = o.curShip ? o.curShip() : null; if (!S) return null;
      const od = o.orderOf ? o.orderOf(S) : null;
      const rec = !!(od && o.recd && o.recd(od));
      let n = rec ? 1 : 0, paid = false;
      if (rec && o.ordState) {
        const X = o.ordState(od, S) || {};
        if (X.chk) n++;
        if (X.inv) n++;
        paid = Array.isArray(X.rows) && X.rows.length > 0 && X.rows.every((r) => r && r.done);
        if (paid) n++;
      }
      return { t: M("受注を記録し、入金を全部記録すると完了", "Record the order, then every payment", "记录订单，并记录全部收款即完成", "Registre el pedido y todos los cobros"), c: n + "/4", done: n >= 4 };
    }
    return null;
  }
  function paintStep() {
    const w = D.getElementById("well"); const k = key();
    const old = w ? [...w.querySelectorAll(":scope > .v108zud-st")] : [];
    const mine = on() && w && /^ops:(doc|ship|ord)$/.test(k);
    if (!mine) { old.forEach((x) => x.remove()); return; }
    let s = null; try { s = stepLine(k); } catch (e) { err("step", e); }
    if (!s) { old.forEach((x) => x.remove()); return; }
    let box = old[0] || null; old.slice(1).forEach((x) => x.remove());
    const html = `<b>${E(NM())}</b>${E(M("：", ": ", "：", ": "))}${E(s.t)}${s.c ? `<span class="v108zud-stc${s.done ? " ok" : ""}">${E(M("いま ", "now ", "当前 ", "ahora "))}${E(s.c)}</span>` : ""}`;
    const sig = k + "|" + html;
    if (!box) { box = D.createElement("p"); box.className = "v108zud-st"; box.setAttribute("data-noi18n", "1"); box.setAttribute("data-zskeep", "1"); cnt("step"); }
    if (box.__sig !== sig) { box.innerHTML = html; box.__sig = sig; box.setAttribute("aria-label", NM() + M("：", ": ", "：", ": ") + s.t + (s.c ? M("（いま ", " (now ", "（当前 ", " (ahora ") + s.c + M("）", ")", "）", ")") : "")); }
    // 置き場所：今日の1手（v107o-one か 22.06 の z6-one のうち見えているもの）のすぐ後ろ。無ければ見出しの後ろ
    const vis = (e) => e && e.getClientRects().length > 0;
    const one = [...w.querySelectorAll(":scope > .v107o-one, :scope > .z6-one")].find(vis);
    const anchor = one || w.querySelector(":scope > .rd-hero");
    if (anchor) { if (anchor.nextElementSibling !== box) anchor.after(box); } else if (w.firstElementChild !== box) w.prepend(box);
  }

  /* ══════ 2. 受け取る書類の「済みにする」 ══════ */
  const fn = (n) => typeof W[n] === "function";
  function caseSt() { try { return fn("v85docCase") ? W.v85docCase() : null; } catch (e) { return null; } }
  function paintRecv() {
    const box = D.getElementById("v85doc");
    const old = box ? [...box.querySelectorAll(".v108zud-ok")] : [];
    if (!on() || key() !== "ops:doc" || !box) { old.forEach((x) => x.remove()); return; }
    const cs = caseSt(); if (!cs) return;
    cs.st = cs.st || {};
    box.querySelectorAll(".v85doc-row[data-v85k]").forEach((r) => {
      if (r.classList.contains("v85doc-skipped")) return;
      const K = r.getAttribute("data-v85k");
      const slot = r.querySelector(":scope > .v85doc-rm > .v85doc-rbt") || r.querySelector(":scope > .v85doc-rm");
      if (!slot) return;
      // 下書きのボタン（doc85.open）か状態（v85doc-st）がある行は、下書きの「確かめた」で済みにする＝足さない
      const has = r.querySelector(':scope > .v85doc-rm [data-act="doc85.open"], :scope > .v85doc-rm .v85doc-st');
      let b = r.querySelector(".v108zud-ok");
      if (has) { if (b) b.remove(); return; }
      const ok = cs.st[K] === "ok";
      const lab = ok ? M("✓ 受け取り済み（取り消す）", "✓ Received (undo)", "✓ 已收到（撤销）", "✓ Recibido (deshacer)") : M("受け取った", "Received", "已收到", "Recibido");
      if (!b) { b = D.createElement("button"); b.type = "button"; b.className = "btn g v108zud-ok"; b.setAttribute("data-v108zudok", K); slot.appendChild(b); cnt("okBtn"); }
      if (b.textContent !== lab) b.textContent = lab;
      b.classList.toggle("on", ok);
      const nm = (r.querySelector(":scope > .v85doc-rm > b") || {}).textContent || K;
      const al = nm + "：" + lab;
      if (b.getAttribute("aria-label") !== al) b.setAttribute("aria-label", al);
      b.setAttribute("aria-pressed", ok ? "true" : "false");
    });
  }
  D.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-v108zudok]") : null; if (!b) return;
    e.preventDefault(); e.stopPropagation();
    try {
      const K = b.getAttribute("data-v108zudok"); const cs = caseSt(); if (!cs) return;
      cs.st = cs.st || {};
      if (cs.st[K] === "ok") delete cs.st[K]; else cs.st[K] = "ok";
      if (fn("v85docSaveNow")) W.v85docSaveNow();
      try { if (fn("logU")) W.logU("doc", (cs.st[K] === "ok" ? "書類を確認済みに:" : "書類の確認済みを取り消し:") + K); } catch (er) { /* 無視 */ }
      try { const o = O(); if (o && o.bump) o.bump(); } catch (er) { /* 無視 */ }
      cnt("okClick");
      const keep = K;
      if (fn("render")) W.render();
      // 描き直しのあと、押したボタンにフォーカスを戻す
      setTimeout(() => { try { paintRecv(); const x = D.querySelector('[data-v108zudok="' + (W.CSS && CSS.escape ? CSS.escape(keep) : keep) + '"]'); if (x) x.focus(); } catch (er) { /* 無視 */ } }, 60);
    } catch (er) { err("okClick", er); }
  }, true);

  /* ══════ 3. 出荷の「この手続きでやっていること」はいつも開いた形 ══════ */
  function openAllSteps() {
    try {
      if (!on() || key() !== "ops:ship") return;
      if (typeof SHIPS === "undefined" || typeof SHIPA === "undefined" || typeof shipStep === "undefined") return; // eslint-disable-line no-undef
      const c = SHIPS && SHIPS[SHIPA]; if (!c) return; // eslint-disable-line no-undef
      c.fold = c.fold || {};
      for (let i = 0; i <= shipStep; i++) if (c.fold[i] !== true) { c.fold[i] = true; cnt("openStep"); } // eslint-disable-line no-undef
    } catch (e) { err("open", e); }
  }
  if (fn("render") && !W.render.__v108zud) {
    const r0 = W.render;
    const r1 = function () { openAllSteps(); return r0.apply(this, arguments); };
    r1.__v108zud = 1;
    try { W.render = r1; } catch (e) { err("wrap", e); }
    // 関数の宣言（function render）は window のプロパティなので、そのまま置き換わる。置き換わらないときは見張りで開く
  }
  ["shipFold", "shipFoldAll"].forEach((nm) => {
    if (!fn(nm) || W[nm].__v108zud) return;
    const f0 = W[nm];
    const f1 = function () { if (on() && key() === "ops:ship") { openAllSteps(); if (fn("render")) W.render(); return; } return f0.apply(this, arguments); };
    f1.__v108zud = 1;
    try { W[nm] = f1; } catch (e) { err("wrap2", e); }
  });

  /* ══════ 4. 書類をつくるの要約「（うち販売・出荷の前の手続き 1）」を外す（下のまとまりの見出しと同じ数・エンジンの塊の外） ══════ */
  function paintSum() {
    if (!on() || key() !== "ops:doc" || lang() !== "ja") return;
    // 先に済ませておくことの名前のかっこ（2年ごとに更新・日EU・日英の…）＝ 22.07 の x04・x05 はエンジンの塊の外で当たっていなかった → ここで外す（AI商社マンの提案 d05 にまとめた）
    const cut = (sel, re) => D.querySelectorAll(sel).forEach((s) => {
      for (const n of s.childNodes) {
        if (n.nodeType !== 3) continue;
        const t = n.data.replace(re, "");
        if (t !== n.data) { n.data = t; cnt("sum"); }
      }
    });
    cut("#v85doc .v85doc-h > .v85doc-sum", /（うち販売・出荷の前の手続き\s*\d+）/);
    cut("#v85doc .v85doc-pre .v85doc-row > b", /（2年ごとに更新）|（日EU・日英の自己申告で輸出者参照番号に使う）/g);
  }
  // 受注の箱の見出し「見積書（PI）の内容で受注を記録します」→「見積書（PI）」（k21・日本語だけ）
  function paintOrdH() {
    if (!on() || key() !== "ops:ord" || lang() !== "ja") return;
    D.querySelectorAll("#v107o .v107o-sec > h4").forEach((h) => {
      for (const n of h.childNodes) { if (n.nodeType !== 3) continue; const t = n.data.replace("の内容で受注を記録します", ""); if (t !== n.data) { n.data = t; cnt("ordH"); } }
    });
  }
  // 今日の1手（受注・出荷の層の .v107o-one）は辞書を当てない所（ENGINE.md「触らない所：今日の1手」）。印 data-noterm を付け、
  //   もう辞書が当たっていたら（出荷のステップ 5 の「送るのは…（この画面からは送りません）」など）描き直してもらう
  function guardOne() {
    const one = D.querySelector("#well > .v107o-one"); if (!one) return;
    if (!on()) { if (one.getAttribute("data-noterm") === "v108zud") { one.removeAttribute("data-noterm"); } return; }
    if (!one.hasAttribute("data-noterm")) one.setAttribute("data-noterm", "v108zud");
    if (one.querySelector("[data-z7up],[data-z7ut],[data-z7ud],[data-z7uph],[data-z7urw]") && !Z.__oneFix) {
      Z.__oneFix = 1; one.__sig = ""; cnt("oneFix");
      try { const o = O(); if (o && o.paintOne) o.paintOne(true); } catch (e) { err("oneFix", e); }
      setTimeout(() => { Z.__oneFix = 0; }, 300);
    }
  }
  // 受注の一覧が空のときの2文目（操作の説明 → zud.o08 の help）：エンジンの「消した」印（data-z7ud）で隠す（表のマスの中で辞書が当たらないため。CSS は予備）
  function dropOrdEmpty() {
    const ja = on() && key() === "ops:ord" && lang() === "ja";
    D.querySelectorAll('#sec-1 td[colspan] > [data-z7ud="zud8.k22"]').forEach((e) => { if (!ja) e.removeAttribute("data-z7ud"); });
    if (!ja) return;
    D.querySelectorAll("#sec-1 td[colspan] > b[data-zsf], #sec-1 td[colspan] > .zs-sum, #sec-1 td[colspan] > br").forEach((e) => { if (!e.hasAttribute("data-z7ud")) { e.setAttribute("data-z7ud", "zud8.k22"); cnt("ordEmpty"); } });
  }
  // 出荷の「この手続きでやっていること」の「？」の説明：開け閉めをなくしたので「（見出しクリックで開閉）」を外す
  function fixKq() {
    if (!on() || key() !== "ops:ship") return;
    D.querySelectorAll('#well .stk .k-q[data-kq*="（見出しクリックで開閉）"]').forEach((q) => q.setAttribute("data-kq", q.getAttribute("data-kq").replace("（見出しクリックで開閉）", "")));
  }

  /* ══════ 見張り（描き直しのたびに 1・2 を当て直す） ══════ */
  let due = 0;
  function pass() {
    due = 0;
    try {
      H.classList.toggle("v108zud", on());
      const kk = key(); H.classList.toggle("v108zud-ord", kk === "ops:ord"); H.classList.toggle("v108zud-ja", lang() === "ja");
      guardOne(); paintStep(); paintRecv(); paintSum(); paintOrdH(); fixKq(); dropOrdEmpty();
      // 開け閉めがまだ閉じた形で描かれていたら（読み込み前に描かれた分）、開いて描き直す
      if (on() && key() === "ops:ship") {
        const closed = [...D.querySelectorAll('#well .tl .ti > b[data-onclick^="shipFold("]')].some((b) => /▼/.test(b.textContent || ""));
        if (closed && !Z.__reopen) { Z.__reopen = 1; openAllSteps(); if (fn("render")) W.render(); setTimeout(() => { Z.__reopen = 0; }, 800); }
      }
    } catch (e) { err("pass", e); }
  }
  const kick = () => { if (!due) { due = 1; Promise.resolve().then(pass); } };
  let mo = null;
  function watch() {
    const w = D.getElementById("well") || D.body;
    if (mo) mo.disconnect();
    mo = new MutationObserver((L) => {
      for (const m of L) {
        const t = m.target;
        if (t && t.nodeType === 1 && (t.closest(".v108zud-st") || t.classList.contains("v108zud-ok"))) continue;
        kick(); return;
      }
    });
    mo.observe(D.body, { childList: true, subtree: true });
  }
  watch();
  // 切り替え（sw）を見て戻す・当て直す
  let lastSw = on();
  setInterval(() => { const s = on(); if (s !== lastSw) { lastSw = s; kick(); if (!s && fn("render")) try { W.render(); } catch (e) { /* 無視 */ } } }, 700);
  kick();
})();
