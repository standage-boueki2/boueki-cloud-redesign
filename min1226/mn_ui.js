(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  if (W.MN26 === false) return;
  const V = (W.MN26 = Object.assign({ v: "min1226" }, W.MN26 && typeof W.MN26 === "object" ? W.MN26 : {}));
  if (V.__mn26) return;
  V.__mn26 = 1; V.err = null; V.n = V.n || {};
  if (V.sw == null) { let off = false; try { off = /(?:^|[?&])mn=0(?:&|$)/.test(location.search); } catch (e) { } V.sw = !off; }
  V.opt = Object.assign({ frame: true, row: true, type: true, calm: true, home: true, one: true, emoji: true, phone: true, say: true, zero: true, floor: true, own: true }, V.opt || {});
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
        L.push({ e, r, y: r.top, p: e.matches(".v110m-go,.v110b-arr") ? 0 : e.matches(".k-btn.big") ? 1 : e.matches(".v110pi-side .btn") ? 3 : 2 });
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
  const CUT = /（[^（）]*）|〔[^〔〕]*〕/g, own = (e) => [...e.childNodes].map((x) => (x.nodeType === 3 ? x.data : "")).join("").trim();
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
    ["cty", "#sec-1 h3", /^①\s*候補国（最大(\d+)か国）$/, (m) => "① 比べる候補の国（最大" + m[1] + "か国）", 1],
    ["cty", ".v54r-cty > .v54r-h2", /^商品の登録で選んだ\s*進出希望国/, () => "商品の登録で選んだ、候補の国"],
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
    M.forEach((v, e) => { if (e.getAttribute("data-mn-t") !== v[0]) e.setAttribute("data-mn-t", v[0]); if (v[1]) { if (e.getAttribute("data-mn-s") !== v[1]) e.setAttribute("data-mn-s", v[1]); } else if (e.hasAttribute("data-mn-s")) e.removeAttribute("data-mn-s"); });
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
    safe("own", () => own1(w)); safe("use", () => use(w)); safe("one", () => one(w)); safe("emo", () => emo(w)); safe("empt", () => empt(w)); safe("sub", sub); safe("say", () => say(w)); safe("nxt", nxt); safe("phd", () => phd(w)); safe("zero", () => zero(w));
    safe("eq", () => w.querySelectorAll(".v126p-todo[data-u26t]").forEach((e) => { const a = (e.textContent || "").match(/\d+/g), b = (e.getAttribute("data-u26t") || "").match(/\d+/g); mark(e, "data-mn-q", on() && !!a && !!b && a[a.length - 1] === b[b.length - 1]); }));
  }
  V.apply = () => { safe("pre", pre); safe("post", post); if (!on()) safe("clean", clean); };
  const last = () => { const w = D.getElementById("well"); if (w) safe("floor", () => floor(w)); }; V.floor = last;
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
  V.apply();
})();
