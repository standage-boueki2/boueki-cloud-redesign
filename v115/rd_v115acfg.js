/* ═══ 22.15 acfg の見せ方（logic_v2215acfg.js の V115ACFG.st を、22.13 の管理コンソールと 22.12・22.13 の物流会社の画面の文に出す）
   ・管理コンソール「業種を足す・直す」の「保存先：この管理の端末（このブラウザ）だけ…」の1行 → 同期サーバー／会社の管理者はこの端末／置き場所の無いサーバーは今までの文＋一言
   ・保存の後の1行（catmsg・budmsg）→「同期サーバーに保存しています…」→「保存しました（同期サーバー・12/11 15:02）」／失敗・置き場所なしはそのとおり
   ・予算の欄の「保存先：この管理の端末（ほかの端末には効きません）。」→ 同期サーバー（v63aCardHtml の答えの文字を置き換える）
   ・物流会社の画面の「この端末だけ・荷主には送りません」など → 同期サーバーに保存できたときだけ「同期サーバーにも保存・荷主には送りません」
   ・開いたとき（RDX.after・renderAdmin・admInboxLoad の後）に V115ACFG.check()（ログインの後に1回だけ同期サーバーを読む）
   描き直しのたびに同じ形（文を置き換えるだけ・新しい要素は作らない）。インラインのハンドラ・style 属性・eval は使わない。 */
(function () {
  "use strict";
  const W = window;
  const V = W.V115ACFG;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const safe = V._safe, cnt = V._cnt, on = V.on;
  const D = document;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const lang = () => { try { const v = (typeof I18N !== "undefined" && I18N && I18N.lang) || ((D.getElementById("lang") || {}).value) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? en : l === "zh" ? (zh || en) : l === "es" ? (es || en) : ja; };
  /* 日時は 22.13 の管理コンソールと同じ書き方（V113ADM.ymdhm＝2026/12/11 17:30） */
  const hm = (t) => { try { if (W.V113ADM && typeof W.V113ADM.ymdhm === "function") return W.V113ADM.ymdhm(+t); const d = new Date(+t); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); } catch (e) { return ""; } };
  const setText = (n, s) => { if (n && n.textContent !== s) n.textContent = s; };

  /* ── 管理コンソール：業種の表 ── */
  const WHERE13 = ["保存先：この管理の端末（このブラウザ）だけ。", "Saved on this admin device (this browser) only.", "保存位置：仅此管理设备（此浏览器）。", "Se guarda solo en este equipo (este navegador)."];
  function whereCat() {
    const st = V.st;
    if (st.srv === "ok" && st.master) return M("保存先：同期サーバー（STANDAGE の全体の業種の表）。ほかの端末の管理コンソールと、お客様の画面の業種の判定にも効きます（お客様が自分で業種を選んだ商品は、選んだまま）。",
      "Saved on the sync server (STANDAGE's industry table). It applies to other admin devices and to the industry judgement on customers' screens (products whose industry the customer chose keep that choice).",
      "保存位置：同步服务器（STANDAGE 的整体行业表）。对其他设备的管理控制台和客户画面的行业判定也生效（客户自己选择了行业的商品保持其选择）。",
      "Se guarda en el servidor (tabla de industrias de STANDAGE). Se aplica a otros equipos de administración y a la clasificación en las pantallas de clientes (si el cliente eligió la industria, se respeta).");
    if (st.srv === "ok" && !st.master) return M("会社の管理者の足し・直しは、この端末だけに保存します（全体の業種の表は STANDAGE のマスター管理者が保存し、ここにも読み込みます）。",
      "Additions and edits by a company admin are saved on this device only (STANDAGE's master admin saves the shared table, which is also loaded here).",
      "公司管理员的添加・修改仅保存在此设备（整体行业表由 STANDAGE 的主管理员保存，也会读取到这里）。",
      "Los cambios de un administrador de empresa se guardan solo en este equipo (la tabla común la guarda el administrador de STANDAGE).");
    if (st.srv === "old") return null; /* 置き場所の無いサーバー：22.13 の文のまま＋一言（下） */
    return "";
  }
  const OLDTAIL = () => M(" 同期サーバーがまだ新しい置き場所に対応していないため、いまはこの端末だけです（対応したら、開いたときに自動で送ります）。",
    " The sync server does not have the new storage yet, so this stays on this device for now (it is sent automatically once the server supports it).",
    " 同步服务器尚未支持新的存放位置，目前仅保存在此设备（支持后打开时会自动发送）。",
    " El servidor aún no tiene el nuevo almacenamiento; por ahora queda en este equipo (se enviará automáticamente cuando lo tenga).");
  function msgOf(kind, at) {
    if (kind === "busy") return M("同期サーバーに保存しています…", "Saving to the sync server…", "正在保存到同步服务器…", "Guardando en el servidor…");
    if (kind === "srv") return M(`保存しました（同期サーバー・${hm(at)}）`, `Saved (sync server, ${hm(at)})`, `已保存（同步服务器・${hm(at)}）`, `Guardado (servidor, ${hm(at)})`);
    if (kind === "pulled") return M(`ほかの端末で保存された新しい内容を読み込みました（${hm(at)}）`, `Loaded newer settings saved on another device (${hm(at)})`, `已读取其他设备保存的新内容（${hm(at)}）`, `Se cargaron los ajustes más recientes de otro equipo (${hm(at)})`);
    if (kind === "merged") return M(`ほかの端末で先に保存された内容と合わせて保存しました（同期サーバー・${hm(at)}）`, `Merged with changes saved on another device and saved (sync server, ${hm(at)})`, `已与其他设备先保存的内容合并并保存（同步服务器・${hm(at)}）`, `Combinado con los cambios de otro equipo y guardado (servidor, ${hm(at)})`);
    if (kind === "err") return M("同期サーバーに保存できませんでした（この端末には保存済み・次に開いたときにもう一度送ります）", "Could not save to the sync server (saved on this device; it will be sent again next time)", "无法保存到同步服务器（已保存在此设备・下次打开时会再发送）", "No se pudo guardar en el servidor (guardado en este equipo; se reenviará la próxima vez)");
    if (kind === "old") return M("保存しました（この管理の端末）。同期サーバーがまだ新しい置き場所に対応していません", "Saved (this admin device). The sync server does not have the new storage yet", "已保存（此管理设备）。同步服务器尚未支持新的存放位置", "Guardado (este equipo). El servidor aún no tiene el nuevo almacenamiento");
    if (kind === "co") return M("保存しました（この端末・会社の管理者）", "Saved (this device, company admin)", "已保存（此设备・公司管理员）", "Guardado (este equipo, administrador de empresa)");
    return "";
  }
  function patchCat() {
    const box = $('[data-v113adm="cat"]');
    if (!box) return;
    const w = $(".v113adm-where", box);
    if (w) {
      const t = whereCat();
      if (t) setText(w, t);
      else if (t === null) { const base = w.textContent || ""; if (WHERE13.some((x) => base.indexOf(x) === 0) && base.indexOf(OLDTAIL().trim()) < 0) w.textContent = base + OLDTAIL(); }
      if (t) w.setAttribute("data-v115acfg", V.st.master ? "srv" : "co"); else w.removeAttribute("data-v115acfg");
    }
    const msg = $('[data-v113adm="catmsg"]', box);
    const s = msgOf(V.st.catMsg, V.st.catAt);
    if (msg && s) setText(msg, s);
    else if (msg && V.st.srv === "ok" && V.st.master) {
      /* 22.13 の「この端末の足し・直し：N件・M件（日時）」→ 同期サーバーの表の数（中身は同期サーバーと同じ） */
      const t0 = msg.textContent || "";
      const t = [["この端末の足し・直し：", "足し・直し（同期サーバー）："], ["On this device: ", "On the sync server: "], ["此设备：", "同步服务器："], ["En este equipo: ", "En el servidor: "]]
        .reduce((o, [a, b]) => (o.indexOf(a) === 0 ? b + o.slice(a.length) : o), t0);
      setText(msg, t);
    }
  }
  /* ── 管理コンソール：予算 ── */
  const BUD13 = ["保存先：この管理の端末（ほかの端末には効きません）。", "Saved on this admin device only.", "保存位置：仅此管理设备。", "Se guarda solo en este equipo."];
  const budWhere = () => M("保存先：同期サーバー（ほかの端末の管理コンソールにも効きます）。", "Saved on the sync server (applies to other admin devices).", "保存位置：同步服务器（对其他设备的管理控制台也生效）。", "Se guarda en el servidor (se aplica a otros equipos).");
  const budOn = () => on("bud") && V.st.srv === "ok" && !!V.st.master;
  const budFix = (s) => { if (!budOn() || typeof s !== "string") return s; let o = s; BUD13.forEach((x) => { if (o.indexOf(x) >= 0) o = o.split(x).join(budWhere()); }); return o; };
  function patchBud() {
    const box = $('[data-v113adm="bud"]');
    if (!box) return;
    const n = $(".v113adm-note", box);
    if (n) { const t = budFix(n.textContent || ""); setText(n, t); }
    const msg = $('[data-v113adm="budmsg"]', box);
    const s = msgOf(V.st.budMsg, V.st.budAt);
    if (msg && s && (msg.textContent || V.st.budMsg === "busy" || V.st.budMsg === "pulled")) setText(msg, s);
  }
  if (typeof W.v63aCardHtml === "function" && !W.v63aCardHtml.__v115acfg) {
    const o = W.v63aCardHtml;
    const f = function () { const h = o.apply(this, arguments); return safe(() => budFix(h), h, "budHtml"); };
    f.__v115acfg = 1;
    W.v63aCardHtml = f;
  }
  /* 予算・業種の表を読み込んだ後：表と欄を描き直す（22.13 の repaintProd と同じ順） */
  function repaintAdm() {
    safe(() => { if (W.V112ADM && typeof W.V112ADM.paintProd === "function" && D.getElementById("v112admProd")) W.V112ADM.paintProd(); }, null, "paintProd");
    safe(() => { const o = $('[data-v113adm="cat"]'); if (o) o.parentNode.removeChild(o); if (W.V113ADM && typeof W.V113ADM.paintCat === "function") W.V113ADM.paintCat(); }, null, "paintCat");
    safe(() => {
      const box = $('[data-v113adm="bud"]');
      if (box && W.V113ADM && typeof W.V113ADM.budHtml === "function") { const t = D.createElement("div"); t.innerHTML = W.V113ADM.budHtml(); const n = t.firstElementChild; if (n) box.replaceWith(n); }
    }, null, "budRe");
  }

  /* ── 物流会社の画面 ── */
  const FWDREP = [
    ["（この端末の表示だけ・荷主には送りません）", "（同期サーバーにも保存・荷主には送りません）"],
    ["（この端末だけ・荷主には送りません）", "（同期サーバーにも保存・荷主には送りません）"],
    ["この端末だけ・荷主には送りません", "同期サーバーにも保存・荷主には送りません"],
    ["（この端末だけ）", "（同期サーバーにも保存）"],
    ["（見本の依頼は、この端末でそのまま組み直します）", "（見本の依頼は、その場で組み直し、同期サーバーにも保存します）"],
    ["この端末で、貴社のいまのレートで組み直しました（荷主には送りません）", "貴社のいまのレートで組み直し、同期サーバーにも保存しました（荷主には送りません）"],
    ["(this device only; nothing is sent to shippers)", "(also saved on the sync server; nothing is sent to shippers)"],
    ["(this device only; nothing sent)", "(also saved on the sync server; nothing sent)"],
    ["(this device only)", "(also saved on the sync server)"],
    ["This device only; nothing is sent", "Also saved on the sync server; nothing is sent"],
    ["(sample requests are rebuilt on this device)", "(sample requests are rebuilt and saved on the sync server)"],
    ["Rebuilt on this device with your current rates", "Rebuilt with your current rates and saved on the sync server"],
    ["（仅此设备・不会发送给货主）", "（也保存在同步服务器・不会发送给货主）"],
    ["（仅此设备・不会发送）", "（也保存在同步服务器・不会发送）"],
    ["（仅此设备）", "（也保存在同步服务器）"],
    ["仅此设备・不会发送给货主", "也保存在同步服务器・不会发送给货主"],
    ["（样本委托在此设备上重新报价）", "（样本委托重新报价并保存在同步服务器）"],
    ["已在此设备上按贵司现行费率重新报价", "已按贵司现行费率重新报价并保存在同步服务器"],
    ["(solo este equipo; no se envía a cargadores)", "(también guardado en el servidor; no se envía a cargadores)"],
    ["(solo este equipo; no se envía)", "(también guardado en el servidor; no se envía)"],
    ["(solo este equipo)", "(también guardado en el servidor)"],
    ["Solo en este equipo; no se envía", "También guardado en el servidor; no se envía"],
    ["Recalculada en este equipo", "Recalculada y guardada en el servidor"],
  ];
  const repFwd = (s) => { let o = s; for (const [a, b] of FWDREP) if (o.indexOf(a) >= 0) o = o.split(a).join(b); return o; };
  V.repFwd = repFwd;
  function patchFwd() {
    if (!on("fwd") || V.st.fwd !== "srv" || !V.isFwd()) return;
    const root = D.getElementById("well") || D.body;
    if (!root) return;
    let n = 0;
    const tw = D.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let x = tw.nextNode(); x; x = tw.nextNode()) {
      const s = x.nodeValue || "";
      if (s.length < 6 || !/端末|device|设备|equipo/.test(s)) continue;
      const t = repFwd(s);
      if (t !== s) { x.nodeValue = t; n++; }
    }
    $$("[aria-label],[title]", root).forEach((e) => {
      ["aria-label", "title"].forEach((a) => { const s = e.getAttribute(a); if (s && /端末|device|设备|equipo/.test(s)) { const t = repFwd(s); if (t !== s) { e.setAttribute(a, t); n++; } } });
    });
    if (n) cnt("fwdText");
  }
  /* 見本の依頼の状況の言葉（22.12 の v101fStLabel の答えの sub） */
  if (typeof W.v101fStLabel === "function" && !W.v101fStLabel.__v115acfg) {
    const o = W.v101fStLabel;
    const f = function () {
      const out = o.apply(this, arguments);
      try { if (out && out.v112rb && on("fwd") && V.st.fwd === "srv") { if (out.sub) out.sub = repFwd(String(out.sub)); if (out.txt) out.txt = repFwd(String(out.txt)); } } catch (e) { V._err("stLabel", e); }
      return out;
    };
    f.__v115acfg = 1; f.__v112f = W.v101fStLabel.__v112f;
    W.v101fStLabel = f;
  }

  /* ── 描き直し（まとめて1回） ── */
  let tUi = 0, pend = {};
  V.ui = function (k) {
    pend[k] = 1;
    clearTimeout(tUi);
    tUi = setTimeout(() => {
      const P = pend; pend = {};
      if (P.catApplied || P.budApplied) repaintAdm();
      safe(patchCat, null, "patchCat");
      safe(patchBud, null, "patchBud");
      safe(patchFwd, null, "patchFwd");
      cnt("ui");
    }, 0);
  };
  function after() { safe(() => V.check(), null, "check"); safe(patchCat, null, "patchCat"); safe(patchBud, null, "patchBud"); safe(patchFwd, null, "patchFwd"); }
  V.after = after;
  ["renderAdmin", "admInboxLoad"].forEach((nm) => {
    const o = W[nm];
    if (typeof o !== "function" || o.__v115acfg) return;
    const f = function () {
      const r = o.apply(this, arguments);
      if (r && typeof r.then === "function") r.then(after, after); else after();
      return r;
    };
    f.__v115acfg = 1;
    W[nm] = f;
  });
  (function hook() {
    const r = W.RDX;
    if (!r || typeof r.after !== "function") { setTimeout(hook, 1000); return; } /* 1秒より細かい見張りは作らない */
    if (r.after.__v115acfg) return;
    const old = r.after;
    const f = function () { const x = old.apply(this, arguments); after(); return x; };
    f.__v115acfg = 1; f.__v113fwd = old.__v113fwd;
    r.after = f;
  })();
  if (typeof W.v101fRepaint === "function" && !W.v101fRepaint.__v115acfg) {
    const o = W.v101fRepaint;
    const g = function () { const x = o.apply(this, arguments); safe(patchFwd, null, "patchFwd2"); return x; };
    g.__v115acfg = 1; g.__v113fwdRd = o.__v113fwdRd; g.__v113fwd = o.__v113fwd;
    W.v101fRepaint = g;
  }
  setTimeout(after, 1500);
})();
