if (window.MN26 !== false) (window.MN26 = window.MN26 || {}).gD = () => (typeof D === "undefined" ? null : D);
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.MN26 === false) return;
  const V = (W.MN26 = Object.assign({ v: "min1226" }, W.MN26 && typeof W.MN26 === "object" ? W.MN26 : {}));
  if (V.__mn26) return;
  V.__mn26 = 1; V.err = null; V.n = V.n || {};
  if (V.sw == null) { let off = false; try { off = /(?:^|[?&])mn=0(?:&|$)/.test(location.search); } catch (e) { } V.sw = !off; }
  V.opt = Object.assign({ frame: true, row: true, type: true, calm: true, home: true, one: true, emoji: true, phone: true, say: true, zero: true, floor: true, own: true, words: true, days: true, flow: true, src: true }, V.opt || {});
  const safe = (n, f) => { try { return f(); } catch (e) { V.err = n + "：" + String((e && e.message) || e).slice(0, 160); } };
  const R = () => W.RDX;
  const key = () => safe("key", () => (R() && R().curKey ? R().curKey() : "")) || "";
  const tog = (c, b) => { b = !!b; if (H.classList.contains(c) !== b) H.classList.toggle(c, b); };
  const mark = (e, a, b) => { if (b) { if (!e.hasAttribute(a)) e.setAttribute(a, ""); } else if (e.hasAttribute(a)) e.removeAttribute(a); };
  const sp = () => H.classList.contains("v110sp") || H.classList.contains("v110-sp");
  const on = () => V.sw !== false && !sp() && !/^adm/.test(key());
  function pre() {
    const o = on(), k = key(), jny = !!D.getElementById("rdjny"), home = k === "dash:home", fw = /^f[a-z]/.test(k), nw = !jny && !(R() && R()._jny);
    tog("mn", o);
    tog("mn-sp", V.sw !== false && V.opt.phone && sp());
    tog("mn-in", o && V.opt.frame && !!k && (jny || nw) && !home && !fw);
    tog("mn-new", o && V.opt.frame && !!k && nw && !home && !fw);
    tog("mn-row", o && V.opt.row && !!k && !home && !fw && k !== "ai" && k !== "item" && (k !== "ops:reg" || !D.querySelector("#rO > .v127g")));
    tog("mn-home", o && V.opt.home && home);
    tog("mn-ty", o && V.opt.type);
    tog("mn-calm", o && V.opt.calm);
    tog("mn-f", o && fw);
    tog("mn-ship", o && /^(?:ops:ship|ship|ops:ord)$/.test(k));
    const l = D.getElementById("lang"); tog("mn-ja", V.sw !== false && (!l || l.value === "ja"));
    tog("mn-wd", wOn() && ja());
    const a = o && k ? k.replace(/[^a-z0-9]+/gi, "-") : "";
    if (H.getAttribute("data-mn") !== a) { if (a) H.setAttribute("data-mn", a); else H.removeAttribute("data-mn"); }
  }
  const PRI = ".btn:not(.g):not(.gai):not(.askai):not(.dis),.k-btn:not(.ghost):not(.white),.rd-btn:not(.ghost):not(.done),.v110m-go,.v110b-go > .v110b-arr";
  const UP = 'html[data-mn="ops-doc"] #v110piCard:not(.v110pi-side) .btn[data-v110pi-act="guide"]';
  const SEL = '.v109p3-sb,.v109p3-chip,[data-onclick^="msgScope="],[data-mscope],[data-onclick^="MM30.tab="],[data-shiptab],[data-onclick^="taskTab="],[data-k30st],[data-v56docsty],[data-cper],[data-onclick^="thSetMeta("],[data-onclick^="shipActivate("],[data-onclick^="window.__ddpLast.cur="],[data-onclick^="window.__fobLast.cur="],[data-onclick*="dashSet(\'cur\'"],[data-onclick^="T30.type="],[data-onclick^="A30.per="],[disabled],[aria-disabled="true"]';
  const WAYF = /^(?:cty|deck|db|deal|docs|task|ops:ship|ops:ord|v129|rqp|legal|memo)$/;
  function one(w) {
    const go = on() && V.opt.calm && V.opt.one, keep = [], L = [], ih = W.innerHeight || 700, sy = W.scrollY || 0, far = Math.max(560, ih * .9); let first = false;
    const ph = (W.innerWidth || 1000) < 760, ht = go && ph && !H.classList.contains("mn-home") ? w.querySelector(":scope > .rd-hero h1") : null, hy = ht && ht.getClientRects().length ? ht.getBoundingClientRect().top + sy - 80 : 0;
    const tb = go && !ph && (W.innerWidth || 1000) < 960 ? D.getElementById("tabbar") : null, nb = tb && tb.getClientRects().length ? Math.max(0, Math.min(90, ih - tb.getBoundingClientRect().top)) : 0;
    const fold = ih - 12 - sy + (ph ? Math.max(0, Math.min(hy, D.documentElement.scrollHeight - ih)) - 64 : -nb);
    const add = (r) => { keep.push(r.top); if (r.top < fold) first = true; };
    const up = go ? D.querySelector(UP) : null; let dr = null;
    const dq = go && key() === "up" && !w.querySelector('[data-onclick^="FILL.on=false"]') ? w.querySelector("#rddrop > .rd-btn") : null, dv = !!dq && dq.getClientRects().length > 0 && dq.getBoundingClientRect().top < fold, ask = dv ? w.querySelector(".rd-card:has(> .rd-empty) > #rdfill") : null;
    if (up && up.getClientRects().length) { mark(up, "data-mn1", true); add(up.getBoundingClientRect()); }
    const k0 = go ? key() : "", sub = new Set(); if (ask) sub.add(ask);
    const df = go && key() === "up" ? w.querySelector(".g2 #drop > h3") : null, d2 = df ? w.querySelector("#rddrop") : null;
    if (df && d2 && d2.getClientRects().length) sub.add(df);
    else if (df && df.getClientRects().length && df.getBoundingClientRect().bottom < fold) add(df.getBoundingClientRect());
    const wb = w.querySelector(":scope > .rd-hero > .u26-way");
    if (wb) { const q = go && ph && W.U26WAY && W.U26WAY.way ? W.U26WAY.way[k0] : null, t = q && q.q ? q.q() : null, r = t && t.getClientRects().length ? t.getBoundingClientRect() : null; mark(wb, "data-mn-w", !!r && (r.top + Math.min(r.height, 90) < fold || wb.classList.contains("u26-wayoff"))); }
    const bg = go && !ph && H.classList.contains("mn-in") ? D.querySelector("#rdjny .v118jb-go") : null, bn = !!bg && bg.getClientRects().length > 0, j0 = R() && R()._jny, bt = bn && k0 === "task", br = bn && k0 === "ops:reg" && !!j0 && j0.now === 1;
    const ow = k0 === "item" && noOwn() ? w.querySelector(":scope > .rd-hero > .mn-own") : null;
    if (ow && ow.getClientRects().length && ow.getBoundingClientRect().top < fold) { dr = ow; mark(ow, "data-mn1", true); add(ow.getBoundingClientRect()); }
    const mb = k0 === "msg" ? w.querySelector(".rd-p2 .k-card.warm > .k-btn.wide") : null, mt = mb ? [...w.querySelectorAll(".rd-p2 .k-tile .k-tn")] : [];
    if (mb && mt.length && mt.every((e) => /^\D*0+\D*$/.test(e.textContent || "")) && !w.querySelector("#v70dealdm button.th-row,#mlist > :not(p,button)") && mb.getClientRects().length && mb.getBoundingClientRect().top < fold) { dr = mb; mark(mb, "data-mn1", true); add(mb.getBoundingClientRect()); }
    const tk = k0 === "task" && !bt ? w.querySelector("#v83bImp .v83b-impl > li:first-child > .v83b-impb") : null;
    if (tk && tk.getClientRects().length && tk.getBoundingClientRect().bottom < fold + 6) { dr = tk; mark(tk, "data-mn1", true); add(tk.getBoundingClientRect()); }
    if (go) {
      const dz = H.classList.contains("mn-home") || H.getAttribute("data-mn") === "fhome" ? D.querySelector('#dznext .dz-go,html[data-mn="fhome"] #well > .z6-one > .z6-one-b') : null; if (dz && dz.getClientRects().length) add(dz.getBoundingClientRect());
      w.querySelectorAll(PRI).forEach((e) => {
        if ((/^(ops:(ord|ship)|ship)$/.test(k0) && e.closest("#v110piCard")) || (br && e.closest(".v127g-act")) || (bt && e.getClientRects().length && e.getBoundingClientRect().top < fold)) { sub.add(e); return; }
        if (e === ask || e.matches(SEL) || !e.getClientRects().length) return; const r = e.getBoundingClientRect(); if (r.width < 20 || r.height < 16 || !(e.textContent || "").trim()) return;
        if (!e.hasAttribute("data-mn2") && /^rgb\(255, 255, 255\)$|^rgba\(.*, 0\)$/.test(getComputedStyle(e).backgroundColor)) return;
        L.push({ e, r, y: r.top, p: e.matches(".v110m-go,.v110b-arr,.mn-flow > .btn") ? 0 : e.matches(".k-btn.big") ? 1 : e.matches(".v110pi-side .btn") ? 3 : 2 });
      });
      L.sort((a, b) => a.p - b.p || a.y - b.y);
    }
    L.forEach((x) => { if (keep.some((y) => Math.abs(y - x.y) < far)) sub.add(x.e); else add(x.r); });
    w.querySelectorAll("[data-mn2]").forEach((e) => { if (!sub.has(e)) mark(e, "data-mn2", false); });
    sub.forEach((e) => mark(e, "data-mn2", true));
    V.n.one = keep.length; V.n.two = sub.size;
    if (dv && !first) { dr = dq; mark(dr, "data-mn1", true); first = true; }
    const ps = k0 === "pos" && !L.length ? w.querySelector("#vc25pos .vc25-cand .rd-btn.ghost:only-child") : null;
    if (ps && ps.getClientRects().length && !w.querySelector("#vc25pos .vc25-its > *")) { dr = ps; mark(ps, "data-mn1", true); first = true; }
    w.querySelectorAll("[data-mn1]").forEach((e) => { if (e !== up && e !== dr) mark(e, "data-mn1", false); });
    const wy = go && !first && !bt && H.classList.contains("mn-in") && WAYF.test(key()) ? w.querySelector(":scope > .rd-hero > .u26-way") : null, wv = !!wy && wy.getClientRects().length > 0; tog("mn-wy", wv);
    tog("mn-nx", go && !first && !wv && key() !== "pos" && (H.classList.contains("mn-in") || H.classList.contains("mn-f")));
  }
  const EMO = /[\u{1F000}-\u{1F1E5}\u{1F200}-\u{1F533}\u{1F536}-\u{1F7DF}\u{1F7EC}-\u{1FAFF}]/u, EMOS = new RegExp(EMO.source, "gu"), LEAD = new RegExp("^\\s*" + EMO.source + "\\uFE0F?[ \\u00A0]", "u"), LEG = new RegExp(EMO.source + "\\uFE0F?\\s*(?:<[^>]*>)?\\s*[＝=：:]", "u");
  const NOUN = new RegExp("[（(][^（()）]{0,16}" + EMO.source + "\\uFE0F?\\s*[）)]|" + EMO.source + "\\uFE0F?(?:から|の|を|で|が|は|に|と|も|ボタン|マーク|アイコン|按钮|图标)|(?:[a-záéíóúñü] |[的用按击从由方])" + EMO.source + "|" + EMO.source + "\\uFE0F? (?:button|icon)\\b", "gu"), QUO = new RegExp("[「“\"]" + EMO.source + "\\uFE0F?\\s", "u");
  const WHO = "h1,h2,h3,h4,h5,summary,button,label,a.btn,b,.nn,.v116zu-st,.dsk,.p,.v110m-t,.v33dg li,.v101d-glk-a,.v73band", TALK = ".m,.atc,.th-b,.k-msg,.chat,[contenteditable],.v95ai-a,.aians";
  function emo(w) {
    const go = on() && V.opt.type && V.opt.emoji, hit = new Set();
    if (go && EMO.test(w.textContent || "")) {
      const t = D.createTreeWalker(w, 4), nouns = new Set(), C = new Map(); let n;
      const see = (x) => { if (x && EMO.test(x)) for (const m of x.matchAll(NOUN)) nouns.add(m[0].match(EMO)[0]); };
      w.querySelectorAll("textarea[placeholder],input[placeholder]").forEach((e) => { if (e.getClientRects().length) see(e.placeholder); });
      while ((n = t.nextNode())) {
        if (!EMO.test(n.data)) continue; const e = n.parentElement; if (!e || C.has(e) || e.closest(TALK) || e.classList.contains("ux32flag") || !(e.closest(WHO) || QUO.test(n.data))) continue;
        const own = [...e.childNodes].map((x) => x.nodeType === 3 ? x.data : "").join("");
        C.set(e, own); if (e.getClientRects().length) see(own);
      }
      C.forEach((own, e) => {
        if (LEG.test(own) || LEG.test(e.textContent)) return;
        if (nouns.size && (own.match(EMOS) || []).some((x) => nouns.has(x))) return;
        if (own.replace(EMOS, "").replace(/[\s\uFE0F\u200D?？!！.…・|｜:：\-ー→←×✕＋+]/g, "").length > 1) hit.add(e);
      });
    }
    w.querySelectorAll("[data-mn-x]").forEach((e) => { if (!hit.has(e)) mark(e, "data-mn-x", false); });
    hit.forEach((e) => mark(e, "data-mn-x", true));
    w.querySelectorAll("#legfilebtn,label.btn:has(> #memoF)").forEach((e) => mark(e, "data-mn-cl", go && ![...e.childNodes].some((x) => x.nodeType === 3 && /\u{1F4CE}/u.test(x.data))));
    w.querySelectorAll("h2,h3,h4").forEach((e) => { const f = e.firstChild; mark(e, "data-mn-xi", hit.has(e) && !!f && f.nodeType === 3 && LEAD.test(f.data) && /^(?:block|list-item)$/.test(getComputedStyle(e).display)); });
    V.n.emoji = hit.size;
  }
  function empt(w) {
    const go = on() && V.opt.calm;
    w.querySelectorAll(".p,[data-mn-e]").forEach((e) => { mark(e, "data-mn-e", go && !(e.textContent || "").trim() && !e.querySelector("svg,img,input,button,canvas")); });
  }
  function sub() {
    const C = W.CSS && W.CSS.highlights; if (!C || typeof W.Highlight !== "function") return;
    const L = [];
    if (on() && V.opt.calm) D.querySelectorAll("#well .v110m-ol").forEach((e) => { const n = [...e.childNodes].find((x) => x.nodeType === 3 && x.data.trim()); if (!n) return; const i = n.data.search(/[（(〔]/); if (i < 4) return; const r = D.createRange(); r.setStart(n, i); r.setEnd(n, n.data.length); L.push(r); });
    if (L.length) C.set("mn-s", new W.Highlight(...L)); else C.delete("mn-s");
  }
  const CUT = /（[^（）]*）|〔[^〔〕]*〕/g, own = (e) => [...e.childNodes].map((x) => (x.nodeType === 3 ? raw(x) : "")).join("").trim();
  const SAY = [
    ["cty", ".rd-p2 > section.k-card.warm > .k-h > h2 > span", /^STEP\s*0?2\s*展開国\s*[：:]\s*売る国を確定する$/, () => "売る国を決める"],
    ["cty", ".rd-p2 > section.k-card.warm p > span", /^まだ分析していません。$/, () => "おすすめの3か国と理由が出ます。"],
    ["item", "h3", /^[①-⑨]\s*/, (m, t) => t.replace(/^[①-⑨]\s*/, ""), 1],
    ["item", "button.k-v92icatb", /^変える$/, () => "分類を変える"],
    ["task", "section.k-card > .k-h > h2", /^タスクの状況$/, () => "急ぎのタスク"],
    ["up", ".g2 > .c:has(> #drop) > h3", /^商品を登録する$/, () => "お手元の商品資料を入れる", 1],
    ["up", ".g2 > .c > .v116zu-up3", /^商品情報 ＋ 価格表・寸法 ＋ 成分表/, () => "商品情報・価格表・寸法・成分表がそろうと、AI が正確に読めます。"],
    ["up", "#v1811focus b > span", /^新しい会社の商品を登録$/, (m, t) => (H.classList.contains("mn-new") ? "ほかの始め方" : t)],
    ["msg", '.ph .btn[data-onclick="openNotif()"]', /^通知（(\d+)）$/, (m) => "通知の一覧（" + m[1] + "）"],
    ["msg", "#mlist > p b", /^下の入力欄から最初のメッセージを送ってみてください。$/, () => "社内や STANDAGE への連絡は、下の入力欄から送れます。"],
    ["msg", '.v83rel a[data-v83go="rqp"]', /^依頼ページ$/, () => "相手への依頼ページ"],
    ["msg", "#lwOpen", /LINE\/WA$/, () => (W.innerWidth >= 760 && W.innerWidth < 1240 ? "LINEなど" : "LINE・WhatsApp")],
    ["db", 'button[data-z7uwo="zuc.w06"]', /^送らない一覧を直す$/, () => "送らない相手を決める"],
    ["db", 'button[data-z7uwo="zuc.w05"]', /^署名を直す$/, (m, t, e) => (/未登録/.test((e.parentElement.textContent || "")) ? "署名を登録する" : t)],
    ["deck", "h2:not(:has(> span)),h2 > span", /^あと\s*(\d+)\s*項目で完成版を作れます$/, (m) => "まず下書きを作れます。完成版まで、あと " + m[1] + " 項目"],
    ["deck", "button.v101out-cgo", /^足りない\s*(\d+)\s*項目をここで入れる$/, (m) => "足りない" + m[1] + "項目を入れる"],
    ["ai", "#u26back", /^←\s*(.*[うくぐすつぬぶむる])に戻る$/, (m) => "← 「" + m[1] + "」に戻る"],
    ["task", ".v110b-tm", /^[🔵🟢🟠🔴🟡]/u, (m, t) => t.replace(/^[🔵🟢🟠🔴🟡]\s*/u, "")],
    ["pos", "h3", /^売る商品と値段を入れる$/, () => "売る商品を選んで、値段を入れる"],
    ["pos", "button", /^値段は会計の時に入れる$/, () => "値段はあとで入れて、レジを開ける"],
    ["pos", ".vc25-cu > span", /^売る時のお金$/, () => "お金の種類（通貨）"],
    ["cty", ".v54r-cty > b", /販売先国はまだ確定していません/, () => "売る国は、まだ決まっていません"],
    ["cty", ".v54r-cty > .v54r-h2", /^商品の登録で選んだ\s*進出希望国/, () => "商品の登録で選んだ国"],
    ["ops:reg", ".rd-p2 > section.k-card > b", /まだ販売先国は確定していません/, (m, t, e) => (e.parentElement.querySelector(".k-chips > *") ? "仮の結果です。先に国を決めます" : "売る国は、まだ決まっていません")],
    ["ops:reg", ".v127g-sub:not(:has(*))", /^図の橙の番号が、いまやることです。/, (m, t) => t.replace(m[0], "やることは、下の図の橙の番号です。")],
    ["ops:file", ".k92c-cap", /^出荷までの流れ（/, () => "出荷までの流れ"],
    ["ops:ship", 'button[data-onclick^="shipStep=0"]', /^↺\s*最初から$/, () => "↺ 1つ目に戻す"],
    ["ops:ship", ".v107o-cnt", /(\d+)\s*\/\s*(\d+)/, (m) => m[2] + "つのうち" + m[1] + "つ目"],
    ["deal", ".k-ai > div:not(:has(> :nth-child(2))) > span", /^次の一手$/, () => "商談をしたら、ここに記録します"],
    ["team", ".ph.v40ph .v40gb > span", /^使い方を見る$/, () => "使い方"],
    ["v129", "p,b,h3,button", /材料/, (m, t) => t.replace(/材料/g, "資料").replace(/^資料を読んで、質問をつくる/, "AIが資料を読んで、質問をつくる")],
    ["v129", "h2", /^①\s*ヒアリング[：:]\s*聞くべき事だけを、\s*(\d+)\s*[〜~]\s*(\d+)\s*問に$/, (m) => "① ヒアリング：AIが" + m[1] + "〜" + m[2] + "問だけ聞きます"],
    ["v129", "p", /^材料を全部読み、答えで提案が変わる事だけを質問にします。$/, () => "資料を全部読んで、提案に要る事だけを聞きます。"],
    ["v129", "span", /^見本の商品（結果は保存されません）$/, () => "見本の商品で試せます（結果は残りません）"],
    ["v129", "#v129mats", /（[^（）]*字）/, (m, t) => t.replace(CUT, "").trim()],
    ["ops:doc", '#v110piCard:not(.v110pi-side) .btn[data-v110pi-act="guide"]', /^本当の値に入れ替える$/, () => "自分の会社の情報を入れる"],
    ["ops:doc", "#v110piCard:not(.v110pi-side) .btn[data-v106-selleredit]", /^会社名・住所を入れる$/, () => "会社名・住所"],
    ["ops:doc", "#v110piCard:not(.v110pi-side) .btn[data-v106-corp]", /会社設定で入れる$/, () => "振込先・登録番号"],
    ["ops:doc", '#v110piCard:not(.v110pi-side) .btn[data-v116pi-go="fix"]', /^直す\s*(\d+)\s*つ$/, (m) => "直す所を見る（" + m[1] + "つ）"],
    ["dash:home", "#u26one .u26-why > span:first-child,#dznext .u26-why > span:first-child", /^先に出す理由：いまの段階\s*STEP\s*\d+\s*(.+?)\s*を進めるのに要ります$/, (m) => "いまの段「" + m[1] + "」に必要です"],
    ["dash:home", "#dznext .dz-go", /^STEP\s*(\d+)\s*の入力へ\s*→$/, (m) => "STEP " + m[1] + " を進める →"],
    ["dash:home", ".v110b-dd", /[🔵🟢🟠🔴🟡]/u, (m, t) => t.replace(/\s*[🔵🟢🟠🔴🟡]\s*/gu, " ").trim()],
  ];
  function say(w) {
    const go = on() && V.opt.say && H.classList.contains("mn-ja"), k = key(), M = new Map(), st = w.closest(".stage") || w;
    if (go) {
      w.querySelectorAll(":scope > .v110m-bar .v110m-ol").forEach((e) => {
        const o = own(e), t = o.replace(CUT, "").replace(CUT, "").trim(), p = (o.match(CUT) || []).map((x) => x.slice(1, -1)); if (t.length < 2) return;
        const a = p.map((x) => (x.match(/先に[^・]+/) || [""])[0]).find(Boolean) || p.find((x) => x.length <= 24 && !/まだ|送信済み|推奨|下書きあり|状況|STEP|[「✍]/.test(x)) || "";
        const l1 = k === "deal" && /を決める$/.test(t) ? a.match(/^先に\s*(AIバイヤーリストを作る)$/) : null;
        M.set(e, l1 ? [l1[1], "そのあと、" + t.replace(/を決める$/, "を決めます")] : [t, a]); const h = e.querySelector(".v110m-who"); if (h && h.textContent.trim() === "お客様") M.set(h, ["", ""]);
      });
      SAY.forEach(([kk, sel, re, f, o]) => { if (kk !== k) return; (sel[0] === "#" ? st : w).querySelectorAll(sel).forEach((e) => { const t = o || kk === "v129" ? own(e) : (e.textContent || "").replace(/\s+/g, " ").trim(), m = t.match(re); if (!m || (kk === "v129" && e.children.length)) return; M.set(e, [f(m, t, e), ""]); }); });
    }
    const all = (e, f) => [e, ...e.querySelectorAll("*")].forEach(f);
    st.querySelectorAll("[data-mn-t]").forEach((e) => { if (!M.has(e)) { e.removeAttribute("data-mn-t"); e.removeAttribute("data-mn-s"); all(e, (x) => { if (x.__mnfs) { x.style.setProperty("font-size", x.__mnfs, "important"); x.__mnfs = null; } }); } });
    M.forEach((v, e) => all(e, (x) => { if (x.style && x.style.getPropertyPriority("font-size") === "important") { x.__mnfs = x.style.getPropertyValue("font-size"); if (PIN.indexOf(x) < 0) PIN.push(x); x.style.removeProperty("font-size"); } }));
    M.forEach((v, e) => { if (wOn()) v = v.map(word); if (e.getAttribute("data-mn-t") !== v[0]) e.setAttribute("data-mn-t", v[0]); if (v[1]) { if (e.getAttribute("data-mn-s") !== v[1]) e.setAttribute("data-mn-s", v[1]); } else if (e.hasAttribute("data-mn-s")) e.removeAttribute("data-mn-s"); });
    V.n.say = M.size;
  }
  function nxt() {
    const j = R() && R()._jny, go = on() && V.opt.say && H.classList.contains("mn-ja") && !!j && (j.now === 0 || j.now === 3);
    D.querySelectorAll("#rdjny .v118jb-gt,#dznext .dz-tt,#well .v110b-gl").forEach((e) => { const t = (e.textContent || "").trim(); mark(e, "data-mn-v", go && t.length > 1 && t.length < 18 && !/[うくぐすつぬぶむる。]$/.test(t)); });
  }
  function use(w) {
    w.querySelectorAll(".g2 > .k-qline > span").forEach((e) => {
      const q = e.parentElement.querySelector(".k-q[data-kq]"), m = on() && V.opt.calm && key() === "ai" && q ? (q.getAttribute("data-kq") || "").match(/(\d{1,3})\s*[%％]/) : null;
      if (!m) e.removeAttribute("data-mn-u"); else if (e.getAttribute("data-mn-u") !== m[1] + "%") e.setAttribute("data-mn-u", m[1] + "%");
    });
  }
  const OWN = { ja: ["＋ 新しい商品を登録", "＋ 自分の商品を登録"], en: ["+ Register a new product", "+ Register your own product"], zh: ["＋ 登记新商品", "＋ 登记自己的商品"], es: ["+ Registrar un producto nuevo", "+ Registrar su propio producto"] };
  const noOwn = () => safe("noOwn", () => { const f = W.v84IsSmpT, L = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : null; return !!L && typeof f === "function" && !L.some((t) => t && !f(t) && t.src !== "demo" && t.kind !== "demo"); }) === true;
  function own1(w) {
    const k = key(), go = on() && V.opt.own, no = go && noOwn(), one6 = D.getElementById("u26one");
    D.querySelectorAll("#u26one .u26-why,#dznext .u26-why").forEach((e) => mark(e, "data-mn-sm", no && k === "dash:home"));
    const p = !go ? null : k === "item" || (k === "v129" && no) ? w.querySelector(":scope > .rd-hero") : k === "dash:home" && no ? (H.classList.contains("u26-one") && one6 && !one6.hidden ? one6 : D.getElementById("dznext") || w.querySelector(".v110b-home .v127p-q")) : null;
    let b = D.querySelector(".mn-own"); if (!p) { if (b) b.remove(); return; }
    const l = D.getElementById("lang"), t = (OWN[l && l.value] || OWN.ja)[no ? 1 : 0];
    if (!b) {
      b = D.createElement("button"); b.type = "button"; b.className = "btn g mn-own"; b.setAttribute("data-noi18n", "1"); b.setAttribute("data-noterm", "1");
      b.addEventListener("click", () => safe("own", () => { const s = D.getElementById("psw"); if (s && [...s.options].some((o) => o.value === "__new")) { s.value = "__new"; s.dispatchEvent(new Event("change")); } else R().goKey("up"); }));
    }
    if (b.parentNode !== p || (p.id && b !== p.lastElementChild)) p.appendChild(b);
    if (b.textContent !== t) b.textContent = t;
  }
  function phd(w) {
    const e = w.querySelector("#shipsq"); if (!e) return; const o = e.getAttribute("data-mn-ph") || e.placeholder;
    const s = on() && V.opt.say && e.clientWidth > 0 && e.clientWidth < 230 ? o.replace(/\s*[（(].*$/, "") : o;
    if (s !== o) e.setAttribute("data-mn-ph", o); else e.removeAttribute("data-mn-ph"); if (e.placeholder !== s) e.placeholder = s;
  }
  function zero(w) {
    const go = on() && V.opt.zero && H.classList.contains("mn-row");
    [...w.children].forEach((e) => mark(e, "data-mn-0", go && !e.classList.contains("k-qline") && e.getClientRects().length > 0 && e.getBoundingClientRect().height < 1));
    const c = on() && V.opt.calm;
    w.querySelectorAll(".k-tag").forEach((e) => { const m = c ? (e.textContent || "").match(/(\d+)\s*\/\s*(\d+)\s*$/) : null; mark(e, "data-mn-ok", !!m && +m[2] > 0 && m[1] === m[2]); });
  }
  const PAPER = "svg,.tb,.doc,.k-cv,.k-cvh,.k-cvf,.pin,.k-q,.ux32flag,[data-mn-t],sup,sub,option,textarea,.a25-tx *"; let PIN = [];
  const clean = () => { PIN.forEach((e) => { if (e.__mnfs) e.style.setProperty("font-size", e.__mnfs, "important"); e.__mnfs = null; }); PIN = []; D.querySelectorAll("#well [data-mn-f]").forEach((e) => e.removeAttribute("data-mn-f")); };
  function floor(w) {
    if (!(on() && V.opt.type && V.opt.floor)) return clean();
    const S = new Set(), L = [], t = D.createTreeWalker(w, 4), nar = (W.innerWidth || 1000) < 760; let n; PIN = PIN.filter((e) => e.isConnected);
    while ((n = t.nextNode())) { if (/[0-9A-Za-z\u00C0-\u024F\u3040-\u30FF\u4E00-\u9FFF]/.test(n.data)) S.add(n.parentElement); }
    S.forEach((e) => {
      if (!e || !e.style || !e.getClientRects().length || e.closest(PAPER) || (nar && e.closest(".v83b-listonly"))) return;
      const pin = e.style.getPropertyPriority("font-size") === "important" ? e.style.getPropertyValue("font-size") : ""; if (e.hasAttribute("data-mn-f") && !pin) return;
      const f = parseFloat(getComputedStyle(e).fontSize) * Math.max(1, e.currentCSSZoom || 1); if (!(f > 3 && f < 13.95)) return;
      const k = e.closest("button,a,[role=button],.p,.k-tag") ? null : e.closest("p,dd,blockquote") || e; L.push([e, pin, !!k && (k.textContent || "").replace(/\s+/g, " ").trim().length >= 40]);
    });
    L.forEach(([e, pin, big]) => {
      if (pin) { if (!e.__mnfs) { e.__mnfs = pin; PIN.push(e); } if (e.classList.contains("a25-tx")) { e.style.removeProperty("font-size"); return; } e.style.setProperty("font-size", big ? "16px" : "14px", "important"); }
      e.setAttribute("data-mn-f", big ? "2" : "1");
    });
    V.n.floor = (V.n.floor || 0) + L.length;
  }
  function post() {
    tog("mn-cur", on() && !!D.querySelector('#rdside .rd-ni.rd-main[aria-current]:not([aria-current="false"])'));
    const w = D.getElementById("well"), p = D.querySelector("#well > .ph.v40ph"); if (!w) return;
    const bs = p ? [...p.querySelectorAll("button,a,select,input")].filter((e) => e.getClientRects().length) : []; let ph1 = bs.length < 2;
    if (!ph1 && (bs.length === 2 || (bs.length === 3 && key() === "msg")) && W.innerWidth >= 960 && W.innerWidth < 1240 && !/^(en|es)/.test(H.lang)) {
      const wd = (e) => (e && e.getClientRects().length ? e.getBoundingClientRect().width : 0), h = w.querySelector(":scope > .rd-hero h1"), g = D.createRange(); if (h) g.selectNodeContents(h);
      const bar = [...w.querySelectorAll(":scope > .v110m-bar > :is(.v116zu-cat,.v110m-chg,.v110m-nice)")].reduce((n, e) => n + wd(e) + 8, 0);
      ph1 = !!h && g.getBoundingClientRect().width + 60 + wd(w.querySelector(":scope > .rd-hero > .u26-way")) + bar + bs.reduce((n, e) => n + wd(e) + 12, 0) < wd(w);
    }
    tog("mn-ph1", ph1);
    if (ph1 && bs.length > 1 && Math.max(...bs.map((e) => e.getBoundingClientRect().top)) - Math.min(...bs.map((e) => e.getBoundingClientRect().top)) > 14) tog("mn-ph1", false);
    safe("own", () => own1(w)); safe("flow", () => flow(w)); safe("use", () => use(w)); safe("one", () => one(w)); safe("emo", () => emo(w)); safe("empt", () => empt(w)); safe("sub", sub); safe("say", () => say(w)); safe("nxt", nxt); safe("phd", () => phd(w)); safe("zero", () => zero(w));
    safe("eq", () => w.querySelectorAll(".v126p-todo[data-u26t]").forEach((e) => { const a = (e.textContent || "").match(/\d+/g), b = (e.getAttribute("data-u26t") || "").match(/\d+/g); mark(e, "data-mn-q", on() && !!a && !!b && a[a.length - 1] === b[b.length - 1]); }));
  }
  V.apply = () => { safe("pre", pre); safe("post", post); if (!on()) safe("clean", clean); safe("wsync", wSync); };
  const last = () => { const w = D.getElementById("well"); if (w) safe("floor", () => floor(w)); }; V.floor = last;
  const HIT = /販売先|展開国|見本（|展開先|候補国|候補の国|進出|輸出先|送り先|売り先|営業資料|バイヤー開拓|商談・バイヤー|体験用|体験の|デモ|サンプルで|業種サンプル|想定|SAMPLE|送り状|仕向け?国|PI[（〔・]|[・→] ?PI/;
  const KEEP = new RegExp([
    "[^\\s「」（）()、。：]*\\.(?:pdf|pptx?|docx?|xlsx?|csv|tsv|txt|png|jpe?g|webp|zip|html?|json)(?![a-z])",
    "展開国(?=[際内])", "(?:上位|主要)仕向国", "仕向け国（仕向国）", "「仕向け?国」とも(?:書|い|言)[^。]*", "輸出先国", "(?:主な|おもな|最大の|日本の|全国の|世界の)輸出先", "輸出先(?:別|の上位|上位|トップ|第?\\d+位|の\\d+位|・地域)",
    "(?:体験用・デモ用|デモ用・体験用|体験用|デモ用)の(?:共通(?:の)?)?(?:アクセス)?コード", "SAMPLE(?: |_|-)?(?:BANK|BRANCH|TRADING|ADDRESS|CITY|CHO|の印|の PDF|_|00|—)[^）」]*", "SAMPLE(?=\\s*の印|\\s*—)", "(?<=[Pp][Dd][Ff][^。]{0,14})SAMPLE",
  ].join("|"), "gi");
  const RULE = [
    [/「(?:STEP\s*0?2\s*)?販売先国の選定」(?:の?画面)?(?=[でにかをの])/g, "「売る国」の画面"], [/「販売先国の選定」(?:の?画面)?/g, "「売る国」"],
    [/「(?:外国語 ?営業資料|外国語の営業資料)」(?:の?画面)?(?=[でにかをの])/g, "「商品紹介資料」の画面"], [/「外国語 ?営業資料」(?:の?画面)?/g, "「商品紹介資料」"],
    [/「AIバイヤー開拓・拠点」(?:の?画面)?(?=[でにかをの])/g, "「販路開拓」の画面"], [/「AIバイヤー開拓・拠点」(?:の?画面)?/g, "「販路開拓」"],
    [/「商談・バイヤー」(?:の?画面)?(?=[でにかをの])/g, "「見積・契約」の画面"], [/「商談・バイヤー」(?:の?画面)?/g, "「見積・契約」"],
    [/の画面の画面/g, "の画面"],
    [/販売先国の選定と規制の調べ方/g, "売る国の決め方と、規制の調べ方"], [/販売先国の選定画面/g, "売る国の画面"], [/販売先国の選定(?=で|に(?!つ)|から|の|とは|を開)/g, "売る国の画面"], [/販売先国の選定(?=を)/g, "売る国選び"], [/販売先国の選定/g, "売る国"],
    [/外国語営業資料の画面/g, "商品紹介資料の画面"], [/外国語 営業資料/g, "商品紹介資料"], [/外国語の?営業資料/g, "外国語の商品紹介資料"], [/営業資料/g, "商品紹介資料"],
    [/AIバイヤー開拓・拠点/g, "販路開拓"], [/AIバイヤー開拓・商談/g, "販路開拓・商談"], [/(STEP\s*0?5\s*)AIバイヤー開拓/g, "$1販路開拓"], [/^AIバイヤー開拓へ/g, "販路開拓へ"], [/(^|[←：:→]\s*)商談・バイヤー(\s*)$/g, "$1見積・契約$2"], [/「商談・バイヤー$/g, "「見積・契約"], [/商談・バイヤー(?= ›| →)/g, "見積・契約"], [/商談・バイヤー/g, "「見積・契約」"],
    [/販売先国を1〜3か国 ?確定する(?!と)/g, "売る国を決める（1〜3か国）"], [/を販売先に選(?=びました|んでいます)/g, "を売る国に選"],
    [/（((?:1〜3か国・)?)進出希望国・価格・物流・出荷に反映）/g, "（$1価格・物流・出荷に反映）"], [/選択中の輸出先（仕向け国）/g, "選択中の売る国"], [/輸出先の国(?!際)/g, "売る国"], [/販売先分析/g, "売る国の分析"], [/進出したい国(?=を決める)/g, "売る国"], [/進出したい国/g, "売りたい国"],
    [/商品の登録で選んだ\s*進出希望国/g, "商品の登録で選んだ国"], [/候補に入っていない進出希望国/g, "候補に入っていない、商品の登録で選んだ国"], [/候補国・進出希望国/g, "売る国の候補"], [/進出希望国・候補国/g, "売る国の候補"],
    [/進出希望国の規制/g, "売る国の規制"], [/（進出希望国の決まりごと）/g, "（売る国の決まりごと）"],
    [/進出希望国(?=でなければ|を先に|です（総合点|から外れた|に入ったため|ではない|のうち)/g, "商品の登録で選んだ国"], [/進出希望国(?=で(?!絞|なければ|は|す)|へ|に入れ|それぞれ|は日本の|の化学物質|での|として)/g, "売る国"], [/進出希望国/g, "売る国の候補"],
    [/販売先の候補国/g, "売る国の候補"], [/販売先の候補(?=は|（|を|が|に|の)/g, "売る国の候補"], [/売る国の候補国/g, "売る国の候補"], [/売る国の候補の国/g, "売る国の候補"], [/候補国|候補の国/g, "売る国の候補"],
    [/販売先国|販売先の国|展開国|売り先の国|送り先の国|進出国/g, "売る国"], [/送り先の決まりごと/g, "売る国の決まりごと"], [/ほかの展開先/g, "ほかの売る国"], [/優先度の高い販売先(?!国)/g, "優先度の高い売る国"],
    [/輸出先候補/g, "売る国の候補"], [/輸出先/g, "売る国"],
    [/調査済みの仕向国/g, "調査済みの国"], [/仕向国別の/g, "国ごとの"], [/仕向け?国/g, "売る国"],
    [/売る国と ?AIバイヤー開拓/g, "売る国と販路開拓"], [/(売る国・|物流・)AIバイヤー開拓/g, "$1販路開拓"], [/売る国の売る国/g, "売る国"], [/売る国：売る国を/g, "売る国を"], [/売る国の候補の候補/g, "売る国の候補"],
    [/(?:お客様)?(?:デモ用・体験用|体験用・デモ用)の/g, "見本用の"], [/デモ用・社内のデモ用のアカウント/g, "見本用のアカウント"], [/お客様デモ用の/g, "見本用の"], [/社内のデモ用の/g, "社内の見本用の"], [/体験用の見本の/g, "見本の"], [/体験用の模擬返信/g, "見本の返信"], [/体験用の(共通|共有)/g, "見本用の$1"], [/体験用のアカウント/g, "見本用のアカウント"], [/体験用の(会社|物流会社|欄|依頼|物流データ|世界)/g, "見本の$1"], [/体験の世界の見本の/g, "見本の"], [/体験の世界の/g, "見本の"], [/体験用を除く/g, "見本を除く"], [/体験用(?=：|）|$)/g, "見本"],
    [/デモ用の(共通|共有|アカウント|物流会社アカウント|荷主)/g, "見本用の$1"], [/デモ用アカウント/g, "見本用アカウント"], [/デモ用(?=：|）|$)/g, "見本"], [/^デモ用(?=の|のため)/g, "見本用"],
    [/見本（デモ商材）/g, "見本の商品"], [/デモ商材の見本/g, "見本"], [/デモ商材/g, "見本の商品"], [/業種サンプル/g, "業種別の見本"], [/サンプルで試す（見本・架空のデータ）/g, "見本で試す（架空のデータ）"], [/サンプルで試す（見本 /g, "見本で試す（"], [/サンプルで(?=試す|体験)/g, "見本で"],
    [/見本（想定）/g, "見本"], [/（想定）/g, "（見本）"], [/想定シナリオ/g, "見本"], [/想定の案件/g, "見本の案件"], [/想定案件/g, "見本の案件"], [/想定の受注/g, "見本の受注"], [/（想定の相手）/g, "（見本の相手）"], [/見本（想定の見積）/g, "見本の見積"], [/見本（見本の案件）/g, "見本の案件"], [/見本の見積（見本(?:の([^（）]*社))?）/g, (m, a) => "見本の見積" + (a ? "（" + a + "）" : "")], [/見本の見本/g, "見本"],
    [/見本の値（SAMPLE）/g, "見本の値"], [/見本（SAMPLE）/g, "見本"], [/^SAMPLE$/g, "見本"], [/^([）)]\s*)SAMPLE(\s*)$/g, "$1見本$2"],
    [/見積書(?: ?→ ?|・|／|、)PI(?:（見積送り状）|〔見積送り状〕)?(?![A-Za-z])/g, "見積書（PI）"], [/PI（見積書）|見積・PI(?![A-Za-z])|PI・見積(?=は|に|の|$)/g, "見積書（PI）"], [/PI（見積送り状）|PI〔見積送り状〕|見積送り状（PI）|PI 見積送り状/g, "見積書（PI）"], [/見積書（PI） (?=[ぁ-んァ-ヶ一-龠])/g, "見積書（PI）"],
    [/(売る国(?:の候補)?|商品紹介資料|販路開拓|見積書（PI）|見本)\s*[（(]\s*\1\s*[)）]/g, "$1"],
  ];
  const map = (s) => {
    const k = []; let t = s.replace(KEEP, (m) => { k.push(m); return "\uE000" + String.fromCharCode(0xE100 + k.length); });
    for (const r of RULE) t = t.replace(r[0], r[1]);
    return k.length ? t.replace(/\uE000([\uE101-\uE8FF])/g, (m, c) => k[c.charCodeAt(0) - 0xE101]) : t;
  };
  const back = (s) => s.replace(/売る国の候補/g, "候補国").replace(/売る国/g, "販売先国").replace(/商品紹介資料/g, "営業資料");
  const backAll = (s) => back(s).replace(/販路開拓/g, "AIバイヤー開拓").replace(/見積・契約/g, "商談・バイヤー");
  const RUL = {
    en: [/arget market selection|oreign-language sales deck|uyer sourcing & bases|eals & buyers/, [[/^(\s*)(?:Open t|T)arget market selection(\s*)$/g, (m, a, b) => a + (/Open/.test(m) ? "Open target countries" : "Target countries") + b], [/(“|→ |^)Target market selection/g, "$1Target countries"], [/^(\s*)Foreign-language sales deck(\s*)$/g, "$1Sales deck$2"], [/“Foreign-language sales deck”/g, "“Sales deck”"], [/AI buyer sourcing & bases/g, "Finding buyers"], [/Deals & buyers/g, "Quote & contract"]]],
    zh: [/销售目标国选定|外语销售资料|买家开拓・据点|商谈・买家/, [[/销售目标国选定/g, "目标国家"], [/^(\s*)外语销售资料(\s*)$/g, "$1产品介绍资料$2"], [/“外语销售资料”/g, "“产品介绍资料”"], [/AI买家开拓・据点/g, "开拓销路"], [/商谈・买家/g, "报价・合同"]]],
    es: [/elección de países|aterial de ventas|rospección IA y bases|egociaciones y compradores/, [[/^(\s*)Selección de países(?: objetivo)?(\s*)$/g, "$1Países objetivo$2"], [/«Selección de países(?: objetivo)?»/g, "«Países objetivo»"], [/^(\s*)Material de ventas(\s*)$/g, "$1Presentación comercial$2"], [/«Material de ventas»/g, "«Presentación comercial»"], [/Prospección IA y bases/g, "Búsqueda de compradores"], [/Negociaciones y compradores/g, "Cotización y contrato"]]],
  };
  const TC = Object.getOwnPropertyDescriptor(Node.prototype, "textContent"), IH = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML"), GA = Element.prototype.getAttribute, OWN1 = Object.prototype.hasOwnProperty, TX = new WeakMap(), AT = new WeakMap(), HK = new WeakMap(), MEM = new Map(), OWNQ = new Map();
  const TAG = new Set(["SCRIPT", "STYLE", "TEXTAREA", "TEMPLATE", "NOSCRIPT", "IFRAME", "CODE", "PRE"]), TOP = new Set(["well", "dw", "pn", "rdside", "rdjny", "tabbar"]);
  const ATN = ["title", "placeholder", "aria-label", "data-zt", "data-zst", "data-z7utip", "data-z8atip", "data-v90lbl", "data-v83cap", "data-v92ml", "data-v107l", "data-v109-lbl", "data-v113nd", "data-v114sc", "data-w12gl", "data-z6t", "data-lb", "data-l", "data-u24s"], ATQ = ATN.map((a) => "[" + a + "]").join(",");
  const RAW = "#lgv,[contenteditable]:not([contenteditable=false]),.doc,#dO,#dk3pv,#v1prev,#v33rqpv,.k-slide,.dk3,.k-dkprev,.v85dk-prev,.k-cover,.msg,.k-cdmsgs,[class*=msgbody],[class*=mbody],[class*=dmsg],[data-mn-raw],option:not([value])";
  const lng = () => { try { return I18N.lang || "ja"; } catch (e) { const l = D.getElementById("lang"); return (l && l.value) || "ja"; } }, ja = () => lng() === "ja";
  let LA = "ja", HT = HIT;
  const wOn = () => V.sw !== false && V.opt.words !== false && (ja() || !!RUL[lng()]) && !/^adm/.test(key());
  const mapL = (s) => { if (LA === "ja") return map(s); RUL[LA][1].forEach(([a, b]) => { s = s.replace(a, b); }); return s; };
  const fwd = () => { try { return !!FWDON; } catch (e) { return false; } };
  const word = (s) => {
    if (!s || !HT.test(s)) return s; const k = LA === "ja" && /仕向/.test(s) && fwd() ? "\u0000" + s : s; let r = MEM.get(k); if (r !== undefined) return r;
    const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/); r = m[1] + (k === s ? mapL(m[2]) : map(m[2].replace(/仕向(け?)国/g, "仕\u2060向$1国")).replace(/\u2060/g, "")) + m[3]; if (MEM.size > 6000) MEM.clear(); MEM.set(k, r); return r;
  };
  const raw = (n) => { const r = TX.get(n); return r && r.t === n.data ? r.f : n.data; };
  let gen = 0;
  const orig = (e) => {
    const s = TC.get.call(e), c = HK.get(e); if (c && c.s === s && c.g === gen) return c.o;
    let o = "", n; const w = D.createTreeWalker(e, 12); while ((n = w.nextNode())) o += raw(n); if (c) { c.s = s; c.g = gen; c.o = o; } return o;
  };
  const origH = (e) => {
    const s = IH.get.call(e), c = HK.get(e); if (c && c.h === s && c.hg === gen) return c.ho;
    const k = e.cloneNode(true), a = D.createTreeWalker(e, 5), b = D.createTreeWalker(k, 5); let x, y;
    while ((x = a.nextNode()) && (y = b.nextNode())) { if (x.nodeType === 3) { const r = raw(x); if (r !== y.data) y.data = r; } else { const r = AT.get(x); if (r) Object.keys(r).forEach((q) => { if (GA.call(x, q) === r[q].t) y.setAttribute(q, r[q].f); }); } }
    const o = IH.get.call(k); if (c) { c.h = s; c.hg = gen; c.ho = o; } return o;
  };
  const acc = (e, p, get, set) => { if (!OWN1.call(e, p)) Object.defineProperty(e, p, { configurable: true, enumerable: false, get, set }); };
  const hook = (e) => { for (; e && e !== D.body && e !== D.head && !TOP.has(e.id); e = e.parentElement) { if (HK.has(e)) continue; HK.set(e, {}); acc(e, "textContent", function () { return orig(this); }, function (v) { TC.set.call(this, v); }); acc(e, "innerHTML", function () { return origH(this); }, function (v) { IH.set.call(this, v); }); } };
  const hookA = (e) => {
    if (OWN1.call(e, "getAttribute")) return; Object.defineProperty(e, "getAttribute", { configurable: true, enumerable: false, writable: true, value(a) { const v = GA.call(this, a), r = AT.get(this), x = v && r && r[a]; return x && x.t === v ? x.f : v; } });
    [["title", "title"], ["placeholder", "placeholder"], ["ariaLabel", "aria-label"]].forEach(([p, a]) => { if (p in e) acc(e, p, function () { return this.getAttribute(a) || (p === "ariaLabel" ? null : ""); }, function (v) { if (v == null) this.removeAttribute(a); else this.setAttribute(a, v); }); });
    hook(e.parentElement);
  };
  const AIK = /^(?:ctySel|ctyDeep|ctys|regKB|regsAI|reg127|v100reg|v129|v71ob|v127mx|aiNotes|sum|_.*)$/, TY = [];
  let mS = new Set(), mL = [], mAt = -1e9, mT = null;
  const scan = () => {
    const t0 = performance.now(), T = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : [], c = typeof TEN !== "undefined" ? TEN : null; if (c === mT && t0 < mAt) return; mT = c; mS = new Set(); let n = 0;
    const go = (o, d) => { if (typeof o === "string") { if (HIT.test(o)) o.split(/\r?\n/).forEach((x) => { x = x.trim(); if (x && HIT.test(x)) mS.add(x); }); return; } if (!o || typeof o !== "object" || d > 8 || ++n > 40000 || o.v110smp || o.req === "AI商社マン" || o.by === "AI商社マン") return; if (Array.isArray(o)) o.forEach((x) => go(x, d + 1)); else Object.keys(o).forEach((k) => { if (!AIK.test(k)) go(o[k], d + 1); }); };
    (T.includes(c) ? T : [c, ...T]).forEach((x) => go(x, 0)); mL = [...mS].filter((x) => x.length > 7).slice(0, 400); const t1 = performance.now(); mAt = t1 + Math.max(4000, (t1 - t0) * 300); V.n.wscan = Math.round(t1 - t0);
  };
  const mine = (s) => safe("mine", () => { scan(); const t = s.trim().replace(/…$/, ""); if (!mS.size && !TY.length) return false; return mS.has(t) || mL.some((x) => t.includes(x) || (t.length > 7 && x.startsWith(t))) || TY.some((v) => v === t || (v.length > 7 && t.includes(v)) || (v.includes("\n") && v.split("\n").some((x) => x.trim() === t))); }) === true;
  const HOT = new Map(), STOP = new Set();
  const hot = (s) => { if (STOP.has(s)) return true; const t = performance.now(); let c = HOT.get(s); if (!c) { if (HOT.size > 3000) HOT.clear(); HOT.set(s, c = { t: 0, n: 0, b: -1 }); } if (c.b !== V.n.wb) { const d = t - c.t; c.b = V.n.wb; c.t = t; if (d < 120) c.n++; else if (d > 2000) c.n = 0; } if (c.n <= 40) return false; STOP.add(s); V.err = "words：書き戻しが続くため、元の言葉のまま：" + s.slice(0, 60); return true; };
  const near = (n, d) => { let e = n, s = "", x; while (e.parentElement && e.parentElement.childNodes.length === 1 && /^(?:ABBR|SPAN|B|I|EM|STRONG|SMALL|U)$/.test(e.parentElement.tagName)) e = e.parentElement; for (x = e[d]; x && s.length < 12; x = x[d]) { const t = x.nodeType === 3 ? raw(x) : x.nodeType === 1 && !x.matches(".v119zw-tm") ? orig(x) : ""; s = d[0] === "n" ? s + t : t + s; } return s; };
  const kp = (n) => { const p = near(n, "previousSibling"), q = near(n, "nextSibling"); return /(?:上位|主要)$/.test(p) || /(?:輸出先|販売先|展開国|候補国|進出(?:希望)?国|売る国|送り先|売り先)(?:の国|国)?[（(]$/.test(p) || /^[（(](?:輸出先|販売先|展開国|候補国|売る国|送り先|売り先)/.test(q) || (/「$/.test(p) && /^」とも(?:書|い|言)/.test(q)) || (/け/.test(raw(n)) ? /^（仕向国/.test(q) : /仕向け国（$/.test(p)); };
  const side = (n) => { const s = n.data.trim(), e = n.parentElement; let x, y, m;
    if (/^仕向け?国$/.test(s)) return kp(n) ? 0 : null;
    if (s === "（送り先の国）") { x = e.matches(".v119zw-tm") && !fwd() ? e.previousElementSibling : null; x = x && x.firstChild; return x && x.nodeType === 3 && /^\s*仕向け?国\s*$/.test(raw(x)) && !kp(x) ? [""] : null; }
    if (s === "送り先") { x = n.nextSibling; return x && x.nodeType === 1 && /^\s*(?:ごと)?の決まりごと/.test(TC.get.call(x)) ? [n.data.replace("送り先", "売る国")] : null; }
    if (s === "進出希望国") { x = n.previousSibling || e.previousSibling; return x && /商品の登録で選んだ\s*$/.test(x.nodeType === 3 ? raw(x) : TC.get.call(x)) ? [n.data.replace(s, "国")] : null; }
    if (s !== "PI") return null; const td = e.closest("td"); if (td && TC.get.call(td).trim() === "PI") { x = td.nextElementSibling; return x && /^\s*Proforma Invoice/.test(TC.get.call(x)) ? ["見積書（PI）"] : null; }
    if (!e.matches(".tm,.k7-term")) return null; x = e.nextSibling; y = e.previousSibling;
    if (x && x.nodeType === 3 && (m = /^・見積書?(?=[はにのを）]|$)/.exec(raw(x)))) return ["見積書（PI）", x, raw(x).slice(m[0].length)];
    if (y && y.nodeType === 3 && (m = /見積書?(?: ?→ ?|・|／|、)$/.exec(raw(y)))) return ["見積書（PI）", y, raw(y).slice(0, -m[0].length)]; return null; };
  const SD = /^\s*(?:送り先|PI|進出希望国|仕向け?国|（送り先の国）)\s*$/;
  function wText(n) {
    const s = n.data; if (LA === "ja" && SD.test(s)) { const e = n.parentElement, r = TX.get(n); if (!e || TAG.has(e.tagName) || (r && r.t === s) || e.closest(RAW)) return; const v = side(n); if (v === 0) return; if (v) { if (hot(s)) return; TX.set(n, { f: s, t: v[0] }); n.data = v[0]; if (v[1]) { TX.set(v[1], { f: raw(v[1]), t: v[2] }); v[1].data = v[2]; } gen++; V.n.words++; hook(e); return; } }
    if (!s || s.length < 2 || !HT.test(s) && !OWNQ.size) return; const r = TX.get(n); if (r && r.t === s) return;
    const e = n.parentElement; if (!e || TAG.has(e.tagName)) return; const q = OWNQ.size ? OWNQ.get(s.trim()) : undefined, me = q !== undefined && !!e.closest(".m.u");
    const t = me ? s.replace(s.trim(), () => q) : word(s); if (t === s || e.closest(RAW) || (!me && (mine(s) || (!e.closest(".m,#aiThink") && hot(s))))) return;
    TX.set(n, { f: s, t }); n.data = t; gen++; V.n.words++; hook(e);
  }
  function wAttr(e) {
    for (const a of ATN) {
      const s = GA.call(e, a); if (!s || !HT.test(s)) continue; let r = AT.get(e); const x = r && r[a]; if (x && x.t === s) continue;
      const t = word(s); if (t === s || e.closest(RAW) || mine(s)) continue; const now = performance.now(); if (!r) AT.set(e, r = {});
      if (x && x.f === s && now - x.at < 3000) { if (++x.n > 6) continue; } else r[a] = { n: 0 }; Object.assign(r[a], { f: s, t, at: now }); e.setAttribute(a, t); gen++; V.n.wattr++; hookA(e);
    }
  }
  const TF = { acceptNode: (x) => (x.nodeType === 1 ? (TAG.has(x.tagName) ? 2 : 3) : 1) };
  function wTree(e) {
    if (e.nodeType === 3) return wText(e); if (e.nodeType !== 1) return; if (e.hasAttributes()) wAttr(e); if (TAG.has(e.tagName)) return;
    const w = D.createTreeWalker(e, 5, TF), L = [], M = []; let n; while ((n = w.nextNode())) { const s = n.data, r = TX.get(n); if (r && r.t === s) M.push(n.parentElement); else if (HT.test(s) || (LA === "ja" && SD.test(s)) || (OWNQ.size && OWNQ.has(s.trim()))) L.push(n); } M.forEach(hook); L.forEach(wText); e.querySelectorAll(ATQ).forEach(wAttr);
  }
  let WM = null, wq = new Set(), ws = 0, wt = 0, wz = 0;
  const wRec = (L) => { for (const m of L) { if (m.type === "childList") m.addedNodes.forEach((n) => { if (n.nodeType === 3 || n.nodeType === 1) wq.add(n); }); else wq.add(m.target); } };
  function wRun() {
    ws = 0; if (WM) wRec(WM.takeRecords()); if (!wq.size) return; const L = [...wq]; wq.clear(); if (!wOn()) return;
    if (!wz) wz = setTimeout(() => { wz = 0; wt = 0; }, 0); if (++wt > 30) { V.n.wlate++; wq = new Set(L); if (!ws) { ws = 1; setTimeout(() => { wt = 0; wRun(); }, 250); } return; }
    V.n.wb++; safe("words", () => L.forEach((x) => { if (x.isConnected) wTree(x); })); if (WM) WM.takeRecords();
  }
  function wBack() {
    if (WM) wRec(WM.takeRecords()); wq.clear(); const w = D.createTreeWalker(D.documentElement, 5, TF); let n; while ((n = w.nextNode())) { const r = TX.get(n); if (r) { if (r.t === n.data) n.data = r.f; TX.delete(n); } }
    D.querySelectorAll(ATQ).forEach((e) => { const r = AT.get(e); if (!r) return; Object.keys(r).forEach((a) => { if (r[a].f != null && GA.call(e, a) === r[a].t) e.setAttribute(a, r[a].f); }); AT.delete(e); }); gen++; if (WM) WM.takeRecords();
  }
  let wst = null;
  function wSync() { const l = lng(), o = wOn(); if (o && l !== LA) { if (wst) wBack(); wst = null; LA = l; HT = l === "ja" ? HIT : RUL[l][0]; MEM.clear(); } if (o === wst) { if (o) wRun(); return; } wst = o; if (o) { wq.clear(); wq.add(D.body); wRun(); } else wBack(); }
  function wStart() {
    V.n.words = 0; V.n.wattr = 0; V.n.wb = 0; V.n.wlate = 0; V.words = { map: word, back, hit: HIT, raw, orig, stop: STOP, sync: wSync };
    if (typeof MutationObserver !== "function") return;
    WM = new MutationObserver((L) => { wRec(L); if (!ws && wq.size) { ws = 1; queueMicrotask(wRun); } }); WM.observe(D.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATN }); { const h = D.querySelector("title"); if (h) WM.observe(h, { childList: true, subtree: true, characterData: true }); }
    const i0 = W.i18nSet; if (typeof i0 === "function") W.i18nSet = function () { safe("wback", () => { wBack(); wst = null; }); try { return i0.apply(this, arguments); } finally { safe("wsync", wSync); } };
    D.addEventListener("input", (e) => { const x = e.target; if (!x || x.type === "search" || /検索|探す|さがす|search/i.test((x.placeholder || "") + (x.id || "") + (GA.call(x, "aria-label") || ""))) return; const v = typeof x.value === "string" ? x.value.trim() : ""; if (v.length > 1) { if (TY[0] !== v) TY.unshift(v); if (TY.length > 40) TY.pop(); } }, true);
    ["askFree", "askShip"].forEach((f) => { const a0 = W[f]; if (typeof a0 !== "function") return; W[f] = function (q) { const s = typeof q === "string" ? q : "", b = s && wOn() ? back(s) : s; if (HIT.test(b) && (b !== s || TY.includes(s.trim()))) { if (OWNQ.size > 200) OWNQ.clear(); const A = s.split("\n"); b.split("\n").forEach((x, i) => { if (x.trim()) OWNQ.set(x.trim(), A[i].trim()); }); } if (b === s) return a0.apply(this, arguments); return a0.apply(this, [b].concat([].slice.call(arguments, 1))); }; Object.keys(a0).forEach((k) => { W[f][k] = a0[k]; }); });
    const b0 = W.brain; if (typeof b0 === "function") { W.brain = function (q, o) { if (!wOn() || typeof q !== "string") return b0.apply(this, arguments); const a = [].slice.call(arguments); a[0] = back(q); if (o && typeof o.raw === "string") a[1] = Object.assign({}, o, { raw: back(o.raw) }); return b0.apply(this, a); }; Object.keys(b0).forEach((k) => { W.brain[k] = b0[k]; }); }
    const p0 = W.uxPalItems; if (typeof p0 === "function") W.uxPalItems = function (q) { const r = p0.apply(this, arguments) || []; const s = String(q || ""), b = wOn() && LA === "ja" ? backAll(s) : s; if (b === s) return r; const k = (x) => (x ? x.g + "\t" + x.t + "\t" + (x.sub || "") : ""), h = new Set(r.map(k)); return (p0.call(this, b) || []).filter((x) => !h.has(k(x))).concat(r); };
    const c0 = W.confirm; if (typeof c0 === "function") safe("confirm", () => { W.confirm = function (m) { return c0.call(W, typeof m === "string" && wOn() ? word(m) : m); }; });
    wSync();
  }
  const LNG = () => { const l = D.getElementById("lang"), v = l && l.value; return v === "en" ? 1 : v === "zh" ? 2 : v === "es" ? 3 : 0; }, L4 = (...a) => a[LNG()];
  const ymd = (t) => { const d = new Date(t), z = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); }, dn = (x) => Date.UTC(+x.slice(0, 4), +x.slice(5, 7) - 1, +x.slice(8, 10)) / 864e5, dsh = (x, n) => new Date((dn(x) + n) * 864e5).toISOString().slice(0, 10);
  function days(d) {
    const td = typeof TODAYS === "string" ? TODAYS : ""; if (V.sw === false || !V.opt.days || !d || !Array.isArray(d.tasks) || !/^\d{4}-\d\d-\d\d$/.test(td)) return;
    d.tasks.forEach((x) => {
      if (!x || x.v110smp !== 1 || !x.at || !x.s || !x.e) return;
      const b = ymd(+x.at), mv = !!x.up && x.up !== new Date(x.done + "T17:00:00").getTime(); if (x.s !== (x.st === "完了" && !mv ? dsh(x.e, -7) : dsh(b, -3))) return;
      const to = mv ? ymd(+x.up) : td, k = dn(to) - dn(b);
      if (k > 0) { ["s", "e", "cre"].concat(mv ? [] : ["done"]).forEach((f) => { if (x[f]) x[f] = dsh(x[f], k); }); if (!mv && x.up) x.up += k * 864e5; }
      if (x.st === "未着手" && x.s < to) x.s = to; V.n.days = (V.n.days || 0) + 1;
    });
  }
  safe("ttd", () => { const f0 = W.tenantToD; if (typeof f0 !== "function" || f0.__mn26) return; const f = function () { const d = f0.apply(this, arguments); mT = null; safe("days", () => days(d)); return d; }; Object.keys(f0).forEach((k) => { f[k] = f0[k]; }); f.__mn26 = 1; W.tenantToD = f;
    const g = V.gD ? V.gD() : null, sg = () => JSON.stringify(g.tasks.map((x) => [x.s, x.e])); if (!g || !Array.isArray(g.tasks)) return; const s0 = sg(); days(g); if (sg() === s0) return;
    setTimeout(() => safe("dayr", () => { const a = D.activeElement; if (typeof W.render === "function" && D.body && !D.body.classList.contains("locked") && !(a && /^(?:INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) W.render(); }), 0); });
  const ST4 = [["商品", "Product", "商品", "Producto"], ["売る国", "Target countries", "目标国家", "Países objetivo"], ["規制", "Regulations", "法规", "Normativa"], ["商品紹介資料", "Sales deck", "产品介绍资料", "Presentación comercial"], ["販路開拓", "Finding buyers", "开拓销路", "Búsqueda de compradores"], ["見積・契約", "Quote & contract", "报价・合同", "Cotización y contrato"], ["書類・出荷・入金", "Documents, shipping & payment", "单证・出货・收款", "Documentos, envío y cobro"]];
  safe("nm", () => {
    if (V.sw === false || V.opt.words === false) return; const S = W.U26HOME && W.U26HOME.sw !== false ? W.U26HOME.steps : null, N = W.U26UI && W.U26UI.scr, o = ST4.map((r) => r.slice());
    if (Array.isArray(S)) ST4.forEach((r, i) => { for (let j = 1; j < 4; j++) if (S[i] && typeof S[i][j] === "string" && S[i][j]) r[j] = S[i][j]; });
    ["en", "zh", "es"].forEach((l, j) => RUL[l][1].forEach((r) => { if (typeof r[1] === "string") [1, 3, 4, 5].forEach((i) => { r[1] = r[1].split(o[i][j + 1]).join(ST4[i][j + 1]); }); }));
    if (N) [["cty", 1], ["deck", 3], ["db", 4], ["deal", 5]].forEach(([k, i]) => { if (Array.isArray(N[k])) N[k] = ST4[i].slice(); });
  });
  const F4 = () => (V.sw !== false && V.opt.flow && W.V129FLOW && typeof W.V129FLOW.box === "function" ? W.V129FLOW : null), box4 = () => { const f = F4(), t = f && f.ten(); return t ? f.box(t, 0) : null; };
  const nmz = (c) => (typeof W.ctyNorm === "function" ? W.ctyNorm(c) || c : c);
  const good = (x) => !!x && !(x.gate && x.gate.stop && x.gate.stop.length), cho = () => (typeof W.ctyChosen === "function" ? W.ctyChosen() || [] : []), cn = (c) => { const f = F4(); return f && f.cn ? f.cn(c) : c; };
  const pick4 = (b) => (b && good(b.strat) && Array.isArray(b.strat.pick) ? b.strat.pick.map((x) => x && x.c && nmz(x.c)).filter(Boolean).slice(0, 3) : []), sep = () => L4("・", ", ", "、", ", ");
  function link(r) {
    const s = r && Array.isArray(r.S) ? r.S[1] : null, a = s && Array.isArray(s.it) ? s.it[0] : null; if (!a || a.ok || s.it.length < 2) return r; const p = pick4(box4()); if (!p.length) return r;
    const c = p.map(cn).join(" → "); a.ok = true; a.t = L4("AIが候補の国を分析した（おまかせ4工程：" + c + "）", "AI compared the candidate countries (Four-step AI: " + c + ")", "AI 已分析候选国家（四步流程：" + c + "）", "La IA comparó los países (cuatro pasos: " + c + ")");
    s.n = s.it.filter((x) => x.ok).length; s.m = s.it.length; s.pct = Math.round((s.n / s.m) * 100); const J = W.V118JNY; if (J && typeof J.order === "function") { delete r.__v118o; J.order(r); } V.n.link = (V.n.link || 0) + 1; return r;
  }
  safe("jny", () => {
    const X = R(); if (!X || typeof X.jnyNow !== "function" || X.jnyNow.__mn26) return; const FL = (f) => Object.keys(f || {}).filter((k) => /^__/.test(k)), j0 = X.jnyNow, f = function () { const r = j0.apply(this, arguments); safe("link", () => link(r)); return r; };
    FL(j0).forEach((k) => { f[k] = j0[k]; }); f.__mn26 = 1; X.jnyNow = f;
    const d0 = Object.getOwnPropertyDescriptor(X, "_jny"); if (d0 && !d0.configurable) return; let c = d0 && "value" in d0 ? d0.value : undefined; const set = function (v) { if (d0 && d0.set) d0.set.call(X, v); else c = v; safe("link", () => link(v)); };
    if (d0 && d0.set) FL(d0.set).forEach((k) => { set[k] = d0.set[k]; }); Object.defineProperty(X, "_jny", { configurable: true, enumerable: true, get() { return d0 && d0.get ? d0.get.call(X) : c; }, set });
  });
  function decide(p) {
    const s = W.ctyStore(), b = box4(), old = D.querySelector(".mn-pick"), K = ["cands", "rec", "top", "ai", "aiErr", "auto", "at", "v107prev"]; let bk = null, gone = 0; if (old) old.remove();
    if (!(Array.isArray(s.rec) && s.rec.length) && typeof W.ctyAnalyzeLocal === "function") {
      const c = [...new Set(p.concat(((b && b.strat && b.strat.cands) || []).map(nmz)))].filter(Boolean).slice(0, 10), r = W.ctyAnalyzeLocal(c.slice());
      if (Array.isArray(r) && r.length) { const o = {}; K.forEach((k) => { if (k in s) o[k] = s[k]; }); bk = () => { if (!cho().length) K.forEach((k) => { if (k in o) s[k] = o[k]; else delete s[k]; }); }; s.cands = c; s.rec = r; s.ai = null; s.aiErr = ""; s.auto = 1; s.at = typeof W.ctyNow === "function" ? W.ctyNow() : ""; }
    }
    const h = D.createElement("div"); h.className = "mn-pick"; h.hidden = true; p.forEach((c) => { const i = D.createElement("input"); i.type = "checkbox"; i.checked = true; i.setAttribute("data-ctypick", c); h.appendChild(i); }); D.body.appendChild(h);
    const end = () => { h.remove(); clearInterval(q); if (bk) safe("flowbk", bk); V.apply(); }, q = setInterval(() => { if (D.getElementById("v92r7b-ask")) gone = 0; else if (++gone > 1) end(); }, 250); try { W.ctyConfirm(); } catch (e) { end(); throw e; }
  }
  function flow(w) {
    const k = key(), f = F4(), b = (k === "v129" || k === "cty") ? box4() : null; let at = null, tx = "", bt = "", act = null; const C = b ? cho() : [];
    const tab = k === "v129" ? w.querySelector("#v129[data-t]") : null, sum = tab ? tab.querySelector(".v129-body .v129-sum") : null;
    if (b && ((tab && sum && tab.getAttribute("data-t") === "strat") || k === "cty")) {
      const p = pick4(b), same = p.length > 0 && p.length === C.length && p.every((c) => C.includes(c)), nm = p.map(cn).join(sep());
      if (p.length && k === "v129") { at = sum; if (same) tx = L4("✓ 売る国に決まっています：" + nm, "✓ Set as your target countries: " + nm, "✓ 已确定为目标国家：" + nm, "✓ Países objetivo confirmados: " + nm); else if (C.length) tx = L4("いまの売る国：" + C.map(cn).join(sep()) + "（変える時は「売る国」の画面で）", "Current target countries: " + C.map(cn).join(sep()) + " (change them on the target country page)", "当前目标国家：" + C.map(cn).join(sep()) + "（如需更改，请到“目标国家”画面）", "Países actuales: " + C.map(cn).join(sep()) + " (cámbielos en la página de países)"); }
      if (p.length && !C.length) {
        const tb = k === "cty" && !!D.querySelector("#well [data-ctypick]"), one1 = p.length === 1; at = at || w; act = () => decide(p);
        if (k === "cty") tx = L4("おまかせ4工程の答え", "Four-step AI result", "四步流程的结果", "Resultado de los cuatro pasos") + (tb || !one1 ? L4("：", ": ", "：", ": ") + p.map(cn).join(" → ") : "");
        bt = tb ? "" : one1 ? L4(nm + "を売る国に決める", "Set " + nm + " as the target country", "将" + nm + "确定为目标国家", "Confirmar " + nm) : L4("この" + p.length + "か国を売る国に決める", "Set these " + p.length + " as target countries", "将这" + p.length + "个国家确定为目标国家", "Confirmar estos " + p.length + " países");
      }
    } else if (b && sum && tab.getAttribute("data-t") === "reg" && W.V100FLOW && typeof W.V100FLOW.setRec === "function") {
      const o = tab.querySelector(".v129-chip.on"), c0 = o && o.getAttribute("data-a"), g = c0 && b.reg ? b.reg[c0] : null, c = g ? C.find((x) => f.canon(x) === f.canon(c0)) : null;
      if (c && good(g) && /^(?:ok|cond)$/.test(g.v)) {
        const V1 = W.V100FLOW, r = V1.rec(c) || {}, z = V1.ctyState(c) || {}, left = (z.it || []).filter((x) => (x.k === "tbl" || x.k === "self") && !x.ok); at = z.kind && z.kind !== "none" ? sum : null;
        const nm = ST4[2][LNG()]; if (!at) tx = bt = ""; else if (!left.length && r.tbl) tx = L4("✓ 上の「" + nm + "」に入れました", "✓ Added to “" + nm + "” above", "✓ 已计入上方的“" + nm + "”", "✓ Añadido a «" + nm + "» (arriba)");
        else { bt = L4("この結果を確かめた", "I have reviewed this result", "我已确认此结果", "He revisado este resultado"); tx = L4("押すと、上の「" + nm + "」が進みます", "This moves “" + nm + "” above forward", "点击后，上方的“" + nm + "”会推进", "Hace avanzar «" + nm + "» (arriba)"); act = () => { left.forEach((x) => V1.setRec(c, x.k, true)); setTimeout(V.apply, 60); }; }
      }
    }
    let e = w.querySelector(".mn-flow"); const sg = at ? [k, tx, bt].join("|") : ""; if (e && (!sg || e.__s !== sg || (at !== w && e.parentNode !== at))) { e.remove(); e = null; } if (!sg || (!tx && !bt)) return;
    if (!e) {
      e = D.createElement("div"); e.className = "mn-flow" + (at === w ? " c" : ""); e.setAttribute("data-noi18n", "1"); e.setAttribute("data-noterm", "1"); e.__s = sg; if (tx) { const q = D.createElement("p"); q.textContent = tx; e.appendChild(q); }
      if (bt) { const q = D.createElement("button"); q.type = "button"; q.className = "btn"; q.textContent = bt; q.addEventListener("click", () => safe("flowgo", act)); e.appendChild(q); }
      if (at === w) { const h = w.querySelector(":scope > .v110m-bar") || w.querySelector(":scope > .rd-hero"); if (h) h.after(e); else w.prepend(e); } else { const n = at.querySelector(":scope > .v129-s"); if (n) n.before(e); else at.appendChild(e); }
    }
  }
  const own88 = () => { const k = W.v88Prof(), b = (W.v88KB() || {}).bench || {}, c = (b.cat || {})[k === "car" ? "other" : k]; return !c || c.small || (c.projects | 0) < 10 ? {} : { ok: 1, ct: !!c.countries, fm: !!c.m_first_meet && c.m_first_meet.med != null, bd: c.buyers_before_deal != null }; };
  const ALL = "（全部の商材）", SRC = {
    v88Basis(h, o) {
      if (o.ok && !o.fm) h = h.replace(/(：初めての商談まで中央値 [\d.]+か月)(?=・)/, "$1" + ALL);
      if (o.ok && !o.bd) h = h.replace(/(・最初の取引までに会ったバイヤー 中央値 [\d.]+社)(?!（)/, "$1" + ALL);
      return o.ct ? h : h.replace("（同じ商材・取引の記録が多い国だけ）", "（全部の商材・取引の記録が多い国だけ）").replace("これまでに支援した同じ商材の案件の記録", "これまでに支援した全部の商材の案件の記録").replace("(only those with enough deals)", "(all product types, only those with enough deals)").replace("past projects in the same category", "past projects across all product types").replace("（同类商品・仅限", "（全部商品・仅限").replace("(mismo producto, solo", "(todos los productos, solo");
    },
    v88PropHtml(h, o, a) {
      if (!o.fm && a[0] && a[0].stage === 5) h = h.replace(/(目安は \d+日（)[^（）<]+?の( ?STANDAGE の記録から）)/, "$1全部の商材の$2");
      if (o.fm && o.bd) return h;
      return h.replace(/(STANDAGE の記録では、)([^<]+?は)(契約から初めての商談まで中央値 [\d.]+か月)(、最初の取引までに会うバイヤーは中央値 \d+社)(でした)/, (m, s, c, x, y, z) => (!o.fm && !o.bd ? s + "全部の商材を合わせて、" + x + y + z : s + c + x + (o.fm ? "" : ALL) + y + (o.bd ? "" : ALL) + z))
        .replace(/(STANDAGE records \()([^<]*?)(\): first meeting after [\d.]+ months \(median)(\); first deal after about \d+ buyers)/, (m, s, c, x, y) => (!o.fm && !o.bd ? s + "all product types" + x + y : s + c + x + (o.fm ? "" : ", all product types") + y + (o.bd ? "" : " (all product types)")));
    },
    v88Brief(h, o) {
      if (!o.ok) return h; const N = "（全部の商材を合わせた数。この商材だけの記録ではない）";
      if (!o.fm) h = h.replace(/(契約から初めての商談まで中央値 [\d.]+か月)(?=／)/, "$1" + N); if (!o.bd) h = h.replace(/(最初の取引までに会ったバイヤー 中央値 [\d.]+社)(?=／)/, "$1" + N);
      return o.ct ? h : h.replace("／取引の国の例 ", "／取引の国の例" + N + " ");
    },
  };
  Object.keys(SRC).forEach((n) => safe("src", () => {
    const f0 = W[n]; if (typeof f0 !== "function" || f0.__mn26 || typeof W.v88Prof !== "function" || typeof W.v88KB !== "function") return;
    const f = function () { const r = f0.apply(this, arguments), a = arguments; return V.sw === false || !V.opt.src || typeof r !== "string" || !r ? r : safe("src", () => SRC[n](r, own88(), a)) || r; };
    Object.keys(f0).forEach((k) => { f[k] = f0[k]; }); f.__mn26 = 1; W[n] = f;
  }));
  let t2 = 0, t3 = 0, t4 = 0, w0 = 0, w0k = "";
  safe("wrap", () => {
    const X = R(); if (!X || typeof X.after !== "function" || X.after.__mn26) return;
    const a0 = X.after;
    const f = function () { safe("pre", pre); const r = a0.apply(this, arguments); safe("post", post); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); t2 = setTimeout(V.apply, 1400); t4 = setTimeout(() => { if (!D.hidden) V.apply(); }, 2600); const n0 = performance.now(), k0 = key(); if (!w0 || k0 !== w0k) { w0 = n0; w0k = k0; } t3 = setTimeout(() => { w0 = 0; if (!D.hidden) { V.apply(); last(); } }, Math.max(0, Math.min(4200, w0 + 8000 - n0))); V.n.after = (V.n.after || 0) + 1; return r; };
    Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); f.__mn26 = 1; X.after = f;
  });
  safe("bell", () => {
    const P = W.V103PART && W.V103PART.sw; if (!P || !("p334" in P) || P.__mn26) return;
    const d = Object.getOwnPropertyDescriptor(P, "p334"), sub = d && d.get && d.set ? d : null; let v = sub ? 0 : P.p334;
    Object.defineProperty(P, "p334", { configurable: true, enumerable: true, get: () => (on() && D.querySelector("dialog[open]") ? 0 : sub ? sub.get.call(P) : v), set: (x) => { if (sub) sub.set.call(P, x); else v = x; } }); Object.defineProperty(P, "__mn26", { value: 1 });
  });
  safe("mo", () => {
    const w = D.getElementById("well"), st = w && (w.closest(".stage") || w); if (!st || typeof MutationObserver !== "function") return; let q = 0;
    new MutationObserver(() => { if (q) return; q = setTimeout(() => { q = 0; if (!D.hidden && on()) { V.apply(); V.n.mo = (V.n.mo || 0) + 1; } }, 350); }).observe(st, { childList: true, subtree: true });
  });
  let t = 0; W.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { safe("clean", clean); V.apply(); clearTimeout(t3); t3 = setTimeout(last, 4200); }, 200); }, { passive: true });
  const d0 = W.v1812ToDrop, EV = ["wheel", "touchmove", "keydown"];
  if (typeof d0 === "function") W.v1812ToDrop = function () {
    let mv = false; const m = () => { mv = true; }; EV.forEach((x) => W.addEventListener(x, m, { passive: true }));
    const r = d0.apply(this, arguments), back = () => safe("drop", () => { const d = D.querySelector("#drop > h3") || D.getElementById("drop"); if (!mv && d && on() && key() === "up" && d.getClientRects().length && d.getBoundingClientRect().bottom + W.scrollY < W.innerHeight - 12) W.scrollTo(0, 0); });
    back(); setTimeout(() => { back(); EV.forEach((x) => W.removeEventListener(x, m)); }, 1500); return r;
  };
  safe("wstart", wStart);
  V.apply();
})();
