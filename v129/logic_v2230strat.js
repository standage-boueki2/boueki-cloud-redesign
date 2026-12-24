/* 22.30 strat（4工程の中身②：戦略提案）＝ エンジン logic_v2230eng.js・走らせる係 logic_v2230flow.js・見せ方 rd_v129flow.js
   順番：材料を読む → 候補国と物差しを決める → 国ごとに Web で調べる（市場／売り先と競合／輸入の見込み）→ 別の目で出典を開き直す
     → 骨子 → 値段の積み上げと必要な取引先数はプログラムが計算 → 4つに分けて書く → プログラムの関所＋別の目の点検 → 直す（2回まで）。
   ・開拓しない国は候補に出さない。望んでいる国は必ず入れる（プログラムが守る）。
   ・数は、材料・台帳・計算のどれかにある物だけ。無い数が残ったページは［直す所あり］で止め、提出用の書き出しに印を付ける。
   切り替え：window.V129FLOW.opt.strat = false。 */
(function () {
  "use strict";
  const W = window, N = W.V129ENG, F = W.V129FLOW;
  if (!N || !F || !F.ST || W.__v129strat) return;
  W.__v129strat = 1;
  const { S, M, fn, uniq, hash } = F, { str, arr, obj, sl, bool } = F.sc, num = { type: "number" };
  const canon = (F.canon = (c) => { c = S(c, 30).replace(/（.*?）|\(.*?\)/g, "").trim(); const A = { 米国: "アメリカ", USA: "アメリカ", US: "アメリカ", アメリカ合衆国: "アメリカ", 英国: "イギリス", 豪州: "オーストラリア", 大韓民国: "韓国", アラブ首長国連邦: "UAE", ドバイ: "UAE", 中華人民共和国: "中国", 台灣: "台湾" }; return A[c] || c; });
  const goalOf = () => { try { return fn("v88Goal") && fn("v88Get") ? W.v88Goal(W.v88Get()) || {} : {}; } catch (e) { return {}; } };
  /* 議事録などに「中国には出さない」とあれば、開拓しない国に入れる（国の名前のすぐ後ろだけを見る） */
  const NAMES = "中国|韓国|台湾|香港|アメリカ|米国|カナダ|メキシコ|ブラジル|イギリス|英国|フランス|ドイツ|イタリア|スペイン|オランダ|EU|欧州|ロシア|トルコ|インド|タイ|ベトナム|シンガポール|マレーシア|インドネシア|フィリピン|オーストラリア|豪州|ニュージーランド|UAE|ドバイ|サウジアラビア", sayNo = (F.sayNo = (t) => uniq(Array.from(String(t || "").matchAll(new RegExp("(" + NAMES + ")(?:本土|市場|向け)?(?:に|へ|で|を)?(?:は|も)?、?(?:今は|今回は|当面は?|まだ|絶対に)?(?:輸出(?:は)?しない|出さない|出したくない|売らない|売りたくない|避け(?!られ)|外し(?:て|たい)|やらない|対象外)", "g"))).map((m) => canon(m[1]))));
  const ctyIn = (t) => uniq(String(t || "").split(/[、,，・\/／\s]+/).map(canon).filter((x) => x && x.length <= 12));

  /* アプリが持っている、確かめ済みの値（通関統計・関税の表）を台帳へ */
  F.appFacts = function (T, b, c) {
    const out = [];
    try {
      const P = fn("kbStats") ? W.kbStats(T.hs || "", "X") : null;
      if (P && P.hs && P.latest) { const p = W.kbStatsPartner(P, c), y = P.latest.y, hs = P.hs.slice(0, 4) + "." + P.hs.slice(4), us = (v) => (v >= 1e6 ? (v / 1e6).toFixed(1) + "百万ドル" : Math.round(v).toLocaleString("en-US") + "ドル");
        out.push(N.ledAdd(b, { k: "日本からの輸出額", c, v: p ? y + "年 " + us(p.value) + "（HS " + hs + "・日本の輸出に占める割合 " + (p.share * 100).toFixed(1) + "%" + (p.yoy != null ? "・前の年と比べて " + (p.yoy >= 0 ? "+" : "") + (p.yoy * 100).toFixed(0) + "%" : "") + "）" : y + "年は統計に実績なし（HS " + hs + "）", org: "UN Comtrade・財務省貿易統計", ttl: "通関統計（アプリに入っている版" + (P.exact ? "" : "・一番近い品目") + "）", url: "https://comtradeplus.un.org/", q: "", at: (P.ver && String(P.ver.fetched || "").slice(0, 10)) || N.today(), st: "A", how: "app", g: "gov", ck: "app", why: "", by: "app" })); }
    } catch (e) { F.e("stats", e); }
    try { const L = W.V127DUTY, d = L && L.of && T.hs ? L.of(c, T.hs, T) : null; if (d && d.t) out.push(N.ledAdd(b, { k: "関税率（日本から）", c, v: d.t[0] + (d.ban ? "" : "（HS " + d.h + "）"), org: (d.p && d.p[0]) || "", ttl: "関税の表（アプリの確認済み）", url: d.u || "", q: "", at: d.at || L.CHK || "", st: "A", how: "app", g: "gov", ck: "app", why: "", by: "app" })); } catch (e) { F.e("duty", e); }
    return out;
  };
  F.SYS_WEB = (role) => F.SYS(role) + "\n調べ方：\n・web_search で探し、使うページは web_fetch で開いて中身を読む。検索結果の短い文だけで決めない。\n・出どころは、①その国の役所・税関・国際機関 ②業界団体・法令の全文 ③調査会社・企業の公式サイト ④報道 の順で選ぶ。まとめサイト・個人のブログ・SNS は使わない。\n・古い資料は避け、できるだけ3年以内。年を必ず書く。\n・同じ事について公的な資料どうしが違う時は、両方を1行ずつ書く。\n・見つからない事と、「無い・要らない」事は別。見つからない時は ◇ の行にする。\n" + N.LINE;
  /* 調べて台帳へ。返すのは番号だけ（続きからでも同じ番号を使う） */
  F.dig = async function (R, b, o) {
    const r = await N.ask({ k: o.k, sys: F.SYS_WEB(o.role), text: o.text, web: o.web || {}, effort: o.effort || "medium", max: o.max || 12000, run: R });
    const L = N.parse(r, o.by), ids = [], no = []; L.forEach((x) => { if (x.no) { no.push({ k: x.k, c: canon(x.c || o.c || ""), v: x.v, who: x.who }); return; } x.c = o.c || canon(x.c); if (x.st === "X") { F.cnt("drop"); no.push({ k: x.k, c: x.c, v: "出どころのページを確かめられませんでした", who: x.org }); return; } ids.push(N.ledAdd(b, x).id); });
    return { ids, no };
  };
  F.byId = (b) => { const m = {}; N.led(b).L.forEach((x) => { m[x.id] = x; }); return m; };

  /* ══════════ 値段の積み上げ・必要な取引先の数（計算は AI にさせない） ══════════ */
  const yen = (n) => Math.round(n).toLocaleString("en-US") + "円", r1 = (n) => Math.round(n * 10) / 10;
  F.ladder = function (L) {
    const p = (x) => Math.max(0, Math.min(400, +x || 0)) / 100, fob = +L.fob || 0; if (!(fob > 0)) return null;
    const cif = fob * (1 + p(L.ship)), land = cif * (1 + p(L.duty)), imp = land * (1 + p(L.imp)), who = imp * (1 + p(L.whole)), ret = who * (1 + p(L.ret)), end = ret * (1 + p(L.vat)), fx = +L.fx || 0;
    const O = { c: L.c, u: L.unit || "", fob, cif, land, imp, who, ret, end, fx, cur: L.cur || "", loc: fx > 0 ? end / fx : 0, x: end / fob }; const C = (L.cmp || []).map((x) => +x.p).filter((x) => x > 0); if (C.length && O.loc) { O.lo = Math.min(...C); O.hi = Math.max(...C); O.pos = O.loc < O.lo ? "low" : O.loc > O.hi ? "high" : "in"; } return O;
  };
  F.calc = function (T, fr) {
    const out = [], K = (t) => out.push("[K" + (out.length + 1) + "] " + t), D = { ld: [], need: null };
    (fr.ladder || []).forEach((L) => { const o = F.ladder(L); if (!o) return; D.ld.push(Object.assign({}, o, { a: L }));
      const st = [["日本の港で渡す値段（FOB）", o.fob], ["船賃と保険を足した値段（CIF・+" + r1(L.ship) + "%）", o.cif], ["関税を足した値段（+" + r1(L.duty) + "%）", o.land], ["輸入会社の売値（+" + r1(L.imp) + "%）", o.imp]]; if (+L.whole > 0) st.push(["卸の売値（+" + r1(L.whole) + "%）", o.who]); if (+L.ret > 0) st.push(["店頭の値段・税抜き（+" + r1(L.ret) + "%）", o.ret]); if (+L.vat > 0) st.push([(+L.ret > 0 ? "店頭の値段・税込み" : "買い手が払う値段・税込み") + "（税 " + r1(L.vat) + "%）", o.end]);
      K("値段の積み上げ（" + o.c + "・1" + (o.u || "点") + "あたり）：" + st.map((x) => x[0] + " " + yen(x[1])).join(" → ") + "。日本の港の値段の " + r1(o.x) + "倍。" + (o.loc ? "現地のお金では約 " + r1(o.loc).toLocaleString("en-US") + " " + o.cur + "（1 " + o.cur + "＝" + o.fx + "円）。" : "") + (o.pos ? "競合の売値は " + o.lo + "〜" + o.hi + " " + o.cur + "。当社は" + (o.pos === "low" ? "それより安い" : o.pos === "high" ? "それより高い（一番高い物の " + r1(o.loc / o.hi) + "倍）" : "その範囲の中") + "。" : "") + "取り分の割合は" + (L.from || "仮の置き方") + "。"); });
    try {
      const G = goalOf(), t = fn("v88GoalTarget") ? W.v88GoalTarget(G) : null, now = (+G.curExport || 0) * 1e4, per = (+fr.per || 0) > 0 ? +fr.per * 1e4 : (+G.perBuyer || 0) * 1e4, tg = t && t.v ? t.v : (+fr.target || 0) * 1e4;
      if (tg > 0 && per > 0) { const inc = Math.max(0, tg - now), n = Math.ceil(inc / per); D.need = { tg, now, per, inc, n }; K("目標から逆算：海外売上の目標 " + Math.round(tg / 1e4).toLocaleString("en-US") + "万円 − 今の海外売上 " + Math.round(now / 1e4).toLocaleString("en-US") + "万円 ＝ 新しく要る売上 " + Math.round(inc / 1e4).toLocaleString("en-US") + "万円。1社あたり年 " + Math.round(per / 1e4).toLocaleString("en-US") + "万円とすると、要る取引先は " + n + "社。");
        const f = D.ld[0]; if (f && f.fob > 0) { const q = Math.ceil(inc / f.fob); D.need.q = q; K("必要な数量：" + Math.round(inc / 1e4).toLocaleString("en-US") + "万円 ÷ 日本の港の値段 " + yen(f.fob) + " ＝ 年 約" + q.toLocaleString("en-US") + (f.u || "点") + "（月 約" + Math.ceil(q / 12).toLocaleString("en-US") + (f.u || "点") + "）。"); } }
      if (T === F.ten() && G.year && fn("v88Plan") && t) { const p = W.v88Plan(W.v88Get()); if (p && p.need && p.need.buyers > 0 && p.OR && isFinite(p.need.buyers)) K("STANDAGE の記録（似た商材・会ったバイヤーが取引まで進む割合 約" + (p.OR.r * 100).toFixed(1) + "%）で割り戻すと、目標の年までに会うバイヤーは約" + p.need.buyers + "社・月 約" + r1(p.need.pace) + "社。目安であり、約束ではない。"); }
    } catch (e) { F.e("need", e); }
    D.txt = out.join("\n"); D.L = out; return D;
  };

  /* ══════════ ページの形と、書き方の決まり ══════════ */
  const PG = { id: str, t: str, lead: str, kind: { type: "string", enum: ["bul", "tab", "cards", "time"] }, b: sl, th: sl, tr: { type: "array", items: sl }, note: str, src: sl };
  const SC_PG = obj({ pages: arr(PG) });
  F.PG = PG;
  const PRULE = "ページの書き方：\n・id は指定のまま。1ページに言う事は1つ。t はそのページの結論を言い切る1文（44字まで。「市場の概要」のような名前だけの題にしない）。lead は、その結論の根拠を1〜2文（110字まで）。\n・kind：bul＝箇条書き（b に3〜6件・各90字まで）／tab＝表（th に見出し、tr に行。2〜6列・3〜9行・1マス48字まで）／cards＝札（b に「見出し：説明」を3〜6件）／time＝時期の表（th・tr）。使わない欄は空の配列にする。\n・src に、使った番号を全部入れる（F＝台帳、D＝会社の事実、K＝計算）。文の中には番号を書かない。\n・数字は、台帳・事実・計算にある物を、その単位のまま使う。自分で足し算・割り算・換算をしない。無い数字は書かず「要確認」とする。\n・台帳で「要確認」の物は、使う時に必ず「（要確認）」と書く。\n・会社が話した事への答えになっているか。どの会社にも言える一般論は書かない。商品名・国名・数字で具体的に。\n・同じ事を別のページで繰り返さない。\n・note は、読み手への短い補足か、仮の置き方（無ければ空）。";
  const TO = (to) => (to === "client" ? "読み手：支援している会社の社長と担当者（貿易は初めて）。相手を「貴社」と呼び、STANDAGE の立場で書く。社内の事情・ファイルの場所・担当者の名前は書かない。" : "読み手：この会社の社長と担当者（貿易は初めて）。自分の会社を「当社」と書き、社内の会議でそのまま使える資料にする。");
  F.pgTxt = (p) => [p.t, p.lead].concat(p.b || [], p.th || [], ...(p.tr || []), p.note || "").join("\n");
  F.BAN_OUT = [[/必ず(?!し)/, "言い切り", 1], [/絶対(?!値)|間違いなく|確実に(?:売|取|決|伸|成)/, "言い切り", 1], [/保証(?:し|いた)(?:ます|ましょう)|お約束(?:し|いた)/, "約束", 1], [/唯一の?/, "言い切り", 1], [/売上が伸びます|成功します(?!ように)/, "約束", 1], [/社外秘|議事録によると/, "社内の言い方", 1]];
  F.fixPg = function (p, id, B) { // 形をそろえる（列の数・無い番号）
    const o = { id: id || S(p.id, 8), t: S(p.t, 90), lead: S(p.lead, 260), kind: /^(bul|tab|cards|time)$/.test(p.kind) ? p.kind : "bul", b: (p.b || []).map((x) => S(x, 220)).filter(Boolean).slice(0, 8), th: (p.th || []).map((x) => S(x, 40)), tr: (p.tr || []).filter((r) => Array.isArray(r) && r.some((x) => S(x))).slice(0, 12).map((r) => r.map((x) => S(x, 160))), note: S(p.note, 260), src: uniq((p.src || []).map((x) => S(x, 6).replace(/[^FDK\d]/g, "")).filter((x) => /^[FDK]\d+$/.test(x) && (!B || B(x)))).slice(0, 24) };
    if (o.th.length) o.tr = o.tr.map((r) => { r = r.slice(0, o.th.length); while (r.length < o.th.length) r.push(""); return r; }); else if (o.tr.length) o.kind = "bul", (o.b = o.b.concat(o.tr.map((r) => r.filter(Boolean).join("：")))), (o.tr = []); if ((o.kind === "tab" || o.kind === "time") && !o.tr.length) o.kind = "bul"; if (o.kind === "bul" && !o.b.length && o.tr.length) o.kind = "tab"; return o;
  };
  F.pgCode = function (P, x) { // プログラムの点検：{id, w, hard}
    const out = [], add = (id, w, h) => out.push({ id, w, hard: h ? 1 : 0 });
    P.forEach((p) => {
      const t = F.pgTxt(p), m = N.numGate(t, x.pool); if (m.length) add(p.id, "材料・台帳・計算に無い数がある：" + m.slice(0, 6).join("・"), 1);
      N.banGate(t, F.BAN_OUT).forEach((b) => add(p.id, "使わない言い方「" + b.w + "」（" + b.why + "）", b.hard)); if (/https?:\/\/|\[[FDK]\d+\]/.test(t)) add(p.id, "文の中に URL か番号が出ている", 1); if (/\*\*|undefined|null\b|\{\}|TBC/.test(t)) add(p.id, "仮の文字が残っている", 1);
      if (!p.t || (!p.b.length && !p.tr.length)) add(p.id, "中身が空", 1); if (p.t.length > 60) add(p.id, "題が長い（" + p.t.length + "字）"); const F0 = p.src.filter((s) => s[0] === "F").map((s) => x.by[s]).filter(Boolean); if (F0.some((y) => !N.usable(y)) && !/要確認|未確認|仮/.test(t)) add(p.id, "まだ確かめられていない値（" + F0.filter((y) => !N.usable(y)).map((y) => y.k).slice(0, 3).join("・") + "）を、確かめた事のように書いている", 1);
      if (x.need && x.need[p.id] && !F0.length) add(p.id, "外の情報のページなのに、出典の番号が無い", 1);
      (x.avoid || []).forEach((c) => { if (t.indexOf(c) >= 0 && !/開拓しない|避け|外し|対象にしない/.test(t)) add(p.id, "開拓しない国「" + c + "」が、すすめる国のように出ている", 1); });
    });
    const seen = {}; P.forEach((p) => { const k = N.squash(p.t); if (seen[k]) add(p.id, "ほかのページと題が同じ"); seen[k] = 1; }); return out;
  };
  const SC_CHK = obj({ v: arr({ id: str, lv: { type: "string", enum: ["高", "中", "低"] }, kind: str, what: str, fix: str }) });
  F.SYS_CHK = "あなたは、別の人が作った資料を、提出の前に確かめる点検者です。作った人は信用しない前提で、材料と台帳を自分で読み直して、資料の1文1文を照らしてください。\n見る所（6つ）：\n① 数字・固有名詞・年が、番号の先の値と合っているか（番号の付け間違いも）\n② 言い切りが、根拠より強くないか（一部の話を全体のように・見込みを事実のように・条件を落としている）\n③ 資料の中で、ページどうしが食い違っていないか（値段・数・時期・国の順番・役割）\n④ 会社が話した事と違わないか。望んでいる事・困っている事への答えが抜けていないか。もう答えてもらった事を「確認が必要」と書いていないか\n⑤ 分からない事を「要確認」と書かずに埋めていないか。提案として動ける具体さがあるか\n⑥ 読み手に見せない事（社内の場所・原価・人の名前）、責める言い方、難しい言葉が無いか\n答え方：直す必要がある所だけを書く。高＝間違い・根拠なし・約束になっている／中＝誤解される・抜けている／低＝言い回し。what に、どの文の何がだめかを引用つきで。fix に、直した後の文をそのまま書く。問題が無ければ空の配列。" + N.SAFE;
  /* 書いたページを、関所と別の目に通して直す（戦略・規制のまとめで共通） */
  F.polish = async function (R, P, x) {
    let left = [], ch = null; const mat = x.mat;
    for (let k = 0; k < 2; k++) {
      const code = F.pgCode(P, x), T0 = ch ? P.filter((p) => ch[p.id]) : P; let ai = [];
      if (T0.length) { const r = await R.keep("chk" + k, x.sig + hash(JSON.stringify(T0)), async () => (await N.ask({ k: "別の目で資料を点検 " + (k + 1), sys: F.SYS_CHK, text: [mat, "=点検する資料=\n" + T0.map((p) => "〔" + p.id + "〕番号：" + p.src.join(",") + "\n" + F.pgTxt(p)).join("\n\n") + (ch ? "\n\n=ほかのページの題=\n" + P.map((p) => p.id + " " + p.t).join("\n") : "")], schema: SC_CHK, effort: "high", max: 14000, run: R })).json); ai = (r.v || []).filter((v) => P.some((p) => p.id === v.id)); }
      const by = {}; code.forEach((v) => { (by[v.id] = by[v.id] || []).push(v.w); }); ai.filter((v) => v.lv !== "低").forEach((v) => { (by[v.id] = by[v.id] || []).push(v.what + (v.fix ? " → 直し方の案：" + v.fix : "")); });
      x.found = (x.found || 0) + ai.length + code.length; const ids = Object.keys(by); if (x.tell) x.tell(k, ids.length); if (!ids.length) { left = []; break; }
      const G = []; ids.forEach((id, i) => { if (i % 4 === 0) G.push([]); G[G.length - 1].push(id); });
      const res = await R.each("fix", G, x.sig + "k" + k, (g, i) => k + "-" + i, async (g) => (await N.ask({ k: "指摘を直す", sys: x.sys + "\n" + PRULE + "\nここでは、点検で見つかった所だけを直します。ほかの文は変えません。根拠が無い文は、消すか「要確認」にします。", text: [mat, "=直すページ=\n" + g.map((id) => JSON.stringify(P.find((p) => p.id === id)) + "\n直す所：\n・" + by[id].join("\n・")).join("\n\n") + "\n\n直したページを、同じ id で全部返してください。"], schema: SC_PG, effort: "medium", max: 14000, run: R })).json);
      ch = {}; res.forEach((r) => { if (!r.ok) return; (r.v.pages || []).forEach((q) => { const i = P.findIndex((p) => p.id === q.id); if (i < 0 || !by[q.id]) return; const n = F.fixPg(q, q.id, x.has); if (!n.b.length && !n.tr.length) return; P[i] = n; ch[q.id] = 1; }); });
      left = res.some((r) => !r.ok) ? ids.filter((id) => !ch[id]) : [];
    }
    const end = F.pgCode(P, x); return { stop: end.filter((v) => v.hard).map((v) => ({ id: v.id, t: v.w })).concat(left.filter((id) => !end.some((v) => v.id === id)).map((id) => ({ id, t: "点検の指摘を直しきれませんでした" }))), warn: end.filter((v) => !v.hard).map((v) => ({ id: v.id, t: v.w })) };
  };

  /* ══════════ ② 戦略提案 ══════════ */
  const SC_CORE = obj({ aim: arr({ t: str, src: sl }), hero: obj({ name: str, why: str, src: sl }), cands: arr({ c: str, why: str, wish: bool, src: sl }), avoid: arr({ c: str, why: str }), axis: obj({ size: str, grow: str, price: str }), words: obj({ cat: str, en: str, hs: str }), issues: arr({ t: str, why: str }), biz: str });
  const SC_FRAME = obj({ thesis: str, pick: arr({ c: str, why: str, src: sl }), drop: arr({ c: str, why: str }), hero: str, plan: arr({ c: str, who: str, pos: str, say: str, ch: str }), per: num, perFrom: str, target: num, ladder: arr({ c: str, unit: str, fob: num, fobFrom: str, ship: num, duty: num, imp: num, whole: num, ret: num, vat: num, cur: str, fx: num, from: str, cmp: arr({ n: str, p: num, f: str }), src: sl }), gate: arr({ t: str, ok: str }), open: arr({ t: str, who: str }) });
  const PLAN = (c) => [
    { k: "a", p: [["s01", "この提案の結論。すすめる国と順番・主役の商品・最初の売り先・値段の見込み・はじめの3か月・今日決めたい事を1枚で（cards）"], ["s02", "聞いた事への答え。望んでいる事・困っている事・前に止まった理由ごとに、この提案での答え（tab：聞いた事／この提案での答え／どのページ）"], ["s03", "目標を数字にする。目標・要る取引先の数・要る数量と、作れる量との差・前提（計算の番号を使う。bul か tab）"], ["s04", "強みと、その根拠。海外での伝え方と、足りない裏づけ（tab：強み／根拠／海外での伝え方／足りない物）"]] },
    { k: "b", p: [["s05", "候補の国を、同じ物差しで比べる（tab：1列目が物差し、2列目からが国。市場の大きさ・伸び・日本からの輸出・競合の売値・関税・輸入の手続きの重さ・望み。最後の行に判定）"], ["s06", "すすめる順番と、その理由。後回しにする国と、その理由も（tab か cards）"]].concat(c.map((x, i) => ["m" + (i + 1), x + "の市場。買う人・使う場面・売り場・値段の幅・日本の商品の受け止め・当社の入り口（bul。数字つき）"]), [["s07", "主役の商品と、出し方。なぜこの商品からか・包装や量の変え方・見せ方（cards か bul）"]]) },
    { k: "c", p: [["s08", "競合との比べ。会社や商品・売値・特徴・当社が勝てる所と負ける所（tab）"], ["s09", "売り先の形と、最初に狙う形。それぞれの取り分・決める人・合う理由（tab）"], ["s10", "声をかける候補の会社（tab：会社／国／扱っている物／選んだ理由。台帳に公式のページがある会社だけ。無い会社は書かない）"], ["s11", "値段の組み立て。日本の港の値段から店頭まで（計算の番号の数字だけ。tab：段階／国ごとの値段）と、競合との位置・直す手"], ["s12", "輸入の決まりの見通し（tab：国／入れられる見込み／要る手続き／かかる期間・費用／まだ分からない事）。詳しくは次の規制調査で確かめると書く"], ["s13", "この商品ならではの論点と、対応（tab か cards）"]] },
    { k: "d", p: [["s14", "進め方。はじめの12か月（time：時期／やること／だれが／その時の目標）。規制の期間と展示会の日程に合わせる"], ["s15", "目標の数字と、見直しの目安。何を見て、続ける・直す・止めるを決めるか（tab：時期／見る数字／続ける目安／見直す目安）"], ["s16", "起こりうる事と、備え（tab：起こりうる事／起きる前の印／備え／だれが。値段・規制・在庫・代金・権利・為替を含む）"], ["s17", "役割と、費用の考え方。会社がする事・任せる事・外に払う費用の種類（金額は台帳にある物だけ。STANDAGE の料金は「別途お見積り」）"], ["s18", "用意してほしい書類と、それで決まる事（tab：書類／使い道／いつまで）"], ["s19", "今日決めたい事（3つ。それぞれ、選べる案と、すすめる案・理由。cards）"]] },
  ];
  F.ST.strat = async function (T, R, arg, b) {
    const to = (R.o && R.o.to) || (b.strat && b.strat.to) || "self"; R.plan([["read", M("材料とヒアリングの答えを読む", "Read the material and answers", "阅读资料与回答", "Leer material y respuestas")], ["core", M("候補の国と、比べる物差しを決める", "Pick candidate countries and one yardstick", "确定候选国与比较标准", "Elegir países y criterios")], ["web", M("国ごとに Web で調べる（出典を開いて読む）", "Research each country (opening every source)", "按国家网上调查（打开出处阅读）", "Investigar cada país (abriendo las fuentes)")], ["ver", M("別の目で、出典を開き直して確かめる", "Second reader re-opens the sources", "由另一方重新打开出处核对", "Un segundo revisor reabre las fuentes")], ["frame", M("骨子を決め、値段と必要な数を計算する", "Set the outline; compute price and volume", "确定骨架并计算价格与数量", "Definir el esquema y calcular")], ["write", M("ページを書く", "Write the pages", "撰写各页", "Redactar las páginas")], ["chk", M("関所と別の目で点検する", "Gate checks and independent review", "关卡与独立检查", "Control y revisión independiente")], ["fix", M("見つかった所を直す", "Fix what was found", "修改发现的问题", "Corregir lo encontrado")]]);
    R.step("read", "on"); const O = await F.read(T, R, b), ft = F.factTxt(O), fp = F.factPool(O, R.mats), sig = O.sig + F.lang() + to; R.step("read", "ok", O.L.length + "");
    const G = goalOf(), avoid = uniq(ctyIn(G.avoid).concat(sayNo((R.mats || []).map((m) => m.x).join("\n")))), wish = ctyIn(G.want).concat((T.targets || []).map((x) => canon((x && x.name) || x))).filter((c, i, L) => c && L.indexOf(c) === i && avoid.indexOf(c) < 0), LG = "\n書く言葉：" + F.LN() + "（会社名・制度の名前は元の言葉も添える）。";
    R.step("core", "on"); let st = ""; try { if (fn("kbStatsText") && T === F.ten()) st = String(W.kbStatsText() || "").slice(0, 5000); } catch (e) { F.e("st", e); }
    const core = await R.keep("core", sig, async () => (await N.ask({ k: "候補の国を決める", sys: F.SYS("ここでは、輸出の戦略を立てるために、調べる国・主役の商品・比べる物差しを決めます。") + "\n決まり：\n・cands は3〜4か国。会社が望んでいる国（" + (wish.join("・") || "指定なし") + "）を先に入れる（wish を true）。残りは、商品・強み・輸出の統計から、理由を言える国だけ。国の名前は日本語の短い名前（例：アメリカ、台湾）。\n・開拓しない国（" + (avoid.join("・") || "指定なし") + "）は cands に入れず、avoid に理由と一緒に書く。\n・hero は、最初に出す1商品（材料にある商品から）。\n・axis は、国どうしを同じ物差しで比べるための定義。size は何の市場を・どの単位で見るか（例：緑茶の小売売上・米ドル・最新年）、grow は伸びの見方、price は比べる競合の売値の条件（容量・売り場）。\n・words は、調べる時に使う分類の名前（日本語・英語）と HS（材料にある物。無ければ推定と書く）。\n・issues は、この商品だから起きる論点を2〜4件（例：期限と船の日数、色や香りの保ち方、取付や修理の人手、権利や独占の約束）。一般論は書かない。\n・biz は、会社向けの商品か、家庭向けの商品か、両方か。" + LG, text: [N.fence("事実の表", ft), st ? N.fence("日本の輸出の統計", st) : "", "上の材料から決めてください。"], schema: SC_CORE, effort: "high", max: 9000, run: R })).json);
    core.cands = (core.cands || []).map((x) => Object.assign({}, x, { c: canon(x.c) })).filter((x, i, L) => x.c && avoid.indexOf(x.c) < 0 && L.findIndex((y) => y.c === x.c) === i); wish.slice().reverse().forEach((c) => { const i = core.cands.findIndex((x) => x.c === c); if (i < 0) core.cands.unshift({ c, why: "会社が望んでいる国", wish: true, src: [] }); else { const x = core.cands.splice(i, 1)[0]; x.wish = true; core.cands.unshift(x); } }); core.cands = core.cands.slice(0, 4); if (!core.cands.length) throw N.Err("empty", "候補の国が決まりませんでした。売りたい国を1つ入れてください");
    const C = core.cands.map((x) => x.c), ax = core.axis || {}, wd = core.words || {}; R.step("core", "ok", C.join("・"));
    const about = "商品：" + S(core.hero && core.hero.name, 80) + "（" + [wd.cat, wd.en, wd.hs && "HS " + wd.hs].filter(Boolean).join("・") + "）。" + S(core.biz, 60) + "。", prod = N.fence("商品の事実", O.L.slice(0, 60).map((x) => x.k + "：" + x.v).join("\n").slice(0, 9000));
    const J = []; C.forEach((c) => { F.appFacts(T, b, c);
      J.push({ c, k: "市場", t: "調べる事（" + c + "）：\n1. 市場の大きさ（" + S(ax.size, 120) + "）\n2. 市場の伸び（" + S(ax.grow, 120) + "）\n3. 日本の商品の受け止め（日本からの輸入・日本製の売り場・現地の評価）\n4. 買う人と使う場面（年代・店・季節・理由。2〜3件）\n5. 現地の売値（" + S(ax.price, 120) + "。似た商品を2〜4点、商品名・容量・現地のお金で）\n6. 為替（1現地通貨が何円か・日付つき）" });
      J.push({ c, k: "売り先と競合", t: "調べる事（" + c + "）：\n1. 競合（この分類で売れている会社・商品を3〜5件。売値・特徴・どこの国の物か）\n2. 売り先の形（輸入会社・卸・小売・飲食・ネットなど。どの形がこの商品に合うか、それぞれの取り分の目安）\n3. 候補企業（この商品を扱いそうな、実在の輸入会社・販売店を4〜6社。会社の公式サイトを開き、扱っている物が分かる文を抜き書きにする。項目名は「候補企業」）\n4. 展示会（この分類の、次に開かれる展示会を1〜2件。開催日・場所。主催者の公式サイトで）" });
      J.push({ c, k: "輸入の見込み", t: "調べる事（" + c + "）：\n1. 関税率（日本から・HS " + S(wd.hs, 20) + "。日本との協定で下がるか）\n2. 輸入の時の税（付加価値税・売上税・物品税など）\n3. 輸入できるか（この分類の禁止・制限と、決める役所）\n4. 商品や会社の登録・許可（要るか・だれが・期間・費用）\n5. 表示の決まり（言葉・必ず書く事）\n6. 日本からの日数（船・飛行機の目安）" }); });
    (core.issues || []).slice(0, 4).forEach((x) => J.push({ c: "", k: "論点", t: "この商品の論点を調べる：" + S(x.t, 120) + "（" + S(x.why, 160) + "）\n候補の国：" + C.join("・") + "。\n1. 何が問題になるか（基準・実例・数字）\n2. 対応の方法と、かかる物\n国によって違う時は国ごとに1行。国に関係しない時は、国の欄を「共通」にする。" }));
    R.step("web", "on"); const dg = await R.each("web", J, sig, (x, i) => x.k + (x.c || i), (x) => F.dig(R, b, { k: "調べる：" + (x.c ? x.c + "・" : "") + x.k, c: x.c, by: "strat", role: "ここでは、輸出の戦略に使う事実を、Web で調べて集めます。", text: [about + "\n" + prod, x.t + "\n1項目につき1〜3行。項目名は、上の番号の後の言葉をそのまま使う。"] }));
    const bad = dg.filter((x) => !x.ok), B = F.byId(b); if (bad.length > dg.length / 2) throw bad[0].e; R.step("web", bad.length ? "ng" : "ok", bad.length ? M(`${bad.length}件は調べきれず`, `${bad.length} not finished`, `${bad.length}项未完成`, `${bad.length} sin terminar`) : "");
    const app = N.led(b).L.filter((x) => x.by === "app" && C.indexOf(x.c) >= 0), L = uniq([].concat(...dg.filter((x) => x.ok).map((x) => x.v.ids))).map((i) => B[i]).filter(Boolean), no = [].concat(...dg.filter((x) => x.ok).map((x) => x.v.no)).concat(bad.length ? dg.map((x, i) => (x.ok ? null : { k: J[i].k, c: J[i].c, v: "調べきれませんでした", who: "もう一度作ると、ここだけ調べ直します" })).filter(Boolean) : []);
    R.step("ver", "on"); const vr = await N.verify(b, L, { about, run: R, size: 8 }); F.save(T); const A = app.concat(L.filter((x) => x.st !== "X")), use = A.filter(N.usable); R.step("ver", vr.bad ? "ng" : "ok", use.length + "/" + (app.length + L.length));
    R.step("frame", "on"); const lt = N.ledText(A), mat0 = N.fence("会社の事実の表", ft) + "\n\n" + N.fence("調べた台帳（番号｜項目｜国｜値｜出どころ｜確かさ｜確かめた日）", lt) + (no.length ? "\n\n" + N.fence("見つからなかった事", no.map((x) => "・" + x.c + " " + x.k + "：" + x.v + "（聞く先：" + x.who + "）").join("\n")) : ""), sig2 = sig + hash(lt);
    const fr = await R.keep("frame", sig2, async () => (await N.ask({ k: "骨子を決める", sys: F.SYS("ここでは、集めた事実から、輸出の戦略の骨子を決めます。") + "\n決まり：\n・thesis は、この会社が何を・どの国の・だれに・どう売るかを1文で。\n・pick は、すすめる順に1〜3か国（候補：" + C.join("・") + "）。市場の数字だけでなく、手続きの重さ・値段の位置・強みとの合い方・会社の望みで選ぶ。望んでいる国を後回しにする時は、理由をはっきり書く。drop に残りの国と理由。\n・plan は、pick の国ごとに、買う人・立ち位置・伝える一言・最初の売り先の形。\n・per は、1社あたりの年間の取引額（万円）。材料にあればその数、無ければ値段と最小注文数から控えめに置き、perFrom に理由。target は海外売上の目標（万円。材料に無ければ 0）。\n・ladder は、pick の国ごとに、値段の積み上げの前提。fob は1点あたりの日本の港で渡す値段（円。材料にある値段をそのまま。国内の値段しか無い時はその数を使い、fobFrom に「国内の値段を仮に使用」と書く。値段がまったく無い時は 0）。ship・duty・imp・whole・ret・vat は、上乗せの割合（%）。duty と vat は台帳の値、ほかは台帳にあればその値、無ければこの分類で控えめな割合を置き、from に「仮の置き方：…」と書く。会社向けの商品で卸や小売を通らない時は whole と ret を 0 にする。cur と fx は現地のお金と1単位の円（台帳の値。無ければ 0）。cmp は、台帳にある競合の売値（同じ容量にそろう物だけ）。\n・gate は、進む前に越えないといけない条件と、越えたと言える状態（3〜5件）。\n・open は、まだ分かっていない事と聞く先。" + LG, text: [mat0, "骨子を決めてください。"], schema: SC_FRAME, effort: "high", max: 12000, run: R })).json);
    fr.pick = (fr.pick || []).map((x) => Object.assign({}, x, { c: canon(x.c) })).filter((x) => C.indexOf(x.c) >= 0).slice(0, 3); if (!fr.pick.length) fr.pick = [{ c: C[0], why: core.cands[0].why, src: [] }]; fr.ladder = (fr.ladder || []).map((x) => Object.assign({}, x, { c: canon(x.c) }));
    const K = F.calc(T, fr), warn = []; (fr.ladder || []).forEach((x) => { if (x.fob > 0 && N.numGate(String(Math.round(x.fob)) + "円", fp).length) { x.guess = 1; warn.push({ id: "s11", t: M(`${x.c}の値段の積み上げは、材料に無い値段（${x.fob}円）を仮に使っています`, `The price build-up for ${x.c} uses an assumed price (¥${x.fob})`, `${x.c}的价格测算使用了假设价格（${x.fob}日元）`, `El cálculo para ${x.c} usa un precio supuesto (¥${x.fob})`) }); } });
    R.step("frame", "ok", fr.pick.map((x) => x.c).join(" → "));
    const mat = mat0 + "\n\n" + N.fence("骨子", JSON.stringify({ thesis: fr.thesis, 国の順番: fr.pick, 後回し: fr.drop, 国ごとの出し方: fr.plan, 越える条件: fr.gate, 主役の商品: core.hero, 論点: core.issues, まだ分からない事: fr.open })) + "\n\n" + N.fence("計算（プログラムが計算した値。番号 K）", K.txt || "値段の材料が無いため、計算していません"), sysW = F.SYS("ここでは、輸出の戦略提案の資料を書きます。") + "\n" + TO(to) + LG, PL = PLAN(C), pool = fp.concat(A.map((x) => x.v + " " + (x.q || "") + " " + (x.ttl || "")), K.L, [JSON.stringify(fr.ladder || []), String(fr.per || ""), JSON.stringify((core.cands || []).length), ft]), has = (s) => (s[0] === "F" ? !!B[s] || app.some((x) => x.id === s) : s[0] === "D" ? O.L.some((x) => x.id === s) : +s.slice(1) >= 1 && +s.slice(1) <= K.L.length);
    R.step("write", "on"); const wr = await R.each("write", PL, sig2 + hash(K.txt), (x) => x.k, async (x) => (await N.ask({ k: "ページを書く " + x.p[0][0] + "〜" + x.p[x.p.length - 1][0], sys: sysW + "\n" + PRULE, text: [mat, "次のページを、この順番で全部書いてください。\n" + x.p.map((q) => "〔" + q[0] + "〕" + q[1]).join("\n")], schema: SC_PG, effort: "high", max: 16000, run: R })).json);
    const wb = wr.filter((x) => !x.ok); if (wb.length) throw wb[0].e; const P = []; PL.forEach((g, i) => g.p.forEach((q) => { const y = (wr[i].v.pages || []).find((z) => z.id === q[0]); P.push(F.fixPg(y || { id: q[0], t: "", b: [], tr: [], th: [], src: [] }, q[0], has)); })); R.step("write", "ok", P.length + "");
    const need = { s05: 1, s08: 1, s10: 1, s12: 1 }; C.forEach((c, i) => { need["m" + (i + 1)] = 1; }); R.step("chk", "on"); const x = { pool, by: F.byId(b), need, avoid, has, mat, sys: sysW, sig: sig2, tell: (k, n) => { R.step("chk", "on", M(`${k + 1}回目：直すページ ${n}`, `Round ${k + 1}: ${n} pages to fix`, `第${k + 1}轮：待改 ${n} 页`, `Ronda ${k + 1}: ${n} páginas`)); if (n) R.step("fix", "on"); } };
    const g = await F.polish(R, P, x); R.step("chk", "ok"); R.step("fix", g.stop.length ? "ng" : "ok");
    // 候補の会社：公式サイトが台帳にある名前だけ
    const cl = P.find((p) => p.id === "s10"); if (cl && cl.tr.length) { const nm = A.filter((y) => /候補企業/.test(y.k)).map((y) => N.squash(y.v + " " + y.ttl + " " + y.org + " " + (y.q || ""))); const keep = cl.tr.filter((r) => { const k = N.squash(String(r[0]).split(/[（(]/)[0]); return k.length >= 2 && nm.some((z) => z.indexOf(k) >= 0); }); if (keep.length !== cl.tr.length) { warn.push({ id: "s10", t: M(`公式サイトで確かめられない会社 ${cl.tr.length - keep.length}社を外しました`, `Removed ${cl.tr.length - keep.length} companies not confirmed on an official site`, `已删除 ${cl.tr.length - keep.length} 家未能在官网确认的公司`, `Se quitaron ${cl.tr.length - keep.length} empresas no confirmadas`) }); cl.tr = keep; if (!keep.length) { cl.kind = "bul"; cl.b = [M("公式サイトで確かめられた会社は、まだありません。バイヤー開拓の画面で探し、確かめてから入れます。", "No company has been confirmed on its official site yet.", "尚无在官网确认的公司。", "Aún no hay empresas confirmadas en su sitio oficial.")]; } } }
    if (bad.length) warn.push({ id: "", t: M(`調べきれなかった項目が ${bad.length}件あります。もう一度作ると、そこから調べ直します`, `${bad.length} topics could not be finished`, `有 ${bad.length} 项未查完`, `${bad.length} temas sin terminar`) });
    b.strat = { at: Date.now(), d: N.today(), sig: O.sig, lang: F.lang(), to, thesis: S(fr.thesis, 240), cands: C, pick: fr.pick.map((y) => ({ c: y.c, why: S(y.why, 240) })), hero: S(core.hero && core.hero.name, 80), hs: S(wd.hs, 20), pages: P, calc: K.L, open: (fr.open || []).map((y) => ({ t: S(y.t, 160), who: S(y.who, 80) })).concat(no.map((y) => ({ t: S([y.c, y.k].filter(Boolean).join("・") + "：" + y.v, 180), who: S(y.who, 80) }))).slice(0, 24), gates: (fr.gate || []).slice(0, 6).map((y) => ({ t: S(y.t, 120), ok: S(y.ok, 120) })), n: { all: app.length + L.length, ok: use.length, drop: L.filter((y) => y.st === "X").length, found: x.found || 0 }, gate: { stop: g.stop, warn: warn.concat(g.warn) } };
    F.prune(b, "strat"); return b.strat;
  };
  /* 使わなかった台帳を片づける */
  F.prune = function (b, by) { try { const u = {}; [b.strat, b.reg, b.deck].forEach((o) => (JSON.stringify(o || "").match(/F\d+/g) || []).forEach((k) => { u[k] = 1; })); const D = N.led(b); D.L = D.L.filter((x) => x.by !== by || u[x.id]); } catch (e) { F.e("prune", e); } };
  /* 資料の最後に付ける、出典の一覧 */
  F.srcList = function (b, ids) { const B = F.byId(b), o = [], seen = {}; ids.forEach((i) => { const x = B[i]; if (!x) return; const k = N.canonU(x.url) + "|" + x.org; if (seen[k]) { seen[k].n.push(x.id); return; } const y = { n: [x.id], org: x.org, ttl: x.ttl, url: x.url, at: x.at, st: x.st, g: x.g }; seen[k] = y; o.push(y); }); return o; };
})();
