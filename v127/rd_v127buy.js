/* 22.27 buy の見せ方（中身は logic_v2227buy.js・window.V127BUY）
   BUY-03 返信案・見積・会社の表を枠で切らず全部出す（CSS）。並びは「返信案と日本語訳 → 見積 → 確かめること → 承認して送る → 根拠」
   BUY-04 外国語の文面・返信案の横に日本語訳。直した後は「直す前の訳」と知らせて［訳し直す］。確認・承認の一覧（受信箱・スマホの承認）にも全文と訳
   BUY-05 文面の窓で言葉を選び直せる（送る前だけ）。アラビア語は右から（dir=auto）
   BUY-06 開拓の画面：「AIバイヤー開拓」を題名のすぐ下へ。できた表を先に、見立て・準備・参照した記録は表の後ろへ
   BUY-10 見積の下書き：相手が聞いた数量・条件を出し、数量を押して入れ替えられる
   BUY-11・12 国の決まりの知らせ／BUY-17 やり取り中・同じ系列の札／BUY-18 点の内訳／optSDN 名簿の知らせ
   BUY-25 初めての返事の時は、返信案を商流の案より先に
   描き直しは関数を包む所と RDX.after だけ（見張り・くり返しのタイマーは作らない）。押せる部品の行き先は減らさない */
(function () {
  "use strict";
  const W = window, V = W.V127BUY, DOC = document;
  if (!V || V.__rd || !V.__wrap) return;
  V.__rd = 1;
  const M = V.M, F = V.F, E = V.E, on = V.on, err = (k, e) => V.e("rd " + k, e), fn = V.fn, wrap = V.wrap2 = function (name, mk) {
    try { const o = W[name]; if (typeof o !== "function" || o.__v127buyRd) return false; const g = mk(o); g.__v127buyRd = 1; Object.keys(o).forEach((k) => { if (!(k in g)) { try { g[k] = o[k]; } catch (e) { /* 無視 */ } } }); W[name] = g; return true; } catch (e) { err("wrap " + name, e); return false; }
  };
  const $ = (s, r) => (r || DOC).querySelector(s), $$ = (s, r) => Array.from((r || DOC).querySelectorAll(s));
  const tpl = (h) => { const t = DOC.createElement("template"); t.innerHTML = String(h || ""); return t; };
  const isJa = () => M("ja", "en", "zh", "es") === "ja";
  const cls = () => { try { DOC.documentElement.classList.toggle("v127b", V.sw !== false); DOC.documentElement.classList.toggle("v127bo", V.sw !== false && on("card")); } catch (e) { /* 無視 */ } };
  cls();
  const toast = (s) => { try { if (typeof W.toast === "function") W.toast(s); } catch (e) { /* 無視 */ } };
  // 中身の高さに合わせる（field-sizing が無いブラウザ・隠れている間は何もしない）
  const FS = !!(W.CSS && CSS.supports && CSS.supports("field-sizing", "content"));
  const fit = (V.fit = (ta) => { try { if (!ta || !ta.getClientRects().length) return; if (FS) { ta.style.height = "auto"; return; } ta.style.height = "auto"; ta.style.height = ta.scrollHeight + 4 + "px"; } catch (e) { err("fit", e); } });

  /* ───── 日本語訳の箱 ───── */
  function jaBox(txt, old, key) {
    if (!isJa()) return "";
    return `<div class="v127b-ja" data-v127ja="${E(key)}" data-noi18n="1" data-zskeep="1" lang="ja"><b>日本語訳（中身の確かめ用）</b>${old && txt ? `<span class="v127b-old">直す前の文の訳です</span>` : ""}<p>${E(txt || "")}</p>${!txt || old ? `<button type="button" class="btn g" data-v127tr="${E(key)}">${txt ? "いまの文を訳す" : "日本語に訳す"}</button>` : ""}</div>`;
  }
  // 左の列＝文面（⚠ 送る前に直してください などの知らせも、文面のすぐ上に残す）・右の列＝日本語訳
  function side(ta, two) {
    const host = ta.parentNode, lf = DOC.createElement("div"); lf.className = "v127b-l";
    const notes = Array.from(host.children).filter((x) => x.classList.contains("v101b-phwarn") || x.classList.contains("v101b-unk"));
    ta.replaceWith(two); two.appendChild(lf); notes.forEach((x) => lf.appendChild(x)); lf.appendChild(ta);
  }
  const notJa = (s) => { const t = String(s || ""), k = (t.match(/[぀-ヿ]/g) || []).length; return k * 5 < t.length; };

  /* ───── 返信案のカード ───── */
  wrap("v72CardHtml", (o) => function (th) {
    const h = o.apply(this, arguments);
    try {
      if (!h || V.sw === false) return h;
      const P = th && th.v72, T = tpl(h), a = $("article.v84rp", T.content);
      if (!a || !P || P.fail || P.sent) return h;
      const ta = $("#v72d", a);
      if (ta) {
        ta.setAttribute("dir", "auto");
        if (on("reply") && isJa() && notJa(P.draft) && !$("[data-v127ja]", a)) {
          const two = DOC.createElement("div"); two.className = "v127b-two";
          side(ta, two);
          two.insertAdjacentHTML("beforeend", jaBox((P.v127 && P.v127.ja) || "", !!(P.v127 && P.v127.ja && P.v127.h && P.v127.h !== V.hash(P.draft)), "rp:" + th.id));
        }
      }
      // 価格表はあるのに金額を決められなかった時、「価格表が無いので」と書かない
      if (P.qnone && P.kind === "quote") { const t = dhas(); if (t) $$("p.v72warn", a).forEach((p) => { if (/価格表が無いので|no price list|没有价格表|lista de precios/i.test(p.textContent)) p.textContent = M("金額を決められない所があるため、見積は「2営業日以内にお送りします」と書いています（下の「確かめること」）。", "Some prices could not be determined, so the reply says we will send the quotation within 2 business days (see “to confirm” below).", "有无法确定金额的部分，因此回复中写明将在2个工作日内发送报价（见下方“需确认”）。", "Hay precios que no se pudieron determinar; la respuesta indica que enviaremos la cotización en 2 días hábiles (vea «por confirmar»)."); }); }
      // 承認のボタンを、根拠より先に
      if (on("order")) { const why = $(":scope > .v84-why", a), acts = $(":scope > .v84-acts", a), foot = $(":scope > .v84-foot", a); if (why && acts) { const ref = foot || acts; const df = $(":scope > .v84-diff", a); if (df) acts.before(df); ref.after(why); } }
      return T.innerHTML;
    } catch (e) { err("card", e); return h; }
  });
  function dhas() { try { const T = W.v72Table(); return T.rows.length > 0; } catch (e) { return false; } }
  wrap("v72Paint", (o) => function (id) {
    const r = o.apply(this, arguments);
    try { const ta = $("#v72d"); if (ta) { fit(ta); if (!ta.__v127) { ta.__v127 = 1; ta.addEventListener("input", () => { fit(ta); stale("rp:" + id, ta.value); }); } } } catch (e) { err("paint", e); }
    return r;
  });
  // 直したら「直す前の訳」と知らせる
  function stale(key, val) {
    try {
      const b = $$("[data-v127ja]").find((x) => x.getAttribute("data-v127ja") === key); if (!b) return;
      const m = msgOf(key); if (!m || !m.ja) return;
      const old = m.h !== m.hash(val);
      const has = !!$(".v127b-old", b);
      if (old === has) return;
      b.outerHTML = jaBox(m.ja, old, key);
    } catch (e) { err("stale", e); }
  }
  function msgOf(key) {
    try {
      if (key.indexOf("rp:") === 0) { const th = W.v72Ths()[key.slice(3)], P = th && th.v72; if (!P) return null; P.v127 = P.v127 || {}; return { ja: P.v127.ja, h: P.v127.h, hash: V.hash, text: () => ($("#v72d") || {}).value || P.draft, set: (t, v) => { P.v127.ja = t; P.v127.h = V.hash(v); W.v72Save(); } }; }
      const m = key.match(/^ob:(.+):(\d+)$/); if (!m) return null;
      const x = W.v71obLead(m[1]), s = x && x.l.ap && x.l.ap.seq[+m[2]]; if (!s) return null;
      return { ja: s.ja, h: s.jaH, hash: (v) => V.hash(V.core(v)), text: () => (($("#v71obSubj") || {}).value || s.subj) + "\n\n" + V.core(($("#v71obBody") || {}).value || s.body), set: (t, v) => { s.ja = t; s.jaH = V.hash(V.core(String(v).split("\n\n").slice(1).join("\n\n"))); W.v71obSave(); } };
    } catch (e) { return null; }
  }
  async function trans(btn) {
    const key = btn.getAttribute("data-v127tr"), m = msgOf(key); if (!m) return;
    btn.disabled = true; btn.textContent = "訳しています…";
    try { const v = m.text(), t = await V.toJa(v); if (!t.trim()) throw new Error("訳が空"); m.set(t, v); const b = btn.closest("[data-v127ja]"); if (b) b.outerHTML = jaBox(t, false, key); V.cnt("ja"); }
    catch (e) { btn.disabled = false; btn.textContent = "日本語に訳す"; toast("訳せませんでした。少し待って、もう一度押してください"); }
  }

  /* ───── 開拓の文面の窓 ───── */
  wrap("v71obOpen", (o) => async function (id, i) { const r = await o.apply(this, arguments); try { apWin(id); setTimeout(() => apWin(id), 260); } catch (e) { err("open", e); } return r; });
  function apWin(id) {
    if (V.sw === false) return;
    const pn = $("#pn"), ta = $("#v71obBody"), x = fn("v71obLead") ? W.v71obLead(id) : null; if (!pn || !ta || !x || ta.dataset.lead !== String(id)) return;
    const L = x.l, run = x.r, k = +ta.dataset.i || 0, s = L.ap && L.ap.seq[k]; if (!s) return;
    ta.setAttribute("dir", "auto"); const sj = $("#v71obSubj"); if (sj) sj.setAttribute("dir", "auto");
    // 日本語訳
    if (on("reply") && isJa() && notJa(s.body)) {
      const key = "ob:" + id + ":" + k; let two = ta.closest(".v127b-two");
      if (!two) { two = DOC.createElement("div"); two.className = "v127b-two"; side(ta, two); }
      if (!$("[data-v127ja]", two)) two.insertAdjacentHTML("beforeend", jaBox(s.ja || "", !!(s.ja && s.jaH && s.jaH !== V.hash(V.core(s.body))), key));
      if (!ta.__v127) { ta.__v127 = 1; ta.addEventListener("input", () => { fit(ta); stale(key, ta.value); }); }
    }
    fit(ta);
    // 言葉の選択（送る前だけ）
    const pl = $(".v71plan", pn);
    if (pl && !$("#v127apLang", pn)) {
      const sp = $$(":scope > span", pl).find((z) => /言語|Language|语言|Idioma/i.test(($("b", z) || {}).textContent || ""));
      const sent = (L.sent || []).length > 0;
      if (sp && !sent && !L.smp) {
        let LS = []; try { LS = typeof DM_LANGS !== "undefined" ? DM_LANGS.filter((z) => !/日本語/.test(z)) : []; } catch (e) { LS = []; } // eslint-disable-line no-undef
        const cur = String(L.v127lang || L.ap.lang || "English"), hit = LS.find((z) => z === cur || z.replace(/（.*$/, "") === cur) || "";
        sp.className = "v127b-lang"; sp.setAttribute("data-noi18n", "1");
        sp.innerHTML = `<b>${E(M("言語", "Language", "语言", "Idioma"))}</b><select id="v127apLang" class="sel" data-v127lead="${E(id)}" aria-label="${E(M("文面の言葉（選ぶと、AI が作り直します）", "Language (the AI rewrites the message)", "语言（选择后 AI 会重新生成）", "Idioma (la IA vuelve a redactar)"))}">${hit ? "" : `<option value="" selected>${E(cur)}</option>`}${LS.map((z) => `<option value="${E(z)}"${z === hit ? " selected" : ""}>${E(z)}</option>`).join("")}</select>`;
      }
    }
    // 国の決まり・名簿：確かめた印が要る時
    const sb = $("#v71obSend"), row = sb && sb.closest(".v84-acts, .rw");
    let box = $("#v127gate", pn);
    const de = V.OPTIN[run.cty] && on("optDE") && !L.smp && L.st !== "replied" ? V.OPTIN[run.cty] : null, sd = V.sdnHit(L);
    if (row && (de || sd)) {
      const h = (de ? `<b>${E(F(M("{c}：メールの案内には、先に了解が要ります", "{c}: consent is required before e-mailing", "{c}：发送推广邮件前需先取得同意", "{c}: se requiere consentimiento antes de escribir"), { c: run.cty }))}</b><p>${E(F(M("会社あてでも同じです（{n}・{a} 確認）。電話・展示会・紹介などで了解をもらってから送ってください。", "This also applies to companies ({n}, checked {a}). Get consent by phone, trade fair or referral first.", "对公司也适用（{n}・{a} 确认）。请先通过电话・展会・介绍取得同意。", "También para empresas ({n}, comprobado {a}). Obtenga antes el consentimiento por teléfono, feria o presentación."), { n: de.nm, a: de.at }))}</p><a href="${E(de.url)}" target="_blank" rel="noopener">${E(M("条文を見る ↗", "See the law ↗", "查看条文 ↗", "Ver la ley ↗"))}</a><label><input type="checkbox" id="v127ok"${L.v127ok ? " checked" : ""}> ${E(M("この会社から、メールで案内してよいと了解をもらった", "This company agreed to receive our e-mail", "该公司已同意接收我们的邮件", "Esta empresa aceptó recibir nuestro correo"))}</label>` : "")
        + (sd ? `<b>${E(F(M("制裁の名簿に似た名前があります：{n}（{s}・{d} 時点）", "Similar name on a sanctions list: {n} ({s}, as of {d})", "制裁名单中有相似名称：{n}（{s}・截至 {d}）", "Nombre parecido en una lista de sanciones: {n} ({s}, a {d})"), { n: sd.n, s: sd.src, d: sd.asof }))}</b><p>${E(M("名前が似ているだけのこともあります。住所・国・事業を、公式の名簿と見比べてください。", "It may only be a similar name. Compare the address, country and business with the official list.", "也可能只是名称相似。请与官方名单核对地址・国家・业务。", "Puede ser solo un nombre parecido. Compare dirección, país y actividad con la lista oficial."))}</p>${V.sdn.links.map((z) => `<a href="${E(z[1])}" target="_blank" rel="noopener">${E(z[0])} ↗</a>`).join("")}<label><input type="checkbox" id="v127sdok"${L.v127sdnok ? " checked" : ""}> ${E(M("名簿と見比べて、別の会社だと確かめた", "I compared them and confirmed it is a different company", "已核对，确认是不同的公司", "Lo comparé y confirmé que es otra empresa"))}</label>` : "");
      if (!box) { box = DOC.createElement("div"); box.id = "v127gate"; box.className = "v127b-note"; box.setAttribute("role", "note"); box.setAttribute("data-noi18n", "1"); box.setAttribute("data-zskeep", "1"); row.before(box); }
      if (box.__h !== h) { box.__h = h; box.innerHTML = h; }
      const sync = () => { const need = (de && !L.v127ok) || (sd && !L.v127sdnok); if (sb) { if (need) { sb.disabled = true; sb.setAttribute("data-v127dis", "1"); } else if (sb.getAttribute("data-v127dis")) { sb.removeAttribute("data-v127dis"); const vf = $("#v79obVf"); sb.disabled = !!(vf && !vf.checked && !L.v79ok); } } };
      const a = $("#v127ok", box), b = $("#v127sdok", box);
      if (a) a.onchange = () => { if (a.checked) L.v127ok = { at: Date.now() }; else delete L.v127ok; W.v71obSave(); sync(); };
      if (b) b.onchange = () => { if (b.checked) L.v127sdnok = Date.now(); else delete L.v127sdnok; W.v71obSave(); sync(); };
      sync();
    } else if (box) box.remove();
  }

  /* ───── 確認・承認の一覧（受信箱・スマホの承認）：全文と日本語訳 ───── */
  wrap("v84qItems", (o) => function () {
    const Q = o.apply(this, arguments);
    try {
      if (V.sw === false || !Array.isArray(Q)) return Q;
      Q.forEach((it) => {
        if (!it || it.__v127) return; it.__v127 = 1;
        let s = null, body = "", key = "";
        if (it.src === "ob" && it.lead) { const x = W.v71obLead(it.lead); s = x && x.l.ap && x.l.ap.seq[it.i]; if (s) { body = s.body; key = s.ja && (!s.jaH || s.jaH === V.hash(V.core(s.body))) ? s.ja : ""; const g = V.gateOf(x.l, x.r); if (g) it.foot = g.t; } }
        else if (it.src === "th" && it.part === "reply") { const th = W.v72Ths()[it.th], P = th && th.v72; if (P && !P.fail && !P.sent && P.draft && !it.openOnly) { body = P.draft; key = P.v127 && P.v127.ja && P.v127.h === V.hash(P.draft) ? P.v127.ja : ""; } }
        if (!body || !it.bodyHtml) return;
        const full = `<pre class="v84pre" dir="auto" data-noi18n>${E(body)}</pre>`;
        it.bodyHtml = String(it.bodyHtml).replace(/<pre class="v84pre"[^>]*>[\s\S]*?<\/pre>/, () => full + (key && on("reply") && isJa() ? `<p class="v84-subj"><b>日本語訳（中身の確かめ用）</b></p><pre class="v84pre" lang="ja" data-noi18n>${E(key)}</pre>` : ""));
      });
    } catch (e) { err("items", e); }
    return Q;
  });
  // 初めての返事の時は、返信案を商流の案より先に（BUY-25）
  wrap("v84cThParts", (o) => function (th) {
    const L = o.apply(this, arguments);
    try { if (on("order") && Array.isArray(L) && L.length > 1 && L.indexOf("reply") > 0) { const by = ((th && th.msgs) || []).filter((m) => m && m.w === "by").length; if (by <= 1) return ["reply"].concat(L.filter((x) => x !== "reply")); } } catch (e) { err("parts", e); }
    return L;
  });

  /* ───── 会社の表：札・点の内訳 ───── */
  const tag = (t, c, k) => `<span class="v127b-tag${c ? " " + c : ""}" data-v127t="${k}" data-noi18n="1">${E(t)}</span>`;
  wrap("v71obTable", (o) => function (run) {
    const h = o.apply(this, arguments);
    try {
      if (V.sw === false || !run || !Array.isArray(run.leads) || run.how === "smp" || run.v100smp) return h;
      const T = tpl(h), by = {}; run.leads.forEach((l) => { if (l && l.id) by[l.id] = l; });
      const real = fn("v71obRun") ? W.v71obRun() || run : run;
      $$("tr[data-v71row]", T.content).forEach((tr) => {
        const l = by[tr.getAttribute("data-v71row")]; if (!l || l.smp) return;
        const pb = $("[data-v105b-pb]", tr);
        if (pb && on("optSCORE") && l.v127s) { pb.innerHTML = V.scoreParts(l.v127s).map((z) => `<span>${E(z)}</span>`).join(" "); pb.setAttribute("data-v127pts", "1"); pb.closest("td, th").classList.add("v127b-pt"); }
        const out = [], d = V.dupOf(l, real);
        if (d) out.push(tag(d.k === "talk" ? F(M("やり取り中：{n}", "In talks: {n}", "洽谈中：{n}", "En contacto: {n}"), { n: d.nm }) : d.k === "own" ? F(M("自社のバイヤーに登録済み：{n}", "Already your buyer: {n}", "已登记为自有买家：{n}", "Ya es su comprador: {n}"), { n: d.nm }) : d.k === "sent" ? F(M("もう送った会社です（{d}{i}）", "Already contacted ({d}{i})", "已发送过（{d}{i}）", "Ya contactada ({d}{i})"), { d: d.at ? W.v71obDay(d.at).split(" ")[0] : "", i: d.item ? "・" + d.item : "" }) : d.k === "adr" ? F(M("上の「{n}」と同じ住所の建物です（同じ系列か確かめる）", "Same building as “{n}” above (check whether they are related)", "与上方“{n}”地址相同（请确认是否为同一集团）", "Mismo edificio que «{n}» (compruebe si son del mismo grupo)"), { n: d.nm }) : F(M("上の「{n}」と同じ系列（どちらか1社に送る）", "Same group as “{n}” above (contact only one)", "与上方“{n}”为同一集团（只联系一家）", "Mismo grupo que «{n}» (contacte solo a una)"), { n: d.nm }), "warn", "dup"));
        if (l.v127url) out.push(tag(F(M("似た名前の別の会社の URL は使っていません（{h}）", "Not using a similarly named company's URL ({h})", "未采用名称相似的另一家公司的网址（{h}）", "No se usa la URL de otra empresa de nombre parecido ({h})"), { h: l.v127url.host }), "warn", "url"));
        if (l.v127far) out.push(tag(F(M("サイトの国を確かめる（{c}のようです）", "Check the website's country (looks like {c})", "请确认网站所属国家（似为{c}）", "Compruebe el país del sitio (parece {c})"), { c: l.v127far }), "warn", "far"));
        const sd = V.sdnHit(l); if (sd) out.push(tag(F(M("制裁の名簿に似た名前（要確認）：{n}", "Similar name on a sanctions list (check): {n}", "制裁名单有相似名称（需确认）：{n}", "Nombre parecido en lista de sanciones (verificar): {n}"), { n: sd.n }), "stop", "sdn"));
        const nm = tr.children[2]; if (nm) nm.classList.add("v127b-co"); if (nm && out.length) nm.insertAdjacentHTML("beforeend", "<div>" + out.join(" ") + "</div>");
        const wh = $(".v71why", tr); if (wh && l.v127ev && l.v127ev.u && !$(".v127b-ev", wh)) wh.insertAdjacentHTML("beforeend", `<a class="v127b-ev" href="${E(l.v127ev.u)}" target="_blank" rel="noopener" data-noi18n="1">${E(M("根拠のページ ↗", "Source page ↗", "依据页面 ↗", "Página de respaldo ↗"))}</a>`);
      });
      const bar = $(".v71bar", T.content); let top = "";
      const de = on("optDE") && V.OPTIN[run.cty];
      if (de) top += `<div class="v127b-note" role="note" data-noi18n="1" data-zskeep="1" data-v127n="de"><b>${E(F(M("{c}：先に了解をもらった会社だけにメールを送れます", "{c}: e-mail only companies that gave consent", "{c}：只能向已同意的公司发送邮件", "{c}: escriba solo a empresas que dieron su consentimiento"), { c: run.cty }))}</b><p>${E(M("電話・展示会・紹介で了解をもらったら、文面の窓でチェックを入れると送れます。", "After getting consent by phone, trade fair or referral, tick the box in the message window.", "通过电话・展会・介绍取得同意后，在邮件窗口勾选即可发送。", "Tras obtener el consentimiento, marque la casilla en la ventana del mensaje."))}</p><a href="${E(de.url)}" target="_blank" rel="noopener">${E(F(M("根拠：{n} ↗", "Source: {n} ↗", "依据：{n} ↗", "Fuente: {n} ↗"), { n: de.nm }))}</a></div>`;
      const sx = V.sdnText(real); if (sx) top += `<p class="v127b-line" data-noi18n="1" data-v127n="sdn">${E(sx)}<br>${V.sdn.links.map((z) => `<a href="${E(z[1])}" target="_blank" rel="noopener">${E(z[0])} ↗</a>`).join("")}</p>`;
      if (top) { const tw = $(".tw", T.content); if (tw) { if (sx) tw.insertAdjacentHTML("afterend", top.replace(/^[\s\S]*?(?=<p class="v127b-line")/, "")); const n0 = top.replace(/<p class="v127b-line"[\s\S]*$/, ""); if (n0) (bar || tw).insertAdjacentHTML(bar ? "beforebegin" : "beforebegin", n0); } }
      return T.innerHTML;
    } catch (e) { err("table", e); return h; }
  });

  /* ───── 国の決まり（制裁）の知らせ・表を先に ───── */
  function sancBox(c, s) {
    const stop = s.lv === "all", ok = V.sancOk(c);
    return `<div class="v127b-note${stop ? " stop" : ""}" id="v127sanc" role="alert" data-noi18n="1" data-zskeep="1"><b>${E((stop ? "⛔ " : "⚠ ") + s.h)}</b>${s.ps.map((p) => `<p>${E(p)}</p>`).join("")}${s.src ? `<p>${E(M("根拠：", "Source: ", "依据：", "Fuente: ") + s.src)}</p>` : ""}${s.url ? `<a href="${E(s.url)}" target="_blank" rel="noopener">${E(M("公式ページを見る ↗", "Open the official page ↗", "查看官方页面 ↗", "Abrir la página oficial ↗"))}</a>` : ""}${stop ? `<p><b>${E(M("この国のリストは作りません。別の国を選んでください。", "No list is made for this country. Choose another.", "不会生成该国名单，请选择其他国家。", "No se crea lista para este país. Elija otro."))}</b></p>` : ok ? "" : `<br><button type="button" class="btn" data-v127sanc="${E(c)}">${E(M("公式ページで確かめた。リストを作る", "I checked the official page. Make the list", "已在官方页面确认，生成名单", "Consulté la página oficial. Crear la lista"))}</button>`}</div>`;
  }
  wrap("v71obInner", (o) => function () {
    const h = o.apply(this, arguments);
    try {
      if (V.sw === false) return h;
      const T = tpl(h), form = $(".v71form", T.content), run = fn("v71obRun") ? W.v71obRun() : null;
      const f = (typeof V71OB !== "undefined" && V71OB.f) || {}; // eslint-disable-line no-undef
      const c = V.sancAsk && V.sancAsk.cty === f.cty ? f.cty : run && run.how === "ai" && V.sanc(run.cty) && !V.sancOk(run.cty) ? run.cty : "";
      const s = c ? V.sanc(c) : null;
      if (s && form) form.insertAdjacentHTML("afterend", sancBox(c, s));
      // 公開のページを調べずに作ったリスト：本当の理由を書く（「会社が少なかった」ではない）
      if (run && run.v127noweb && run.how === "ai") {
        const why = M("公開のページを調べずに作ったリストです（Web を調べられる AI が、今は使えません）。会社名と URL は、公式サイトで確かめてから送ってください。AI が戻ったら作り直すと、確かめた会社が増えます。", "This list was made without checking public web pages (the AI that can search the web is unavailable now). Check company names and URLs on official sites before sending. Rebuild the list once the AI is back.", "该名单未查询公开网页（可联网搜索的 AI 目前无法使用）。发送前请在官方网站确认公司名称和网址。AI 恢复后重新生成，可获得更多已确认的公司。", "Esta lista se hizo sin consultar páginas públicas (la IA que busca en la web no está disponible). Verifique nombres y URL en los sitios oficiales antes de enviar. Rehaga la lista cuando vuelva la IA.");
        const few = $(".v104b-few", T.content), p0 = few && few.querySelector("p"), bar = $(".v71bar", T.content);
        if (p0 && !p0.classList.contains("v104b-next")) { p0.textContent = why; p0.setAttribute("data-v127n", "noweb"); }
        else if (bar) bar.insertAdjacentHTML("beforebegin", `<div class="v127b-note" role="note" data-noi18n="1" data-zskeep="1" data-v127n="noweb"><p>${E(why)}</p></div>`);
      }
      if (on("card")) {
        const hd = $(".v71runhd", T.content), ins = $(".v71ins", T.content), rd = $(".v71ready", T.content), foot = $(".v71foot", T.content), tw = $(".tw", T.content);
        // 見立て・準備・参照した記録は、表の後ろへ（消さない）
        if (hd && tw) { let ref = foot && (foot.compareDocumentPosition(tw) & 2) ? foot : tw; $$(".v127b-line", T.content).forEach((x) => { if (ref.compareDocumentPosition(x) & 4) ref = x; }); [rd, ins].forEach((x) => { if (x && (x.compareDocumentPosition(tw) & 4)) { ref.after(x); ref = x; } }); }
      }
      return T.innerHTML;
    } catch (e) { err("inner", e); return h; }
  });
  V.showSanc = () => { try { const b = $("#v127sanc"); if (b) { b.scrollIntoView({ block: "center", behavior: "smooth" }); } } catch (e) { err("showSanc", e); } };

  /* ───── 開拓の画面：「AIバイヤー開拓」を題名のすぐ下へ（BUY-06） ─────
     #well の直下は動かさない（22.09 の見張り onWell が描き直しをくり返して止まる）。並びは CSS の order だけ（rd_v127buy.css の html.v127bo） */
  (function () { const R = W.RDX; if (!R || typeof R.after !== "function" || R.after.__v127buy) return; const a0 = R.after; const f = function () { const r = a0.apply(this, arguments); try { cls(); } catch (e) { err("after", e); } return r; }; Object.keys(a0).forEach((k) => { try { f[k] = a0[k]; } catch (e) { /* 無視 */ } }); f.__v127buy = 1; R.after = f; })();

  /* ───── 見積の下書きの窓：相手の希望（BUY-10） ───── */
  function askBox() {
    try {
      const win = $('[data-v101-deal-win="quote"]'), A = V.lastAsk; if (!win || !on("form")) return;
      let b = $("[data-v127ask]", win); const sel = $("#v101dqP", win);
      if (!A || !sel || sel.value !== A.pid) { if (b) b.remove(); return; }
      const u = V.env().unit || "", now = ($("#v101dqQty", win) || {}).value;
      const h = `<b>${E(M("相手の希望", "Buyer's request", "对方的要求", "Lo que pide el comprador"))}</b>：${E(A.items.map((x) => (x.sku && A.items.some((y) => y.sku !== x.sku) ? x.sku + " " : "") + x.qty.toLocaleString() + (x.unit || u)).join(M("・", ", ")))}${A.term ? "／" + E(A.term + (A.port ? " " + A.port : "")) : ""}`
        + (A.term && V.env().basis !== A.term ? `<br>${E(F(M("価格表は {b} の単価です。{t} の金額は、運賃を確かめてから入れてください。", "The price list is {b}. Confirm the freight before quoting {t}.", "价格表为 {b} 单价。{t} 金额请确认运费后填写。", "La lista es {b}. Confirme el flete antes de cotizar {t}."), { b: V.env().basis, t: A.term }))}` : "")
        + (A.items.length > 1 ? `<br>${A.items.map((x, i) => `<button type="button" class="btn g" data-v127q="${i}"${String(x.qty) === String(now) ? ' aria-pressed="true"' : ""}>${E(F(M("{q} で作る", "Use {q}", "按 {q} 制作", "Usar {q}"), { q: x.qty.toLocaleString() + (x.unit || u) }))}</button>`).join("")}` : "");
      if (!b) { b = DOC.createElement("div"); b.className = "v127b-ask"; b.setAttribute("data-v127ask", "1"); b.setAttribute("data-noi18n", "1"); const f = $(".v101d-f", win); if (f) f.before(b); }
      b.innerHTML = h;
    } catch (e) { err("ask", e); }
  }
  V.askBox = askBox;
  try { const X = W.V101DEAL, q0 = X && X.qDefaults; if (q0 && !q0.__v127buyRd) { const g = function () { const r = q0.apply(this, arguments); setTimeout(askBox, 0); return r; }; Object.keys(q0).forEach((k) => { g[k] = q0[k]; }); g.__v127buyRd = 1; X.qDefaults = g; } } catch (e) { err("qd", e); }

  /* ───── 直接連絡の初めての1通（BUY-11・12）：開拓と同じ国の決まり。返事をもらっている相手には出さない ───── */
  V.dmNeed = function () {
    try {
      const d = V.dm; if (!d || V.sw === false) return null;
      const th = (fn("dmThreads") ? W.dmThreads() : {})[d.id]; if (th && (th.msgs || []).some((m) => m && m.w === "by")) return null;
      const s = V.sanc(d.cty); if (s && (s.lv === "all" || !V.sancOk(d.cty))) return { k: "sanc", s };
      const x = on("optDE") && V.OPTIN[d.cty]; if (x && !((V.store().dmok || {})[d.id])) return { k: "de", x };
    } catch (e) { err("dmNeed", e); }
    return null;
  };
  function dmBox() {
    try {
      const b = $("#dmSend"); if (!b) return; const old = $("#v127dm"); const N = V.dmNeed(); if (!N) { if (old) old.remove(); return; }
      const c = V.dm.cty, h = N.k === "sanc" ? `<b>${E((N.s.lv === "all" ? "⛔ " : "⚠ ") + N.s.h)}</b>${N.s.ps.map((p) => `<p>${E(p)}</p>`).join("")}${N.s.url ? `<a href="${E(N.s.url)}" target="_blank" rel="noopener">${E(M("公式ページを見る ↗", "Open the official page ↗", "查看官方页面 ↗", "Abrir la página oficial ↗"))}</a>` : ""}${N.s.lv === "all" ? "" : `<br><button type="button" class="btn g" data-v127sancd="${E(c)}">${E(M("公式ページで確かめた", "I checked the official page", "已在官方页面确认", "Consulté la página oficial"))}</button>`}`
        : `<b>${E(F(M("{c}：メールの案内には、先に了解が要ります", "{c}: consent is required before e-mailing", "{c}：发送推广邮件前需先取得同意", "{c}: se requiere consentimiento antes de escribir"), { c }))}</b><a href="${E(N.x.url)}" target="_blank" rel="noopener">${E(F(M("根拠：{n} ↗", "Source: {n} ↗", "依据：{n} ↗", "Fuente: {n} ↗"), { n: N.x.nm }))}</a><label><input type="checkbox" id="v127dmok"> ${E(M("この会社から、メールで案内してよいと了解をもらった", "This company agreed to receive our e-mail", "该公司已同意接收我们的邮件", "Esta empresa aceptó recibir nuestro correo"))}</label>`;
      const el = DOC.createElement("div"); el.id = "v127dm"; el.className = "v127b-note" + (N.k === "sanc" && N.s.lv === "all" ? " stop" : ""); el.setAttribute("role", "note"); el.setAttribute("data-noi18n", "1"); el.setAttribute("data-zskeep", "1"); el.innerHTML = h;
      if (old) old.replaceWith(el); else (b.closest(".rw") || b).before(el);
    } catch (e) { err("dmBox", e); }
  }
  wrap("openDM", (o) => function (id, cty) { V.dm = { id, cty: cty || "" }; const r = o.apply(this, arguments); dmBox(); return r; });
  DOC.addEventListener("click", (ev) => { const t = ev.target && ev.target.closest ? ev.target.closest("#dmSend, #bmMailto") : null; if (!t) return; if (V.dmNeed()) { ev.preventDefault(); ev.stopImmediatePropagation(); dmBox(); const x = $("#v127dm"); if (x) x.scrollIntoView({ block: "center", behavior: "smooth" }); toast(M("送る前に、上の知らせを確かめてください（送っていません）", "Check the notice above before sending (not sent)", "发送前请先确认上方提示（尚未发送）", "Revise el aviso de arriba antes de enviar (no enviado)")); V.cnt("dmStop"); } }, true);

  /* ───── 押した時 ───── */
  DOC.addEventListener("click", (ev) => {
    const t = ev.target && ev.target.closest ? ev.target : null; if (!t) return;
    try {
      const tr = t.closest("[data-v127tr]"); if (tr) { ev.preventDefault(); trans(tr); return; }
      const sc = t.closest("[data-v127sanc]"); if (sc) { ev.preventDefault(); V.sancSet(sc.getAttribute("data-v127sanc")); V.sancAsk = null; const g = $("#v71obGo"); if (g) g.click(); return; }
      const sd = t.closest("[data-v127sancd]"); if (sd) { ev.preventDefault(); V.sancSet(sd.getAttribute("data-v127sancd")); dmBox(); return; }
      const q = t.closest("[data-v127q]"); if (q && V.lastAsk) { ev.preventDefault(); const x = V.lastAsk.items[+q.getAttribute("data-v127q")], R = V.px.quote({ items: [x] }, V.env()), l = R.lines[0]; if (l && l.amount != null) { const s = (id, v) => { const e = $("#" + id); if (e) { e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); } }; s("v101dqQty", String(l.qty)); s("v101dqPrice", l.hit.n.toFixed(Math.max(l.hit.dec || 0, /JPY/.test(l.hit.cur) ? 0 : 2))); askBox(); } }
    } catch (e) { err("click", e); }
  });
  DOC.addEventListener("change", (ev) => { const c = ev.target; if (!c || c.id !== "v127dmok" || !V.dm) return; try { const h = V.store(); h.dmok = h.dmok || {}; if (c.checked) h.dmok[V.dm.id] = Date.now(); else delete h.dmok[V.dm.id]; V.save(); } catch (e) { err("dmok", e); } });
  DOC.addEventListener("change", (ev) => { const s = ev.target; if (!s || s.id !== "v127apLang" || !s.value) return; try { const id = s.getAttribute("data-v127lead"); s.disabled = true; toast(M("文面を作り直しています（1分ほど）", "Rewriting the message (about 1 min)", "正在重新生成邮件（约1分钟）", "Redactando de nuevo (1 min aprox.)")); V.apLang(id, s.value).catch((e) => err("lang", e)); } catch (e) { err("change", e); } });
})();
