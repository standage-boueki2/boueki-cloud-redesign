/* 22.37 */
(function () {
  "use strict";
  const W = window, D = document, V = W.VC25;
  if (!V || V.DC) return;
  const { M, esc: E, btn, act: A } = V, C = (V.DC = {}), ST = ["have", "find", "none"];
  const LB = () => ({ have: M("持っている", "Have it", "有", "Lo tenemos"), find: M("所在を確かめる", "Need to look for it", "需要确认在哪里", "Hay que buscarlo"), none: M("持っていない", "Don't have it", "没有", "No lo tenemos") });
  // 書類の名前は、今ある「書類の種類」（D30_TYPES）と同じ。業種で要る物だけを出す
  const B0 = ["カタログ・営業資料", "価格表", "商品写真・画像"], SP = "規格書・仕様書", IN = "成分表", SD = "SDS", LA = "ラベル・パッケージ", TE = "検査・分析成績書", CE = "証明書・認証";
  const BY = { food: [IN, LA, TE, CE], alcohol: [IN, LA, TE], supp: [IN, LA, TE, CE], cosme: [IN, SD, LA, TE], fresh: [SP, TE, CE], med: [SP, LA, TE, CE], ind: [SP, SD, TE, CE], elec: [SP, SD, TE, CE], goods: [IN, LA, TE], car: [SP, CE], other: [SP, SD, TE] };
  C.prof = (t) => V.safe(() => W.V110MUST_LOGIC.type(t).prof, "") || "other";
  C.list = (t) => B0.concat(BY[C.prof(t)] || BY.other);
  const guess = (n) => V.safe(() => W.d30Guess(n, ""), "");
  // もう入っているか：預けた書類・取り込んだ資料・登録ずみの表と写真
  C.got = (t, k) => {
    if (!t) return false; const it = t.item || "", co = t.co || "";
    if (V.safe(() => W.v30List("docs", (d) => d.type === k && W.d30Visible(d) && (!d.item || !it || d.item === it) && (!d.co || !co || d.co === co)).length > 0, false)) return true;
    if ((t.sources || []).some((s) => s && s.name && guess(s.name) === k)) return true;
    if (k === IN) return (t.compRows || []).length > 0; if (k === "価格表") return (t.priceRows || []).length > 0;
    if (k === "商品写真・画像") return !!(t.assets && (t.assets.ph || []).filter(Boolean).length); return false;
  };
  C.get = (t, k) => { const o = t && t.vcDoc && t.vcDoc[k]; return o && ST.indexOf(o.v) >= 0 ? o.v : ""; };
  C.set = (t, k, v) => { if (!t || ST.indexOf(v) < 0) return false; t.vcDoc = Object.assign({}, t.vcDoc || {}); t.vcDoc[k] = { v, at: V.now(), by: V.who() }; V.safe(() => W.v30Persist()); return true; };
  // 2台で別々の書類を選んだ時は、書類ごとに、後から選んだ方を残す
  V.wrap("v16UnionInto", (f0) => function (DST, SRC) {
    let r = f0.apply(this, arguments);
    try { (SRC || []).forEach((s) => { const a = s && s.vcDoc, d = a && (DST || []).find((x) => x && x.co === s.co && x.item === s.item); if (!d || d === s) return; const o = Object.assign({}, d.vcDoc || {}); let c = 0; Object.keys(a).forEach((k) => { if (a[k] && (+a[k].at || 0) > (+(o[k] || {}).at || 0)) { o[k] = a[k]; c = 1; } }); if (c) { d.vcDoc = o; r = true; } }); } catch (e) { V.err("docSync", e); }
    return r;
  });
  // [{k, got, v}]
  C.rows = (t) => C.list(t).map((k) => { const got = C.got(t, k); return { k, got, v: got ? "" : C.get(t, k) }; });
  C.none = (t) => C.rows(t).filter((r) => r.v === "none").map((r) => r.k);
  const nm = (k) => { const l = V.lang(); if (l === "ja") return k; const d = V.safe(() => I18N.dict[l], null) || {}; return d[k] || V.safe(() => W.i18nStr(k, d), "") || k; }; // eslint-disable-line no-undef

  function html(t) {
    const R = C.rows(t), L = LB(), nf = R.filter((r) => r.v === "find").length, nh = R.filter((r) => r.v === "have").length;
    return `<div class="rd-card"><h3>${E(M("資料は、手元にありますか？", "Do you have these documents?", "手头有这些资料吗？", "¿Tiene estos documentos?"))}</h3><div class="vc25-dl">${R.map((r, i) => `<div class="vc25-dr"${r.got ? "" : ` role="radiogroup" aria-label="${E(nm(r.k))}"`}><span class="vc25-dn">${E(nm(r.k))}</span>${r.got ? `<span class="vc25-dg">✓ ${E(M("入っています", "Already in", "已录入", "Ya está"))}</span>` : `<div class="vc25-do">${ST.map((s) => `<label class="vc25-dp"><input type="radio" name="vc25d${i}" value="${s}" data-vcd="${E(r.k)}"${r.v === s ? " checked" : ""}><span>${E(L[s])}</span></label>`).join("")}</div>`}</div>`).join("")}</div>${nf || nh ? `<div class="vc25-bs">${nh ? btn("dc-up", M(`持っている資料を入れる（${nh}件）`, `Add the ones you have (${nh})`, `录入已有资料（${nh}份）`, `Añadir los que tiene (${nh})`)) : ""}${nf ? btn("dc-ask", M(`社内に提出をお願いする（${nf}件）`, `Ask a colleague for them (${nf})`, `请公司内部提交（${nf}份）`, `Pedirlos a un compañero (${nf})`), { q: nh ? 1 : 0 }) : ""}</div>` : ""}</div>`;
  }
  C.html = html;
  /* ───── 置き場所：①ヒアリングの始めるカードのすぐ下。4工程の画面が描き直されるたびに入れ直す ───── */
  function put() {
    const w = D.getElementById("v129"); if (!w) return; const b = w.querySelector(".v129-body"), old = w.querySelector("#vc25doc"), H = D.documentElement.classList, ok = V.on("doc3") && V.shipper() && !!V.ten(); if (H.contains("vc25-dc") !== ok) H.toggle("vc25-dc", ok); if (!V.on("doc3") || !V.shipper() || w.getAttribute("data-t") !== "hear" || !b) { if (old) old.remove(); return; }
    const f = b.querySelector(":scope>.rd-card"), t = V.ten(); if (!f || !t) return; const h = html(t); let x = old; if (x && x.__h === h) return; const y = W.scrollY;
    if (!x) { x = D.createElement("section"); x.id = "vc25doc"; x.className = "vc25"; x.setAttribute("data-noi18n", "1"); f.insertAdjacentElement("afterend", x); } x.__h = h; x.innerHTML = h; if (W.scrollY !== y) W.scrollTo(0, y);
  }
  C.put = put;
  function attach() { const w = D.getElementById("v129"); if (!w) return; if (!w.__vc25d) { w.__vc25d = 1; new MutationObserver(() => { try { put(); } catch (e) { V.err("docMo", e); } }).observe(w, { childList: true }); } put(); }
  try { const RD = W.RDX, a0 = RD && RD.after; if (typeof a0 === "function") { const f = function () { const r = a0.apply(this, arguments); try { attach(); } catch (e) { V.err("docAfter", e); } return r; }; Object.keys(a0).forEach((k) => { f[k] = a0[k]; }); f.__vc25d = 1; RD.after = f; } } catch (e) { V.err("docWrap", e); }

  D.addEventListener("change", (e) => {
    const x = e.target; if (!x || !x.getAttribute || !x.getAttribute("data-vcd")) return; try {
      const t = V.ten(), k = x.getAttribute("data-vcd"); C.set(t, k, x.value); const n = D.querySelector("#vc25doc"); if (n) n.__h = ""; put(); const z = Array.from(D.querySelectorAll("#vc25doc input[data-vcd]")).find((i) => i.getAttribute("data-vcd") === k && i.value === x.value); if (z) z.focus({ preventScroll: true });
      if (x.value === "none") V.say(M("わかりました。用意のしかたは、AI商社マンが提案します", "Got it. The AI will suggest how to prepare it", "明白了。AI 会建议如何准备", "Entendido. La IA propondrá cómo prepararlo"));
    } catch (y) { V.err("docSet", y); }
  });
  A["dc-up"] = () => W.RDX.goKey("up");
  // 今ある「書類の提出を依頼する」を開き、所在を確かめる書類に印を付けておく。期限は3営業日後（変えられる）
  A["dc-ask"] = () => {
    const L = C.rows(V.ten()).filter((r) => r.v === "find").map((r) => r.k); if (!L.length) return; W.d30ReqNew(); const box = D.getElementById("d30ri"); if (!box) return;
    box.querySelectorAll("input[type=checkbox]").forEach((c) => { c.checked = L.indexOf(c.value) >= 0; }); const d = D.getElementById("d30rd"); if (d && !d.value) { const at = V.IQ && V.IQ.biz ? V.IQ.biz(V.now(), 3) : V.now() + 3 * 864e5; d.value = V.ymd(at); }
  };

  /* ───── 4工程の AI の材料に足す（選んだ物がある時だけ） ───── */
  C.txt = (t) => { const o = { have: "持っている（まだ入れていない）", find: "あるか確かめている", none: "持っていない" }, L = C.rows(t).filter((r) => r.v); return L.length ? L.map((r) => "・" + r.k + "：" + o[r.v]).join("\n") : ""; };
  try { const F = W.V129FLOW; if (F && typeof F.mats === "function") { const m0 = F.mats; F.mats = async function (T) { const L = await m0.apply(this, arguments); try { const x = V.on("doc3") ? C.txt(T) : ""; if (x && Array.isArray(L)) L.push({ id: "M" + (L.length + 1), t: "手元の資料", x, d: "" }); } catch (e) { V.err("docMats", e); } return L; }; C.mat = 1; } } catch (e) { V.err("docMatsW", e); }
})();
