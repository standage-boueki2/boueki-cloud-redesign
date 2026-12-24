/* 22.30 flow（4工程の中身①：材料を全部読む・ヒアリング・進み具合と続きから）＝ エンジンは logic_v2230eng.js・見せ方は rd_v129flow.js
   4工程：① ヒアリング → ② 戦略提案 → ③ 規制調査 → ④ 外国語営業資料。前の工程で確かめた事を、次の工程がそのまま使う。
   どの工程も同じ順番で進む：材料を読む → 分けて調べる → 組み立てる → 別の目で点検 → 直す → 関所（提出してよいか）。
   ・保存：商品ごと TEN.v129（{v, facts 事実の表, led 台帳, hear, strat, reg{国}, deck{言葉}, wip 途中, runs 記録}）。画像や書類の本文は入れない。
   ・途中で止まっても（時間切れ・その日の上限・画面を閉じた）、終わった分は wip に残り、［続きから］で残りだけを頼む。
   ・材料：登録データ・目標・ヒアリングの答え・教えた事実・会議メモ・預けた書類（22.27 lrn の決まりで AI に渡してよい物だけ）・取り込んだ資料・本物のやりとり・商談の記録。
     「自分だけ」のメモ・書類、模擬の返信と見本のやりとりは使わない。
   切り替え：window.V129FLOW = false（読み込み前）で入れない。V129FLOW.sw = false で止める。 */
(function () {
  "use strict";
  const W = window, N = W.V129ENG;
  if (W.V129FLOW === false || W.__v129flow || !N || !N.ask) return;
  W.__v129flow = 1;
  const F = (W.V129FLOW = Object.assign({ v: "22.30 flow" }, W.V129FLOW && typeof W.V129FLOW === "object" ? W.V129FLOW : {}));
  if (F.sw == null) F.sw = true;
  F.err = null; F.errs = []; F.n = {}; F.run = null; F.ST = F.ST || {};
  const err = (F.e = (k, e) => { try { const m = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); F.err = m; F.errs.push(m); if (F.errs.length > 40) F.errs.shift(); } catch (x) { /* 記録だけ */ } });
  const cnt = (F.cnt = (k) => { F.n[k] = (F.n[k] | 0) + 1; });
  F.on = () => F.sw !== false && N.on();
  /* eslint-disable no-undef */
  const ten = (F.ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } });
  const tens = (F.tens = () => { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS.filter(Boolean) : []; } catch (e) { return []; } });
  const ses = (F.ses = () => { try { return typeof SES !== "undefined" && SES ? SES : null; } catch (e) { return null; } });
  F.lang = () => { try { const s = W.document && W.document.getElementById("lang"), v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  /* 国の名前を、画面の言葉で（中の持ち方は日本語のまま） */
  F.cn = (c) => { try { const l = F.lang(); if (l === "ja" || !fn("ctyL")) return c; return W.ctyL({ en: "en", zh: "zhCN", es: "es" }[l], c) || c; } catch (e) { return c; } };
  /* eslint-enable no-undef */
  const M = (F.M = (ja, en, zh, es) => [ja, en, zh, es][{ ja: 0, en: 1, zh: 2, es: 3 }[F.lang()]] || en || ja);
  const fn = (F.fn = (k) => { try { return typeof W[k] === "function"; } catch (e) { return false; } });
  const S = (F.S = (s, n) => { s = String(s == null ? "" : s).replace(/[ \t\u3000]+/g, " ").trim(); return n && s.length > n ? s.slice(0, n) + "…" : s; });
  const uniq = (F.uniq = (L) => L.filter((x, i) => x && L.indexOf(x) === i));
  const hash = (F.hash = (s) => { let h = 5381; s = String(s); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); });
  const LNAME = { ja: "日本語", en: "英語", zh: "中国語（簡体字）", es: "スペイン語" };
  F.LN = () => LNAME[F.lang()];

  /* ══════════ 保存する所 ══════════ */
  const pkey = (F.pkey = (T) => [S(T && T.item, 40), String((T && T.hs) || "").replace(/[^\d]/g, ""), S(T && T.co, 30)].join("|"));
  F.box = function (T, make) {
    T = T || ten(); if (!T) return null; let b = T.v129;
    if (!b || typeof b !== "object") { if (make === 0) return null; b = T.v129 = { v: 1 }; }
    ["reg", "deck", "wip"].forEach((k) => { if (!b[k] || typeof b[k] !== "object") b[k] = {}; }); if (!Array.isArray(b.runs)) b.runs = [];
    N.led(b); return b;
  };
  F.save = function (T) { try { trim(F.box(T, 0)); if (fn("saveTen")) W.saveTen(); } catch (e) { err("save", e); } };
  /* 入れ物をふくらませない：使わない件は外し、抜き書きは短くする */
  function trim(b) {
    if (!b) return; const D = N.led(b), use = {}; const mark = (o) => { try { (JSON.stringify(o || "").match(/F\d+/g) || []).forEach((k) => { use[k] = 1; }); } catch (e) { /* 無視 */ } }; mark(b.strat); mark(b.reg); mark(b.deck); mark(b.wip);
    if (D.L.length > 220) D.L = D.L.filter((x) => use[x.id] || x.st === "A").slice(-260);
    D.L.forEach((x) => { if (x.q && x.q.length > 260) x.q = x.q.slice(0, 260); }); if (b.runs.length > 60) b.runs = b.runs.slice(-60);
  }
  F.isSmp = (T) => { T = T || ten(); if (!T) return false; if (T.src === "sample") return true; try { return fn("v92goalIsSmp") ? !!W.v92goalIsSmp(T) : false; } catch (e) { return false; } };

  /* ══════════ 材料：全部集める ══════════ */
  const rows = (R, n) => (Array.isArray(R) ? R : []).slice(0, n || 40).map((r) => (Array.isArray(r) ? r.filter((x) => x != null && String(x).trim()).join(" / ") : String(r || ""))).filter(Boolean).join("\n");
  const noCost = (s) => { try { const L = W.V127LRN; return L && L.noCost ? L.noCost(s) : s; } catch (e) { return s; } };
  F.reg = function (T) { // 登録データを、そのまま1行ずつ
    const a = [], p = (k, v) => { v = S(v, 900); if (v && !/^（.*未登録.*）$/.test(v)) a.push(k + "：" + v); }, st = (T.strengths || []).map((x) => (Array.isArray(x) ? x.filter(Boolean).join("：") : String(x || ""))).filter(Boolean);
    p("会社名", T.co); p("会社名（英語）", T.coEn); p("商品名", T.item); p("商品名（英語）", T.itemEn); p("品番", T.sku); p("分類", T.cat); p("HSコード", T.hs ? T.hs + (T.hsGuess ? "（推定・未確定）" : "") : ""); p("産地・製造国", T.origin); p("認証", [T.cert, Array.isArray(T.certs) ? T.certs.map((x) => (typeof x === "string" ? x : x && (x.n || x.name))).join("、") : ""].filter(Boolean).join("、")); p("賞味・使用期限", T.shelf); p("保管", T.store);
    p("最小注文数", T.moq); p("納期", T.lead); p("荷姿・入数", T.ctn); p("取引条件", T.term); p("支払条件", T.pay); p("積み出し港", T.pol); p("国内の希望小売価格", T.msrp); p("売りたい国（登録）", (T.targets || []).map((x) => (x && x.name) || x).join("、"));
    if (st.length) a.push("強み：\n" + st.slice(0, 12).map((x) => "・" + x).join("\n"));
    if ((T.priceRows || []).length) a.push("価格表：\n" + noCost([(T.priceCols || []).join(" / "), rows(T.priceRows, 20)].filter(Boolean).join("\n")));
    if ((T.dimRows || []).length) a.push("寸法・重さ：\n" + [(T.dimCols || []).join(" / "), rows(T.dimRows, 16)].filter(Boolean).join("\n"));
    if ((T.compRows || []).length) a.push("成分・材質：\n" + [(T.compCols || []).join(" / "), rows(T.compRows, 60)].filter(Boolean).join("\n"));
    const R = T.deckRich || {}, D = T.deckMeta || {}; p("ブランド紹介", R.brandStory); p("会社の歩み", D.hist); p("事業内容", D.biz); p("受賞・実績", D.awards); p("他社との違い", D.diffs);
    return a.join("\n");
  };
  F.goalTxt = function () {
    try {
      const G = fn("v88Goal") && fn("v88Get") ? W.v88Goal(W.v88Get()) : null; if (!G || G.sample === 1) return ""; const a = [], p = (k, v, u) => { v = S(v, 900); if (v) a.push(k + "：" + v + (u && /^\d/.test(v) ? u : "")); };
      const nm = { sales: "海外売上を伸ばす", brand: "自社ブランドを海外に広げる", oem: "OEM・PB を受ける", agent: "代理店・卸の網をつくる", test: "テスト販売", stock: "在庫・余剰品の販路", dist: "輸入代理店・卸", retail: "小売・量販", horeca: "飲食・業務用", ec: "EC・越境EC", oemch: "OEM・PB の受託先", mfg: "現地の製造業" };
      p("目的", (G.purp || []).map((k) => nm[k] || k).join("、")); p("目指す姿", G.vision); p("目標の海外売上（年）", G.target, "万円"); p("目標の年", G.year, "年"); p("海外の比率の目標", G.ratio, "%"); p("今の全社売上", G.curSales, "万円"); p("今の海外売上", G.curExport, "万円"); p("1社あたりの年間取引額", G.perBuyer, "万円"); p("開拓したい国", G.want); p("開拓しない国", G.avoid); p("販路", (G.ch || []).map((k) => nm[k] || k).join("、")); p("担当の人数・体制", G.team); p("英語の対応", G.eng); p("使える費用", { s: "50万円まで", m: "50〜200万円", l: "200〜500万円", xl: "500万円以上", u: "未定" }[G.budget] || ""); p("生産の余力", G.cap);
      return a.join("\n");
    } catch (e) { err("goal", e); return ""; }
  };
  F.mats = async function (T) {
    const out = [], add = (t, x, d) => { x = String(x == null ? "" : x).replace(/\r/g, "").trim(); if (x) out.push({ id: "M" + (out.length + 1), t, x, d: d || "" }); };
    add("登録データ", F.reg(T)); add("目標（最初の画面で入れた内容）", F.goalTxt());
    const b = F.box(T, 0), h = b && b.hear; if (h && h.ans) add("ヒアリングの答え", (h.q || []).filter((q) => h.ans[q.id] && h.ans[q.id].t).map((q) => "質問：" + q.title + "\n答え（" + (h.ans[q.id].d || "") + "）：" + h.ans[q.id].t).concat((h.more || []).filter((q) => h.ans[q.id] && h.ans[q.id].t).map((q) => "質問：" + q.title + "\n答え：" + h.ans[q.id].t)).join("\n\n"));
    if ((T.extraQA || []).length) add("これまでの追加の質問と答え", T.extraQA.slice(-40).filter((x) => x && x.a && !(h && h.ans && Object.values(h.ans).some((y) => y.t === x.a))).map((x) => "質問：" + S(x.q, 200) + "\n答え：" + S(x.a, 900)).join("\n"));
    try { const L = W.V127LRN; if (L && L.taughtAll) add("AI に教えた事実", noCost(L.taughtAll().slice(0, 60).map((o) => "・" + S(o && o.x && o.x.txt, 400)).join("\n"))); } catch (e) { err("taught", e); }
    try { if (fn("memoStore")) { const me = fn("v30Me") ? W.v30Me() : ""; (T === ten() ? W.memoStore() : T.memos || []).filter((m) => m && !m.priv && (!m.by || m.by === me || !m.priv) && String(m.body || "").trim()).slice(-12).reverse().forEach((m) => add("会議メモ・議事録「" + S(m.t || "無題", 40) + "」", String(m.body).slice(0, 45000), m.d)); } } catch (e) { err("memo", e); }
    try { const L = W.V127LRN; if (L && L.docsFor && T === ten()) { if (L.ensureFull) { try { await Promise.race([L.ensureFull("成分 規格 価格 会社案内 議事録 商品 認証 試験"), N.sleep(25000)]); } catch (e) { err("full", e); } } let left = 90000; L.docsFor(T, "in").slice(0, 24).forEach((d) => { if (!d || left <= 0) return; const x = noCost(String(d.txt || "")).slice(0, Math.min(left, 16000)); left -= x.length; add("預けた書類「" + S(d.n, 50) + "」（" + S(d.type, 20) + "）", x, S(d.at, 10)); }); } } catch (e) { err("docs", e); }
    try { let left = 60000; const seen = out.map((x) => N.squash(x.x).slice(0, 200)); (T.sources || []).filter((s) => s && s.on !== 0 && s.on !== false && String(s.txt || "").trim()).slice(-14).forEach((s) => { if (left <= 0) return; const x = noCost(String(s.txt)).slice(0, Math.min(left, 12000)); if (seen.indexOf(N.squash(x).slice(0, 200)) >= 0) return; left -= x.length; add("取り込んだ資料「" + S(s.name, 50) + "」", x); }); } catch (e) { err("src", e); }
    try { if (fn("dmThreads") && T === ten()) { const L = []; Object.values(W.dmThreads() || {}).forEach((t) => (t && t.msgs ? t.msgs : []).forEach((m) => { if (m && !m.sim && !m.smp && (m.real || m.manual || m.from)) L.push({ a: +m.at || 0, x: (m.w === "me" ? "自社から" : "相手から") + "（" + S(t.cty, 12) + "・" + S(t.biz, 20) + "）：" + S(m.subj, 80) + " " + S(m.body || m.t, 900) }); })); add("バイヤーとのやりとり（新しい順）", L.sort((p, q) => q.a - p.a).slice(0, 30).map((x) => "・" + x.x).join("\n")); } } catch (e) { err("dm", e); }
    try { add("商談の記録", (T.fbx || []).slice(-20).reverse().map((f) => "・" + [f.d, f.c, f.ch, f.item, f.spec && "仕様 " + f.spec, f.price && "価格 " + f.price, f.lot && "量 " + f.lot, f.term, f.react && "反応 " + f.react, f.why && "理由 " + f.why, f.note].filter(Boolean).map((x) => S(x, 200)).join("・")).join("\n")); } catch (e) { err("fbx", e); }
    return out;
  };
  F.matTxt = (L) => L.map((m) => N.fence("【" + m.id + "】" + m.t + (m.d ? "（" + m.d + "）" : ""), m.x)).join("\n\n");
  F.sig = (L) => hash(L.map((m) => m.t + "#" + m.x.length + "#" + hash(m.x)).join("|"));

  /* ══════════ 決まり（どの工程の頼みにも入れる） ══════════ */
  F.SYS = (role) => "あなたは、日本の中小企業の輸出を支える、経験の長い貿易の専門家です。" + role + "\n共通の決まり：\n1. 事実は、渡された材料と台帳にある事だけを書く。無い事は作らず「要確認」と書く。一般論で埋めない。\n2. 済んだ事は事実として、これからの事は「想定」「見込み」と分けて書く。\n3. 売上・成約・許可が取れることを約束しない。「必ず」「絶対」「間違いなく」「唯一」は使わない。\n4. 読み手は貿易が初めての会社の人。やさしい言葉で、専門用語には短い説明を付ける（例：FOB＝日本の港で渡す値段）。\n5. 人の名前・原価・ほかの取引先の名前は書かない。\n6. " + N.SAFE;

  /* ══════════ 走らせる係 ══════════ */
  const newRun = (T, st, arg) => ({ T, st, arg: arg || "", at: Date.now(), stop: 0, sub: "", steps: [], calls: 0, use: { i: 0, o: 0, cr: 0, s: 0, f: 0 }, usd: 0, fail: 0, note: "", ctl: typeof AbortController !== "undefined" ? new AbortController() : null });
  const paint = () => { try { if (F.onTick) F.onTick(F.run); } catch (e) { err("tick", e); } };
  F.paint = paint;
  function arm(R) {
    if (R.ctl) R.sig = R.ctl.signal;
    R.plan = (L) => { R.steps = L.map((x) => ({ k: x[0], t: x[1], st: "wait", n: 0, m: 0, d: "" })); paint(); };
    R.step = (k, st, d) => { const x = R.steps.find((y) => y.k === k); if (x) { if (st) x.st = st; if (d != null) x.d = d; if (st === "on" && !x.at) x.at = Date.now(); } paint(); };
    R.of = (k, n, m) => { const x = R.steps.find((y) => y.k === k); if (x) { x.n = n; x.m = m; } paint(); };
    R.log = (r) => { R.calls++; if (r.e) R.fail++; ["i", "o", "cr", "s", "f"].forEach((k) => { R.use[k] += r[k] | 0; }); R.usd += N.usd(r); paint(); };
    R.tick = (o) => { R.sub = o.k || ""; R.note = ""; paint(); };
    R.wait = (k) => { R.note = k; paint(); };
    /* 終わった分を控える：同じ材料なら、次は頼まずに使う */
    const b = F.box(R.T), wk = R.st + (R.arg ? ":" + R.arg : ""); R.wk = wk;
    R.keep = async (name, sig, f) => {
      let w = b.wip[wk]; if (!w || typeof w !== "object") w = b.wip[wk] = { p: {} }; const c = w.p[name]; if (c && c.s === sig) { cnt("kept"); return c.v; }
      const v = await f(); if (R.stop) throw N.Err("stop", "止めました"); w = b.wip[wk] = b.wip[wk] || { p: {} }; w.p[name] = { s: sig, v }; w.at = Date.now(); F.save(R.T); return v;
    };
    /* 並べて頼み、1つずつ控える */
    R.each = async (sk, L, sig, nm, f) => {
      let n = 0; R.of(sk, 0, L.length); const res = await N.pool(L.map((x, i) => () => R.keep(sk + ":" + nm(x, i), sig + "|" + hash(JSON.stringify(x)), () => f(x, i)).then((v) => { R.of(sk, ++n, L.length); return v; })), R);
      return res;
    };
  }
  F.start = async function (st, arg, o) {
    if (F.run) return { ok: 0, why: "busy" }; const T = ten(); if (!T || !F.ST[st]) return { ok: 0, why: "noitem" };
    const w = N.ready(); if (!w.ok) return { ok: 0, why: w.why };
    const R = newRun(T, st, arg); R.o = o || {}; F.run = R; F.last = null; const b = F.box(T); arm(R); if (R.o.fresh) delete b.wip[R.wk]; paint(); let res = null, why = "", msg = "";
    try { if (fn("logU")) W.logU("ai", "4工程：" + st); } catch (e) { /* 記録だけ */ }
    try { res = await F.ST[st](T, R, arg, b); delete b.wip[R.wk]; }
    catch (e) { why = (e && e.k) || "err"; msg = String((e && e.message) || e).slice(0, 200); if (!e || !e.k) err("run " + st, e); R.steps.forEach((x) => { if (x.st === "on") x.st = "ng"; }); }
    const rec = { at: R.at, st, arg: R.arg, ms: Date.now() - R.at, calls: R.calls, fail: R.fail, i: R.use.i + R.use.cr, o: R.use.o, s: R.use.s, f: R.use.f, usd: Math.round(R.usd * 1000) / 1000, ok: why ? 0 : 1, why, stop: res && res.gate ? res.gate.stop.length : 0, warn: res && res.gate ? res.gate.warn.length : 0, found: res ? +(res.found || (res.n && res.n.found) || 0) : 0 };
    b.runs.push(rec); F.save(T); F.run = null; F.last = { T, st, arg: R.arg, why, msg, steps: R.steps, at: Date.now() }; paint();
    try { if (F.onDone) F.onDone(F.last, res); } catch (e) { err("done", e); }
    return { ok: why ? 0 : 1, why, msg, res };
  };
  F.halt = () => { const R = F.run; if (!R) return; R.stop = 1; try { if (R.ctl) R.ctl.abort(); } catch (e) { /* 無い版 */ } paint(); };
  F.hasWip = (T, st, arg) => { const b = F.box(T, 0), w = b && b.wip[st + (arg ? ":" + arg : "")]; return w && w.p ? Object.keys(w.p).length : 0; };

  /* ══════════ 材料を全部読んで、事実の表をつくる（どの工程も最初に通る） ══════════ */
  const str = { type: "string" }, arr = (p, r) => ({ type: "array", items: { type: "object", properties: p, required: r || Object.keys(p), additionalProperties: false } }), obj = (p) => ({ type: "object", properties: p, required: Object.keys(p), additionalProperties: false }), sl = { type: "array", items: str }, bool = { type: "boolean" };
  F.sc = { str, arr, obj, sl, bool };
  const SC_READ = obj({ facts: arr({ k: str, v: str, q: str, m: str }), wish: arr({ t: str, q: str, m: str }), stopped: arr({ t: str, q: str, m: str }), diff: arr({ t: str, a: str, am: str, b: str, bm: str, ask: str }), none: sl });
  const SYS_READ = () => F.SYS("ここでは、会社から預かった材料を最初から最後まで読み、事実の表をつくります。") + "\n読み方：\n・facts：商品・成分・価格・量・納期・期限・認証・実績・目標・体制・費用・売りたい国と避けたい国・これまでの海外の経験・競合・権利や独占の約束・決める人と期限を、1件1行で。v は数字と単位を材料のまま（計算や換算をしない）。q は材料の文をそのまま（10〜120字・変えない）。m は材料の番号（M1 など）。\n・wish：会社が望んでいる事・相談・心配（話した言葉のまま q に）。\n・stopped：前に止まった話・うまくいかなかった事と、その理由。\n・diff：同じ事について、材料どうしで値や言い方が違う所（数・国・商品名・期限・認証など）。a と b に両方の値、ask に責めない聞き方の質問を1文。単位や時期が違うだけで矛盾しない物は書かない。\n・none：海外で売るために大事なのに、どの材料にも書かれていない事（10件まで）。\n・同じ事を2回書かない。新しい日付の材料を優先し、古い値は diff に回す。";
  F.read = async function (T, R, b) {
    const L = await F.mats(T), sig = F.sig(L); R.mats = L; if (b.facts && b.facts.sig === sig && Array.isArray(b.facts.L)) return b.facts;
    const G = [[]]; let n = 0; L.forEach((m) => { if (n + m.x.length > 70000 && G[G.length - 1].length) { G.push([]); n = 0; } G[G.length - 1].push(m); n += m.x.length; });
    const res = await R.each("read", G, sig, (g, i) => "r" + i, async (g, i) => (await N.ask({ k: "材料を読む " + (i + 1) + "/" + G.length, sys: SYS_READ(), text: ["次の材料を全部読んで、事実の表をつくってください。\n\n" + F.matTxt(g)], schema: SC_READ, effort: "medium", max: 14000, run: R })).json);
    const bad = res.filter((x) => !x.ok); if (bad.length === res.length) throw bad[0].e;
    const O = { sig, at: N.today(), L: [], wish: [], stopped: [], diff: [], none: [], drop: 0, part: bad.length }, seen = {};
    const inM = (q, m) => { const x = L.find((y) => y.id === String(m || "").replace(/[^M\d]/g, "")), a = N.squash(q); if (!a) return null; const hit = (y) => (a.length >= 2 && N.squash(y.x).indexOf(a) >= 0) || N.quoteIn(q, y.x); return x && hit(x) ? x : L.find(hit) || null; };
    res.forEach((r) => { if (!r.ok || !r.v) return; const j = r.v;
      (j.facts || []).forEach((f) => { const m = inM(f.q, f.m); if (!m || !S(f.v)) { O.drop++; return; } if (N.numsIn(f.v, f.q).length && N.numsIn(f.v, m.x).length) { O.drop++; return; } const k = N.squash(f.k + f.v); if (seen[k]) return; seen[k] = 1; O.L.push({ id: "D" + (O.L.length + 1), k: S(f.k, 40), v: S(f.v, 300), q: S(f.q, 200), m: m.t + (m.d ? "（" + m.d + "）" : "") }); });
      ["wish", "stopped"].forEach((w) => (j[w] || []).forEach((f) => { const m = inM(f.q, f.m); if (!m) { O.drop++; return; } O[w].push({ t: S(f.t, 160), q: S(f.q, 200), m: m.t + (m.d ? "（" + m.d + "）" : "") }); }));
      (j.diff || []).forEach((f) => { const hit = (v, m) => { const x = L.find((y) => y.id === m); return x && (N.squash(x.x).indexOf(N.squash(v)) >= 0 || (V2(v) && !N.numsIn(v, x.x).length)); }; const V2 = (v) => N.nums(v).length > 0; if (!hit(f.a, f.am) && !hit(f.b, f.bm)) { O.drop++; return; } const nm = (i) => { const x = L.find((y) => y.id === i); return x ? x.t : ""; }; O.diff.push({ t: S(f.t, 80), a: S(f.a, 120), am: nm(f.am), b: S(f.b, 120), bm: nm(f.bm), ask: S(f.ask, 160) }); });
      O.none = uniq(O.none.concat((j.none || []).map((x) => S(x, 80)))).slice(0, 14); });
    if (!bad.length) b.facts = O; else b.facts = Object.assign({}, O, { sig: "" }); F.save(T); return O;
  };
  F.factTxt = function (O) {
    return ["=事実（番号・項目・値・どの材料か）=\n" + O.L.map((x) => "[" + x.id + "] " + x.k + "：" + x.v + "（" + x.m + "）").join("\n"), O.wish.length ? "=会社が望んでいる事・相談（話した言葉）=\n" + O.wish.map((x) => "・" + x.t + "「" + x.q + "」（" + x.m + "）").join("\n") : "", O.stopped.length ? "=前に止まった話=\n" + O.stopped.map((x) => "・" + x.t + "「" + x.q + "」（" + x.m + "）").join("\n") : "", O.diff.length ? "=材料どうしで違う所=\n" + O.diff.map((x) => "・" + x.t + "：" + x.a + "（" + x.am + "）／" + x.b + "（" + x.bm + "）").join("\n") : "", O.none.length ? "=どこにも書かれていない事=\n・" + O.none.join("\n・") : ""].filter(Boolean).join("\n\n");
  };
  F.factPool = (O, L) => [].concat(O.L.map((x) => x.v + " " + x.q), O.wish.map((x) => x.t + " " + x.q), O.stopped.map((x) => x.t + " " + x.q), O.diff.map((x) => x.a + " " + x.b), (L || []).slice(0, 4).map((m) => m.x));

  /* ══════════ ① ヒアリング ══════════
     聞くのは「答えが違えば、提案の中身（国・商品・売り先・値段・時期）が変わる事」だけ。もう答えてもらった事は聞き直さない。調べれば分かる事は聞かずに、こちらで調べる。 */
  const THEME = "目標の数字と時期（2年後にいくら売れていれば成功か）／最初に出す1商品／海外で使えない商品名・商標・製造場所／ほかの会社との独占・売ってはいけない国の約束／比べられる競合1社と値段の差／売りたい国と避けたい国・その理由／前に海外でうまくいかなかった理由／売り先の形（輸入会社・小売・飲食・ネット）／輸出の時に下げられる値段の幅／1社に年間いくら買ってほしいか／作れる量と納期・繁忙期／期限の長さと船の日数／海外で禁止・制限の原料が無いか・成分の開示／認証や登録のお金を誰がどこまで出すか／使える費用の上限／返事を決める人とかかる日数／いつ・何を見て続けるか見直すか";
  const KINDQ = { food: "食品・飲料：期限と保管の温度、動物由来・アルコール・添加物の有無、工場の登録や認証、家庭用か業務用か", liquor: "酒類：度数・容量、飲み方の提案、飲食店向けか小売向けか、ラベルの変更ができるか", cosme: "化粧品：全成分と配合量の開示、効能の言い方、試験の書類、使用期限", supp: "健康食品：1日の量、主成分の根拠になる試験、国内の表示をそのまま使えないこと", medical: "医療・衛生：国内の承認の名義、登録の費用を誰が持つか、使う人の資格", parts: "工業部品：使う工程、選ぶ人（設計か購買か）、評価にかかる月数、図面・公差・保証", daily: "日用品・雑貨・工芸：食品に触れるか、材質と塗装、月に作れる数、包装", furn: "家具：分解できるか、積める台数、強度・燃えにくさの試験", apparel: "衣料・靴：製造国、サイズの展開、色や型ごとの最低数、ブランドの権利", car: "中古車・車両：年式・走行距離、右ハンドルの可否、整備の履歴" };
  const catK = (F.catK = (T) => { let k = String((T && T.catKey) || ""); if (!k || k === "custom") { try { k = fn("catKeyOf") ? String(W.catKeyOf(T.cat) || "") : ""; } catch (e) { k = ""; } } const s = [T.item, T.cat].join(" "); if (/サプリ|健康食品|プロテイン|supplement/i.test(s)) return "supp"; if (/家具|椅子|チェア|テーブル|ソファ/.test(s)) return "furn"; return k || "daily"; });
  F.kindQ = (T) => KINDQ[catK(T)] || KINDQ.daily;
  const Q1 = { theme: str, must: bool, title: str, why: str, known: str, guess: str, opts: sl, asks: sl, changes: str, follow: str, src: sl };
  const SC_HEAR = obj({ sort: arr({ k: str, s: { type: "string", enum: ["答え済み", "確かめるだけ", "聞く", "相談されている", "書類で確かめる", "こちらで調べる"] }, t: str }), first: str, q: arr(Q1), last: str, decide: sl, docs: arr({ t: str, why: str }), note: arr({ t: str, q: str }) });
  const HRULE = "質問の決まり：\n1. 先に、大事な論点を全部「答え済み／確かめるだけ／聞く／相談されている／書類で確かめる／こちらで調べる」に分ける（sort。t に理由か、分かっている値）。論点の例：" + THEME + "。\n2. 質問にするのは「聞く」と「確かめるだけ」の中で、答えによって、すすめる国・商品・売り先・値段・時期のどれかが変わる物だけ。changes に「Aなら〜、Bなら〜」と、何がどう変わるかを1文で書く。書けない質問は出さない。\n3. 市場の大きさ・関税率・輸入の決まり・現地の売値は聞かない（こちらで調べる）。\n4. 材料どうしで違う所と、数字を割り戻すとおかしい所（量×値段が目標に足りない・期限より船の日数が長い・認証が展示会に間に合わない等）を最優先で聞く。責めない形で「どちらを基準にしますか」と聞く。\n5. 相談されている事は聞き返さず、guess にこちらの案を書いて確かめる。\n6. 5〜7問。効く順に並べ、先頭の1〜3問だけ must を true にする。使える費用・輸出の値段・決める人・見直しの目安のうち、答えが無い物を2つ以上入れる。\n7. title は40字までの質問文を1つだけ。why は、なぜ聞くかを80字まで（相手が答えたくなる理由）。known は、もう分かっている事を実際の数字で（無ければ空）。guess は、こちらの仮の見立て（材料から言える範囲）。opts は、選ぶだけで答えられる短い答え2〜4個（実際にありそうな値）。asks は、答えに迷った時の聞き方2〜3個。follow は、答えの後に1つだけ深掘りするなら何を聞くか。src は使った事実の番号（D1 など）。\n8. 専門用語は使わない（FOB→日本の港で渡す値段、MOQ→最小の注文数、KPI→目標の数字）。社内の感想・相手を下げる言い方・「必ず」「議事録によると」は書かない。出どころの無い市場の数字も書かない。\n9. first は会話のはじめの一問、last は最後の一問。decide は、この場で決めたい事を3つ。docs は、1週間ほどで用意してほしい書類3〜4つと、それで決まる事。note は社内用の注意（矛盾・気になる発言と、その原文）。";
  const SC_HCHK = obj({ v: arr({ n: { type: "integer" }, lv: { type: "string", enum: ["よい", "直す", "外す"] }, what: str, fix: str }), miss: arr({ t: str, why: str }) });
  F.BAN_IN = [[/必ず(?!し)/, "言い切り", 1], [/絶対|間違いなく|確実に(?:売|取|決)/, "言い切り", 1], [/議事録によると|社内では|ヒアリングシートでは/, "社内の言い方", 1]];
  F.hearCode = function (j, T) { // プログラムの点検
    const o = [], add = (n, w) => o.push({ n, w }), Q = j.q || []; if (Q.length < 5) add(0, "質問が" + Q.length + "問しかない（5〜7問）"); if (Q.length > 7) add(0, "質問が多い（" + Q.length + "問。7問まで）"); const mu = Q.filter((q) => q.must).length; if (mu < 1 || mu > 3) add(0, "先に聞く質問は1〜3問（いま" + mu + "問）");
    Q.forEach((q, i) => { if (S(q.title).length > 48) add(i + 1, "質問文が長い（" + S(q.title).length + "字）"); if (S(q.changes).length < 12) add(i + 1, "答えで何が変わるかが書かれていない"); if (/市場規模|関税率?は|輸入できますか|現地の(?:売値|価格|相場)/.test(q.title)) add(i + 1, "こちらで調べる事を聞いている"); if ((q.opts || []).length < 2) add(i + 1, "選べる答えが無い"); N.banGate([q.title, q.why, q.guess].join(" "), F.BAN_IN).forEach((b) => add(i + 1, "使わない言葉「" + b.w + "」")); const t = N.squash(q.title); if (Q.some((x, k) => k < i && N.squash(x.title) === t)) add(i + 1, "同じ質問が2回ある"); });
    if ((j.docs || []).length < 2) add(0, "用意してほしい書類が少ない"); if ((j.decide || []).length < 2) add(0, "この場で決めたい事が少ない"); return o;
  };
  F.ST.hear = async function (T, R, arg, b) {
    R.plan([["read", M("預かった材料を全部読む", "Read everything you gave us", "通读全部资料", "Leer todo el material")], ["plan", M("聞く事と、聞かない事を分ける", "Sort what to ask and what not to", "区分该问与不该问的内容", "Separar qué preguntar")], ["check", M("別の目で、質問を点検する", "Independent check of the questions", "由另一方检查问题", "Revisión independiente")], ["fix", M("直して仕上げる", "Fix and finish", "修改并完成", "Corregir y terminar")]]);
    R.step("read", "on"); const O = await F.read(T, R, b); R.step("read", "ok", O.L.length + ""); const ft = F.factTxt(O), pool = F.factPool(O, R.mats), sig = O.sig + F.lang();
    R.step("plan", "on"); const LG = "\n書く言葉：" + F.LN() + "。";
    let j = await R.keep("plan", sig, async () => (await N.ask({ k: "質問をつくる", sys: F.SYS("ここでは、輸出の戦略を立てる前に、会社の人に聞く質問を選びます。") + "\n" + HRULE + LG, text: [N.fence("事実の表", ft), "この商品ならではの聞き方：" + F.kindQ(T) + "\n上の事実の表だけをもとに、質問をつくってください。"], schema: SC_HEAR, effort: "high", max: 14000, run: R })).json);
    R.step("plan", "ok", (j.q || []).length + ""); R.step("check", "on");
    const SYSC = "あなたは、別の人が作ったヒアリングの質問を点検する人です。作った人の説明は信用せず、事実の表を自分で最初から読み直して判定してください。\n見る所：①もう事実の表に答えがある事を聞いていないか ②known と guess が事実の表と合っているか（数字・国・商品名） ③答えによって提案が本当に変わるか ④相談された事に、案を出さずに聞き返していないか ⑤一番効く論点（材料の食い違い・止まった理由・足りない数字）が抜けていないか ⑥責める言い方・分かりにくい言葉が無いか。\n問題が無ければ「よい」。直すなら fix に直した後の文を書く。miss は、抜けている大事な論点（3件まで・無ければ空）。" + N.SAFE;
    const c = await R.keep("check", sig + hash(JSON.stringify(j)), async () => (await N.ask({ k: "質問を別の目で点検", sys: SYSC, text: [N.fence("事実の表", ft), "=質問=\n" + (j.q || []).map((q, i) => (i + 1) + ". " + q.title + "／なぜ：" + q.why + "／分かっている事：" + q.known + "／見立て：" + q.guess + "／変わる事：" + q.changes).join("\n") + "\n=分けた結果=\n" + (j.sort || []).map((x) => x.s + "：" + x.k + "（" + x.t + "）").join("\n")], schema: SC_HCHK, effort: "medium", max: 8000, run: R })).json);
    const why = () => F.hearCode(j, T).map((x) => (x.n ? "質問" + x.n + "：" : "全体：") + x.w).concat((j.q || []).map((q, i) => { const m = N.numGate([q.known, q.guess].join(" "), pool); return m.length ? "質問" + (i + 1) + "：材料に無い数「" + m.join("・") + "」がある" : ""; }).filter(Boolean));
    const ai = (c.v || []).filter((x) => x.lv !== "よい").map((x) => "質問" + x.n + "（" + x.lv + "）：" + x.what + (x.fix ? "→ " + x.fix : "")).concat((c.miss || []).map((x) => "抜けている論点：" + x.t + "（" + x.why + "）"));
    R.step("check", "ok", ai.length + ""); R.step("fix", "on"); let todo = why().concat(ai);
    for (let k = 0; k < 2 && todo.length; k++) { const J0 = j, L0 = todo; j = await R.keep("fix" + k, sig + hash(JSON.stringify([J0, L0])), async () => (await N.ask({ k: "質問を直す", sys: F.SYS("ここでは、点検で見つかった所を直して、ヒアリングの質問を仕上げます。指摘の無い所は変えません。") + "\n" + HRULE + LG, text: [N.fence("事実の表", ft), "=いまの質問=\n" + JSON.stringify(J0) + "\n=直す所=\n・" + L0.join("\n・") + "\n全部直した、同じ形の答えを返してください。"], schema: SC_HEAR, effort: "medium", max: 14000, run: R })).json); todo = why(); }
    const old = b.hear && b.hear.ans ? b.hear.ans : {}, H = { at: Date.now(), d: N.today(), sig: O.sig, lang: F.lang(), first: S(j.first, 120), last: S(j.last, 120), sort: (j.sort || []).slice(0, 24).map((x) => ({ k: S(x.k, 60), s: x.s, t: S(x.t, 160) })), decide: (j.decide || []).slice(0, 3).map((x) => S(x, 80)), docs: (j.docs || []).slice(0, 5).map((x) => ({ t: S(x.t, 60), why: S(x.why, 120) })), note: (j.note || []).slice(0, 8).map((x) => ({ t: S(x.t, 160), q: S(x.q, 160) })), diff: O.diff, ans: {}, more: [] };
    H.q = (j.q || []).slice(0, 7).map((q) => ({ id: "q" + hash(N.squash(q.title)), theme: S(q.theme, 30), must: !!q.must, title: S(q.title, 80), why: S(q.why, 160), known: S(q.known, 240), guess: S(q.guess, 200), opts: (q.opts || []).map((x) => S(x, 60)).filter(Boolean).slice(0, 4), asks: (q.asks || []).map((x) => S(x, 80)).slice(0, 3), changes: S(q.changes, 240), follow: S(q.follow, 120), src: (q.src || []).filter((x) => /^D\d+$/.test(x)).slice(0, 6) }));
    H.q.forEach((q) => { if (old[q.id]) H.ans[q.id] = old[q.id]; });
    H.gate = { stop: [], warn: todo.map((t) => ({ t })) }; if (H.q.length < 3) H.gate.stop.push({ t: M("質問が作れませんでした", "Could not make the questions", "未能生成问题", "No se pudieron crear las preguntas") }); if (O.part) H.gate.warn.push({ t: M("読めなかった材料があります。もう一度作ると読み直します", "Some material could not be read. Make it again to retry", "部分资料未能读取，重新生成会再读", "Parte del material no se pudo leer") });
    b.hear = H; R.step("fix", "ok"); return H;
  };
  /* 答えを受け取って、事実に入れる（次の工程がそのまま使う）。足りなければ、あと3問まで深掘りする */
  F.setAns = function (T, id, t, how) { const b = F.box(T), h = b.hear; if (!h) return; t = S(t, 2000); const o = h.ans[id]; if (t ? o && o.t === t && JSON.stringify(o.how || "") === JSON.stringify(how || "") : !o) return; /* 同じ答えの保存し直しで「まとめ済み」を消さない */ if (!t) delete h.ans[id]; else h.ans[id] = { t, d: N.today(), how: how || "" }; h.took = 0; F.save(T); };
  const SC_TAKE = obj({ got: arr({ t: str, change: str }), more: arr(Q1), left: sl });
  F.ST.take = async function (T, R, arg, b) {
    const h = b.hear; if (!h) throw N.Err("nohear", "先に質問を作ってください");
    R.plan([["read", M("答えを、材料に加えて読み直す", "Add the answers and read again", "加入回答并重读", "Añadir respuestas y releer")], ["take", M("答えで変わる事と、足りない事を整理する", "What changes, and what is still missing", "整理变化与不足", "Qué cambia y qué falta")]]);
    const an0 = JSON.stringify(h.ans); R.step("read", "on"); const O = await F.read(T, R, b); R.step("read", "ok", O.L.length + ""); R.step("take", "on");
    const r = (await N.ask({ k: "答えを整理する", sys: F.SYS("ここでは、ヒアリングの答えを読み、戦略がどう変わるかを整理します。") + "\ngot：答えで決まった事と、それで提案のどこがどう変わるか（change）。more：答えを読んで新しく分かった食い違いや、あと1つ聞けば決まる事だけ、3問まで（無ければ空）。left：分からないまま進む事と、その時の仮の置き方。質問の書き方は次のとおり。\n" + HRULE + "\n書く言葉：" + F.LN() + "。", text: [N.fence("事実の表（ヒアリングの答えも入っている）", F.factTxt(O))], schema: SC_TAKE, effort: "medium", max: 9000, run: R })).json;
    h.got = (r.got || []).slice(0, 8).map((x) => ({ t: S(x.t, 160), change: S(x.change, 200) })); h.left = (r.left || []).slice(0, 6).map((x) => S(x, 160)); h.diff = O.diff; h.took = JSON.stringify(h.ans) === an0 ? Date.now() : 0; // まとめている間に答えが変わったら、まとめ直しにする
    const has = {}; h.q.concat(h.more || []).forEach((q) => { has[q.id] = 1; }); const add = (r.more || []).slice(0, 3).map((q) => ({ id: "q" + hash(N.squash(q.title)), theme: S(q.theme, 30), must: false, title: S(q.title, 80), why: S(q.why, 160), known: S(q.known, 240), guess: S(q.guess, 200), opts: (q.opts || []).map((x) => S(x, 60)).slice(0, 4), asks: (q.asks || []).map((x) => S(x, 80)).slice(0, 3), changes: S(q.changes, 240), follow: "", src: [] })).filter((q) => !has[q.id]);
    h.more = (h.more || []).concat(add).slice(0, 6);
    try { const X = (T.extraQA = T.extraQA || []); h.q.concat(h.more).forEach((q) => { const a = h.ans[q.id], i = X.findIndex((x) => x && x.q === q.title); if (!a || !a.t) { if (i >= 0 && X[i].v129) X.splice(i, 1); return; } if (i >= 0) X[i].a = a.t; else X.push({ q: q.title, a: a.t, v129: 1 }); }); } catch (e) { err("extra", e); } // ほかの画面の AI も、同じ答えを使う
    R.step("take", "ok"); return { gate: { stop: [], warn: [] } };
  };
  F.answered = (h) => (h && h.q ? h.q.filter((q) => h.ans && h.ans[q.id]).length : 0);

  /* 工程の状態：none まだ／wip 途中／old 材料が新しくなった／warn 直す所あり／ok 提出できる */
  F.stateOf = function (T, st, arg) {
    const b = F.box(T, 0); if (F.run && F.run.T === T && F.run.st === st && (!arg || F.run.arg === arg)) return "run"; if (!b) return "none";
    const x = st === "hear" ? b.hear : st === "strat" ? b.strat : st === "reg" ? b.reg[arg] : b.deck[arg]; if (!x || !x.at) return F.hasWip(T, st, arg) ? "wip" : "none";
    if (st !== "hear" && b.facts && x.sig && b.facts.sig && x.sig !== b.facts.sig) return "old"; return x.gate && x.gate.stop && x.gate.stop.length ? "warn" : "ok";
  };
})();
