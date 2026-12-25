/* uat1224 ai（12/24 版 UAT〔48パターン × 2版＝96セッション〕の直し・両版に共通の AI商社マンの動き）。画面の動きは u_ui.js。
   今までの層のファイル・関数の中身は書き換えない（いちばん外側から足すだけ）。頼む AI・頼みの文・出力の上限（10,400）は変えない。
   ・fast   ＝両版：HS コードの質問だけ、90秒たっても AI の答えに入れ替わらない（①16・②6 セッション）
        原因：相談の頼みは考える量が「high」（22.03 ai）。登録の番号を答えるだけの質問でも、長く考えてから書き始める
        直し：いまの商品の HS を聞く質問（登録の番号がある時）だけ、考える量を軽くする（番号を聞くだけ＝low／国や関税も聞く＝medium）。ほかの質問は high のまま
        「HS と関税を教えて」のように2つ以上聞く質問は、問いごとに順番に AI に聞いてから、まとめをもう1回頼む（21.70）。画面に出るまとめは high のまま、途中の問いだけ軽くする。
        先に出す登録データの答えまで、問いごとに AI を待っていた → AI を待たずに登録データで答える
   ・wait   ＝両版：入れ替え待ちが分かりにくい → 頭の1行を「AI が答えを作っています。届いたら、ここを入れ替えます」にし、待っている間だけ経過（0:23）を出す
   ・p1     ＝両版：「はじめて輸出します。…」で始まる質問は、何を聞いても STEP の案内だけで終わる（AI に頼んでいない）
        原因：22.19 aiq・21.92 e の「何から始めれば」の早い答えが、「はじめて…輸出」だけでも当たる
        直し：聞いていることが別にある時（リスク・費用・代金・国・書類など）は、普通の質問と同じ流れ（登録データの答え → AI の答え）に。
              「何から始めれば」だけの時は、STEP の答えを今まで通りすぐ（約1秒）出し、AI にも頼んで入れ替える
   ・send   ＝両版：登録データの答えを先に出すと、組み立て中だった AI への頼みまで止まり「AI につながらなかった」になる（定型の質問・［登録データで先に答える］を押した時）
        原因：登録データで答えている間は、その質問の文を含む頼みを全部止める（22.16 aiw）。1問目は頼みの組み立てに数秒かかるので、本物の頼みも当たる
        直し：頼みを送り終わるまで（長くて6秒）、登録データの答えを作り始めない
        2つ以上聞く質問は、問いごとに頼むので「頼んだ」の印が付かず、登録データの答えの後に届いた AI の答えが捨てられることがあった → 問いの1つに AI が答えたら印を付ける。
        AI が全部の問いを断った時の答えは登録データだけなので、ふつうの質問と同じ「登録データから（理由）」の札を付ける（札が無く、AI の答えとして出ていた）
   ・better ＝両版：登録データの答えの底上げ（次に何を・準備・関税いくら・代金の回収・費用・期間・輸出できない国・用語）。登録データと画面にある事だけで答える（数や文は作らない）
        登録データに答えが無く、AI の答えを待っている間は、おわびの代わりに「登録データには、この質問に合う答えがありません」の1行だけ（AI も答えられなければ元の文に戻す）
   ・rohs   ＝①：RoHS・REACH の質問を「HS コード」の質問と読み違える（「RoHS」の「HS」に当たる） → 登録の「環境規制対応」の行で答える
   ・dwfail ＝②：「次にやること」の質問窓で「答えられませんでした」のまま、届いた AI の答えも捨てられる
        原因：登録データの答えを 3.5秒で打ち切り、そこで「答えられませんでした」に決めてしまう（22.20 aiw）
        直し：打ち切りを延ばし、AI がまだ答えている間は「待っています」にする。登録データで作っている間に届いた AI の答えも使う（AI が本当に断った時は今まで通り）
   ・cnt    ＝No.830：質問窓の質問は、答えが出た後に数えるので「このログインで n回」が遅れる → 送った時から数に入れる（控えの数え方〔同じ質問は10分以内なら1回〕は変えない）
   ・ship   ＝両版：前提の行は運賃だけ（¥7,400）、答えは THC・書類込みの合計（¥21,400）で、食い違って見える → 前提の行に合計も書く。
        送料の質問では、合計の行と「3万円」の書き方にも、前提とちがう数の札（22.16 と同じ「（別の計算）」）を付ける
   ・road   ＝No.829：AI商社マンの答えの中の「STEP 02 展開国：いまここ・0%」→ 画面（u_ui の zero）と同じ「0/2項目」。AI への頼みの中の「0%」も同じに
   切り替え：読み込む前に window.U24AI = false で入れない。U24AI.sw = false で全部外れる・U24AI.opt.<名前> = false で1つずつ外れる。最後のエラーは U24AI.err。 */
(() => {
  "use strict";
  const W = window, DOC = document;
  if (W.U24AI === false) return;
  const V = (W.U24AI = W.U24AI && typeof W.U24AI === "object" ? W.U24AI : {});
  if (V.__l) return;
  V.__l = 1; V.ver = "uat1224 ai";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ fast: true, wait: true, p1: true, better: true, rohs: true, dwfail: true, send: true, cnt: true, ship: true, road: true }, V.opt || {});
  V.cfg = Object.assign({ hsPlain: "low", hs: "medium", part: "medium", room: 8000, startMs: 1200, sendMs: 6000, offMs: 12000, tick: 1000, maxMs: 600000 }, V.cfg || {});
  V.err = null; V.errs = []; V.n = {};
  const err = (w, e) => { V.err = w + "：" + String((e && e.message) || e).slice(0, 200); V.errs.push(V.err); if (V.errs.length > 20) V.errs.shift(); };
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  const langI = () => { try { const s = DOC.getElementById("lang"), v = String((s && s.value) || DOC.documentElement.lang || "ja"); return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = (...a) => a[langI()] || a[0];
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : ""));
  const G = (k) => (typeof W[k] === "function" ? W[k] : null);
  const NK = (s) => { try { return String(s == null ? "" : s).normalize("NFKC"); } catch (e) { return String(s == null ? "" : s); } };
  const norm = (q) => String(q == null ? "" : q).replace(/\s+/g, " ").trim().toLowerCase();
  const txt = (h) => { try { const d = DOC.createElement("template"); d.innerHTML = String(h == null ? "" : h); return (d.content.textContent || "").replace(/\s+/g, " ").trim(); } catch (e) { return String(h || "").replace(/<[^>]*>/g, " "); } };
  const thenMap = (r, f) => { const g = (x) => { try { return f(x); } catch (e) { err("map", e); return x; } }; return r && typeof r.then === "function" ? r.then(g) : g(r); };
  const copyMarks = (a, b) => { try { Object.keys(a).forEach((k) => { if (!(k in b)) b[k] = a[k]; }); } catch (e) { /* 写せない印 */ } };
  const D0 = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const A92 = () => { try { return typeof V92AI !== "undefined" && V92AI ? V92AI : W.V92AI || null; } catch (e) { return W.V92AI || null; } }; // eslint-disable-line no-undef
  const AW = () => W.V119AIW || null; // AI商社マンの画面（会話の欄）の控え
  const DW = () => (W.V120AIW && W.V120AIW.dw) || null; // 右の質問窓の控え
  const known = () => { try { const a = AW(); return a && typeof a.known === "function" ? String(a.known() || "") : ""; } catch (e) { return ""; } };
  const aiUp = () => { try { return typeof W.ppReady === "function" && !!W.ppReady() && !known(); } catch (e) { return false; } };
  const clock = (ms) => { const s = Math.max(0, Math.floor((ms || 0) / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const Tf = (s) => { try { const f = G("T"); return f ? f(s) : s; } catch (e) { return s; } };

  /* ════════════ 質問の種類 ════════════ */
  const RE_ROHS = (q) => /ro\s?hs/i.test(q) || /\bREACH\b/.test(q) || /REACH\s?(規則|規制|登録|対応|適合)/i.test(q) || /SVHC|PFAS|有害物質/i.test(q);
  V.isRohs = (q) => RE_ROHS(NK(q));
  const HSRE0 = /(^|[^a-zA-Z])HS\s*(?:コード|code|番号|编码|編碼)?|関税番号|税番|品目分類|統計品目番号|c[oó]digo\s*HS/i;
  const isHs = (q) => { const s = NK(q).replace(/ro\s?hs/gi, ""); return HSRE0.test(s); };
  // 国の名前（質問の国を読む表は 21.92 のもの）
  const ctysOf = (q) => { try { return typeof W.v92aiCtys === "function" ? W.v92aiCtys(q) || [] : []; } catch (e) { return []; } };

  /* ════════════ 利用者が今送った質問か（会話の欄＝chat・右の質問窓＝dw）。ほかの層が中で呼ぶ brain は "" ════════════ */
  const seen = typeof WeakSet === "function" ? new WeakSet() : { has: () => false, add: () => {} };
  function srcOf(raw) {
    if (!raw) return "";
    const A = A92();
    const off = (() => { try { return !!(A && A.offQ && A.offQ.has(raw)); } catch (e) { return false; } })();
    if (off) return "";
    try {
      const d = DW(), pd = d && d.pend, lim = (W.V120AIW.cfg && W.V120AIW.cfg.pendMs) || 400;
      if (pd && Date.now() - pd.at < lim && pd.bb && pd.bb.isConnected && pd.bb.closest && pd.bb.closest("#dwchat")) return "dw";
    } catch (e) { /* 次へ */ }
    try { const c = A && A.chat; if (c && c.q && c.q === raw && !seen.has(c)) { seen.add(c); return "chat"; } } catch (e) { /* 次へ */ }
    return "";
  }

  /* ════════════ send：利用者の質問ごとに、AI への頼みを送り終わったかを控える ════════════ */
  const ASK = (V.asks = []); // { q0, at, llm（組み立て中・返事待ちの頼みの数）, sent, over, w（待っている人） }
  const askNew = (q0) => { const S = { q0, at: Date.now(), llm: 0, sent: 0, over: 0, ok: 0, ng: 0, w: [] }; ASK.push(S); if (ASK.length > 12) ASK.shift(); return S; };
  const splitOf = (q) => { try { const f = G("v70mktSplit"), P = f ? f(q) : null; return Array.isArray(P) && P.length >= 2 ? P.map((x) => String(x).trim()) : null; } catch (e) { return null; } }; // 2つ以上聞く質問の分け方（21.70・22.26）
  const wake = (S) => { const L = S.w; S.w = []; L.forEach((f) => { try { f(); } catch (e) { err("wake", e); } }); };
  const askOf = (q) => { const k = norm(q); for (let i = ASK.length - 1; i >= 0; i--) if (norm(ASK[i].q0) === k) return ASK[i]; return null; };
  // 送り終わる・終わる・長くて sendMs（質問から）まで待つ
  function sentOrOver(S) {
    const left = V.cfg.sendMs - (Date.now() - S.at);
    if (S.sent || S.over || left <= 0 || known()) return null; // AI が使えないと分かっている時は、頼みを待たない
    cnt("sendWait");
    return new Promise((res) => { const t = setTimeout(res, left); S.w.push(() => { clearTimeout(t); res(); }); });
  }
  // 2つ以上聞く質問は、問いごとに AI に頼む（頼みの文に質問の全部が入らない）ので、会話の控え（22.19 aiw）に「頼んだ」の印が付かないことがある
  // → 印が無いと、登録データの答えを先に出した後に届いた AI の答えが捨てられる。問いの1つに AI が答えた時に、印を付ける
  // S.ok・S.ng＝その質問のために AI が答えた数・断った数（登録データで答える間の「頼まない」は数えない）
  const partOf = (q) => { const p = q.split("\n")[0].trim(); for (let i = ASK.length - 1; p && i >= 0; i--) { const x = ASK[i]; if (x.parts && (x.parts.indexOf(p) >= 0 || q.indexOf(x.q0) >= 0)) return x; } return null; };
  function partOk(S) {
    S.ok++;
    try { const a = AW(), k = norm(S.q0); if (a && Array.isArray(a.L)) a.L.forEach((e) => { if (e.k === k && !e.asked && !e.aiEnd && (e.st === "wait" || e.st === "altwait")) { e.asked = Date.now(); cnt("partAsked"); } }); } catch (e) { err("partOk", e); }
  }
  const partNg = (S, e) => { if (!(e && e.v92off) && !/V92AI_OFF/.test(String((e && e.message) || e))) S.ng++; };
  if (typeof W.llmAsk === "function" && !W.llmAsk.__u24ai) {
    const la0 = W.llmAsk;
    const g = function (q, maxTok, opts) {
      let S = null;
      try { const o = opts || {}; if (on("send") && ASK.length && typeof q === "string" && !o.bg) for (let i = ASK.length - 1; i >= 0 && !S; i--) { const x = ASK[i]; if (!x.sent && !x.over && (q.indexOf(x.q0) >= 0 || (x.parts && x.parts.indexOf(q.split("\n")[0].trim()) >= 0)) && !(A92() && A92().offQ && A92().offQ.has(x.q0))) S = x; } } catch (e) { err("llm", e); }
      const r = la0.apply(this, arguments);
      try { const P = on() && typeof q === "string" ? partOf(q) : null; if (P && r && typeof r.then === "function") r.then(() => partOk(P), (e) => partNg(P, e)); } catch (e) { err("part", e); }
      if (S && r && typeof r.then === "function") { S.llm++; const end = () => { if (S.llm <= 0 && !S.over) { S.over = Date.now(); wake(S); } }; r.then(() => { S.llm--; setTimeout(end, 400); }, () => { S.llm--; if (!S.parts) end(); else setTimeout(end, 400); }); } // 送らずに断られた時（上限など）は、すぐ終わりにする
      return r;
    };
    copyMarks(la0, g); g.__u24ai = 1;
    try { llmAsk = g; } catch (e) { /* 下で入れる */ } // eslint-disable-line no-global-assign, no-undef
    if (W.llmAsk !== g) W.llmAsk = g;
  }

  /* ════════════ p1：「はじめて…輸出」の質問で、聞いていることが別にあるか ════════════ */
  const RE_START = /何から(始|はじ|やれ|すれ|手を)|なにから(始|はじ)|(はじめて|初めて).{0,6}輸出|最初に(何|なに)|どこから(始|はじ)|where (do|should) i (start|begin)|how (do|should) i (start|begin)|get(ting)? started/i; // 22.19 aiq・21.92 e と同じ
  const RE_ASKST = /何から(始|はじ|やれ|すれ|手を)|なにから(始|はじ)|最初に(何|なに)|どこから(始|はじ)|まず(は)?(何|なに)|where (do|should) i (start|begin)|how (do|should) i (start|begin)|get(ting)? started/i;
  const RE_TOPIC = /リスク|危険|危ない|不安|心配|トラブル|失敗|費用|コスト|いくら|料金|代金|回収|支払|入金|決済|期間|日数|何日|何か月|何ヶ月|どのくらい|どれくらい|いつ|準備|必要|要(る|り|ります)|書類|規制|認証|許可|関税|税|HS|送料|運賃|物流|輸送|梱包|保険|為替|契約|見積|価格|値段|単価|利益|儲|もうか|国|市場|どこ(で|に|へ)|売れ|売る|需要|バイヤー|買い手|取引先|相手|探|見つけ|英語|言葉|言語|翻訳|最小|ロット|MOQ|サンプル|見本|個人|会社|法人|資格|免許|違い|とは|って何|強み|できますか|大丈夫|RoHS|REACH|risk|cost|price|pay|document|regulat|tax|duty|ship|freight|countr|market|buyer|sell|language|english|how long|prepare|insur|profit/i;
  const RE_STRONG = /書類|規制|認証|許可|関税|HS|送料|運賃|費用|コスト|いくら|代金|支払|回収|国|市場|バイヤー|買い手|価格|リスク|risk|cost|document|regulat|tariff|dut(y|ies)|freight|countr|market|buyer/i;
  const strip1 = (s) => String(s).replace(/(はじめて|初めて)(の|で)?.{0,6}?輸出(する|します|です|しようと思っています|したい)?(の)?(ですが|なのですが|のですが|ので|場合(は|、)?|にあたって|に|を|の|で)?[、,\s]*/g, "");
  // "start"＝何から始めれば（だけ）／"topic"＝聞いていることが別にある／""＝早い答えに当たらない質問
  function startKind(raw) {
    const q = String(raw || "");
    if (!q || q.length > 60 || !RE_START.test(q)) return "";
    const P = q.split(/[。．？?！!\n]+/).map((s) => s.trim()).filter((s) => s && !/^(こんにちは|はじめまして|よろしく|お願いします)/.test(s));
    const start = P.some((s) => RE_ASKST.test(s));
    const isQ = (s) => /(か|の|たい(です)?|ください|下さい|方法|は)$/.test(s) || /教え|知りたい|どう|(わか|分か|判)(ら|りま)|不明|困っ|迷っ|what|which|how|when/i.test(s);
    const topic = P.some((s) => { if (RE_ASKST.test(s)) return RE_STRONG.test(s.replace(RE_ASKST, "")); const t = strip1(s); return t.length >= 2 && RE_TOPIC.test(t) && isQ(t); });
    return topic ? "topic" : "start";
  }
  V.startKind = startKind;
  const kindReg = (q) => { try { const A = W.V119AIQ; return A && typeof A.kind === "function" ? A.kind(q) : ""; } catch (e) { return ""; } };

  /* ════════════ fast：いまの商品の HS を聞く質問だけ、考える量を軽く ════════════ */
  function hsEffort(raw) {
    try {
      if (!isHs(raw)) return "";
      const d = D0(); if (!d || !String(d.hs || "").trim()) return "";
      let s = NK(raw);
      if (RE_ROHS(s)) return "";
      // 商品の名前（全部・区切った部分）は外す
      const nm = [d.item, d.itemEn, d.sku].map((x) => NK(x || "")).filter((x) => x.length >= 2);
      nm.concat(...nm.map((x) => x.split(/[\s　()（）・／/]+/).filter((y) => y.length >= 2))).sort((a, b) => b.length - a.length).forEach((x) => { s = s.split(x).join(" "); });
      s = s.replace(/この|その|当社の|自社の|弊社の|うちの|登録(されている|されてる|済みの|した|の)?|商品|製品|品物|もの|HS|コード|code|番号|品目|税番|関税番号|統計|分類|なんですか|何ですか|なに|なん|何番|何|番|です|ます|でしょう|教え|おしえ|くださ|下さ|知り|たい|調べ|いくつ|どれ|どの|どう|what'?s?|which|\b(is|the|of|this|product|my|our|for|tell|me|please)\b/gi, "").replace(/[\s　、。？?！!「」『』【】:：・,.をはがのにでともかて]/g, "");
      if (s.length <= 1) return V.cfg.hsPlain;
      ctysOf(s).forEach((c) => { s = s.split(c).join(""); });
      s = s.replace(/米国|英国|EU|関税|税率|率|理由|なぜ|どうして|根拠|確認|確かめ|方法|桁|違い|違う|輸出|輸入|場合|する|とき|時|向け|へ|国|ごと|各|詳し|くわし|簡単|わかりやす|正しい|合って|判断|決ま|仕組み|意味|見つけ|いくら|る|く|れ|い|し|ら/g, "");
      return s.length <= 2 ? V.cfg.hs : "";
    } catch (e) { err("hsEffort", e); return ""; }
  }
  V.hsEffort = hsEffort;
  // AI への頼みの中身：fast（考える量）と road（7つのステップの「0%」）。中身が変わる時だけ新しい init を返す
  const ROADH = "【いまの状態（画面の7つのステップと同じ";
  function bodyFix(url, init) {
    if (!on() || !init || typeof init.body !== "string" || init.body.charAt(0) !== "{") return null;
    const isA = /api\.anthropic\.com\/v1\/messages/.test(url);
    if (!isA && !/api\.openai\.com\/|generativelanguage\.googleapis\.com\//.test(url)) return null;
    let body = init.body, ch = false;
    // どの質問の頼みか：いちばん後ろの利用者の文に、質問の全部（main）か、2つ以上聞く質問の1つ（part）が入っている
    const t = Date.now(), J = (x) => JSON.stringify(x).slice(1, -1);
    const live = ASK.filter((x) => t - x.at < V.cfg.maxMs);
    let S = live.filter((x) => body.indexOf(J(x.q0)) >= 0).pop() || null, part = "", b = null;
    // 問いの1つの頼みには、質問の全部が入らない。会話の履歴に前の質問が入っているので、それより新しい質問の問いかを先に見る
    const newer = (x) => x.parts && (!S || x.at > S.at);
    if (isA && live.some(newer)) {
      b = JSON.parse(body);
      const u1 = lastUser(b).split("\n")[0].trim(), X = u1.length >= 2 && u1.length <= 80 ? live.filter((x) => newer(x) && x.parts.indexOf(u1) >= 0).pop() : null;
      if (X) { S = X; part = u1; }
    }
    if (S && !S.sent) { S.sent = t; wake(S); }
    if (on("road") && body.indexOf(ROADH) >= 0) {
      const S7 = steps7();
      const b2 = body.replace(/(\d{2}) ([^\s／（）\\"]{1,14}) 0%（/g, (m, no, nm) => { const x = S7[+no - 1]; if (!x || !(x.m > 0)) return m; return no + " " + nm + " 0/" + x.m + "項目（"; });
      if (b2 !== body) { body = b2; b = null; ch = true; cnt("roadAsk"); }
    }
    const ef = !isA || !on("fast") || !S ? "" : part ? hsEffort(part) || V.cfg.part : S.ef;
    if (ef) {
      b = b || JSON.parse(body);
      const tb = (() => { try { return !!V103AI_CFG.effort[String(b.model || "")]; } catch (e) { return false; } })(); // eslint-disable-line no-undef
      const mt = +b.max_tokens || 0, oc = b.output_config && typeof b.output_config === "object" ? b.output_config : null;
      // 相談の頼み（1500 以上＝22.03 が high にするもの）だけ。道具（Web 検索）付き・考える量が決まっているものは触らない
      if (tb && mt >= 1500 && (part || lastUser(b).indexOf(S.q0) >= 0) && !(oc && oc.effort) && !(Array.isArray(b.tools) && b.tools.length)) {
        b.output_config = Object.assign({}, oc || {}, { effort: ef });
        b.max_tokens = Math.min(16000, mt + V.cfg.room); // 22.03 が high に足す余裕と同じ＝上限は今まで通り
        body = JSON.stringify(b); ch = true; cnt("fast_" + ef + (part ? "_part" : ""));
        V.lastFast = { q0: (part || S.q0).slice(0, 60), ef, max: b.max_tokens, at: t };
      }
    }
    return ch ? Object.assign({}, init, { body }) : null;
  }
  // いちばん後ろの利用者の文（文字だけ）
  function lastUser(b) {
    const m = Array.isArray(b.messages) ? b.messages[b.messages.length - 1] : null; if (!m || m.role !== "user") return "";
    return typeof m.content === "string" ? m.content : Array.isArray(m.content) ? m.content.map((x) => (x && typeof x.text === "string" ? x.text : "")).join("\n") : "";
  }
  V.bodyFix = bodyFix;
  if (typeof W.fetch === "function" && !W.fetch.__u24ai) {
    const f0 = W.fetch;
    const g = function (u, init) {
      try { const i2 = bodyFix(String((u && u.url) || u || ""), init); if (i2) return f0.call(this, u, i2); } catch (e) { err("fetch", e); }
      return f0.apply(this, arguments);
    };
    copyMarks(f0, g); g.__u24ai = 1;
    W.fetch = g;
  }

  /* ════════════ road：7つのステップの「0%」を、画面と同じ「0/2項目」に（①の STEP 02 は、画面〔22.26〕と同じ「未確定」） ════════════ */
  function steps7() { try { const J = W.V119JNY; const S = J && typeof J.state === "function" ? J.state() : null; return (S && S.steps) || []; } catch (e) { return []; } }
  const undecided = () => { try { const T = W.V126TPRIO; return !!(T && T !== false && T.sw !== false); } catch (e) { return false; } };
  function wrapLines() {
    try {
      const J = W.V119JNY; if (!J || typeof J.lines !== "function" || J.lines.__u24ai) return;
      const l0 = J.lines;
      const g = function () {
        const L = l0.apply(this, arguments);
        try {
          if (!on("road") || !Array.isArray(L) || !L.some((x) => x && x.pct === 0)) return L;
          const S = steps7();
          return L.map((x) => {
            const s = x && S[x.no - 1];
            if (!x || x.pct !== 0 || !s || !(s.m > 0)) return x;
            const w = x.no === 2 && undecided() ? M("未確定", "Not set", "未确定", "Sin definir") : F(M("0/{m}項目", "0/{m} items", "0/{m} 项", "0/{m} datos"), { m: s.m });
            cnt("roadLine");
            return Object.assign({}, x, { pct: null, text: String(x.text || "").replace(/0%\s*$/, w) });
          });
        } catch (e) { err("lines", e); return L; }
      };
      copyMarks(l0, g); g.__u24ai = 1;
      J.lines = g;
    } catch (e) { err("wrapLines", e); }
  }
  wrapLines();

  /* ════════════ better・rohs：登録データの答え（21.92 v92aiOffline）のいちばん外 ════════════ */
  const isNo = (x) => { if (!x || typeof x !== "object") return true; const t = txt(x.a); return !t || /その質問には答えられませんでした|couldn['’]?t answer (that|this)|could not answer (that|this)/i.test(t.slice(0, 160)) || /該当する情報が見つかりませんでした/.test(String(x.c || "")); };
  const ketsu = (h) => `<div class="v119aiq-k" data-v119aiq="ketsu"><p><b>${E(M("結論", "Answer", "结论", "Conclusión"))}</b>${E(M("：", ": ", "：", ": "))}${h}</p></div>`;
  const ul = (L) => (L.length ? `<ul class="u24-ul">${L.map((x) => `<li>${x}</li>`).join("")}</ul>` : "");
  const CN = (c) => { try { const i = langI(); return i && typeof I18N !== "undefined" && I18N && I18N.dict ? String(I18N.dict[["", "en", "zh", "es"][i]][c] || c) : c; } catch (e) { return c; } }; // 国の名前（アプリの訳の辞書） // eslint-disable-line no-undef
  const DY = (s) => (langI() ? String(s).replace(/前払い?/g, M("", "advance ", "预付 ", "anticipo ")).replace(/(\d+)\s*日/g, M("", "$1 days", "$1天", "$1 días")) : s);
  const SEP = () => M("・", ", ", "、", ", ");
  const btnReg = (c) => `<button type="button" class="btn" data-act="v119aiq.reg" data-arg="${E(c)}">${E(F(M("「規制を調べる」で{c}を開く", "Open {c} in Regulations", "在“调查法规”中打开{c}", "Abrir {c} en Normativa"), { c: CN(c) }))}</button>`;
  const glo = (k) => { try { return typeof GL !== "undefined" && GL && GL[k] ? String(GL[k]) : ""; } catch (e) { return ""; } }; // eslint-disable-line no-undef
  // 用語の説明（日本語はアプリの用語集の文。ほかの言葉は同じ意味の短い文）
  const GLX = {
    "T/T": () => (langI() ? M("", "telegraphic transfer: money sent from bank to bank, the most common way to pay.", "电汇。银行之间汇款，是最常用的结算方式。", "transferencia bancaria: la forma de pago más habitual.") : glo("T/T")),
    "L/C": () => (langI() ? M("", "letter of credit: a bank guarantees the payment. Used when you are unsure about a first-time buyer.", "信用证。由银行保证付款，对首次交易的对方不放心时使用。", "carta de crédito: un banco garantiza el pago. Se usa en una primera operación con dudas.") : glo("L/C")),
    RoHS: () => (langI() ? M("", "an EU rule that bans hazardous substances in electrical and electronic products (10 substances such as lead and mercury).", "欧盟限制在电子电气产品中使用有害物质的规则（铅、汞等10种物质）。", "norma de la UE que prohíbe sustancias peligrosas en productos eléctricos y electrónicos (10 sustancias, como plomo y mercurio).") : glo("RoHS")),
    REACH: () => (langI() ? M("", "the EU chemicals regulation. Buyers ask you to confirm that no high-concern substances (SVHC) are included.", "欧盟的化学品法规。需要确认不含高关注物质（SVHC）。", "reglamento químico de la UE. Se pide confirmar que no hay sustancias muy preocupantes (SVHC).") : glo("REACH")),
  };
  const regRow = (c) => { try { const A = W.V119AIQ; return A && typeof A.rowOf === "function" ? A.rowOf(c) : null; } catch (e) { return null; } };
  const premC = () => { try { const A = W.V119AIQ; return A && typeof A.premCty === "function" ? A.premCty() : ""; } catch (e) { return ""; } };
  const premP = (q) => { try { const A = W.V117AIQ; return A && typeof A.premise === "function" ? A.premise(q) : null; } catch (e) { return null; } };
  const yen = (n) => "¥" + Math.round(+n || 0).toLocaleString("en-US");

  function nextAns(q) { try { const A = W.V119AIQ; return A && typeof A.ansStart === "function" ? A.ansStart(q) : null; } catch (e) { err("next", e); return null; } }
  // 関税：規制の表の率（「規制を調べる」の画面と同じ）＋ほかの税（22.17 の表）＋ほかの登録の国
  function dutyAns(q) {
    const cs = ctysOf(q); const c = cs[0] || premC(); if (!c) return null;
    // 進出希望国に無い国は、前の版の答え（まだ調べていない事と、調べ方の手順）のままにする
    if (cs.length && !((D0() || {}).regs || {})[c]) return null;
    const R = regRow(c); const r = R && String(R.duty || "").trim(); if (!r || /^要確認$/.test(r)) return null;
    const L = [];
    const P = premP(q), du = P && P.per && P.per[0] && P.per[0].c === c ? P.per[0].duty : null;
    if (du && !du.ng) {
      const o = (du.items || []).filter((i) => i && !/関税/.test(i.nm));
      if (o.length) L.push(E(M("ほかに輸入の時にかかる税：", "Other import taxes: ", "进口时的其他税：", "Otros impuestos de importación: ") + o.map((i) => i.nm + " " + i.rate + "%" + (i.ref ? M("（参考値）", " (reference)", "（参考值）", " (referencia)") : "")).join(SEP())));
      if ((du.unk || []).length) L.push(E(M("要確認の税：", "To be confirmed: ", "待确认的税：", "Por confirmar: ") + du.unk.join(SEP())));
    }
    const d = D0() || {};
    const oth = cs.length ? [] : Object.keys(d.regs || {}).filter((x) => x !== c).map((x) => { const y = regRow(x); return y && y.duty ? CN(x) + " " + y.duty : ""; }).filter(Boolean).slice(0, 6);
    if (oth.length) L.push(E(M("ほかの登録の国：", "Other registered countries: ", "其他已登记的国家：", "Otros países registrados: ") + oth.join("／")));
    cs.slice(1, 4).forEach((x) => { const y = regRow(x); if (y && y.duty) L.push(E(CN(x) + M("：", ": ", "：", ": ") + y.duty)); });
    return { a: ketsu(F(E(M("{c}へ出すときの関税は {r} です。", "Import duty for {c}: {r}.", "出口到{c}的关税为 {r}。", "Arancel para {c}: {r}.")), { c: `<b>${E(CN(c))}</b>`, r: `<b>${E(r)}</b>` })) + ul(L) + `<p>${btnReg(c)}</p>`, c: M("根拠：規制の表（「規制を調べる」の画面と同じ）", "Source: regulation table (same as the Regulations screen)", "依据：法规表（与“调查法规”画面相同）", "Fuente: tabla de normativa (igual que la pantalla de normativa)") };
  }
  // 代金の回収：登録の支払条件＋用語（アプリの用語集）
  function payAns() {
    const d = D0() || {}; const p = String(d.pay || "").trim();
    const L = [];
    const add = (k) => { const g = GLX[k](); if (g) L.push(`<b>${E(k)}</b>${E(M("＝", " = ", "＝", " = "))}${E(g)}`); };
    if (!p || /T\s?\/?\s?T/i.test(p)) add("T/T");
    add("L/C");
    if (!p && !L.length) return null;
    const k = p ? F(E(M("この商品の登録の支払条件は {p} です。", "The registered payment terms are {p}.", "此商品登记的付款条件为 {p}。", "Condiciones de pago registradas: {p}.")), { p: `<b>${E(DY(p))}</b>` })
      : E(M("この商品の支払条件は、まだ登録されていません。よく使う方法は次の2つです。", "No payment terms are registered yet. Two common methods:", "尚未登记付款条件。常用的方式有以下两种。", "Aún no hay condiciones de pago registradas. Dos métodos habituales:"));
    return { a: ketsu(k) + ul(L), c: M("根拠：商品の登録（支払条件）・アプリの用語集", "Source: product data (payment terms) and the app glossary", "依据：商品登记（付款条件）・应用术语集", "Fuente: datos del producto (pago) y glosario de la app") };
  }
  // 費用：送料（登録レート）と関税。ほかの費用は「登録に無い」と書く
  function costAns(q) {
    const P = premP(q); const x = P && P.per && P.per[0]; if (!x) return null;
    const L = [], ln = x.lane || {};
    if (P.car) L.push(E(M("送料：", "Freight: ", "运费：", "Flete: ") + (ln.r ? String(ln.r.cur || "¥") + Number(ln.r.price || 0).toLocaleString("en-US") + String(ln.r.unit || "") + M("（登録レート・RoRo 船か 40ft コンテナ）", " (registered rate, RoRo or 40ft container)", "（登记运价・滚装船或40尺集装箱）", " (tarifa registrada, RoRo o 40 pies)") : M("登録レートなし（RoRo 船か 40ft コンテナ。「出荷を進める」の AI見積で確かめられます）", "no registered rate (RoRo or 40ft container; get an AI quote in Shipping)", "无登记运价（滚装船或40尺集装箱，可在“推进出货”中获取AI报价）", "sin tarifa registrada (RoRo o 40 pies; pida una cotización IA)"))));
    else if (ln.r && ln.q) L.push(E(M("送料：", "Freight: ", "运费：", "Flete: ") + ln.r.pol + "→" + ln.pod + " " + String(ln.r.mode || "") + " " + F(M("合計 {t}（運賃 {f}＋THC {h}＋書類費 {d}）", "total {t} (freight {f} + THC {h} + documents {d})", "合计 {t}（运费 {f}＋THC {h}＋单证费 {d}）", "total {t} (flete {f} + THC {h} + documentos {d})"), { t: yen(ln.q.total), f: yen(ln.q.freight), h: yen(ln.q.thc), d: yen(ln.q.doc) })));
    else L.push(E(M("送料：登録レートなし（「出荷を進める」の AI見積で確かめられます）", "Freight: no registered rate (get an AI quote in Shipping)", "运费：无登记运价（可在“推进出货”中获取AI报价）", "Flete: sin tarifa registrada (pida una cotización IA)")));
    const R = regRow(x.c); if (R && R.duty) L.push(E(M("関税：", "Duty: ", "关税：", "Arancel: ") + R.duty));
    return { a: ketsu(F(E(M("{c}へ出すときの費用のうち、登録データで分かるのは次のとおりです。", "Costs for {c} that your data can answer:", "出口到{c}的费用中，登记数据可确认的如下。", "Costes para {c} que constan en sus datos:")), { c: `<b>${E(CN(x.c))}</b>` })) + ul(L) + `<p>${E(M("梱包・保険などの費用は、登録データにありません。", "Packing, insurance and other costs are not in your data.", "包装、保险等费用不在登记数据中。", "Embalaje, seguro y otros costes no constan en sus datos."))}</p>`, c: M("根拠：登録の物流レート・規制の表", "Source: registered freight rates and the regulation table", "依据：登记的物流运价・法规表", "Fuente: tarifas registradas y tabla de normativa") };
  }
  // 輸出できない国：規制の表で「輸入できない」と分かっている国（22.16 bannedNow）
  function banAns() {
    let B = null; try { const A = W.V116AIQ; B = A && typeof A.bannedNow === "function" ? A.bannedNow() : null; } catch (e) { B = null; }
    if (!Array.isArray(B)) return null;
    const src = M("根拠：規制の表・販売先国の調べ（STEP 02）", "Source: regulation table and country research (STEP 02)", "依据：法规表・销售国调查（STEP 02）", "Fuente: tabla de normativa y estudio de países (STEP 02)");
    if (B.length) return { a: ketsu(F(E(M("この商品を輸入できないと分かっている国：{c}", "Countries known not to accept this product: {c}", "已确认不能进口此商品的国家：{c}", "Países que no admiten este producto: {c}")), { c: `<b>${E(B.map((b) => CN(b.c)).join(SEP()))}</b>` })) + ul(B.slice(0, 6).map((b) => `<b>${E(CN(b.c))}</b>${E(M("：", ": ", "：", ": ") + String(b.why || "").replace(/\s+/g, " "))}`)), c: src };
    const cs = Object.keys((D0() || {}).regs || {}); if (!cs.length) return null;
    return { a: ketsu(E(F(M("登録の規制の表で「輸入できない」となっている国はありません（調べた国：{l}）。", "No country in your regulation table is marked as “cannot be imported” (checked: {l}).", "登记的法规表中没有“不能进口”的国家（已调查：{l}）。", "Ningún país de su tabla de normativa figura como «no se puede importar» (revisados: {l})."), { l: cs.map(CN).join(SEP()) }))), c: src };
  }
  function glossAns(q) {
    if (langI()) return null;
    const m = /^(.{1,16}?)(?:とは|って何|ってなに|って、?なん|の意味)/.exec(NK(q).trim()); if (!m) return null;
    const k0 = m[1].replace(/[「」『』"“”\s]/g, "").toLowerCase(); if (!k0) return null;
    let hit = ""; try { hit = Object.keys(GL).find((k) => k.toLowerCase() === k0 || k.replace(/[/・\s]/g, "").toLowerCase() === k0.replace(/[/・\s]/g, "")) || ""; } catch (e) { hit = ""; } // eslint-disable-line no-undef
    return hit ? { a: ketsu(`<b>${E(hit)}</b>＝${E(glo(hit))}`), c: "根拠：アプリの用語集" } : null;
  }
  // RoHS・REACH：登録の材質・環境規制対応の表（D.compRows）の行と、必要書類に入っている国
  function rohsAns(q) {
    const d = D0() || {}; const s = NK(q);
    const want = [["RoHS", /ro\s?hs/i], ["REACH", /REACH|SVHC/], ["PFAS", /PFAS/i]].filter((w) => w[1].test(s)).map((w) => w[0]);
    const W1 = want.length ? want : ["RoHS", "REACH", "PFAS"];
    const rows = (Array.isArray(d.compRows) ? d.compRows : []).filter((r) => Array.isArray(r) && W1.some((w) => new RegExp(w === "REACH" ? "REACH|SVHC" : w, "i").test(String(r[0] || ""))));
    const L = rows.map((r) => `<b>${E(r[0])}</b>${E(M("：", ": ", "：", ": "))}${E(r[1])}${r[2] && !/^[—\-]*$/.test(String(r[2])) ? E(M("（", " (", "（", " (") + r[2] + M("）", ")", "）", ")")) : ""}`);
    const cs = Object.keys(d.regs || {}).map((c) => { const y = (d.regs[c] && d.regs[c].docs) || []; const h = y.filter((t) => W1.some((w) => String(t).toUpperCase().indexOf(w.toUpperCase()) >= 0)); return h.length ? CN(c) + M("（", " (", "（", " (") + h.join(SEP()) + M("）", ")", "）", ")") : ""; }).filter(Boolean);
    if (cs.length) L.push(E(M("必要書類に入っている国：", "Countries that ask for it: ", "要求提供的国家：", "Países que lo piden: ") + cs.join(SEP())));
    if (!rows.length) W1.filter((w) => GLX[w]).slice(0, 2).forEach((w) => { const g = GLX[w](); if (g) L.push(`<b>${E(w)}</b>${E(M("＝", " = ", "＝", " = "))}${E(g)}`); });
    const nm = want.length ? want.join(SEP()) : M("環境規制", "environmental rules", "环保法规", "normas ambientales");
    const k = rows.length ? F(E(M("この商品の {n} の登録は、次のとおりです。", "Registered {n} data for this product:", "此商品的 {n} 登记如下。", "Datos de {n} registrados para este producto:")), { n: `<b>${E(nm)}</b>` }) : F(E(M("この商品の登録データに、{n} の記録はありません。", "There is no {n} record in this product's data.", "此商品的登记数据中没有 {n} 的记录。", "No hay datos de {n} registrados para este producto.")), { n: `<b>${E(nm)}</b>` });
    return { a: ketsu(k) + ul(L), c: M("根拠：商品の登録（", "Source: product data (", "依据：商品登记（", "Fuente: datos del producto (") + String(d.compTitle || M("材質・成分の表", "materials table", "材质・成分表", "tabla de materiales")) + M("）", ")", "）", ")") };
  }
  // 相手の名前を入れた質問（「Sakura Foods との経緯は？」＝アプリが例に出している聞き方）：商談の記録（D.fb）を新しい順に
  const bareB = (b) => String(b || "").replace(/^\s*\[見本\]\s*/, "").trim();
  const headB = (b) => { try { return String(v215325Ex(bareB(b)) || "").trim(); } catch (e) { return ""; } }; // eslint-disable-line no-undef
  function dealAns(q) {
    const d = D0() || {}, s = NK(q).toLowerCase();
    const L = (Array.isArray(d.fb) ? d.fb : []).filter((r) => { if (!r || !r.b) return false; const n = NK(bareB(r.b)).toLowerCase(), h = NK(headB(r.b)).toLowerCase(); return (n && s.indexOf(n) >= 0) || (h.length >= 4 && s.indexOf(h) >= 0); });
    if (!L.length) return null;
    const when = (r) => String(r.d || "");
    L.sort((a, b) => (when(a) < when(b) ? 1 : when(a) > when(b) ? -1 : 0));
    const nms = [...new Set(L.map((r) => String(r.b)))], r0 = L[0], md = (x) => { const m = /^\d{4}-(\d{2})-(\d{2})/.exec(when(x)); return m ? +m[1] + "/" + +m[2] : when(x); };
    const k = nms.length > 1 ? F(E(M("この名前の相手は{n}社あります。", "{n} partners match this name.", "与此名称相符的客户有{n}家。", "{n} socios coinciden con este nombre.")), { n: nms.length })
      : F(E(M("{b}（{c}）は、いま「{s}」です。商談の記録は{n}件、最新は{d}です。", "{b} ({c}) is at “{s}”. {n} record(s), latest {d}.", "{b}（{c}）当前为“{s}”。商谈记录{n}条，最新为{d}。", "{b} ({c}) está en «{s}». {n} registro(s), el último del {d}.")), { b: `<b>${E(r0.b)}</b>`, c: E(CN(r0.c)), s: `<b>${E(Tf(String(r0.st || "—")))}</b>`, n: L.length, d: E(md(r0)) });
    const row = (r) => `<b>${E(md(r))}</b> ${nms.length > 1 ? E(r.b) + E(M("（", " (", "（", " (") + Tf(String(r.st || "—")) + M("）", ")", "）", ")")) + " " : ""}${E([r.item, r.price, r.lot, r.term].filter(Boolean).join(M("・", " · ", "・", " · ")))}${r.note || r.why ? "<br>" + E(r.note || r.why) : ""}`;
    return { a: ketsu(k) + ul(L.slice(0, 4).map(row)), c: F(M("根拠：商談の記録 {n}件", "Source: {n} deal record(s)", "依据：商谈记录 {n}条", "Fuente: {n} registro(s) de negociación"), { n: L.length }) };
  }
  V.ans = { next: nextAns, duty: dutyAns, pay: payAns, cost: costAns, ban: banAns, gloss: glossAns, rohs: rohsAns, deal: dealAns };

  const T_NEXT = /次(に|は)?、?(何|なに)(を|から)?(すれ|したら|やれ|やる|する)|次の(一手|ステップ|作業|手順)(は|を)|まず(は)?、?(何|なに)(を|から)(すれ|したら|やれ|始)|(今|いま)(は|すぐ)?、?(何|なに)を(すれ|したら|やれ)|what (should|do) i do (next|now|first)|next step|下一步|siguiente paso/i;
  const T_PREP = /準備(が|は|を|に|する|して|すれ|したら|で)|(何|なに)を(準備|用意)|用意(する|が|は|すれ|したら)|どうやって輸出|輸出(する|の)(に|には|)?.{0,3}(やり方|進め方|流れ|手順)|\bprepar|准备/i;
  const T_DUTY = /関税|輸入税|\bdut(y|ies)\b|tariff|关税|arancel/i;
  const T_PAY = /(代金|お金|売上金|料金|支払い?|入金).{0,14}(回収|もらえ|もらう|受け取|受取|安全|確実|払って(もら|くれ)|払われ|未払|踏み倒)|(回収|未払い|踏み倒).{0,12}(方法|どう|リスク|不安|心配|防)|どうやって.{0,10}(代金|お金).{0,8}(回収|もら|受け取)|get paid|collect (the |my )?(payment|money)|收款|回款|cobrar/i;
  const T_COST = /(費用|コスト|経費|予算|お金).{0,16}(かか|必要|いる|要る|要り|どのくらい|どれくらい|いくら)|(どのくらい|どれくらい).{0,6}(費用|コスト|お金)|いくら.{0,6}(費用|コスト|かか)|費用は|cost to export|how much (does|will|do).{0,24}cost|费用|cu[aá]nto cuesta/i;
  const T_COSTNG = /関税|送料|運賃|単価|価格|値段|誰|だれ|どちら|負担|効果|抑え|下げ|減ら|安く|削減|節約|who |save|reduce|谁|降低|节省|qui[eé]n|reducir|ahorr|\d+\s*(個|本|袋|台|着|脚|kg|箱|枚|セット)/;
  const T_BAN = /(輸出|輸入|販売|売(る|り)?|出).{0,6}(でき|出来)(ない|ません).{0,4}国|(できない|出来ない|禁止).{0,8}国(は|が|って|も)|(which|any|what) countr.{0,30}(cannot|can['’]?t|can (i|we) not|not allowed|banned|prohibit)|不能(出口|进口)的?国|国家.{0,6}(不能|禁止|不可以?)(出口|进口|销售)|pa[ií]ses? .{0,20}prohib/i;
  const T_TIME = /(どのくらい|どれくらい).{0,6}(期間|日数|時間)|(期間|日数).{0,10}(どのくらい|どれくらい|かか)|(何日|何週間|何か月|何ヶ月|何カ月).{0,8}(かか|くらい|ぐらい|必要|です)|いつ(まで|ごろ|頃)?.{0,8}(届|着|出荷|納品)|期間(は|が|って)|how long|多久|cu[aá]nto tiempo/i;
  // 期間・準備でも、聞いている物が別にある時（賞味期間・保証期間・展示会の準備など）は、納期や STEP では答えない
  const T_TIMENG = /送料|運賃|見積|賞味|消費期|保証|有効|保存|保管|耐用|使用期|契約|支払|入金|回収|認証|認可|許可|登録|申請|審査|検査|展示|見本市|返品|返信|回答|商談|特許|商標|通関|税関|EPA|warranty|shelf|expir|valid|certif|approv|regist|customs|payment|保质|有效|认证|付款|清关|garant|caduc|vencim|certific|aduan|pago/i;
  const T_PREPNG = /展示|見本市|商談|面談|会議|打ち?合わ?せ|サンプル|試供|資料|カタログ|動画|写真|契約|見積|インボイス|請求|書類|梱包|発送|船積|通関|支払|口座|資金|人材|通訳|英語|サイト|認証|許可|検査|申請|expo|trade show|meeting|sample|document|invoice|catalog|quot|contract|展会|会议|样品|文件|资料|发票|合同|feria|reuni|muestra|documento|factura|contrato/i;
  const T_DEAL = /経緯|いきさつ|状況|商談|やりとり|やり取り|記録|履歴|反応|要望|どうなっ|history|status|record|how (is|are)|经过|进展|商谈|记录|反馈|historial|estado|registro/i;
  function topicOf(q) {
    const s = NK(q);
    if (T_BAN.test(s)) return "ban";
    if (T_DUTY.test(s) && !isHs(s)) return "duty";
    if (T_PAY.test(s)) return "pay";
    if (T_NEXT.test(s)) return "next";
    if (T_COST.test(s) && !T_COSTNG.test(s)) return "cost";
    if (T_TIME.test(s) && !T_TIMENG.test(s)) return "time";
    if (T_PREP.test(s) && !T_PREPNG.test(s)) return "prep";
    if (/とは|って何|ってなに|の意味/.test(s)) return "gloss";
    return "";
  }
  V.topicOf = topicOf;
  // 今の答え x が、聞かれたことに合っているか（合っていれば触らない）
  function fits(tp, x) {
    if (isNo(x)) return false;
    const t = txt(x.a);
    if (tp === "duty") return /関税[^。]{0,60}\d+(\.\d+)?\s?%|\d+(\.\d+)?\s?%[^。]{0,20}関税|関税[^。]{0,30}(要確認|無税)|duty[^.]{0,60}\d+(\.\d+)?\s?%/i.test(t);
    if (tp === "pay") return /支払条件|T\/T|L\/C|信用状|前払/.test(t);
    if (tp === "ban") return /輸入でき(ない|ません)|輸出でき(ない|ません)|登録・輸入できない|block/.test(t);
    if (tp === "next") return /STEP\s?0?\d|次の一手|今日の1手/.test(t);
    return true; // prep・time・cost・gloss は、答えられなかった時だけ
  }
  const SOFT = new Map(); // 控え（会話・窓の e） → 元の答え（AI も答えられなかった時に戻す）
  // この質問の AI の答えを、いま待っているか
  function pendOf(q) {
    const k = norm(q);
    try { const d = DW(); const e = d && d.L.filter((x) => norm(x.q0) === k && !x.aiEnd && !x.known && !x.done).pop(); if (e) return e; } catch (e) { /* 次へ */ }
    try { const a = AW(); const e = a && a.L.filter((x) => norm(x.q0) === k && !x.aiEnd && !x.known && (x.st === "wait" || x.st === "altwait")).pop(); if (e) return e; } catch (e) { /* 次へ */ }
    return null;
  }
  const softHtml = () => `<p class="u24-soft">${E(M("登録データには、この質問に合う答えがありません。", "Your registered data has no answer to this question.", "登记数据中没有与此问题相符的答案。", "Sus datos no contienen una respuesta a esta pregunta."))}</p>`;
  // 「答えられませんでした」に付く聞き方の例を、いまの商品の国・数量に直す（会話の欄の答えと同じ決まり。質問窓の登録データの答えには入っていなかった）
  function exFix(a) {
    try {
      const d = D0() || {}, t = (() => { try { return TEN; } catch (e) { return null; } })() || {}; // eslint-disable-line no-undef
      const tg = (Array.isArray(t.targets) && t.targets.length ? t.targets : Object.keys(d.regs || {}))[0] || "";
      const m = /([\d,]+)\s*([^\d\s（(〜~]*)/.exec(NK(d.moq || ""));
      const u = m ? m[2] || (() => { try { return String(premP("").B.u || ""); } catch (e) { return ""; } })() : ""; // 最小ロットに単位が無い商品は、前提の行と同じ単位
      const q = m && u ? (parseFloat(m[1].replace(/,/g, "")) <= 1 ? "2" : m[1]) + u : "";
      let s = String(a || "");
      if (tg && tg !== "香港") s = s.split("<b>香港</b>の関税は？").join(`<b>${E(tg)}</b>の関税は？`);
      if (q && !/袋/.test(q)) s = s.split("<b>500袋</b>だといくら？").join(`<b>${E(q)}</b>だといくら？`);
      // 相手の名前：見本の商品は「[見本]」だけになっていた。商談の記録が無い商品は、聞けないのでこの例を外す
      const nm = d.fb && d.fb[0] ? headB(d.fb[0].b) : "";
      if (nm) s = s.split("<b>[見本]</b> との経緯は？").join(`<b>${E(nm)}</b> との経緯は？`);
      else if (!(d.fb && d.fb.length)) s = s.replace(/\s*・「<b>取引先名<\/b> との経緯は？」（[^）]*）(?:<br>)?/, "");
      return s;
    } catch (e) { err("exFix", e); return a; }
  }
  async function better(q, x) {
    const tp = on("better") && !splitOf(q) ? topicOf(q) : "";
    if (on("better") && isNo(x) && !splitOf(q) && T_DEAL.test(NK(q))) { try { const y = dealAns(q); if (y) { cnt("better_deal"); return Object.assign({}, x || {}, y, { v92off: 1, u24: "deal" }); } } catch (e) { err("ans_deal", e); } }
    if (tp && !fits(tp, x)) {
      let y = null;
      try {
        if (tp === "next" || tp === "prep") y = nextAns(q);
        else if (tp === "duty") y = dutyAns(q);
        else if (tp === "pay") y = payAns();
        else if (tp === "cost") y = costAns(q);
        else if (tp === "ban") y = banAns();
        else if (tp === "gloss") y = glossAns(q);
        else if (tp === "time") { const r = await W.v92aiOffline("納期は？"); /* 答えの文は画面の言葉で返る */ if (r && !isNo(r)) y = { a: r.a, c: r.c }; }
      } catch (e) { err("ans_" + tp, e); y = null; }
      if (y && txt(y.a)) { cnt("better_" + tp); return Object.assign({}, x || {}, y, { v92off: 1, u24: tp }); }
    }
    if (on("better") && isNo(x)) {
      x = Object.assign({}, x || {}, { a: exFix((x && x.a) || "") });
      const e = pendOf(q);
      if (e) { SOFT.set(e, { a: String((x && x.a) || ""), c: String((x && x.c) || "") }); if (SOFT.size > 12) SOFT.delete(SOFT.keys().next().value); cnt("soft"); return Object.assign({}, x || {}, { a: softHtml(), c: "", v92off: 1, u24: "soft" }); }
    }
    return x;
  }
  // RoHS のほかにも聞いているか（聞いていれば、その答えも後ろに足す）
  const moreThanRohs = (q) => /価格|単価|値段|ロット|MOQ|納期|送料|運賃|関税|強み|支払|産地|寸法|保証|賞味|HS\s*(コード|code|番号)|price|lead time|freight|duty/i.test(NK(q).replace(/ro\s?hs/gi, ""));
  function wrapOffline() {
    try {
      const f0 = W.v92aiOffline;
      if (typeof f0 !== "function" || f0.__u24ai) return;
      const g = async function (q0) {
        const q = String(q0 == null ? "" : q0);
        if (!on() || !q) return f0.apply(this, arguments);
        const S = on("send") ? askOf(q) : null, wt = S ? sentOrOver(S) : null;
        if (wt) await wt;
        const ro = on("rohs") && V.isRohs(q);
        if (ro && !moreThanRohs(q)) { try { const y = rohsAns(q); if (y) { cnt("rohs"); return Object.assign({}, y, { v92off: 1, u24: "rohs" }); } } catch (e) { err("rohs", e); } }
        // RoHS の「HS」を HS コードと読ませない（22.26 aiq の HS の判定を、この1回の同期の間だけ止める）
        const A6 = ro ? W.V126AIQ : null, o0 = A6 && A6.opt ? A6.opt.hs : null;
        let p;
        try { if (o0 != null) A6.opt.hs = false; p = f0.apply(this, arguments); } finally { if (o0 != null) A6.opt.hs = o0; }
        let x = await p;
        if (ro) { try { const y = rohsAns(q); if (y) { cnt("rohs2"); return isNo(x) ? Object.assign({}, x, y, { u24: "rohs" }) : Object.assign({}, x, { a: y.a + "<br>" + String(x.a || ""), u24: "rohs" }); } } catch (e) { err("rohs2", e); } }
        try { x = await better(q, x); } catch (e) { err("better", e); }
        return x;
      };
      copyMarks(f0, g); g.__u24ai = 1;
      try { v92aiOffline = g; } catch (e) { /* 下で入れる */ } // eslint-disable-line no-global-assign, no-undef
      if (W.v92aiOffline !== g) W.v92aiOffline = g;
    } catch (e) { err("wrapOffline", e); }
  }
  wrapOffline();

  // 2つ以上聞く質問の登録データの答え：問いごとに AI を待たず、登録データの答え（v92aiOffline）で作る（21.70 v70mktPart のいちばん外）
  function wrapPart() {
    try {
      const f0 = W.v70mktPart;
      if (typeof f0 !== "function" || f0.__u24ai) return;
      const g = function (part) {
        try {
          const Q = on("fast") && A92() && A92().offQ, p = String(part || "").trim();
          if (Q && Q.size && p) for (const k of Q.keys()) { const P = k !== p ? splitOf(k) : null; if (P && P.indexOf(p) >= 0) { cnt("partOff"); return f0.call(this, part, (x) => W.v92aiOffline(String(x))); } }
        } catch (e) { err("part", e); }
        return f0.apply(this, arguments);
      };
      copyMarks(f0, g); g.__u24ai = 1;
      try { v70mktPart = g; } catch (e) { /* 下で入れる */ } // eslint-disable-line no-global-assign, no-undef
      if (W.v70mktPart !== g) W.v70mktPart = g;
    } catch (e) { err("wrapPart", e); }
  }
  wrapPart();
  // 問いごとの頼みを AI が全部断った時の答えは、登録データの答えだけでできている → ふつうの質問と同じ印（⚠ 登録データで回答）を付け、
  // 「登録データから（理由）」と出す（印が無く、AI の答えとして出ていた。21.70 v70mktCompound のいちばん外）
  function wrapCompound() {
    try {
      const f0 = W.v70mktCompound;
      if (typeof f0 !== "function" || f0.__u24ai) return;
      const g = async function (P, q0) {
        const S = on() ? askOf(String(q0 || "")) : null, x = await f0.apply(this, arguments);
        if (S && S.ng > 0 && !S.ok && x && typeof x === "object" && !x.v92off) { cnt("partAllNg"); return Object.assign({}, x, { c: String(x.c || "") + "／⚠ 登録データで回答" }); }
        return x;
      };
      copyMarks(f0, g); g.__u24ai = 1;
      try { v70mktCompound = g; } catch (e) { /* 下で入れる */ } // eslint-disable-line no-global-assign, no-undef
      if (W.v70mktCompound !== g) W.v70mktCompound = g;
    } catch (e) { err("wrapCompound", e); }
  }
  wrapCompound();

  /* ════════════ wait：入れ替え待ちの1行（文と経過）。待っている質問がある間だけ1秒ごと ════════════ */
  function wrapSoon() {
    try {
      const a = AW(); if (!a || !a.tx || typeof a.tx.soon !== "function" || a.tx.soon.__u24ai) return;
      const s0 = a.tx.soon;
      const g = function () { return on("wait") ? M("AI が答えを作っています。届いたら、ここを入れ替えます", "The AI is writing its answer. It will replace this one", "AI 正在生成回答，完成后将替换此处", "La IA está escribiendo su respuesta; reemplazará esta") : s0.apply(this, arguments); };
      g.__u24ai = 1; a.tx.soon = g;
    } catch (e) { err("wrapSoon", e); }
  }
  wrapSoon();
  function dwBB(e) {
    try {
      if (e.bb && e.bb.isConnected) return e.bb;
      const c = DOC.getElementById("dwchat"); if (!c) return null;
      const us = [...c.querySelectorAll(":scope > .m.u")].filter((u) => norm((u.querySelector(".bb") || u).textContent) === norm(e.q0));
      for (let i = us.length - 1; i >= 0; i--) { const nx = us[i].nextElementSibling, bb = nx && nx.classList.contains("a") ? nx.querySelector(".bb") : null; if (bb) return bb; }
    } catch (x) { err("dwBB", x); }
    return null;
  }
  const chatBB = (e) => { try { const a = AW(); return a && typeof a.liveBB === "function" ? a.liveBB(e) : null; } catch (x) { return null; } };
  function paintEl(bb, t0) {
    if (!bb || !on("wait")) return;
    const w = bb.querySelector('.v119aiw-st[data-v119aiw-st="altwait"] .v119aiw-why, .v120aiw-st[data-v120aiw-st="altwait"] .v119aiw-why'); if (!w) return;
    let s = w.querySelector(".u24-el");
    if (!s) { s = DOC.createElement("span"); s.className = "u24-el"; s.setAttribute("aria-hidden", "true"); w.appendChild(s); }
    const t = F(M("（{t}）", " ({t})", "（{t}）", " ({t})"), { t: clock(Date.now() - t0) });
    if (s.textContent !== t) s.textContent = t;
  }
  // AI も答えられなかった：1行だけにした答えを、元の文（聞き方の例つき）に戻す
  function unsoft(e, isDw) {
    const o = SOFT.get(e); if (!o) return; SOFT.delete(e);
    try {
      const bb = isDw ? dwBB(e) : chatBB(e);
      const html = `<div class="u24-no">${Tf(o.a)}</div>`;
      const put = (root) => { const p = root.querySelector(".u24-soft"); if (!p) return false; const t = DOC.createElement("template"); t.innerHTML = html; p.replaceWith(t.content); return true; };
      if (isDw) { const d = DOC.createElement("div"); d.innerHTML = String(e.h0 || ""); if (put(d)) storeDw(e, d.innerHTML); if (bb) put(bb); }
      else if (bb && put(bb)) { e.html = bb.innerHTML; const A6 = W.V116AIW, cl = G("dk16Clean"); if (e.P && A6 && typeof A6.dkPut === "function" && cl) A6.dkPut(e.P, cl(bb)); }
      cnt("unsoft");
    } catch (x) { err("unsoft", x); }
  }
  let tm = 0;
  const WL = []; // 見ている質問 { e, dw, at }
  function tick() {
    try {
      for (let i = WL.length - 1; i >= 0; i--) {
        const w = WL[i], e = w.e;
        if (Date.now() - w.at > V.cfg.maxMs) { WL.splice(i, 1); SOFT.delete(e); continue; }
        if (e.st === "altwait") { paintEl(w.dw ? dwBB(e) : chatBB(e), e.t0); continue; }
        if (e.st === "wait" && !(w.dw && e.done)) continue;
        if (e.st === "alt" || e.st === "fail") unsoft(e, w.dw); else SOFT.delete(e);
        WL.splice(i, 1);
      }
    } catch (x) { err("tick", x); }
    if (!WL.length && tm) { clearInterval(tm); tm = 0; }
  }
  function watch(e, dw) { if (!e) return; WL.push({ e, dw: !!dw, at: Date.now() }); if (!tm) tm = setInterval(tick, V.cfg.tick); }
  V.watching = () => WL.length;

  /* ════════════ dwfail：質問窓の「答えられませんでした」 ════════════ */
  function offMsSet() { try { const c = W.V120AIW && W.V120AIW.cfg; if (!c) return; if (V.offMs0 == null) V.offMs0 = c.offMs; c.offMs = on("dwfail") ? Math.max(V.offMs0, V.cfg.offMs) : V.offMs0; } catch (e) { err("offMs", e); } }
  offMsSet();
  // 登録データの答えを作っている間に届いた AI の答えを控える（22.20 aiw は aiBack で isAiX を1回だけ聞く）
  function wrapIsAi() {
    try {
      const a = AW(); if (!a || typeof a.isAiX !== "function" || a.isAiX.__u24ai) return;
      const f0 = a.isAiX;
      const g = function (x) {
        const r = f0.apply(this, arguments);
        try { if (r && on("dwfail")) { const d = DW(), e = d && d.L.find((y) => y.aiEnd && y.aiOk === undefined); if (e) e.u24x = x; } } catch (e) { err("isAiX", e); }
        return r;
      };
      copyMarks(f0, g); g.__u24ai = 1; a.isAiX = g;
    } catch (e) { err("wrapIsAi", e); }
  }
  wrapIsAi();
  const h0Of = (r) => Tf(r.a) + `<div class="ci">${Tf(r.c)}</div>`; // 窓（index.html の send）が会話の控えに入れるのと同じ形
  // 窓の会話の控え（ASKDW）と会話の履歴（22.16 dk16）を、新しい中身に
  function storeDw(e, h) {
    try { const A = typeof ASKDW !== "undefined" && Array.isArray(ASKDW) ? ASKDW : null; if (A && e.h0) for (let i = A.length - 1; i >= 0; i--) if (A[i] && A[i].w === "a" && A[i].h === e.h0) { A[i].h = h; break; } } catch (x) { err("storeA", x); } // eslint-disable-line no-undef
    e.h0 = h;
    try { const a6 = W.V116AIW, cl = G("dk16Clean"); if (e.ref && a6 && typeof a6.dkPut === "function") { const d = DOC.createElement("div"); d.innerHTML = h; a6.dkPut({ ref: e.ref, q: e.q0, t0: e.t0 }, cl ? cl(d) : h); } } catch (x) { err("storeD", x); }
  }
  function dwFix(e, r) {
    if (!on("dwfail") || !e || !r || typeof r !== "object" || typeof r.a !== "string") return r;
    // 登録データで答えを作っている間に AI の答えが届いていた → それを出す（22.20 は捨てていた）
    if (e.u24x && e.st !== "ai" && r.v120aiw !== "ai") {
      const o = Object.assign({}, r, { a: String(e.u24x.a || ""), c: String(e.u24x.c || ""), v120aiw: "ai" });
      e.st = "ai"; e.h0 = h0Of(o); SOFT.delete(e); cnt("dwAiKept");
      return o;
    }
    // 登録データで答えを作れなかったが、AI はまだ答えている → 「答えられませんでした」に決めずに待つ（届いたら 22.20 が同じ吹き出しを入れ替える）
    if (r.v120aiw === "fail" && !e.aiEnd && !e.known) {
      const tx = (AW() && AW().tx) || {};
      const head = `<div class="v119aiw-st v120aiw-st" data-v120aiw-st="altwait" role="status" data-noi18n="1"><span class="v119aiw-chip">${E(tx.tag ? tx.tag() : M("登録データから", "From your data", "来自登记数据", "De sus datos"))}</span><span class="v119aiw-why">${E(tx.soon ? tx.soon() : "")}</span></div>`;
      const o = Object.assign({}, r, { a: head + softHtml(), c: "", v120aiw: "altwait" });
      e.st = "altwait"; e.failWhy = ""; e.h0 = h0Of(o); cnt("dwWait");
      return o;
    }
    return r;
  }

  /* ════════════ cnt（No.830）：窓で送った質問を、送った時から数に入れる ════════════ */
  const h32 = (s) => { let h = 0x811c9dc5; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }; // 22.17 num と同じ
  const PQ = [];
  const recNow = () => { try { const S = typeof SES !== "undefined" ? SES : null; if (!S || S.t !== "trial" || !S.code) return null; const o = JSON.parse(W.localStorage.getItem("v117q_" + h32(String(S.code) + "|" + String(S.who || ""))) || "null"); return o && Array.isArray(o.rec) ? o.rec : []; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function pendN() {
    if (!PQ.length) return 0;
    const R = recNow(); if (!R) return 0;
    const t = Date.now();
    for (let i = PQ.length - 1; i >= 0; i--) if (t - PQ[i].at > 300000 || R.some((x) => x && x.h === PQ[i].h && t - x.at < 600000)) PQ.splice(i, 1);
    return PQ.length;
  }
  const paintQ = () => { try { const f = G("v95aiPaint"); if (f) f(); } catch (e) { err("paintQ", e); } };
  function dwSent(raw) {
    try {
      if (!on("cnt")) return;
      const h = h32(String("（サイドバー）" + raw.slice(0, 32)).replace(/\s+/g, " ").trim().slice(0, 300));
      if (!PQ.some((x) => x.h === h)) PQ.push({ h, at: Date.now() });
      setTimeout(paintQ, 0); cnt("dwSent");
    } catch (e) { err("dwSent", e); }
  }
  function wrapQ() {
    try {
      const N = W.V117NUM; if (!N || typeof N.q !== "function" || N.q.__u24ai) return;
      const q0 = N.q;
      const g = function () {
        const r = q0.apply(this, arguments);
        try { if (!on("cnt") || !r) return r; const k = pendN(); if (!k) return r; const t = Date.now(); return Object.assign({}, r, { login: (r.login | 0) + k, mon: (r.mon | 0) + k, total: (r.total | 0) + k, since: r.since || t, monSince: r.monSince || t }); } catch (e) { err("q", e); return r; }
      };
      copyMarks(q0, g); g.__u24ai = 1; N.q = g;
    } catch (e) { err("wrapQ", e); }
  }
  wrapQ();

  /* ════════════ ship：前提の行に「THC・書類込みの合計」。送料の質問では、合計の行と「n万円」にも札 ════════════ */
  const SHIPQ = /送料|運賃|輸送費|物流費|船賃|配送料|freight|shipping cost|运费|flete/i;
  const TAGD = /（別の計算）|\(different basis\)|（不同算法）|\(otro cálculo\)|参考/;
  const NOTSHIP = /商品代|関税|消費税|VAT|付加価値税|保険|売上|利益|粗利|単価|価格|仕入|原価|FOB|CIF|DDP|CFR/i;
  function shipTotals(html, q0) {
    if (typeof html !== "string" || html.indexOf("v117aiq-pre") < 0) return html;
    // 前提の行（22.17 aiq）と同じ控え（頼みを作った時の前提）を使う。答えが届くまでにレートの表が変わっていても、行と合計がずれない
    const C = W.V117AIQ && W.V117AIQ.cur, P = C && C.q0 && String(q0).trim().slice(0, 200) === String(C.q0) ? C : premP(q0);
    if (!P || !Array.isArray(P.per) || P.car) return html;
    const box = DOC.createElement("template"); box.innerHTML = html;
    const p = box.content.querySelector("p.v117aiq-pre"); if (!p || p.querySelector("[data-u24ship]")) return html;
    let n = 0; const ok = [];
    P.per.slice(0, 3).forEach((x) => {
      const L = x.lane || {}, q = L.q; if (!L.r || !q || !(+q.total > 0)) return;
      ok.push(+L.r.price, +q.freight, +q.thc, +q.doc, +q.total, (+q.thc || 0) + (+q.doc || 0));
      if (Math.abs(+q.total - +q.freight) < 1) return;
      // 別の港のレートが参考の時は、その（ ）の中に続けて書く
      const s = F(L.otherPol ? M("。THC・書類費込みの合計は {t}", "; total incl. THC and documents {t}", "；含THC・单证费合计 {t}", "; total con THC y documentos {t}") : M("（THC・書類費込みの合計 {t}）", " (total incl. THC and documents {t})", "（含THC・单证费合计 {t}）", " (total con THC y documentos {t})"), { t: yen(q.total) });
      // 目印：この国の区間の文（「横浜港→香港 LCL ¥7,400」／「登録レートなし（… ¥7,400/m³ が参考）」）の後ろ
      const w = DOC.createTreeWalker(p, NodeFilter.SHOW_TEXT); let tn;
      while ((tn = w.nextNode())) {
        const v = tn.nodeValue, i0 = v.indexOf("→" + L.pod); if (i0 < 0) continue;
        const mk = L.otherPol ? Number(L.r.price || 0).toLocaleString("en-US") : yen(q.freight);
        const i = v.indexOf(mk, i0); if (i < 0) continue;
        let e = i + mk.length;
        if (L.otherPol) { const k = v.slice(e).search(/[）)]/); if (k >= 0) e += k; }
        const sp = DOC.createElement("span"); sp.setAttribute("data-u24ship", "1"); sp.textContent = s;
        const r = tn.splitText(e); r.parentNode.insertBefore(sp, r); n++;
        break;
      }
    });
    if (SHIPQ.test(q0) && ok.length) n += shipTags(box.content, ok);
    if (!n) return html;
    cnt("ship");
    const d = DOC.createElement("div"); d.appendChild(box.content); return d.innerHTML;
  }
  // 「合計 ¥30,000」「約3万円」：前提の送料のどれとも合わない時だけ札（商品代・関税などの行は見ない）
  function shipTags(root, ok) {
    let n = 0;
    const near = (a, ab) => ok.some((v) => v > 0 && Math.abs(a - v) <= (ab ? v * 0.1 : 1));
    const RE = /(約|およそ|だいたい|ざっと|~|〜)?\s*(?:[¥￥]\s?(\d{1,3}(?:,\d{3})+|\d+)|(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?)\s?(万)?円)(\s?(?:前後|程度|くらい|ほど))?/g;
    [...root.querySelectorAll("tr, li, p, h3, h4, div")].forEach((el) => {
      if (el.closest(".v116aiq-pre, .v92ai-note, .ci, .v119aiw-st") || (el.tagName === "DIV" && el.querySelector("p, li, tr, div"))) return;
      if (el.tagName !== "TR" && el.closest("tr")) return;
      const t = (el.textContent || "").replace(/\s+/g, " "); if (!t || t.length > 400 || TAGD.test(t) || NOTSHIP.test(t)) return;
      const ship = /送料|運賃|輸送費|物流費|船賃|フレート|LCL|FCL|海上/i.test(t), sum = /合計|総額|トータル|総計/.test(t);
      if (!ship && !sum) return;
      const w = DOC.createTreeWalker(el, NodeFilter.SHOW_TEXT); let tn; const todo = [];
      while ((tn = w.nextNode())) {
        RE.lastIndex = 0; let m; const v = tn.nodeValue;
        while ((m = RE.exec(v))) {
          const man = !!m[4]; if (!man && !sum) continue; // 「¥30,000」の書き方の送料の行は 22.16 が見ている
          const a = m[2] != null ? +m[2].replace(/,/g, "") : +m[3].replace(/,/g, "") * (man ? 10000 : 1);
          if (!(a >= 1000) || near(a, !!(m[1] || m[5] || man))) continue;
          todo.push([tn, m.index + m[0].length]);
        }
      }
      todo.reverse().forEach(([nd, i]) => { nd.nodeValue = nd.nodeValue.slice(0, i) + M("（別の計算）", " (different basis)", "（不同算法）", " (otro cálculo)") + nd.nodeValue.slice(i); n++; cnt("shipTag"); });
    });
    return n;
  }
  V.shipTotals = shipTotals;
  function wrapPost() {
    try {
      const f0 = W.v92aiPost;
      if (typeof f0 !== "function" || f0.__u24ai) return;
      const g = function (x, ctx) {
        const r = f0.apply(this, arguments);
        if (!on("ship")) return r;
        return thenMap(r, (y) => { if (!y || typeof y.a !== "string") return y; const a = shipTotals(y.a, String((ctx && ctx.q0) || "")); if (a !== y.a) y.a = a; return y; });
      };
      copyMarks(f0, g); g.__u24ai = 1;
      try { v92aiPost = g; } catch (e) { /* 下で入れる */ } // eslint-disable-line no-global-assign, no-undef
      if (W.v92aiPost !== g) W.v92aiPost = g;
    } catch (e) { err("wrapPost", e); }
  }
  wrapPost();

  /* ════════════ brain（いちばん外）：利用者が送った質問の時だけ、上の準備と後始末をする ════════════ */
  if (typeof W.brain === "function" && !W.brain.__u24ai) {
    const b0 = W.brain;
    const g = function (q, opts) {
      const raw = String((opts && opts.raw) || q || "").trim();
      const src = on() ? srcOf(raw) : "";
      if (!src) return b0.apply(this, arguments);
      const undo = [];
      let quick = false, r;
      const S = askNew(raw);
      try { S.parts = splitOf(raw); S.ef = on("fast") && !S.parts ? hsEffort(raw) : ""; } catch (e) { err("ask", e); }
      try {
        // p1：聞いていることが別にある質問は、STEP の早い答えを通さない（この呼び出しの同期の間だけ）
        const sk = on("p1") ? startKind(raw) : "";
        const up = aiUp(), kr = sk ? kindReg(raw) : "";
        const A = W.V119AIQ;
        if (sk && A && A.opt && ((sk === "topic" && !kr) || up)) {
          const o1 = A.opt.start, o2 = A.opt.reg, cs = W.v92coreSteps;
          A.opt.start = false; if (kr && up) A.opt.reg = false;
          W.v92coreSteps = () => null;
          undo.push(() => { A.opt.start = o1; A.opt.reg = o2; W.v92coreSteps = cs; });
          quick = up && (sk === "start" || !!kr); // 登録データの答えがそのまま合う質問は、すぐ出す
          cnt("p1_" + sk + (kr ? "_" + kr : ""));
        }
        if (quick && src === "dw") { const c = W.V120AIW.cfg, s0 = c.dwSoftMs; c.dwSoftMs = V.cfg.startMs; undo.push(() => { c.dwSoftMs = s0; }); }
        if (src === "dw") dwSent(raw);
      } catch (e) { err("before", e); }
      try { r = b0.apply(this, arguments); } finally { undo.forEach((f) => { try { f(); } catch (e) { err("undo", e); } }); }
      let e0 = null;
      try {
        if (src === "dw") { const d = DW(); e0 = d && d.L.length ? d.L[d.L.length - 1] : null; if (e0 && norm(e0.q0) !== norm(raw)) e0 = null; }
        else { const a = AW(); e0 = a ? a.L.filter((x) => norm(x.q0) === norm(raw)).pop() || null : null; if (e0 && quick) { const e1 = e0; setTimeout(() => { try { AW().fire(e1, "fix"); } catch (x) { err("fire", x); } }, V.cfg.startMs); } }
        if (e0 && r && typeof r.then === "function") watch(e0, src === "dw");
      } catch (e) { err("after", e); }
      return src === "dw" ? thenMap(r, (x) => dwFix(e0, x)) : r;
    };
    copyMarks(b0, g); g.__u24ai = 1;
    try { brain = g; } catch (e) { /* 下で入れる */ } // eslint-disable-line no-global-assign, no-undef
    if (W.brain !== g) W.brain = g;
  }

  V.on = () => { V.sw = true; offMsSet(); return V; };
  V.off = () => { V.sw = false; offMsSet(); return V; };
})();
