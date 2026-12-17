/* 22.19 zxa（2026-12-17）：同じ画面で同じことを2回言う所を1つに（設定と説明は logic_v2219zxa.js）。
   しかた：見せない要素に data-v119xh（CSS で display:none）。文字の一部は span[data-v119xh][data-v119xc] で包む（元の文字は DOM に残る＝ほかの層の textContent はそのまま）。
     足した文字は data-v119xn（見出しの値・閉じるの文字）。ボタンの見える文字を減らす時は、全文を title・aria-label に残す（無い時だけ足す・印 data-v119xk）。
   いつ：RDX.after（仕上げ）の後に1回＋60ms 後＋1.2秒後、押した／選んだ 1.1秒後、窓（#dw）を開いた直後と 0.3秒後。繰り返しのタイマー・常時の見張りは作らない。
     同じ形なら何も書き換えない。#well の直下の子は足し引きしない。
   どこで：荷主の画面（日本語・英中西とも：決まりは文字でなく作り〔行き先・数・値〕で見る）。物流会社・ログイン前・スマホ専用の画面（html.v110sp）は何もしない（入れたものを外す）。
   切り替え：V119ZXA.sw = false で全部外す（22.18.1＋ほかの層と同じ）。V119ZXA.opt.<組> = false; V119ZXA.repaint() で1組ずつ。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V119ZXA;
  const RD = W.RDX;
  if (!V || typeof V !== "object" || V.__v119zxaRd) return;
  V.__v119zxaRd = 1;
  const err = V._err, cnt = V._cnt;
  if (!RD) { err("load", "RDX が無い"); return; }
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const HID = "data-v119xh", NEW = "data-v119xn", CUT = "data-v119xc", KF = "data-v119xk";
  const norm = (s) => String(s || "").replace(/[\s　]+/g, " ").trim();
  const curKey = () => { try { return (RD.curKey && RD.curKey()) || ""; } catch (e) { return ""; } };
  const lang = () => { const l = Dc.getElementById("lang"); return (l && l.value) || "ja"; };
  const L4 = (ja, en, zh, es) => ({ ja, en, zh, es })[lang()] || ja;
  const fwd = () => { try { return !!(RD.isFwd && RD.isFwd()); } catch (e) { return false; } };
  const locked = () => { try { return !!(RD.locked && RD.locked()); } catch (e) { return false; } };
  const sp = () => H.classList.contains("v110sp");
  const vis = (e) => { if (!e || !e.isConnected) return false; const r = e.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false; const s = getComputedStyle(e); return s.display !== "none" && s.visibility !== "hidden"; };
  const on = (g) => V.sw !== false && V.opt[g] !== false;
  V.log = V.log || {};
  const note = (id, k, t, cls, to) => { const key = k + "\t" + id; if (!V.log[key]) V.log[key] = { k, id, cls: cls || "no", to: to || "", t: norm(t).slice(0, 300) }; };
  const hide = (el, id, k, cls, to) => { if (!el || el.hasAttribute(HID)) return 0; note(id, k, el.innerText || el.textContent, cls, to); el.setAttribute(HID, id); return 1; };
  const num = (s) => { const m = /(\d[\d,]*)/.exec(String(s || "")); return m ? +m[1].replace(/,/g, "") : null; };
  // 押す先：growGo('ship','','…') と go('ship') は同じ（index.html の growGo＝opsTab を変えて go）
  const dest = (b) => {
    const o = String(b.getAttribute("data-onclick") || b.getAttribute("onclick") || "").replace(/\s+/g, "");
    let m = /^growGo\('([^']*)','([^']*)'/.exec(o);
    if (m) return "go:" + m[1] + "|" + m[2];
    m = /^go\('([^']*)'\)$/.exec(o);
    if (m) return "go:" + m[1] + "|";
    return o ? "o:" + o : "";
  };
  V.dest = dest;

  /* ───── 文字の一部を包む・外す ───── */
  function cutTail(el, re, id, k, to) {
    // el の中の文字のうち、re に当たる所（いちばん後ろの文字の塊）を包む
    if (el.querySelector("span[" + CUT + "]")) return 0;
    const tw = Dc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const ns = [];
    for (let n = tw.nextNode(); n; n = tw.nextNode()) if (n.nodeValue && n.nodeValue.trim()) ns.push(n);
    for (let i = ns.length - 1; i >= 0; i--) {
      const n = ns[i];
      if (n.parentElement && n.parentElement.closest("[" + HID + "],[" + NEW + "],[data-v119zh],[data-v118zh]")) continue;
      const m = re.exec(n.nodeValue);
      if (!m) continue;
      const a = n.nodeValue.slice(0, m.index), b = m[0], c = n.nodeValue.slice(m.index + b.length);
      const s = Dc.createElement("span"); s.setAttribute(HID, id); s.setAttribute(CUT, "1"); s.textContent = b;
      const f = Dc.createDocumentFragment();
      if (a) f.appendChild(Dc.createTextNode(a));
      f.appendChild(s);
      if (c) f.appendChild(Dc.createTextNode(c));
      n.parentNode.replaceChild(f, n);
      note(id, k, b, "no", to);
      return 1;
    }
    return 0;
  }
  function keepFull(el) {
    if (el.hasAttribute(KF)) return;
    const full = norm(el.innerText || el.textContent);
    if (!full) return;
    let add = "";
    if (!el.hasAttribute("title")) { el.setAttribute("title", full); add += "t"; }
    if (!el.hasAttribute("aria-label")) { el.setAttribute("aria-label", full); add += "a"; }
    el.setAttribute(KF, add || "-");
  }
  function unpaint() {
    let n = 0;
    $$("[" + NEW + "]").forEach((e) => { if (e.parentNode) { e.parentNode.removeChild(e); n++; } });
    $$("span[" + CUT + "]").forEach((s) => { const p = s.parentNode; if (!p) return; while (s.firstChild) p.insertBefore(s.firstChild, s); p.removeChild(s); n++; });
    $$("[" + HID + "]").forEach((e) => { e.removeAttribute(HID); n++; });
    $$("[" + KF + "]").forEach((e) => { const a = e.getAttribute(KF); if (a.indexOf("t") >= 0) e.removeAttribute("title"); if (a.indexOf("a") >= 0) e.removeAttribute("aria-label"); e.removeAttribute(KF); n++; });
    $$("[data-v119xg]").forEach((e) => { e.removeAttribute("data-v119xg"); n++; });
    $$(".v119zxa-cl").forEach((e) => { e.classList.remove("v119zxa-cl"); n++; });
    $$("[data-v119xinc]").forEach((e) => { e.removeAttribute("data-v119xinc"); n++; });
    if (n) cnt("unpaint", n);
    return n;
  }
  // 1つの組だけ外す（opt を切った時）
  function unGroup(ids) {
    if (ids.indexOf("inc") >= 0) $$("[data-v119xinc]").forEach((e) => e.removeAttribute("data-v119xinc"));
    ids.forEach((id) => {
      $$("[" + NEW + "='" + id + "']").forEach((e) => e.remove());
      $$("span[" + CUT + "][" + HID + "='" + id + "']").forEach((s) => { const p = s.parentNode; if (!p) return; while (s.firstChild) p.insertBefore(s.firstChild, s); p.removeChild(s); });
      $$("[" + HID + "='" + id + "']").forEach((e) => e.removeAttribute(HID));
    });
  }

  /* ───── grow：AI商社マンの画面の成長レベルの箱 ───── */
  function grow(well, k) {
    if (k !== "ai") return 0;
    let n = 0;
    const box = well.querySelector("div.c.grow");
    if (!box) return 0;
    // ① 分野の行の「次の一手」が、上の「いちばん伸びる次の一手」と同じ行き先 → 分野の行は名前だけ（押すのは上の1つ）
    const hero = $$("section.g2hero div.g2go button", box).filter(vis);
    const heroD = new Set(hero.map(dest).filter(Boolean));
    $$("details.growcat div.g2next", box).forEach((nx) => {
      if (nx.closest("[data-v119zh],[" + HID + "]")) return;
      const b = nx.querySelector("button");
      if (!b || !heroD.has(dest(b))) return;
      n += hide(nx, "grow-dup", k, "no", "上の「いちばん伸びる次の一手」の同じボタン（同じ growGo）");
    });
    // ② 画面の頭の行の［〇〇を進める →］（go）が、分野の行の［… →］（growGo の同じ画面）と同じ行き先 → 頭の行を見せない（分野の行のほうが「何が伸びるか」と一緒に読める）
    const rows = $$("details.growcat div.g2next button", box).filter(vis);
    const rowD = new Set(rows.map(dest).filter(Boolean));
    $$(".ph.v40ph > div.rw", well).forEach((rw) => {
      if (rw.hasAttribute(HID)) return;
      const bs = $$("button,a[href]", rw).filter(vis);
      if (!bs.length || !bs.every((b) => rowD.has(dest(b)))) return;
      n += hide(rw, "grow-ph", k, "no", "成長レベルの箱の分野の行の同じボタン（go と growGo の同じ画面）");
    });
    return n;
  }

  /* ───── msg：受信箱の概要 ───── */
  function msg(well, k) {
    if (k !== "msg") return 0;
    let n = 0;
    const t1 = well.querySelector('.k-tiles > .k-tile[data-v102ix="reply"]');
    if (!t1 || !vis(t1)) return 0;
    const tiles = Array.from(t1.parentElement.children).filter((x) => x.matches(".k-tile"));
    // ①「まずやること」の1つ目の（3件）：すぐ下の「要対応 3件」と同じ数（同じ need）
    const need = num((t1.querySelector(".k-tn") || {}).textContent);
    const st = well.querySelector(".k-steps > .k-step");
    if (need != null && st && vis(st)) {
      const b = st.querySelector("b") || st;
      const re = new RegExp("\\s*[（(]\\s*" + need + "\\s*[^（）()0-9]{0,12}[）)]\\s*$");
      if (re.test(norm(b.textContent))) { keepFull(st); n += cutTail(b, re, "msg-need", k, "すぐ下の「要対応 n件」（同じ数）"); }
    }
    // ②「見積・契約の段階 n件」：「商談中〜契約交渉」の中の同じ相手（見積提示・契約交渉）を2回数えている。押す先も同じ商談の画面（rd_pages2.js：どちらも goKey("deal")）
    if (tiles.length === 4 && vis(tiles[2]) && !tiles[3].hasAttribute(HID)) {
      const a = num((tiles[2].querySelector(".k-tn") || {}).textContent), q = num((tiles[3].querySelector(".k-tn") || {}).textContent);
      if (a != null && q != null && q <= a) {
        n += hide(tiles[3], "msg-quote", k, "no", "「商談中〜契約交渉 n件」の札（同じ相手を含む・同じ商談の画面へ）");
        t1.parentElement.setAttribute("data-v119xg", "3");
      }
    }
    return n;
  }

  /* ───── deal：押している札の数と見出しの数 ───── */
  function deal(well, k) {
    if (k !== "deal") return 0;
    const tab = well.querySelector("#b30tabs button.optab.on");
    const hn = well.querySelector("#b30wrap h3 span.v70dealact");
    if (!tab || !hn || !vis(tab) || !vis(hn)) return 0;
    const h = num(hn.textContent);
    const b = tab.querySelector("b") || tab;
    const m = /[（(]\s*(\d+)\s*[）)]\s*$/.exec(norm(b.textContent));
    if (h == null || !m || +m[1] !== h) return 0;
    keepFull(tab);
    return cutTail(b, /\s*[（(]\s*\d+\s*[）)]\s*$/, "deal-tab", k, "すぐ下の見出しの「やり取り中 n社」（同じ数・全文はボタンの title）");
  }

  /* ───── inc：ホームの案件の表の取引条件（全部の行で同じ値） ───── */
  function inc(well, k) {
    if (k !== "dash:home") return 0;
    const tb = well.querySelector("table.k-cltbl");
    if (!tb) return 0;
    const rows = $$("tbody > tr.k-clrow", tb).filter(vis);
    const cells = rows.map((r) => r.querySelector("td[data-v109-inc]"));
    if (rows.length < 2 || cells.some((c) => !c)) return 0;
    const val = (c) => { const s = c.querySelector(":scope > span[" + CUT + "]"); return norm((s || c).textContent); };
    const v = val(cells[0]);
    if (!v || v === "—" || v === "-" || cells.some((c) => val(c) !== v)) { if (tb.hasAttribute("data-v119xinc")) tb.removeAttribute("data-v119xinc"); return 0; }
    // 12/17 まとめ役：値を表の上に1回出した時は、普段の表の「取引条件」の列（中が空になる）ごと出さない。「全部の列を見る」の窓では列も値も見える
    if (tb.getAttribute("data-v119xinc") !== "1") tb.setAttribute("data-v119xinc", "1");
    const th = tb.querySelector("thead th[data-v109-inc]");
    const thVis = th && vis(th);
    let n = 0;
    // 値は1回だけ、表の上に1行（どの幅も同じ）。
    //   見出しの中は使わない：見出しの中身は 22.09 v109p1 が並べ替えのボタンに包み直し、ボタンの名前と並べ替えの鍵（data-v109s）に値が混ざる・22.03 zs が括弧を隠すため（12/17 試験で確かめた）
    const want = thVis && false ? "th" : "top";
    const old = Dc.querySelector("[" + NEW + "='inc']");
    // 12/17 まとめ役：比べるのは値だけ（data-v119xv）。前は「取引条件：」の札ごと比べて毎回外して入れ直し、22.07 zu の列の窓の帯（z7u-winbar）が作り直され続けた（RD.after と行き来・6秒で 60〜80回）
    const bar = tb.previousElementSibling && tb.previousElementSibling.classList && tb.previousElementSibling.classList.contains("z7u-winbar") ? tb.previousElementSibling : null;
    const at = bar || tb;
    if (old && (old.getAttribute("data-v119xw") !== want || old.getAttribute("data-v119xv") !== v || !old.isConnected || (want === "top" && old.parentElement !== tb.parentElement))) old.remove();
    if (!Dc.querySelector("[" + NEW + "='inc']")) {
      const s = Dc.createElement(want === "th" ? "span" : "p");
      s.setAttribute(NEW, "inc"); s.setAttribute("data-v119xw", want); s.setAttribute("data-v119xv", v); s.setAttribute("data-noi18n", "1"); s.setAttribute("data-noterm", "1"); s.setAttribute("data-zskeep", "1"); // 22.03 zs が見出しの中の括弧を隠さない（行と同じ値のまま）
      s.className = want === "th" ? "v119zxa-incv" : "v119zxa-inct";
      if (want === "th") s.textContent = v;
      else { const l = Dc.createElement("b"); l.textContent = L4("取引条件：", "Trade terms: ", "交易条件：", "Condiciones: "); s.appendChild(l); s.appendChild(Dc.createTextNode(v)); }
      s.title = L4("どの案件も同じ取引条件です", "Same trade terms for every deal", "所有案件的交易条件相同", "Mismas condiciones en todos los casos");
      if (want === "th") th.appendChild(s); else tb.parentElement.insertBefore(s, at);
      n++;
    }
    cells.forEach((c) => {
      if (!c.querySelector(":scope > span[" + CUT + "]")) {
        const w = Dc.createElement("span"); w.setAttribute(HID, "inc"); w.setAttribute(CUT, "1");
        while (c.firstChild) w.appendChild(c.firstChild);
        c.appendChild(w); n++;
        note("inc", k, v, "no", "表の上に1行「取引条件：…」（どの幅も）");
      }
    });
    // 600px 以下の国の行の小さな札（22.10 pi の chipTerms）も同じ値
    $$("tr.k-clrow .v110pi-incc", tb).forEach((c) => { if (norm(c.textContent) === v || norm(c.getAttribute("data-v110pi-v")) === v) n += hide(c, "inc", k, "no", "表の上に1回"); });
    return n;
  }

  /* ───── pi：書類をつくるの［本当の値に入れ替える］2つ ───── */
  function pi(well, k) {
    if (k !== "ops:doc") return 0;
    const card = $$('#v110piCard button[data-v110pi-act="guide"]', well).filter(vis);
    if (!card.length) return 0;
    let n = 0;
    $$('#v113piSteps div.v113pi-la', well).forEach((la) => {
      const bs = $$("button", la);
      if (!bs.length || !bs.every((b) => b.getAttribute("data-v113pi-act") === "real")) return;
      n += hide(la, "pi-real", k, "no", "上の見積書（PI）の札の［本当の値に入れ替える］（同じ V110PI.guide）");
    });
    return n;
  }

  /* ───── dw：窓（#dw）の閉じるを右上の1つに ─────
     ① いちばん下の［閉じる］（closeDW だけ）：困ったときなど（AI の相談の窓には元から無い）
     ② 22.19.1（12/17 大森さんの決め「右上の［閉じる］だけ」）：上の帯（22.09 v109p1）の［戻る］。中身は closeDW だけ（rd_v109pro1.js の dwBar）。
        どの窓でも、右上の閉じるが見えている時だけ見せない。帯の［全画面／横に］は残す。Esc・外を押すはそのまま。 */
  function dw() {
    const d = Dc.getElementById("dw");
    const pn = Dc.getElementById("pn");
    if (!d || !pn || d.dataset.open !== "true") return 0;
    const x = pn.querySelector(":scope > .ib.cl");
    if (!x || !vis(x)) return 0;
    const chat = !!pn.querySelector("#dwchat");
    let n = 0;
    if (on("dwback")) {
      const bk = pn.querySelector(":scope > .v109p1-dwbar > .v109p1-back");
      if (bk && !bk.hasAttribute(HID)) {
        const had = Dc.activeElement === bk;
        n += hide(bk, "dw-back", chat ? "#dw:ask" : "#dw", "no", "右上の［閉じる］（同じ closeDW）・Esc・窓の外を押す");
        if (had) { try { x.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } } // 見せなくした部品にフォーカスを残さない
      }
    }
    if (!chat && on("dw")) {
      $$(":scope > div.rw", pn).forEach((rw) => {
        if (rw.hasAttribute(HID)) return;
        const bs = $$("button,a[href]", rw);
        if (bs.length !== 1 || String(bs[0].getAttribute("data-onclick") || "").replace(/\s+/g, "") !== "closeDW()") return;
        const had = rw.contains(Dc.activeElement);
        n += hide(rw, "dw-close", "#dw", "no", "右上の［閉じる］（同じ closeDW）・Esc");
        if (had) { try { x.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } }
      });
    }
    // 右上の［×］を「閉じる」の文字・44px に（AI の相談の窓と同じ形）：全画面で、下の［閉じる］か上の［戻る］を外した窓。
    //   横に開いた形（v109full でない）は右上に［⛶ 拡大］が並び、幅を広げると重なる（12/17 試験）ので 30px の［×］のまま
    const full = d.classList.contains("v109full");
    const cut = !!pn.querySelector(":scope > div.rw[" + HID + "='dw-close']") || !!pn.querySelector(":scope > .v109p1-dwbar > [" + HID + "='dw-back']");
    const want = on("dwcl") && !chat && !x.classList.contains("v119aiw-cl") && full && cut;
    const lab = x.querySelector("[" + NEW + "='dwcl']");
    if (want && !lab) {
      x.classList.add("v119zxa-cl");
      const s = Dc.createElement("span"); s.setAttribute(NEW, "dwcl"); s.setAttribute("data-noi18n", "1"); s.className = "v119zxa-clt";
      s.textContent = L4("閉じる", "Close", "关闭", "Cerrar");
      x.appendChild(s);
      n++;
    } else if (!want && lab) { lab.remove(); x.classList.remove("v119zxa-cl"); }
    return n;
  }

  /* ───── cover：営業資料の表紙の見本（まだ作っていない時だけ）の文字を最小に ─────
     22.19.1（12/17 大森さんの決め「表紙の見本だけ削る」）。見本は rd_v92all.js の k-cover（登録データから組む絵）。実際に作る営業資料の中身は変えない。
     残す：会社名・商品名・強みの1つ目・原産地（Made in Japan／Origin: to be confirmed）・写真・根拠の確認の注意（v104b-cvn）。
     見せない：上の「JAPAN」（下の原産地と同じ）・分類（LIQUOR など＝上の「業種」と同じ）・強みの2つ目から（作った資料の表紙と商品の画面にある）・入数と MOQ（商品の画面にある）。 */
  function cover(well, k) {
    if (k !== "deck") return 0;
    const card = well.querySelector("#k-deckdone");
    if (!card || !card.querySelector(".k-okbox.gy")) return 0; // 保存した資料があるとき（完成した営業資料）は触らない
    let n = 0;
    $$(".k-cover", card).forEach((c) => {
      const hs = c.querySelector(":scope > .k-cvh > span");
      if (hs && norm(hs.textContent)) n += hide(hs, "cv-head", k, "no", "表紙の下の「Made in Japan」（同じ原産地）");
      const sm = c.querySelector(":scope > .k-cvb > div > small:not([data-v104b-cvn])");
      if (sm && sm === (sm.parentElement && sm.parentElement.firstElementChild)) n += hide(sm, "cv-cat", k, "no", "この画面の上の「業種」（同じ分類）");
      $$(":scope > .k-cvb > div > ul > li", c).slice(1).forEach((li) => { n += hide(li, "cv-li", k, "no", "作った営業資料の表紙・商品の画面の強み（登録の値はそのまま）"); });
      const fs = $$(":scope > .k-cvf > span", c);
      if (fs.length >= 2 && norm(fs[0].textContent)) n += hide(fs[0], "cv-spec", k, "no", "商品の画面の入数・MOQ（作った営業資料にも入る）");
    });
    return n;
  }

  /* ───── 描く ───── */
  let busy = 0;
  function ok0() { return V.sw !== false && !!Dc.getElementById("well") && !fwd() && !locked() && !sp(); }
  const G = { grow: ["grow-dup", "grow-ph"], msg: ["msg-need", "msg-quote"], deal: ["deal-tab"], inc: ["inc"], pi: ["pi-real"], dw: ["dw-close"], dwcl: ["dwcl"], dwback: ["dw-back"], cover: ["cv-head", "cv-cat", "cv-li", "cv-spec"] };
  function paint() {
    if (busy) return;
    busy = 1;
    const t0 = performance.now();
    try {
      if (!ok0()) { if (H.classList.contains("v119zxa") || Dc.querySelector("[" + HID + "],[" + NEW + "]")) V.unpaint(); return; }
      if (!H.classList.contains("v119zxa")) H.classList.add("v119zxa");
      Object.keys(G).forEach((g) => { if (V.opt[g] === false && Dc.querySelector(G[g].map((id) => "[" + HID + "='" + id + "'],[" + NEW + "='" + id + "']").join(","))) unGroup(G[g]); });
      if (V.opt.msg === false) $$("[data-v119xg]").forEach((e) => e.removeAttribute("data-v119xg"));
      if (V.opt.dwcl === false) $$(".v119zxa-cl").forEach((e) => { e.classList.remove("v119zxa-cl"); $$("[" + NEW + "='dwcl']", e).forEach((s) => s.remove()); });
      const well = Dc.getElementById("well");
      const k = curKey();
      let n = 0;
      const run = (g, f) => { if (!on(g)) return; try { n += f(well, k) || 0; } catch (e) { err(g, e); } };
      run("grow", grow); run("msg", msg); run("deal", deal); run("inc", inc); run("pi", pi); run("cover", cover);
      try { n += dw(); } catch (e) { err("dw", e); }
      cnt("paint");
      if (n) cnt("did", n);
    } catch (e) { err("paint", e); } finally { busy = 0; V.ms = (V.ms || 0) + (performance.now() - t0); }
  }
  V.paint = paint;
  V.unpaint = () => { unpaint(); H.classList.remove("v119zxa"); };
  // 言い換えの辞書（logic）が変わった時は、22.19 zw の言い換えを描き直す（zw は同じ用語の印の後ろの言い換えを書き換えないため）
  function termSync() {
    try {
      const ch = V.applyTerm && V.applyTerm();
      const Z = W.V119ZW;
      if (ch && Z && typeof Z.repaint === "function" && H.classList.contains("v119zw")) Z.repaint();
    } catch (e) { err("termSync", e); }
  }
  V.repaint = () => { unpaint(); termSync(); paint(); };
  try {
    let sw = V.sw !== false;
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; termSync(); if (!sw) V.unpaint(); else paint(); } });
  } catch (e) { err("sw", e); }

  /* ───── いつ描くか（1回ずつのタイマーだけ） ───── */
  let due = 0, soonT = 0;
  const later = (ms) => { clearTimeout(due); due = setTimeout(() => { due = 0; paint(); }, ms); };
  const soon = () => { if (!soonT) soonT = setTimeout(() => { soonT = 0; paint(); }, 60); };
  try {
    const a0 = RD.after;
    if (typeof a0 === "function" && !a0.__v119zxa) {
      const fn = function () { const r = a0.apply(this, arguments); try { paint(); soon(); later(1200); } catch (e) { err("after", e); } return r; };
      fn.__v119zxa = 1;
      Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
      RD.after = fn;
    }
  } catch (e) { err("after0", e); }
  // 窓（#dw）を開いた時：openDW を包む（22.19 aiw の包みの外側）
  let dwT = 0;
  function wrapOpen() {
    try {
      const o0 = W.openDW;
      if (typeof o0 !== "function" || o0.__v119zxa) return;
      const g = function () { const r = o0.apply(this, arguments); try { setTimeout(paint, 0); clearTimeout(dwT); dwT = setTimeout(paint, 300); } catch (e) { err("openDW", e); } return r; };
      g.__v119zxa = 1;
      Object.keys(o0).forEach((x) => { try { g[x] = o0[x]; } catch (e) { /* 無視 */ } });
      try { openDW = g; } catch (e) { W.openDW = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.openDW !== g) W.openDW = g;
    } catch (e) { err("wrapOpen", e); }
  }
  wrapOpen();
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", wrapOpen);
  let clickT = 0;
  const onAct = () => { wrapOpen(); clearTimeout(clickT); clickT = setTimeout(() => { clickT = 0; paint(); }, 1100); };
  Dc.addEventListener("click", onAct, true);
  Dc.addEventListener("change", onAct, true);
  setTimeout(paint, 0);
})();
