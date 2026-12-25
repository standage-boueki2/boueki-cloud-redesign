/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document, V = W.VC25;
  if (!V || V.IQ || !V.on("inq") || !V.fn("b30Collect") || !V.fn("b30DealTabs") || !V.fn("v30Put")) return;
  const { M, esc: E, btn, fld, inp, sel, tag, val, act: A } = V, F = "vcSrc", FL = ["問い合わせの入口", "How they found us", "询盘来源", "Origen de la consulta"], DAY = 864e5;
  // 札（保存する値）・英・中・西・件名の印（QR から来たと分かる）
  const S = [
    ["自社の英語ページ", "Our English web page", "自家英文网页", "Nuestra web en inglés", "WEB"],
    ["展示会・催事", "Trade show or event", "展会・活动", "Feria o evento", "EXPO"],
    ["カタログ・チラシ", "Catalogue or flyer", "产品册・传单", "Catálogo o folleto", "CATALOG"],
    ["SNS", "Social media", "社交媒体", "Redes sociales", "SNS"],
    ["検索広告", "Search ads", "搜索广告", "Anuncios de búsqueda", ""],
    ["紹介", "Referral", "介绍", "Recomendación", ""],
    ["STANDAGE の紹介", "Introduced by STANDAGE", "STANDAGE 介绍", "Presentado por STANDAGE", ""],
    ["AIバイヤー開拓", "AI buyer search", "AI 买家开拓", "Búsqueda de compradores con IA", ""],
    ["自社で開拓", "Found by us", "自行开拓", "Prospección propia", ""],
    ["そのほか", "Other", "其他", "Otro", ""],
  ];
  const lab = (v) => { const s = S.find((x) => x[0] === v); return s ? M(s[0], s[1], s[2], s[3]) : v; }, OPT = (first) => (first ? [first] : []).concat(S.map((s) => [s[0], lab(s[0])]));
  // 取り込んだ一覧などの自由な言葉を、上の札にそろえる
  const AL = [[/展示会|見本市|催事|商談会|expo\b|exhibition|trade ?(show|fair)|\bfair\b|feria|展会|foodex|anuga|cosmoprof/i, 1], [/カタログ|チラシ|パンフ|\bqr\b|catalog|flyer|leaflet|brochure|产品册|传单|folleto/i, 2], [/広告|\bads?\b|adwords|\bppc\b|广告|anuncio/i, 4], [/\bsns\b|instagram|facebook|linkedin|tiktok|youtube|wechat|whatsapp|twitter|社交|redes sociales/i, 3], [/standage|スタンデージ/i, 6], [/\blp\b|landing|web|ホームページ|英語ページ|\bhp\b|网页/i, 0], [/紹介|referr|introduc|介绍|recomend/i, 5]];
  const norm = (t) => { t = String(t || "").trim(); if (!t || S.some((s) => s[0] === t)) return t; const a = AL.find((x) => x[0].test(t)); return a ? S[a[1]][0] : S[9][0]; };
  const auto = (r) => { if ((r.logs || []).some((l) => l && l.type === "expo")) return S[1][0]; const ref = String(r.ref || "").trim(); if (ref) { const n = norm(ref); return n === S[9][0] ? S[5][0] : n; } return r.src === "db" ? S[7][0] : ""; };
  const src = (r) => { const m = r && r.x && r.x[F]; return m ? { v: norm(m), me: 1 } : { v: r ? auto(r) : "" }; };

  /* ───── 今ある画面に項目を1つ足す（詳細・変更履歴・編集・取り込み・書き出し） ───── */
  /* eslint-disable no-undef */
  const UI = (n) => { try { return n === "F" ? B30_F : n === "H" ? B30_HDR : B30; } catch (e) { return null; } };
  /* eslint-enable no-undef */
  const B = UI("B"), BF = UI("F"), BH = UI("H"); if (!B || !BF) return;
  if (!BF.some((f) => f[0] === F)) { const i = BF.findIndex((f) => f[0] === "ref"); BF.splice(i < 0 ? BF.length : i + 1, 0, [F, FL[0]]); }
  if (BH && !BH.some((h) => h[0] === F)) BH.push([F, /^(問い合わせの入口|入口|獲得経路|流入(経路|元)|リードソース|lead ?source|acquisition( ?channel)?)$/i]);
  try { const K = { en: 1, zh: 2, es: 3 }; Object.keys(K).forEach((l) => { const d = I18N.dict[l] = I18N.dict[l] || {}; S.concat([FL]).forEach((s) => { if (!d[s[0]]) d[s[0]] = s[K[l]]; }); }); } catch (e) { V.err("iqDict", e); } // eslint-disable-line no-undef
  V.wrap("b30Edit", (f0) => function (key) { const r = f0.apply(this, arguments); try { field(key); } catch (e) { V.err("iqEdit", e); } return r; });
  function field(key) {
    const f = D.querySelector(".b30form"), at = D.getElementById("b30e_ref"); if (!f || D.getElementById("b30e_" + F)) return;
    const r = key ? W.b30Find(key) : null, now = (r && r.x && r.x[F]) || "", a = r ? auto(r) : "", d = D.createElement("div");
    const O = OPT(["", a ? M("自動：", "Auto: ", "自动：", "Auto: ") + lab(a) : M("選ぶ", "Select", "请选择", "Elegir")]); if (now && !O.some((o) => o[0] === now)) O.push([now, now]);
    d.setAttribute("data-noi18n", "1"); d.innerHTML = `<label for="b30e_${F}">${E(M(...FL))}</label>${sel("b30e_" + F, O, now, ' class="sel"')}`;
    let q = at; while (q && q.parentElement !== f) q = q.parentElement; if (q) q.insertAdjacentElement("afterend", d); else f.appendChild(d);
  }
  V.wrap("b30Open", (f0) => function (key) { const r = f0.apply(this, arguments); try { if (B.dtab === "info") { const b = W.b30Find(key), a = b && !(b.x && b.x[F]) ? auto(b) : "", i = BF.filter((x) => x[0] !== "co").findIndex((x) => x[0] === F), dt = D.querySelectorAll("#b30body dl.b30grid>dt")[i], dd = dt && dt.nextElementSibling; if (a && dd && dd.tagName === "DD") { dd.setAttribute("data-noi18n", "1"); dd.textContent = lab(a) + M("（自動）", " (auto)", "（自动）", " (auto)"); } } } catch (e) { V.err("iqOpen", e); } return r; });
  V.wrap("b30ExportXlsx", (f0) => function () {
    const x0 = W.v30Xlsx, L = V.safe(() => W.b30Filter(W.b30Collect()), null);
    if (L && typeof x0 === "function") W.v30Xlsx = function (sh) { try { const R = sh[0].rows, c = R[0].indexOf("紹介者"); if (c >= 0 && R.length === L.length + 1) R.forEach((x, i) => x.splice(c + 1, 0, i ? src(L[i - 1]).v : FL[0])); } catch (e) { V.err("iqXlsx", e); } return x0.apply(this, arguments); };
    try { return f0.apply(this, arguments); } finally { W.v30Xlsx = x0; }
  });

  /* ───── 数える ───── */
  const rows = () => { const s = B.scope; try { B.scope = "co"; return W.b30Collect(); } catch (e) { V.err("iqRows", e); return []; } finally { B.scope = s; } };
  const mAt = (m) => +(m && m.at) || Date.parse(String((m && m.t) || "").replace(" ", "T")) || 0;
  const kOf = (id) => (/^MY-/.test(String(id)) ? "my:" : "db:") + id, THS = V.once(() => { const T = new Map(); V.tens().forEach((t) => (V.safe(() => W.b30Ths(t), null) || []).forEach((h) => { if (!h || !h.id) return; const k = kOf(h.id), L = T.get(k); if (L) L.push(h); else T.set(k, [h]); })); return T; }), thOf = (bk) => THS().get(bk) || [];
  const replied = (q) => thOf(q.bk).some((t) => (t.msgs || []).some((m) => m && m.w === "me" && m.st !== "failed" && mAt(m) > q.at)); // 送れなかった返事は、返事に数えない
  const live = () => V.list("iq", "in").filter((q) => !q.d);
  const open = (R) => { const L = live(); if (!L.length) return []; const K = new Map((R || rowsOnce()).map((r) => [r.key, r])), S = new Set(); return L.filter((q) => K.has(q.bk) && !replied(q)).sort((a, b) => a.due - b.due).filter((q) => !S.has(q.bk) && S.add(q.bk)).map((q) => Object.assign({ r: K.get(q.bk) }, q)); };
  // 1回の処理の間は、集め直さない（受信箱の数は、1つの画面で何度も数えられる）
  const rowsOnce = V.once(rows);
  const DEAL = ["商談中", "サンプル出荷", "見積提示", "契約交渉", "契約待ち", "取引中", "取引終了"], WIN = ["取引中", "取引終了"];
  const table = (R) => { const T = {}; R.forEach((r) => { const s = src(r).v; if (!s) return; const t = T[s] = T[s] || { s, n: 0, d: 0, w: 0, l: 0 }; t.n++; const w = WIN.indexOf(r.st) >= 0 || (r.fbs || []).some((o) => o.f && o.f.st === "受注"); if (w) t.w++; if (w || DEAL.indexOf(r.st) >= 0 || (r.fbs || []).length) t.d++; if (r.lead === "失注") t.l++; }); return Object.keys(T).map((k) => T[k]).sort((a, b) => b.w - a.w || b.d - a.d || b.n - a.n); };
  const biz = (ms, n) => { const d = new Date(ms); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d.getTime(); };
  const day = (s, end) => { const m = String(s || "").match(/^(\d{4})-(\d\d)-(\d\d)$/); return m ? new Date(+m[1], +m[2] - 1, +m[3], end ? 23 : 12, end ? 59 : 0).getTime() : 0; };
  const md = (ms) => { const d = new Date(ms); return d.getMonth() + 1 + "/" + d.getDate(); };

  /* ───── 記録する ───── */
  const NA = ["問い合わせに返信する", "Reply to the inquiry", "回复询盘", "Responder a la consulta"];
  const naOf = (bk) => { const n = V.safe(() => W.v33One("na", bk), null); return n && !n.done && +n.at ? n : null; }, naMine = (bk) => { const n = naOf(bk); return !!n && NA.indexOf(n.what) >= 0; };
  // 1件足す。同じ相手の返事がまだの分があれば、そこにまとめる（受けた時は新しい方・返信の期限は早い方）。ほかの「次の行動」が入っている相手は、その予定を消さない（受信箱に別の行で出す）
  function add(o) {
    const q = live().find((x) => x.bk === o.bk && !replied(x)), id = q ? q.id : V.id("q"), due = q ? Math.min(q.due, o.due) : o.due;
    if (!V.put("iq", id, "in", { bk: o.bk, n: String(o.n || (q && q.n) || "").slice(0, 120), s: o.s || (q && q.s) || "", at: q ? Math.max(q.at, o.at) : o.at, due, by: q ? q.by : V.who(), d: 0 })) return "";
    try { if (!naOf(o.bk) || naMine(o.bk)) W.v33NaSet(o.bk, due, M(...NA), o.n || (q && q.n)); } catch (e) { V.err("iqNa", e); }
    return id;
  }
  // 済みにする（同じ相手の分をまとめて）。この層が入れた「次の行動」も一緒に済みにする
  function shut(bk, f) {
    const L = live().filter((q) => q.bk === bk && (!f || f(q))); if (!L.length) return 0; let ok = 1;
    L.forEach((q) => { const v = Object.assign({}, q, { d: 1, da: V.now() }); delete v.id; if (!V.put("iq", q.id, "in", v)) ok = 0; }); if (ok && naMine(bk) && !live().some((q) => q.bk === bk)) V.safe(() => W.v33NaDone(bk)); return ok ? 1 : -1;
  }
  function done(id) { const q = V.get("iq", id); if (!q) return; if (shut(q.bk) < 0) V.say(STORE()); refresh(); }
  // 返事が済んだ問い合わせを閉じる：送った時・送ったメールを取り込んだ時・商談の画面を開いた時
  const tidy = (bk) => { V.fresh(); Array.from(new Set(live().map((q) => q.bk))).forEach((k) => { if (!bk || k === bk) shut(k, (q) => replied(q) && !thOf(k).some((t) => (t.msgs || []).some((m) => m && m.st === "sending"))); }); };
  // メールの中継の結果（送れた・送れなかった）は後から届く → その時にも見る（アプリは結果が届くと bmRefresh を呼ぶ）
  ["bmSend", "bmRefresh"].forEach((n) => V.wrap(n, (f0) => function (id) { const r = f0.apply(this, arguments); try { if (live().length) tidy(kOf(id)); } catch (e) { V.err("iqSent", e); } return r; }));
  // 受信箱：ほかの予定が入っている相手の問い合わせも1行で出す。返事が済んだ分の「次の行動」は出さない
  V.wrap("v33InboxItems", (f0) => function () {
    const L = f0.apply(this, arguments);
    try {
      const Q = Array.isArray(L) && V.shipper() ? live() : []; if (!Q.length) return L; const end = new Set(Q.map((q) => q.bk).filter((k) => naMine(k) && Q.every((q) => q.bk !== k || replied(q)))), ix = V.safe(() => W.v33IxState(), {}) || {}, now = Date.now(), add = [];
      if (Q.some((q) => !naMine(q.bk))) open(rowsOnce()).forEach((q) => { const key = "iq:" + q.id + ":" + q.at, s = ix[key]; if (naMine(q.bk) || (s && (s.st === "done" || (s.st === "later" && now < (s.until || 0))))) return; add.push({ key, k: "reply", t: q.r.name + M("：", ": ", "：", ": ") + M(...NA), sub: q.s ? lab(q.s) : "", due: q.due, at: q.at, go: () => W.b30Dm(q.bk) }); });
      if (!end.size && !add.length) return L; return V.byDue(L.filter((x) => { const m = /^na:(.+):\d+$/.exec(String((x && x.key) || "")); return !(m && end.has(m[1])); }).concat(add));
    } catch (e) { V.err("iqInbox", e); return L; }
  });
  const STORE = () => M("この端末に保存できませんでした。端末の空きを増やして、もう一度押してください", "Could not save on this device. Free up space and try again", "无法保存到此设备，请释放空间后重试", "No se pudo guardar en este equipo. Libere espacio e inténtelo de nuevo");
  const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, ten = () => V.ten();
  function newSheet() {
    if (!ten()) return V.say(M("商品を登録すると、問い合わせを記録できます", "Register a product first", "请先登记商品", "Registre primero un producto"));
    const now = V.now(), C = V.safe(() => KNOWN_CTY, null) || []; // eslint-disable-line no-undef
    V.sheet({
      title: M("問い合わせを記録する", "Log an inquiry", "登记询盘", "Registrar una consulta"), wide: 1,
      html: `<div class="vc25" data-noi18n="1"><div class="vc25-g2">${fld(M("会社名（必須）", "Company (required)", "公司名称（必填）", "Empresa (obligatorio)"), inp("vc25ic", "", { max: 120, list: "vc25icl" }) + `<datalist id="vc25icl">${rows().slice(0, 300).map((r) => (r.locked ? "" : `<option value="${E(r.name)}"></option>`)).join("")}</datalist>`)}${fld(M("どこから来ましたか（必須）", "How did they find you? (required)", "从哪里来的（必填）", "¿Cómo le encontraron? (obligatorio)"), sel("vc25is", OPT(["", M("選ぶ", "Select", "请选择", "Elegir")]), ""))}
        ${fld(M("国", "Country", "国家", "País"), inp("vc25iy", "", { max: 40, list: "vc25iyl" }) + `<datalist id="vc25iyl">${C.map((c) => `<option value="${E(c)}"></option>`).join("")}</datalist>`)}${fld(M("担当者名", "Contact person", "联系人", "Persona de contacto"), inp("vc25ip", "", { max: 80 }))}
        ${fld(M("メールアドレス", "Email", "邮箱", "Correo"), inp("vc25im", "", { t: "email", max: 120 }))}${fld(M("受けた日", "Date received", "收到日期", "Fecha de recepción"), inp("vc25ia", V.ymd(now), { t: "date" }))}${fld(M("いつまでに返信しますか", "Reply by", "最晚回复日期", "Responder antes del"), inp("vc25iu", V.ymd(biz(now, 2)), { t: "date" }))}</div>
        ${fld(M("届いた文", "Their message", "对方的留言", "Su mensaje"), '<textarea id="vc25ib" rows="4" maxlength="4000"></textarea>')}<p class="vc25-ng" id="vc25in2" role="alert" hidden></p></div>`,
      foot: btn("iq-x", M("やめる", "Cancel", "取消", "Cancelar"), { q: 1 }) + btn("iq-save", M("記録する", "Save", "保存", "Guardar")),
    });
  }
  function save() {
    const co = val("vc25ic"), s = val("vc25is"), mail = val("vc25im"), ps = val("vc25ip"), body = val("vc25ib"), now = V.now(), d1 = val("vc25ia"), at = d1 === V.ymd(now) ? now : day(d1), due = day(val("vc25iu"), 1);
    const bad = !co ? M("会社名を入れてください", "Enter the company name", "请填写公司名称", "Escriba la empresa") : !s ? M("どこから来たかを選んでください", "Choose how they found you", "请选择来源", "Elija cómo le encontraron") : mail && !MAIL.test(mail) ? M("メールアドレスを確かめてください", "Check the email address", "请确认邮箱", "Revise el correo") : !at || at > now + DAY ? M("受けた日を確かめてください", "Check the date received", "请确认收到日期", "Revise la fecha de recepción") : !due || due < at - DAY ? M("返信する日を確かめてください", "Check the reply date", "请确认回复日期", "Revise la fecha de respuesta") : "";
    const p = D.getElementById("vc25in2"); if (p) { p.textContent = bad; p.hidden = !bad; } if (bad) return;
    const cty = V.fn("cnorm") ? W.cnorm(val("vc25iy")) : val("vc25iy"), nk = W.v30Norm(co), ex = rows().find((r) => W.v30Norm(r.name) === nk && (!cty || !r.cty || r.cty === cty)), x = (ex && ex.x) || {}; let key = ex && ex.key;
    if (!ex) { const b = W.mybNew(); b.id = "MY-" + Date.now().toString(36).toUpperCase().slice(-6); b.co = co; b.cty = cty; b.contact = [ps, mail].filter(Boolean).join(" / "); W.myBuyers().unshift(b); if (V.fn("mybSave")) W.mybSave(); key = "my:" + b.id; W.v30Put("bh", W.v30Id("h"), { bk: key, f: "add", fl: "登録", from: "", to: co, at: Date.now() }); }
    const pt = {}; if (!ex) pt.co = co; if (!x[F]) pt[F] = s; if (cty && !x.cty && !(ex && ex.cty)) pt.cty = cty; if (ps && !x.person) pt.person = ps; if (mail && !x.email) pt.email = mail;
    if (Object.keys(pt).length) { if (ex && V.fn("b30Hist")) W.b30Hist(key, x, pt, { email: ex.email, cty: ex.cty }); W.v30Put("bx", key, pt); }
    // 届いた文は、相手とのやり取りに入れる（返信の下書きを AI が作れるように）。入れられない相手は、活動の記録に残す
    let inTh = 0; const bid = key.slice(0, 3) === "my:" || key.slice(0, 3) === "db:" ? key.slice(3) : "";
    if (body && bid && V.fn("v83mRecord")) { try { const ml = { from: { name: ps || co, addr: mail }, to: [], subj: "", main: body, date: at }; ml.hash = V.fn("v83mHash") ? W.v83mHash([mail, Math.floor(at / 60000), "", body].join("|")) : V.id("m"); const r = W.v83mRecord({ mail: ml, dir: "by", src: "paste", vc25: 1 }, bid); if (r && (r.id || r.dup)) { inTh = 1; if (V.fn("v83mSave")) W.v83mSave(); } } catch (e) { V.err("iqTh", e); } }
    W.v30Put("bl", W.v30Id("l"), { bk: key, type: "mail", body: M("問い合わせを受けた：", "Inquiry received: ", "收到询盘：", "Consulta recibida: ") + lab(s) + (body && !inTh ? "\n" + body : ""), at });
    if (!add({ bk: key, n: co, s, at, due })) { if (p) { p.textContent = STORE(); p.hidden = false; } return; }
    V.close(); V.say(M("記録しました。" + md(due) + " までに返信しましょう", "Saved. Reply by " + md(due), "已保存。请在 " + md(due) + " 前回复", "Guardado. Responda antes del " + md(due))); go();
  }
  const go = () => { B.tab = "iq"; if (V.fn("b30UiSave")) W.b30UiSave(); if (V.cur() === "deal") { try { W.render(); const t = D.getElementById("b30tabs"); if (t) { const y = t.getBoundingClientRect().top; if (y < 80 || y > innerHeight - 300) W.scrollBy(0, y - 96); } } catch (e) { V.err("iqGo", e); } } else if (W.RDX && W.RDX.goKey) W.RDX.goKey("deal"); };

  /* ───── メールの取り込み：件名の印（QR から来た印）で入口を入れる。新しい相手は「返事がまだ」に載せる ───── */
  const tagOf = (t) => { const m = String(t || "").match(/Inquiry \((WEB|EXPO|CATALOG|SNS)\)/i); const s = m && S.find((x) => x[4] === m[1].toUpperCase()); return s ? s[0] : ""; };
  V.wrap("v83mRecord", (f0) => function (it, id) {
    const r = f0.apply(this, arguments);
    try {
      if (r && r.id && !r.dup && !r.err && it && !it.vc25 && it.dir !== "me") {
        const key = kOf(id), s = (it.nf && it.tg === "__new" && it.nf.vcSrc) || tagOf(it.mail && it.mail.subj), b = V.safe(() => W.b30Ext(key), null) || {}, at = +(it.mail && it.mail.date) || +it.dt || V.now();
        if (s && !b[F]) W.v30Put("bx", key, { [F]: s });
        if ((s || it.tg === "__new") && at > V.now() - 30 * DAY) add({ bk: key, n: V.safe(() => W.v83mName(id), "") || (it.nf && it.nf.co) || "", s, at, due: Math.max(biz(at, 2), V.now()) });
      }
      else if (r && r.id && !r.dup && !r.err && it && it.dir === "me") tidy(kOf(id));
    } catch (e) { V.err("iqMail", e); } return r;
  });
  V.wrap("v83mItemHtml", (f0) => function (it, k) {
    const h = f0.apply(this, arguments); try { if (!it || it.tg !== "__new" || String(h).indexOf("v83mgrid") < 0) return h; const t = D.createElement("template"); t.innerHTML = h; const g = t.content.querySelector(".v83mgrid"); if (!g || g.querySelector(`[data-v83mnf$=":${F}"]`)) return h;
      const n = it.nf = it.nf || {}; if (!n[F]) n[F] = tagOf(it.mail && it.mail.subj); g.insertAdjacentHTML("beforeend", `<label data-noi18n>${E(M(...FL))}${sel("", OPT(["", M("選ぶ", "Select", "请选择", "Elegir")]), n[F] || "", ` class="sel" data-v83mnf="${k}:${F}"`)}</label>`); return t.innerHTML; } catch (e) { V.err("iqMailUi", e); return h; }
  });

  /* ───── 問い合わせ用の QR ───── */
  const QS = [2, 1, 0, 3], itemEn = () => { const t = ten() || {}, n = String((t.f && t.f.itemEn) || t.itemEn || (V.fn("v68pGet") && V.safe(() => W.v68pGet(t, "itemEn"), "")) || "").trim(); return n || (/^[\x20-\x7e]+$/.test(String(t.item || "")) ? t.item : ""); };
  const Q = { s: "カタログ・チラシ", url: "" }, cfgId = () => "cfg:" + (V.co(ten()) || "-").slice(0, 80); // 受け取るメールは会社ごと
  // 中身を短くして、小さく印刷しても読める粗さにする（印は「Inquiry (EXPO)」の形）
  const mailTo = (addr, s) => { const g = S.find((x) => x[0] === s)[4], n = itemEn().slice(0, 40).trim(), c = (t) => encodeURIComponent(t).replace(/%3A/g, ":"); return "mailto:" + addr + "?subject=" + c("Inquiry (" + g + ")" + (n ? " " + n : "")) + "&body=" + c("Company:\r\nCountry:\r\nQuestion:\r\n"); };
  function qrSheet() {
    const c = V.get("iq", cfgId()) || {}, m = c.m || (ten() && ten().dmFrom) || "";
    V.sheet({ title: M("問い合わせ用の QR を作る", "Make an inquiry QR code", "制作询盘二维码", "Crear un QR para consultas"), wide: 1, html: `<div class="vc25" data-noi18n="1"><p>${E(M("バイヤーが読み取ると、貴社あてのメールが英語のひな形つきで開きます。", "When a buyer scans it, an email to you opens with a short English template.", "买家扫描后，会打开一封带英文模板、寄给贵公司的邮件。", "Al escanearlo, se abre un correo dirigido a ustedes con una plantilla en inglés."))}</p><div class="vc25-g2">${fld(M("どこに載せますか", "Where will you use it?", "用在哪里", "¿Dónde lo usará?"), sel("vc25qs", QS.map((i) => [S[i][0], lab(S[i][0])]), Q.s))}${fld(M("受け取るメールアドレス", "Email address to receive inquiries", "接收询盘的邮箱", "Correo que recibirá las consultas"), inp("vc25qm", m, { t: "email", max: 120 }))}</div><div id="vc25qx"></div></div>`, foot: btn("iq-x", M("閉じる", "Close", "关闭", "Cerrar"), { q: 1 }) });
    draw();
  }
  function draw() {
    const x = D.getElementById("vc25qx"); if (!x) return; const m = val("vc25qm"), s = val("vc25qs"); Q.s = s; Q.url = MAIL.test(m) ? mailTo(m, s) : "";
    x.innerHTML = Q.url ? `<div class="vc25-qb">${V.qrSvg(Q.url, "QR")}<div class="vc25-bs vc25-mid">${btn("iq-png", M("画像で保存する", "Save as image", "保存为图片", "Guardar imagen"))}${btn("iq-print", M("印刷する", "Print", "打印", "Imprimir"), { q: 1 })}</div></div>` : `<p class="vc25-none">${E(M("メールアドレスを入れると、QR が出ます。", "Enter an email address to see the QR.", "填写邮箱后会显示二维码。", "Escriba un correo para ver el QR."))}</p>`;
  }
  const keepMail = () => { const m = val("vc25qm"); if (MAIL.test(m) && (V.get("iq", cfgId()) || {}).m !== m) V.put("iq", cfgId(), "cfg", { m }); };
  function png() {
    const q = V.qr(Q.url); if (!q) return; const k = Math.ceil(1000 / (q.n + 8)), s = (q.n + 8) * k, c = D.createElement("canvas"); c.width = c.height = s; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, s, s); g.fillStyle = "#000"; q.m.forEach((r, y) => r.forEach((v, i) => { if (v) g.fillRect((i + 4) * k, (y + 4) * k, k, k); }));
    c.toBlob((b) => { if (b) V.save("inquiry-qr-" + S.find((x) => x[0] === Q.s)[4].toLowerCase() + ".png", b, "image/png"); }, "image/png"); keepMail();
  }
  const sheetHtml = () => `<div class="vc25-qp"><h1>${E(itemEn() || (ten() && ten().item) || "")}</h1>${V.qrSvg(Q.url, "QR")}<p class="big">Interested? Scan to email us.</p><p>${E((ten() && (ten().coEn || V.safe(() => W.corpProf().coEn, ""))) || V.co(ten()))}</p></div>`;

  /* ───── 画面 ───── */
  const cntTag = (q) => { const n = Math.floor((day(V.ymd(q.due)) - day(V.ymd())) / DAY); return n < 0 ? tag(M("期限切れ " + -n + "日", -n + (n === -1 ? " day late" : " days late"), "逾期 " + -n + " 天", "Vencido hace " + -n + " d"), "rd") : n === 0 ? tag(M("今日まで", "Due today", "今天截止", "Vence hoy"), "or") : tag(M(md(q.due) + " まで", "By " + md(q.due), md(q.due) + " 前", "Antes del " + md(q.due)), n === 1 ? "or" : "gy"); };
  const nm = (r) => E(r.name) + (r.cty && !r.locked ? `<span class="vc25-c">${E(V.fn("i18nStr") && V.lang() !== "ja" ? V.safe(() => W.i18nStr(r.cty, I18N.dict[V.lang()]), "") || r.cty : r.cty)}</span>` : ""); // eslint-disable-line no-undef
  function html() {
    const R = rows(), O = open(R), T = table(R), Z = R.filter((r) => !src(r).v && r.lead !== "失注"), top = T[0], th = (t) => `<th scope="col">${E(t)}</th>`;
    const best = !top ? "" : top.w ? M(`受注がいちばん多いのは「${lab(top.s)}」です（${top.n}社のうち${top.w}社）。`, `Most orders come from “${lab(top.s)}” (${top.w} of ${top.n}).`, `订单最多的来源是“${lab(top.s)}”（${top.n} 家中 ${top.w} 家）。`, `La mayoría de los pedidos viene de «${lab(top.s)}» (${top.w} de ${top.n}).`) : top.d ? M(`商談がいちばん多いのは「${lab(top.s)}」です（${top.n}社のうち${top.d}社）。`, `Most talks come from “${lab(top.s)}” (${top.d} of ${top.n}).`, `洽谈最多的来源是“${lab(top.s)}”（${top.n} 家中 ${top.d} 家）。`, `La mayoría de las negociaciones viene de «${lab(top.s)}» (${top.d} de ${top.n}).`) : "";
    return `<div class="vc25-bs">${btn("iq-new", M("＋ 問い合わせを記録する", "+ Log an inquiry", "＋ 登记询盘", "+ Registrar consulta"))}${V.fn("v83mOpen") ? btn("iq-mail", M("メールから取り込む", "Import from email", "从邮件导入", "Importar de un correo"), { q: 1 }) : ""}${btn("iq-qr", M("問い合わせ用の QR を作る", "Make an inquiry QR", "制作询盘二维码", "Crear QR de consultas"), { q: 1 })}</div>
    <div class="rd-card"><h3>${E(O.length ? M("返事がまだの問い合わせ", "Waiting for your reply", "尚未回复的询盘", "Consultas sin responder") + `（${O.length}）` : M("返事がまだの問い合わせはありません", "No inquiries waiting for your reply", "没有尚未回复的询盘", "No hay consultas sin responder"))}</h3>${O.length ? `<ul class="vc25-iq">${O.map((q) => `<li><div class="vc25-iqn"><b>${nm(q.r)}</b><span class="vc25-iqt">${cntTag(q)}${q.s ? tag(lab(q.s), "bl") : ""}</span></div><div class="vc25-bs">${btn("iq-reply", M("返信する", "Reply", "回复", "Responder"), { a: q.id, lb: M("返信する：", "Reply: ", "回复：", "Responder: ") + q.r.name })}${btn("iq-done", M("済みにする", "Mark as done", "标为完成", "Marcar como hecho"), { q: 1, a: q.id, lb: M("済みにする：", "Mark as done: ", "标为完成：", "Hecho: ") + q.r.name })}</div></li>`).join("")}</ul>` : ""}</div>
    <div class="rd-card"><h3>${E(M("どこから来た相手が、受注になったか", "Which sources turned into orders", "哪些来源带来了订单", "Qué orígenes se convirtieron en pedidos"))}</h3>${T.length ? `<p>${E(best)}</p><table class="vc25-tb vc25-ist"><thead><tr>${th(M("入口", "Source", "来源", "Origen"))}${th(M("相手", "Buyers", "买家", "Compr."))}${th(M("商談", "Talks", "洽谈", "Negoc."))}${th(M("受注", "Orders", "订单", "Pedidos"))}${th(M("失注", "Lost", "丢单", "Perdidos"))}</tr></thead><tbody>${T.map((t) => `<tr><th scope="row"><button type="button" class="vc25-lk" data-vc="iq-src" data-a="${E(t.s)}">${E(lab(t.s))}</button></th><td>${t.n}</td><td>${t.d}</td><td><b>${t.w}</b></td><td>${t.l}</td></tr>`).join("")}</tbody></table>` : `<p class="vc25-none">${E(M("入口を選んだ相手がまだいません。", "No buyers with a source yet.", "还没有选择来源的买家。", "Aún no hay compradores con origen."))}</p>`}</div>
    ${Z.length ? `<div class="rd-card"><h3>${E(M("入口がまだの相手", "Buyers without a source", "尚未选择来源的买家", "Compradores sin origen"))}（${Z.length}）</h3><ul class="vc25-iq">${Z.slice(0, 50).map((r) => `<li><div class="vc25-iqn"><b>${nm(r)}</b></div>${sel("", OPT(["", M("どこから来ましたか", "How did they find you?", "从哪里来的", "¿Cómo le encontraron?")]), "", ` data-iqs="${E(r.key)}" aria-label="${E(M(...FL) + "：" + r.name)}"`)}</li>`).join("")}</ul></div>` : ""}`;
  }
  const SEC = '<section id="vc25iq" class="rd-x vc25" data-noi18n="1" data-zskeep="1" data-noterm=""></section>';
  function paint() { const w = D.getElementById("vc25iq"); if (!w) return; w.setAttribute("data-l", V.lang()); w.innerHTML = html(); }
  // この札を開いている間だけ付ける印（ほかの札の中身を隠す CSS は、この印がある時だけ働く）
  const mark = (on) => { const H = D.documentElement.classList; if (H.contains("vc25-iq") !== on) H.toggle("vc25-iq", on); };
  V.wrap("render", (f0) => function () { V.fresh(); const r = f0.apply(this, arguments); if (V.cur() !== "deal") mark(false); return r; });
  function tab() {
    if (V.cur() !== "deal") return; const t = D.getElementById("b30tabs"); if (!t) return; const on = B.tab === "iq", n = open().length; mark(on); let b = t.querySelector("[data-vc='iq-tab']");
    if (!b) { b = D.createElement("button"); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("data-vc", "iq-tab"); b.setAttribute("data-noi18n", "1"); t.appendChild(b); }
    b.className = "optab" + (on ? " on" : ""); b.setAttribute("aria-selected", String(on)); b.innerHTML = `<i>📨</i><span><b>${E(M("問い合わせ", "Inquiries", "询盘", "Consultas") + (n ? `（${n}）` : ""))}</b></span>`;
    let x = D.getElementById("vc25iq"); if (on) { t.setAttribute("data-vc25", "iq"); if (!x) t.insertAdjacentHTML("afterend", SEC); paint(); } else { t.removeAttribute("data-vc25"); if (x) x.remove(); }
    x = D.getElementById("vc25iqf"); if (x) x.remove();
    if (B.tab === "bx" && B.vcSrc) t.insertAdjacentHTML("afterend", `<div id="vc25iqf" class="rd-x vc25" data-noi18n="1" data-zskeep="1"><div class="vc25-bs"><b>${E(M("入口：", "Source: ", "来源：", "Origen: ") + lab(B.vcSrc))}</b>${btn("iq-all", M("すべての相手を見る", "Show all buyers", "查看全部买家", "Ver todos"), { q: 1 })}</div></div>`);
  }
  V.wrap("b30DealTabs", (f0) => function () { try { if (V.cur() === "deal" && live().length) tidy(); } catch (e) { V.err("iqTidy", e); } const r = f0.apply(this, arguments); try { tab(); } catch (e) { V.err("iqTab", e); } return r; });
  V.wrap("b30Filter", (f0) => function () { const L = f0.apply(this, arguments); try { return B.vcSrc ? L.filter((r) => src(r).v === B.vcSrc) : L; } catch (e) { return L; } });
  const refresh = () => { try { tab(); } catch (e) { V.err("iqRef", e); } };

  /* ───── AI商社マンに渡す（入口ごとの数・返事がまだの問い合わせ） ───── */
  V.wrap("b30Ctx", (f0) => function () {
    const s = f0.apply(this, arguments); try { const R = rows(), T = table(R), O = open(R), z = R.filter((r) => !src(r).v).length; if (!T.length && !O.length) return s;
      return s + "\n【問い合わせの入口ごとの数】" + (T.map((t) => `${t.s}：相手${t.n}・商談${t.d}・受注${t.w}・失注${t.l}`).join("／") || "なし") + (z ? `／入口が未記入 ${z}社` : "") + (O.length ? "\n【返事がまだの問い合わせ】" + O.slice(0, 5).map((q) => `${q.r.name}（${q.s || "入口は未記入"}・返信の期限 ${V.ymd(q.due)}）`).join("／") : ""); } catch (e) { V.err("iqCtx", e); return s; }
  });

  /* ───── 押した時 ───── */
  A["iq-tab"] = () => W.b30Tab("iq"); A["iq-x"] = () => { keepMail(); V.close(); }; A["iq-new"] = newSheet; A["iq-save"] = save; A["iq-mail"] = () => W.v83mOpen(); A["iq-qr"] = qrSheet; A["iq-png"] = png; A["iq-print"] = () => { keepMail(); V.print(sheetHtml(), "vc25-doc"); };
  A["iq-done"] = done; A["iq-reply"] = (id) => { const q = V.get("iq", id); if (q) W.b30Dm(q.bk); }; A["iq-src"] = (s) => { B.vcSrc = s; W.b30Tab("bx"); }; A["iq-all"] = () => { B.vcSrc = ""; W.b30Tab("bx"); };
  D.addEventListener("input", (e) => { const t = e.target; if (t && (t.id === "vc25qm" || t.id === "vc25qs")) draw(); });
  D.addEventListener("change", (e) => {
    const t = e.target, k = t && t.getAttribute && t.getAttribute("data-iqs"); if (!k) return;
    try { if (t.value) { const r = W.b30Find(k), p = { [F]: t.value }; if (V.fn("b30Hist")) W.b30Hist(k, (r && r.x) || {}, p, {}); W.v30Put("bx", k, p); refresh(); } } catch (x) { V.err("iqSet", x); }
  });
  // ほかの端末の記録が届いた時：打ちかけの間は描き直さない
  try { V33.onChange = V33.onChange || []; V33.onChange.push((s) => { if (s !== "sync" || !D.getElementById("b30tabs") || D.getElementById("v33sheet")) return; const a = D.activeElement; if (a && a.closest && a.closest("#vc25iq") && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return; refresh(); }); } catch (e) { V.err("iqChange", e); } // eslint-disable-line no-undef
  V.IQ = { S, F, src, norm, auto, open, live, replied, tidy, table, add, done, rows, biz, cfgId, tagOf, mailTo, paint, go, best: () => table(rows())[0] || null };
})();
