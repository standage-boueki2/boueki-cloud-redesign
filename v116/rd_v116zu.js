/* 22.16 zu（2026-12-12）：STEP 01〜07・商品・案件の画面の「文で説明している所」を図（流れの矢印・丸・アイコン・バー・色の札）に置き換える。
   決め・辞書は logic_v2216zu.js（V116ZU）。見た目は rd_v116zu.css。
   しかた：元の文の要素は DOM に残し、印（data-v116zh）を付けて見せないだけ（ほかの層が読む文は変わらない）。その隣に図（.v116zu-fig）を置く。
     押せる部品（ボタン・リンク・入力欄など）を含む要素には印を付けない＝部品は1つも消えない。図の中の用語は元の用語の印（abbr.k-term など）を写して使う（押すと説明が出る形のまま）。
   描くのは RDX.after の後に1回と、その 1.2秒後に1回（遅れて描かれる区画のため）・押した／選んだ少し後に1回・幅を変えたとき。繰り返しのタイマー・常時の見張りは作らない。
   日本語の画面だけ。物流会社の画面・スマホ専用の画面・ホームでは何もしない（印を外す）。V116ZU.sw = false で全部元へ。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V116ZU;
  const RD = W.RDX;
  if (!V || !RD || V.__v116zu) return;
  V.__v116zu = 1;
  const err = V._err, cnt = V._cnt;
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const HID = "data-v116zh";
  const INTSEL = "button,a,input,select,textarea,summary,[role=button],[role=tab],[role=link],[role=checkbox],[data-onclick],[onclick]";
  const norm = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const lang = () => { const l = Dc.getElementById("lang"); return (l && l.value) || "ja"; };
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const locked = () => { try { return !!(RD.locked && RD.locked()); } catch (e) { return false; } };
  const sp = () => H.classList.contains("v110sp");
  const setAttr = (el, k, v) => { if (v == null) { if (el.hasAttribute(k)) el.removeAttribute(k); } else if (el.getAttribute(k) !== v) el.setAttribute(k, v); };
  const hasCtl = (el) => el.matches(INTSEL) || !!el.querySelector(INTSEL);
  // エンジン（22.07 zu）が丸ごと言い直した塊なら、その塊（data-z7urw の付いた要素）を返す。一部の言い直し（data-z7up）はその span のまま
  const chunkOf = (s) => { const p = s.parentElement; return s.hasAttribute("data-z7ut") && p && p.hasAttribute("data-z7urw") && p.childNodes.length === 1 ? p : s; };

  /* ───── 図の部品 ───── */
  const mk = (tag, cls, txt) => { const e = Dc.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  // 元の要素を隠し、その隣（after／before）に図を置く。同じ元の文なら作り直さない
  function place(src, id, build, where) {
    if (!src || !src.isConnected) return null;
    if (hasCtl(src)) { cnt("ctlSkip"); unhide(src); return null; } // 押せる部品を含む要素は隠さない（隠した後でほかの層が部品を足したときも、元に戻す）
    // もともと見えていない所（アプリが隠した段落・閉じた区画）には図を出さない
    if (src.hasAttribute(HID)) { if (src.parentElement && !src.parentElement.getClientRects().length) { unhide(src); return null; } }
    else if (!src.getClientRects().length) return null;
    const sig = id + "|" + norm(src.textContent);
    const old = src.__v116f;
    if (old && old.isConnected && src.__v116s === sig && src.getAttribute(HID) === id) return old;
    if (old && old.isConnected) old.remove();
    const f = build();
    if (!f) { unhide(src); return null; }
    f.classList.add("v116zu-fig");
    f.setAttribute("data-v116zf", id);
    f.setAttribute("data-noi18n", "1");
    f.setAttribute("data-noterm", "1"); // 22.12・22.13 の添え字（（＝意味））を図の中に入れない。22.16 の word の印（点線＋?）はこれを見ないので付く
    f.__src = src;
    if (where === "before") src.before(f); else src.after(f);
    src.__v116f = f; src.__v116s = sig;
    setAttr(src, HID, id);
    cnt("fig:" + id);
    return f;
  }
  function unhide(src) { if (!src) return; if (src.__v116f && src.__v116f.isConnected) src.__v116f.remove(); src.__v116f = null; src.__v116s = null; setAttr(src, HID, null); }
  // 隠すだけ（図は置かない・同じことが近くの図や数で見えているもの）
  function hideOnly(src, id) { if (!src || !src.isConnected) return false; if (hasCtl(src)) { if (src.getAttribute(HID) === id) setAttr(src, HID, null); return false; } setAttr(src, HID, id); src.__v116s = id; cnt("hide:" + id); return true; }
  // 流れの札：["A","B","C"] → A → B → C（矢印は飾り＝読み上げは「A、B、C」）
  function flow(items, cls, label) {
    const f = mk("span", "v116zu-flow" + (cls ? " " + cls : ""));
    f.setAttribute("role", "img");
    f.setAttribute("aria-label", label || items.join("、"));
    items.forEach((t, i) => {
      if (i) { const a = mk("span", "v116zu-ar", "→"); a.setAttribute("aria-hidden", "true"); f.appendChild(a); }
      const c = mk("span", "v116zu-st"); c.setAttribute("aria-hidden", "true");
      if (t && t.nodeType) c.appendChild(t); else c.textContent = t;
      f.appendChild(c);
    });
    return f;
  }
  // 進み具合のバー（n/m）。文字は「n/m」だけ
  function bar(n, m, cls) {
    const f = mk("span", "v116zu-bar" + (cls ? " " + cls : ""));
    const pc = m > 0 ? Math.max(0, Math.min(100, Math.round((n / m) * 100))) : 0;
    const tr = mk("span", "v116zu-tr"); const fl = mk("span", "v116zu-fl"); fl.style.width = pc + "%"; tr.appendChild(fl);
    tr.setAttribute("aria-hidden", "true");
    f.appendChild(tr);
    f.appendChild(mk("b", "v116zu-n", n + "/" + m));
    if (m > 0 && n >= m) f.classList.add("ok");
    f.setAttribute("title", n + "/" + m + "（" + pc + "%）");
    return f;
  }
  // 図の中の用語（CIF・GST・VAT・関税 など）は HTML の文字のまま置く＝22.16 の word が自動で「点線＋?」の印を付ける（word の NOTE 12/12 19:50）
  function term(word) { const s = mk("span", "v116zu-term", word); return s; }

  /* ───── ① 業種の1行（22.10 must）：「🧭 この商品（酒類）で要るものを AI商社マンが選んでいます。」→「🧭 業種：酒類」の札 ───── */
  function catPass(well) {
    const t = $(".v110m-bar > .v110m-t", well);
    if (!t) return;
    const b = $("b", t); const cat = b ? norm(b.textContent) : "";
    if (!cat) return;
    place(t, "cat", () => { const f = mk("span", "v116zu-cat"); f.appendChild(mk("span", "v116zu-ic", "🧭")); f.appendChild(Dc.createTextNode("業種：")); f.appendChild(mk("b", "", cat)); f.setAttribute("title", norm(t.textContent)); return f; });
  }

  /* ───── ② はじめの設定（k92c-flow）：手順の名前を短く（貿易ジャーニーの名前）。ボタンの全文は title と aria-label に ───── */
  function setupPass(well) {
    $$(".k92c-flow .k92c-st", well).forEach((btn) => {
      const t = $(":scope > .k92c-t", btn);
      if (!t) return;
      const full = norm(t.textContent);
      const s = V.SHORT[full];
      if (!s) return;
      let x = $(":scope > .v116zu-sh", btn);
      if (!x) { x = mk("span", "v116zu-sh"); x.setAttribute("aria-hidden", "true"); t.after(x); cnt("setup+"); }
      if (x.textContent !== s) x.textContent = s;
      setAttr(t, HID, "setup");
      if (!btn.getAttribute("title")) { btn.setAttribute("title", full); btn.setAttribute("data-v116zt", "1"); }
      if (!btn.getAttribute("aria-label")) { btn.setAttribute("aria-label", full + (btn.classList.contains("nx") ? "（次）" : "")); btn.setAttribute("data-v116za", "1"); }
    });
  }

  /* ───── ③ STEP の行：「STEP 0N 名前：条件の文 いま n/m」→「STEP 0N 名前」＋条件の流れの札＋バー ───── */
  function condOf(txt) { const r = V.COND.find(([re]) => re.test(txt)); return r ? r[1] : null; }
  function stepPass(well) {
    // 22.08 zud（書類・出荷・受注）：<p class="v108zud-st"><b>STEP 07 …</b>：条件<span class="v108zud-stc">いま n/m</span></p>
    if (V.on("s7")) $$("p.v108zud-st", well).forEach((p) => {
      const b = $(":scope > b", p), c = $(":scope > .v108zud-stc", p);
      if (!b) return;
      let cond = ""; p.childNodes.forEach((n) => { if (n.nodeType === 3) cond += n.data; });
      cond = norm(cond).replace(/^：/, "");
      const items = condOf(cond); if (!items) return;
      const m = c ? norm(c.textContent).match(/(\d+)\s*\/\s*(\d+)/) : null;
      place(p, "step7", () => { const f = mk("p", "v116zu-step"); f.appendChild(mk("b", "", norm(b.textContent))); f.appendChild(flow(items, "", cond)); if (m) f.appendChild(bar(+m[1], +m[2])); f.setAttribute("aria-label", norm(p.getAttribute("aria-label") || p.textContent)); return f; });
    });
    // 22.08 zuc（バイヤー開拓・案件）：<p class="z8c-step"><b>STEP 05 …</b><span class="z8c-why">条件</span><span class="z8c-n">n/m</span><span class="z8c-left ok">そろっています</span></p>
    $$("p.z8c-step", well).forEach((p) => {
      // p の中にボタン（案件の「やりとりで決める」）があることもあるので、p は隠さず中の部品ごとに図へ
      const why = $(":scope > .z8c-why", p), n = $(":scope > .z8c-n", p), left = $(":scope > .z8c-left", p);
      if (!why) return;
      const wt = norm(why.textContent); const items = condOf(wt); if (!items) return;
      place(why, "step5", () => flow(items, "", wt));
      const m = n ? norm(n.textContent).match(/^(\d+)\s*\/\s*(\d+)$/) : null;
      if (m) place(n, "step5n", () => bar(+m[1], +m[2]));
      if (left && left.classList.contains("ok")) place(left, "step5ok", () => { const l = mk("span", "v116zu-left ok", "✓"); l.setAttribute("title", norm(left.textContent)); l.setAttribute("aria-label", norm(left.textContent)); return l; });
    });
    // 見積・契約（deal）：<span class="v101d-d6">STEP 06 見積・契約：83%（5/6項目）</span> →「STEP 06 見積・契約」＋バー
    $$(".v101d-dh > .v101d-d6", well).forEach((s) => {
      const t = norm(s.textContent); const m = t.match(/^(STEP 0\d [^：:]+)[：:]\s*\d+%（(\d+)\/(\d+)項目）$/);
      if (!m) return;
      place(s, "step6", () => { const f = mk("span", "v116zu-steph"); f.appendChild(mk("span", "v116zu-sn", m[1])); f.appendChild(bar(+m[2], +m[3])); f.setAttribute("role", "status"); f.setAttribute("aria-label", t); return f; });
    });
    // 22.08 zub・zuc の辞書で言い直した見出しの中の STEP の行（商品・販売先国・規制・営業資料・商談）：<span data-z7up|data-z7ut>STEP 0N 名前：条件</span>
    $$("[data-z7up],[data-z7ut]", well).forEach((s) => {
      if (s.closest(".v116zu-fig")) return;
      const t = norm(s.textContent);
      const mm = t.match(/^(STEP 0\d [^：:]+)[：:](.+)$/);
      if (!mm) return;
      const items = condOf(norm(mm[2])); if (!items) return;
      // エンジンが丸ごと言い直した塊（<h2 data-z7urw><span data-z7ut>…</span></h2>）は塊ごと隠して、同じ形の要素を隣に置く（塊の中に足すとエンジンが言い直しをやめるため）
      const host = chunkOf(s);
      const tag = host === s ? "span" : (/^H[1-6]$/.test(host.tagName) ? host.tagName.toLowerCase() : "div");
      // 図は元の前に置く（22.09 の k92c-cap は「次の要素の直前に cap があるか」で足すかを決めるため、間に入ると cap が増え続ける）
      place(host, "stepH", () => { const f = mk(tag, "v116zu-steph"); f.appendChild(mk("span", "v116zu-sn", mm[1])); f.appendChild(flow(items, "", mm[2])); f.setAttribute("aria-label", t); return f; }, "before");
    });
    // 規制の「全体 0/7項目・0%（3か国の □ を全部済みにすると次へ）」→ バー＋「0/7」
    const all = $("#v100fReg p.v100f-rh .v100f-all", well);
    if (all) {
      const t = norm(all.textContent); const m = t.match(/(\d+)\s*\/\s*(\d+)\s*項目/);
      if (m) place(all, "regAll", () => { const f = mk("span", "v116zu-rega"); f.appendChild(bar(+m[1], +m[2])); f.setAttribute("aria-label", t); f.setAttribute("title", t); return f; });
    }
  }

  /* ───── ④ 税：関税込み概算を「積み上げのバー」に（商品の通関統計の表・規制の輸入時の税） ───── */
  function taxCellPass(well) {
    // 商品（item）：「関税込み概算＝FOB の 1.09 倍（FOB＋税）。税だけなら FOB の 0.09 倍」
    $$("td.v56tariff-ac .v107c-x", well).forEach((x) => {
      const t = norm(x.textContent); const m = t.match(/FOB\s*の\s*([\d.]+)\s*倍/); const m2 = t.match(/税だけなら\s*FOB\s*の\s*([\d.]+)\s*倍/);
      if (!m) return;
      place(x, "taxc", () => {
        const k = parseFloat(m[1]), tx = m2 ? parseFloat(m2[1]) : Math.max(0, k - 1);
        const f = mk("span", "v116zu-tax"); f.setAttribute("role", "img"); f.setAttribute("aria-label", t);
        const tr = mk("span", "v116zu-tx"); tr.setAttribute("aria-hidden", "true");
        const a = mk("span", "v116zu-fob"); const b = mk("span", "v116zu-tt");
        const tot = 1 + tx; a.style.width = Math.round((1 / tot) * 100) + "%"; b.style.width = Math.max(2, Math.round((tx / tot) * 100)) + "%";
        tr.appendChild(a); tr.appendChild(b); f.appendChild(tr);
        const lg = mk("span", "v116zu-txl"); lg.setAttribute("aria-hidden", "true"); lg.appendChild(mk("b", "", "×" + m[1]));
        // まとめ役（12/13）：22.07 zub の直し「税だけなら FOB の n 倍」を図でも見せる（倍率の読み違いを防いだ直しを消さない）
        if (m2) lg.appendChild(mk("span", "v116zu-txo", "税だけ ×" + m2[1]));
        f.appendChild(lg); f.setAttribute("title", t);
        return f;
      });
    });
    // 規制（ops:reg）：<ul class="v107c-tl"><li>課税価格（CIF）＝ US$14.80…</li><li>① 関税 0%…＝ US$0.00</li><li>② GST 9%…＝ US$1.33</li><li>税の合計…</li><li>関税込み概算 ＝ … ＝ US$16.13 以上（FOB の 1.09 倍）</li></ul>
    $$("#rO .v107c-tax ul.v107c-tl", well).forEach((ul) => {
      const lis = $$(":scope > li", ul);
      if (lis.length < 3) return;
      const money = (s) => { const m = String(s).match(/US\$\s?([\d,]+(?:\.\d+)?)/g); return m ? m[m.length - 1].replace(/US\$\s?/, "") : null; };
      const num = (s) => parseFloat(String(s || "0").replace(/,/g, "")) || 0;
      let base = null, total = null, ratio = null, taxOnly = null, extra = false; const taxes = [];
      lis.forEach((li) => {
        const t = norm(li.textContent);
        // まとめ役（12/13）：⚠（要確認・参考値）や「関税が 25% なら：…」の別の計算がある国（ケニア・タンザニアなど）は図にしない。
        // 図にすると ⚠ と別の計算が見えなくなり、別の計算の行の「込み概算」を合計と取り違えていた（ケニアで US$13,446・×0.87 と出た）
        if (/⚠|なら\s*[：:]/.test(t)) extra = true;
        if (/^課税価格/.test(t)) base = { v: money(t), li, t };
        else if (/^[①-⑩]/.test(t)) {
          const nm = t.replace(/^[①-⑩]\s*/, "").split(/[\s（(]/)[0]; const rt = (t.match(/([\d.]+%)/) || [])[1] || "";
          // 22.07 cty の直し「何にかかるか」（課税価格＋関税…に）と「参考値」の印は図でも残す
          const on = (t.match(/（([^（）]*に)）/) || [])[1] || "";
          taxes.push({ nm, rt, v: money(t), li, on: /＋/.test(on) ? on : "", ref: /参考値/.test(t) });
        }
        else if (/^税の合計/.test(t)) { const r = t.match(/FOB\s*の\s*([\d.]+)\s*倍/); taxOnly = r ? r[1] : null; }
        else if (/^関税込み概算/.test(t)) { total = money(t); const r = t.match(/FOB\s*の\s*([\d.]+)\s*倍/); ratio = r ? r[1] : null; }
        else extra = true; // 知らない行がある＝図に入らない中身がある → 文のまま
      });
      if (extra) { if (ul.getAttribute(HID)) unhide(ul); cnt("taxrKeep"); return; }
      if (!base || !base.v || !total) return;
      place(ul, "taxr", () => {
        const f = mk("div", "v116zu-taxr");
        const sum = num(base.v) + taxes.reduce((s, x) => s + num(x.v), 0) || 1;
        const tr = mk("div", "v116zu-tx v116zu-tx2"); tr.setAttribute("aria-hidden", "true");
        const sb = mk("span", "v116zu-fob"); sb.style.width = Math.round((num(base.v) / sum) * 100) + "%"; tr.appendChild(sb);
        taxes.forEach((x, i) => { const s = mk("span", "v116zu-tt v116zu-t" + (i % 3)); s.style.width = Math.max(num(x.v) > 0 ? 2 : 0, Math.round((num(x.v) / sum) * 100)) + "%"; tr.appendChild(s); });
        f.appendChild(tr);
        const lg = mk("div", "v116zu-lg");
        const c0 = mk("span", "v116zu-lc v116zu-c0"); c0.appendChild(Dc.createTextNode("課税価格（")); c0.appendChild(term("CIF")); c0.appendChild(Dc.createTextNode("）")); c0.appendChild(mk("b", "", " US$" + base.v)); lg.appendChild(c0);
        taxes.forEach((x, i) => { const c = mk("span", "v116zu-lc v116zu-c" + (1 + (i % 3))); lg.appendChild(mk("span", "v116zu-pl", "＋")); c.appendChild(term(x.nm)); if (x.rt) c.appendChild(Dc.createTextNode(" " + x.rt)); if (x.on) c.appendChild(mk("span", "v116zu-on", "（" + x.on + "）")); c.appendChild(mk("b", "", " US$" + x.v)); if (x.ref) c.appendChild(mk("span", "v116zu-on", "（参考値）")); lg.appendChild(c); });
        lg.appendChild(mk("span", "v116zu-pl", "＝"));
        const ct = mk("span", "v116zu-lc v116zu-sum"); ct.appendChild(mk("b", "", "US$" + total + "〜")); if (ratio) ct.appendChild(Dc.createTextNode("（×" + ratio + (taxOnly ? "・税だけ ×" + taxOnly : "") + "）")); lg.appendChild(ct);
        f.appendChild(lg);
        f.setAttribute("role", "group"); f.setAttribute("aria-label", lis.map((l) => norm(l.textContent)).join("／"));
        return f;
      });
    });
  }

  /* ───── ⑤ 商品：AI の理解の箱の最後の文 →「✓ 商品の情報 → 次：〇〇」と「⚠ 営業資料：あと n項目（〇〇）」 ───── */
  function ai7Pass(well) {
    const box = $("#sec-7", well); if (!box) return;
    const b = $$("b", box).find((x) => /^商品の情報はそろいました/.test(norm(x.textContent)));
    if (!b) return;
    const host = b.parentElement;
    // b から営業資料へのボタンの前までをまとめて1つの span に入れる（入れるのは文字と span・b だけ。ボタンは外に残す）
    let wrap = b.previousElementSibling && b.previousElementSibling.classList.contains("v116zu-w") ? b.previousElementSibling : null;
    if (b.parentElement && b.parentElement.classList.contains("v116zu-w")) wrap = b.parentElement;
    if (!wrap) {
      const nodes = []; let n = b;
      while (n && !(n.nodeType === 1 && (n.matches(INTSEL) || n.querySelector && n.querySelector(INTSEL) || n.hasAttribute("data-v68summ")))) { nodes.push(n); n = n.nextSibling; }
      wrap = mk("span", "v116zu-w"); host.insertBefore(wrap, b); nodes.forEach((x) => wrap.appendChild(x)); cnt("ai7wrap");
    }
    const t = norm(wrap.textContent);
    const nx = (t.match(/次は「([^」]+)」/) || [])[1] || "";
    const left = t.match(/あと\s*(\d+)\s*項目（(.+?)）\s*足りません/);
    place(wrap, "ai7", () => {
      const f = mk("span", "v116zu-ai7");
      const a = mk("span", "v116zu-ok"); a.appendChild(flow(["✓ 商品の情報", nx ? "次：" + nx : "次へ"], "v116zu-fl2", "商品の情報はそろいました。" + (nx ? "次は" + nx : ""))); f.appendChild(a);
      if (left) { const w2 = mk("span", "v116zu-warn", "⚠ 営業資料：あと " + left[1] + "項目（" + left[2] + "）"); f.appendChild(w2); }
      f.setAttribute("title", t);
      return f;
    });
  }

  /* ───── ⑥ 販売先国：「最初の一歩：A → B → C」を流れの札に ───── */
  function ctyPass(well) {
    $$("[data-z7ut], [data-z7up]", well).forEach((s) => {
      if (s.closest(".v116zu-fig")) return;
      const t = norm(s.textContent); const m = t.match(/^最初の一歩[：:](.+)$/); if (!m) return;
      const segs = m[1].split(/\s*→\s*/).filter(Boolean); if (segs.length < 2) return;
      const items = segs.map((sg) => { const r = V.FLOW.find(([re]) => re.test(sg)); return r ? r[1] : sg.slice(0, 6); });
      place(chunkOf(s), "first", () => { const f = mk("span", "v116zu-first"); f.appendChild(mk("span", "v116zu-k", "最初の一歩")); f.appendChild(flow(items, "", t)); f.setAttribute("title", t); return f; }, "before");
    });
  }

  /* ───── ⑦ 規制：確かめる点の説明の文（Nice to Have＝sug の提案へ）・「取引の前に、輸入者と分担を決めてください。」 ───── */
  function regPass(well) {
    $$("#rO .v92o-pts details > p.v92o-dt", well).forEach((p) => {
      if (p.hasAttribute("data-z7urw") || p.hasAttribute("data-z7usrc") || p.hasAttribute("data-z7ud")) return;
      const t = norm(p.textContent);
      if (!t || /^発行|出どころ|準備\s*約/.test(t)) return;
      hideOnly(p, "regdt");
    });
    $$("#rO p[data-z7urw='r22']", well).forEach((p) => hideOnly(p, "reg22"));
  }

  /* ───── ⑧ バイヤー開拓：見本の行の「見本の例：…／公開情報（見本）／見本（架空）の会社です」→「見本（架空）」の札1つ・数の4枚を流れに ───── */
  function dbPass(well) {
    $$("table.v71tb td.v71why", well).forEach((td) => {
      const tr = td.parentElement; if (!tr || !$(".v71vf", tr)) return; // 見本の行だけ
      const sp1 = $$(":scope > span", td);
      if (!sp1.length || !sp1.every((s) => /見本|架空/.test(norm(s.textContent)))) return;
      const host = sp1[0];
      if (sp1.some((s) => hasCtl(s))) return;
      // 1つ目の span の隣に札、残りは隠すだけ
      place(host, "dbw", () => { const f = mk("span", "v116zu-smp", "見本（架空）"); f.setAttribute("title", sp1.map((s) => norm(s.textContent)).join("／")); return f; });
      sp1.slice(1).forEach((s) => hideOnly(s, "dbw2"));
    });
    // 数の4枚（連絡した相手 → 返信が届いた相手 → 商談が進んでいる相手 → 見積・契約の段階）＝ 流れの矢印でつなぎ、名前を短く（全文は title）
    const SH = { "連絡した相手": "連絡", "返信が届いた相手": "返信", "商談が進んでいる相手": "商談", "見積・契約の段階": "見積・契約" };
    const tiles = $$(".rd-tiles .rd-tile", well).filter((t) => { const b = $("b", t); return b && SH[norm(b.textContent)] != null; });
    // まとめ役（12/13）：既定で外す（V116ZU.opt.dbTile = true で入る）。22.08 の「バイヤーの段階（じょうご）」の図（v103zs の db-fun）は
    // 札の名前（連絡した相手 n社…）を画面の文から読むので、名前を短くすると図が消えていた（回帰 t_must8）。じょうごの図が同じ流れを見せている
    if (tiles.length >= 3 && V.opt.dbTile === true) {
      const host = tiles[0].parentElement; if (host && !host.classList.contains("v116zu-funl")) host.classList.add("v116zu-funl");
      tiles.forEach((t) => {
        const b = $("b", t); const full = norm(b.textContent);
        place(b, "dbt", () => { const f = mk("b", "v116zu-tl", SH[full]); f.setAttribute("title", full); return f; });
        $$(".rd-ts", t).forEach((x) => hideOnly(x, "dbts"));
        if (!t.getAttribute("title")) { t.setAttribute("title", full); t.setAttribute("data-v116zt", "1"); }
      });
    }
  }

  /* ───── ⑩ 出荷（ops:ship）：手順の「（済み）」「（いまここ）」＝左の丸（✓・番号）と色で分かる → 文字は消し、読み上げは li の aria-current・aria-description に ───── */
  function shipPass(well) {
    $$("ol.v107s-steps > li .v107o-sr, ol.v107o-steps > li .v107o-sr", well).forEach((sr) => {
      const li = sr.closest("li"); const t = norm(sr.textContent).replace(/[（）()]/g, "");
      if (!li || !t) return;
      if (hideOnly(sr, "shipsr")) { setAttr(li, "aria-description", t); if (li.classList.contains("now")) setAttr(li, "aria-current", "step"); li.setAttribute("data-v116zad", "1"); }
    });
  }
  /* ───── ⑪ 商品の登録（up）：「①商品情報 ②価格表・寸法 ③成分表 の3つがそろうと、AI が正確に読めます。」→ 3つの札 ＋ → 🤖 ───── */
  function upPass(well) {
    $$("[data-z7ut], [data-z7up]", well).forEach((s) => {
      if (s.closest(".v116zu-fig")) return;
      const t = norm(s.textContent); const m = t.match(/^①(.+?)\s*②(.+?)\s*③(.+?)\s*の3つがそろうと、?AI が正確に読めます。?$/);
      if (!m) return;
      place(chunkOf(s), "up3", () => { const f = mk("span", "v116zu-up3"); f.appendChild(flow([m[1] + " ＋ " + m[2] + " ＋ " + m[3], "🤖 正確に読む"], "", t)); f.setAttribute("title", t); return f; }, "before");
    });
  }
  /* ───── ⑫ 規制：止まる警告の説明（r25）を1行に ───── */
  function regWarnPass(well) {
    $$("#rO .v54r-st.warn [data-z7ut], #rO .v54r-st.warn [data-z7up]", well).forEach((s) => {
      if (s.closest(".v116zu-fig")) return;
      const t = norm(s.textContent); if (!/^必須の手続きが残っています。済んだら「対応済みにする」を押してください。$/.test(t)) return;
      place(chunkOf(s), "r25", () => { const f = mk("span", "v116zu-r25", "済んだら「対応済みにする」"); f.setAttribute("title", t); return f; }, "before");
    });
  }

  /* ───── ⑬ 短い札にする文（エンジンが言い直した塊も）：バイヤー開拓の「AI につながっていないため、見本（架空）のリストです。」・規制の「ほかに必須 n件：〇〇（下の「確かめる点」）」 ───── */
  const SHORTS = [
    { k: "db", id: "dbins", re: /^AI\s?(?:エンジン)?\s?につながっていないため、見本（架空）のリストです。$/, to: () => "🧪 見本（AI 未接続）", cls: "v116zu-smp" },
    { k: "ops:reg", id: "r26", re: /^(ほかに必須 \d+件：.+?)（下の「確かめる点」）$/, to: (m) => m[1] + " ↓" }
  ];
  function shortPass(well, k) {
    const L = SHORTS.filter((x) => x.k === k); if (!L.length) return;
    $$("[data-z7ut], [data-z7up]", well).forEach((s) => {
      if (s.closest(".v116zu-fig")) return;
      const t = norm(s.textContent);
      L.forEach((x) => { const m = t.match(x.re); if (!m) return; place(chunkOf(s), x.id, () => { const f = mk("span", x.cls || "v116zu-one", x.to(m)); f.setAttribute("title", t); return f; }, "before"); });
    });
  }
  /* ───── ⑭ 商品の表の「未登録（例：…）」→「未登録」（例は title に） ───── */
  function exPass(well) {
    $$("table.v68ptbl td > span.mute", well).forEach((sp) => {
      const t = norm(sp.textContent); const m = t.match(/^未登録（例：(.+)）$/); if (!m) return;
      place(sp, "ex", () => { const f = mk("span", "mute", "未登録"); f.setAttribute("title", "例：" + m[1]); return f; });
    });
  }

  /* ───── ⑨ 案件の詳細：流れの図の説明（％の数え方）は図の title へ（辞書 zu16-a01 で消す）＝ここでは title を付けるだけ ───── */
  function casPass(well) {
    $$(".v113d-fun .v109p2-leg", well).forEach((l) => { const ol = l.closest(".v113d-fun") && $("ol.v113d-fu", l.closest(".v113d-fun")); if (ol && !ol.getAttribute("title")) { ol.setAttribute("title", norm(l.textContent)); ol.setAttribute("data-v116zt", "1"); } hideOnly(l, "funleg"); });
  }

  /* ───── 描く ───── */
  let busy = 0;
  function sweep() {
    $$(".v116zu-fig").forEach((f) => { const s = f.__src; if (!s || !s.isConnected || !s.getAttribute(HID)) f.remove(); });
  }
  function unpaint() {
    $$("[" + HID + "]").forEach((e) => { e.removeAttribute(HID); e.__v116f = null; e.__v116s = null; });
    $$(".v116zu-fig, .v116zu-sh").forEach((f) => f.remove());
    $$("[data-v116zt]").forEach((e) => { e.removeAttribute("title"); e.removeAttribute("data-v116zt"); });
    $$("[data-v116za]").forEach((e) => { e.removeAttribute("aria-label"); e.removeAttribute("data-v116za"); });
    $$("[data-v116zad]").forEach((e) => { e.removeAttribute("aria-description"); e.removeAttribute("aria-current"); e.removeAttribute("data-v116zad"); });
    $$(".v116zu-funl").forEach((e) => e.classList.remove("v116zu-funl"));
    $$(".v116zu-w").forEach((w) => { const p = w.parentElement; if (p) { while (w.firstChild) p.insertBefore(w.firstChild, w); w.remove(); } });
    if (H.classList.contains("v116zu")) H.classList.remove("v116zu");
  }
  function paint() {
    if (busy) return;
    busy = 1;
    try {
      const k = curKey();
      const well = Dc.getElementById("well");
      const ok = V.on() && well && lang() === "ja" && !fwd() && !locked() && !sp() && V.SCR.indexOf(k) >= 0;
      if (!ok) { if (Dc.querySelector("[" + HID + "], .v116zu-fig, .v116zu-sh")) unpaint(); return; }
      if (!H.classList.contains("v116zu")) H.classList.add("v116zu");
      V.addDict();
      sweep();
      if (V.on("cat")) catPass(well);
      if (V.on("setup")) setupPass(well);
      if (V.on("step")) stepPass(well);
      if (V.on("tax") && (k === "item" || k === "ops:reg")) taxCellPass(well);
      if (V.on("ai7") && k === "item") ai7Pass(well);
      if (V.on("cty") && k === "cty") ctyPass(well);
      if (V.on("reg") && k === "ops:reg") regPass(well);
      if (V.on("db") && k === "db") dbPass(well);
      if (V.on("cas") && k === "dash:case") casPass(well);
      if (V.on("step") && V.on("s7") && (k === "ops:ship" || k === "ops:ord")) shipPass(well);
      if (V.on("step") && k === "up") upPass(well);
      if (V.on("reg") && k === "ops:reg") regWarnPass(well);
      if (V.on("step")) shortPass(well, k);
      if (V.on("tax") && k === "item") exPass(well);
      // 隠した要素のうち、今は使っていない種類（opt で外したもの）を戻す
      $$("[" + HID + "]", well).forEach((e) => { const id = e.getAttribute(HID); const o = { cat: "cat", setup: "setup", step7: "s7", step5: "step", step5n: "step", step5ok: "step", step6: "step", shipsr: "s7", up3: "step", r25: "reg", dbins: "step", r26: "step", ex: "tax", stepH: "step", regAll: "step", taxc: "tax", taxr: "tax", ai7: "ai7", first: "cty", regdt: "reg", reg22: "reg", dbw: "db", dbw2: "db", dbt: "db", dbts: "db", funleg: "cas" }[id]; if (o && !V.on(o)) unhide(e); });
      cnt("paint");
      try { if (W.V116WORD && typeof W.V116WORD.mark === "function" && well.querySelector(".v116zu-fig")) W.V116WORD.mark(); } catch (e) { err("word", e); }
    } catch (e) { err("paint", e); } finally { busy = 0; }
  }
  V.paint = paint;
  V.unpaint = unpaint;
  // V.sw を切り替えたとき（試験・まとめ役の確かめ）は V.paint() を呼ぶ
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v116zu) {
    const fn = function () { const r = a0.apply(this, arguments); try { paint(); later(1200); } catch (e) { err("after", e); } return r; };
    fn.__v116zu = 1;
    RD.after = fn;
  }
  let due = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  Dc.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest(".v116zu-fig")) return; later(1100); }, true);
  Dc.addEventListener("change", (e) => { if (e.target && (e.target.id === "lang" || e.target.id === "psw" || e.target.id === "rdjnyProd")) later(1300); }, true);
  W.addEventListener("resize", () => later(300));
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", () => paint()); else paint();
})();
