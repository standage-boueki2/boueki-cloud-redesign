/* 22.31 */
(function () {
  "use strict";
  const W = window, DOC = document, V = W.V130AGT;
  if (!V || typeof V !== "object" || W.__v130agtR) return;
  W.__v130agtR = 1;
  V.opt = Object.assign({ bar: true, mob: true, th: true }, V.opt || {});
  const { M, F, E } = V, err = V._err, cnt = V._cnt, on = V.on, fn = (n) => typeof W[n] === "function", $ = (i) => DOC.getElementById(i);
  /* eslint-disable no-undef */
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } };
  const tens = () => { try { return typeof TENS !== "undefined" ? TENS : []; } catch (e) { return []; } };
  /* eslint-enable no-undef */
  const say = (m) => { try { if (fn("toast")) W.toast(m); } catch (e) { /* 無視 */ } };
  const mob = () => { try { const S = W.V110MOB; return on("mob") && S && typeof S.isSp === "function" && S.isSp() && S.st && !S.st.tempPC && $("v110mob") && !$("v110mob").hidden ? S : null; } catch (e) { return null; } };

  /* ───── カードの描き直し（入力中の値は残す） ───── */
  function repaint(id) {
    if (!id) { bar(); return; }
    const a = V.get(id); if (!a) return;
    DOC.querySelectorAll('.agt[data-agt="' + CSS.escape(id) + '"]').forEach((el) => {
      try {
        const keep = {}; el.querySelectorAll("[data-agtf]").forEach((x) => { keep[x.getAttribute("data-agtf")] = x.value; });
        const af = DOC.activeElement, fk = af && el.contains(af) ? af.getAttribute("data-agtf") || "" : "";
        const t = DOC.createElement("template"); t.innerHTML = V.card(a); const n = t.content.firstElementChild; if (!n) return;
        el.replaceWith(n); Object.keys(keep).forEach((k) => { const x = n.querySelector('[data-agtf="' + k + '"]'); if (x && keep[k]) x.value = keep[k]; });
        if (fk) { const x = n.querySelector('[data-agtf="' + fk + '"]'); if (x) x.focus(); }
      } catch (e) { err("repaint", e); }
    });
    if (a.pa) repaint(a.pa); else bar();
  }
  let q = new Set(), qt = 0;
  V.ls.push((id) => { q.add(id || ""); if (qt) return; qt = setTimeout(() => { qt = 0; const L = [...q]; q = new Set(); L.forEach(repaint); try { if (fn("v33InboxBadge")) W.v33InboxBadge(); } catch (e) { /* 数字だけ */ } }, 60); });

  /* ───── 入力欄の下：頼めること（押すだけで頼める）・頼んだ仕事 ───── */
  const ASKS = () => [
    [M("合う会社を10社探して、商談まで進める", "Find 10 matching buyers and work toward a meeting", "寻找10家合适的公司并推进到商谈", "Buscar 10 compradores y avanzar hasta una reunión"), "うちの商材に合う会社を10社ピックアップして、商談設定まで自動で進めて"],
    [M("返事が来るまで追客する", "Follow up until they reply", "持续跟进直到对方回复", "Hacer seguimiento hasta que respondan"), "返事が来るまで、2週間ごとに違う文面で追客して"],
    [M("渡した資料を覚える", "Learn the files I uploaded", "记住我上传的资料", "Aprender los archivos subidos"), "アップロードした資料を、知識として覚えて"],
  ];
  V.asks = ASKS;
  function barHtml() {
    const L = V.rows(), wait = L.filter((a) => /^(plan|fix|pause|reply)$/.test(a.st) || a.wait != null), run = L.filter((a) => !wait.includes(a)), off = V.off(); let h = "";
    if (L.length || off) {
      const one = wait[0] || run[0], t = off ? M("頼んだ仕事の送信を、全部止めています", "All sending for your requests is paused", "委托工作的发送已全部暂停", "Todos los envíos están en pausa") : F(M("頼んだ仕事 {n}件", "{n} request(s)", "委托 {n}项", "{n} encargo(s)"), { n: L.length }) + "｜" + one.nm + "：" + V.line(one);
      h += `<div class="agt-now${wait.length || off ? " wait" : ""}"><span>${E(t)}</span>` + (L.length ? `<button type="button" class="btn${wait.length ? "" : " g"}" data-act="agt.list">${E(M("見る", "View", "查看", "Ver"))}</button>` : "") + (off ? `<button type="button" class="btn" data-act="agt.alloff" data-arg="0">${E(M("再開する", "Resume", "恢复", "Reanudar"))}</button>` : "") + "</div>";
    }
    return h + `<div class="agt-ask"><b>${E(M("頼めること", "Ask me to", "可以委托", "Puedo hacer"))}</b>${ASKS().map((x, i) => `<button type="button" class="btn g" data-act="agt.ask" data-arg="${i}">${E(x[0])}</button>`).join("")}</div>`;
  }
  function put(host, how, ref) {
    let b = host.querySelector(":scope > .agt-bar"); const h = barHtml();
    if (!b) { b = DOC.createElement("div"); b.className = "agt-bar"; b.setAttribute("data-noi18n", "1"); b.style.setProperty("order", "1", "important"); } // 入力欄のすぐ下（画面の土台は並び順を order で決めている）
    if ((how === "afterend" ? ref.nextElementSibling : ref.previousElementSibling) !== b) ref.insertAdjacentElement(how, b);
    if (b._h !== h) { b.innerHTML = h; b._h = h; }
  }
  function bar() {
    try {
      if (!on("bar")) return; const S = mob();
      if (S) { const L = DOC.querySelector("#v110mob .v110p-main > .v110p-lead"); if (L && S.st.tab === "ai" && !S.st.det) put(L.parentElement, "beforebegin", L); return; }
      const c = $("aiq") && $("aiq").closest(".composer"); if (c && $("well") && $("well").contains(c)) put(c.parentElement, "afterend", c);
    } catch (e) { err("bar", e); }
  }
  V.bar = bar;

  /* ───── 窓（スマホの画面の上にも出る dialog） ───── */
  function dlg(title, body, foot) {
    let d = DOC.querySelector("dialog.agt-dlg"); if (!d) { d = DOC.createElement("dialog"); d.className = "agt-dlg"; d.setAttribute("data-noi18n", "1"); d.addEventListener("click", (e) => { if (e.target === d) shut(); }); DOC.body.appendChild(d); }
    d.setAttribute("aria-label", title);
    d.innerHTML = `<div class="agt-dh"><h2>${E(title)}</h2><button type="button" class="btn g" data-act="agt.shut">${E(M("閉じる", "Close", "关闭", "Cerrar"))}</button></div><div class="agt-db">${body}</div>${foot ? `<div class="agt-b agt-df">${foot}</div>` : ""}`;
    if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } } d.scrollTop = 0; return d;
  }
  function shut() { const d = DOC.querySelector("dialog.agt-dlg"); if (d) { try { d.close(); } catch (e) { d.removeAttribute("open"); } d.innerHTML = ""; } }
  V.shut = shut;
  V.view = (id) => { const a = V.get(id); if (a) dlg(a.k === "hunt" ? a.nm : M("頼んだ仕事", "Your request", "委托的工作", "Encargo"), V.card(a)); };
  const listDlg = () => { const L = V.rows(); dlg(M("頼んだ仕事", "Your requests", "委托的工作", "Encargos"), L.length ? L.map((a) => V.card(a)).join("") : `<p class="agt-note">${E(M("いま頼まれている仕事はありません。", "No running requests.", "目前没有进行中的委托。", "No hay encargos en curso."))}</p>`, `<button type="button" class="btn g" data-act="agt.alloff" data-arg="${V.off() ? 0 : 1}">${E(V.off() ? M("送信を再開する", "Resume sending", "恢复发送", "Reanudar envíos") : M("送信を全部止める", "Pause all sending", "暂停全部发送", "Pausar todos los envíos"))}</button>`); };
  const EV = [7, 14, 21, 28], ed = (i, m, lab, ja) => `<section data-i="${i}"><h3>${E(lab)}</h3>${ja ? `<p>${E(ja)}</p>` : ""}<label class="agt-f">${E(M("件名", "Subject", "主题", "Asunto"))}<input class="sel" data-ed="subj" maxlength="200" value="${E(m.subj)}"></label><label class="agt-f">${E(M("本文", "Message", "正文", "Mensaje"))}<textarea class="sel" data-ed="body" maxlength="4000" rows="9">${E(m.body)}</textarea></label></section>`;
  const nth = (i) => F(M("{i}通目", "Message {i}", "第{i}封", "Mensaje {i}"), { i: i + 1 });
  function openEdit(id) {
    const a = V.get(id); if (!a) return; const S = V.steps(a).filter((s) => s.st === "wait"), N = V.steps(a).filter((s) => s.st !== "skip").length, plan = a.st === "plan", first = S.length ? S[0].i : 0; let h = "";
    if (a.k === "chase" && a.ev) {
      const ev = EV.includes(a.ev) ? EV : EV.concat([a.ev]).sort((x, y) => x - y);
      h += `<div class="agt-two"><label class="agt-f">${E(M("送る間隔", "Interval", "发送间隔", "Intervalo"))}<select class="sel" data-ed="ev">${ev.map((d) => `<option value="${d}"${d === a.ev ? " selected" : ""}>${E(d % 7 ? F(M("{n}日ごと", "Every {n} days", "每{n}天", "Cada {n} días"), { n: d }) : F(M("{n}週間ごと", "Every {n} week(s)", "每{n}周", "Cada {n} semana(s)"), { n: d / 7 }))}</option>`).join("")}</select></label>` +
        `<label class="agt-f">${E(M("何通まで送るか", "Stop after", "最多发送", "Máximo"))}<select class="sel" data-ed="n">${Array.from({ length: N - first }, (_, k) => first + k + 1).map((n) => `<option value="${n}"${n === N ? " selected" : ""}>${E(F(M("{n}通", "{n}", "{n}封", "{n}"), { n }))}</option>`).join("")}</select></label></div>`;
    }
    if (a.goal === "meet") h += `<div class="agt-two">${[["hf", M("商談できる時間（日本）：から", "Meeting hours (Japan): from", "可商谈时间（日本）：从", "Horas de reunión (Japón): desde"), a.hf || 10], ["ht", M("まで", "to", "到", "hasta"), a.ht || 17]].map((x) => `<label class="agt-f">${E(x[1])}<select class="sel" data-ed="${x[0]}">${Array.from({ length: 16 }, (_, k) => k + 7).map((n) => `<option value="${n}"${n === +x[2] ? " selected" : ""}>${n}:00</option>`).join("")}</select></label>`).join("")}</div>`;
    h += S.map((s) => ed(s.i, s, a.k === "mail" ? M("送る文", "Message", "邮件", "Mensaje") : nth(s.i) + (a.st === "run" && s.due ? "　" + V.md(s.due) : ""), s.ja)).join("");
    dlg(a.nm, h, `<button type="button" class="btn" data-act="agt.save" data-arg="${E(id)}">${E(M("保存する", "Save", "保存", "Guardar"))}</button>` + (plan ? "" : ""));
  }
  const vals = (d) => { const o = { L: [] }; d.querySelectorAll("[data-ed]").forEach((x) => { const s = x.closest("section[data-i]"), k = x.getAttribute("data-ed"); if (!s) o[k] = +x.value; else { let m = o.L.find((y) => y.i === +s.dataset.i); if (!m) o.L.push((m = { i: +s.dataset.i })); m[k] = x.value; } }); return o; };
  // 開拓の1社の文面
  // 会社の番号は、前に作ったリストと重なることがあるので、「どの仕事の・どの会社か」で探す（v＝仕事の番号:会社の番号）
  const cut2 = (v) => { const i = String(v).lastIndexOf(":"); return [String(v).slice(0, i), String(v).slice(i + 1)]; }, leadOf = (v) => { const [id, lid] = cut2(v), l = V.leadIn(id, lid); return l ? { l } : null; };
  function openLead(lid) { const x = leadOf(lid); if (!x || !x.l.ap) return; V.markSeen(x.l); const S = x.l.ap.seq || [], sent = (x.l.sent || []).map((y) => y.i); dlg(x.l.name, S.map((m, i) => (sent.includes(i) ? "" : ed(i, m, nth(i), m.ja || ""))).join(""), `<button type="button" class="btn" data-act="agt.leadsave" data-arg="${E(lid)}">${E(M("保存する", "Save", "保存", "Guardar"))}</button>`); }

  // 開拓：送る前に、1社ずつ文面を見る（最後の会社のボタンで送る）
  function openHunt(id, k) {
    const a = V.get(id); if (!a || a.st !== "plan") return; const L = (a.sel || []).map((i) => V.leadIn(id, i)).filter((l) => l && l.ap); if (!L.length) { shut(); return; }
    if (k == null) { const u = V.unseen(id), i = L.findIndex((l) => u.includes(l.id)); k = i < 0 ? 0 : i; } k = Math.max(0, Math.min(L.length - 1, k)); const l = L[k], last = k === L.length - 1, gap = [0, 4, 10];
    const d = dlg((k + 1) + "/" + L.length + "　" + l.name, l.ap.seq.map((m, i) => ed(i, m, nth(i) + "　" + (i ? F(M("返事が無ければ {d}", "if no reply, {d}", "未回复时 {d}", "si no responde, {d}"), { d: V.md(V.dueAt(V.now(), gap[i], a.cty, 1)) }) : M("今", "now", "现在", "ahora")), m.ja || "")).join(""),
      `<button type="button" class="btn" data-act="agt.hnext" data-arg="${E(id)}">${E(last ? F(M("{n}社に送って始める", "Send to {n} and start", "向{n}家发送并开始", "Enviar a {n} y empezar"), { n: L.length }) : M("次の会社へ", "Next company", "下一家", "Siguiente"))}</button>` + (k ? `<button type="button" class="btn g" data-act="agt.hprev" data-arg="${E(id)}">${E(M("前の会社へ", "Previous", "上一家", "Anterior"))}</button>` : "") + `<button type="button" class="btn g" data-act="agt.hdrop" data-arg="${E(id)}">${E(M("この会社には送らない", "Skip this company", "不发给这家", "Omitir esta empresa"))}</button>`);
    d.dataset.hk = k; d.dataset.hl = l.id;
  }
  const keepLead = (d, id) => { const l = V.leadIn(id, d.dataset.hl); if (!l || !l.ap) return null; vals(d).L.forEach((m) => { const s = l.ap.seq[m.i]; if (s) { if (s.body !== m.body) { s.ja = ""; s.ed = 1; } s.subj = m.subj; s.body = m.body; } }); V.markSeen(l); return l; };

  /* ───── 行き先 ───── */
  function toTen(a) { const T = V.tenOf(a.uid); if (!T || T === ten()) return !!T; const i = tens().indexOf(T); if (i < 0 || !fn("switchTen")) return false; W.switchTen(i); return ten() === T; }
  function thread(a) {
    if (!toTen(a) || !a.th) { say(M("やりとりが見つかりません", "Messages not found", "找不到往来记录", "No se encontraron mensajes")); return; }
    shut(); const S = mob(), r = $("v110mob");
    if (S && r) { const b = DOC.createElement("button"); b.hidden = true; b.setAttribute("data-v110", "reply:" + a.th); r.appendChild(b); b.click(); b.remove(); return; }
    W.openDMThread(a.th);
  }
  const goPC = (k) => { shut(); const S = mob(); if (S && S.toPC) S.toPC(false); try { W.RDX.goKey(k); } catch (e) { err("go", e); } };
  function ask(t) { const S = mob(); shut(); if (S) { if (S.st.tab !== "ai" || S.st.det) { S.st.tab = "ai"; S.st.det = null; S.st.sig = ""; S.paint(true); } const r = $("v110mob"), i = r.querySelector('[data-v110="text"]'), b = r.querySelector('[data-v110="send"]'); if (i && b) { i.value = t; i.dispatchEvent(new Event("input", { bubbles: true })); b.disabled = false; b.click(); return; } } if ($("dwq") && $("dw") && $("dw").dataset.open === "true" && $("dwqgo")) { $("dwq").value = t; $("dwqgo").click(); return; } if (fn("askFree") && $("chat")) W.askFree(t); }
  V.ask = ask;

  /* ───── ボタン ───── */
  const card = (el) => el.closest(".agt[data-agt]"), field = (el, k) => { const c = card(el), x = c && c.querySelector('[data-agtf="' + k + '"]'); return x ? String(x.value || "").trim() : ""; };
  const fail = (id, w, f) => { const a = V.get(id); if (!a) return; DOC.querySelectorAll('.agt[data-agt="' + CSS.escape(id) + '"]').forEach((c) => { c.querySelectorAll(":scope > .agt-note.bad").forEach((x) => x.remove()); const n = DOC.createElement("p"); n.className = "agt-note bad"; n.setAttribute("role", "alert"); n.textContent = w; const b = c.querySelector(":scope > .agt-b"); if (b) b.insertAdjacentElement("beforebegin", n); else c.appendChild(n); const x = f && c.querySelector('[data-agtf^="' + f + '"]'); if (x) x.focus(); }); };
  function saveSig(el) { // 署名の足りない所（カードの欄）を保存する
    const nm = field(el, "sig_name"), ml = field(el, "sig_mail"), ad = field(el, "sig_addr"); if (!nm && !ml && !ad) return; const T = ten(); if (!T || !fn("v79obSig")) return;
    const s = Object.assign({}, W.v79obSig()); if (nm) s.name = nm.slice(0, 60); if (ml && /@/.test(ml)) s.mail = ml.slice(0, 120); if (ad) s.addr = ad.slice(0, 200); T.v79sig = s; try { W.saveTen(); } catch (e) { err("sigsave", e); }
  }
  const A = {
    async ok(el, id) {
      const a = V.get(id); if (!a) return; if (a.k === "hunt") { const r = await V.start(id, {}); if (r && r.f === "see") { openHunt(id); return; } if (r && r.why) fail(id, r.why); return; }
      saveSig(el); const o = { to: field(el, "to"), cty: field(el, "cty") }; const r = await V.start(id, o); if (r && r.ok) { const b = V.get(id); say(r.how === "log" ? M("記録しました（相手には送っていません）", "Recorded (not sent to the buyer)", "已记录（未发送给对方）", "Registrado (no enviado)") : F(M("{n}へ送りました", "Sent to {n}", "已发送给{n}", "Enviado a {n}"), { n: b ? b.nm : "" })); return; }
      if (r && r.f === "sig" && !V.needSig) { V.needSig = 1; repaint(id); setTimeout(() => fail(id, r.why, "sig"), 80); return; } if (r && r.why) { if (r.f === "sig") V.needSig = 1; setTimeout(() => fail(id, r.why, r.f), 80); }
    },
    hsee(el, id) { const a = V.get(id); if (a && toTen(a)) openHunt(id); },
    hprev(el, id) { const d = el.closest("dialog"); keepLead(d, id); openHunt(id, +d.dataset.hk - 1); },
    hdrop(el, id) { const d = el.closest("dialog"), a = V.get(id), k = +d.dataset.hk; V.put(id, { sel: (a.sel || []).filter((x) => x !== d.dataset.hl) }); if (!(V.get(id).sel || []).length) shut(); else openHunt(id, k); },
    async hnext(el, id) { const d = el.closest("dialog"), k = +d.dataset.hk, a = V.get(id); keepLead(d, id); if (k < (a.sel || []).length - 1) { openHunt(id, k + 1); return; } const u = V.unseen(id); if (u.length) { openHunt(id); return; } shut(); await A.ok(el, id); },
    rehunt(el, id) { const a = V.get(id); if (a && toTen(a)) V.rehunt(id); },
    async rechk(el, id) { el.disabled = true; const r = await V.relay(); V.huntSel(id); if (r !== "on") say(M("いまはメールを送れません。少し待ってから、もう一度お試しください", "Sending is not available now. Please try again later", "目前无法发送，请稍后再试", "Ahora no se puede enviar. Inténtelo más tarde")); },
    async sig(el, id) { saveSig(el); const m = V.sigMiss(((V.runOf && V.runOf(V.get(id))) || {}).lang); await V.relay(); V.huntSel(id); if (m.length) setTimeout(() => fail(id, V.sigWhy(m), "sig"), 80); },
    open(el, id) { openEdit(id); }, save(el, id) { V.edit(id, vals(el.closest("dialog"))); shut(); say(M("保存しました", "Saved", "已保存", "Guardado")); },
    lead(el, id) { openLead(id); }, leadsave(el, id) { const x = leadOf(id); if (x) { vals(el.closest("dialog")).L.forEach((m) => { const s = x.l.ap.seq[m.i]; if (s) { if (s.body !== m.body) { s.ja = ""; s.ed = 1; } s.subj = m.subj; s.body = m.body; } }); try { W.saveTen(); } catch (e) { err("lsave", e); } } shut(); say(M("保存しました", "Saved", "已保存", "Guardado")); },
    sel(el, v) { const i = v.lastIndexOf(":"), id = v.slice(0, i), l = v.slice(i + 1), a = V.get(id); if (!a) return; const s = new Set(a.sel || []); if (s.has(l)) s.delete(l); else s.add(l); V.put(id, { sel: [...s] }); },
    stop(el, id) { V.stop(id); }, resume(el, id) { V.resume(id); }, thread(el, id) { const a = V.get(id); if (a) thread(a); },
    async fix(el, id) { const u = field(el, "url"); const m = await V.fix(id, u); if (m) { say(M("予定に入れました。確認の返信案を確かめてください", "Added to your schedule. Check the draft confirmation", "已加入日程，请确认回复草稿", "Añadido a la agenda. Revise el borrador")); const a = V.get(id); if (a) thread(a); } },
    ics(el, id) { const a = V.get(id); if (a && a.mt && fn("mt30Ics")) W.mt30Ics(a.mt); }, async one(el, id) { const r = await V.okOne(id); if (r === "sent") say(M("送りました", "Sent", "已发送", "Enviado")); },
    async more(el, id) { const c = card(el), h = await V.more(id); if (c && h) c.insertAdjacentHTML("afterend", h); }, db() { goPC("db"); }, statok(el, id) { V.statOk(id); },
    unlearn(el, id) { if (V.unlearn(id)) { const c = el.closest(".agt"); if (c) c.innerHTML = `<p class="agt-note">${E(M("取り消しました。もう使いません。", "Undone. It will not be used.", "已撤销，不再使用。", "Deshecho. No se usará."))}</p>`; } },
    undo(el, id) { if (V.undo(id)) { const c = el.closest(".agt"); if (c) c.innerHTML = `<p class="agt-note">${E(M("元に戻しました。", "Undone.", "已还原。", "Deshecho."))}</p>`; } },
    pick(el, v) { ask(v.slice(v.indexOf(":") + 1)); }, ask(el, i) { const x = ASKS()[+i]; if (x) { cnt("chip"); ask(x[1]); } }, docs() { goPC("docs"); },
    list() { listDlg(); }, view(el, k) { V.view(String(k).replace(/^agt:/, "")); }, shut, alloff(el, v) { V.setOff(v === "1"); if (el.closest("dialog")) listDlg(); say(v === "1" ? M("全部止めました", "All paused", "已全部暂停", "Todo en pausa") : M("再開しました", "Resumed", "已恢复", "Reanudado")); },
  };
  function reg() { const B = W.BCACT; if (!B || typeof B.on !== "function") return; Object.keys(A).forEach((k) => { try { B.on("agt." + k, (el) => { const v = el.getAttribute("data-arg") || ""; try { const r = A[k](el, v); if (r && r.catch) r.catch((e) => err("act." + k, e)); return r; } catch (e) { err("act." + k, e); } return undefined; }); } catch (e) { err("reg", e); } }); }
  reg();

  /* ───── やりとりの窓：この相手に頼んだ仕事が動いている時だけ1行 ───── */
  if (fn("openDMThread")) {
    const o = W.openDMThread;
    W.openDMThread = function (id) {
      const r = o.apply(this, arguments);
      try { if (on("th") && ten()) { const a = V.all().find((x) => x.th === String(id) && V.LIVE[x.st] && x.k === "chase" && x.uid === String(ten().uid || x.uid)), c = $("dmThread"); const old = $("agtTh"); if (old) old.remove(); if (a && c) { const d = DOC.createElement("div"); d.id = "agtTh"; d.innerHTML = V.card(a); c.insertAdjacentElement("beforebegin", d); } } } catch (e) { err("th", e); }
      return r;
    };
  }

  /* ───── スマホ：「AIに聞く」に頼めること・「承認」の中身はカードをそのまま出す ───── */
  function mobFix() {
    const S = mob(); if (!S) return; bar();
    const d = S.st.det; if (!d || d.kind !== "appr" || !/^q:agt:/.test(String(d.ix || ""))) return;
    const id = String(d.ix).slice(6), a = V.get(id), m = $("v110p-main"), f = DOC.querySelector("#v110mob .v110p-foot"); if (!a || !m || m.querySelector('.agt[data-agt="' + CSS.escape(id) + '"]')) return;
    const box = m.querySelector(".v110p-det"); if (!box) return; box.innerHTML = V.card(a); if (f) f.querySelectorAll(".v110p-acts").forEach((x) => x.remove());
  }
  V.mobFix = mobFix;
  try { const S = W.V110MOB_LOGIC; ["apprItems", "aiSuggest"].forEach((k) => { if (S && typeof S[k] === "function") { const o = S[k]; S[k] = function () { const r = o.apply(this, arguments); Promise.resolve().then(() => { try { mobFix(); } catch (e) { err("mobFix", e); } }); return r; }; } }); } catch (e) { err("mobHook", e); }

  /* ───── 描いた後の1回 ───── */
  // 画面を描いた直後と、ほかの層が入力欄を置き直した後（0.08・0.7・2.2 秒後に1回ずつ）。見張りは作らない
  let aT = []; const run1 = () => { try { DOC.querySelectorAll(".agt[data-agtsh]").forEach((e) => { e.removeAttribute("data-agtsh"); repaint(e.getAttribute("data-agt")); }); bar(); if (mob()) mobFix(); } catch (e) { err("after", e); } };
  const after = () => { run1(); aT.forEach(clearTimeout); aT = [80, 700, 2200].map((ms) => setTimeout(run1, ms)); };
  const wrapF = (o, k) => { if (!o || typeof o[k] !== "function") return; const f0 = o[k], f = function () { const r = f0.apply(this, arguments); after(); return r; }; try { Object.keys(f0).forEach((x) => { f[x] = f0[x]; }); } catch (e) { /* 印だけ */ } o[k] = f; };
  try { wrapF(W.RDX, "after"); ["render", "openAskAI", "dk16Open", "dk16Panel"].forEach((k) => wrapF(W, k)); } catch (e) { err("rdx", e); }
  DOC.addEventListener("click", (e) => { try { if (e.target && e.target.closest && e.target.closest('#rail,#sb,nav,[data-rd],[data-go],[data-v110]')) after(); } catch (x) { /* 無視 */ } }, true);
  // 会話の履歴から開き直した時：カードをいまの状態に直す
  if (fn("dk16Open")) { const o = W.dk16Open; W.dk16Open = function () { const r = o.apply(this, arguments); setTimeout(() => { try { DOC.querySelectorAll(".agt[data-agt]").forEach((e) => repaint(e.getAttribute("data-agt"))); } catch (e) { err("hist", e); } }, 200); return r; }; }
})();
