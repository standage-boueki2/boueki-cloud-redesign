/* 22.10 mob（2026-12-07）：スマホ専用の画面（幅 600px 以下）の「数とデータ」。画面は rd_v110mob.js。
   大森さん「スマホ版は 承認／返信（STANDAGE とバイヤーを選べる・通知が届く）／AIに聞く／タスク に機能を絞り、PC の縮小ではないスマホ用の画面に」
   ・データは今のアプリの関数から読むだけ（v33InboxItems・v84qItems・thModel・dmThreads・D.tasks・notifCalc）。新しい保存先・データの道は作らない。
   ・切り替えの順：window.V110MOB_FORCE（"pc"／"sp"）→ localStorage rd_v110view（"pc"／"sp"）→ 幅（600px 以下でスマホ）。
   公開：window.V110MOB_LOGIC（rd_v110mob.js と試験が読む） */
(function () {
  "use strict";
  const W = window;
  if (W.V110MOB_LOGIC && W.V110MOB_LOGIC.__v110mob) return;
  const L = (W.V110MOB_LOGIC = { __v110mob: 1, err: null, n: { counts: 0, appr: 0, reply: 0, task: 0 } });
  const safe = (f, d) => { try { return f(); } catch (e) { L.err = String((e && e.stack) || e).slice(0, 400); return d; } };
  const fn = (n) => (typeof W[n] === "function" ? W[n] : null);
  /* 全体の let／const（window に載らない）は名前で読む */
  const gD = () => safe(() => (typeof D !== "undefined" ? D : null), null); // eslint-disable-line no-undef
  const gTEN = () => safe(() => (typeof TEN !== "undefined" ? TEN : null), null); // eslint-disable-line no-undef
  const gSES = () => safe(() => (typeof SES !== "undefined" ? SES : null), null); // eslint-disable-line no-undef
  const today = () => safe(() => String(TODAYS).slice(0, 10), "") || new Date().toISOString().slice(0, 10); // eslint-disable-line no-undef
  const lang = () => { const s = document.getElementById("lang"); const v = String((s && s.value) || "ja").slice(0, 2); return /^(ja|en|zh|es)$/.test(v) ? v : "ja"; };
  const M = (ja, en, zh, es) => ({ ja, en, zh, es })[lang()] || ja;
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  L.lang = lang; L.M = M; L.F = F;

  /* ── HTML の文を、見える文字だけに（改行は残す） ── */
  const plain = (h) => {
    const s = String(h == null ? "" : h);
    if (!/[<&]/.test(s)) return s.trim();
    try {
      const x = s.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|h\d|tr|section|article)>/gi, "\n</$1>");
      const d = new DOMParser().parseFromString("<body>" + x + "</body>", "text/html");
      d.querySelectorAll("script,style,button,select,input,textarea").forEach((e) => e.remove());
      return String(d.body.textContent || "").replace(/[ \t　]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
    } catch (e) { return s.replace(/<[^>]+>/g, "").trim(); }
  };
  L.plain = plain;
  // 一覧の1行（最初の行・80字まで。「…」で切らない＝長い行は最初の文で止める）
  const firstLine = (s) => {
    const t = plain(s).split(/\n+/).map((x) => x.trim()).filter(Boolean)[0] || "";
    if (t.length <= 80) return t;
    const m = t.slice(0, 80).match(/^.*[。．.!?！？]/);
    return m ? m[0] : t.slice(0, 80);
  };
  L.firstLine = firstLine;

  /* ── どちらの画面か ── */
  L.view = () => {
    const f = String(W.V110MOB_FORCE || "");
    if (f === "pc" || f === "sp") return f;
    const s = safe(() => localStorage.getItem("rd_v110view"), "");
    if (s === "pc" || s === "sp") return s;
    return safe(() => W.matchMedia("(max-width: 600px)").matches, false) ? "sp" : "pc";
  };
  L.forced = () => { const f = String(W.V110MOB_FORCE || ""); return f === "pc" || f === "sp"; };
  L.narrow = () => safe(() => W.matchMedia("(max-width: 600px)").matches, false);
  // スマホの画面を出してよい人（荷主のログイン後だけ。物流会社・管理は今のまま）
  L.who = () => {
    const S = gSES();
    if (!S) return "none";
    const RD = W.RDX;
    if (safe(() => RD && RD.locked && RD.locked(), true)) return "none";
    if (S.t === "admin") return "admin";
    if (S.role === "fwd" || safe(() => typeof FWDON !== "undefined" && !!FWDON, false)) return "fwd"; // eslint-disable-line no-undef
    const m = fn("ux17Mode") ? safe(() => W.ux17Mode(), "user") : "user";
    return m === "user" ? "user" : m;
  };
  L.canSP = () => L.view() === "sp" && L.who() === "user";

  /* ── 会社・商品 ── */
  L.product = () => {
    const T = gTEN() || {};
    const Dd = gD() || {};
    const sel = document.getElementById("psw");
    const opts = sel ? [...sel.options].map((o) => ({ v: o.value, t: String(o.textContent || "").trim(), on: o.selected, dis: o.disabled })) : [];
    return { co: String(T.co || Dd.co || ""), item: String(T.item || ""), opts, val: sel ? sel.value : "" };
  };

  /* ══════════ 承認 ══════════ */
  const KIND = {
    reply: () => M("返信案", "Reply draft", "回复草稿", "Borrador de respuesta"),
    route: () => M("取引の形（商流）", "Trade route", "交易方式", "Ruta comercial"),
    offer: () => M("条件の提示", "Offer terms", "报价条件", "Condiciones"),
    close: () => M("STANDAGE に任せる", "Hand over to STANDAGE", "交给 STANDAGE", "Encargar a STANDAGE"),
    ob: () => M("最初の連絡", "First outreach", "首次联系", "Primer contacto"),
    ord: () => M("受注書", "Order", "订单", "Pedido"),
    task: () => M("タスク", "Task", "任务", "Tarea"),
    fb: () => M("商談の記録", "Meeting record", "商谈记录", "Registro de reunión"),
    other: () => M("承認", "Approval", "审批", "Aprobación"),
  };
  L.kindLabel = (k) => (KIND[k] || KIND.other)();
  const md = (at) => { const d = new Date(+at || 0); return +at ? (d.getMonth() + 1) + "/" + d.getDate() : ""; };
  L.md = md;
  // 受信箱（v33InboxItems）の k==="appr" と同じ並び・同じ数
  L.apprItems = () => {
    L.n.appr++;
    const inbox = safe(() => (fn("v33InboxItems") ? W.v33InboxItems() : []).filter((x) => x && x.k === "appr"), []);
    const Q = safe(() => (fn("v84qItems") ? W.v84qItems() : []), []);
    const byQ = new Map();
    Q.forEach((q) => { if (q && q.key) byQ.set("q:" + (q.qk || q.key), q); });
    return inbox.map((x) => {
      const key = String(x.key || "");
      const q = byQ.get(key);
      if (q) {
        const line = String(q.line || x.t || "").split("{amt}").join(q.amt || "");
        const kind = q.src === "ob" ? "ob" : (q.part || "other");
        return { ix: key, key: q.key, src: "q", kind, kindT: L.kindLabel(kind), t: plain(line), who: String(q.who || ""), amt: String(q.amt || ""), when: md(q.at), at: +q.at || 0,
          sub: plain(x.sub || ""), body: plain(q.bodyHtml || ""), why: plain(q.why || ""), ok: q.ok || {}, openOnly: !!q.openOnly, th: q.th || "", part: q.part || "", stops: q.stops || [], go: x.go };
      }
      const m = key.match(/^ord:(.+):\d+$/);
      if (m || x.v56docord) {
        const no = String(x.v56docord || m[1]);
        const o = safe(() => (fn("ordApprAll") ? W.ordApprAll() : []).find((y) => y && y.no === no), null);
        return { ix: key, key, src: "ord", kind: "ord", kindT: L.kindLabel("ord"), t: plain(x.t), who: String((o && o.buyer) || ""), amt: String((o && o.amt) || ""), when: "", sub: plain(x.sub), body: "", no, go: x.go };
      }
      if (/^nt:k30apr:/.test(key)) return { ix: key, key, src: "k30", kind: "task", kindT: L.kindLabel("task"), t: plain(x.t), who: "", amt: "", when: "", sub: plain(x.sub), body: "", list: L.taskApprList(), go: x.go };
      if (/^nt:fbappr:/.test(key)) return { ix: key, key, src: "fb", kind: "fb", kindT: L.kindLabel("fb"), t: plain(x.t), who: "", amt: "", when: "", sub: plain(x.sub), body: "", list: L.fbApprList(), go: x.go };
      const kind = /^fb:/.test(key) ? "fb" : "other";
      return { ix: key, key, src: "go", kind, kindT: L.kindLabel(kind), t: plain(x.t), who: "", amt: "", when: x.at ? md(x.at) : "", sub: plain(x.sub), body: "", go: x.go };
    });
  };
  L.apprCount = () => safe(() => (fn("v33InboxItems") ? W.v33InboxItems() : []).filter((x) => x && x.k === "appr").length, 0);
  // 自分あての承認待ちのタスク（タスク・進行の「承認タスク」と同じ）
  L.taskApprList = () => safe(() => {
    const me = fn("v30Me") ? W.v30Me() : "";
    return (fn("k30AprList") ? W.k30AprList() : []).filter((t) => t && t.apr && t.apr.st === "承認待ち" && t.apr.to === me)
      .map((t) => ({ key: W.k30Key(t), ten: String(t.__ten || ""), n: String(t.n || ""), by: String(t.apr.by || ""), e: String(t.e || "") }));
  }, []);
  // 承認待ちの商談の記録（商談記録の「承認待ち」と同じ）
  L.fbApprList = () => safe(() => {
    const Dd = gD();
    return ((Dd && Dd.fb) || []).map((f, i) => ({ f, i })).filter((x) => fn("fbAprSt") && W.fbAprSt(x.f) === "承認待ち")
      .map((x) => ({ i: x.i, n: String(x.f.buyer || x.f.b || x.f.co || x.f.name || x.f[0] || ""), by: String((x.f.apr && x.f.apr.req) || ""), at: String((x.f.apr && x.f.apr.reqAt) || x.f.d || "") }));
  }, []);
  // 差し戻しの理由（PC の「見送る」と同じ4つ）
  L.why = () => safe(() => (typeof V84C_WHY !== "undefined" ? V84C_WHY : []).map((w) => ({ k: w[0], t: w[1] })), []); // eslint-disable-line no-undef

  /* ══════════ 返信 ══════════ */
  const meName = () => safe(() => (fn("thMe") ? W.thMe() : "貴社担当"), "貴社担当");
  const isAI = (m) => !!(m && (m.ai || (Array.isArray(m.mention) && m.mention.indexOf("AI商社マン") >= 0) || /^(貿易クラウド|貴社データ専用|AI商社マン)$/.test(String(m.org || "")) || m.who === "AI商社マン"));
  const tOf = (m) => safe(() => (fn("thTime") ? W.thTime(m) : +m.at || 0), +((m && m.at) || 0));
  // STANDAGE＝「共有」のスレッド（scope "共有"・AI への質問は除く）
  L.stgThreads = () => {
    L.n.reply++;
    const Mo = safe(() => (fn("thModel") ? W.thModel() : null), null);
    if (!Mo) return [];
    const me = meName(), co = String((gD() || {}).co || "");
    const out = [];
    Mo.roots.forEach((r) => {
      if (!r || r.scope !== "共有" || isAI(r)) return;
      const k = safe(() => W.thKey(r), "");
      if (!k) return;
      const msgs = [r].concat(Mo.rep[k] || []).filter((m) => m && !isAI(m));
      const last = msgs[msgs.length - 1] || r;
      const mine = (m) => m.who === me || (co && m.org === co && !m.ext);
      const done = safe(() => !!(fn("thMeta") && W.thMeta(k).done), false);
      const title = safe(() => (fn("thTitle") ? plain(W.thTitle(r)) : ""), "") || firstLine(r.body);
      // 名前に相手の場所（LINE など）が入っているときは二重に付けない
      const nm = String(r.who || "");
      out.push({ type: "th", k, name: nm + (r.org && r.org !== co && nm.indexOf(String(r.org)) < 0 ? "（" + r.org + "）" : ""), title, last: firstLine(last.body), at: tOf(last), t: String(last.t || ""),
        need: !mine(last) && !done, msgs: msgs.map((m) => ({ me: mine(m), stg: /STANDAGE/i.test(String(m.org || "")), who: String(m.who || ""), body: plain(m.body), t: String(m.t || ""), at: tOf(m) })) });
    });
    return out.sort((a, b) => (b.need - a.need) || (b.at - a.at));
  };
  // バイヤー＝直接連絡（dmThreads）
  L.buyerThreads = () => {
    const T = safe(() => (fn("dmThreads") ? W.dmThreads() : {}), {}) || {};
    const out = Object.values(T).filter((th) => th && th.id && Array.isArray(th.msgs)).map((th) => {
      const ms = th.msgs.filter(Boolean);
      const last = ms[ms.length - 1] || {};
      const name = safe(() => (fn("v72Buyer") ? W.v72Buyer(th) : ""), "") || [th.cty, th.biz].filter(Boolean).join(" ") || String(th.id);
      const dr = th.v72 && th.v72.draft && !th.v72.sent && !th.v72.fail ? th.v72 : null;
      return { type: "dm", id: String(th.id), name, cty: String(th.cty || ""), biz: String(th.biz || ""), lang: String(th.lang || ""), unread: +th.unread || 0,
        last: firstLine((last.subj ? last.subj + "\n" : "") + (last.body || "")), t: String(last.t || ""), at: +last.at || 0,
        need: last.w === "by" || (+th.unread || 0) > 0, draft: dr ? { text: String(dr.draft), sum: plain(dr.summary || "") } : null,
        msgs: ms.map((m) => ({ me: m.w !== "by", who: m.w === "by" ? name : meName(), subj: String(m.subj || ""), body: String(m.body || ""), t: String(m.t || ""), at: +m.at || 0, sim: !!m.sim })) };
    });
    return out.sort((a, b) => (b.need - a.need) || (b.at - a.at) || String(b.t).localeCompare(String(a.t)));
  };
  L.replyNeeds = () => ({ stg: L.stgThreads().filter((x) => x.need), buyer: L.buyerThreads().filter((x) => x.need) });
  // トライアル・メール中継の注記（今のアプリの文のまま）
  L.isTrial = () => safe(() => { const S = gSES(); return !!(S && S.t === "trial"); }, false);
  L.dmFrom = () => safe(() => String((gTEN() || {}).dmFrom || ""), "");

  /* ══════════ タスク ══════════ */
  const d0 = (s) => { const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; };
  L.days = (e) => { const a = d0(e), b = d0(today()); return isNaN(a) || isNaN(b) ? null : Math.round((a - b) / 864e5); };
  L.tasks = () => {
    L.n.task++;
    const Dd = gD();
    const A = safe(() => (Dd && Array.isArray(Dd.tasks) ? Dd.tasks : []), []).filter(Boolean);
    const B = W.V110BALL_LOGIC;
    return A.map((t) => {
      const dd = L.days(t.e);
      const done = t.st === "完了";
      let side = "";
      if (B && typeof B.taskSide === "function") side = safe(() => B.taskSide(t), "") || "";
      const kids = Array.isArray(t.kids) ? t.kids.filter(Boolean).map((k) => ({ n: String(k.n || k.t || ""), ok: !!(k.ok || k.done || k.st === "完了") })) : [];
      return { key: safe(() => W.k30Key(t), ""), n: String(t.n || ""), e: String(t.e || ""), s: String(t.s || ""), st: String(t.st || ""), who: String(t.who || ""), ref: plain(t.ref || ""), req: plain(t.req || t.desc || ""), pri: String(t.pri || ""),
        days: dd, done, over: !done && dd != null && dd < 0, todayD: !done && dd === 0, week: !done && dd != null && dd > 0 && dd <= 7, side, kids, apr: t.apr && t.apr.st ? String(t.apr.st) : "" };
    }).sort((a, b) => (a.done - b.done) || ((a.days == null ? 9e9 : a.days) - (b.days == null ? 9e9 : b.days)));
  };
  L.overN = () => safe(() => { const V = W.V103V1; if (V && typeof V.overN === "function") return V.overN(); return L.tasks().filter((t) => t.over).length; }, 0);
  L.mark = (side) => {
    const B = W.V110BALL_LOGIC;
    if (B && typeof B.mark === "function") { const r = safe(() => B.mark(side), null); if (r && r.txt) return r; }
    // ball が無いときの控え（12/7 システム会議の色：お客様＝青系・STANDAGE＝緑系）
    return side === "stg" ? { ic: "🟢", txt: "STANDAGE" } : side === "cust" ? { ic: "🔵", txt: M("あなたの番", "Your turn", "轮到您", "Su turno") } : side === "ai" ? { ic: "🤖", txt: M("AI商社マン", "AI agent", "AI商社员", "Agente IA") } : null;
  };
  L.ballNow = () => safe(() => { const B = W.V110BALL_LOGIC; return B && typeof B.now === "function" ? B.now() : null; }, null);

  /* ══════════ AIに聞く：よく聞く質問3つ（今の商品とステップ） ══════════ */
  const STEP_SCR = { 1: ["dw:通知センター", "ai"], 2: ["dw:通知センター", "r61"], 3: ["deal"], 4: ["deck"], 5: ["db", "inbox", "msg"], 6: ["deal", "*"], 7: ["dash:case", "deal"] };
  L.step = () => safe(() => {
    const R = W.RDX && W.RDX._jny;
    if (!R || !Array.isArray(R.S)) return 0;
    const i = R.nextStep ? R.S.indexOf(R.nextStep) : R.S.findIndex((s) => s && +s.pct < 100);
    return i >= 0 ? i + 1 : 0;
  }, 0);
  const subst = (s) => {
    const T = gTEN() || {};
    let cty = (Array.isArray(T.ctys) && T.ctys[0]) || T.cty || "";
    if (!cty) cty = safe(() => { const j = W.RDX && W.RDX._jny; return (j && (j.cty || (j.ctys && j.ctys[0]))) || ""; }, "");
    return String(s || "").replace(/\{商品\}/g, T.item || "この商品").replace(/\{国\}/g, cty || "販売先の国").replace(/\{会社\}/g, T.co || "うちの会社");
  };
  L.aiSuggest = () => {
    const st = L.step();
    const out = [];
    const seen = new Set();
    const push = (tip, ask) => { tip = subst(tip); ask = subst(ask || tip); if (!tip || seen.has(tip) || out.length >= 3) return; seen.add(tip); out.push({ tip, ask }); };
    // must の Nice（あれば）
    const MU = W.V110MUST_LOGIC;
    if (MU && typeof MU.nice === "function") {
      // must の Nice は「入れるとよい情報」（label＝項目の名前）→ まだ入っていないものを、AI に聞ける質問の形にする（2つまで）
      safe(() => (MU.nice(gTEN(), st) || []).filter((x) => x && !x.done && x.label).slice(0, 2).forEach((x) => push(
        L.F(M("「{x}」も用意したほうがいい？", "Should I also prepare \"{x}\"?", "也要准备「{x}」吗？", "¿Conviene preparar también \"{x}\"?"), { x: x.label }),
        L.F(M("{商品}の輸出で「{x}」を用意すると、何がよくなる？いま用意すべきかも短く。", "For exporting {商品}, what does preparing \"{x}\" improve? Briefly, should I do it now?", "出口{商品}时，准备「{x}」有什么好处？现在是否需要准备？请简短说明。", "Al exportar {商品}, ¿qué mejora preparar \"{x}\"? Brevemente, ¿debo hacerlo ya?"), { x: x.label }))));
    }
    // 22.07 の提案（tip・ask）から、今のステップの画面の分
    if (out.length < 3 && lang() === "ja") {
      const DICT = Array.isArray(W.V107ZU_DICT) ? W.V107ZU_DICT : [];
      const scrs = STEP_SCR[st] || ["*", "ai"];
      scrs.forEach((sc) => DICT.forEach((x) => { if (x && x.tip && x.ask && x.scr === sc) push(x.tip, x.ask); }));
    }
    const G = [
      [M("この商品は、どの国から売るとよい？", "Which country should I sell this product to first?", "这个商品先卖到哪个国家好？", "¿A qué país conviene vender primero este producto?"), M("{商品}は、どの国から売るとよい？理由も短く。", "Which country should I sell {商品} to first? Briefly explain why.", "{商品}先卖到哪个国家好？请简短说明理由。", "¿A qué país conviene vender primero {商品}? Explica brevemente.")],
      [M("いま、いちばん先にやることは？", "What should I do first right now?", "现在最先要做什么？", "¿Qué debo hacer primero ahora?"), M("{商品}の輸出で、いま、いちばん先にやることを1つ教えて。", "For exporting {商品}, what is the one thing I should do first now?", "出口{商品}，现在最先要做的一件事是什么？", "Para exportar {商品}, ¿qué es lo primero que debo hacer ahora?")],
      [M("バイヤーへの返事の書き方を教えて", "How should I reply to buyers?", "怎么回复买家？", "¿Cómo respondo a los compradores?"), M("海外のバイヤーから価格を聞かれたときの、返事の書き方を短く教えて。", "Briefly, how should I reply when an overseas buyer asks for prices?", "海外买家询价时，怎么回复？请简短说明。", "Brevemente, ¿cómo respondo cuando un comprador extranjero pide precios?")],
    ];
    G.forEach((g) => push(g[0], g[1]));
    return out;
  };

  /* ══════════ 数（下のタブとベル） ══════════ */
  // 数は fwd の1つの関数（V110FWD.counts()）から（mob は数え直さない）。fwd の層が無い・切ってあるときだけ、今のアプリの関数で数える。
  // 返信のタブの数＝中の［STANDAGE］［バイヤー］の「返事が要る」の合計（fwd が tabs.replyNeed を出したらそれ）。受信箱の「返信」（tabs.reply）は
  //   v84 が承認に回した返事を数えない＝中の数と食い違うので使わない（RESULT.md の決め）
  L.counts = () => {
    L.n.counts++;
    const FW = W.V110FWD;
    let c = null;
    if (FW && FW.sw !== false && typeof FW.counts === "function") c = safe(() => FW.counts(), null);
    const num = (v) => (Number.isFinite(+v) && +v > 0 ? Math.round(+v) : 0);
    const T = c && c.tabs && typeof c.tabs === "object" ? c.tabs : null;
    const ok = (v) => v != null && Number.isFinite(+v);
    const R = L.replyNeeds();
    const bell = c && c.bell && ok(c.bell.unread) ? c.bell.unread : safe(() => (fn("notifUnread") ? W.notifUnread().length : 0), 0);
    return {
      bell: num(bell),
      appr: num(T && ok(T.appr) ? T.appr : L.apprCount()),
      reply: num(T && ok(T.replyNeed) ? T.replyNeed : R.stg.length + R.buyer.length),
      stg: R.stg.length, buyer: R.buyer.length,
      task: num(T && ok(T.task) ? T.task : L.overN()),
      from: T ? "fwd" : "app",
    };
  };
  // 期限のお知らせ（タスクの先頭）：期限切れ・今日・3日以内
  L.dueAlert = () => { const T = L.tasks().filter((t) => !t.done); return { over: T.filter((t) => t.over).length, today: T.filter((t) => t.todayD).length, soon: T.filter((t) => t.days != null && t.days > 0 && t.days <= 3).length }; };
  // 通知の一覧（ベル）
  L.notifs = () => safe(() => {
    const db = fn("notifDB") ? W.notifDB() : { seen: {} };
    return (fn("notifCalc") ? W.notifCalc() : []).map((n, i) => ({ i, key: String(n.key || ""), icon: String(n.icon || ""), t: plain(n.t), d: plain(n.d || ""), cat: String(n.cat || ""), seen: !!(db.seen && db.seen[n.key]), dm: n.act && n.act.dm ? String(n.act.dm) : "" }));
  }, []);
  // 通知を押したときの行き先（スマホの画面のタブ）
  L.tabOf = (n) => {
    const k = String((n && n.key) || "");
    const m = k.match(/^(?:nt:)?dm:([^:]+)/) || k.match(/^v75(?:route|close):(.+)$/);
    if (n && n.cat === "appr") return { tab: "appr" };
    if (/^v75(route|close):/.test(k)) return { tab: "appr" };
    if (m) return { tab: "reply", sub: "buyer", id: m[1] };
    if (n && n.dm) return { tab: "reply", sub: "buyer", id: n.dm };
    if (n && n.cat === "task") return { tab: "task" };
    if (n && n.cat === "msg") return { tab: "reply", sub: "stg" };
    return { tab: "" };
  };
})();
