/* 22.27 prop（画面）：提案の順番係の見せ方。どれを出すかは logic_v2227prop.js（V127PROP.pick）
   ・ホーム：「今日の1手」のすぐ下に1件（刷新版＝#dznext の箱の中の一番下／トライアル版＝「あなたの番」の列の今日の1手の次）。提案が無い時は［提案をすべて見る］だけ
   ・AI商社マンの画面：提案の箱（22.16 sug の .v116s-box）の中に同じ1件。丸7つと3つの提案は「すべて見る」の窓の中（段ごとに全部ある）
   ・スマホ専用の画面：［AIに聞く］の一番上に同じ1件
   ・前のカード（STANDAGE のサービス .k-xs・画面ごとの1行 .k-xsl・目標と道筋 .v88prop・その窓の1行）は CSS で出さない（rd_v127prop.css）。行き先は「すべて見る」の窓に全部ある
   ・すべて見る（22.16 sug の窓）：頭に「いま合う提案」（理由つき）と「STANDAGE のサービス」「目標と道筋」を足し、アプリの使い方の話は最後にまとめる
   いつ描くか：RDX.after の後と、その 0.45秒・1.3秒後に1回ずつ・押した時。常時の見張り（MutationObserver）・繰り返しのタイマーは無い。同じ中身なら触らない。#well の直下には置かない。 */
(function () {
  "use strict";
  const W = window, Dc = document, H = Dc.documentElement;
  const V = W.V127PROP;
  if (!V || typeof V !== "object" || V.__v127propRd) return;
  V.__v127propRd = 1;
  const err = V._err, cnt = V._cnt, on = V.on, M = V.M;
  const $ = (s, r) => (r || Dc).querySelector(s);
  const $$ = (s, r) => Array.from((r || Dc).querySelectorAll(s));
  const mk = (tag, cls, at, txt) => { const e = Dc.createElement(tag); if (cls) e.className = cls; Object.keys(at || {}).forEach((k) => { if (at[k] != null) e.setAttribute(k, at[k]); }); if (txt != null) e.textContent = txt; return e; };
  const curKey = () => { try { return (W.RDX && W.RDX.curKey && W.RDX.curKey()) || ""; } catch (e) { return ""; } };
  const vis = (e) => !!e && e.isConnected && e.getClientRects().length > 0;
  const tog = (c, v) => { if (H.classList.contains(c) !== !!v) H.classList.toggle(c, !!v); };
  const NO = { "data-noi18n": "1", "data-noterm": "1" };
  let NOW = null, t3 = 0; // いま出している1件

  /* ───── 1件のカード ───── */
  function card(c, mob) {
    const e = mk("section", "v127p-c", Object.assign({ "data-v127p": "slot", "data-k": c.key, "aria-label": M("AI商社マンの提案", "Suggestion from your AI agent", "AI商社员的建议", "Sugerencia de su agente IA") }, NO));
    e.appendChild(mk("span", "v127p-i", { "aria-hidden": "true" }, "💡"));
    const b = mk("div", "v127p-b");
    b.appendChild(mk("b", "v127p-t", {}, c.ti));
    const w = mk("span", "v127p-w", {}, c.wh);
    b.appendChild(w); e.appendChild(b);
    const a = mk("div", "v127p-a");
    a.appendChild(goBtn(c, mob, "v127p-go"));
    if (c.src && c.go.k !== "url") a.appendChild(mk("a", "v127p-l", { href: c.src.u, target: "_blank", rel: "noopener noreferrer", title: (c.src.p || [])[{ ja: 0, en: 1, zh: 2, es: 3 }[V.lang()]] || "" }, M("出どころ", "Source", "出处", "Fuente")));
    a.appendChild(mk("button", "v127p-l", { type: "button", "data-v127p": "later", "data-k": c.key, title: M("3日後にもう一度出します", "Shown again in 3 days", "3 天后再显示", "Se mostrará en 3 días") }, M("あとで", "Later", "稍后", "Luego")));
    a.appendChild(mk("button", "v127p-l", { type: "button", "data-v127p": "no", "data-k": c.key, title: M("この提案は 90日 出しません", "Hidden for 90 days", "90 天内不再显示", "No se mostrará en 90 días") }, M("今は要らない", "Not now", "暂不需要", "Ahora no")));
    if (!mob) a.appendChild(allBtn(M("すべて見る", "See all", "查看全部", "Ver todo")));
    e.appendChild(a);
    return e;
  }
  const allBtn = (t) => mk("button", "v127p-l v127p-all", { type: "button", "data-v116sall": "1" }, t);
  function goBtn(c, mob, cls) {
    const g = c.go || {};
    if (g.k === "url") return mk("a", cls, { href: g.u, target: "_blank", rel: "noopener noreferrer", "data-v127p": "go", "data-k": c.key }, g.b);
    // スマホ専用の画面：やりとりはその画面の中で開く（22.10 mob の「reply:相手」）
    if (mob && g.k === "case" && g.id) return mk("button", cls, { type: "button", "data-v127p": "go", "data-k": c.key, "data-v110": "reply:" + g.id }, g.b);
    return mk("button", cls, { type: "button", "data-v127p": "go", "data-k": c.key }, g.b);
  }
  const quiet = (t) => { const e = mk("div", "v127p-q", Object.assign({ "data-v127p": "slot", "data-k": "" }, NO)); e.appendChild(allBtn("💡 " + (t || M("提案をすべて見る", "See all suggestions", "查看全部建议", "Ver todas las sugerencias")))); return e; };

  /* ───── 置き場所 ───── */
  const homeSlot = () => {
    const nx = Dc.getElementById("dznext");
    if (vis(nx)) return { box: nx, after: $(":scope > .dz-next-in", nx) || nx.lastElementChild };
    const col = $("#well .v110b-home .v110b-col.cust"); if (!col) return null;
    const go = $(":scope > .v110b-go", col);
    return { box: col, after: vis(go) ? go : ($(":scope > .v110b-top", col) || null) };
  };
  function put(place, c, sig) {
    if (!place || !place.box) return false;
    const old = $$('[data-v127p="slot"]', place.box), cur = old[0];
    if (old.length > 1) old.slice(1).forEach((x) => x.remove());
    if (cur && cur.__s === sig) { if (place.after ? cur.previousElementSibling !== place.after : place.box.firstElementChild !== cur) { if (place.after) place.after.after(cur); else place.box.prepend(cur); cnt("move"); } return true; }
    const e = c ? card(c, false) : quiet(place.t); e.__s = sig;
    if (cur) cur.remove();
    if (place.after) place.after.after(e); else place.box.prepend(e);
    cnt("put");
    return true;
  }
  const sweep = (keep) => { $$('[data-v127p="slot"]').forEach((x) => { if (!(keep && keep.contains(x)) && !x.closest("#v110mob")) x.remove(); }); };

  let retry = 0;
  function post() {
    if (!on("slot") || !V.shipper()) { off(); return; }
    tog("v127p", true);
    const k = curKey();
    if (k !== "dash:home" && k !== "ai") { sweep(null); return; }
    try { V.fixGoal(); } catch (e) { err("fix", e); }
    const c = V.pick(); NOW = c;
    const sig = (c ? c.key + "|" + c.ti + "|" + c.wh + "|" + (c.go && c.go.b) : "-") + "|" + V.lang();
    let place = null;
    if (k === "dash:home") place = homeSlot();
    else { const bx = $("#well .v116s-box"); if (bx) place = { box: bx, after: $(":scope > .v116s-h", bx), t: M("すべて見る", "See all", "查看全部", "Ver todo") }; }
    if (place) { sweep(place.box); put(place, c, sig); if (c && vis($('[data-v127p="slot"][data-k]', place.box))) V.seen(c.key); }
    // ログインの直後（データがそろう前）だけ、間をあけて描き直す（最長 45秒・10回まで）
    if (V.wait && retry < 10) { retry++; clearTimeout(tw); tw = setTimeout(() => { tw = 0; try { post(); mob(); } catch (e) { err("wait", e); } }, 4500); } else if (!V.wait) retry = 0;
  }
  let tw = 0;

  /* ───── スマホ専用の画面：［AIに聞く］の一番上 ───── */
  function mob() {
    const R = Dc.getElementById("v110mob"); if (!R || !vis(R)) return;
    const old = $('[data-v127p="slot"]', R), h1 = $(".v110p-sug", R) && $("h1.v110p-h", R);
    if (!on("slot") || !on("mob") || !h1 || !V.shipper()) { if (old) old.remove(); return; }
    const c = V.pick(); NOW = c;
    const sig = "m|" + (c ? c.key + "|" + c.ti + "|" + c.wh : "-") + "|" + V.lang();
    if (old && old.__s === sig && old.previousElementSibling === h1) return;
    if (old) old.remove();
    if (!c) return;
    const e = card(c, true); e.__s = sig; h1.after(e); cnt("mob"); V.seen(c.key);
  }
  function wrapMob() {
    const L = W.V110MOB_LOGIC; if (!L || typeof L.aiSuggest !== "function" || L.aiSuggest.__v127prop) return;
    const f0 = L.aiSuggest;
    const f = function () { const r = f0.apply(this, arguments); setTimeout(() => { try { mob(); } catch (e) { err("mob", e); } }, 0); return r; };
    Object.keys(f0).forEach((k) => { try { f[k] = f0[k]; } catch (e) { /* 無視 */ } });
    f.__v127prop = 1; f.__v127orig = f0; L.aiSuggest = f;
  }

  /* ───── 押した先 ───── */
  const flash = (el) => { const x = el.closest("section, .rd-card, .k-card, .c, li, tr") || el; try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { el.scrollIntoView(); } x.classList.remove("k-jnyhit"); void x.offsetWidth; x.classList.add("k-jnyhit"); setTimeout(() => x.classList.remove("k-jnyhit"), 3200); };
  function land(g, n) { // 画面が開いてから、国を選ぶ・その場所へ移る（最長 4秒）
    const w = Dc.getElementById("well"); if (!w) return;
    if (g.cty && !g._c) {
      const s = $$("select", w).find((x) => Array.from(x.options).some((o) => (o.textContent || "").trim() === g.cty || o.value === g.cty));
      if (s) { g._c = 1; const o = Array.from(s.options).find((x) => (x.textContent || "").trim() === g.cty || x.value === g.cty); if (s.value !== o.value) { s.value = o.value; s.dispatchEvent(new Event("change", { bubbles: true })); } if (vis(s)) flash(s); V.landed = "cty"; return; }
      if (n < 10) { setTimeout(() => land(g, n + 1), 400); return; }
      // 選べない国（まだ販売先に確定していない国）は、その国の規制を AI商社マンに聞く画面へ
      V.landed = "ask"; askReg(g.cty); return;
    }
    if (g.find) {
      const el = $$("h2,h3,h4,b,summary,td,button,label,p", w).find((x) => vis(x) && !x.closest("#rdjny,[data-v127p]") && g.find.some((q) => (x.textContent || "").indexOf(q) >= 0) && (x.textContent || "").length < 80);
      if (el) { flash(el); V.landed = "find"; return; }
      if (n < 10) { setTimeout(() => land(g, n + 1), 400); return; }
    }
    V.landed = "scr";
  }
  function askReg(c) {
    const R = W.RDX; if (!R) return; const F = V.facts() || {}; R.goKey("ai"); let n = 0;
    const q = M(`${c}へ${F.item}を出すときの規制（輸入の許可・登録・認証・表示・関税）を、公的な出どころつきで調べて`, `Research the rules for exporting ${F.item} to ${c} (permits, registration, certification, labelling, duty) with official sources`, `请附官方出处调查向${c}出口${F.item}的规定（许可、注册、认证、标签、关税）`, `Investiga con fuentes oficiales la normativa para exportar ${F.item} a ${c}`);
    const go = () => { const x = Dc.getElementById("k-askq"); if (!x) { if (++n < 20) setTimeout(go, 200); return; } x.value = q; x.dispatchEvent(new Event("input", { bubbles: true })); try { x.focus({ preventScroll: true }); } catch (e) { /* 無視 */ } }; // 入れるだけ。聞くのはお客様が押した時（AI の回数を勝手に使わない）
    setTimeout(go, 500);
  }
  function run(c) {
    const R = W.RDX, g = Object.assign({}, c.go); if (!R) return;
    V.landed = "";
    if (g.k === "case" && g.key && typeof R.openCase === "function") { R.openCase(g.key); V.landed = "case"; return; }
    if (g.k === "xs") { R._xsHit = g.m; R.goKey("xs"); V.landed = "xs"; return; }
    if (g.k === "scr" && g.key) { R.goKey(g.key); setTimeout(() => land(g, 0), 700); }
  }
  V.run = run;
  const find = (key) => (NOW && NOW.key === key ? NOW : null) || V.all().find((x) => x.key === key) || null;
  Dc.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const b = t.closest("[data-v127p]"), a = b && b.getAttribute("data-v127p");
    if (a === "go" || a === "later" || a === "no") {
      const key = b.getAttribute("data-k"), c = find(key), inMob = !!b.closest("#v110mob");
      V.answer(key, a);
      if (a === "go") {
        const dlg = b.closest("dialog"); if (dlg) { try { dlg.close(); } catch (x) { dlg.removeAttribute("open"); } }
        if (c && !b.hasAttribute("data-v110") && b.tagName !== "A") {
          e.preventDefault();
          if (inMob && W.V110MOB && typeof W.V110MOB.toPC === "function") { try { W.V110MOB.toPC(false); } catch (x) { err("toPC", x); } }
          try { run(c); } catch (x) { err("run", x); }
        }
        setTimeout(() => { try { post(); mob(); } catch (x) { err("post", x); } }, 60);
        return;
      }
      e.preventDefault(); NOW = null;
      try { post(); mob(); } catch (x) { err("ans", x); }
      return;
    }
    if (t.closest("[data-v116sall]")) setTimeout(() => { try { deco(); } catch (x) { err("deco", x); } }, 0);
    else if (on("slot")) { clearTimeout(t3); t3 = setTimeout(() => { t3 = 0; try { post(); } catch (x) { err("clk", x); } }, 900); } // 押した後に「あなたの番」の列だけ描き直されて、カードが消えたままにならないように（同じ中身なら触らない）
    if (t.closest("#v110mob")) setTimeout(() => { try { mob(); } catch (x) { err("mobc", x); } }, 80);
  }, true);

  /* ───── すべて見る（22.16 sug の窓）の頭と最後 ───── */
  function deco() {
    if (!on("slot") || !V.shipper()) return;
    const d = $("dialog.v116s-dlg"); if (!d || $(".v127p-dl", d)) return;
    const hd = $(".v116s-dlghd", d);
    const sec = (t, cls) => { const s = mk("section", "v116s-dsec v127p-dl " + (cls || ""), NO); s.appendChild(mk("h3", "", {}, t)); return s; };
    const L = V.all(), nm = { mine: L.filter((c) => !c.svc && c.id !== "P26"), svc: L.filter((c) => c.svc) };
    const row = (c) => { const b = goBtn(c, false, "v127p-r"); b.textContent = ""; b.appendChild(mk("b", "", {}, c.ti)); b.appendChild(mk("span", "", {}, c.nm || c.wh)); return b; };
    const s1 = sec(M("いま合う提案", "Suggestions that fit you now", "当前适合的建议", "Sugerencias para este momento"));
    if (nm.mine.length) nm.mine.forEach((c) => s1.appendChild(row(c))); else s1.appendChild(mk("p", "v127p-w", {}, M("いまはありません", "None right now", "目前没有", "Ninguna por ahora")));
    const s2 = sec(M("STANDAGE のサービス", "STANDAGE services", "STANDAGE 的服务", "Servicios de STANDAGE"));
    nm.svc.forEach((c) => s2.appendChild(row(c)));
    const bs = mk("div", "v116s-tl");
    bs.appendChild(mk("button", "v116s-all", { type: "button", "data-v127s": "xs" }, M("すべてのサービス", "All services", "全部服务", "Todos los servicios")));
    bs.appendChild(mk("button", "v116s-all", { type: "button", "data-v127s": "rm" }, M("目標と道筋", "Goal and roadmap", "目标与路线", "Meta y hoja de ruta")));
    s2.appendChild(bs);
    if (hd) { hd.after(s1); s1.after(s2); } else { d.prepend(s1); s1.after(s2); }
    // アプリの使い方の話は最後に
    const ap = $$("[data-v116sid]", d).filter((b) => V.APP[b.getAttribute("data-v116sid")]);
    if (ap.length) {
      const s3 = sec(M("アプリの使い方", "Using the app", "应用使用方法", "Uso de la aplicación")), tl = mk("div", "v116s-tl"); s3.appendChild(tl);
      ap.forEach((b) => { const o = b.closest(".v116s-dsec"); tl.appendChild(b); if (o && !$("[data-v116sid]", o)) o.remove(); });
      d.appendChild(s3);
    }
    // 段ごとの見出しの数を、残った数に
    $$(".v116s-dsec:not(.v127p-dl) > h3", d).forEach((h) => { const n = $$("[data-v116sid]:not(.ok)", h.parentElement).length; const s = String(h.textContent || "").replace(/　\d+(件| 条)?$/, ""); h.textContent = s + "　" + n + M("件", "", " 条", ""); });
    cnt("deco");
  }
  V.deco = deco;
  Dc.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-v127s]") : null; if (!b) return;
    e.preventDefault(); const d = b.closest("dialog"); if (d) { try { d.close(); } catch (x) { d.removeAttribute("open"); } }
    try { W.RDX.goKey(b.getAttribute("data-v127s")); } catch (x) { err("s", x); }
  }, true);

  /* ───── いつ描くか・切り替え ───── */
  function off() { tog("v127p", false); $$('[data-v127p="slot"]').forEach((x) => x.remove()); }
  V.post = post; V.off = off; V.mobPost = mob;
  let t1 = 0, t2 = 0;
  const later = () => { clearTimeout(t1); clearTimeout(t2); t1 = setTimeout(() => { try { post(); } catch (e) { err("l1", e); } }, 450); t2 = setTimeout(() => { try { post(); mob(); } catch (e) { err("l2", e); } }, 1300); };
  V.apply = function () { try { V.wrap(); wrapMob(); if (!on("slot")) off(); else { post(); mob(); } if (W.V116SUG && typeof W.V116SUG.pass === "function") W.V116SUG.pass(); } catch (e) { err("apply", e); } };
  function hook() {
    const R = W.RDX; if (!R || typeof R.after !== "function") return false;
    V.wrap(); wrapMob();
    if (R.after.__v127prop) return true;
    const o = R.after;
    const f = function () { const r = o.apply(this, arguments); try { post(); later(); } catch (e) { err("after", e); } return r; };
    Object.keys(o).forEach((k) => { if (!(k in f)) { try { f[k] = o[k]; } catch (e) { /* 無視 */ } } });
    f.__v127prop = 1; f.__v127orig = o; R.after = f;
    return true;
  }
  if (!hook()) { try { W.addEventListener("load", () => { hook(); }, { once: true }); } catch (e) { /* 無視 */ } }
  Dc.addEventListener("change", (e) => { if (e.target && e.target.id === "lang") setTimeout(() => { try { post(); mob(); } catch (x) { err("lang", x); } }, 400); }, false);
  try { post(); } catch (e) { err("post0", e); }
})();
