/* 22.13 ai の画面の側（logic_v2213ai.js と組。最上位 window.V113AI）
   ・P1・W1 ［この3か国で確定］を押したとき（今ある確定の関数を呼ぶ）。21.92 の確かめの窓（進出希望国の置き換え）が出たら、押された後にもう一度見る。
       確定した後に会話の履歴から戻った答えのボタンは「✅ 確定済み：国名」に（押しても何も変わらないボタンを残さない）。
   ・P10 タスク（今日やること）の「Web調査メモ」が「確認できませんでした」のとき（または Web 検索ができなかったとき）、同じ札の中に
       理由と代わりの確かめ先（STANDAGE に相談する［相談する］）を出す。［相談する］はお問い合わせの窓（s30TkNew）を件名・内容を入れて開く（送るのは利用者）。
   描き直しは、画面の切り替え（RDX.after）の後に1回と押したときだけ。見張りのタイマー・常時の MutationObserver は使わない。
   CSP：インラインの onclick・style 属性は使わない。外から来た文字（AI の Web 調査メモ）は textContent で入れる。 */
(function () {
  "use strict";
  const W = window, D = document;
  const V = W.V113AI;
  if (!V || W.V113AI_RD) return;
  const R = (W.V113AI_RD = { n: { mark: 0, web: 0, ask: 0, after: 0 } });
  const M = V.M, F = V.F, err = V.e, on = V.on;
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const G = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const curPage = () => { try { return typeof cur !== "undefined" ? cur : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const mk = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

  /* ───── P1・W1 確定済みの印 ───── */
  function mark() {
    try {
      const ch = V.chosen();
      $$("button[data-v113ai-ok]").forEach((b) => {
        if (!ch.length || !on("cty")) { if (b.classList.contains("v113ai-isdone")) { b.classList.remove("v113ai-isdone"); b.disabled = false; if (b.__v113t) b.textContent = b.__v113t; } return; }
        if (!b.__v113t) b.__v113t = b.textContent;
        const t = "✅ " + F(M("確定済み：{c}", "Confirmed: {c}", "已确定：{c}", "Confirmados: {c}"), { c: ch.join("・") });
        if (b.textContent !== t) b.textContent = t;
        b.classList.add("v113ai-isdone"); b.disabled = true; R.n.mark++;
      });
    } catch (e) { err("mark", e); }
  }
  R.mark = mark;

  /* ───── P10 Web調査メモ ───── */
  const NG = /確認できませんでした|確認できず|確認できない|見つかりませんでした|見つかりません|見当たりませんでした|情報がありませんでした|could not be (?:confirmed|found)|not (?:be )?(?:confirmed|found)|no (?:relevant )?information/i;
  function rec() { try { const f = G("todayAIRec"); return f ? f() : null; } catch (e) { return null; } }
  function webUsed(ai) { try { const f = G("v70dashTdWeb"); const x = f ? f(ai) : null; return x ? !!x.used : null; } catch (e) { return null; } }
  function webCard() {
    // 見出しの 🌐（言語によらない）と、その下の調査メモの文（p.tdd）で見分ける
    const w = D.getElementById("well") || D;
    const h = $$("h3", w).find((x) => /🌐/.test(x.textContent || "") && x.parentElement && x.parentElement.querySelector(":scope > p.tdd"));
    return h ? h.parentElement : null;
  }
  function decorateWeb() {
    try {
      const card = webCard();
      const old = D.querySelector(".v113ai-web");
      if (!on("web") || curPage() !== "today" || !card) { if (old && (!card || !card.contains(old) || !on("web"))) old.remove(); return; }
      const ai = rec();
      const txt = String((ai && ai.web) || "");
      const used = webUsed(ai);
      const noWeb = used === false || !!(ai && ai.v97noWeb);
      // 出すのは「確認できませんでした」の類いのとき、またはメモが空で Web 検索ができなかったときだけ（中身のあるメモには足さない）
      if (!(NG.test(txt) || (noWeb && !txt.trim()))) { if (old) old.remove(); return; }
      if (old && card.contains(old) && old.getAttribute("data-k") === (noWeb ? "noweb" : "ng") + ":" + V.lang()) return;
      if (old) old.remove();
      const box = mk("div", "v113ai-web");
      box.setAttribute("data-v113ai", "web");
      box.setAttribute("data-k", (noWeb ? "noweb" : "ng") + ":" + V.lang());
      box.setAttribute("data-noi18n", "1");
      // 確かめられなかった中身（22.07 zua が空にした「Webでは確認できませんでした。」の代わりに、何が確かめられなかったかを1行で）
      const what = mk("p", "v113ai-wr");
      what.appendChild(mk("b", "", M("確かめられなかったこと：", "Not confirmed: ", "未能确认：", "No confirmado: ")));
      what.appendChild(D.createTextNode(M("この会社・この商品の海外展開の最新の動き", "recent overseas moves of this company and product", "本公司・本商品海外拓展的最新动向", "los últimos movimientos internacionales de esta empresa y producto")));
      const why = mk("p", "v113ai-wr");
      why.appendChild(mk("b", "", M("理由：", "Why: ", "原因：", "Motivo: ")));
      why.appendChild(D.createTextNode(noWeb
        ? M("Web 検索がつながらなかったため、登録データだけで「今日やること」を作りました。", "Web search was unavailable, so today's tasks were made from your registered data only.", "无法使用网络搜索，因此仅根据登记数据生成了“今天要做的事”。", "La búsqueda web no estaba disponible; las tareas se hicieron solo con sus datos.")
        : M("Web 検索では、この会社・商品の海外展開の記事や発表が見つかりませんでした（公開されている情報が少ない会社ではよくあります）。", "The web search found no articles or announcements about this company's overseas business (common for companies with little public information).", "网络搜索未找到本公司・商品海外拓展的报道或公告（公开信息较少的公司常有此情况）。", "La búsqueda web no encontró artículos ni anuncios sobre la actividad internacional de esta empresa (habitual si hay poca información pública).")));
      const alt = mk("div", "v113ai-wa");
      const at = mk("p", "", null);
      at.appendChild(mk("b", "", M("代わりの確かめ先：", "Instead, ask: ", "替代确认途径：", "En su lugar: ")));
      at.appendChild(D.createTextNode(M("STANDAGE に相談する（担当が業界の情報や現地の取引先から調べます）", "STANDAGE (your contact checks industry sources and local partners)", "咨询 STANDAGE（负责人会从行业信息和当地合作方调查）", "STANDAGE (su contacto consulta fuentes del sector y socios locales)")));
      const b = mk("button", "btn v113ai-ask", M("相談する", "Ask STANDAGE", "咨询", "Consultar"));
      b.type = "button"; b.setAttribute("data-v113ai-ask", "web");
      alt.appendChild(at); alt.appendChild(b);
      box.appendChild(what); box.appendChild(why); box.appendChild(alt);
      card.appendChild(box);
      R.n.web++; V.n.web++;
    } catch (e) { err("web", e); }
  }
  R.decorateWeb = decorateWeb;
  function askWeb() {
    try {
      V.n.ask++; R.n.ask++;
      const T = (typeof TEN !== "undefined" && TEN) || {}; // eslint-disable-line no-undef
      const item = String(T.item || "").slice(0, 60), co = String(T.co || "").slice(0, 60);
      const tk = G("s30TkNew");
      if (!tk) { V.say(M("この画面からは送れません。「やりとり」から STANDAGE の担当に相談してください。", "Cannot send from here. Please ask your STANDAGE contact from Messages.", "无法从此画面发送。请在“往来”中咨询 STANDAGE 负责人。", "No se puede enviar desde aquí. Consulte a STANDAGE desde Mensajes.")); try { W.go("msg"); } catch (e) { /* 無い版 */ } return; }
      tk();
      const set = (id, v) => { const e = D.getElementById(id); if (e) { e.value = v; try { e.dispatchEvent(new Event("input", { bubbles: true })); } catch (x) { /* 値だけ */ } } };
      const c = D.getElementById("s30tc"); if (c && [...c.options].some((o) => o.value === "そのほか")) c.value = "そのほか";
      set("s30tp", M("タスク（今日やること）", "Tasks (today)", "任务（今天要做的事）", "Tareas (hoy)"));
      set("s30ts", F(M("Web調査メモの確認：{i} の海外展開の最新の動き", "Web research memo: recent overseas moves for {i}", "网络调查备忘：{i} 海外拓展的最新动向", "Memo web: últimos movimientos internacionales de {i}"), { i: item || M("この商品", "this product", "本商品", "este producto") }));
      set("s30tb", F(M("タスク（今日やること）の「Web調査メモ」で、Web では確認できませんでした。{co}の「{i}」について、海外展開・業界の最新の動きを調べてください。", "The web research memo on the Tasks screen could not confirm anything on the web. Please look into recent overseas and industry moves for “{i}” ({co}).", "任务（今天要做的事）的“网络调查备忘”中，网络上未能确认。请调查{co}“{i}”的海外拓展与行业最新动向。", "El memo web de Tareas no pudo confirmar nada en la web. Investiguen los últimos movimientos internacionales y del sector de «{i}» ({co})."), { co: co ? co + " " : "", i: item }));
    } catch (e) { err("askWeb", e); }
  }
  R.askWeb = askWeb;

  /* ───── 押したとき ───── */
  D.addEventListener("click", (ev) => {
    try {
      const t = ev.target;
      const ok = t && t.closest ? t.closest("button[data-v113ai-ok]") : null;
      if (ok) {
        ev.preventDefault();
        if (!on("cty") || ok.disabled) return;
        const list = String(ok.getAttribute("data-v113ai-ok") || "").split("|").filter(Boolean);
        const r = V.confirm3(list);
        R.last = r;
        mark();
        return;
      }
      const ask = t && t.closest ? t.closest("button[data-v113ai-ask]") : null;
      if (ask) { ev.preventDefault(); askWeb(); return; }
      // 21.92 の確かめの窓（#v92r7b-ask）で「確定する」「やめる」が押された後
      if (V.pend) setTimeout(() => { try { V.check(); mark(); } catch (e) { err("pend", e); } }, 0);
    } catch (e) { err("click", e); }
  });
  D.addEventListener("keydown", (ev) => { if (V.pend && ev.key === "Escape") setTimeout(() => { try { V.check(); } catch (e) { err("esc", e); } }, 0); }, true);

  /* ───── 画面を描いた後に1回 ───── */
  function after() { R.n.after++; mark(); decorateWeb(); }
  R.after = after;
  function install() {
    const X = W.RDX;
    if (!X || typeof X.after !== "function") return false;
    if (!X.after.__v113ai) {
      const a0 = X.after;
      const f = function () { const r = a0.apply(this, arguments); try { after(); } catch (e) { err("after", e); } return r; };
      f.__v113ai = 1;
      X.after = f;
    }
    return true;
  }
  if (!install()) D.addEventListener("DOMContentLoaded", install);
})();
