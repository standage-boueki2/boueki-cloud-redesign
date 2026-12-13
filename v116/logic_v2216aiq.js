/* ═══ 22.16 aiq（AI の答えの中身）第25回 UAT：P2-国・a／P2-数／U ═══
   土台・前の層は書き換えず、前の関数を控えてから包む。最上位 window.V116AIQ。印 __v116aiq。
   ・P2-国・a 「この商品はどの国に売れますか？」の候補3か国（22.13 ai の V113AI.ctyAnswer）から、
       この商品を登録・輸入できない国（22.07 cty の V107CTY.blockOf＝中古車のハンドル位置・年式・輸出禁止の決まり）、
       開拓しない国（V107CTY.banOf）、候補の行の中で自分が「この商品は〜できません／売れません」と書いている国を外し、
       外した理由を出どころ（名前・URL・確かめた日）つきで1行。
       原因：22.13 ai の plan() は保存済みの分析が無い商品で ctyAnalyzeLocal の点の順をそのまま使い、
       22.07 cty の「輸入できない国を推奨から外す」（ctyStore の包み・保存済みの top だけ）を通っていなかった（中古車アクアの1位 UAE）。
       直し：答えを作り直すときだけ ctyStore・ctyAnalyzeLocal を一時的に差し替え（外す国を後ろへ・top から外す）、V113AI.ctyAnswer をもう一度呼ぶ。何も保存しない。
       自由入力の AI の答え：頼みに「この商品を売れない・入れられない国」を数行。答えがその国を候補・おすすめとして書いたら、頭に1行で知らせる。
   ・P2-数 自由入力の AI の答えの数（数量・送料）を1つの前提にそろえる。
       前提＝この案件（D.ship：数量・単価・国・条件）と、アプリの運賃の第一根拠（fwdFindRate・fwdQuoteCalc＝LCL は最低1m³）。
       頼みに【数の前提】を数行。答えの後で、表の数量が前提とちがえば前提に直し（同じ行の「数量×単価」の金額も直す）、
       本文の数量がちがえば「（前提は 〇〇）」、前提とちがう計算の送料には「（別の計算）」の札。頭に「前提：」の1行。
   切り替え：V116AIQ.sw = false で全部外す。V116AIQ.opt.cty（候補3か国）・ctyAi（自由入力の国）・num（数）・fix（表の数を直す）・pre（頼みの数行）= false で1つずつ。 */
(function () {
  "use strict";
  const W = window;
  if (W.__v116aiq) return;
  W.__v116aiq = 1;
  const V = (W.V116AIQ = {
    v: "22.16 aiq", sw: true,
    opt: { cty: true, ctyAi: true, num: true, fix: true, pre: true },
    err: null, errs: [],
    n: { cty: 0, ctyOut: 0, ask: 0, askPre: 0, askBan: 0, post: 0, postLate: 0, preLine: 0, qtyFix: 0, qtyTag: 0, shipTag: 0, banNote: 0, brainWrap: 0 },
    chat: null, last: null, lastAudit: null
  });
  function err(k, e) { try { const s = k + ": " + String((e && e.message) || e).slice(0, 160); V.err = s; V.errs.push(s); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } }
  V.e = err;
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  function lang() { try { if (typeof W.v98mLang === "function") return W.v98mLang() || "ja"; } catch (e) { /* 無い版 */ } return "ja"; }
  function M(ja, en, zh, es) { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; }
  function F(s, o) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : "")); }
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  V.M = M; V.F = F; V.E = E;
  const D0 = () => { try { return (typeof D !== "undefined" && D) ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef

  /* ════════════ 出どころ（名前・URL・確かめた日） ════════════ */
  // 確かめた日：rta（右ハンドル車は classical plate を除き登録できない）と kra（右ハンドル車だけ・初度登録から8年未満）は
  // 22.16 aiq が 2026-12-12 にページを読んで確かめた。ほか（meti は 2026-12-12 に 403 で読めず）は土台の V56TARIFF_CHECKED の日。
  const CHK = { rta: "2026-12-12", kra: "2026-12-12" };
  function chkDate(k) {
    if (CHK[k]) return CHK[k];
    try { const m = String(typeof V56TARIFF_CHECKED !== "undefined" ? V56TARIFF_CHECKED : "").match(/\d{4}-\d{2}-\d{2}/); return m ? m[0] : ""; } catch (e) { return ""; } // eslint-disable-line no-undef
  }
  V.CHK = CHK;
  function srcOf(key) {
    try { if (typeof V56TARIFF_SRC !== "undefined" && V56TARIFF_SRC && V56TARIFF_SRC[key]) { const s = V56TARIFF_SRC[key]; return { k: key, name: String(s[0] || ""), url: String(s[1] || ""), date: chkDate(key) }; } } catch (e) { /* 無い版 */ } // eslint-disable-line no-undef
    return null;
  }
  V.srcOf = srcOf;

  /* ════════════ 売れない・入れられない国 ════════════ */
  const NEG = /(輸入|登録|販売|通関|輸出|持ち込み|流通)(が|は|も)?(でき(ません|ない)|禁止|認められ(ていない|ません))|売れ(ません|ない)|輸入禁止|販売禁止|禁輸|cannot be (registered|imported|sold)|prohibited|banned/i;
  const SELF = /(この|当該|本)(商品|車両|製品|品目|車)|this (product|vehicle|item)/i;
  const firstSent = (t) => { const s = String(t || "").replace(/\s+/g, " ").trim(); const m = s.match(/^[^。]*。/); return m ? m[0] : s.slice(0, 120); };
  // 決まりの文の1文目から、出どころの名前（下の「出どころ」の行に出す）だけを除く
  const dropSrc = (t) => String(t || "").replace(/：ドバイ道路交通局\s*RTA/g, "").replace(/（KRA）|（ドバイ道路交通局\s*RTA）/g, "").replace(/（KRA・/g, "（").replace(/：JETRO/g, "");
  // 英・中・西のときは、土台の訳（I18N.dict）があれば使う
  function trTxt(t) { try { const l = lang(); if (l !== "ja" && typeof I18N !== "undefined" && I18N && I18N.dict && I18N.dict[l] && I18N.dict[l][t]) return String(I18N.dict[l][t]); } catch (e) { /* 訳なし */ } return ""; } // eslint-disable-line no-undef
  // 1つの国が「売れない・入れられない」か（理由と出どころ）。無ければ null
  function blockedOf(c, facts, per) {
    try {
      const C = W.V107CTY;
      if (C && typeof C.banOf === "function" && C.banOf(c)) return { c, k: "ban", why: M("開拓しない国（会社の方針）", "On your company's “do not pursue” list", "公司方针中“不开拓的国家”", "País que su empresa no trabaja"), src: null };
      const cd = C && typeof C.blockOf === "function" ? C.blockOf(c) : null;
      if (cd && Array.isArray(cd.items)) {
        const it = cd.items.find((x) => x && x.lvl === "ng");
        if (it) { const tr = trTxt(it.txt); return { c, k: "block", why: tr ? (tr.match(/^[^.。]*[.。]/) || [tr])[0] : dropSrc(firstSent(it.txt)), full: String(it.txt || ""), src: srcOf(it.src) }; }
      }
      // 候補の行の中で、この商品について自分で否定している文（例「この車両は右ハンドルのため、UAEの中では売れません」）
      const texts = [facts && facts.warn, per && per.why, per && per.risk].filter(Boolean).map(String);
      for (const t of texts) {
        const ss = t.split(/(?<=[。.!?])\s*/);
        const hit = ss.find((s) => SELF.test(s) && NEG.test(s) && !/見込み|合います|当たりません|対象外ではありません|問題ありません/.test(s));
        if (hit) return { c, k: "self", why: hit.trim(), src: null };
      }
    } catch (e) { err("blocked", e); }
    return null;
  }
  V.blockedOf = blockedOf;
  // いまの商品で、売れない・入れられない国の一覧（候補の計算・規制の表・進出希望国から）
  function bannedNow() {
    const out = [];
    try {
      const X = W.V113AI;
      const P = X && typeof X.plan === "function" ? X.plan() : null;
      const seen = new Set();
      const add = (c, f, per) => { if (!c || seen.has(c)) return; seen.add(c); const b = blockedOf(c, f, per); if (b) out.push(b); };
      if (P && Array.isArray(P.rec)) P.rec.forEach((r) => r && add(r.c, r.facts, P.ai && P.ai.per && P.ai.per[r.c]));
      const d = D0();
      if (d && d.regs) Object.keys(d.regs).forEach((c) => add(c, d.regs[c], null));
    } catch (e) { err("banned", e); }
    return out;
  }
  V.bannedNow = bannedNow;

  function outLine(b) {
    const s = b.src;
    const why = String(b.why || "").replace(/。$/, "");
    let h = `<li data-v116aiq-c="${E(b.c)}"><b>${E(b.c)}</b>${E(M("：", ": ", "：", ": "))}${E(why)}`;
    if (s && s.url && /^https:\/\//.test(s.url)) h += `${E(M("（出どころ：", " (source: ", "（来源：", " (fuente: "))}<a href="${E(s.url)}" target="_blank" rel="noopener noreferrer">${E(s.name)}</a>${s.date ? E(F(M("・{d} に確認", ", checked {d}", "・{d} 确认", ", verificado {d}"), { d: s.date })) : ""}${E(M("）", ")", "）", ")"))}`;
    else if (b.k === "self") h += E(M("（この候補の行の規制の要点に書かれている）", " (stated in this country's rule summary)", "（该候选的法规要点中写明）", " (indicado en el resumen de normas)"));
    return h + "</li>";
  }

  /* ════════════ P2-国・a 候補3か国の作り直し ════════════ */
  function ctyFix(r) {
    try {
      if (!on("cty") || !r || typeof r !== "object" || !r.v113cty || typeof r.a !== "string" || r.a.indexOf("data-v116aiq") >= 0) return r;
      const X = W.V113AI;
      if (!X || typeof X.plan !== "function" || typeof X.ctyAnswer !== "function") return r;
      const P = X.plan();
      if (!P || !Array.isArray(P.rec)) return r;
      const bad = [];
      P.rec.forEach((x) => { if (!x || !x.c) return; const b = blockedOf(x.c, x.facts, P.ai && P.ai.per && P.ai.per[x.c]); if (b) bad.push(b); });
      // 候補の上の3か国（今の答え）に当たる国があるときだけ作り直す
      const top = (X.last && Array.isArray(X.last.top)) ? X.last.top : P.top;
      const hit = bad.filter((b) => top.indexOf(b.c) >= 0);
      V.n.cty++;
      if (!hit.length) return r;
      const out = new Set(bad.map((b) => b.c));
      const keep = (c) => !out.has(c);
      const cs0 = W.ctyStore, an0 = W.ctyAnalyzeLocal;
      let r2 = null;
      try {
        if (typeof cs0 === "function") {
          W.ctyStore = function () {
            const s = cs0.apply(this, arguments);
            if (!s || typeof s !== "object") return s;
            const c = Object.assign({}, s);
            if (Array.isArray(s.top)) c.top = s.top.filter(keep);
            if (Array.isArray(s.rec)) c.rec = s.rec.filter((x) => x && keep(x.c)).concat(s.rec.filter((x) => x && !keep(x.c)));
            return c;
          };
        }
        if (typeof an0 === "function") {
          W.ctyAnalyzeLocal = function () {
            const L = an0.apply(this, arguments);
            return Array.isArray(L) ? L.filter((x) => x && keep(x.c)).concat(L.filter((x) => x && !keep(x.c))) : L;
          };
        }
        r2 = X.ctyAnswer();
      } finally {
        if (typeof cs0 === "function") W.ctyStore = cs0;
        if (typeof an0 === "function") W.ctyAnalyzeLocal = an0;
      }
      if (!r2 || typeof r2.a !== "string") return r;
      // 外した国が残っていないこと（候補が3つに満たないとき、外した国が後ろから入ることがある）→ 行ごと消す
      let a = r2.a;
      try {
        const tp = document.createElement("template");
        tp.innerHTML = a;
        const ol = tp.content.querySelector(".v113ai-ol");
        const kept = [];
        if (ol) [...ol.children].forEach((li) => { const b = li.querySelector(".v113ai-c b"); const c = b ? b.textContent.trim() : ""; if (c && out.has(c)) li.remove(); else if (c) kept.push(c); });
        const ok = tp.content.querySelector("[data-v113ai-ok]");
        if (ok && kept.length) { ok.setAttribute("data-v113ai-ok", kept.join("|")); ok.textContent = F(M("この{n}か国で確定", "Confirm these {n} countries", "确定这{n}个国家", "Confirmar estos {n} países"), { n: kept.length }); }
        const h = tp.content.querySelector(".v113ai-h");
        if (h) h.textContent = String(h.textContent).replace(/次の\s*\d+\s*か国/, "次の" + kept.length + "か国").replace(/the top \d+/, "the top " + kept.length).replace(/以下\d+国/, "以下" + kept.length + "国").replace(/los \d+ mejores/, "los " + kept.length + " mejores");
        const box = document.createElement("div");
        box.className = "v116aiq-out";
        box.setAttribute("data-v116aiq", "out");
        box.setAttribute("data-noi18n", "1");
        box.setAttribute("data-noterm", "1");
        box.innerHTML = `<p class="v116aiq-oh">${E(M("候補から外した国（この商品は売れない・入れられない）", "Removed from the candidates (this product cannot be sold or imported there)", "已从候选中排除的国家（本商品无法销售或进口）", "Excluidos de los candidatos (no se puede vender ni importar)"))}</p><ul class="v116aiq-ol">${hit.map(outLine).join("")}</ul>`;
        if (ol && ol.parentNode) ol.parentNode.insertBefore(box, ol.nextSibling);
        else tp.content.appendChild(box);
        a = tp.innerHTML;
        V.last = { kept, out: hit.map((b) => b.c), at: Date.now() };
      } catch (e) { err("ctyDom", e); }
      V.n.ctyOut++;
      r2.a = a;
      return r2;
    } catch (e) { err("ctyFix", e); return r; }
  }
  V.ctyFix = ctyFix;

  /* ════════════ P2-数 前提（この案件・運賃の第一根拠） ════════════ */
  const num = (s) => { const m = String(s == null ? "" : s).replace(/[,，]/g, "").match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  V.num = num;
  const DIM = /(\d+(?:\.\d+)?)\s*[×xX*]\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*(\d+(?:\.\d+)?)/;
  // 外装（カートン）1箱の容積 m³ と入り数。{ m3, pack } か null
  function carton(d, sku) {
    try {
      const cols = Array.isArray(d.dimCols) ? d.dimCols.map(String) : [], rows = Array.isArray(d.dimRows) ? d.dimRows : [];
      const vol = (t) => { const m = String(t || "").match(DIM); return m ? (+m[1]) * (+m[2]) * (+m[3]) / 1e9 : null; };
      const ci = cols.findIndex((c) => /外装/.test(c) && /W×D×H|寸法|W\*D\*H/i.test(c));
      if (ci >= 0) {
        const k = String(sku || d.sku || "").split(" ")[0];
        const row = rows.find((r) => Array.isArray(r) && k && String(r[0]).indexOf(k) >= 0) || null;
        if (row) {
          const pi = cols.findIndex((c) => /内箱|入数|入り数/.test(c));
          const pm = pi >= 0 ? String(row[pi] || "").match(/(\d+)/) : null;
          const m3 = vol(row[ci]);
          if (m3) return { m3, pack: pm ? +pm[1] : null };
        }
      }
      // 「外装カートン(20本)」のような行
      const row2 = rows.find((r) => Array.isArray(r) && /外装|カートン|ケース/.test(String(r[0])) && r.some((x) => DIM.test(String(x))));
      if (row2) {
        const m3 = vol(row2.find((x) => DIM.test(String(x))));
        const pm = String(row2[0]).match(/(\d+)\s*(本|個|袋|枚|入|台|点|足|着|セット)/);
        if (m3) return { m3, pack: pm ? +pm[1] : null };
      }
    } catch (e) { err("m3", e); }
    return null;
  }
  function yen(n) { return "¥" + Math.round(n).toLocaleString("en-US"); }
  function premise() {
    const d = D0();
    if (!d) return null;
    const S = d.ship || null;
    const P = { unit: String(d.unit || ""), item: String(d.item || "") };
    if (S && S.qty) {
      const m = String(S.qty).match(/(\d{1,3}(?:,\d{3})+|\d+)\s*([^\d\s（(・,、/／]{1,4})/);
      if (m) { P.n = num(m[1]); P.u = m[2]; if (!P.unit) P.unit = m[2]; }
      const c = String(S.qty).match(/(\d+)\s*(カートン|箱|ケース|ctn|cartons?)/i);
      if (c) P.ctn = +c[1];
      P.no = String(S.no || ""); P.cty = String(S.country || ""); P.term = String(S.term || "");
      P.upTxt = String(S.unitPrice || ""); P.up = num(S.unitPrice); P.sym = /US\$|USD|\$/.test(P.upTxt) ? "US$" : /¥|円/.test(P.upTxt) ? "¥" : /€/.test(P.upTxt) ? "€" : "";
      P.totalTxt = String(S.total || "");
      P.fict = false;
      try { const f = G("v56shipFict"); if (f && f(S)) P.fict = true; } catch (e) { /* 無い版 */ }
    }
    // 運賃の第一根拠（アプリと同じ：fwdFindRate・fwdQuoteCalc〔LCL は最低1m³〕）
    try {
      const pod = (typeof FWD_POD !== "undefined" && FWD_POD && P.cty && FWD_POD[P.cty]) || P.cty; // eslint-disable-line no-undef
      const fr = G("fwdFindRate"), fq = G("fwdQuoteCalc");
      if (pod && fr && fq) {
        const r = fr(pod);
        if (r && !/COURIER/i.test(String(r.mode || ""))) {
          const ct = carton(d);
          const nCtn = P.ctn || (ct && ct.pack && P.n ? Math.ceil(P.n / ct.pack) : null);
          const vol = ct && nCtn ? Math.round(ct.m3 * nCtn * 100) / 100 : null;
          const q = fq(r, vol || 1);
          P.ship = { mode: String(r.mode || ""), lane: String(r.pol || "") + "→" + String(r.pod || ""), rate: +r.price || 0, cur: String(r.cur || "¥"), unit: String(r.unit || ""), vol, cbm: Math.max(1, vol || 1), freight: q.freight, thc: q.thc || 0, doc: q.doc || 0, total: q.total, tt: r.tt, co: String(r.co || "") };
        }
      }
    } catch (e) { err("ship", e); }
    return (P.n || P.ship || P.unit) ? P : null;
  }
  V.premise = premise;
  function preText(P, base) {
    const a = [];
    if (!P.n && base) a.push(F(M("数量 {n}{u}（本文の数）", "quantity {n} {u} (as in the text)", "数量 {n}{u}（正文的数字）", "cantidad {n} {u} (la del texto)"), { n: base.toLocaleString("en-US"), u: P.u || P.unit }));
    if (P.n && P.fict) a.push(M("見本の案件", "sample deal", "示例案件", "operación de ejemplo"));
    if (P.n) a.push(F(M("{c}・{n}{u}", "{c}, {n} {u}", "{c}・{n}{u}", "{c}, {n} {u}"), { c: P.cty || "", n: P.n.toLocaleString("en-US"), u: P.u || P.unit }).replace(/^・|^, /, ""));
    if (P.up) a.push(F(M("単価 {s}{v}", "unit price {s}{v}", "单价 {s}{v}", "precio unitario {s}{v}"), { s: P.sym, v: P.up.toFixed(2) }));
    if (P.ship && /LCL/i.test(P.ship.mode)) {
      const r = P.ship.cur + P.ship.rate.toLocaleString("en-US"), f = yen(P.ship.freight);
      a.push(P.ship.vol != null && P.ship.vol < 1
        ? F(M("海上運賃 {f}（LCL 最低1m³）", "ocean freight {f} (LCL, 1 m³ minimum)", "海运费 {f}（LCL 最低 1m³）", "flete {f} (LCL, mínimo 1 m³)"), { f })
        : F(M("海上運賃 {f}（LCL {r}/m³×{c}m³）", "ocean freight {f} (LCL {r}/m³ × {c} m³)", "海运费 {f}（LCL {r}/m³×{c}m³）", "flete {f} (LCL {r}/m³ × {c} m³)"), { f, r, c: P.ship.cbm }));
    }
    else if (P.ship) a.push(F(M("運賃 {m} {f}", "freight {m} {f}", "运费 {m} {f}", "flete {m} {f}"), { m: P.ship.mode, f: yen(P.ship.freight) }));
    return a.filter(Boolean).join(M("／", " / ", "／", " / "));
  }
  V.preText = preText;
  // 頼みに足す数行（日本語：AI への指示）
  function preCtx(P, bans) {
    const L = [];
    if (P) {
      L.push("【数の前提（この答えの数量・単価・金額・送料は、この1つの前提にそろえる）】");
      if (P.n) L.push("・数量：" + P.n.toLocaleString("en-US") + (P.u || P.unit) + (P.no ? "（案件 " + P.no + (P.cty ? "・" + P.cty : "") + "）" : "") + "。本文・表・まとめで同じ数を使う。MOQ・価格表の帯・取引の傾向・テスターの数は、数量の前提にしない。");
      if (P.up) L.push("・単価：" + P.sym + P.up.toFixed(2) + "（合計は 単価×数量 で計算する）。");
      if (P.ship && /LCL/i.test(P.ship.mode)) L.push("・海上運賃：" + P.ship.lane + " LCL " + P.ship.cur + P.ship.rate.toLocaleString("en-US") + "/m³" + (P.ship.co ? "（" + P.ship.co + "）" : "") + "×" + P.ship.cbm + "m³" + (P.ship.vol ? "（容積 " + P.ship.vol + "m³・最低1m³）" : "（最低1m³）") + "＝" + yen(P.ship.freight) + "。THC " + yen(P.ship.thc) + "・書類費 " + yen(P.ship.doc) + "。送料の合計はこの1つで書く。ほかの会社・ほかの送り方の料金を書くときは、その金額の前に「（別の計算）」と書き、合計には使わない。当てはまらない料金（小さな荷物の宅配便など）は書かない。");
      else if (P.ship) L.push("・運賃：" + P.ship.lane + " " + P.ship.mode + " " + yen(P.ship.freight) + "。送料の合計はこの1つで書く。");
      L.push("・前提とちがう数を書くときは、その数の前に「（別の計算）」と書く。答えの最初に「前提：」で始まる1行を書かない（アプリが前提の1行を出す）。");
    }
    if (bans && bans.length) {
      L.push("【この商品を売れない・入れられない国（候補・おすすめ・1位に入れない）】");
      bans.slice(0, 6).forEach((b) => L.push("・" + b.c + "：" + String(b.why || "").replace(/\s+/g, " ").slice(0, 120) + (b.src && b.src.name ? "（出どころ：" + b.src.name + "）" : "")));
      L.push("・上の国は、売り先の候補として書かない。書くときは「売れない理由」と一緒に書く。");
    }
    return L.join("\n");
  }
  V.preCtx = preCtx;

  /* ════════════ 答えの数の突き合わせ（HTML の文字だけを触る） ════════════ */
  const SKIP_SEL = ".v92ai-price,.v92ai-duty,.v92ai-note,.v73trsrc,.v33refs,.v33ref,.ci,.v113ai-cty,.v113ai-swl,.v116aiq-pre,.v116aiq-ban,.v116aiq-out,[data-v92ai-more]";
  const MONEY = /(?:US\$|USD\s?|\$|¥|￥|€)\s?(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)(?:\s?(?:〜|～|-|–)\s?(?:US\$|USD\s?|\$|¥|￥|€)?\s?(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?))?|(\d{1,3}(?:,\d{3})+|\d+)\s?円/g;
  const SHIPW = /送料|運賃|輸送費|物流費|フレート|freight|shipping|宅配|クーリエ|COURIER|EMS|航空便|船便|LCL|FCL|海上/i;
  const DISMISS = /当てはめられ|当てはま(り|ら)ない|当てはまりません|使えません|使いません|対象外|含めません|含みません|関係ありません/;
  const QBEFORE = /(MOQ|最低|最小|最少|ロット|テスター|サンプル|見本|追加|例えば|たとえば|例：|過去|前回|累計|在庫|1箱|１箱|あたり|毎|各|帯|〜|～|-)\s*[^\d]{0,4}$/;
  const QAFTER = /^\s*(入り|入|〜|～|以上|以下|未満|から|まで|ずつ|ごと|あたり|\/|ケース|箱|の帯|帯|以内)/;
  function lines(root) {
    // 文字の「行」（br・ブロックで区切る）と表の行（tr）に分ける
    const out = [];
    let cur = null;
    const flush = () => { if (cur && cur.nodes.length) out.push(cur); cur = null; };
    const BLOCK = /^(P|DIV|LI|UL|OL|TABLE|THEAD|TBODY|TR|H\d|DETAILS|SUMMARY|SECTION|BLOCKQUOTE)$/;
    // 表のマス（td・th）の境目には「 ¦ 」を入れて読む（マスの数がつながって別の数に見えないように）。文字は変えない
    const walk = (n, tr, cell) => {
      if (n.nodeType === 3) { if (!cur || cur.tr !== tr) { flush(); cur = { nodes: [], cells: [], tr }; } cur.nodes.push(n); cur.cells.push(cell); return; }
      if (n.nodeType !== 1) return;
      if (n.matches && n.matches(SKIP_SEL)) { flush(); return; }
      if (n.tagName === "BR") { flush(); return; }
      const isTr = n.tagName === "TR";
      const blk = BLOCK.test(n.tagName);
      if (blk) flush();
      const c2 = (n.tagName === "TD" || n.tagName === "TH") ? n : cell;
      for (const ch of [...n.childNodes]) walk(ch, isTr ? n : tr, c2);
      if (blk) flush();
    };
    for (const ch of [...root.childNodes]) walk(ch, null, null);
    flush();
    out.forEach(relayout);
    return out;
  }
  // ノードの文字を変えた後に、行の文字と位置を読み直す
  function relayout(l) {
    let t = "";
    l.offs = l.nodes.map((x, i) => { if (i && l.cells[i] !== l.cells[i - 1]) t += " ¦ "; const o = t.length; t += x.nodeValue; return o; });
    l.text = t;
  }
  V.lines = lines;
  function qtyRe(u) { const uu = String(u || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); return uu ? new RegExp("(\\d{1,3}(?:,\\d{3})+|\\d+)\\s*" + uu + "(?!入)", "g") : null; }
  function qtyHits(text, u) {
    const re = qtyRe(u); if (!re) return [];
    const out = [];
    let m;
    re.lastIndex = 0;
    while ((m = re.exec(text))) {
      const b = text.slice(Math.max(0, m.index - 12), m.index), a = text.slice(m.index + m[0].length, m.index + m[0].length + 6);
      if (/[\d.,]$/.test(text.slice(0, m.index))) continue;
      const ex = QBEFORE.test(b) || QAFTER.test(a) || /（前提は|（別の計算）/.test(a);
      out.push({ n: num(m[1]), s: m[0], i: m.index, ex });
    }
    return out;
  }
  function moneyHits(text) {
    const out = [];
    let m;
    MONEY.lastIndex = 0;
    while ((m = MONEY.exec(text))) {
      const a = num(m[1] != null ? m[1] : m[3]), b = m[2] != null ? num(m[2]) : null;
      const sym = /US\$|USD|\$/.test(m[0]) ? "$" : /€/.test(m[0]) ? "€" : "¥";
      const after = text.slice(m.index + m[0].length, m.index + m[0].length + 4);
      out.push({ a, b, s: m[0], i: m.index, sym, per: /^\s*\/\s*(m³|m3|kg|本|箱|CBM)/i.test(after) });
    }
    return out;
  }
  const near = (x, y, tol) => isFinite(x) && isFinite(y) && Math.abs(x - y) <= Math.max(tol || 0.5, Math.abs(y) * 0.01);
  function fmtLike(s, v) { const sym = (String(s).match(/^(US\$|USD\s?|\$|¥|￥|€)\s?/) || [""])[0]; const dec = /\.\d{2}\b/.test(s) ? 2 : 0; return sym + v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (/円$/.test(s) ? "円" : ""); }
  // 1つのテキストノードの中で、文字列 s（行の位置 gi から）を置き換える（2つのノードにまたがるときは何もしない）
  function replIn(l, gi, s, rep) {
    for (let i = 0; i < l.nodes.length; i++) {
      const n = l.nodes[i], off = l.offs[i], t = n.nodeValue, L = t.length;
      if (gi >= off && gi + s.length <= off + L) { const k = gi - off; if (t.substr(k, s.length) === s) { n.nodeValue = t.slice(0, k) + rep + t.slice(k + s.length); return true; } return false; }
    }
    return false;
  }
  // 札は、数の終わりの位置に足す（数が点線の印〈v84cf-num〉などで別のノードに分かれていても付く）
  function tagAfter(l, gi, s, tag) {
    const pos = gi + s.length;
    if (l.text.slice(gi, pos) !== s) return false;
    for (let i = 0; i < l.nodes.length; i++) {
      const n = l.nodes[i], off = l.offs[i], L = n.nodeValue.length;
      if (pos > off && pos <= off + L) {
        const nx = l.nodes[i + 1];
        if (pos === off + L && nx && l.offs[i + 1] === pos && l.cells[i + 1] === l.cells[i] && n.parentNode !== nx.parentNode && n.parentNode && n.parentNode.parentNode === nx.parentNode) { nx.nodeValue = tag + nx.nodeValue; return true; }
        const k = pos - off;
        n.nodeValue = n.nodeValue.slice(0, k) + tag + n.nodeValue.slice(k);
        return true;
      }
    }
    return false;
  }
  // 答えの HTML の数を前提とそろえる。戻り値 { html, info }
  function fixNums(html, P) {
    const info = { qty: [], qtyFix: [], qtyTag: [], shipTag: [], shipOk: [], hasNums: false };
    if (!P || typeof html !== "string" || !html) return { html, info };
    const tp = document.createElement("template");
    tp.innerHTML = html;
    const L = lines(tp.content);
    const u = P.u || P.unit;
    const okShip = [];
    if (P.ship) okShip.push(P.ship.rate, P.ship.freight, P.ship.thc, P.ship.doc, P.ship.total, P.ship.thc + P.ship.doc, P.ship.freight + P.ship.thc + P.ship.doc);
    const bodyQ = [];
    L.forEach((l) => { if (!l.tr) qtyHits(l.text, u).forEach((h) => { if (!h.ex) bodyQ.push(h.n); }); });
    const base = P.n || (bodyQ.length ? bodyQ[0] : null);
    info.base = base;
    // 後ろから（同じ行の中の位置がずれないように）
    L.forEach((l) => {
      const hits = qtyHits(l.text, u);
      if (hits.length) info.hasNums = true;
      hits.forEach((h) => info.qty.push(h.n));
      if (base && on("num")) {
        // 1個（1本・1袋）は「1個あたり」の値段の書き方なので、数量の食い違いとして見ない
        hits.filter((h) => !h.ex && h.n !== 1 && !near(h.n, base, 0)).reverse().forEach((h) => {
          // 表の行で、その数量×単価の金額が同じ行にあるとき（数量で計算した行）だけ、数量と金額を前提に直す。ほかは札だけ
          const up = P.up || null;
          const rowMoney = l.tr && up ? moneyHits(l.text).filter((mm) => mm.b == null && near(mm.a, h.n * up, 0.5)) : [];
          if (l.tr && on("fix") && rowMoney.length) {
            const rep = (h.s.match(/^\d{1,3}(?:,\d{3})+/) ? base.toLocaleString("en-US") : String(base)) + h.s.replace(/^[\d,]+/, "");
            if (replIn(l, h.i, h.s, rep)) {
              info.qtyFix.push([h.n, base]); V.n.qtyFix++;
              l.tr.querySelectorAll("td,th").forEach((td) => {
                const tw = document.createTreeWalker(td, NodeFilter.SHOW_TEXT);
                let tn;
                while ((tn = tw.nextNode())) {
                  const ms = moneyHits(tn.nodeValue).reverse();
                  ms.forEach((mm) => { if (mm.b == null && near(mm.a, h.n * up, 0.5)) { const nv = fmtLike(mm.s, Math.round(base * up * 100) / 100); tn.nodeValue = tn.nodeValue.slice(0, mm.i) + nv + tn.nodeValue.slice(mm.i + mm.s.length); } });
                }
              });
            }
          } else {
            const tag = F(M("（前提は{n}{u}）", " (premise: {n} {u})", "（前提为{n}{u}）", " (premisa: {n} {u})"), { n: base.toLocaleString("en-US"), u });
            if (tagAfter(l, h.i, h.s, tag)) { info.qtyTag.push(h.n); V.n.qtyTag++; }
          }
        });
      }
      relayout(l);
      // 送料：前提とちがう計算の金額に札（当てはめないと書いてある行は除く）
      if (P.ship && on("num") && SHIPW.test(l.text) && !DISMISS.test(l.text)) {
        const ms = moneyHits(l.text);
        if (ms.length) info.hasNums = true;
        ms.slice().reverse().forEach((mm) => {
          if (mm.sym !== "¥") return; // 外貨の金額（商品代）は送料の札の対象にしない
          const ok = okShip.some((v) => near(mm.a, v, 1)) && (mm.b == null || okShip.some((v) => near(mm.b, v, 1)));
          if (ok) { info.shipOk.push(mm.s); return; }
          if (/（別の計算）|\(different basis\)|（不同算法）|\(otro cálculo\)/.test(l.text.slice(mm.i + mm.s.length, mm.i + mm.s.length + 16)) || /（別の計算）\s*$/.test(l.text.slice(Math.max(0, mm.i - 8), mm.i))) return;
          const tag = M("（別の計算）", " (different basis)", "（不同算法）", " (otro cálculo)");
          // 「/m³」などの単位の後ろに付ける
          const after = l.text.slice(mm.i + mm.s.length).match(/^\s*\/\s*(m³|m3|kg|本|箱|CBM)/i);
          const s2 = after ? mm.s + after[0] : mm.s;
          if (tagAfter(l, mm.i, s2, tag)) { info.shipTag.push(mm.s); V.n.shipTag++; }
        });
      }
    });
    return { html: tp.innerHTML, info };
  }
  V.fixNums = fixNums;
  function preLine(P, info) {
    const t = preText(P, info.qtyFix.length || info.qtyTag.length ? info.base : null);
    if (!t) return "";
    const more = [];
    if (info.qtyFix.length) more.push(F(M("表の {a} を {b} に直しました", "table {a} changed to {b}", "表中 {a} 已改为 {b}", "tabla: {a} cambiado a {b}"), { a: [...new Set(info.qtyFix.map((x) => x[0]))].join("・"), b: P.n || info.qtyFix[0][1] }));
    if (info.shipTag.length || info.qtyTag.length) more.push(M("ちがう数に札", "other figures tagged", "不同数字已加注", "otras cifras marcadas"));
    V.n.preLine++;
    return `<p class="v116aiq-pre" data-v116aiq="pre" data-noi18n="1" data-noterm="1"><b>${E(M("前提：", "Premise: ", "前提：", "Premisa: "))}</b>${E(t)}${more.length ? `<span class="v116aiq-pm">${E(M("（", " (", "（", " ("))}${E(more.join(M("・", "; ", "・", "; ")))}${E(M("）", ")", "）", ")"))}</span>` : ""}</p>`;
  }
  // 自由入力の AI の答えが、売れない国を候補・おすすめとして書いていないか
  const REC = /おすすめ|お勧め|推奨|候補|有望|1位|１位|第1|第一|向いて|狙い|優先|最適|ベスト|recommend|top pick|best/i;
  const NEGW = /売れ(ません|ない)|でき(ません|ない)|禁止|外し|除外|向いていない|おすすめしない|推奨しない|避け|不可|NG|not recommend|cannot|can't|prohibit/i;
  function banCheck(html, bans) {
    const hit = [];
    try {
      if (!bans || !bans.length) return hit;
      const tp = document.createElement("template");
      tp.innerHTML = html;
      const L = lines(tp.content);
      bans.forEach((b) => {
        const bad = L.some((l) => l.text.split(/(?<=[。！？!?])/).some((s) => s.indexOf(b.c) >= 0 && REC.test(s) && !NEGW.test(s)));
        if (bad) hit.push(b);
      });
    } catch (e) { err("banCheck", e); }
    return hit;
  }
  V.banCheck = banCheck;
  function banNote(hit) {
    V.n.banNote++;
    return `<div class="v116aiq-ban" data-v116aiq="ban" data-noi18n="1" data-noterm="1" role="note"><p><b>${E(M("⚠ この商品を売れない・入れられない国が、候補として書かれています。この国は候補から外して読んでください。", "⚠ A country where this product cannot be sold or imported is listed as a candidate. Please leave it out.", "⚠ 回答把本商品无法销售或进口的国家列为候选。请将其排除。", "⚠ Se cita como candidato un país donde no se puede vender ni importar. Exclúyalo."))}</b></p><ul class="v116aiq-ol">${hit.map(outLine).join("")}</ul></div>`;
  }
  // 答え（x.a）の後処理。AI の答え（遅れて届いた答えも）だけ
  function post(x, ctx, late) {
    try {
      if (!on() || !x || typeof x !== "object" || typeof x.a !== "string" || x.a.indexOf('data-v116aiq="pre"') >= 0 || x.a.indexOf('data-v116aiq="chk"') >= 0) return x;
      const c = String(x.c || "");
      let AIC = /登録データをもとに回答|社内データを注入済み|照会結果をもとに回答|照会結果を根拠に接続AIが推論|based on your registered data/, FC = /AIにつながらなかった|接続不可|The AI could not be reached|V92AI_OFF/;
      try { if (typeof V92AI_AIC !== "undefined") AIC = V92AI_AIC; if (typeof V92AI_FAILC !== "undefined") FC = V92AI_FAILC; } catch (e) { /* 既定 */ } // eslint-disable-line no-undef
      const ai = !x.v92off && !FC.test(c) && (late || AIC.test(c));
      if (!ai || x.v113cty) return x;
      V.n.post++; if (late) V.n.postLate++;
      let a = x.a;
      const head = [];
      if (on("num")) {
        const P = premise();
        if (P) {
          const r = fixNums(a, P);
          a = r.html;
          V.lastAudit = { q0: ctx && ctx.q0, info: r.info, P: { n: P.n, u: P.u, ship: P.ship ? { rate: P.ship.rate, freight: P.ship.freight } : null } };
          if (r.info.hasNums && (P.n || P.ship || r.info.qtyFix.length || r.info.qtyTag.length)) { const pl = preLine(P, r.info); if (pl) head.push(pl); }
        }
      }
      if (on("ctyAi")) {
        const hit = banCheck(a, bannedNow());
        if (hit.length) head.push(banNote(hit));
      }
      x.a = head.join("") + a + '<i hidden data-v116aiq="chk"></i>';
      return x;
    } catch (e) { err("post", e); return x; }
  }
  V.post = post;

  /* ════════════ 包む：v92aiPost（自由入力の答え・遅れて届いた答え） ════════════ */
  if (typeof W.v92aiPost === "function" && !W.v92aiPost.__v116aiq) {
    const p0 = W.v92aiPost;
    const g = function (x, ctx) {
      const r = p0.apply(this, arguments);
      try {
        const late = !!(ctx && ctx.late);
        if (r && typeof r.then === "function") return r.then((y) => post(y, ctx, late));
        return post(r, ctx, late);
      } catch (e) { err("post0", e); return r; }
    };
    g.__v116aiq = 1;
    try { v92aiPost = g; } catch (e) { W.v92aiPost = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.v92aiPost !== g) W.v92aiPost = g;
  }

  /* ════════════ 包む：llmAsk（相談の頼みに数行）＝読み込みの時（aiw の包みより内側） ════════════ */
  function innerO(o) { return !!(o.prov || o._noFo || o._retry2 || o._v56askcont || o._v96rt || o._v97rt || o._v100rt || o._v109 || o._v113); }
  function chatQ0() {
    try { if (V.chat && Date.now() - V.chat.t0 < 300000) return V.chat.q0; } catch (e) { /* 次へ */ }
    try { const c = W.V113AI && W.V113AI.chat; if (c && Date.now() - c.t0 < 300000) return c.q0; } catch (e) { /* 次へ */ }
    try { const c = W.V92AI && W.V92AI.chat; if (c && c.q && Date.now() - c.at < 300000) return c.q; } catch (e) { /* 次へ */ }
    return "";
  }
  if (typeof W.llmAsk === "function" && !W.llmAsk.__v116aiq) {
    const la = W.llmAsk;
    const g = function (q, maxTok, opts) {
      const o = opts || {};
      const args = Array.prototype.slice.call(arguments);
      try {
        const q0 = chatQ0();
        if (on("pre") && q0 && typeof q === "string" && !innerO(o) && !o.bg && q.indexOf(q0.slice(0, 40)) >= 0 && q.indexOf("【数の前提（") < 0 && q.indexOf("【この商品を売れない・入れられない国") < 0) {
          V.n.ask++;
          const P = on("num") ? premise() : null;
          const bans = on("ctyAi") ? bannedNow() : [];
          const add = preCtx(P, bans);
          if (add) { args[0] = q + "\n\n" + add; if (P) V.n.askPre++; if (bans.length) V.n.askBan++; }
        }
      } catch (e) { err("ask", e); }
      return la.apply(this, args);
    };
    g.__v116aiq = 1;
    try { llmAsk = g; } catch (e) { W.llmAsk = g; } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }

  /* ════════════ 包む：brain（候補3か国の作り直し・答えの後処理の最後の確かめ）＝全部の層の読み込みの後（いちばん外） ════════════ */
  function wrapBrain() {
    try {
      if (typeof W.brain !== "function" || W.brain.__v116aiq) return;
      const b0 = W.brain;
      const g = function (q, opts) {
        if (!on()) return b0.apply(this, arguments);
        const q0 = String((opts && opts.raw) || q || "").trim();
        let ch = null;
        try { if (q0 && W.V92AI && W.V92AI.chat && W.V92AI.chat.q === q0) { ch = { q0, t0: Date.now() }; V.chat = ch; } } catch (e) { err("chat0", e); }
        const done = () => { if (ch && V.chat === ch) V.chat = null; };
        let r;
        try { r = b0.apply(this, arguments); } catch (e) { done(); throw e; }
        try {
          if (r && typeof r.then === "function") return r.then((x) => { done(); return ctyFix(x); }, (e) => { done(); throw e; });
          done();
          return ctyFix(r);
        } catch (e) { err("brain", e); return r; }
      };
      g.__v116aiq = 1;
      try { brain = g; } catch (e) { W.brain = g; } // eslint-disable-line no-global-assign, no-undef
      if (W.brain !== g) W.brain = g;
      V.n.brainWrap++;
    } catch (e) { err("wrapBrain", e); }
  }
  V.wrapBrain = wrapBrain;
  // ほかの層が DOMContentLoaded で brain を包んでも、その後に1回だけ包む（aiq の後処理がいちばん外）
  const later = () => setTimeout(wrapBrain, 0);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later, { once: true });
  else later();
})();
