/* 22.18 jny（画面の層）：
   ① 次にやること（C1・U-P3B・opt.band）：今日の1手の箱（22.06 .z6-one）・見出しの右の「次は〇〇」（rd .k-next）・はじめの設定 n/6 の帯（rd [data-k92cflow]）・
      上の帯の［抜けを埋める］（rd_v94jny .k-jny-next）が同じことを何か所でも言っていた → 上の帯の7段の下に「次にやること」の帯を1つだけ（大きなボタン1つ＋足りない項目の札3つまで・
      今日の1手が別の画面なら小さく1つ）。元の部品は DOM に残して高さ 0・見えないだけにする（display:none にすると 22.08 zud と 22.06 zt が置き場所を取り合って描き直しが止まらない）。
      行き先は帯・7段・左のメニューで同じ所へ行ける（RESULT.md の表）。置き場所は #rdjny の中（#well の外＝#well の文字を探す層に拾われない）。
      ホームは 22.14 の形のまま（今日の1手は「あなたのタスク」の白いカード）。
   ② 前回の続き（N6・C8・opt.cont）：ログインの後、前に見ていた商品から始まるときだけ、上の帯の頭に「前回の続き：〈商品〉［変える］」。商品を変えるか、画面を3回移るか、2分で消える。
   ③ 上の帯を低く（opt.slim）：rd_v118jny.css（html.v118j-slim）。
   描くのは画面の切り替え（RDX.after の後）と押したときだけ。中身が同じなら触らない。新しい見張り・繰り返しのタイマーは作らない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V118JNY;
  const RD = W.RDX;
  if (!V || !RD || V.__v118jny) return;
  V.__v118jny = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const locked = () => { try { return !!(RD.locked && RD.locked()); } catch (e) { return true; } };
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const admin = () => { try { const S = RD.G ? RD.G("SES") : null; return !!(S && S.t === "admin"); } catch (e) { return false; } };
  const sp = () => H.classList.contains("v110sp");
  const tog = (c, b) => { if (H.classList.contains(c) !== !!b) H.classList.toggle(c, !!b); };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ARR = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const mk = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  /* ───── ① 次にやること ───── */
  let BAND = null; // 今の帯の中身（押したときに使う）
  // 行き先の探す文字（22.09 の go.find は文字か正規表現の並び。全部を渡す＝22.10 ball の goG と同じ）
  const findOf = (x) => { const g = x && x.go; const a = g ? (Array.isArray(g.find) ? g.find : [g.find]) : []; return a.filter((y) => (typeof y === "string" && y) || y instanceof RegExp); };
  let WT = { at: 0, k: "", t: "" };
  function wellText() { // #well の見えている文字（visibility:hidden・display:none は入らない）。描き直しのたびに読むので 500ms だけ控える
    const k = curKey(); if (WT.k === k && Date.now() - WT.at < 500) return WT.t;
    const w = D.getElementById("well"); WT = { at: Date.now(), k, t: w ? (w.innerText || "") : "" }; return WT.t;
  }
  function model(key, hero) {
    const S = V.state({ scr: key });
    if (!S.ok) return null;
    const sc = S.scr || { no: 0, missing: [] };
    let main = null, chips = [], more = 0;
    if (sc.no && sc.missing.length) {
      // 押してすぐ光る項目を先に：この画面に今見えている項目 → 別の画面で埋める項目（移って光る）→ この画面の項目でも今は見えないもの
      //（例：国が未確定の規制の画面では、国ごとの項目は出ていない → 「先に販売先国を確定する」が先）
      const wt = wellText();
      const seen = (x) => findOf(x).some((f) => (typeof f === "string" ? wt.indexOf(f) >= 0 : f.test(wt)));
      const M = sc.missing;
      const a = M.filter((x) => x.key === key && seen(x)), b = M.filter((x) => x.key !== key), c = M.filter((x) => x.key === key && !seen(x));
      const L2 = a.concat(b, c);
      main = Object.assign({ kind: "item" }, L2[0]);
      chips = L2.slice(1, 4);
      more = Math.max(0, L2.length - 4);
    } else if (sc.no) {
      // その画面のステップがそろっている：見出しの「次は〇〇」（見えなくした部品）と同じ行き先。押したら同じ部品を押す
      //（v101 deal は data-kbc を外して data-v101-deal-go にするので、どちらでも拾う）
      const kn = hero ? $(".k-next", hero) : null;
      const kb = kn ? kn.getAttribute("data-kbc") || kn.getAttribute("data-v101-deal-go") || "" : "";
      const kl = kn ? ((kn.querySelector("b") || kn).textContent || "").trim() : "";
      if (kn && kl) main = { kind: "key", key: kb, label: kl, full: kn.title || "", flow: 1 };
    }
    let one = null;
    if (S.next) {
      if (!main) main = Object.assign({}, S.next, { kind: "next" });
      else if (!(S.next.key === key || (main.label && main.label === S.next.label))) one = S.next;
    }
    if (!main) return null;
    return { key, no: sc.no || 0, st: sc.st || "", main, chips, more, one, S };
  }
  function sigOf(m) {
    return [V.ver, D.getElementById("lang") ? D.getElementById("lang").value : "", m.key, m.no, m.main.kind, m.main.label, m.main.no, m.chips.map((c) => c.label).join("|"), m.more, m.one ? m.one.label + "@" + m.one.key : ""].join("¦");
  }
  function build(m) {
    const box = mk("div", "v118jb rd-x");
    box.setAttribute("data-z6", "v118jb");
    box.setAttribute("data-noterm", "1");
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", M("次にやること", "Next step", "下一步", "Siguiente paso"));
    const row = mk("div", "v118jb-r");
    const lab = mk("span", "v118jb-l", m.main.kind === "next" ? M("今日の1手", "Today's step", "今日一步", "Paso de hoy") : M("次にやること", "Next step", "下一步", "Siguiente paso"));
    row.appendChild(lab);
    const go = mk("button", "v118jb-go");
    go.type = "button";
    go.setAttribute("data-v118jb", "main");
    const gt = mk("span", "v118jb-gt", m.main.kind === "key" ? M("次は ", "Next: ", "下一步：", "Siguiente: ") + m.main.label : m.main.label);
    go.appendChild(gt);
    go.insertAdjacentHTML("beforeend", ARR);
    go.title = m.main.full || m.main.label;
    row.appendChild(go);
    if (m.chips.length || m.more) {
      const ms = mk("span", "v118jb-ms");
      ms.appendChild(mk("span", "v118jb-ml", M("足りない", "Missing", "缺少", "Falta")));
      m.chips.forEach((c, i) => { const b = mk("button", "v118jb-c", c.label); b.type = "button"; b.setAttribute("data-v118jb", "c" + i); b.title = c.full || c.label; ms.appendChild(b); });
      if (m.more) { const b = mk("button", "v118jb-c v118jb-more", M("ほか ", "+", "其他 ", "+") + m.more); b.type = "button"; b.setAttribute("data-v118jb", "more"); b.title = M("このステップの足りない項目を全部見る", "See all missing items of this step", "查看此步骤缺少的全部项目", "Ver todo lo que falta en este paso"); ms.appendChild(b); }
      row.appendChild(ms);
    }
    if (m.one) {
      const o = mk("button", "v118jb-one");
      o.type = "button";
      o.setAttribute("data-v118jb", "one");
      o.appendChild(mk("span", "v118jb-ol", M("今日の1手", "Today", "今日一步", "Hoy")));
      o.appendChild(mk("span", "v118jb-ot", m.one.label));
      o.insertAdjacentHTML("beforeend", ARR);
      o.title = m.one.full || m.one.label;
      row.appendChild(o);
    }
    box.appendChild(row);
    return box;
  }
  function paintBand() {
    const key = curKey();
    const w = D.getElementById("well");
    const j = D.getElementById("rdjny");
    const hero = w ? $(":scope > .rd-hero", w) : null;
    const base = on("band") && !locked() && !fwd() && !admin() && !sp();
    const want = base && !!w && !!j && key && key !== "dash:home" && !!ten();
    tog("v118j-one", base);
    if (!want) { $$(".v118jb").forEach((x) => x.remove()); tog("v118j-band", false); BAND = null; return; }
    let m = null;
    try { m = model(key, hero); } catch (e) { err("model", e); m = null; }
    if (!m) { $$(".v118jb").forEach((x) => x.remove()); tog("v118j-band", false); BAND = null; return; }
    const sg = sigOf(m);
    // 置き場所：上の帯（#rdjny）の中の最後（7段の下）。#well の外に置く（#well の中の文字を探す層〔22.10 ball の光らせる・ほか〕が帯の札を拾わないように）
    let box = $(":scope > .v118jb", j);
    $$(".v118jb").forEach((x) => { if (x !== box) x.remove(); });
    if (!box || box.__sig !== sg) {
      const nb = build(m);
      nb.__sig = sg;
      if (box) box.replaceWith(nb); else j.appendChild(nb);
      box = nb;
      cnt("band");
    }
    BAND = m;
    // 帯が見えていない（上の帯が別の形で高さ 0 など）ときは、見えなくした部品を 22.17 のまま見せる（行き先を失わない）
    const shown = box.getClientRects().length > 0 && box.offsetHeight > 0;
    if (!shown) cnt("bandHidden");
    tog("v118j-band", shown); tog("v118j-setup", shown && on("setup")); // はじめの設定の行（opt.setup=false で 22.17 のまま見せる）
    tog("v118j-one", base && shown);
  }
  V.paintBand = paintBand;
  const B = () => (W.V110BALL && typeof W.V110BALL.go === "function" ? W.V110BALL : null);
  // 足りない項目の欄へ移って光らせる（22.10 ball の goG と同じ探し方・光らせ方〔k-jnyhit〕。ball の go は探す文字を1つしか渡せないので、ここで全部の文字で探す）
  const visEl = (el) => !!el && !!el.getClientRects().length && getComputedStyle(el).visibility !== "hidden";
  function findIn(w, needles) {
    const cand = $$("h1,h2,h3,h4,h5,summary,button,label,b,strong,dt,li,td,th,p,span,a", w).filter((el) => !el.closest("#rdjny,[data-rdhero],.rd-hero,[data-v110ball],.v118jb") && visEl(el));
    for (const nd of needles) {
      let best = null, bl = 1e9;
      cand.forEach((el) => { const t = (el.innerText || el.textContent || "").trim(); const hit = nd instanceof RegExp ? nd.test(t) : t.indexOf(nd) >= 0; if (t && hit && t.length < bl && t.length < String(nd).length + 120) { best = el; bl = t.length; } });
      if (best) return best;
    }
    return null;
  }
  const HIT = "k-jnyhit";
  function flash(el) {
    const box = el.closest(".rd-card, .k-card, .c, section, li, tr, .rd-x") || el;
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { try { el.scrollIntoView(); } catch (x) { /* 無視 */ } }
    [box, el].forEach((y) => { clearTimeout(y._v118T); y.classList.toggle(HIT, false); void y.offsetWidth; y.classList.toggle(HIT, true); y._v118T = setTimeout(() => y.classList.toggle(HIT, false), 3200); });
    cnt("flash");
  }
  function jump(g, needles) {
    let picked = !g.cty;
    const after = (n) => {
      const w = D.getElementById("well"); if (!w) return;
      if (!picked) { // 規制：国ごとの欄は、その国を選んでから
        const sel = $$("select", w).find((s) => Array.from(s.options).some((o) => (o.textContent || "").trim() === g.cty || o.value === g.cty));
        if (sel) { const o = Array.from(sel.options).find((y) => (y.textContent || "").trim() === g.cty || y.value === g.cty); if (sel.value !== o.value) { sel.value = o.value; sel.dispatchEvent(new Event("change", { bubbles: true })); } picked = true; if (n < 4) { setTimeout(() => after(n + 1), 1000); return; } }
      }
      const el = findIn(w, needles);
      if (el) { flash(el); return; }
      if (n < 4) setTimeout(() => after(n + 1), 1000); else cnt("nojump");
    };
    if (curKey() !== g.k) { RD.goKey(g.k); setTimeout(() => after(0), 700); } else after(0);
  }
  function goItem(x) {
    if (!x) return;
    cnt("go");
    try {
      const b = B();
      if (x.ball && b) {
        // 今日の1手が上の帯の「次の一手」（22.09 の [data-jnynext]・見えなくした部品）と同じなら、22.17 の今日の1手の箱と同じくそれを押す（画面を移って項目を光らせる）
        const nx = $("#rdjny [data-jnynext]");
        const tt = nx ? String(nx.title || nx.textContent || "") : "";
        const lb = String(x.label || "").slice(0, 10);
        if (nx && lb && tt.indexOf(lb) >= 0) { nx.click(); return; }
        b.go(x.ball); return;
      }
      // 足りない項目：その欄へ直に移って光らせる（22.10 ball の goG＝画面を移り、項目の文字の所を光らせる）。ステップの一覧の窓は開かない
      const g = x.go;
      const f = findOf(x);
      if (g && g.k && g.k !== "case" && f.length) { jump(g, f); return; }
      if (b && x.no && x.i >= 0) { b.go({ kind: "jny", step: x.no, label: x.full || x.label, act: { jny: x.no - 1, i: x.i } }); return; }
      if (x.key && RD.goKey) RD.goKey(x.key === "dash:case" ? "dash:home" : x.key);
    } catch (e) { err("go", e); }
  }
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest && e.target.closest("[data-v118jb]");
    if (!t || !BAND) return;
    e.preventDefault();
    const a = t.getAttribute("data-v118jb");
    try {
      if (a === "main") {
        const m = BAND.main;
        if (m.kind === "key") {
          // 見えなくした「次は〇〇」をそのまま押す（v101 deal・v107 buy の行き先の書き換えも生きる）。無ければ同じ行き先へ
          cnt("goKey");
          const kn = $("#well .rd-hero .k-next");
          if (kn) kn.click(); else if (m.key && !/^\w+-/.test(m.key)) RD.goKey(m.key);
        } else goItem(m);
      } else if (a === "one") goItem(BAND.one);
      else if (a === "more") { const s = $(`#rdjny [data-jnys="${BAND.no - 1}"]`); if (s) s.click(); }
      else if (/^c\d$/.test(a)) goItem(BAND.chips[+a.slice(1)]);
    } catch (x) { err("click", x); }
  }, false);

  /* ───── ② 前回の続き ───── */
  const PREV = {}; // このページを開いた時に、もう控えのあった会社コード（＝前のログインの続き）
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i) || ""; if (/^bc20_ten_/.test(k)) PREV[k.slice(9)] = 1; } } catch (e) { /* 無し */ }
  const CONT = { st: "", T: null, at: 0, moves: 0, lastKey: "", tm: 0, loaded: false };
  V.cont = CONT;
  CONT.prev = PREV;
  // ログインのときに前の商品の控え（この端末か、同期サーバーから戻した控え）を読めたか：今のアプリの loadTen を包んで印だけ取る（中身は変えない）
  try {
    if (typeof W.loadTen === "function" && !W.loadTen.__v118jny) {
      const lt0 = W.loadTen;
      const lt = function () { const r = lt0.apply(this, arguments); try { if (r && on("cont")) { CONT.loaded = true; if (CONT.st === "no") CONT.st = ""; } } catch (e) { /* 無し */ } return r; };
      lt.__v118jny = 1;
      W.loadTen = lt;
    }
  } catch (e) { err("loadTen", e); }
  const pid = () => { try { return typeof PID !== "undefined" ? String(PID || "") : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  function contPaint() {
    const j = D.getElementById("rdjny");
    const S = ses();
    if (!(S && S.code) && CONT.st) { // ログアウトした：次のログインで「前回の続き」を出せるように、控えを今の localStorage で取り直す
      CONT.st = ""; CONT.moves = 0; CONT.loaded = false; clearTimeout(CONT.tm);
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i) || ""; if (/^bc20_ten_/.test(k)) PREV[k.slice(9)] = 1; } } catch (e) { /* 無し */ }
    }
    const ok = on("cont") && !!j && !locked() && !fwd() && !admin() && !sp() && !!(S && S.code) && !!ten();
    const idOf = () => { const T = ten(); return T ? String(T.co || "") + "|" + String(T.item || "") : ""; }; // 同じ商品でも TEN の入れ物は同期で入れ替わる → 名前で比べる
    if (ok && !CONT.st) {
      CONT.st = (PREV[S.code] || (CONT.loaded && pid() === "custom")) ? "show" : "no"; CONT.T = idOf(); CONT.at = Date.now(); CONT.lastKey = curKey(); CONT.moves = 0;
      if (CONT.st === "show") { cnt("cont"); clearTimeout(CONT.tm); CONT.tm = setTimeout(() => { CONT.st = "done"; contPaint(); }, 120000); }
    }
    if (CONT.st === "show") {
      const k = curKey();
      if (k !== CONT.lastKey) { CONT.moves++; CONT.lastKey = k; }
      if (idOf() !== CONT.T || CONT.moves >= 3 || Date.now() - CONT.at > 120000) CONT.st = "done";
    }
    // 置き場所：上の帯（#rdjny）のすぐ前（帯の中に置くと、22.09 の上の帯の描き直し〔innerHTML〕で消える。帯の後ろは 22.09 が帯を作り直すので置かない）
    let el = j && j.previousElementSibling && j.previousElementSibling.classList.contains("v118j-cont") ? j.previousElementSibling : null;
    if (!ok || CONT.st !== "show") { $$(".v118j-cont").forEach((x) => x.remove()); return; }
    $$(".v118j-cont").forEach((x) => { if (x !== el) x.remove(); });
    const T = ten();
    const nm = String((T && T.item) || "");
    const sg = nm + "|" + (D.getElementById("lang") ? D.getElementById("lang").value : "");
    if (el && el.__sig === sg) return;
    const n = mk("div", "v118j-cont");
    n.setAttribute("data-noterm", "1");
    n.setAttribute("data-z6", "v118jc"); // 22.06 zt の見張りが自分の札として扱う（入れ替えで見直しを起こさない）
    n.setAttribute("role", "status");
    n.appendChild(mk("span", "v118j-cl", M("前回の続き", "Continuing from last time", "接着上次", "Continúa desde la última vez")));
    const cn = mk("b", "v118j-cn", nm); cn.title = nm; n.appendChild(cn); // スマホ幅は1行で切るので、全部の名前は title に
    const b = mk("button", "v118j-cb", M("変える", "Change", "更换", "Cambiar"));
    b.type = "button";
    b.setAttribute("data-v118jc", "chg");
    b.title = M("ほかの会社・商品を選ぶ", "Choose another company or product", "选择其他公司或商品", "Elegir otra empresa o producto");
    n.appendChild(b);
    n.__sig = sg;
    if (el) el.replaceWith(n); else j.parentNode.insertBefore(n, j);
  }
  V.contPaint = contPaint;
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest && e.target.closest("[data-v118jc]");
    if (!t) return;
    e.preventDefault();
    cnt("contChg");
    try {
      const all = $("#rdjny .v112n-jall") || $("button.k-co");
      if (all) all.click(); else { const s = D.getElementById("rdjnyProd") || D.getElementById("psw"); if (s) s.focus(); }
    } catch (x) { err("contChg", x); }
  }, false);

  /* ───── いつ描くか ───── */
  function pass() {
    cnt("pass");
    try { V.wrap(); } catch (e) { err("wrap", e); }
    tog("v118j-slim", on("slim") && !sp());
    try { paintBand(); } catch (e) { err("band", e); }
    try { contPaint(); } catch (e) { err("cont", e); }
  }
  V.pass = pass;
  let tm = 0, tm2 = 0;
  const a0 = RD.after;
  // 画面を描いた後に1回、1秒後にもう1回（見出しの「次は〇〇」は後から付く層がある）。中身が同じなら触らない
  RD.after = function () { const r = a0.apply(this, arguments); pass(); clearTimeout(tm2); tm2 = setTimeout(pass, 1000); return r; };
  D.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest(".v118jb,.v118j-cont")) return; clearTimeout(tm); tm = setTimeout(pass, 900); }, true);
  D.addEventListener("change", (e) => { if (e.target && (e.target.id === "psw" || e.target.id === "rdjnyProd" || e.target.id === "lang")) { clearTimeout(tm); tm = setTimeout(pass, 900); } }, true);
  if (D.readyState === "complete") setTimeout(pass, 200); else W.addEventListener("load", () => setTimeout(pass, 1800));
})();
