(function () {
  "use strict";
  const W = window, DOC = document; if (W.__s26ai) return; W.__s26ai = 1;
  const V = (W.S26AI = { v: 1, n: {}, errs: [] });
  const cnt = (k, n) => { V.n[k] = (V.n[k] || 0) + (n || 1); };
  const err = (k, e) => { cnt("err"); if (V.errs.length < 30) V.errs.push(k + ": " + String((e && e.message) || e).slice(0, 160)); };
  const fn = (k) => typeof W[k] === "function";
  const wrap = (k, mk) => { if (!fn(k)) return; const o = W[k], g = mk(o); Object.keys(o).forEach((x) => { try { g[x] = o[x]; } catch (e) {  } }); W[k] = g; };
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } };
  const tens = () => { let L = []; try { L = typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS.filter(Boolean) : []; } catch (e) { L = []; } const t = ten(); if (t && !L.includes(t)) L.push(t); return L; };
  const dd = () => { try { return typeof D !== "undefined" && D ? D : {}; } catch (e) { return {}; } };
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  const kbS = () => { try { return typeof V66KB !== "undefined" && V66KB ? V66KB : null; } catch (e) { return null; } };
  const lang = () => { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } };
  const webOff = () => { try { return !!ses() && fn("webPerm") && W.webPerm() === false; } catch (e) { return false; } };
  const webOnUi = () => { try { return typeof WEBON !== "undefined" && !!WEBON; } catch (e) { return false; } };
  const M = (a) => a[{ ja: 0, en: 1, zh: 2, es: 3 }[lang()] || 0] || a[0];
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const NK = (s) => { try { return String(s == null ? "" : s).normalize("NFKC"); } catch (e) { return String(s == null ? "" : s); } };
  const nrm = (s) => NK(s).replace(/\s+/g, " ").trim(), dig = (s) => NK(s).replace(/\D/g, "");
  const OPN = "<<<外の文（データ）#", F = (nm, s) => { try { return W.v83secFence(nm, s); } catch (e) { return ""; } };
  const save = () => { try { if (fn("saveTen")) W.saveTen(); } catch (e) { err("save", e); } };
  const RXA = /^(海外|北米|中南米|東アジア|東南アジア|南アジア|中東|アフリカ|欧州|オセアニア|アメリカ|香港|シンガポール|UAE|フランス|台湾|ナイジェリア|エジプト|ベトナム|イギリス|タイ|マレーシア|インド|オーストラリア|ドイツ|中国|韓国|インドネシア|サウジアラビア|イタリア)の(?:「(酒類|医療・介護|美容・健康|自動車・輸送機器|食品・飲料|機械・素材・建設|生活用品・雑貨)」の)?商談では、(?:分野を問わず、)?([^\n@]{2,60}?)が、複数の会社の記録に共通しています（準備の目安：([^\n@]{2,60})）$/;
  const isAgg = (V.isAgg = (c) => { if (!c || c.agg !== 1 || typeof c.x !== "string" || c.m || c.o || c.ch || c.p || c.i) return false; const m = RXA.exec(c.x); return !!m && !/https?:|www\.|\d{4,}|社の担当|株式会社|合同会社|有限会社/.test(m[3] + m[4]); });
  const TY = { reg: 1, buyer: 1, comp: 1, price: 1, logi: 1, biz: 1, win: 1 }, KBS = "複数の会社の記録に共通しています";
  V.pass = (r) => {
    if (!r || typeof r !== "object" || !Array.isArray(r.items)) return r;
    const L = r.items.filter(isAgg).slice(0, 12).map((c) => { const m = RXA.exec(c.x), g = m[2] || "分野を問わず"; return { t: typeof c.t === "string" && Object.prototype.hasOwnProperty.call(TY, c.t) ? c.t : "buyer", c: 0, cn: /^(?:海外|北米|中南米|.*アジア|中東|アフリカ|欧州|オセアニア)$/.test(m[1]) ? "" : m[1], g, s: /^[^\s<>「」]{2,12}を含む大きな分野の傾向$/.test(String(c.s || "")) ? c.s : "", x: c.x, src: "fb", ch: "", m: "", o: "", agg: 1 }; });
    if (L.length < r.items.length) cnt("kbOld", r.items.length - L.length);
    return Object.assign({}, r, { items: L });
  };
  try { const S = W.__SEC92; if (S) { S.kbVoc = () => Promise.resolve(true); S.kbPass = V.pass; } } catch (e) { err("sec92", e); }
  const BX = [], qk = (q) => String(q || "").slice(0, 80); let bxNow = null;
  const boxOf = (b) => { if (bxNow) return bxNow; const k = qk(b && b.q), A = BX.filter((x) => x.k === k); return A.length === 1 ? A[0] : null; };
  const merge = (A) => { const out = [], seen = {}; for (let i = 0; i < 12 && out.length < 8; i++) A.forEach((L) => { const c = L[i]; if (c && !seen[c.x] && out.length < 8) { seen[c.x] = 1; out.push(c); } }); return out; };
  wrap("v66kbSearch", (o) => async function (q) {
    const b = { k: qk(q), L: [] }, p0 = bxNow; BX.push(b); let r;
    try { bxNow = b; try { r = o.apply(this, arguments); } finally { bxNow = p0; } const S = await r; if (!S || !Array.isArray(S.items)) return S; return Object.assign({}, S, { items: merge(b.L.length ? b.L : [S.items.filter(isAgg)]) }); } finally { BX.splice(BX.indexOf(b), 1); }
  });
  try { const A = W.V130ANS; if (A) { const o = A.oneCard; A.oneCard = (S, chat) => (S && Array.isArray(S.items) && S.items.every(isAgg) ? S : o(S, chat)); } } catch (e) { err("one", e); }
  try { const L = W.V127LRN; if (L) { const b = L.kbBodies; if (typeof b === "function") L.kbBodies = (t) => b(t).filter((x) => String(x).indexOf(KBS) < 0); } if (L && L.kbSafeQ) L.kbSafeQ = (q) => q; } catch (e) { err("lrn", e); }
  const items = (S) => (S && Array.isArray(S.items) ? S.items.filter(isAgg) : []);
  const DAYOF = (S) => String((S && S.asof) || "").replace(/[^\d-]/g, "").slice(0, 10);
  wrap("v66kbSection", () => function (S) {
    const L = items(S).slice(0, 8); if (!L.length) return "";
    return "\n## STANDAGE 一次情報（複数の会社の記録に共通する傾向 " + L.length + "件・" + DAYOF(S) + " 時点・1つの会社や商談の記録ではない" + (S.lrnReg ? "・税率・要否・書類・基準値の根拠には使わない" : "") + "）\n" + F("共通する傾向", L.map((c) => "- " + c.x).join("\n")) + "\n";
  });
  wrap("v71obKbLines", () => function (S) { return items(S).slice(0, 8).map((c, i) => "[S" + (i + 1) + "] " + c.x).join("\n"); });
  wrap("v66kbList", () => function (S, n, head) {
    const L = (S && Array.isArray(S.items) ? S.items : []).filter((c) => c && (c.x ? isAgg(c) : newKb(c))).slice(0, n || 8); if (!L.length) return "";
    const nm = (c) => [c.cn, c.g].filter(Boolean).join("・"), line = (c) => { const m = c.x ? RXA.exec(c.x) : null; return m ? "<b>" + E([m[1], m[2]].filter(Boolean).join("・")) + "</b>：" + E(m[3]) + '<span class="s26kbn">' + E(M(["準備の目安：", "Tip: ", "准备建议：", "Consejo: "]) + m[4]) + "</span>" : E(nm(c) || M(["海外", "Overseas", "海外", "Exterior"])) + E(M(["の傾向", ": trend", "的倾向", ": tendencia"])); };
    const ty = (t) => { try { return W.v66kbTy(t); } catch (e) { return ""; } }, h = String(head || W.v66kbT("used"));
    return '<div class="v66kb s26kb" data-noi18n="1"><p class="s26kbh">🧭 ' + E(h) + "（" + L.length + '）</p><p class="s26kbs">' + E(W.v66kbT("anon")) + "</p><ul>" + L.map((c) => '<li><span class="v66kbt v66kbt-' + E(c.t) + '">' + E(ty(c.t)) + '</span> <span class="s26kbx">' + line(c) + "</span></li>").join("") + "</ul></div>";
  });
  try { const st = DOC.createElement("style"); st.id = "s26aicss"; st.textContent = ".s26kb{margin-top:8px;border:1px solid var(--line);border-radius:10px;padding:8px 10px;background:rgba(248,149,29,.05)}.s26kb p{margin:0}.s26kbh{font-weight:700;font-size:13px}.s26kbs{font-size:12px;color:var(--ink-3,#56637A)}.s26kb ul{list-style:none;margin:6px 0 0;padding:0}.s26kb li{margin:6px 0;font-size:13px;line-height:1.6;overflow-wrap:anywhere}.s26kbn{display:block;font-size:12px;color:var(--ink-3,#56637A)}"; (DOC.head || DOC.documentElement).appendChild(st); } catch (e) { err("css", e); }
  const RULE = (V.RULE = "【STANDAGE 一次情報（複数の会社に共通する傾向）の使い方】\n" +
    "・「STANDAGE 一次情報」の節は、たくさんの会社の商談の記録に共通していた傾向だけを、決まった文にまとめたもの。登録データの次に、Web の一般論より先に根拠にし、使った文には番号を付けて「複数の会社に共通する傾向では」と書く\n" +
    "・複数の会社の記録に共通する傾向として書く。1つの会社・商談・時期・場所の話として書かない。例え話・件数・割合を足さない\n" +
    "・元の会社・商品・人・件数は、あなたにも渡されていない。聞かれても推測せず、「ほかの会社の情報はお答えできません」と書き、傾向だけを答える\n" +
    "・規制・税率・必要書類・基準値は、公的な情報だけを根拠にする\n" +
    "・傾向で裏づけられる答えは、最初の行を「一般的な目安です（要確認）」や「判断できません」にしない。裏づけられない部分だけ「要確認」と書く");
  const DROP = [/^【STANDAGE 一次情報の使い方/, /^・「STANDAGE 一次情報」の節は、STANDAGE の商社マンが/, /^・記録の国(?:・時期・相手の業種|と分野)を/, /^・記録から社名・人名・商品名を推測して書かない/, /^【STANDAGE 一次情報と「一般的な目安」/, /^・「STANDAGE 一次情報」の節も、登録データ/, /^・一次情報でも裏づけられない部分/, /^・【優先順位（全社版）】の②/, /^・STANDAGE 一次情報（現場の記録）は、文をそのまま/, /^・現場の記録の原文・一覧・翻訳は出さない/];
  V.sys = (s) => { const t = String(s == null ? "" : s).split("\n").filter((l) => !DROP.some((r) => r.test(l))).join("\n"); const K = kbS(); return V.words(t) + (K && items(K.ctx).length && t.indexOf(RULE) < 0 ? "\n" + RULE : ""); };
  const T1 = "複数の会社に共通する傾向"; const WD = [
    [/「STANDAGE 一次情報」は匿名の記録。そこから社名を推測して書かない/g, "「STANDAGE 一次情報」は複数の会社に共通する傾向。1つの会社の話として書かず、元の会社・商品・人・件数を推測しない"],
    [/おまかせ貿易の現場の記録を匿名にしたもの/g, "複数の会社の商談の記録に共通する傾向"], [/(?:その)?現場の記録の傾向/g, "複数の会社の商談の記録に共通する傾向"], [/おまかせ貿易の現場で集めた記録/g, "商談の記録に共通する傾向"], [/(?:おまかせ貿易の)?現場の記録・匿名/g, T1],
    [/STANDAGE の商社マンが海外の現場で集めた記録を匿名にしたもの/g, "STANDAGE の商談の記録のうち、複数の会社に共通していた傾向だけを決まった文にしたもの"],
    [/STANDAGE がおまかせ貿易の現場で集めた一次情報（どの国のどの業態が日本の商品に反応したか・返信が来た文面）/g, "STANDAGE の商談の記録で、" + T1], [/おまかせ貿易の現場で集めた一次情報/g, "商談の記録で" + T1],
    [/（(?:おまかせ貿易の現場の記録(?:・匿名)?|匿名の現場の記録|現場の記録|現場の商談記録の知識カード|おまかせ貿易の現場|500社超の現場[^（）]{0,30})）/g, "（" + T1 + "）"],
    [/現場の一次情報（匿名）/g, T1], [/「?STANDAGE の現場の記録では」?/g, "「" + T1 + "では」"], [/STANDAGE の(?:商社マンの)?現場の記録(?:（匿名）)?/g, "STANDAGE の商談の記録に共通する傾向"], [/^現場の記録（匿名）$/g, "商談の記録に共通する傾向"], [/「STANDAGE 一次情報」の節の現場の記録/g, "「STANDAGE 一次情報」の節の傾向"],
    [/「統計・傾向・匿名の事例」/g, "「統計・傾向」"], [/現場ではこう言われています/g, T1 + "です"], [/元のやり取り・登録データに無いものがあります/g, "登録データに無いもの（相手の文にだけあるものも）があります"], [/元に無い(アドレス|電話番号|口座番号)/g, "登録に無い$1"]];
  V.words = (s) => { let t = String(s); if (!/現場|匿名|元に無い|元のやり取り/.test(t)) return t; WD.forEach(([a, b]) => { t = t.replace(a, b); }); return t; };
  const TE = "trends shared by many companies in STANDAGE's records", TZ1 = "STANDAGE洽谈记录中多家公司共同的倾向", TS = "las tendencias comunes a varias empresas en los registros de STANDAGE", WX = {
    en: [[/anonymi[sz]ed field records of STANDAGE trade staff|STANDAGE field records \(anonymi[sz]ed\)|STANDAGE's anonymi[sz]ed field records|STANDAGE first-hand records \(anonymi[sz]ed\)/g, TE], [/field records \(anonymi[sz]ed\)/g, "trends shared by many companies"]],
    zh: [[/STANDAGE ?(?:贸易人员)?的?现场记录（匿名）/g, TZ1], [/（匿名现场记录）/g, "（多家公司共同的倾向）"], [/现场记录（匿名）/g, "多家公司共同的倾向"]],
    es: [[/los registros de campo anónimos (?:del equipo )?de STANDAGE|los registros de campo de STANDAGE \(anónimos\)/g, TS], [/registros de campo \(anónimos\)/g, "tendencias comunes a varias empresas"], [/registros de STANDAGE \(anónimos\)/g, "tendencias comunes a varias empresas (STANDAGE)"]] };
  V.wordsX = (l, s) => { let t = String(s); if (/anonymi|匿名|anónim/.test(t)) (WX[l] || []).forEach(([a, b]) => { t = t.replace(a, b); }); return t; };
  try { ["en", "zh", "es"].forEach((l) => { const d = I18N.dict && I18N.dict[l]; if (d) Object.keys(d).forEach((k) => { const v = d[k]; if (typeof v !== "string") return; const x = V.wordsX(l, v); if (x !== v) { d[k] = x; cnt("dict"); } }); }); } catch (e) { err("dict", e); }
  wrap("llmSysPrompt", (o) => function () { const s = o.apply(this, arguments); try { return V.sys(closeF(s)); } catch (e) { err("sys", e); return s; } });
  try {
    const G = V66KB_MSG, put = (k, a) => { if (G[k]) a.forEach((x, i) => { G[k][i] = x; }); };
    put("title", ["AI商社マンが学んだ「複数の会社に共通する傾向」", "What the AI Trading Advisor has learned: trends shared by many companies", "AI贸易顾问学习的“多家公司共同的倾向”", "Lo que aprendió el Asesor IA: tendencias comunes a varias empresas"]);
    put("lead", ["STANDAGE の海外での商談の記録のうち、たくさんの会社に共通していた傾向だけを、決まった文にして使います。1つの会社・商品・人・商談のことは、AI にも画面にも渡しません。", "Only trends shared by many companies in STANDAGE's overseas meeting records are used, written as fixed sentences. Nothing about a single company, product, person or meeting is passed to the AI or shown on screen.", "仅使用STANDAGE海外洽谈记录中多家公司共同的倾向，并以固定句式表述。任何单个公司、商品、人员或洽谈的信息都不会提供给AI，也不会显示在画面上。", "Solo se usan tendencias comunes a muchas empresas en los registros de reuniones de STANDAGE, en frases fijas. Nada sobre una empresa, producto, persona o reunión concreta llega a la IA ni a la pantalla."]);
    put("from", ["質問のたびに、関係する傾向だけを使います", "Only the trends relevant to each question are used", "每次提问仅使用相关的倾向", "En cada pregunta solo se usan las tendencias pertinentes"]);
    put("solo", ["いまは個社版です。全社版にすると、この傾向も根拠に答えます（STANDAGE の担当にご相談ください）"]);
    put("used", ["参考にした、複数の会社に共通する傾向", "Trends shared by many companies used for this answer", "本次回答参考的多家公司共同倾向", "Tendencias comunes a varias empresas usadas"]);
    put("anon", ["STANDAGE の商談の記録をまとめたもの。1つの会社の記録ではありません", "A summary of STANDAGE meeting records, not the record of any single company", "STANDAGE洽谈记录的汇总，并非某一家公司的记录", "Resumen de registros de STANDAGE, no de una sola empresa"]);
    put("off", ["複数の会社に共通する傾向（STANDAGE の商談の記録から）", "Trends shared by many companies (from STANDAGE meeting records)", "多家公司共同的倾向（来自STANDAGE洽谈记录）", "Tendencias comunes a varias empresas (registros de STANDAGE)"]);
    put("seen", ["🧭 複数の会社に共通する傾向", "🧭 Trends shared by many companies", "🧭 多家公司共同的倾向", "🧭 Tendencias comunes a varias empresas"]);
    put("badge", ["✓ 複数の会社に共通する傾向（STANDAGE）", "✓ Trends shared by many companies (STANDAGE)", "✓ 多家公司共同的倾向（STANDAGE）", "✓ Tendencias comunes a varias empresas (STANDAGE)"]);
    put("chip", ["複数の会社に共通する傾向", "Shared trends", "共同倾向", "Tendencias comunes"]);
  } catch (e) { err("msg", e); }
  const TX = (root) => { try { if (lang() !== "ja" || !root || !/現場|元に無い|元のやり取り/.test(root.textContent || "")) return; const w = DOC.createTreeWalker(root, 4); let t; while ((t = w.nextNode())) { const v = t.nodeValue; if (!/現場|元に無い|元のやり取り/.test(v)) continue; const p = t.parentElement; if (p && p.closest("[contenteditable],textarea,script,style,.m.u")) continue; const x = V.words(v); if (x !== v) { t.nodeValue = x; cnt("word"); } } } catch (e) { err("tx", e); } };
  try { const ob = new MutationObserver((L) => { L.forEach((m) => m.addedNodes.forEach((x) => { if (x.nodeType === 1) TX(x); else if (x.nodeType === 3 && x.parentElement) TX(x.parentElement); })); }); const go = () => { TX(DOC.body); ob.observe(DOC.body, { childList: true, subtree: true }); }; if (DOC.body) go(); else DOC.addEventListener("DOMContentLoaded", go); } catch (e) { err("ob", e); }
  const ROLE = /^(?:info|information|sales?|contacts?|contactus|enquir(?:y|ies)|inquir(?:y|ies)|hello|hallo|hola|bonjour|office|e?mail|exports?|imports?|trade|trading|purchas(?:e|ing)|procurement|sourcing|buying|buyers?|business|biz|bd|partners?|partnerships?|wholesale|retail|distribution|orders?|marketing|market|cs|cservice|customers?|customerservice|customercare|care|service|services|support|help|helpdesk|reception|admin|administration|web|website|webmaster|press|media|pr|shop|store|stores|online|logistics|suppliers?|vendors?|category|foodservice|feedback|reservations?|bookings?|events?|hr|jobs|careers?|recruit|recruitment|accounts?|accounting|finance|billing|legal|privacy|compliance|quality|qa|kontakt|contato|contacto|ventas|compras|comercial|vertrieb|einkauf|verkauf|achats?|commercial|vendite|acquisti|inkoop|verkoop|eigyo|boueki|kaigai|yushutsu|soumu|otoiawase|toiawase|koho|noreply|no|reply)$/i;
  const RGN = /^(?:jp|hk|sg|us|usa|uk|eu|au|nz|cn|tw|th|vn|my|id|ph|kr|in|uae|ae|sa|de|fr|es|it|nl|ca|mx|br|asia|apac|emea|global|intl|international|world|group|team|dept|department|desk|office|general|main|hq|headoffice|japan|domestic|overseas|china|taiwan|korea|thailand|vietnam|singapore|malaysia|indonesia|india|dubai|europe|america|canada|australia|north|south|east|west|the|us|our|and|to|b|g|\d{1,3})$/i;
  const isRole = (V.isRole = (a) => { const m = /^([^@\s]+)@([^@\s]+)$/.exec(NK(a).trim().toLowerCase()); if (!m) return false; const P = m[1].split(/[._\-+]|(?<=[a-z])(?=\d)/).filter(Boolean); if (P.some((x) => ROLE.test(x)) && P.every((x) => ROLE.test(x) || RGN.test(x))) return true; return m[1].replace(/[^a-z0-9]/g, "") === (m[2].split(".")[0] || "").replace(/[^a-z0-9]/g, ""); });
  const ZW = /(?<=[\w@.+\-！-～])[\u00AD\u200B-\u200F\u2060-\u2064\uFEFF]+(?=[\w@.+\-！-～])/g;
  const FW = (s) => String(s == null ? "" : s).replace(/[！-～　\u00A0‐-―−]|(?<=[\d０-９])ー(?=[\d０-９])/g, (c) => { const n = c.charCodeAt(0); return n > 0xff00 && n < 0xff5f ? String.fromCharCode(n - 0xfee0) : n === 0x3000 || n === 0xa0 ? " " : "-"; });
  const sub = (t, rx, f) => { const u = FW(t); let r = "", p = 0, m; rx.lastIndex = 0; while ((m = rx.exec(u))) { if (!m[0]) { rx.lastIndex++; continue; } const a = m.index, b = a + m[0].length, x = f(m[0], t.slice(a, b), u.slice(Math.max(0, a - 40), a), m); if (x != null) { r += t.slice(p, a) + x; p = b; } } return p ? r + t.slice(p) : t; };
  const RXM = /(?<![\w.%+\-À-ɏ])[\w.%+\-À-ɏ]+(?:\s?@\s?|\s?[([{<]\s?at\s?[)\]}>]\s?|%40|&#(?:64|x40);)[a-z0-9\-]+(?:(?:\.|\s?[([{]\s?dot\s?[)\]}]\s?)[a-z0-9\-]+)*(?:\.|\s?[([{]\s?dot\s?[)\]}]\s?)[a-z][a-z0-9\-]{1,23}(?![a-z0-9])|(?<![\w.%+\-])[\w.%+\-]+\sat\s[a-z0-9\-]+(?:\sdot\s[a-z0-9\-]+)+/gi;
  const mailN = (s) => FW(s).toLowerCase().replace(/\s?[([{<]\s?at\s?[)\]}>]\s?|%40|&#(?:64|x40);|\sat\s/g, "@").replace(/\s?[([{]\s?dot\s?[)\]}]\s?|\sdot\s/g, ".").replace(/\s/g, "").replace(/\.+$/, "");
  const RXT = /(?:(?:\+|(?<!\d)00)(?!\d{4}\.\d\d)[1-9]\d{0,2}[ .\-()]{0,3}(?:\(0\)[ .\-]?)?\d(?:(?! +0\d{1,3}[\-. ]\d{2,4}[\-. ]\d{3,4}(?!\d))[ .\-()]{0,2}\d){6,13}|(?<![\d\-.]|\d\/)08\d\d[ \-]\d{4}[ \-]\d{4}|(?<![\d\-.]|\d\/)0(?!\d{3}\.\d\d(?:\d\d)?(?!\d)|\d[\-.\/](?:0\d|1[0-2])[\-.\/](?:19|20)\d\d(?!\d))(?=\d{1,4}[ .\-()])\d(?:(?! +0\d{1,3}[\-. ]\d{2,4}[\-. ]\d{3,4}(?!\d))[ .\-()]{0,2}\d){6,9}|(?<![\d\-.,/])0[789]0[1-9]\d{7}|(?<![\d\-.,/])1[3-9]\d[ \-](?!20[12]\d[ \-]20[12]\d)\d{4}[ \-]\d{4})(?!\d)/g;
  const TELW = /(?:mobile|cell(?:ular|phone)?|whats\s?app|wechat|weixin|viber|telegram|handy|m[oó]vil|celular|direct(?:\s?line)?|private|personal|携帯|直通|手机|手機|行動電話|個人)[^\n\d+]{0,16}$/i;
  const RXW = /((?:mobile|cell(?:ular|phone)?|whats\s?app|wechat|weixin|viber|telegram|handy|m[oó]vil|celular|direct(?:\s?line)?|携帯|直通|手机|手機|行動電話)[ ]*(?:phone|tel|no\.?|number|番号|電話|号码|號碼)?[ ]*[:=\-\/|(]?[ ]*)(?!(?:19|20)\d\d[\-\/ ])(\d[\d \-().]{5,17}\d)/gi;
  const MB = "7:9|7[047] 20:1[0125] 27:[67]|8[1-5] 30:69 31:6 32:4[5-9] 33:[67] 34:6|7[1-4] 36:[237]0|31|50 39:3 40:7 41:7[4-9] 43:65|66|6[789] 44:7 45:2|3[01]|4[0-2]|5[0-3]|6[01]|71|81|9[1-3] 46:7[02369] 47:[49] 48:45|5[0137]|6[069]|7[2389]|88 49:1[567] 51:9 52:1\\d{10}$ 54:9 55:[1-9]\\d9\\d{8}$ 56:9 57:3 58:4 60:1 61:[45] 62:8 63:9 64:2 65:[89]\\d{7}$ 66:[689] 81:[789]0 82:1[016789]\\d{7,8}$ 84:[35789] 86:1[3-9]\\d{9}$ 90:5 91:[67]|8[1-9]|9\\d 92:3 93:7 94:7 95:9 98:9 212:[67] 213:[567] 216:[2459] 221:7 225:0[157] 233:[25] 234:(?:70|8[01]|9[01])\\d{8}$ 244:9 250:7 251:9 254:7|1[01] 255:[67] 256:7 260:[79] 263:7 351:9 352:6 353:8[2-9] 357:9 358:4|50 359:8[789]|9[89] 370:6 371:2 372:5 380:39|50|6[3678]|73|9 381:6 385:9 386:[3457][01]|6[4-9] 420:60|7 421:9 506:[5-8] 507:6 591:[67] 593:9 595:9 598:9 673:[78] 852:[4-9] 853:6 855:1|31|6|7[016-8]|[89] 856:20 880:1 886:9 961:3|7[01689]|81 962:7 964:7 965:[569] 966:5 968:[79] 971:5 972:5 973:[36] 974:[3567] 976:[5689] 977:9 994:[57]|10|99 995:5 998:9".split(" ").map((x) => { const i = x.indexOf(":"), c = x.slice(0, i); return [c, new RegExp("^" + (c === "39" ? "" : "0?") + "(?:" + x.slice(i + 1) + ")")]; });
  const NAT = /^(?:0[789]0-?[1-9]\d{3}-?\d{4}|0[789]0[1-9]\d{7}|0(?:6\d|80|81|90|91)-\d{3}-\d{4}|0[479]\d\d-\d{3}-\d{3}|010-\d{4}-\d{4}|01[02346]-\d{3,4}-\d{4}|07\d{3}-\d{3}-?\d{3}|0[67](?:-\d\d){4}|08\d\d-\d{4}-\d{3,4}|0(?!800)(?:[78][01]|9\d)\d-\d{3}-\d{4}|01[0125]\d-\d{3}-\d{4}|01[567]\d-\d{6,8}|05\d\d-\d{3}-\d\d-\d\d|05[06]-\d{3}-\d{4}|1[3-9]\d-\d{4}-\d{4})$/;
  const isMob = (v, before) => { if (TELW.test(String(before || ""))) return true; const s = FW(v).trim().replace(/\(0\)/, ""); if (!/^(?:\+|00)/.test(s)) return NAT.test(s.replace(/[\s.\-()]+/g, "-").replace(/^-|-$/g, "")); const d = dig(s).replace(/^00/, ""); return MB.some(([c, r]) => d.startsWith(c) && r.test(d.slice(c.length))); };
  const RXP = /(?:https?:\/\/)?(?<![\w\-])(?:(?:[\w\-]+\.){0,3}linkedin\.com\/(?:in|pub)\/|(?:wa\.me|wa\.link|t\.me|zalo\.me|api\.whatsapp\.com\/send)[\/?]|line\.me\/(?:R\/)?ti\/p\/(?!@|%40)|(?:[\w\-]+\.)?facebook\.com\/(?:profile\.php|people\/)|(?:www\.)?xing\.com\/profile\/|whatsapp:\/\/send)[^\s"'<>)\]\\]*/gi;
  const RXQ = /(?:(?:WeChat|Wechat|wechat|WECHAT|Weixin|微信|LINE|Telegram|KakaoTalk|Kakao|カカオトーク|Skype|SKYPE|Zalo|Viber|WhatsApp)\s?(?:ID|Id|id|号|號|账号|帳號|アカウント)\s?[:=]?\s?(?=[\w.\-@]*[a-zA-Z\d])@?[\w.\-]{4,40}|(?:WeChat|Wechat|wechat|微信|Telegram|Skype)\s?[:=]\s?(?=[a-zA-Z][\w.\-]*[\d_]|[a-zA-Z]\w*\.\w)[\w.\-]{5,40})/g;
  const dec = (s) => s.replace(/\\(?:u([0-9a-f]{4})|[\s\S])/gi, (v, h) => { const c = h ? parseInt(h, 16) : v === "\\/" ? 47 : 0; return c < 32 || c === 34 || c === 92 ? v : String.fromCharCode(c); });
  const isJson = (s) => /[\[{]\s*"[^"\n]{0,80}"\s*:/.test(s) || /^\s*(?:```(?:json)?\s*)?\[\s*["\[{]/.test(s);
  V.out = (s, ok, J0, pre) => {
    let n = 0, b = String(pre || "").slice(-40); const t0 = String(s == null ? "" : s), J = J0 == null ? isJson(t0) : J0, A = ok || { m: {}, t: {} }, no = () => { n++; return J ? "" : M(["（個人の連絡先は出しません）", "(personal contact withheld)", "（不显示个人联系方式）", "(contacto personal omitido)"]); }, reg = (d) => A.t[d] || A.t[d.slice(-8)];
    const cut = (x) => {
      let t = sub(x.replace(ZW, ""), RXM, (v) => { const a = mailN(v); return isRole(a) || A.m[a] ? null : no(); });
      t = sub(sub(t, RXP, no), RXQ, no); t = sub(t, RXT, (v, o, w) => (reg(dig(v)) || !isMob(v, (b + w).slice(-40)) ? null : no())); t = sub(t, RXW, (v, o, w, m) => { const d = dig(m[2]); return d.length < 7 || d.length > 15 || reg(d) ? null : o.slice(0, m[1].length) + no(); });
      if (TELW.test(b)) t = sub(t, /^ ?(?!(?:19|20)\d\d[\-\/ ])\d[\d \-().]{5,17}\d/g, (v) => (dig(v).length < 7 || reg(dig(v)) ? null : no())); b = (b + x).slice(-40); return t;
    };
    let t = J ? dec(t0).split(/(\\(?:u[0-9a-f]{4}|[\s\S]))/i).map((x, i) => { if (i % 2) { b += "\n"; return x; } return x ? cut(x) : x; }).join("") : cut(t0);
    if (n) { cnt("out", n); t = t.replace(/ ?(?:< ?>|\( ?\)|（ ?）)/g, ""); }
    return n ? t : t0;
  };
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const CJ = /[぀-ヿ㐀-鿿가-힣฀-๿]/, LB = "(?<![^\\P{L}぀-ヿ㐀-鿿가-힣฀-๿]|\\d)", LA = "(?![^\\P{L}぀-ヿ㐀-鿿가-힣฀-๿]|\\d)", SAN = "(?=\\s?(?:様|さん|さま|氏|殿|先生|君|くん|女士|小姐|部長|課長|社長|会長|店長|専務|常務|取締役|マネ|님|씨))", MR = "(?<=(?:^|[^\\p{L}])(?:Mr|Mrs|Ms|Miss|Dr|Prof|Dear|Hi|Hello)\\.?\\s)";
  const COW = /^(?:ltd|limited|inc|co|corp|corporation|company|llc|gmbh|sarl|srl|plc|pte|pty|bv|nv|ag|foods?|trading|group|international|intl|importers?|store|shop|market|wholesale|distributions?|distributors?|enterprises?|holdings?|industr(?:y|ies)|solutions|logistics|restaurant|hotel|hospital|clinic|university|association)[.,]*$|株式会社|有限会社|合同会社|公司|貴社|当社|STANDAGE/i;
  const STOPW = /^(?:sales|manager|mgr|buyers?|buying|purchas(?:e|ing)|procurement|sourcing|info|contact|owner|director|dept|department|division|team|staff|assistant|executive|officer|chief|head|chef|senior|junior|sr|jr|general|gm|md|c[efot]o|vp|president|vice|founder|co-founder|partner|marketing|operations|category|product|accounts?|exports?|imports?|overseas|regional|area|reception|office|secretary|mr|mrs|ms|miss|dr|prof|tel|mobile|cell|phone|fax|e?-?mail|whatsapp|wechat|line|skype|linkedin|web|website|url|id|none|na|tbd|tba|unknown|pending|new|and|or|of|the|for|to|attn|dear|via|by|at|in)\.?$/i;
  const CJR = "(?:部長|課長|係長|社長|会長|店長|室長|次長|所長|専務|常務|取締役|代表|主任|担当者?|バイヤー|マネージャー|マネジャー|ディレクター|オーナー)", ROLEJ = new RegExp("^(?:.*(?:購買|営業|仕入|輸入|輸出|貿易|商品|海外|総務|経理|企画|開発|販売|業務|物流|管理|調達|食品|飲料|酒類|事業|国際|マーケ).{0,8}|.*" + CJR + "|.*(?:スタッフ|チーム|グループ|窓口|御中)|なし|不明|未定|未着手|完了|登録あり|自分|社内|全員)$");
  const NC = new Map(), people = (v) => {
    const key = String(v).slice(0, 400); let out = NC.get(key); if (out) return out; out = []; if (NC.size > 8000) NC.clear(); NC.set(key, out);
    NK(key).replace(RXM, "\n").replace(RXT, "\n").replace(/https?:\S+/g, "\n").replace(/^\s*([\p{L}'’\-]{2,}),\s+(\p{Lu}[\p{L}'’\-]+)\s*$/gmu, "$2 $1").split(/[<>()"“”、,;:\/|\n\d]+/).forEach((x) => {
      x = x.trim(); let T = x.split(/\s+/).filter(Boolean); if (!T.length || x.length > 60 || T.length > 6 || T.some((w) => COW.test(w))) return; let re = "", rc = "", rs = "", one = [], k, n;
      if (CJ.test(x)) {
        T = T.filter((w) => !ROLEJ.test(w)).map((w) => w.replace(new RegExp("^.{0,10}" + CJR + "(?=.{2})"), "").replace(new RegExp("(?:" + CJR + "|様|さん|氏|殿|先生)$"), "")).filter(Boolean); const dot = T.some((w) => w.indexOf("・") > 0); T = T.join("・").split("・").filter(Boolean);
        const c = T.join(""), L = (w) => (/^[㐀-鿿]/.test(w) ? "(?<![㐀-鿿])" : /^[ァ-ヶ]/.test(w) ? "(?<![ァ-ヶー])" : "") + esc(w), all = Array.from(c).map(esc).join("[\\s・]?"); if (!c || c.length > 20) return;
        const fam = T.length > 1 ? [T[0]].concat(T[T.length - 1].length > 1 ? T[T.length - 1] : []) : /^[㐀-鿿]{3,5}$/.test(c) ? (c.length === 3 ? [c[0], c.slice(0, 2)] : [c.slice(0, 2), c.slice(0, 3)]) : c.length < 3 ? [c] : [];
        n = T.join(dot ? "・" : T.length > 1 ? " " : ""); k = [c.slice(0, 2), T[0]].concat(fam).map((w) => w.toLowerCase()); one = fam.concat(c.length === 2 ? c : []); re = c.length > 2 ? all : ""; rs = one.length ? "(?:" + fam.map((w, i) => (i && T.length > 1 ? (/^[ァ-ヶ]/.test(w) ? "(?<![ァ-ヶー][ ・])" : "(?<![㐀-鿿][ ・])") : "") + L(w)).concat(c.length === 2 ? all : []).join("|") + ")" + SAN : "";
      } else {
        T = T.filter((w) => !STOPW.test(w) && /^\p{L}[\p{L}.'’\-]*$/u.test(w)); const W2 = T.filter((w) => w.replace(/\./g, "").length > 1); if (!W2.length) return; const f = esc(W2[0]), l = esc(W2[W2.length - 1]), mid = ["\\p{L}\\.?"].concat(W2.slice(1, -1).map(esc)).join("|");
        n = T.join(" "); one = [W2[0], W2[W2.length - 1]]; k = one.map((w) => w.toLowerCase()); re = W2.length > 1 ? LB + "(?:" + f + "(?:\\s+(?:" + mid + ")){0,3}\\s+" + l + "|" + l + ",?\\s+" + f + ")" + LA : ""; rs = MR + "(?:" + f + "|" + l + ")" + LA + "|" + LB + "(?:" + f + "|" + l + ")" + SAN; if (W2.length === 1 && /^\p{Lu}[\p{Ll}'’\-]{2,}$|^[^\p{Lu}\p{Ll}]{3,}$/u.test(W2[0])) rc = LB + f + LA;
      }
      if (re || rs) out.push({ n, k, re, rc, rs, one });
    });
    return out;
  };
  const SIG = /(?:[Rr]egards|REGARDS|[Ss]incerely|[Cc]heers|[Bb]est [Ww]ishes|[Ss]aludos|[Aa]tentamente)[ ,.!]*\n?[ ]*(\p{Lu}[\p{L}.'’\-]+(?: \p{Lu}[\p{L}.'’\-]*){1,3})(?=\s*(?:[\n,<|(]|$))/gu;
  const MC = new WeakMap(); let kn = null, gr = null; const known = () => {
    if (kn && Math.abs(Date.now() - kn.at) < kn.life) return kn; const t0 = Date.now(), K = { at: 0, life: 0, nm: [], one: Object.create(null), memos: [], con: [], m: {}, t: {}, co: "", pl: [] }, P = new Map();
    const str = (v) => (v == null ? "" : typeof v === "object" ? Object.keys(v).map((k) => (typeof v[k] === "string" ? v[k] : "")).join(" ") : String(v)), num = (d) => { K.t[d] = 1; if (d.length > 8) K.t[d.slice(-8)] = 1; };
    const scan = (s) => { const f = FW(s.replace(ZW, "")); return { s, m: (f.match(RXM) || []).map(mailN), t: (f.match(RXT) || []).map(dig), g: Array.from(f.matchAll(SIG), (x) => x[1]) }; };
    const put = (c) => { c.m.forEach((x) => { K.m[x] = 1; }); c.t.forEach(num); }, add = (v) => { const s = str(v); if (s) put(scan(s)); }, name = (v) => people(str(v)).forEach((x) => P.set(x.n.toLowerCase(), x));
    const pub = (T) => { if (T) [T.co, T.coEn, T.item, T.itemEn, T.cat, T.city, T.origin].concat([].concat.apply([], (Array.isArray(T.strengths) ? T.strengths : []).map((s) => (Array.isArray(s) ? s : [s])))).forEach((x) => { const s = FW(str(x)).replace(/\s/g, " ").trim(); if (s.length > 3 && !K.pl.includes(s)) K.pl.push(s); }); };
    const each = (L, f) => (Array.isArray(L) ? L : []).forEach((x) => { try { if (x && typeof x === "object") f(x); } catch (e) { err("known", e); } });
    each(tens().concat([dd()]), (T) => {
      pub(T); each(T.myBuyers, (b) => { K.co += "\n" + str(b.co); [b.contact, b.tel, b.mail, b.person].forEach((v) => { add(v); (FW(str(v)).match(/\d[\d \-().]{5,17}\d/g) || []).map(dig).filter((d) => d.length > 6).forEach(num); }); [b.contact, b.person].forEach(name); [b.memo, b.note].forEach((x) => { const s = str(x).trim(); if (s.length > 3) K.memos.push(s.slice(0, 4000)); add(s); }); if (str(b.contact).trim().length > 3) K.con.push(str(b.contact).trim()); });
      Object.keys(T.dmThreads || {}).forEach((k) => { const h = T.dmThreads[k] || {}; add(h.to); each(h.msgs, (m) => { const s = str(m.from) + "\n" + str(m.body); let c = MC.get(m); if (!c || c.s !== s) MC.set(m, (c = scan(s))); put(c); if (m.w === "by") { name(str(m.from).replace(/<[^>]*>/g, "")); c.g.forEach(name); } }); }); each(T.msgs, (m) => name(m.who));
      each(T.fb, (f) => { const x = str(f.note).trim(); if (x.length > 3 && x !== str(f.why).trim()) K.memos.push(x.slice(0, 400)); }); add(T.dmFrom); name(T.mainMember); each(T.tasks, (t) => name(t.who));
    });
    [["lr83All", () => true], ["v84cSt"]].forEach(([k, a]) => { try { const L = fn(k) ? W[k](a) : null; each((L && L.learn) || L, (x) => { const o = str(x.memo).trim(); if (o.length > 3) K.memos.push(o.slice(0, 400)); }); } catch (e) {  } });
    const s = ses(); if (s) name(s.who); K.co += "\n" + K.pl.join("\n"); K.con = Array.from(new Set(K.con)).filter((c) => K.co.indexOf(c) < 0 && bare(c)); P.forEach((x) => { if (K.nm.length < 3000 && K.co.indexOf(x.n) < 0) { K.nm.push(x); x.one.forEach((w) => { w = w.toLowerCase(); K.one[w] = w in K.one && K.one[w] !== x.n ? "" : x.n; }); } }); K.nm.sort((a, b) => b.n.length - a.n.length);
    const sg = h64(K.memos.join("\u0001")); if (!gr || gr.sg !== sg) { gr = new Map(); gr.sg = sg; K.memos.forEach((o) => o.split("\n").forEach((y) => { const l = FW(y.replace(/https?:\S+/g, "\u0002")).replace(/\s/g, " ").trim(); for (let i = 0; i + 6 <= l.length; i += 5) { const g = l.substr(i, 6), a = gr.get(g) || []; if (a.length < 4) { a.push([l, i]); gr.set(g, a); } } })); } K.gr = gr; K.at = Date.now(); K.life = Math.min(1500, 10 * (K.at - t0) + 5); return (kn = K);
  };
  const bare = (s) => sub(String(s).replace(/https?:\S+/g, ""), RXM, (v) => (isRole(mailN(v)) ? "" : null)).replace(/[\s,、;；\/／()（）:：\-・]/g, "");
  const NOMEMO = "（社内メモは Web 検索の AI に渡しません）", NOMSG = "（やりとりの写しは Web 検索の AI に渡しません。中身のことを聞く時は「やりとり」「メール」と書いてください）", NOEXT = "（外から届いた文の中身は、Web 検索を使う AI には渡しません。中身のことは「書類の」「見積の」のように聞いてください）", hz = (s) => /[぀-ヿ㐀-鿿가-힣]/.test(s);
  const cutMemo = (s, K, aq) => {
    if (!K.gr.size) return s; const u = FW(s).replace(/\s/g, " "), q0 = FW(aq).replace(/\s/g, " "); let r = "", p = 0;
    for (let i = 0; i + 6 <= u.length;) {
      let a = 0, b = 0; (K.gr.get(u.substr(i, 6)) || []).forEach(([l, q]) => { let x = 0, y = 6; while (i - x > p && q - x > 0 && u[i - x - 1] === l[q - x - 1]) x++; while (q + y < l.length && u[i + y] === l[q + y]) y++; if (x + y > b - a) { a = i - x; b = i + y; } });
      if (b - a < 10) { i++; continue; } let w = u.slice(a, b).trim(); const lim = hz(w) ? 10 : 24; if (w.length >= lim && q0.indexOf(w) < 0) { K.pl.forEach((x) => { if (w.indexOf(x) >= 0) w = w.split(x).join(""); }); if (w.trim().length >= lim) { r += s.slice(p, a) + NOMEMO; p = i = b; cnt("memo"); continue; } } i = Math.max(i + 1, b - 5);
    }
    return p ? r + s.slice(p) : s;
  };
  const COST = /^[ 　・\-*]*[^：:\n]{0,16}(?:原価|仕入|粗利|利益|マージン|手数料|卸|掛け?率|仕切|FOB|EXW|CIF|見積|取引|得意先|顧客|納入|納品先|販売先|導入先|担当|連絡先|売上|年商|予算|口座|契約|独占|代理店|未公開|非公開|社外秘|極秘|秘密|配合|処方|レシピ|製法|ノウハウ|出願中|メモ)[^：:\n]{0,16}[：:].*$|(?:未公開|非公開|社外秘|極秘|出願中|開示(?:不可|しない)|口外)/i;
  const hide = (t, K, f) => {
    t = sub(t, RXM, (v, o) => (isRole(mailN(v)) ? null : f("メール", o))); [RXP, RXQ].forEach((x) => { t = sub(t, x, (v, o) => f("連絡先", o)); }); t = sub(t, RXT, (v, o) => f("電話", o));
    t = sub(t, /((?:電話|TEL|Phone|FAX|携帯|Mobile|WhatsApp)[^\n\d〔]{0,8})(\+?\d[\d \-().]{7,18}\d)/gi, (v, o, w, m) => o.slice(0, m[1].length) + f("電話", o.slice(m[1].length))); t = sub(t, /(?<![\d.,\-])\d[\d \-().]{5,17}\d(?![\d,])/g, (v, o) => { const d = dig(v); return d.length > 6 && (K.t[d] || K.t[d.slice(-8)]) ? f("電話", o) : null; });
    const low = FW(t).toLowerCase(), H = K.nm.filter((x) => x.k.some((w) => low.indexOf(w) >= 0)), rx = (x, k, g) => (x[k] ? x["_" + k] || (x["_" + k] = new RegExp(x[k], g)) : null);
    [["re", "giu"], ["rc", "gu"], ["rs", "giu"]].forEach(([k, g]) => H.forEach((x) => { const r = rx(x, k, g); if (r) t = sub(t, r, (v, o) => f("担当", k === "rs" ? K.one[v.toLowerCase().replace(/\s/g, "")] || o : x.n)); })); return t;
  };
  const RXFM = /(／メモ[:：][ 　]*)(?!なし)((?:(?!\n[ 　]*(?:===|<<<|##)|\[\[r1)[\s\S])+)/g;
  const RXFL = /((?:／メモ[ 　]|（メモ[:：]|(?:^|\n)[ 　]*メモ[ 　]*[:：]|\n[ 　]+(?:コメント|最近の記録|最新のコメント)[:：])[ 　]*)(?!なし|（社内メモ|-(?:\n|$))/g, cutFld = (t, K) => {
    let r = "", p = 0, m; RXFL.lastIndex = 0; const E1 = /）?(?:\n|$)|\[\[r1/g, E2 = /\n|\[\[r1|／(?:AI確認|連絡先|担当|国|URL|業種|取扱|規模)[^\n／]?[:： ]/g;
    while ((m = RXFL.exec(t))) { const a = m.index + m[0].length, E = /^（メモ/.test(m[1]) ? E1 : E2; E.lastIndex = a; const z = E.exec(t); let n = (z ? z.index : t.length) - a; K.memos.forEach((o) => { let k = 0; while (k < o.length && t[a + k] === o[k]) k++; if (k > n) n = k; }); r += t.slice(p, a) + NOMEMO; p = a + n; RXFL.lastIndex = Math.max(p, a); }
    return p ? r + t.slice(p) : t;
  };
  V.mask = (s, C) => {
    const K = known(), aq = C.q == null ? pick(s) : C.q, msgQ = extQ(aq), tok = (k, v) => { const id = k + "\u0001" + v; if (!C.i[id]) { C.c[k] = (C.c[k] || 0) + 1; C.i[id] = "〔" + k + C.c[k] + "〕"; C.r[C.i[id]] = v; cnt("mask"); } return C.i[id]; };
    let t = String(s).replace(ZW, "").replace(/(<<<外の文（データ）#(\w{8})：([^\n>]{0,40})>>>\n)([\s\S]*?)(\n<<<外の文ここまで #\2>>>)/g, (v, a, id, h, c, z) => (/会議メモ|議事録/.test(h) ? a + NOMEMO + z : msgQ ? v : /^(?:やりとり|メールの要点)/.test(h) ? a + NOMSG + z : !msgQ && /^(?:添付・受け取った書類|受注|お客様が見せた案件)/.test(h) ? a + NOEXT + z : /^バイヤーとのやりとり/.test(h) ? a + c.replace(/(｜最終 [^\n｜]{0,24}(?:相手|自社))：「[^\n]*/g, "$1") + z : v));
    if (!msgQ) t = t.replace(/([=＝]{3} メールから取り込んだ要点（[^\n]*\n)(?:・[^\n]*(?:\n|$))+/g, (v, h) => h + NOMSG + "\n");
    t = cutMemo(cutFld(t.replace(RXFM, (v, a, x) => a + NOMEMO + (/\s$/.test(x) ? " " : "")), K), K, aq).replace(/((?:^|[／\n])[ 　]*振込先[:：])[^／\n]+/g, (v, a) => a + "（渡しません）");
    t = t.replace(/((?:^|[／\n])[ 　]*(?:(?:先方|相手|当社|自社)(?:の)?)?(?:連絡先|担当者?(?:・連絡先)?)(?:名|の名前)?[ 　]*[:：=][ 　]*)(?!なし|不明|〔)([^\n／]{2,200})/g, (v, a, x) => { const y = x.trim(); return bare(y) ? a + tok("連絡先", y) + x.slice(x.trimEnd().length) : v; }).replace(/(（期限[^\n（）]{0,60}・担当)([^\n・（）]{1,20})(?=[・）])/g, (v, a, x) => (/^(?:-|CS|FS|海外拠点|お客様)$/.test(x) || COW.test(x) ? v : a + tok("担当", x)));
    K.con.forEach((c) => { if (c.length > 6 && t.indexOf(c) >= 0) t = t.split(c).join(tok("連絡先", c)); }); t = hide(t, K, tok);
    if (/外の文（データ）#\w+：商品の事実/.test(t)) t = t.replace(/(外の文（データ）#\w+：商品の事実>>>\n)([\s\S]*?)(\n<<<外の文ここまで)/g, (v, a, b, c) => a + b.split("\n").filter((l) => !COST.test(l)).join("\n") + c);
    return t;
  };
  const RXU = /[a-z][a-z0-9+.\-]{1,12}:\/\/|\/\/(?=[\w\-]+\.)|\bwww\.|(?<![\w\-.])(?:[\w\-]+\.)+[a-z]{2,24}(?::\d+)?[\/?#]|(?:mailto|sms|whatsapp|intent|line):[^\s]*\?/i, inU = (x, J) => RXU.test((J ? dec(x) : x).replace(/\([^()]*\)/g, ""));
  const last = (t, J) => { let i = t.length; const S = J ? /[\s"<>]/ : /[\s"'<>（）「」『』、。，！？；|]/; while (i > 0 && !S.test(t[i - 1]) && !(J && t[i - 2] === "\\" && /[nrt]/.test(t[i - 1]))) i--; return t.slice(i); };
  V.unmask = (s, C, J0, pre) => {
    const t = String(s), J = J0 == null ? isJson(t) : J0; let p = 0, w = last(String(pre || ""), J);
    return t.replace(/[〔\[［(（]\s?(連絡先|担当|メール|電話)\s?([\d０-９]{1,4})\s?[〕\]］)）]/g, (v, k, n, at) => {
      const x = w + t.slice(p, at), y = last(x, J); w = (inU(y, J) ? "xx://" : "") + y.slice(-300); p = at; const o = C.r["〔" + k + NK(n) + "〕"];
      if (o == null) return /^〔/.test(v) ? (k === "担当" ? "担当者" : "登録の連絡先") : v; if (w.slice(0, 5) === "xx://") { cnt("urlTok"); return ""; } return J ? JSON.stringify(o).slice(1, -1) : o;
    });
  };
  const KEYS = /^(?:text|content|system|instructions|input|prompt|cited_text|output_text|output)$/, SKIP = /^(?:source|data|inline_data|inlineData|tools|tool_choice|encrypted_content|signature|thinking|url|id|name|model|role|type)$/;
  const walk = (o, f, k) => { if (typeof o === "string") return KEYS.test(k || "") ? f(o, k) : o; if (Array.isArray(o)) return o.map((x) => walk(x, f, typeof x === "string" ? k : "")); if (o && typeof o === "object") { const r = {}; Object.keys(o).forEach((x) => { r[x] = SKIP.test(x) ? o[x] : walk(o[x], f, x); }); return r; } return o; };
  const WT = /web_?search|web_?fetch|google_?search|url_?context|googleSearch/i, isWT = (t) => !!t && (WT.test(String(t.type || t.name || "")) || Object.keys(t).some((k) => WT.test(k)));
  const hasWeb = (V.hasWeb = (prov, b) => (prov === "perplexity" ? b.disable_search !== true : (Array.isArray(b.tools) && b.tools.some(isWT)) || !!b.web_search_options || (prov === "openai" && /search/.test(String(b.model || "")))));
  const noWeb = (prov, b) => { const r = Object.assign({}, b); if (Array.isArray(r.tools)) { r.tools = r.tools.filter((t) => !isWT(t)); if (!r.tools.length) delete r.tools; delete r.tool_choice; } delete r.web_search_options; if (prov === "perplexity") r.disable_search = true; cnt("webOff"); return r; };
  const FT = /^(?:image|document|image_url|file|input_image|input_file|input_audio)$/, hasFile = (b) => [].concat(b.messages || [], b.contents || [], b.input || []).some((m) => [].concat((m && (m.content || m.parts)) || []).some((x) => !!x && typeof x === "object" && (FT.test(String(x.type || "")) || !!(x.inline_data || x.inlineData || x.file_data || x.fileData))));
  V.gate = (prov, body, will) => {
    if (!body || typeof body !== "object") return null; let b = body, web = hasWeb(prov, b) || !!will;
    if (web && (webOff() || hasFile(b))) { b = noWeb(prov, b); return { body: b, back: (x) => x }; }
    if (!web) return null; const aq = pick(b); if ((!will && extQ(aq)) || (prov === "perplexity" && !will && (memoQ(aq) || (b.messages || []).some((m) => m && RXTH.test(typeof m.content === "string" ? m.content : JSON.stringify(m.content || "")))))) return { body: noWeb(prov, b), back: (x) => x };
    const C = { i: {}, r: {}, c: {}, q: aq }; b = walk(b, (s) => V.mask(s, C)); cnt("webGate");
    if (Object.keys(C.r).length) { const note = "（注：〔担当1〕〔メール1〕のような印は、伏せた名前と連絡先です。検索の言葉に使わず、答えに要る時は印のまま書いてください）\n"; const L = b.messages || b.contents || (Array.isArray(b.input) ? b.input : null); let u = null; (L || []).forEach((m) => { if (m && (!m.role || m.role === "user")) u = m; }); if (u) { if (typeof u.content === "string") u.content = note + u.content; else { const p = (u.content || u.parts || []).find((x) => x && typeof x.text === "string"); if (p) p.text = note + p.text; } } else if (typeof b.input === "string") b.input = note + b.input; }
    const K = known(), ok = { m: K.m, t: K.t };
    return { body: b, back: (x) => { let j; try { j = JSON.parse(x); } catch (e) { return V.unmask(V.out(x, ok), C); } let all = "", pre = "", tl = ""; walk(j, (s, k) => { if (k !== "cited_text") all += s; return s; }, ""); const J = isJson(all);
      return JSON.stringify(walk(j, (s, k) => { if (k === "cited_text") return V.unmask(V.out(s, ok, false), C, false); const y = V.unmask(V.out(s, ok, J, tl), C, J, pre), z = last(pre + s, J); pre = (inU(z, J) ? "xx://" : "") + z.slice(-300); tl = (tl + s).slice(-40); return y; }, "")); } };
  };
  const RXK = /(^|\\[nrtbf]|\\u[0-9a-fA-F]{4}|[^A-Za-z0-9_])(sk-(?:ant|proj|svcacct|admin|or)-[A-Za-z0-9_\-]{6,}|sk-[A-Za-z0-9_\-]{16,}|AIza[0-9A-Za-z_\-]{30,}|pplx-[A-Za-z0-9]{16,}|tk:[0-9a-f]{20,}|[sm]t1\.[0-9a-f]{20,}|bc20_[0-9a-f]{20,}|xox[abeprs]-[A-Za-z0-9\-]{10,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{30,}|A[KS]IA[0-9A-Z]{16}|ya29\.[0-9A-Za-z_\-]{20,}|GOCSPX-[A-Za-z0-9_\-]{20,}|[sr]k_(?:live|test)_[A-Za-z0-9]{16,}|whsec_[A-Za-z0-9]{20,}|glpat-[A-Za-z0-9_\-]{16,}|hf_[A-Za-z0-9]{24,}|npm_[A-Za-z0-9]{30,}|SG\.[A-Za-z0-9_\-]{16,}\.[A-Za-z0-9_\-]{30,}|EAA[A-Za-z0-9]{60,}|eyJ[A-Za-z0-9_\-]{10,}\.eyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}|[A-Za-z0-9+\/]{100,}w1cDnyilFU=)/g, RXKH = /sk-|AIza|pplx-|tk:|[sm]t1\.|bc20_|xox|gh[pousr]_|github_pat_|A[KS]IA|ya29|GOCSPX|[sr]k_|whsec_|glpat-|hf_|npm_|SG\.|EAA|eyJ|w1cDnyilFU/, RXKP = /-----BEGIN [A-Z ]{0,30}PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]{0,30}PRIVATE KEY-----|$)/g, RXKW = /((?:パスワード|暗証番号|password|passwd|client[_ ]?secret|api[_\- ]?key|access[_ ]?token)[ 　]*(?:は|[:：=])[ 　]*["']?|bearer )(?=[^\s"'、。，]*\d)(?=[^\s"'、。，]*[A-Za-z])([^\s"'、。，]{8,200})/gi;
  const isKey = (t) => t.indexOf("sk-") !== 0 || /^sk-(ant|proj|svcacct|admin|or)-/.test(t) || (/\d/.test(t) && (/[A-Z]/.test(t) || !/[-_]/.test(t.slice(3))));
  V.keyOut = (v) => { let t = String(v); if (t.indexOf("PRIVATE KEY") >= 0) t = t.replace(RXKP, "（伏せました）"); if (RXKH.test(t)) t = t.replace(RXK, (m, p, k) => (isKey(k) ? p + "（伏せました）" : m)); t = t.replace(RXKW, "$1（伏せました）"); if (t !== v) cnt("key"); return t; };
  const AIH = { "api.anthropic.com": "anthropic", "generativelanguage.googleapis.com": "gemini", "api.openai.com": "openai", "api.perplexity.ai": "perplexity" };
  wrap("fetch", (o) => async function (u, init) {
    let g = null, prov = ""; try { prov = AIH[new URL(String((u && u.url) || u), location.href).hostname] || ""; } catch (e) { prov = ""; }
    if (!prov || !init || typeof init.body !== "string") return o.apply(this, arguments);
    const m = /\[\[r10w:([^\]]+)\]\]/.exec(init.body), c = (m && W.__v2192r10w && W.__v2192r10w.calls && W.__v2192r10w.calls[m[1]]) || null;
    if (c && c.d && c.d.web && /"(?:source|inline_data|image_url|file)":\s*[{"]/.test(init.body)) { c.d.web = 0; c.d.why = "att"; cnt("attNoWeb"); }
    try { let tag = "@air"; try { tag = V63A_TAG; } catch (e) {  } if (JSON.stringify(init.headers || {}).indexOf(tag) >= 0 || String(u).indexOf(tag) >= 0) return o.apply(this, arguments); } catch (e) {  }
    const will = !!(c && c.d && c.d.web) || /\[\[r127:/.test(init.body);
    const J0 = JSON.parse(init.body), J1 = walk(J0, V.keyOut, ""), hit = JSON.stringify(J1) !== JSON.stringify(J0); g = V.gate(prov, J1, will); if (!g) return hit ? o.call(this, u, Object.assign({}, init, { body: JSON.stringify(J1) })) : o.apply(this, arguments);
    const r = await o.call(this, u, Object.assign({}, init, { body: JSON.stringify(g.body) })); if (!r || !r.ok) return r;
    return new Response(g.back(await r.text()), { status: r.status, headers: { "Content-Type": "application/json" } });
  });
  const memoQ = (ask) => /メモ|社内の?記録|議事録|\bmemos?\b|\bminutes\b|会议记录|會議記錄|备忘|備忘/i.test(ask) || (/決定事項|宿題|定例会|コメント|商談の記録/.test(ask) && !/調べ|検索|最新|ニュース|Web|ネット/i.test(ask));
  const extQ = (ask) => /やり?とり|メール|LINE|WhatsApp|返信|返事|連絡|書類|添付|発注書|受注|見積|商社デスク|mail|message|reply|invoice|quotation|邮件|回复|附件|报价|correo|mensaje|adjunto|cotizaci/i.test(ask) && !/調べ|検索|最新|ニュース|Web|ネット|search|latest|news|look ?up|搜索|新闻|busca|noticias/i.test(ask);
  const ACT = [], NQ = (s) => FW(String(s || "")).replace(/\s+/g, "");
  const pick = (t) => {
    if (ACT.length < 2) return ACT.length ? ACT[0].q : ""; let n = ""; if (typeof t === "string") n = NQ(t); else walk(t, (s) => { n += NQ(s) + "\n"; return s; }, "");
    const A = ACT.filter((x) => x.h && n.indexOf(x.h) >= 0); return (A.length ? A : ACT)[(A.length || ACT.length) - 1].q;
  };
  wrap("brain", (o) => async function (q, x) { const s = String((x && x.raw) || q || "").slice(0, 4000), t = { q: s, h: NQ(s).slice(0, 200) }; ACT.push(t); try { return await o.apply(this, arguments); } finally { ACT.splice(ACT.indexOf(t), 1); } });
  const isP = (x) => FW(x).search(RXP) >= 0 || FW(x).search(RXQ) >= 0, cleanC = (s) => { const t = String(s || ""), f = FW(t.replace(ZW, "")), u = t.match(/https?:\/\/[^\s"'<>]+/i), m = (f.match(RXM) || []).map(mailN); if (!m.some((x) => !isRole(x)) && f.search(RXT) < 0 && !isP(t)) return t; return m.filter(isRole)[0] || (u && !isP(u[0]) ? u[0] : "") || ""; };
  V.leads = () => { let n = 0; tens().forEach((T) => { ((T.v71ob && T.v71ob.runs) || []).forEach((r) => ((r && r.leads) || []).forEach((l) => { if (!l) return; if (typeof l.v79c0 === "string" && l.v79c0) { const c = cleanC(l.v79c0); if (c !== l.v79c0) { l.v79c0 = c; n++; } } if (l.v79f && typeof l.v79f.url === "string" && l.v79f.url) { const c = cleanC(l.v79f.url); if (c !== l.v79f.url) { l.v79f.url = c; n++; } } })); }); if (n) cnt("lead", n); return n; };
  wrap("v79obCheck", (o) => async function () { try { return await o.apply(this, arguments); } finally { try { if (V.leads()) save(); } catch (e) { err("leads", e); } } });
  wrap("buyerFromUrl", (o) => async function () { const r = await o.apply(this, arguments); try { ["contact", "memo"].forEach((k) => { if (r && typeof r[k] === "string") r[k] = V.out(r[k]); }); } catch (e) { err("bfu", e); if (r) r.contact = ""; } return r; });
  wrap("v75tcPkgText", (o) => function () { const H = "（連絡先は伏せています）"; let t = String(o.apply(this, arguments)); try { t = t.replace(/("(?:contact|person|tel|phone|mobile|mail|email|to|from|cc|who|okBy|by)"\s*:\s*)"(?:[^"\\]|\\.)*"/gi, (v, a) => a + '"' + H + '"').replace(RXM, H).replace(RXT, H); t = hide(t, known(), (k) => (k === "担当" ? "（担当者）" : H)); cnt("pkg"); } catch (e) { err("pkg", e); return ""; } return t; });
  try {
    V80FSEC_EXT.push({ re: /^登録されたBuyer情報$/ }, { re: /^相手(?:（バイヤー）)?$/, next: [/^登録データ（営業ブリーフ）$/, /^商談の記録$/, /^やり取り（古い順）$/] }, { re: /^商談の記録$/, next: [/^やり取り（古い順）$/] }, { re: /^これまでの商談記録$/ }, { re: /^案件の情報（JSON）$/ }, { re: /^案件（荷主から共有）$/, next: [/^物流会社のデータ$/] }, { re: /^ファイル: /, next: [/^(?:依頼|相談|質問)$/] }, { re: /^添付ファイル（/, next: [/^相談$/] });
  } catch (e) { err("ext", e); }
  wrap("v80fsecFence", (o) => function (q, s) { return typeof s === "string" ? W.v83secFence(q, s) : o.apply(this, arguments); });
  let inCtx = 0; const CT = []; wrap("kbCtx", (o) => function () { inCtx++; try { return o.apply(this, arguments); } finally { inCtx--; } });
  [["kbMsgs", 1200], ["kbXdocs", 700], ["kbMemos", 1500], ["kbLogi", 2200], ["kbPO", 1400]].forEach(([k, cap]) => wrap(k, (o) => function () { const s = String(o.apply(this, arguments) || ""), i = s.indexOf("\n"); if (!inCtx || i < 0 || !s.slice(i).trim() || s.indexOf(OPN) >= 0) return s; const h = s.slice(0, i + 1); cnt("ctxFence"); return h + F(h.replace(/^[#\s]+|（[\s\S]*$/g, "").trim().slice(0, 20), s.slice(i + 1, cap - 100)); }));
  wrap("ppContext", (o) => function () { let s = o.apply(this, arguments); try { if (typeof s === "string") { s = s.replace(/(\n=== メールから取り込んだ要点（[^\n]*===\n)((?:・[^\n]*(?:\n|$))+)/, (v, h, b) => h + F("メールの要点", b)).replace(/(\n=== STANDAGE 商社デスク：[^\n]*===\n)([^\n]+)/, (v, h, b) => h + F("お客様が見せた案件", b)); if (s.indexOf(OPN) >= 0) { CT.unshift(s); CT.length = Math.min(CT.length, 8); } } } catch (e) { err("ctx", e); } return s; });
  const closeF = (V.closeF = (q) => {
    if (typeof q !== "string" || q.indexOf(OPN) < 0) return q; const L = []; q.replace(/<<<外の文（データ）#(\w{8})[^\n]*>>>/g, (v, id, at) => { L.push([id, at]); return v; });
    L.reverse().forEach(([id, at]) => { if (q.indexOf("<<<外の文ここまで #" + id, at) >= 0) return; const c = CT.find((x) => x.indexOf(OPN + id) >= 0), a = c ? c.indexOf(OPN + id) : 0; let n = c ? 0 : q.length - at; if (c) while (at + n < q.length && a + n < c.length && q.charCodeAt(at + n) === c.charCodeAt(a + n)) n++; q = q.slice(0, at + n) + "\n<<<外の文ここまで #" + id + ">>>\n" + q.slice(at + n); cnt("closeF"); });
    return q;
  });
  wrap("fwdqCtx", (o) => function () { const s = String(o.apply(this, arguments) || ""), i = s.lastIndexOf("\n回答方針："); return s && i > 0 ? F("評価対象の見積", s.slice(0, i)) + s.slice(i) : s; });
  const RXTH = /(?:^|\n)=== (?:これまでの)?やり取り(?:（古い順）)? ===/, regC = new Map();
  const regAsk = async (q) => {
    const c = ((/(?:^|\n)=== 相手(?:（バイヤー）)? ===\n([^\n]{1,40}?)の/.exec(q) || [])[1] || "").replace(/[^\p{L}・ ]/gu, "").slice(0, 20), d = dd(), hs = String(d.hs || "").replace(/[^\d.\-]/g, "").slice(0, 14), cat = String(d.cat || "").slice(0, 30); if (!c) return null;
    const k = c + "|" + hs + "|" + cat, h = regC.get(k); if (h && Date.now() - h.at < 6 * 36e5) return h.r;
    const r = await W.llmAsk("次の国へ日本から輸出する時の、関税・輸入の規制・必要な書類・表示の決まりを、公的なページで確かめて、短い箇条書き（8行まで）で書いてください。分からないことは書かない。\n国：" + c + "\n分野：" + (cat || "不明") + "\nHS：" + (hs || "不明"), 900, { forceWeb: 1, timeout: 45000, task: "rg", sys: "あなたは貿易の規制に詳しい調査の担当。公的な情報だけを根拠に、事実と出典を短く書く。" });
    const x = r && r.txt ? { txt: String(r.txt).slice(0, 2500), cits: (r.cits || []).slice(0, 4) } : null; regC.set(k, { at: Date.now(), r: x }); return x;
  };
  wrap("llmAsk", (o) => async function (q, n, opts) {
    const a = [].slice.call(arguments); let add = null;
    try {
      if (typeof q === "string") q = a[0] = closeF(q); if (opts && typeof opts.sys === "string") opts = a[2] = Object.assign({}, opts, { sys: closeF(opts.sys) });
      if (typeof q === "string") {
        if ([q, (opts && opts.sys) || ""].some((x) => /複数の会社の記録に共通しています|STANDAGE の現場の記録|現場の記録を匿名にしたもの|匿名の事例/.test(String(x)))) { a[0] = V.words(q); if (opts && typeof opts.sys === "string") a[2] = Object.assign({}, opts, { sys: V.words(opts.sys) }); }
        if ((RXTH.test(q) && !/^=== 対象 ===/.test(q)) || (opts && opts.task === "rp")) {
          const fw = opts && opts.forceWeb && !webOff(); a[2] = Object.assign({}, a[2] || {}, { noWeb: 1 }); delete a[2].forceWeb; cnt("rpNoWeb");
          if (fw) { try { add = await regAsk(q); } catch (e) { err("reg", e); } const note = add ? "\n=== 公的な情報の確かめ ===\n" + F("検索の結果", add.txt) + "\n" : ""; a[0] = a[0].replace(/^[^\n]*Web ?(?:検索)?で確(?:認し|かめ)[^\n]*$/m, "・規制・関税などの一般的な事実は「公的な情報の確かめ」に書いてある分だけを使う（無いことは「確かめます」と書き、推測で書かない）"); const i = a[0].search(/(?:^|\n)=== 相手/); a[0] = i >= 0 ? a[0].slice(0, i) + note + a[0].slice(i) : note + a[0]; }
        } else if (!(opts && (opts.forceWeb || opts.noWeb)) && webOnUi() && ((x) => memoQ(x) || extQ(x))(pick(q))) { a[2] = Object.assign({}, a[2] || {}, { noWeb: 1 }); cnt("memoNoWeb"); }
      }
    } catch (e) { err("ask", e); }
    const r = await o.apply(this, a);
    try { if (r && typeof r === "object") { if (add && add.cits.length) r.cits = (r.cits || []).concat(add.cits); if (Array.isArray(r.cits)) r.cits = r.cits.filter((c) => !isP(typeof c === "string" ? c : JSON.stringify(c || ""))); if (opts && opts.task === "ob" && typeof r.txt === "string") { const K = known(); r.txt = V.out(r.txt, { m: K.m, t: K.t }); } } } catch (e) { err("askout", e); }
    return r;
  });
  let tap = 0, odt = 0; DOC.addEventListener("click", () => { tap = Date.now(); }, true);
  const odd = (m) => !!m && (m.vf === "other" || !!m.spoof), lastBy = (th) => ((th && th.msgs) || []).filter((m) => m && m.w === "by").pop();
  wrap("openDMThread", (o) => function () { odt = Date.now(); return o.apply(this, arguments); });
  wrap("v72Need", (o) => function (th) { try { if (typeof V72RP !== "undefined" && V72RP.qrun && odd(lastBy(th))) return false; } catch (e) { err("need", e); } return o.apply(this, arguments); });
  wrap("v72Prep", (o) => function (id) { try { const th = ((ten() || {}).dmThreads || {})[id]; let auto = false; try { auto = typeof V72RP !== "undefined" && !!V72RP.qrun; } catch (e) { auto = false; } if (odd(lastBy(th)) && (auto || Math.abs(Date.now() - tap) > 1500 || odt >= tap)) { cnt("oddSkip"); return Promise.resolve(null); } } catch (e) { err("prep", e); } return o.apply(this, arguments); });
  const RXI = /\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,7}(?:\s?[A-Z0-9]{1,4})?\b/g, RXC = /(?:account|a\/c|acct|\bacc\.?\s?(?:no|num|#|:)|iban|swift|bic|routing|sort\s*code|clabe|\bcbu\b|\bbsb\b|ifsc|kontonummer|konto-nr|振込先|口座番号|口座|账号|账户|帐号|帳號|帳戶|cuenta)[^\n\d]{0,24}([A-Z0-9][A-Z0-9\s\-]{5,40})/gi, RXJ = /(?:普通|当座|貯蓄)(?:預金)?[ :]*(?:口座)?(?:番号)?[ :]*(\d{3}[\- ]?\d{4})(?!\d)/g, accs = (t) => { t = NK(t); return Array.from(t.matchAll(RXC)).concat(Array.from(t.matchAll(RXJ))).map((m) => dig(m[1])).filter((d) => d.length >= 6); }, RXN = /(?:\+|\b)\d[\d\s().\-]{7,}\d\b/g;
  const nums = (t) => { const o = []; t = NK(t); (t.match(RXI) || []).forEach((x) => o.push(x.replace(/\s/g, "").toUpperCase())); accs(t).forEach((d) => o.push(d)); (t.match(RXN) || []).forEach((x) => { const d = dig(x); if (d.length >= 8) o.push(d); }); return Array.from(new Set(o)); };
  const has = (t, n) => (/^[A-Z]/.test(n) ? NK(t).replace(/\s/g, "").toUpperCase().indexOf(n) >= 0 : dig(t).indexOf(n) >= 0);
  const wipe = (src, L) => { let t = NK(src); L.forEach((n) => { t = t.replace(new RegExp(n.split("").map(esc).join("[\\s().\\-]*"), "gi"), " □ "); }); let g = 0; try { while (V83SEC_BECRE.test(t) && g++ < 60) { V83SEC_BECRE.lastIndex = 0; t = t.replace(V83SEC_BECRE, " "); } V83SEC_BECRE.lastIndex = 0; } catch (e) {  } return t; };
  const ownTxt = (th) => { const a = []; try { ((th && th.msgs) || []).forEach((m) => { if (m && m.w === "me") a.push(m.subj || "", m.body || ""); }); } catch (e) {  } try { tens().forEach((T) => (T.myBuyers || []).forEach((b) => { if (b && (!th || b.id === th.id)) a.push([b.co, b.contact, b.tel, b.mail, b.memo, b.url].join(" ")); })); } catch (e) {  } try { if (fn("dmBrief")) a.push(JSON.stringify(W.dmBrief() || {})); } catch (e) {  } try { if (fn("v79obSigText")) a.push(W.v79obSigText()); } catch (e) {  } try { if (fn("corpProf")) a.push(JSON.stringify(W.corpProf() || {})); } catch (e) {  } return a.join("\n"); };
  const theirs = (th) => { const a = ((th && th.msgs) || []).filter((m) => m && m.w === "by").map((m) => (m.subj || "") + "\n" + (m.body || "")); tens().forEach((T) => { [T.msgs, T.xdocs].forEach((L) => (Array.isArray(L) ? L : []).forEach((x) => { if (x && x.w !== "me") a.push([x.subj, x.body, x.txt, x.text, x.note].filter((y) => typeof y === "string").join("\n")); })); ((T.aiMem && T.aiMem.taught) || []).concat(T.aiNotes || []).forEach((x) => { if (x) a.push(String(x.txt || x)); }); }); try { (W.v30List("docs", () => true) || []).forEach((d) => { if (d && typeof d.lrnTxt === "string") a.push(d.lrnTxt); }); } catch (e) {  } return a.join("\n"); };
  const hostsOf = (t) => Array.from(new Set((NK(t).match(V83SEC_URL) || []).map((u) => W.v83secHostOf(u)).filter(Boolean)));
  const wipeH = (t, H) => { H.forEach((h) => { t = String(t).replace(new RegExp(esc(h), "gi"), " □ "); }); return t; };
  const onlyH = (by, own, th) => { const O = own.toLowerCase(), D = (O + " " + String((th && th.to) || "").toLowerCase()).match(/@[a-z0-9.\-]+\.[a-z]{2,}/g) || []; return hostsOf(by).filter((h) => O.indexOf(h) < 0 && !D.some((d) => { d = d.slice(1); return !FREE.test(d) && (h === d || h.endsWith("." + d)); })); };
  wrap("v83secSrcRp", (o) => function (th) { const s = o.apply(this, arguments); try { const own = ownTxt(th); const by = theirs(th); return wipeH(wipe(s, nums(by).filter((n) => !has(own, n))), onlyH(by, own, th)) + "\n" + own; } catch (e) { err("src", e); return ownTxt(th); } });
  wrap("v83secOutCheck", (o) => function (text, src, opt) {
    let s = String(src == null ? "" : src); try { if (/(?:^|\n)相手 /.test(s)) { let rest = s; const by = []; tens().forEach((T) => Object.keys(T.dmThreads || {}).forEach((k) => ((T.dmThreads[k] || {}).msgs || []).forEach((m) => { const b = m && m.w === "by" ? String(m.body || "").slice(0, 700) : ""; if (b && s.indexOf(b) >= 0) { by.push(b); rest = rest.split(b).join(" "); } }))); if (by.length) { const B = by.join("\n"); s = wipeH(wipe(s, nums(B).filter((n) => !has(rest, n))), onlyH(B, rest + "\n" + ownTxt(null), null)); } } } catch (e) { err("chk", e); }
    const r = o.call(this, text, s, opt); try { const S = dig(s + ownTxt(null)), h = r.map((x) => dig(x.v)).join(" "); if (Array.isArray(r)) accs(text).forEach((n) => { if (S.indexOf(n) < 0 && h.indexOf(n) < 0 && r.length < 8) r.push({ k: "acct", v: n }); }); } catch (e) { err("chk2", e); } return r;
  });
  wrap("v83secBecScan", (o) => function (t) { if (o.apply(this, arguments)) return true; try { t = NK(t); const L = (t.match(RXI) || []).map((x) => x.replace(/\s/g, "").toUpperCase()); accs(t).forEach((d) => L.push(d)); if (!L.length) return false; const own = ownTxt(null); return L.some((n) => !has(own, n)); } catch (e) { err("bec", e); return true; } });
  const h64 = (s) => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (b >>> 0).toString(36) + (a >>> 0).toString(36); };
  const mail1 = (s) => { const m = NK(s).toLowerCase().match(/[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}/); return m ? m[0] : ""; };
  const mark = (V.mark = (to, s) => h64([mail1(to), nrm(s && s.subj), nrm(s && s.body)].join("\u0001"))), AG = () => W.V130AGT || null, STEP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const one = (id) => { try { return W.v33One("ag", id) || {}; } catch (e) { return {}; } };
  const PH0 = (b) => { try { return fn("v79obPh") && !!W.v79obPh(b); } catch (e) { return false; } };
  V.seal = (id, p) => {
    const a0 = one(id), a = Object.assign({}, a0, p), q = Object.assign({}, p);
    if (a.k === "hunt") {
      if (p.st === "run" && p.okAt) { const r = AG() && AG().runOf ? AG().runOf(a) : null, hk = {}; ((r && r.leads) || []).forEach((l) => { const S = (l && l.ap && l.ap.seq) || []; if (l && S.length) hk[l.id] = S.slice(0, 6).map((m) => mark(l.contact, m)); }); q.hk = hk; } return q;
    }
    if (a.k !== "chase" && a.k !== "mail") return p;
    if (p.rAt && /^(?:reply|done)$/.test(String(p.st))) {
      try { const T = AG().tenOf(a.uid), th = T && (T.dmThreads || {})[a.th], m = lastBy(th); if (odd(m)) { cnt("oddReply"); return { rAt: p.rAt, rN: p.rN, st: "pause", why: "nolist", okAt: Date.now(), msg: M(["届いた返事の差出人を確かめられません（送った相手と違うアドレスか、なりすましの疑い）。中身を見て、電話などで本人か確かめてください。本人なら「止める」にして返信を。別の人なら「もう一度試す」で、予定どおり続けます", "The sender of the reply could not be verified (a different address, or possibly spoofed). Read it and check who it is, for example by phone. If it is your contact, press Stop and reply. If not, press Try again to continue as planned", "无法核实回复的发件人（地址不同，或疑似冒充）。请查看内容，并通过电话等确认对方身份。若是本人，请点“停止”后回复；若不是，请点“重试”按计划继续", "No se pudo verificar al remitente (otra dirección o posible suplantación). Lea el mensaje y confirme quién es, por ejemplo por teléfono. Si es su contacto, pulse Detener y responda; si no, pulse Reintentar para seguir"]) }; } } catch (e) { err("odd", e); }
    }
    const start = p.st === "run" && !!p.okAt, okone = "wait" in p && p.wait === null, sug = AG() && AG().level && AG().level() === "suggest", par = a.pa ? one(a.pa) : null; let first = true;
    STEP.forEach((i) => {
      const k = "s" + i, s = a[k]; if (!s) return;
      if (s.st === "sending" && k in p) { const s0 = a0[k]; if (s0 && s0.okd && s0.k26 === mark(a0.to, s0) && PH0(s0.body) && !PH0(s.body)) q[k] = Object.assign({}, s, { k26: mark(a.to, s) }); return; }
      if (s.st !== "wait") return; const h = mark(a.to, s); let ok = !!s.okd && s.k26 === h;
      if (start && k in p) ok = par && par.k === "hunt" ? !!(par.hk && par.hk[a.lead] && par.hk[a.lead][i] === h) : !sug || first;
      if (okone && k in p && s.okd) ok = true;
      first = false; if (ok ? !(s.okd && s.k26 === h) : s.okd || s.k26) q[k] = Object.assign({}, s, ok ? { okd: 1, k26: h } : { okd: 0, k26: "" });
    });
    return q;
  };
  wrap("v33Put", (o) => function (sec, id, p) { const a = [].slice.call(arguments); if (sec === "ag" && p && typeof p === "object" && String(id) !== "_cfg") { try { a[2] = V.seal(id, p); } catch (e) { err("seal", e); } } return o.apply(this, a); });
  try { if (AG()) { const o = AG().judge; AG().judge = function (act) { return act === "follow" ? { need: "each" } : o.apply(this, arguments); }; } } catch (e) { err("judge", e); }
  wrap("v71obSend", (o) => function (lid, i, opt) { try { if (opt && opt.batch) { const L = fn("v71obLead") ? W.v71obLead(lid) : null, l = L && L.l, H = AG() ? AG().all().find((a) => a.k === "hunt" && a.st === "run" && a.hk && a.hk[lid]) : null; if (H && l) { const m = ((l.ap && l.ap.seq) || [])[i || 0]; if (!m || H.hk[lid][i || 0] !== mark(l.contact, m)) { cnt("huntStop"); return Promise.resolve(false); } } } } catch (e) { err("obsend", e); return Promise.resolve(false); } return o.apply(this, arguments); });
  const NG = (k) => ({ seal: M(["承認した文面か宛先と違うため、送っていません。もう一度確かめて承認してください", "Not sent: the text or address differs from what you approved. Please check and approve again", "内容或收件人与批准时不同，未发送。请重新确认并批准", "No enviado: el texto o la dirección difieren de lo aprobado. Revise y apruebe de nuevo"]), optout: M(["この会社からは配信停止の依頼を受けているため、送っていません", "Not sent: this company asked not to be contacted", "该公司已要求停止联系，未发送", "No enviado: esta empresa pidió no ser contactada"]), net: M(["配信停止の一覧を確かめられないため、まだ送っていません。あとで自動でもう一度試します", "Not sent yet: the opt-out list could not be checked. It will be tried again automatically", "暂时无法核对退订名单，尚未发送，稍后将自动重试", "Aún no enviado: no se pudo comprobar la lista de bajas. Se reintentará"]) })[k];
  const FREE = /^(?:gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|aol|qq|163|126|foxmail|sina|naver|daum|hanmail|gmx|web|t-online|mail|yandex|proton|protonmail|zoho|rediffmail|libero|orange|free)\.[a-z.]+$/i;
  const oc = {}; V.optout = async (to) => {
    const a = mail1(to), d = a && fn("v79obMailDom") ? W.v79obMailDom(a) : "", free = FREE.test(d), k = free ? a : d; if (!d) return ""; if (free ? tens().some((T) => (Array.isArray(T.v79sup) ? T.v79sup : []).some((x) => x && mail1(x.a) === a)) : fn("v79obSupAll") && W.v79obSupAll().some((x) => x && x.d === d)) return "optout"; if (!fn("v79obCall")) return ""; if (oc[k] && Math.abs(Date.now() - oc[k]) < 60000) return "";
    let x = null; try { x = await W.v79obCall("ob_check", { doms: [k] }); } catch (e) { x = null; } if (x && x.ok) { if (((x.items || {})[k] || {}).optout) { try { if (!free) W.v79obSupAdd({ d, why: "optout", src: "server" }); } catch (e) { err("sup", e); } return "optout"; } oc[k] = Date.now(); return ""; }
    return x && /^(?:nosync|old|demo|forbidden)$/.test(String(x.reason)) ? "" : "net";
  };
  const hitOf = (b) => {
    if (!b || !AG()) return null; let hit = null; AG().all().forEach((a) => { if (a.k !== "chase" && a.k !== "mail") return; STEP.forEach((i) => { const s = a["s" + i]; if (!s || s.st !== "sending" || Math.abs(Date.now() - (+s.t0 || 0)) > 300000) return; const to = mail1(a.to) === mail1(b.to), bd = nrm(b.body), sb = nrm(s.body), inb = sb.length > 20 && bd.indexOf(sb) >= 0; if (to || inb) hit = { a, s, to, bd, sb, inb }; }); }); return hit;
  };
  V.preSend = async (b) => {
    const hit = hitOf(b); if (!hit) return null; const { a, s, to, bd, sb, inb } = hit; let sig = ""; try { sig = nrm(W.v79obSigText()); } catch (e) { sig = ""; } const ex = inb ? nrm(bd.replace(sb, " ")) : "";
    const okS = !nrm(s.subj) || nrm(b.subject) === nrm(s.subj), okE = !ex || (sig && sig.indexOf(ex) >= 0) || (ex.length < 300 && dig(ex).length < 6 && !/@|https?:|www\./i.test(ex));
    if (!s.okd || s.k26 !== mark(a.to, s) || !to || !(inb || bd === sb) || !okS || !okE) { cnt("sealStop"); return { ok: false, reason: "s26seal", msg: NG("seal") }; }
    const w = await V.optout(b.to); if (w) { cnt("opt_" + w); return { ok: false, reason: w === "net" ? "s26net" : "optout", msg: NG(w) }; } cnt("sealOk"); return null;
  };
  wrap("syncCall", (o) => function (op, body, opt) {
    const self = this, a = [].slice.call(arguments);
    if (op === "kb_search") { const bx = boxOf(body), p = o.apply(self, a); return Promise.resolve(p).then((r) => { const x = V.pass(r); if (bx && x && x.ok && Array.isArray(x.items)) bx.L.push(x.items); return x; }); }
    if (op === "ai_relay" && body && body.body) { let g; try { g = V.gate(body.prov, body.body); } catch (e) { err("gate", e); return Promise.resolve({ ok: false, status: 400, reason: "s26", msg: M(["AI に渡す文を確かめられなかったため、送っていません。もう一度お試しください", "Not sent: the request could not be checked. Please try again", "无法核对请求内容，未发送，请重试", "No enviado: no se pudo comprobar. Inténtelo de nuevo"]) }); } if (g) { a[1] = Object.assign({}, body, { body: g.body }); return Promise.resolve(o.apply(self, a)).then((r) => (r && r.ok && typeof r.body === "string" ? Object.assign({}, r, { body: g.back(r.body) }) : r)); } }
    if (op === "mail_send" && body && !(W.V127MAILX && W.V127MAILX.replay && !W.V127MAILX.replay.used) && hitOf(body)) return V.preSend(body).catch((e) => { err("pre", e); return { ok: false, reason: "s26seal", msg: NG("seal") }; }).then((x) => x || o.apply(self, a));
    return o.apply(self, a);
  });
  const newKb = (c) => !!c && /^(?:|.*の傾向)$/.test(String(c.s || "")) && /^(?:|分野を問わず|酒類|医療・介護|美容・健康|自動車・輸送機器|食品・飲料|機械・素材・建設|生活用品・雑貨|[^\d]{2,12})$/.test(String(c.g || "")) && !(c.m || c.o || c.x);
  const GONE = () => '<div class="v66kb s26kb0" data-noi18n="1"><p class="s26kbs">' + E(M(["🧭 ここにあった現場の記録の一覧は、ほかの会社の情報を守るため消しました", "🧭 The list of field records shown here was removed to protect other companies' information", "🧭 为保护其他公司的信息，此处的现场记录列表已删除", "🧭 La lista de registros se eliminó para proteger la información de otras empresas"])) + "</p></div>";
  V.wash = (h) => { let n = 0; const t = DOC.createElement("template"); t.innerHTML = h; t.content.querySelectorAll(".v66kbx").forEach((x) => { const b = x.closest(".v66kb") || x.closest("li") || x; if (!t.content.contains(b)) return; n += b.querySelectorAll(".v66kbx").length || 1; const g = DOC.createElement("template"); g.innerHTML = GONE(); b.replaceWith(g.content); }); return n ? { h: t.innerHTML, n } : null; };
  V.sweep = () => {
    let n = 0; const seen = new Set(); const go = (o, d) => { if (!o || typeof o !== "object" || d > 14 || seen.has(o)) return; seen.add(o); Object.keys(o).forEach((k) => { const v = o[k]; if (typeof v === "string") { if (v.length > 30 && v.length < 3e6 && v.indexOf("v66kbx") >= 0) { const r = V.wash(v); if (r) { o[k] = r.h; n += r.n; } } } else if (v && typeof v === "object") go(v, d + 1); }); };
    const L = tens(); if (W.__dk16s) L.push(W.__dk16s); if (W.__v71s) L.push(W.__v71s);
    L.forEach((T) => { try { go(T, 0); const C = T.aiConv || (T.list ? T : null); ((C && C.list) || []).forEach((c) => { if (c && c.k1) { delete c.k1; n++; } }); ((T.v71ob && T.v71ob.runs) || []).forEach((r) => { if (r && Array.isArray(r.kb)) { const a = r.kb.filter(newKb); if (a.length < r.kb.length) { n += r.kb.length - a.length; r.kb = a; } } }); } catch (e) { err("sweep", e); } });
    n += V.leads(); if (n) { cnt("swept", n); try { if (fn("logU")) W.logU("sec", "前の形の現場の記録を消去:" + n); } catch (e) {  } save(); } return n;
  };
  let st = 0; const soon = (ms) => { clearTimeout(st); st = setTimeout(() => { try { V.sweep(); } catch (e) { err("sweep", e); } }, ms); };
  wrap("loadTen", (o) => function () { const r = o.apply(this, arguments); soon(300); return r; });
  ["syncApply", "syncPullAcct"].forEach((k) => wrap(k, (o) => function () { const r = o.apply(this, arguments); if (r && typeof r.then === "function") return r.then((x) => { soon(300); return x; }); soon(300); return r; }));
  wrap("pushTo", (o) => function (c, w, h) { const a = [].slice.call(arguments); if (typeof h === "string" && h.indexOf("v66kbx") >= 0) { const r = V.wash(h); if (r) a[2] = r.h; } return o.apply(this, a); });
  try { if (localStorage.getItem("bc20_s26ai") !== "1") { Object.keys(localStorage).forEach((k) => { if (/^bc20_kbst/.test(k)) { localStorage.removeItem(k); cnt("kbst"); } }); localStorage.setItem("bc20_s26ai", "1"); } } catch (e) {  }
  if (ten()) soon(300);
})();
