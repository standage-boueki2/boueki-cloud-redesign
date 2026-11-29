/* 22.04 deal：刷新版の見せ方。中身は logic_v2204deal.js（window.V104DEAL）
   No.609 書類をつくるの PI の上に1行：どの見積・条件の下書き（相手・保存日）から作ったか／入れなかった理由（あとで保存した受注内容の編集・販売先国に無い国の相手）。
          見積・条件の下書きの窓の「この下書きは見積書（PI）には入りません」を、今の動き（保存すると PI に入る）に書き直す。
   No.633 規制の画面（STEP 03 の箱）の「輸出管理（該非判定）」：「該非判定をしました」を押したら、その行で結果を選ぶ（選ぶまで記録しない）。
          前に日付だけ記録した商品は「結果を選ぶと済み」と結果のボタンを出す。該非判定書を求めない商品（G・H など）にも行を出す（STEP 03 には数えない）。
   No.624 見積の窓・✍ 署名の欄に「ローマ字の候補（要確認）」と、文面に入れていないメール・住所を1行。
   No.679 「3か月後」などの日付のボタンの近くに、決め方（今日から数えた同じ日付・無い日は月末）を1行。
   インラインの onclick・style は使わない（CSP）。外から来た文字は textContent。新しい文言は日・英・中・西。 */
(function () {
  "use strict";
  const RD = window.RDX;
  const V = window.V104DEAL;
  if (!RD || !V || window.__v104dealRd) return;
  window.__v104dealRd = 1;
  const W = window;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const M = V.M, F = V.F;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const toast = (s) => { try { if (typeof W.toast === "function") W.toast(s); } catch (e) { /* 無視 */ } };
  const setTxt = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };
  const mdh = (ms) => { try { const d = new Date(+ms); return isNaN(d) ? "" : (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); } catch (e) { return ""; } };
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  /* ══════ No.609 PI の上の1行 ══════ */
  function fixPi() {
    try {
      const dO = document.getElementById("dO");
      const S = dd() && dd().ship;
      const old = $$("[data-v104-deal-pi]");
      if (!dO || !S || S.poNo || !(S.v104q || S.v104qSkip)) { old.forEach((x) => x.remove()); return; }
      const Q = S.v104q, K = S.v104qSkip;
      let txt = "", warn = false, pid = "";
      if (Q) {
        pid = Q.pid;
        txt = F(M("この見積書（PI）は、見積・条件の下書き（相手：{n}{c}・{d} に保存）の数量・単価・建値・有効期限で作っています（まだ送っていません）。直すときは、下書きを開いて保存し直すか「受注内容を編集」で（あとで保存した方が入ります）。",
          "This PI uses the quantity, price, Incoterms and validity of your quote draft (buyer: {n}{c}, saved {d}; not sent). To change it, edit and save the draft again or use “Edit order details” (the later one is used).",
          "此报价单（PI）使用报价・条件草稿（对象：{n}{c}・{d} 保存）的数量・单价・价格条件・有效期制作（尚未发送）。如需修改，请重新打开草稿保存，或使用“编辑订单内容”（以较晚保存的为准）。",
          "Esta PI usa la cantidad, el precio, el Incoterm y la validez del borrador (comprador: {n}{c}, guardado {d}; no enviado). Para cambiarla, guarde de nuevo el borrador o use «Editar pedido» (se usa el más reciente)."),
          { n: Q.name || "—", c: Q.cty ? "・" + Q.cty : "", d: mdh(Q.at) });
      } else if (K.why === "edit") {
        pid = "";
        txt = F(M("見積・条件の下書き（{n}・{d}）より後に「受注内容を編集」で保存した値を入れています（入力を正としています）。下書きの値にするときは、下書きを開いて保存し直してください。",
          "The values saved later in “Edit order details” are used instead of the quote draft ({n}, {d}). To use the draft, open it and save it again.",
          "使用了在报价・条件草稿（{n}・{d}）之后通过“编辑订单内容”保存的值。如需使用草稿的值，请打开草稿重新保存。",
          "Se usan los valores guardados después en «Editar pedido» en lugar del borrador ({n}, {d}). Para usar el borrador, ábralo y guárdelo de nuevo."), { n: K.name || "—", d: mdh(K.at) });
      } else {
        warn = true;
        txt = F(M("見積・条件の下書きの相手（{n}・{c}）の国が、販売先国（{tg}）に無いため、PI に入れていません。「販売先国の選定」で{c}を確定するか、販売先国の相手で下書きを作ってください。",
          "The quote draft’s buyer ({n}, {c}) is not in your target countries ({tg}), so the draft is not used in the PI. Confirm {c} in “Choose target countries” or draft a quote for a buyer in a target country.",
          "报价・条件草稿的对象（{n}・{c}）所在国家不在销售国（{tg}）中，因此未用于 PI。请在“选择销售国”中确定{c}，或为销售国的对象制作草稿。",
          "El comprador del borrador ({n}, {c}) no está en sus países objetivo ({tg}); el borrador no se usa en la PI."), { n: K.name || "—", c: K.cty || "—", tg: (K.tg || []).join("・") || "—" });
      }
      let p = old[0]; old.slice(1).forEach((x) => x.remove());
      if (!p) { p = mk("p", "v104d-pi"); p.setAttribute("data-v104-deal-pi", "1"); p.setAttribute("role", "note"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-zskeep", "1"); p.appendChild(mk("span")); }
      p.classList.toggle("warn", warn);
      setTxt(p.firstChild, txt);
      let b = $("[data-v104-deal-openq]", p);
      if (Q || K.why === "edit") {
        if (!b) { b = mk("button", "btn g"); b.type = "button"; b.setAttribute("data-v104-deal-openq", "1"); p.appendChild(b); }
        b.setAttribute("data-pid", pid);
        setTxt(b, M("見積・条件の下書きを開く", "Open the quote draft", "打开报价・条件草稿", "Abrir el borrador"));
      } else if (b) b.remove();
      const v3 = $("[data-v103-deal-pib]");
      const tgt = v3 && v3.nextElementSibling === dO ? v3 : dO;
      if (p.nextElementSibling !== tgt || p.parentNode !== tgt.parentNode) tgt.insertAdjacentElement("beforebegin", p);
    } catch (e) { err("fixPi", e); }
  }
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v104-deal-openq]"); if (!b) return;
    e.preventDefault();
    try { if (typeof W.v101dealQuote === "function") W.v101dealQuote(b.getAttribute("data-pid") || undefined); } catch (x) { err("openq", x); }
  }, false);

  /* 「受注内容を編集」をお相手をそのまま（見積の下書きの相手）で保存したとき：保存する相手は見本のまま（22.03 deal の PB と同じ）。
     そうしないと、数量を直しただけで、見積を出しただけの相手が「自分で入れた相手」＝分析の「受注」に数えられる（22.03 deal が下書きの相手を入れ直す） */
  const PB = { a: null };
  document.addEventListener("click", (e) => {
    const g = e.target && e.target.closest && e.target.closest("#seGo"); if (!g) return;
    try { const S = dd() && dd().ship; const b = document.getElementById("seB"); PB.a = S && S.v104q && S.v104q.was && b && b.value.trim() === S.v104q.name ? { name: S.v104q.name, was: S.v104q.was, uid: String((ten() || {}).uid || "") } : null; } catch (x) { PB.a = null; }
  }, true);
  document.addEventListener("click", (e) => {
    const g = e.target && e.target.closest && e.target.closest("#seGo"); if (!g || !PB.a) return;
    const A = PB.a; PB.a = null;
    setTimeout(() => {
      try {
        const t = ten();
        if (t && String(t.uid || "") === A.uid && t.shipEdit && typeof t.shipEdit === "object" && t.shipEdit.buyer === A.name) {
          t.shipEdit.buyer = A.was;
          try { if (typeof W.saveTen === "function") W.saveTen(); } catch (x) { /* 次の保存で */ }
          try { if (typeof W.syncTenant === "function") W.syncTenant(); } catch (x) { /* 次の作り直しで */ }
        }
      } catch (x) { err("seGo pb", x); }
    }, 0);
  }, false);

  /* 見積・条件の下書きの窓：PI に入ることを書く */
  const QW = '[data-v101-deal-win="quote"]';
  function fixQwin() {
    try {
      $$(QW).forEach((win) => {
        $$(".v101d-src", win).forEach((p) => {
          if (p.dataset.v104) return;
          if (!/見積書（PI）には入りません|not copied into the PI/.test(p.textContent || "")) return;
          p.dataset.v104 = "1";
          setTxt(p, M("保存すると、この下書きの数量・単価・建値・支払・有効期限と相手が、見積書（PI）に入ります（いちばん新しく保存した下書き。相手の国は販売先国のどれかであること）。相手に送るのは、貴社が「点検して相手に送る」を押したときだけです。",
            "When saved, this draft’s quantity, price, Incoterms, payment, validity and buyer are used in the PI (the most recently saved draft; the buyer must be in a target country). Nothing is sent until you press “Check and send”.",
            "保存后，此草稿的数量・单价・价格条件・付款・有效期和对象将用于报价单（PI）（以最新保存的草稿为准；对象须在销售国中）。只有在贵司点击“检查后发送”时才会发送。",
            "Al guardar, la cantidad, el precio, el Incoterm, el pago, la validez y el comprador de este borrador se usan en la PI (el borrador más reciente; el comprador debe estar en un país objetivo). No se envía nada hasta pulsar «Revisar y enviar»."));
        });
        const topi = $("[data-v101-deal-topi]", win);
        if (topi && !topi.dataset.v104) { topi.dataset.v104 = "1"; setTxt(topi, M("この下書きで作った見積書（PI）を見る（STEP 07）", "See the PI made from this draft (STEP 07)", "查看用此草稿制作的报价单（PI）（STEP 07）", "Ver la PI hecha con este borrador (PASO 07)")); }
        // No.624 署名の名前（ローマ字の候補）・入れていないメール・住所
        const out = $("[data-v101-deal-qout]", win);
        const miss = out && $(".v101d-miss", out);
        if (miss && /[：:]\s*$/.test(miss.textContent || "")) setTxt(miss, M("相手に出す前に埋める所：ありません（文面はそのまま送れる形です。送る前に中身を確かめてください）", "Nothing left to fill in before sending (check the content before you send it).", "发送前需填写的项目：无（文案可直接发送，发送前请确认内容）", "No falta nada antes de enviar (revise el contenido)."));
        if (out && out.firstChild) {
          let n = $("[data-v104-deal-sig]", out);
          const R = V.sigRom();
          const dr = Array.isArray(V.sigDropped) ? V.sigDropped : [];
          const parts = [];
          if (R) parts.push(F(M("署名の名前は、ログインの名前「{ja}」から作ったローマ字の候補「{c}」です（要確認）。違うときは AIバイヤー開拓の「✍ 署名」で直してください（保存すると以後はその表記）。", "The signature name “{c}” is a romanized guess from your login name “{ja}” (please check). Fix it in “✍ Signature” of AI buyer outreach if needed.", "签名中的姓名“{c}”是根据登录名“{ja}”生成的罗马字候选（请确认）。如有误，请在 AI 买家开拓的“✍ 签名”中修改。", "El nombre de la firma «{c}» es una romanización sugerida de «{ja}» (compruébelo)."), { ja: R.ja, c: R.cand }));
          if (dr.length) parts.push(M("メール・住所など未登録の項目は、文面の署名に入れていません（「✍ 署名」に入れると入ります）。", "Unregistered items such as e-mail and address are left out of the signature (add them in “✍ Signature”).", "未登记的邮箱・地址等未写入签名（在“✍ 签名”中填写后会加入）。", "Los datos no registrados (correo, dirección) no se incluyen en la firma."));
          if (!parts.length) { if (n) n.remove(); }
          else {
            if (!n) { n = mk("p", "v104d-note"); n.setAttribute("data-v104-deal-sig", "1"); n.setAttribute("data-noi18n", "1"); n.setAttribute("data-zskeep", "1"); const sum = $(".v101d-sum", out) || out.firstChild; sum.insertAdjacentElement("afterend", n); }
            n.classList.toggle("warn", !!R);
            setTxt(n, parts.join(" "));
          }
        }
      });
    } catch (e) { err("fixQwin", e); }
  }

  /* ══════ No.624 ✍ 署名の欄 ══════ */
  function fixSig() {
    try {
      const box = document.getElementById("v79sig"); if (!box) return;
      const R = V.sigRom();
      let n = $("[data-v104-deal-signote]", box);
      if (!R) { if (n) n.remove(); return; }
      if (!n) { n = mk("p", "v104d-note warn"); n.setAttribute("data-v104-deal-signote", "1"); n.setAttribute("data-noi18n", "1"); n.setAttribute("data-zskeep", "1"); const at = $(".v79fs", box); if (at) at.insertAdjacentElement("beforebegin", n); else box.appendChild(n); }
      setTxt(n, F(M("お名前（英字）は、ログインの名前「{ja}」から作ったローマ字の候補「{c}」を入れています（要確認）。正しい綴りに直して「署名を保存」を押すと、以後はその表記になります。", "“Name” shows “{c}”, a romanized guess from your login name “{ja}” (please check). Correct it and press “Save signature”.", "“姓名（英文）”中填入了根据登录名“{ja}”生成的罗马字候选“{c}”（请确认）。请改为正确拼写后点击“保存签名”。", "El nombre muestra «{c}», una romanización sugerida de «{ja}» (compruébelo) y guarde la firma."), { ja: R.ja, c: R.cand }));
      // 22.01.2 の「英字ではないため署名に入れず」の注は、候補を入れたので外す
      $$("[data-v101-buyer-signote]", box).forEach((x) => { const t = x.textContent || ""; if (/英字ではないため|is not in Latin/.test(t) && !x.dataset.v104) { x.dataset.v104 = "1"; x.textContent = t.replace(/ ?名前「[^」]*」は英字ではないため[^。]*。[^。]*。/, ""); } });
    } catch (e) { err("fixSig", e); }
  }

  /* ══════ No.633 規制の画面の「輸出管理（該非判定）」 ══════ */
  const RES = () => [["non", M("非該当（輸出許可は要りません）", "Not listed (no export licence needed)", "非该当（无需出口许可）", "No incluido (sin licencia)")], ["lic", M("該当（輸出許可を取得済み）", "Listed (licence obtained)", "该当（已取得出口许可）", "Incluido (licencia obtenida)")], ["need", M("該当（輸出許可はまだ）", "Listed (licence not yet obtained)", "该当（尚未取得出口许可）", "Incluido (licencia pendiente)")]];
  function chooser(li, did) {
    let c = $("[data-v104-deal-xcc]", li);
    if (!c) {
      c = mk("div", "v104d-xcc"); c.setAttribute("data-v104-deal-xcc", "1"); c.setAttribute("data-noi18n", "1"); c.setAttribute("role", "group"); c.setAttribute("data-zskeep", "1");
      c.appendChild(mk("span"));
      RES().forEach(([k, l]) => { const b = mk("button", "btn g", l); b.type = "button"; b.setAttribute("data-v104-deal-xcset", k); c.appendChild(b); });
      if (!did) { const x = mk("button", "btn g", M("やめる", "Cancel", "取消", "Cancelar")); x.type = "button"; x.setAttribute("data-v104-deal-xcno", "1"); c.appendChild(x); }
      (li.querySelector(".v100f-tx") || li).appendChild(c);
    }
    const at = did === "1" ? "—" : String(did).replace(/:\d\d$/, "");
    setTxt(c.firstChild, did
      ? F(M("結果を選ぶと「済み」になります（判定の記録 {at}・結果は見積書（PI）と書類にも入ります。該当なら輸出許可が要ります）。", "Choose the result to finish (classified {at}; the result is also used in the PI and documents — a listed item needs an export licence).", "选择结果后即为“已完成”（判定记录 {at}；结果也用于报价单（PI）和单证，该当时需要出口许可）。", "Elija el resultado para terminar (clasificado {at}; se usa también en la PI y los documentos)."), { at })
      : M("結果を選ぶと記録します（結果は見積書（PI）と書類にも入ります。該当なら輸出許可が要ります）。", "Choose the result to record it (also used in the PI and documents — a listed item needs an export licence).", "选择结果后即记录（结果也用于报价单（PI）和单证，该当时需要出口许可）。", "Elija el resultado para registrarlo (se usa también en la PI y los documentos)."));
    return c;
  }
  function fixXc() {
    try {
      const box = document.getElementById("v100fReg"); if (!box || !V.opt.xcAtomic) return;
      const F3 = W.V100FLOW; if (!F3 || !F3.step3) return;
      const r = F3.step3();
      const x = (r.it || []).find((y) => y && y.k === "xc");
      const li = $("li.v100f-xc", box);
      if (x && li) {
        if (x.v104did && !li.classList.contains("ok")) {
          const st = $(".v100f-st", li); setTxt(st, M("結果がまだ（選ぶと済み）", "Result not recorded (choose it to finish)", "尚无结果（选择后完成）", "Falta el resultado"));
          const b = $('[data-v100f="xc"]', li); if (b) b.hidden = true;
          chooser(li, x.v104did);
        } else if (!li.classList.contains("ok") && li.dataset.v104open === "1") chooser(li, "");
        else { $$("[data-v104-deal-xcc]", li).forEach((c) => c.remove()); const b = $('[data-v100f="xc"]', li); if (b) b.hidden = false; }
        // 済み（結果あり）の行の選び（22.03 deal）：空の選択肢は「結果を外す」（外すと「結果がまだ」に戻る）
        if (li.classList.contains("ok")) { const o0 = $('[data-v103-deal-xcres] option[value=""]', li); if (o0) setTxt(o0, M("（結果を外す）", "(remove the result)", "（移除结果）", "(quitar el resultado)")); }
      }
      // 該非判定書を求めない商品：行を出す（STEP 03 には数えない）
      const I = V.opt.xcInfo ? V.xcInfo() : null;
      let p = $("[data-v104-deal-xci]", box);
      if (!I) { if (p) p.remove(); return; }
      if (!p) {
        p = mk("p", "v104d-xci"); p.setAttribute("data-v104-deal-xci", "1"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-zskeep", "1");
        p.appendChild(mk("b")); p.appendChild(mk("span"));
        const head = $(".v100f-rh", box); if (head) head.insertAdjacentElement("afterend", p); else box.insertBefore(p, box.firstChild);
      }
      setTxt(p.firstChild, M("輸出管理（該非判定）", "Export control (classification)", "出口管理（该非判定）", "Control de exportaciones (clasificación)"));
      const recd = V.EC_DONE.indexOf(I.res) >= 0;
      const lbl = (RES().find((y) => y[0] === I.res) || [])[1] || "";
      setTxt(p.childNodes[1], recd
        ? F(M("：記録あり「{r}」。この商品・国では、規制の表は該非判定書を求めていないため、STEP 03 の数には入れていません。", ": recorded “{r}”. The regulation table does not require a classification sheet for this product and country, so it is not counted in STEP 03.", "：已记录“{r}”。法规表未要求本商品・国家提供该非判定书，因此不计入 STEP 03。", ": registrado «{r}». No se exige para este producto y país; no cuenta en el PASO 03."), { r: lbl })
        : M("：この商品・国では、規制の表は該非判定書を求めていません（リスト規制の対象になりやすい機械・電子部品・化学品などではないため。要確認）。STEP 03 の数には入れません。取引先から該非判定書（非該当の証明）を求められたら、ここで記録できます。", ": the regulation table does not require a classification sheet for this product and country (it is not a typical list-controlled item such as machinery, electronics or chemicals; to be confirmed). It is not counted in STEP 03. If a buyer asks for a non-applicability statement, record it here.", "：法规表未要求本商品・国家提供该非判定书（并非机械・电子零件・化学品等易受清单管制的商品，待确认）。不计入 STEP 03。如客户要求提供非该当证明，可在此记录。", ": no se exige hoja de clasificación para este producto y país (no es un artículo típico de control). No cuenta en el PASO 03."));
      let b = $("[data-v104-deal-xcinfo]", p);
      if (!b) { b = mk("button", "btn g"); b.type = "button"; b.setAttribute("data-v104-deal-xcinfo", "non"); p.appendChild(b); }
      b.setAttribute("data-v104-deal-xcinfo", recd ? "undo" : "non");
      setTxt(b, recd ? M("記録を取り消す", "Undo", "撤销记录", "Deshacer") : M("非該当として記録", "Record as not listed", "记录为非该当", "Registrar como no incluido"));
    } catch (e) { err("fixXc", e); }
  }
  // 「該非判定をしました」：その場で結果を選ぶ（選ぶまで記録しない）
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest('#v100fReg [data-v100f="xc"]');
    if (!b || !V.opt.xcAtomic) return;
    e.preventDefault(); e.stopImmediatePropagation();
    try { const li = b.closest("li"); if (li) { li.dataset.v104open = "1"; b.hidden = true; chooser(li, ""); } } catch (x) { err("xcopen", x); }
  }, true);
  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const s = t.closest("[data-v104-deal-xcset]"), no = t.closest("[data-v104-deal-xcno]"), inf = t.closest("[data-v104-deal-xcinfo]");
    if (!s && !no && !inf) return;
    e.preventDefault();
    try {
      if (no) { const li = no.closest("li"); if (li) { delete li.dataset.v104open; } no.closest("[data-v104-deal-xcc]").remove(); const bb = li && $('[data-v100f="xc"]', li); if (bb) bb.hidden = false; return; }
      const st = s ? s.getAttribute("data-v104-deal-xcset") : inf.getAttribute("data-v104-deal-xcinfo") === "undo" ? "" : "non";
      const ok = V.xcRecord(st);
      const lbl = (RES().find((y) => y[0] === st) || [])[1] || "";
      if (ok) toast(st ? F(M("該非判定の結果を記録しました：{r}（見積書（PI）・書類にも入ります・取り消せます）", "Classification recorded: {r} (also used in the PI and documents; you can undo)", "已记录该非判定结果：{r}（也用于报价单（PI）和单证，可撤销）", "Clasificación registrada: {r}"), { r: lbl }) : M("該非判定の記録を取り消しました", "Classification record removed", "已撤销该非判定记录", "Registro eliminado"));
      const li = s && s.closest("li"); if (li) delete li.dataset.v104open;
      setTimeout(() => { try { if (W.V100FLOW && W.V100FLOW.paintReg) W.V100FLOW.paintReg(); } catch (x) { /* 無視 */ } try { if (typeof W.syncTenant === "function") W.syncTenant(); } catch (x) { /* 無視 */ } apply(); }, 120);
    } catch (x) { err("xcset", x); }
  }, false);

  /* ══════ No.679 日付のボタンの近くに決め方 ══════ */
  function fixCal() {
    try {
      const today = typeof W.v83pxToday === "function" ? W.v83pxToday() : "";
      $$(".v96p-qd, .v92prod-qd").forEach((q) => {
        const nx = q.nextElementSibling;
        if (nx && nx.hasAttribute && nx.hasAttribute("data-v104-deal-cal")) return;
        const p = mk("p", "nn v104d-cal", V.calRule(today)); p.setAttribute("data-v104-deal-cal", "1"); p.setAttribute("data-noi18n", "1"); p.setAttribute("data-zskeep", "1");
        q.insertAdjacentElement("afterend", p);
      });
    } catch (e) { err("fixCal", e); }
  }

  /* ══════ いつ描くか ══════ */
  function apply() { try { fixPi(); fixQwin(); fixSig(); fixXc(); fixCal(); } catch (e) { err("apply", e); } }
  V.apply = apply;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v104deal) { RD.after = function () { const r = a0.apply(this, arguments); try { apply(); } catch (e) { /* 無視 */ } return r; }; RD.after.__v104deal = 1; }
  let mt = 0;
  try { new MutationObserver(() => { if (mt) return; mt = setTimeout(() => { mt = 0; apply(); }, 150); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("mo", e); }
  setInterval(() => { if (!document.hidden) apply(); }, 2500);
})();
