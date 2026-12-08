/* 貿易クラウドAI商社マン 22.10 ball（⑤ 伴走のボール）：画面の層
   ・ホーム（dash:home）の上：今の「今日の1手」（v106）と「今日の分」（v109 pro2）を、1枚の札にまとめる
       左：🔵 あなたの番 N件 ＋「いまやること」（大きなボタン1つ＋1行のボタン2つまで）／中：🟢 STANDAGE がいまやっていること N件（担当・何を・いつまで・3つまで）／右：✓ 最近終わったこと（3つまで）
       色（12/7 システム会議）：お客様＝青系・STANDAGE＝緑系（CSS の変数 --v110-cust*・--v110-stg*。must・mob も同じ色を使う）。赤は期限切れだけ
       上の帯：伴走の期間（伴走 1年目（あと N か月）／3年目〜 自走）・期限をすべて見る（v109 pro2 の窓）・伴走の設定（STANDAGE の担当だけ）
       見出しの帯の右：KPI 4つ（進行中の案件・進行中の商談・受注予定の金額・受注の見込み）
   ・現在地バーの7つの丸：🔵 あなた／🟢 STANDAGE／✓ 済み の印。「いまここ」のステップを目立たせる。ステップを押したときの窓は「お客様のやること／STANDAGE のやること」の2列（各4行まで・全部は名前の付いた窓）
   ・タスクの画面：行の担当の欄に 🔵／🟢 の印。案件の詳細の上：この案件のボール（1行）
   ・STANDAGE の社員（SES.role==="stg" か admin）は STANDAGE の番を先に。3年目からは STANDAGE の列を「相談先」に
   切り替え：V110BALL.sw=false で直す前の動き（今日の1手・今日の分が戻る）。部分は V110BALL.opt.{home,kpi,jny,det,task,case,stgFirst,dedup}=false。
   ボタンは data-v110b（document で1つの聞き手）。onclick= と style= は書かない。外から来た文字は esc か textContent。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const V = W.V110BALL;
  if (!V || typeof V !== "object" || !V.__v110ballL) return;
  if (V.__v110ball) return;
  V.__v110ball = 1;
  const RD = W.RDX;
  if (!RD) return;
  if (V.opt.dedup == null) V.opt.dedup = true;
  const M = V.M, F = V.F, err = V._err, cnt = V._cnt, on = V.on;
  const $ = (s, r) => (r || D).querySelector(s);
  const $$ = (s, r) => Array.from((r || D).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const curKey = () => { try { return RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const md = (iso) => { const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? (+m[2]) + "/" + (+m[3]) : ""; };
  const normT = (s) => String(s || "").replace(/[（(][^）)]*[）)]/g, "").replace(/\s+/g, "");
  // ボタンに出す短い名前：最後の（…）〔…〕の補足を外す（全文は title と読み上げに）
  function cutTail(t) { // 最後の（…）か〔…〕を1つ外す（入れ子の（）も数える）
    const cl = t.charAt(t.length - 1), op = cl === "）" ? "（" : cl === "〕" ? "〔" : cl === ")" ? "(" : "";
    if (!op) return t;
    let dep = 0;
    for (let i = t.length - 1; i >= 0; i--) { const ch = t.charAt(i); if (ch === cl) dep++; else if (ch === op) { dep--; if (!dep) return t.slice(0, i).trim(); } }
    return t;
  }
  const shortL = (s) => { let t = String(s || "").trim(); for (let i = 0; i < 2; i++) { const u = cutTail(t); if (u.length >= 6 && u !== t) t = u; else break; } return t; };
  // 札の1行：「〇〇。△△しますか」のように文が2つ以上なら、たずねている最後の文だけ（全文は title と一覧の窓）
  //   長い1文は、途中の（…）の補足を外す（全文は title と一覧の窓）
  // 文の切れ目：「。」など・英語は「. 」の後ろが大文字か数字のときだけ（「〇〇 Ltd. との…」の社名の「.」で切らない）
  const sents = (t) => t.split(/(?<=[。．！？])\s*|(?<=[.!?])\s+(?=[A-Z0-9"'“(])/).map((x) => x.trim()).filter(Boolean);
  const oneL = (s) => {
    const t = shortL(s);
    if (t.length <= 24) return t;
    const P = sents(t);
    let u = P.length > 1 ? P[P.length - 1].replace(/[。．.]$/, "") : t;
    if (u.length < 6) u = t;
    if (u.length > 24) { const v = u.replace(/（[^（）]*）|\([^()]*\)/g, "").replace(/\s{2,}/g, " ").trim(); if (v.length >= 6) u = v; }
    return u;
  };
  // 2文以上を1文にしたときの「だれ・何の話か」（1文目の頭の言葉：「〇〇 との…」の〇〇）。同じ問いが2つ並んでも見分けられるように
  const ctxOf = (s) => {
    const t = shortL(s);
    if (t.length <= 24) return "";
    const P = sents(t);
    if (P.length < 2) return "";
    const m = P[0].match(/^(.{2,32}?)\s*(との|から|への|へ|に|の|は|が)/) || P[0].match(/\b(?:with|from|to|for)\s+(.{2,40}?)\s+(?:are|is|has|have|was|were)\b/);
    return m ? m[1].trim() : "";
  };
  const leftTxt = (d) => {
    try { if (W.V109PRO2 && typeof W.V109PRO2.leftTxt === "function") return W.V109PRO2.leftTxt(d); } catch (e) { /* 下へ */ }
    return d > 0 ? F(M("あと{n}日", "{n} days left", "还剩{n}天", "faltan {n} días"), { n: d }) : d === 0 ? M("今日まで", "Due today", "今天到期", "Vence hoy") : F(M("{n}日過ぎ", "{n} days overdue", "已过{n}天", "{n} días de retraso"), { n: -d });
  };
  const dcls = (d) => (d == null ? "" : d < 0 ? "over" : d <= 7 ? "soon" : "");
  const stepNm = (n) => { const s = V.steps()[n - 1]; return s ? s.nm : ""; };
  const kindNm = (x) => (x.step > 0 ? "STEP " + String(x.step).padStart(2, "0") + " " + stepNm(x.step) : ({
    task: M("タスク", "Task", "任务", "Tarea"), appr: M("確認・承認", "Approval", "确认・审批", "Aprobación"), reply: M("返信", "Reply", "回复", "Respuesta"),
    share: M("やりとり", "Messages", "消息", "Mensajes"), deal: M("商談", "Deal", "商谈", "Negociación"),
  })[x.kind] || "");

  /* ── 出すか ── */
  // スマホ専用の画面（mob の層・幅 600px 以下）のときは何も足さない（mob が V110BALL_LOGIC を読んで出す）
  function spMode() {
    const MB = W.V110MOB;
    try {
      if (MB && MB.sw !== false) {
        if (typeof MB.isSp === "function") return !!MB.isSp();
        if (typeof MB.sp === "function") return !!MB.sp();
      }
    } catch (e) { /* 下へ */ }
    return H.classList.contains("v110sp") || H.getAttribute("data-v110mob") === "sp"; // mob はスマホの画面のとき html に v110sp を付ける
  }
  function showOk() {
    try {
      if (RD.locked && RD.locked()) return false;
      if (RD.isFwd && RD.isFwd()) return false;
      if (!V.g.TEN() || !D.getElementById("well")) return false;
      const S = V.g.SES();
      if (S && S.t === "admin" && !D.getElementById("rdjny")) return false; // 管理コンソールそのもの
      return !spMode();
    } catch (e) { return false; }
  }
  const staff = () => on("stgFirst") && V.isStaff();

  /* ══════ 押した先へ移る（V110BALL_LOGIC.go）══════ */
  function vis(el) { return !!el && !!el.getClientRects().length && getComputedStyle(el).visibility !== "hidden"; }
  function findIn(w, needles) {
    const cand = $$("h1,h2,h3,h4,h5,summary,button,label,b,strong,dt,li,td,th,p,span,a", w).filter((el) => !el.closest("#rdjny,[data-rdhero],.rd-hero,[data-v110ball]") && vis(el));
    for (const nd of needles || []) {
      if (!nd) continue;
      let best = null, bl = 1e9;
      cand.forEach((el) => { const t = (el.innerText || el.textContent || "").trim(); const hit = nd instanceof RegExp ? nd.test(t) : t.indexOf(nd) >= 0; if (t && hit && t.length < bl && t.length < String(nd).length + 120) { best = el; bl = t.length; } });
      if (best) return best;
    }
    return null;
  }
  function flash(el) {
    if (!el) return;
    const box = el.closest(".rd-card, .k-card, .c, section, li, tr, .rd-x") || el;
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) { try { el.scrollIntoView(); } catch (x) { /* 無視 */ } }
    [box, el].forEach((x) => { clearTimeout(x._v110bT); x.classList.remove("k-jnyhit"); void x.offsetWidth; x.classList.add("k-jnyhit"); x._v110bT = setTimeout(() => x.classList.remove("k-jnyhit"), 3200); });
    cnt("flash");
  }
  function pickCty(w, c) {
    const sel = $$("select", w).find((s) => Array.from(s.options).some((o) => (o.textContent || "").trim() === c || o.value === c));
    if (sel) { const o = Array.from(sel.options).find((x) => (x.textContent || "").trim() === c || x.value === c); if (sel.value !== o.value) { sel.value = o.value; sel.dispatchEvent(new Event("change", { bubbles: true })); } return true; }
    const btn = $$("button,label,[role=tab],[data-c],[data-cty]", w).find((b) => !b.closest("#rdjny,[data-v110ball]") && (b.textContent || "").trim() === c && vis(b));
    if (btn) { if (!/on|active|sel/.test(btn.className) && btn.getAttribute("aria-pressed") !== "true") btn.click(); return true; }
    return false;
  }
  const callAct = (a) => { try { if (typeof a === "function") { a(); return true; } if (typeof a === "string" && typeof W[a] === "function") { W[a](); return true; } } catch (e) { err("act", e); } return false; };
  // 現在地バーの項目の行き先（{k, find, cty, act, key}）と同じ動き
  function goG(g) {
    if (!g) return false;
    const needles = (Array.isArray(g.find) ? g.find : [g.find]).filter(Boolean);
    let picked = false;
    const after = (tries) => {
      const w = $("#well"); if (!w) return;
      if (g.cty && !picked && tries < 6) { if (pickCty(w, g.cty)) { picked = true; setTimeout(() => after(tries + 1), 700); return; } setTimeout(() => after(tries + 1), 350); return; }
      const el = needles.length ? findIn(w, needles) : null;
      if (el) { flash(el); if (g.act) setTimeout(() => callAct(g.act), 650); return; }
      if (tries < 12 && needles.length) setTimeout(() => after(tries + 1), 300);
      else if (g.act) callAct(g.act);
    };
    try {
      if (g.k === "case" && g.key && RD.openCase) { RD.openCase(g.key); setTimeout(() => after(1), 900); return true; }
      const k = g.k === "case" ? "deal" : g.k;
      if (!k) { after(0); return true; }
      if (curKey() !== k) { RD.goKey(k); setTimeout(() => after(0), 700); } else after(0);
    } catch (e) { err("goG", e); return false; }
    return true;
  }
  // 確認・承認：ホームの案件一覧の「確認・承認」の札を押して、その行を光らせる
  function goAppr(find) {
    const pick = () => {
      const p = $('[data-kcl] [data-kwait="appr"]');
      if (p && !(p.getAttribute("aria-pressed") === "true" || /\b(on|act|sel|active)\b/.test(p.className))) p.click();
      if (find) setTimeout(() => { const el = findIn($("#well") || D, [find]); if (el) flash(el); }, 500);
    };
    if (curKey() !== "dash:home") { RD.goKey("dash:home"); setTimeout(pick, 800); } else pick();
    return true;
  }
  function goJny(it) {
    const R = V.jny();
    const si = (+it.step || 0) - 1;
    const a = it.act;
    if (a && typeof a === "object" && a.k && !("jny" in a)) return goG(a); // must の項目の行き先
    if (a && (typeof a === "function" || typeof a === "string")) { if (callAct(a)) return true; }
    if (!R || si < 0) return false;
    const s = R.S[si];
    const x = s && (a && a.i >= 0 ? s.it[a.i] : s.it.find((y) => y && !y.ok && normT(y.t) === normT(it.label)));
    // 今の「次の一手」と同じ項目＝現在地バーのボタンと同じ動き（窓が開き、足りない所へ移る）
    if (x && R.nextItem === x) { const nx = $("#rdjny [data-jnynext]"); if (nx) { nx.click(); return true; } }
    // そのステップの最初の足りない項目＝ステップの丸を押したのと同じ動き
    if (x && s.it.find((y) => y && !y.ok) === x) { const b = $(`#rdjny [data-jnys="${si}"]`); if (b) { b.click(); return true; } }
    if (x && x.go) return goG(x.go);
    const b = $(`#rdjny [data-jnys="${si}"]`); if (b) { b.click(); return true; }
    return false;
  }
  V.go = function (it) {
    if (!it) return false;
    cnt("go");
    try {
      if (it.kind === "jny") return goJny(it);
      const a = it.act || {};
      if (typeof a === "function" || typeof a === "string") return callAct(a);
      if (a.k === "case" && a.key && RD.openCase) { RD.openCase(a.key); return true; }
      if (a.k === "inbox") return goAppr(a.find);
      if (a.k === "msg") return goG({ k: "msg", find: [a.find, "共有"] });
      if (a.k) return goG({ k: a.k, find: [a.find] });
    } catch (e) { err("go", e); }
    return false;
  };

  /* ══════ ホームの札 ══════ */
  let P2HOME = null; // pro2 の「今日の分」の元の値（ball を止めたら戻す）
  function pro2Off() {
    const P = W.V109PRO2;
    if (!P || !P.opt) return;
    if (P2HOME === null) P2HOME = P.opt.home;
    if (P.opt.home !== false) P.opt.home = false;
    $$('#well > [data-v109pro2="home"]').forEach((x) => x.remove());
  }
  function pro2Back() {
    const P = W.V109PRO2;
    if (!P || !P.opt || P2HOME === null) return;
    P.opt.home = P2HOME; P2HOME = null;
    try { if (curKey() === "dash:home" && typeof P.paint === "function") P.paint(); } catch (e) { err("pro2Back", e); }
  }
  function dlCount() {
    const P = W.V109PRO2;
    try { if (P && typeof P.deadlines === "function") { const L = P.deadlines(null) || []; P._sets = P._sets || {}; P._sets.ball = L; return L.length; } } catch (e) { err("dl", e); }
    return -1;
  }
  const KEN = () => ["件", "", "项", ""][V.lang()] || "";
  const dueTxt = (x) => (x && x.due ? F(M("いつまで {d}（{l}）", "Due {d} ({l})", "期限 {d}（{l}）", "Vence {d} ({l})"), { d: md(x.due), l: leftTxt(x.days) }) : "");
  // 3つまで（12/7 システム会議 A）：先頭は大きなボタン（主役は1つ）・2つ目からは1行のボタン
  function rowBtn(x, cls, sub) {
    const d = x.due ? `<span class="v110b-due ${dcls(x.days)}">${esc(dueTxt(x))}</span>` : "";
    // 承認は相手の名前を添える（同じ文が並んでも見分けられる・22.10 まとめ役）
    const cx = (x.kind === "appr" && x.who && String(x.label).indexOf(x.who) < 0) ? x.who : ctxOf(x.label);
    return `<button type="button" class="v110b-line ${cls}" data-v110b="go" data-id="${esc(x.id)}" title="${esc(x.label)}"><span>${esc(oneL(x.label))}<span class="v110b-sub">${esc(sub || kindNm(x))}${cx ? " ・ " + esc(cx) : ""}${d ? " ・ " + d : ""}</span></span><span class="v110b-arr" aria-hidden="true">→</span></button>`;
  }
  function custHtml(N, per, L, ext) {
    const c = N.cust;
    const you = V.mark("cust").txt;
    const cntB = `<button type="button" class="v110b-cnt cust" data-v110b="list" data-side="cust" aria-label="${esc(F(M("{t} {n}件（一覧を開く）", "{t}: {n} (open list)", "{t} {n} 项（打开列表）", "{t}: {n} (abrir lista)"), { t: you, n: N.nCust }))}">🔵 ${esc(you)} <b>${N.nCust}</b>${esc(KEN())}</button>`;
    // 期限の一覧は右へ寄せる（CSS の margin-left:auto。すき間の部品を挟むと間が2つになり、PC 1440 でも2行に折り返した）
    // 「全部見る（タスク）」：幅 600px 以下は各欄2件までにするので、そのときだけ出す（タスクの画面へ。PC は3件と札の数のボタンの一覧で足りる）
    const allT = M("全部見る（タスクの画面へ）", "See all (go to Tasks)", "查看全部（前往任务）", "Ver todo (ir a Tareas)");
    const allB = `<button type="button" class="v110b-lnk v110b-all" data-v110b="all" title="${esc(allT)}" aria-label="${esc(allT)}">${esc(M("全部見る", "See all", "查看全部", "Ver todo"))}<span class="v110b-arr" aria-hidden="true">→</span></button>`;
    const top = `<div class="v110b-top">${cntB}${ext || ""}${allB}</div>`;
    if (!c) return `<div class="v110b-col cust">${top}<p class="v110b-none">${esc(M("いま、やることはありません", "Nothing to do right now", "目前没有要做的事", "Nada pendiente por ahora"))}</p></div>`;
    // 大きなボタン1つ（主役）：1行目＝やること・2行目＝どのステップ・いつまで（見出しを重ねない）
    const due = c.due ? ` ・ <span class="v110b-due ${dcls(c.days)}">${esc(dueTxt(c))}</span>` : "";
    const ai = c.side === "ai" ? ` ・ ${esc(M("AI がつくる→確かめる", "AI drafts, you check", "AI 生成→确认", "La IA prepara, usted revisa"))}` : "";
    // 3件目には印（v110b-n3）：幅 600px 以下は各欄2件まで（全部は「全部見る」と札の数のボタンの一覧で）
    const more = L.filter((x) => x.side !== "stg" && x.id !== c.id).slice(0, 2).map((x, i) => rowBtn(x, "cust" + (i === 1 ? " v110b-n3" : ""))).join("");
    return `<div class="v110b-col cust">${top}
      <button type="button" class="v110b-go" data-v110b="go" data-w="cust" title="${esc(c.label)}" aria-label="${esc(M("いまやること：", "Do now: ", "现在要做：", "Hacer ahora: ") + c.label)}"><span><span class="v110b-gl">${esc(oneL(c.label))}</span><span class="v110b-gs">${esc(kindNm(c))}${c.kind === "appr" && c.who && String(c.label).indexOf(c.who) < 0 ? " ・ " + esc(c.who) : ""}${due}${ai}</span></span><span class="v110b-arr" aria-hidden="true">→</span></button>${more}</div>`;
  }
  function stgHtml(N, per, L) {
    const self = per.mode === "自走";
    const ttl = self ? M("相談先（STANDAGE）", "Advisor (STANDAGE)", "咨询方（STANDAGE）", "Asesor (STANDAGE)") : M("STANDAGE がいまやっていること", "What STANDAGE is doing", "STANDAGE 正在做的", "Lo que hace STANDAGE");
    const cntB = `<button type="button" class="v110b-cnt stg${self ? " self" : ""}" data-v110b="list" data-side="stg" aria-label="${esc(F(M("{t} {n}件（一覧を開く）", "{t}: {n} (open list)", "{t} {n} 项（打开列表）", "{t}: {n} (abrir lista)"), { t: ttl, n: N.nStg }))}">🟢 ${esc(ttl)} <b>${N.nStg}</b>${esc(KEN())}</button>`;
    const S3 = L.filter((x) => x.side === "stg").slice(0, 3);
    if (!S3.length) {
      const none = self ? M("困ったときは、STANDAGE に相談できます", "You can ask STANDAGE any time", "有问题可随时咨询 STANDAGE", "Puede consultar a STANDAGE") : M("いま、STANDAGE が進めていることはありません", "Nothing in progress at STANDAGE", "STANDAGE 目前没有进行中的事项", "Nada en curso en STANDAGE");
      return `<div class="v110b-col stg${self ? " self" : ""}"><div class="v110b-top">${cntB}</div><p class="v110b-none">${esc(none)}</p></div>`;
    }
    const rows = S3.map((s, i) => {
      // 「担当 STANDAGE／担当CS」のように「担当」が2回出ないように
      // この欄は STANDAGE の欄なので、「STANDAGE CS」「STANDAGE／海外拠点」は「CS」「海外拠点」に（担当といつまでを1行に収める）
      const who = String(s.who || V.stgWho() || "STANDAGE").replace(/担当\s*/g, "").trim().replace(/^STANDAGE(?:\s+|\s*[／/・]\s*)(?=\S)/, "") || "STANDAGE";
      const due = s.due ? dueTxt(s) : M("いつまで 未定", "Due: not set", "期限 未定", "Sin fecha");
      // 担当・何を・いつまで（何を＝1行目。どのステップかは title と一覧の窓に）
      const sub = F(M("担当 {w} ・ {d}", "by {w} · {d}", "负责 {w} ・ {d}", "{w} · {d}"), { w: who, d: due });
      // 幅 600px 以下は「いつまで」の言葉を外して日付だけ（担当といつまでを1行に収める。日付と残りの日数はそのまま）
      const dw = M("いつまで ", "Due ", "期限 ", "Vence ");
      const subH = s.due && sub.indexOf(dw) >= 0 ? esc(sub.slice(0, sub.indexOf(dw))) + `<span class="v110b-dw">${esc(dw)}</span>` + esc(sub.slice(sub.indexOf(dw) + dw.length)) : esc(sub);
      return `<button type="button" class="v110b-line stg${i === 2 ? " v110b-n3" : ""}" data-v110b="go" ${i === 0 ? 'data-w="stg"' : `data-id="${esc(s.id)}"`} title="${esc(kindNm(s) + "：" + s.label)}" aria-label="${esc(oneL(s.label) + " " + sub)}"><span>${esc(oneL(s.label))}<span class="v110b-sub">${subH}</span></span><span class="v110b-arr" aria-hidden="true">→</span></button>`;
    }).join("");
    return `<div class="v110b-col stg${self ? " self" : ""}"><div class="v110b-top">${cntB}</div>${rows}</div>`;
  }
  // 最近終わったこと（3つまで・日付のあるものだけ）
  function doneHtml() {
    let R = [];
    try { R = V.recent(3); } catch (e) { err("recent", e); R = []; }
    const who = (sd) => (sd === "stg" ? "🟢 STANDAGE" : sd === "ai" ? "🤖 " + M("AI商社マン", "AI trader", "AI 商社员", "IA") : "🔵 " + V.youNm());
    // 1行目＝日付・だれが（小さく）・2行目＝何が終わったか
    const rows = R.map((x, i) => `<li${i === 2 ? ' class="v110b-n3"' : ""}><button type="button" class="v110b-dl" data-v110b="done" data-i="${i}" title="${esc(x.label)}"><span class="v110b-dd">${esc(md(x.when))} ・ ${esc(who(x.side))}</span><span class="v110b-dt">${esc(oneL(x.label))}</span></button></li>`).join("");
    return `<div class="v110b-col done"><div class="v110b-top"><span class="v110b-cnt done">✓ ${esc(M("最近終わったこと", "Recently done", "最近完成", "Hecho hace poco"))}</span></div>${rows ? `<ul class="v110b-dls">${rows}</ul>` : `<p class="v110b-none">${esc(M("まだありません", "None yet", "暂无", "Aún no hay"))}</p>`}</div>`;
  }
  // 伴走の期間（STANDAGE の担当には設定のボタン）
  function perHtml(per, st) {
    const sf = per.mode === "自走" ? " self" : "";
    return st
      ? `<button type="button" class="v110b-per${sf}" data-v110ball="per" data-v110b="cfg" title="${esc(M("伴走の設定（STANDAGE の担当だけ）", "Support settings (STANDAGE only)", "陪跑设置（仅 STANDAGE）", "Ajustes (solo STANDAGE)"))}">${esc(per.label)} ・ ${esc(M("設定", "Settings", "设置", "Ajustes"))}</button>`
      : `<span class="v110b-per${sf}" data-v110ball="per">${esc(per.label)}</span>`;
  }
  function kpiHtml(cls) {
    let K = [];
    try { K = V.kpi(); } catch (e) { err("kpi", e); K = []; }
    const none = M("まだありません", "None yet", "暂无", "Aún no hay");
    return `<div class="v110b-kpi ${cls || ""}" data-v110ball="kpi" data-noterm="1" data-noi18n="1" data-zskeep="1" role="group" aria-label="${esc(M("数字（4つ）", "Key numbers (4)", "关键数字（4个）", "Cifras clave (4)"))}">`
      + K.slice(0, 4).map((k) => { const v = (k.k === "open" || k.k === "talk") && !k.n ? none : k.v; return `<span class="v110b-k" data-kk="${esc(k.k)}"><span class="v110b-kl">${esc(k.lab)}</span><b class="v110b-kv${v === none ? " none" : ""}">${esc(v)}</b></span>`; }).join("") + `</div>`;
  }
  function homeSig(N, per, nDl, L) {
    const id = (x) => (x ? [x.id, x.label, x.side, x.due, x.days, x.who].join("~") : "");
    let K = ""; try { K = JSON.stringify(V.kpi().map((k) => k.v)); } catch (e) { K = ""; }
    let RC = ""; try { RC = JSON.stringify(V.recent(3).map((x) => x.when + x.label + x.side)); } catch (e) { RC = ""; }
    const top = L.filter((x) => x.side !== "stg").slice(0, 3).map(id).join(",") + "/" + L.filter((x) => x.side === "stg").slice(0, 3).map(id).join(",");
    return [id(N.cust), top, N.nCust, N.nStg, per.label, per.mode, nDl, staff() ? 1 : 0, V.lang(), K, RC].join("|");
  }
  function placeAfterTop(w, el) {
    const hero = $(":scope > [data-rdhero]", w);
    const one = $(":scope > .z6-one[data-z6]", w);
    // 置き場所：見出し（と隠した今日の1手）のすぐ後ろ。v106 が今日の1手を見出しの後ろに入れ直しても、行き来しないようにどちらの後ろでもよい
    const prev = el.previousElementSibling;
    const ok = el.parentElement === w && (hero ? (prev === hero || (prev === one && one && one.previousElementSibling === hero)) : w.firstElementChild === el || prev === one);
    if (ok) return;
    const after = one && hero && one.previousElementSibling === hero ? one : (hero || one);
    if (after) after.after(el); else w.prepend(el);
  }
  function paintHome(w) {
    const old = $$(':scope > [data-v110ball="home"]', w);
    const k = curKey();
    if (!on("home") || k !== "dash:home" || !showOk()) {
      old.forEach((x) => x.remove());
      H.classList.remove("v110b-onhome", "v110b-dupnext");
      if (k === "dash:home" || !on("home")) pro2Back(); // 札を出さないホーム（物流会社・スマホの画面など）は今日の分を戻す
      return;
    }
    pro2Off();
    let N, per, L;
    try { N = V.now(); per = V.period(); L = V.list(); } catch (e) { err("now", e); return; }
    const nDl = dlCount();
    const sig = homeSig(N, per, nDl, L);
    let box = old[0] || null;
    old.slice(1).forEach((x) => x.remove());
    if (!box || box.__v110sig !== sig) {
      if (!box) {
        box = D.createElement("section");
        box.setAttribute("data-v110ball", "home");
        box.setAttribute("data-noterm", "1");
        box.setAttribute("data-noi18n", "1");
        box.setAttribute("data-zskeep", "1");
        cnt("home");
      }
      const st = staff();
      box.className = "rd-x v110b v110b-home" + (st ? " v110b-staff" : "");
      box.setAttribute("aria-label", M("いまボールを持っているのは誰か", "Whose turn is it now", "现在轮到谁", "De quién es el turno"));
      const dlB = nDl > 0 ? `<button type="button" class="v110b-lnk" data-v109p2="all" data-set="ball">${esc(F(M("期限の一覧（{n}件）", "Deadlines ({n})", "期限列表（{n}）", "Plazos ({n})"), { n: nDl }))}</button>` : "";
      const hero = $(":scope > [data-rdhero]", w);
      // 見出しの行（案件の見出し）があれば、伴走の期間はそこへ（札を低くする）。無ければ札の上に1行
      const hd = hero ? "" : `<div class="v110b-hd">${perHtml(per, st)}${on("kpi") ? kpiHtml("in-card") : ""}</div>`;
      box.innerHTML = `${hd}<div class="v110b-g2">${custHtml(N, per, L, dlB)}${stgHtml(N, per, L)}${doneHtml()}</div>`;
      box.__v110sig = sig;
      cnt("homePaint");
    }
    placeAfterTop(w, box);
    H.classList.add("v110b-onhome");
    // 現在地バーの「次の一手」と札の項目が同じなら、ホームでは札の大きなボタン1つにする
    let dup = false;
    try {
      const R = V.jny();
      if (on("dedup") && R && R.nextStep && R.nextItem) {
        const si = R.S.indexOf(R.nextStep) + 1;
        dup = [N.cust, N.stg].some((x) => x && x.kind === "jny" && x.step === si && normT(x.label) === normT(R.nextItem.t));
      }
    } catch (e) { dup = false; }
    H.classList.toggle("v110b-dupnext", dup);
  }
  function paintKpi(w) {
    const hero = $(":scope > [data-rdhero]", w);
    // 伴走の期間（見出しの行の左・案件の見出しのすぐ後ろ）
    const pOld = $$('[data-rdhero] > [data-v110ball="per"]', w);
    if (!on("home") || curKey() !== "dash:home" || !showOk() || !hero) pOld.forEach((x) => x.remove());
    else {
      let per = null; try { per = V.period(); } catch (e) { err("per", e); }
      const st = staff();
      const sg = per ? [per.label, per.mode, st ? 1 : 0, V.lang()].join("|") : "";
      let pe = pOld.find((x) => x.parentElement === hero) || null;
      pOld.forEach((x) => { if (x !== pe) x.remove(); });
      if (per && !(pe && pe.__v110sig === sg)) {
        const t = D.createElement("div"); t.innerHTML = perHtml(per, st);
        const nd = t.firstElementChild; nd.__v110sig = sg; nd.classList.add("in-hero");
        if (pe) pe.replaceWith(nd); else { const kp = $(':scope > [data-v110ball="kpi"]', hero); if (kp) kp.before(nd); else hero.appendChild(nd); }
      }
    }
    const olds = $$('[data-rdhero] > [data-v110ball="kpi"]', w);
    if (!on("kpi") || !on("home") || curKey() !== "dash:home" || !showOk() || !hero) { olds.forEach((x) => x.remove()); return; }
    let K = ""; try { K = JSON.stringify(V.kpi().map((k) => k.v)) + V.lang(); } catch (e) { K = ""; }
    let el = olds.find((x) => x.parentElement === hero) || null;
    olds.forEach((x) => { if (x !== el) x.remove(); });
    if (el && el.__v110sig === K) return;
    const t = D.createElement("div"); t.innerHTML = kpiHtml("");
    const n = t.firstElementChild; n.__v110sig = K;
    if (el) el.replaceWith(n); else hero.appendChild(n);
  }

  /* ══════ 現在地バー：7つの丸の印・ステップの2列 ══════ */
  function markHtml(sd) {
    const m = V.mark(sd);
    const ic = sd === "done" ? "✓" : m.ic;
    const txt = sd === "stg" ? "STANDAGE" : sd === "done" ? M("済み", "Done", "已完成", "Hecho") : V.youNm();
    const sh = sd === "stg" ? "S" : sd === "done" ? "" : (V.isStaff() ? M("客", "C", "客", "C") : M("あ", "Y", "您", "U"));
    return `<span aria-hidden="true">${esc(ic)}</span><span class="v110b-mt" aria-hidden="true">${esc(" " + txt)}</span><span class="v110b-ms" aria-hidden="true">${esc(sh)}</span><span class="v110b-sr">${esc(m.txt)}</span>`;
  }
  let JSIG = "";
  function paintJny() {
    const bar = D.getElementById("rdjny");
    if (!bar) return;
    const sts = $$(".k-jny-st[data-jnys]", bar);
    if (!on("jny") || !showOk()) { $$('[data-v110ball="mk"]', bar).forEach((x) => x.remove()); paintDet(bar); return; }
    if (sts.length) {
      let S = [];
      try { S = V.stepSides(); } catch (e) { err("sides", e); S = []; }
      sts.forEach((b) => {
        const i = +b.getAttribute("data-jnys");
        const s = S[i]; if (!s) return;
        const sd = s.mark === "done" ? "done" : s.mark === "stg" ? "stg" : "cust";
        let mk = $(':scope > [data-v110ball="mk"]', b);
        const want = sd + "|" + V.lang() + "|" + (V.isStaff() ? 1 : 0); // STANDAGE の社員が見るときは「🔵 お客様」
        if (mk && mk.__v110sig === want) return;
        if (!mk) { mk = D.createElement("span"); mk.setAttribute("data-v110ball", "mk"); b.appendChild(mk); }
        mk.className = "v110b-mk " + sd;
        mk.title = V.mark(sd).txt;
        mk.innerHTML = markHtml(sd);
        mk.__v110sig = want;
      });
    }
    paintDet(bar);
  }
  function paintDet(bar) {
    const det = $(".k-jny-det", bar);
    if (!det) return;
    const has = $(':scope > [data-v110ball="det"]', det);
    if (!on("det") || !on() || !showOk()) { if (has) unDet(det); return; }
    const ob = $(".k-jny-st.open[data-jnys]", bar) || $('.k-jny-st[aria-expanded="true"][data-jnys]', bar);
    if (!ob) return;
    const si = +ob.getAttribute("data-jnys");
    const want = si + "|" + V.lang() + "|" + (staff() ? 1 : 0) + "|" + V.period().mode;
    if (has && has.__v110sig === want) return;
    if (has) unDet(det);
    const ul0 = $(":scope > ul.k-jny-ul", det);
    let L = [];
    try { L = V.stepItems(si); } catch (e) { err("stepItems", e); L = []; }
    const lis = ul0 ? $$(":scope > li", ul0) : [];
    const sideOf = (li) => {
      const w0 = li.getAttribute("data-v110who");
      if (w0 === "cust" || w0 === "stg" || w0 === "ai") return w0;
      const b = $("[data-jnyi]", li);
      const i = b ? +b.getAttribute("data-jnyi") : -1;
      const hit = L.find((x) => x.act && x.act.i === i && i >= 0) || L.find((x) => normT(x.label) === normT(li.textContent));
      return hit ? hit.side : V.ruleSide(si, li.textContent || "");
    };
    const per = V.period();
    const self = per.mode === "自走";
    const S = V.steps()[si] || { cust: "", stg: "" };
    const d2 = D.createElement("div");
    d2.className = "v110b-d2" + (staff() ? " stgfirst" : "");
    d2.setAttribute("data-v110ball", "det");
    d2.setAttribute("data-noterm", "1");
    d2.setAttribute("data-noi18n", "1");
    d2.setAttribute("data-zskeep", "1");
    const col = (sd) => {
      const c = D.createElement("div");
      c.className = "v110b-dc " + sd + (sd === "stg" && self ? " self" : "");
      const h = D.createElement("p"); h.className = "v110b-dh";
      h.textContent = sd === "cust" ? "🔵 " + (V.isStaff() ? M("お客様のやること", "Customer's part", "客户要做的", "Parte del cliente") : M("あなたのやること", "What you do", "您要做的", "Lo que hace usted")) : "🟢 " + (self ? M("相談先（STANDAGE）", "Advisor (STANDAGE)", "咨询方（STANDAGE）", "Asesor (STANDAGE)") : M("STANDAGE のやること", "What STANDAGE does", "STANDAGE 要做的", "Lo que hace STANDAGE"));
      const r = D.createElement("p"); r.className = "v110b-dr";
      r.textContent = M("ふだんの役目：", "Usual role: ", "通常分工：", "Papel habitual: ") + (sd === "cust" ? S.cust : S.stg);
      const ul = D.createElement("ul"); ul.className = "k-jny-ul";
      c.appendChild(h); c.appendChild(r); c.appendChild(ul);
      return c;
    };
    const cC = col("cust"), cS = col("stg");
    const uC = $("ul", cC), uS = $("ul", cS);
    let nC = 0, nS = 0;
    lis.forEach((li) => {
      const sd = sideOf(li);
      li.setAttribute("data-v110side", sd);
      const isS = sd === "stg";
      const n = isS ? ++nS : ++nC;
      if (n > 4) li.classList.add("v110b-more");
      (isS ? uS : uC).appendChild(li);
    });
    [[cC, nC, "cust"], [cS, nS, "stg"]].forEach(([c, n, sd]) => {
      if (!n) { const p = D.createElement("p"); p.className = "v110b-dn"; p.textContent = M("いま、足りない項目はありません", "Nothing missing now", "目前没有缺漏", "Nada pendiente"); c.appendChild(p); }
      if (n > 4) { const b = D.createElement("button"); b.type = "button"; b.className = "v110b-lnk v110b-dall"; b.setAttribute("data-v110b", "list"); b.setAttribute("data-side", sd); b.setAttribute("data-step", String(si + 1)); b.textContent = F(M("このステップの全部を見る（{n}件）", "See all in this step ({n})", "查看本步骤全部（{n}）", "Ver todo el paso ({n})"), { n }); c.appendChild(b); }
    });
    d2.appendChild(cC); d2.appendChild(cS);
    // 次のステップへ（12/7 システム会議 D：ステップから、ホームに戻らずに次のステップへ）
    const R0 = V.jny();
    if (R0 && si < R0.S.length - 1) {
      const nx = R0.S[si + 1];
      const nb = D.createElement("button"); nb.type = "button"; nb.className = "v110b-lnk v110b-next"; nb.setAttribute("data-v110b", "next"); nb.setAttribute("data-step", String(si + 1));
      nb.textContent = F(M("次のステップへ：STEP {n} {nm} →", "Next: STEP {n} {nm} →", "下一步：STEP {n} {nm} →", "Siguiente: PASO {n} {nm} →"), { n: String(si + 2).padStart(2, "0"), nm: stepNm(si + 2) || (nx && nx.nm) || "" });
      const wrap = D.createElement("div"); wrap.className = "v110b-nxw"; wrap.appendChild(nb);
      d2.appendChild(wrap);
    }
    if (ul0) { ul0.setAttribute("data-v110empty", "1"); ul0.before(d2); }
    else { const okp = $(":scope > .k-jny-ok", det); if (okp) okp.after(d2); else det.appendChild(d2); }
    d2.__v110sig = want;
    cnt("det");
  }
  function unDet(det) {
    const d2 = $(':scope > [data-v110ball="det"]', det);
    const ul0 = $(':scope > ul.k-jny-ul[data-v110empty]', det);
    if (d2 && ul0) { $$("li[data-v110side]", d2).sort((a, b) => +(($("[data-jnyi]", a) || {}).getAttribute ? $("[data-jnyi]", a).getAttribute("data-jnyi") : 0) - +(($("[data-jnyi]", b) || {}).getAttribute ? $("[data-jnyi]", b).getAttribute("data-jnyi") : 0)).forEach((li) => { li.classList.remove("v110b-more"); li.removeAttribute("data-v110side"); ul0.appendChild(li); }); ul0.removeAttribute("data-v110empty"); }
    if (d2) d2.remove();
  }
  // バーの中身は v94 が描き直す（innerHTML）ので、描き直しのたびに印を付け直す
  let jRaf = 0;
  const mineN = (n) => { const e = n && (n.nodeType === 1 ? n : n.parentNode); return !!(e && e.closest && e.closest("[data-v110ball]")); };
  const jMo = new MutationObserver((recs) => {
    if (recs.every((r) => mineN(r.target) || (Array.prototype.every.call(r.addedNodes, mineN) && Array.prototype.every.call(r.removedNodes, (n) => n.nodeType === 1 && (n.hasAttribute("data-v110ball") || n.tagName === "LI"))))) return;
    if (jRaf) return;
    jRaf = requestAnimationFrame(() => { jRaf = 0; try { paintJny(); } catch (e) { err("jMo", e); } });
  });
  let jBar = null;
  function watchJny() {
    const bar = D.getElementById("rdjny");
    if (bar === jBar) return;
    if (jBar) jMo.disconnect();
    jBar = bar;
    if (bar) jMo.observe(bar, { childList: true, subtree: true });
  }

  /* ══════ タスクの画面：行の印 ══════ */
  function paintTask(w) {
    const olds = $$('[data-v110ball="tm"]', w);
    if (!on("task") || curKey() !== "task" || !showOk()) { olds.forEach((x) => x.remove()); return; }
    const T = (V.g.D() && V.g.D().tasks) || [];
    if (!T.length) return;
    const byN = new Map(T.filter((t) => t && t.n).map((t) => [normT(t.n), t]));
    const put = (host, t, before) => {
      const sd = V.taskSide(t);
      let mk = $(':scope > [data-v110ball="tm"]', host);
      const want = sd + "|" + V.lang();
      if (mk && mk.__v110sig === want) return;
      if (!mk) { mk = D.createElement("span"); mk.setAttribute("data-v110ball", "tm"); mk.setAttribute("data-noterm", "1"); if (before) host.prepend(mk); else host.appendChild(mk); }
      mk.className = "v110b-tm " + sd;
      mk.textContent = (sd === "stg" ? "🟢 STANDAGE" : "🔵 " + V.youNm());
      mk.title = V.mark(sd).txt;
      mk.__v110sig = want;
    };
    $$("tr", w).forEach((tr) => {
      const td = tr.children; if (td.length < 5 || tr.closest("[data-v110ball]")) return;
      const b = $("b", td[1]); if (!b) return;
      const t = byN.get(normT(b.textContent)); if (!t) return;
      put(td[td.length - 1], t, true);
    });
    $$("li[data-v83k]", w).forEach((li) => {
      const b = $("button", li); const who = $(".v83b-impw", li); if (!b || !who) return;
      const t = byN.get(normT(b.textContent)); if (!t) return;
      put(who, t, true);
    });
  }

  /* ══════ 案件の詳細の上：この案件のボール（1行） ══════ */
  function paintCase(w) {
    const old = $(':scope > [data-v110ball="case"]', w);
    if (!on("case") || curKey() !== "dash:case" || !showOk()) { if (old) old.remove(); return; }
    let c = null;
    try { const k = RD.caseKey; c = k ? (V.casesNow() || []).find((x) => x && x.key === k) || null : null; } catch (e) { c = null; }
    const cd = $(":scope > .k-cd", w);
    if (!c || !cd) { if (old) old.remove(); return; }
    const L = V.list();
    const mine = L.filter((x) => (x.kind === "reply" && x.key === c.key) || (x.kind === "appr" && String(x.key).indexOf("q:th:" + c.id + ":") === 0) || (x.kind === "deal" && V.sameBuyer(x.key, c)) || (x.kind === "task" && c.name && String(x.label).indexOf(c.name) >= 0));
    const cu = mine.find((x) => x.side !== "stg"), sg = mine.find((x) => x.side === "stg");
    let cls = "", tag = "", line = "", btn = "", it = null;
    if (cu) { cls = "cust"; tag = "🔵 " + V.mark("cust").txt; it = cu; line = cu.label + (cu.wait ? F(M("（{n}日待たせています）", " (waiting {n} days)", "（已等 {n} 天）", " ({n} días esperando)"), { n: cu.wait }) : ""); btn = M("いまやる", "Do it now", "现在处理", "Hacer ahora"); }
    else if (sg) { cls = "stg"; tag = "🟢 " + M("STANDAGE の番", "STANDAGE's turn", "STANDAGE 处理中", "Turno de STANDAGE"); it = sg; line = sg.label + (sg.who ? F(M("（担当 {w}）", " (by {w})", "（负责 {w}）", " (por {w})"), { w: sg.who }) : ""); btn = M("見る", "View", "查看", "Ver"); }
    else if (c.lastW === "me" && c.ss !== "失注") { cls = "wait"; tag = "⏳ " + M("相手の番", "Buyer's turn", "对方处理中", "Turno del comprador"); line = F(M("{n} の返事を待っています（{d} に送りました）", "Waiting for {n} (sent {d})", "正在等待 {n} 回复（{d} 已发送）", "Esperando a {n} (enviado {d})"), { n: c.name, d: c.lastAt ? md(V.isoOf(c.lastAt)) : "" }); }
    else { if (old) old.remove(); return; }
    const sig = [c.key, cls, line, it && it.id, V.lang()].join("|");
    if (old && old.__v110sig === sig) { if (old.nextElementSibling !== ($(':scope > [data-v109pro2="case"]', w) || cd)) ($(':scope > [data-v109pro2="case"]', w) || cd).before(old); return; }
    const box = old || D.createElement("section");
    box.className = "rd-x v110b v110b-cs " + cls;
    box.setAttribute("data-v110ball", "case");
    box.setAttribute("data-noterm", "1"); box.setAttribute("data-noi18n", "1"); box.setAttribute("data-zskeep", "1");
    box.setAttribute("aria-label", M("この案件のボール", "Whose turn on this case", "本案件轮到谁", "Turno en este caso"));
    box.innerHTML = `<span class="v110b-cst">${esc(tag)}</span><span class="v110b-csl">${esc(line)}</span>${it ? `<button type="button" class="v110b-go" data-v110b="go" data-id="${esc(it.id)}">${esc(btn)}<span class="v110b-arr" aria-hidden="true">→</span></button>` : ""}`;
    box.__v110sig = sig;
    ($(':scope > [data-v109pro2="case"]', w) || cd).before(box);
    cnt("case");
  }

  /* ══════ 窓：ボールの一覧・伴走の設定 ══════ */
  let OPENER = null, OKEY = "", DSET = [];
  // 押したボタンの「役目」（data-v110b・data-side など）から、描き直したあとの同じボタンを探す鍵
  const keyOf = (o) => {
    if (!o || !o.getAttribute || !o.getAttribute("data-v110b")) return "";
    const box = o.closest("[data-v110ball]");
    const pre = box ? `[data-v110ball="${box.getAttribute("data-v110ball")}"] ` : "";
    return pre + ["data-v110b", "data-side", "data-step", "data-w"].filter((a) => o.getAttribute(a) != null).map((a) => `[${a}="${String(o.getAttribute(a)).replace(/["\\]/g, "")}"]`).join("");
  };
  function dlgEl(kind) {
    let d = $(`dialog[data-v110ball="${kind}"]`);
    if (!d) {
      d = D.createElement("dialog");
      d.className = "v110b v110b-dlg";
      d.setAttribute("data-v110ball", kind);
      d.setAttribute("data-noterm", "1"); d.setAttribute("data-noi18n", "1"); d.setAttribute("data-zskeep", "1");
      d.setAttribute("aria-modal", "true");
      // 閉じたら押したボタンに戻る。窓を開いている間に札が描き直された（数が変わった）ときは、同じ役目の新しいボタンへ
      d.addEventListener("close", () => { let o = OPENER; const k = OKEY; OPENER = null; OKEY = ""; if (o && !o.isConnected && k) { try { o = $(k); } catch (e) { o = null; } } if (o && o.isConnected) { try { o.focus(); } catch (e) { /* 無視 */ } } });
      D.body.appendChild(d);
    }
    return d;
  }
  function showDlg(d, opener) {
    OPENER = opener || D.activeElement;
    OKEY = keyOf(OPENER);
    try { if (!d.open) d.showModal(); } catch (e) { d.setAttribute("open", ""); }
    const f = $("[data-v110b=close]", d); if (f) try { f.focus(); } catch (e) { /* 無視 */ }
  }
  function listDlg(side, step, opener) {
    const L = V.list();
    let items = [];
    if (step > 0) {
      // ステップの全部（いまここより先のステップも含めて、そのステップの足りない項目）
      try { items = V.stepItems(step - 1); } catch (e) { items = []; }
    } else items = L;
    const cust = items.filter((x) => x.side !== "stg"), stg = items.filter((x) => x.side === "stg");
    const cur = side === "stg" ? stg : side === "all" ? items : cust;
    DSET = cur;
    const d = dlgEl("list");
    const ttl = step > 0 ? "STEP " + String(step).padStart(2, "0") + " " + stepNm(step) : M("ボールの一覧", "Whose turn: list", "轮到谁：列表", "Turnos: lista");
    d.setAttribute("aria-label", ttl);
    const tab = (sd, n, lab) => `<button type="button" class="v110b-tab ${sd}" data-v110b="list" data-side="${sd}" data-step="${step || 0}" aria-pressed="${side === sd}">${esc(lab)}（${n}）</button>`;
    const self = V.period().mode === "自走";
    const rows = cur.map((x, i) => {
      const due = x.due ? `<span class="v110b-rd ${dcls(x.days)}">${esc(md(x.due))} ${esc(leftTxt(x.days))}</span>` : x.wait ? `<span class="v110b-rd">${esc(F(M("{n}日待ち", "{n}d waiting", "等 {n} 天", "{n} d"), { n: x.wait }))}</span>` : `<span class="v110b-rd"></span>`;
      const sub = x.side === "stg" ? F(M("担当 {w}", "By {w}", "负责 {w}", "Por {w}"), { w: x.who || V.stgWho() || "STANDAGE" }) : x.side === "ai" ? M("AI がつくる→お客様が確かめる", "AI drafts, you check", "AI 生成→您确认", "La IA prepara, usted revisa") : "";
      return `<li><button type="button" class="v110b-row" data-v110b="go" data-di="${i}"><span class="v110b-rk">${x.side === "stg" ? "🟢" : "🔵"} ${esc(kindNm(x))}</span><span class="v110b-rt">${esc(x.label)}${sub ? `<span class="v110b-sub">${esc(sub)}</span>` : ""}</span>${due}</button></li>`;
    }).join("");
    d.innerHTML = `<div class="v110b-wh"><h2>${esc(ttl)}</h2><button type="button" class="v110b-lnk" data-v110b="close">${esc(M("閉じる", "Close", "关闭", "Cerrar"))}</button></div>
      <div class="v110b-tabs" role="group">${tab("cust", cust.length, "🔵 " + V.mark("cust").txt)}${tab("stg", stg.length, "🟢 " + (self ? M("相談先（STANDAGE）", "Advisor (STANDAGE)", "咨询方（STANDAGE）", "Asesor (STANDAGE)") : M("STANDAGE の番", "STANDAGE's turn", "STANDAGE 处理中", "Turno de STANDAGE")))}${tab("all", items.length, M("すべて", "All", "全部", "Todo"))}</div>
      ${rows ? `<ul class="v110b-wl">${rows}</ul>` : `<p class="v110b-wn">${esc(M("いま、この番の項目はありません", "Nothing here right now", "目前没有项目", "Nada por ahora"))}</p>`}`;
    showDlg(d, opener);
    cnt("list");
  }
  function cfgDlg(opener) {
    if (!V.isStaff()) return;
    const c = V.cfg(), per = V.period(), S = V.steps();
    const d = dlgEl("cfg");
    d.setAttribute("aria-label", M("伴走の設定", "Support settings", "陪跑设置", "Ajustes"));
    const opt = (n) => { const v = (c.who && c.who[n]) || ""; return `<select data-v110cf="who" data-n="${n}" aria-label="${esc("STEP " + String(n).padStart(2, "0"))}"><option value=""${v ? "" : " selected"}>${esc(M("決まりのまま（項目ごと）", "Default (per item)", "按默认（逐项）", "Por defecto"))}</option><option value="cust"${v === "cust" ? " selected" : ""}>🔵 ${esc(M("お客様", "Customer", "客户", "Cliente"))}</option><option value="stg"${v === "stg" ? " selected" : ""}>🟢 STANDAGE</option></select>`; };
    d.innerHTML = `<div class="v110b-wh"><h2>${esc(M("伴走の設定（STANDAGE の担当だけ）", "Support settings (STANDAGE only)", "陪跑设置（仅 STANDAGE）", "Ajustes (solo STANDAGE)"))}</h2><button type="button" class="v110b-lnk" data-v110b="close">${esc(M("閉じる", "Close", "关闭", "Cerrar"))}</button></div>
      <div class="v110b-cf">
        <label>${esc(M("伴走の始まりの日", "Support start date", "陪跑开始日期", "Inicio del acompañamiento"))}<input type="date" data-v110cf="start" value="${esc(c.start || per.start)}"></label>
        <p class="v110b-cfn">${esc(F(M("いま：{l}（はじめは、アカウントの登録日 {s}）", "Now: {l} (default: account date {s})", "当前：{l}（默认：账户登记日 {s}）", "Ahora: {l} (por defecto: {s})"), { l: per.label, s: per.src === "stg" ? "—" : per.start }))}</p>
        <div class="v110b-cfg">${S.map((s) => `<span>STEP ${String(s.no).padStart(2, "0")} ${esc(s.nm)}</span>${opt(s.no)}`).join("")}</div>
        <p class="v110b-cfn">${esc(M("ステップごとに、ボールを持つ人の決まりを変えられます（タスクの担当・承認・やりとりで決まる項目は、そちらが先）", "Change the default owner per step (tasks, approvals and messages still decide first)", "可按步骤更改默认负责人（任务、审批、消息优先）", "Cambie el responsable por defecto (tareas y mensajes deciden primero)"))}</p>
        <div class="v110b-cfb"><button type="button" class="v110b-lnk" data-v110b="close">${esc(M("やめる", "Cancel", "取消", "Cancelar"))}</button><button type="button" class="v110b-pri" data-v110b="save">${esc(M("保存する", "Save", "保存", "Guardar"))}</button></div>
      </div>`;
    showDlg(d, opener);
    cnt("cfg");
  }
  function saveCfg(d) {
    const st = $('[data-v110cf="start"]', d);
    const who = {};
    $$('[data-v110cf="who"]', d).forEach((s) => { if (s.value) who[s.getAttribute("data-n")] = s.value; });
    const ok = V.saveCfg({ start: st ? st.value : "", who });
    try { d.close(); } catch (e) { d.removeAttribute("open"); }
    if (ok) schedule(0);
  }

  /* ══════ 押す ══════ */
  D.addEventListener("click", (e) => {
    const b = e.target && e.target.closest && e.target.closest("[data-v110b]");
    if (!b || !on()) return;
    const a = b.getAttribute("data-v110b");
    try {
      if (a === "go") {
        let it = null;
        const di = b.getAttribute("data-di"), wv = b.getAttribute("data-w"), id = b.getAttribute("data-id");
        if (di != null) { it = DSET[+di] || null; const d = b.closest("dialog"); if (d) { OPENER = null; OKEY = ""; try { d.close(); } catch (x) { /* 無視 */ } } }
        else if (wv) { const N = V.now(); it = wv === "stg" ? N.stg : N.cust; }
        else if (id) it = V.list().find((x) => x.id === id) || null;
        if (it) V.go(it);
      } else if (a === "list") listDlg(b.getAttribute("data-side") || "cust", +(b.getAttribute("data-step") || 0), b.closest("dialog") ? OPENER : b);
      else if (a === "done") { const x = (V.recent(3) || [])[+b.getAttribute("data-i")]; if (x && x.act) V.go({ kind: x.kind, act: x.act, step: 0, label: x.label }); }
      else if (a === "next") { const n = +b.getAttribute("data-step"); const sb = $(`#rdjny [data-jnys="${n}"]`); if (sb) sb.click(); }
      else if (a === "cfg") cfgDlg(b);
      else if (a === "all") { if (curKey() !== "task") RD.goKey("task"); }
      else if (a === "close") { const d = b.closest("dialog"); if (d) d.close(); }
      else if (a === "save") { const d = b.closest("dialog"); if (d) saveCfg(d); }
      cnt("click");
    } catch (x) { err("click " + a, x); }
  });

  /* ══════ 描く：画面を描いたあと（RDX.after）・押したあと（0.7秒まとめて）・現在地バーの描き直し ══════ */
  function paint() {
    const w = D.getElementById("well");
    watchJny();
    if (!w) return;
    if (!on()) { unpaint(); return; }
    try { paintHome(w); } catch (e) { err("home", e); }
    try { paintKpi(w); } catch (e) { err("kpi", e); }
    try { paintJny(); } catch (e) { err("jny", e); }
    try { paintTask(w); } catch (e) { err("task", e); }
    try { paintCase(w); } catch (e) { err("case", e); }
  }
  function unpaint() {
    $$("[data-v110ball]").forEach((x) => { if (x.tagName === "DIALOG") { try { x.close(); } catch (e) { /* 無視 */ } } if (x.getAttribute("data-v110ball") === "det") { const det = x.closest(".k-jny-det"); if (det) { unDet(det); return; } } x.remove(); });
    H.classList.remove("v110b-onhome", "v110b-dupnext");
    pro2Back();
  }
  V.paint = paint;
  V.unpaint = unpaint;
  let due = 0;
  function schedule(ms) { clearTimeout(due); due = setTimeout(() => { due = 0; try { V.bump(); paint(); } catch (e) { err("paint", e); } }, ms); }
  V.schedule = schedule;
  const a0 = RD.after;
  if (typeof a0 === "function" && !a0.__v110ball) {
    const f = function () { const r = a0.apply(this, arguments); try { paint(); } catch (e) { err("after", e); } return r; };
    f.__v110ball = 1;
    RD.after = f;
  }
  D.addEventListener("click", (e) => { if (e.target && e.target.closest && e.target.closest("[data-v110ball] dialog, dialog[data-v110ball]")) return; schedule(700); }, true);
  // 言葉を切り替えたとき
  D.addEventListener("change", (e) => { if (e.target && (e.target.id === "lang" || e.target.id === "psw")) schedule(900); }, true);
  // 止めた・戻したとき（V110BALL.sw）：1.5秒ごとに見るのは「切り替えたか」だけ（数え直しはしない）
  let lastOn = on();
  setInterval(() => { if (D.hidden) return; const o = on(); if (o !== lastOn) { lastOn = o; if (o) { V.bump(); paint(); } else unpaint(); } }, 1500);
  if (on("home") && W.V109PRO2 && W.V109PRO2.opt) pro2Off();
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", () => paint()); else paint();
})();
