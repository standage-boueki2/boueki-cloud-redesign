/* 22.17 word（2026-12-13 大森さん「既定で外した6つを22.17で入れて」）：22.16 word（用語を押すと短い説明の1つの形）を既定で効くようにする。
   ・読み込んだ時に V116WORD.sw = true（v116 の setter がその場で切り替える：22.12 の訳語・22.13 の添え字を外し、印を押すと1〜2行の窓）。
   ・opt.ja（既定 true）：日本語の時だけ入れる。英・中・西は 22.16.2 と同じ見え方（22.12 の訳語・22.13 の添え字・前の窓のまま）。
     言語の切り替え（i18nSet）を一番外で包み、切り替える前に V116WORD.sw を入れ切りする（v116 の包みが印を外す・添え字を戻す）。
   ・切り替え：V117WORD.sw = false で 22.16.2 と同じ（V116WORD.sw を読み込む前の値〔false〕に戻す）。V117WORD.opt.* で直しを1つずつ外せる。
   ・最後のエラーは V117WORD.err。 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.V117WORD === false) return;
  const V = (W.V117WORD = W.V117WORD && typeof W.V117WORD === "object" ? W.V117WORD : {});
  if (V.__v117word) return;
  V.__v117word = 1;
  V.ver = "22.17 word";
  V.opt = Object.assign({ on: true, ja: true, aiz: true }, V.opt || {});
  V.err = null;
  const err = (k, e) => { try { V.err = "rd " + k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 400); } catch (x) { /* 記録だけ */ } };
  const U = W.V116WORD && W.V116WORD.__v116word ? W.V116WORD : null;
  if (!U) { V.err = "V116WORD が無い（22.16 word の層の後に読む）"; return; }
  const u0 = U.sw; // 22.16.2 の値（既定 false）
  let sw = V.sw == null ? V.opt.on !== false : V.sw !== false;
  // いまの言語（i18nSet が I18N.lang を先に書く。無ければ選ぶ欄）
  const curLang = () => { try { const v = (typeof I18N !== "undefined" && I18N && I18N.lang) || ((D.getElementById("lang") || {}).value) || "ja"; return String(v); } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const want = (l) => sw && (V.opt.ja === false || /^ja/.test(String(l || curLang())));
  function apply(l) {
    try { const on = want(l); if (U.sw !== (on ? true : u0)) U.sw = on ? true : u0; } catch (e) { err("apply", e); }
  }
  try { Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; apply(); try { aizPass(); } catch (x) { err("aiz sw", x); } } }); } catch (e) { err("sw", e); }
  V.apply = apply;
  // 言語の切り替え：v116 の包み（印を外す・添え字を戻す）より外側で、先に入れ切り
  try {
    const s0 = W.i18nSet;
    if (typeof s0 === "function" && !s0.__v117word) {
      const g = function (l) {
        try { apply(typeof I18N_LANGS !== "undefined" && I18N_LANGS && !I18N_LANGS[l] ? "ja" : l || "ja"); } catch (x) { err("i18nSet", x); } // eslint-disable-line no-undef
        const r = s0.apply(this, arguments);
        try { aizSoon(true); } catch (x) { err("aiz lang", x); } // 言語を変えた後：用語の行をその言語で作り直す（v116 が印を外すため）
        return r;
      };
      g.__v117word = 1;
      W.i18nSet = g;
    }
  } catch (e) { err("i18nSet", e); }
  apply();

  /* ───────── 第26回 UAT：新規商品登録のヒアリング（AI商社マンの質問）の用語（V117WORD.opt.hear） ─────────
     P1 が HSコード・FOB・インコタームズ・MOQ に迷って「わからない（あとで）」で飛ばしていた。
     ①問いが描かれたらすぐ印を付ける：ヒアリングの吹き出しは答えるたびに全部描き直す（fillRender）。v116 の見直しは描いた 1.8秒後なので、
       問いを読み始めた時に印がまだ無い。→ fillRender の後に1回だけ見直す（v116 の pass＝1回 10ms まで・描き直しは呼ばない）。
     ②「これは 〇〇 に使われます。」の行（.ci）の用語：v116 は .ci（AI の答えの出どころの行）に印を付けない決まり。
       ヒアリングの .ci は出どころではなく「何に使うか」の説明で、B/L・FCL/LCL・EPA などが説明なしで出る。
       → ヒアリングの吹き出しの .ci（「これは」で始まる行）だけ、同じ印（abbr.w16-t・押すと同じ窓）を付ける。 */
  const N = (V.n = { kick: 0, ci: 0 });
  let RX = null, ALT = null;
  const ESC = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  function dict() {
    if (RX) return;
    ALT = new Map();
    const put = (a, y, k) => { if (a && !ALT.has(a)) ALT.set(a, { k, ctx: y.ctx ? new RegExp(y.ctx) : null, nb: y.nb ? new RegExp(y.nb) : null, na: y.na ? new RegExp(y.na) : null }); };
    const M = new Map(); (W.V113WORD_M || []).forEach((y) => { if (y && y.k && !M.has(y.k)) M.set(y.k, y); });
    (W.V116WORD_X || []).forEach((y) => (y.m || []).forEach((a) => put(a, y, y.k)));
    (W.V113WORD_M || []).forEach((y) => { if (y.add) (y.m || []).forEach((a) => put(a, y, y.k)); });
    (W.V112WORD_G || []).forEach((y) => (y.m || []).forEach((a) => put(a, M.get(y.same || y.k) || y, y.same || y.k)));
    const L = [...ALT.keys()].sort((a, b) => b.length - a.length);
    RX = L.length ? new RegExp(L.map((a) => (/^[A-Za-z0-9]/.test(a) ? "(?<![A-Za-z0-9\\-_/.])" : "") + ESC(a) + (/[A-Za-z0-9]$/.test(a) ? "(?![A-Za-z0-9\\-])" : "")).join("|"), "g") : null;
  }
  const SEEN = new WeakSet();
  function markCi() {
    if (V.opt.hear === false || !want()) return 0;
    const ch = D.getElementById("fchat"); if (!ch) return 0;
    dict(); if (!RX) return 0;
    let made = 0;
    ch.querySelectorAll(".m.a .ci").forEach((ci) => {
      if (!/^\s*これは/.test(ci.textContent || "")) return;
      const tw = D.createTreeWalker(ci, NodeFilter.SHOW_TEXT); const nodes = [];
      for (let t = tw.nextNode(); t; t = tw.nextNode()) if (!SEEN.has(t) && !(t.parentElement && t.parentElement.closest("abbr"))) nodes.push(t);
      nodes.forEach((t) => {
        SEEN.add(t);
        const v = t.data; RX.lastIndex = 0; let m, g = 0; const hits = [];
        while ((m = RX.exec(v)) && g++ < 10) {
          const x = ALT.get(m[0]); if (!x) continue;
          const before = v.slice(0, m.index), after = v.slice(m.index + m[0].length);
          if (x.ctx && !x.ctx.test(before.slice(-24) + " " + after.slice(0, 24))) continue;
          if (x.nb && x.nb.test(before)) continue;
          if (x.na && x.na.test(after)) continue;
          if (/^\s*[（(][^）)]{0,40}?[぀-ヿ一-鿿]/.test(after)) continue; // すぐ後ろに日本語の説明がある
          hits.push([m.index, m[0].length, x.k]);
        }
        for (let j = hits.length - 1; j >= 0; j--) {
          const [ix, len, k] = hits[j];
          if (!t.parentNode || ix + len > t.data.length) continue;
          const mid = t.splitText(ix); SEEN.add(mid.splitText(len));
          const ab = D.createElement("abbr");
          ab.className = "w16-t"; ab.tabIndex = 0;
          ab.setAttribute("data-kterm", k); ab.setAttribute("data-w16k", k);
          try { ab.setAttribute("aria-description", (W.V116WORD_T && W.V116WORD_T.tap && W.V116WORD_T.tap[0]) || "押すと説明"); } catch (e) { /* 無視 */ }
          mid.parentNode.replaceChild(ab, mid); ab.appendChild(mid); SEEN.add(mid);
          if (V.opt.name !== false) ab.setAttribute("aria-label", String(mid.data || "").trim());
          const blk = ab.closest(".c") || D.getElementById("well") || D.body;
          const same = [...blk.querySelectorAll(".k-term:not(.k-t2):not(.k-termdemo),abbr.w16-t:not(.w16-t2)")].some((y) => y !== ab && (y.getAttribute("data-kterm") || "") === k);
          if (same) ab.classList.add("w16-t2");
          made++;
        }
      });
    });
    N.ci += made;
    return made;
  }
  V.markCi = markCi;

  /* ───────── 印の順番（V117WORD.opt.order） ─────────
     v116 の③は「印の無かった所にも印」＝今のアプリの印（rd の .k-term）と zt の印（.k7-term）が先にあって、その残りに付ける作り。
     ところが rd の印は描き直しの見張りの 0.7〜2.2秒後、zt の印は手が空いた時なので、重い画面（全部の層）では v116 の見直し（1.8秒後）が先に来て、
     rd・zt が付けるはずの語（中古車の JEVIC・酒類の商品の HSコード・MOQ・総評の EPA など）まで v116 の印になり、rd・zt はその語を飛ばしていた
     （abbr の中は見ない決まり）＝22.16.2 で付いていた rd・zt の印が無くなる（全部の層の回帰の t_term・t_692_c で見つけた）。
     → v116 が見直しを始める時（opt.mark を読む時）に、先に rd の termScan と zt の termRun をその場で1回ずつ動かす。v116 はその残りだけに付ける。
       rd は 0.4秒に1回まで、zt は毎回（見た文字を飛ばすので軽い）。タイマー・見張りは足さない。 */
  /* ───────── 読み上げ・道具の読み方の所（V117WORD.opt.nomark・opt.name） ─────────
     ①22.09 cty（No.730／692）は、AI の文（総評・理由・リスク・最初の一歩・全部の列の要点）を「1文ずつの span（data-noterm・contenteditable=false・class に aians）」に
       組み直し、「用語のエンジン 3つ（rd・zt・22.12）が触らない」と決めた所。UAT の人の道具（read_page など）は、要素ごとの直下の文字を読み、名前の無い abbr を空にするため、
       文の中に印があると「日本との の原産地」のように語が抜け・順番が崩れる。v116 の付けない所（HARD）にはこの印が無く、4つ目のエンジンとして中に印を付けていた
       （全部の層の回帰の t_692_c・t_cty9 で見つけた）。→ v116 の見直しの前に、その所へ v116 の「付けない」印（data-w16no）を付ける。
     ②v116 の印（abbr.w16-t）には名前（aria-label）が無く、道具の読み方では語が空になる（rd の印は「語（押すと説明）」の名前あり）。→ 付いた印に、語そのものを名前として足す。 */
  const NOSEL = "[data-noterm][contenteditable=false]:not([data-w16no]),[data-noterm][class*=aians]:not([data-w16no])";
  const rootsOf = () => [D.getElementById("well"), D.getElementById("v110mob")].filter(Boolean);
  function tagNo() {
    if (V.opt.nomark === false) return;
    rootsOf().forEach((r) => { const L = r.querySelectorAll(NOSEL); for (let i = 0; i < L.length; i++) L[i].setAttribute("data-w16no", "w17"); N.no = (N.no || 0) + L.length; });
  }
  function nameMarks() {
    if (V.opt.name === false || !want()) return;
    rootsOf().forEach((r) => { const L = r.querySelectorAll("abbr.w16-t:not([aria-label])"); for (let i = 0; i < L.length; i++) { const t = String(L[i].textContent || "").replace(/\s+/g, " ").trim(); if (t) L[i].setAttribute("aria-label", t); } });
  }
  V.nameMarks = nameMarks;
  try {
    let nm0 = (U.n && +U.n.mark) || 0, qd = false;
    if (U.n) Object.defineProperty(U.n, "mark", {
      configurable: true, enumerable: true,
      get: () => nm0,
      set(v) { const up = v > nm0; nm0 = v; if (up && !qd) { qd = true; queueMicrotask(() => { qd = false; try { nameMarks(); } catch (e) { err("name", e); } }); } },
    });
  } catch (e) { err("name", e); }

  let mk0 = U.opt.mark !== false, lastPre = -1e9, inPre = false;
  // rd の termScan は画面ぜんぶを見る（重い）ので 0.4秒に1回まで。zt の termRun は見た文字を飛ばす（軽い）ので、v116 の見直しの度に（続きの回も）先に動かす
  //   （スマホ幅の重い画面では、v116 の続きの回の間に描かれた文字に v116 が先に付け、zt の JEVIC が付かなかった）
  // ③ rd の termScan を早めに動かすと、描いた直後にまだ見えていて、その後に別の層が隠す所（rd_case の注の「？」へ移す k-qhide・関税の表の要らない列・
  //   v107c の税の内訳など）にも rd の印が付く（22.16.2 では rd の見直しが隠れた後に来るので付かない＝食品の商品の画面で 4 → 78）。
  //   → ここで付けた rd の印だけを覚えておき（DOM には何も書かない）、次の見直しの前に、隠れたままのものを元の文字に戻す（V117WORD.opt.preclean）。
  const mine = new Set();
  let pct = 0;
  function preClean() {
    if (!mine.size) return;
    if (V.opt.preclean === false) { mine.clear(); return; }
    // 22.27：先に全部測ってから、まとめて戻す（前は1つ戻すたびに画面全体の配置を計算し直していた。戻すのは隠れている物だけなので、ほかの物の見え方は変わらない）
    const off = [];
    for (const m of mine) {
      if (!m.isConnected) { mine.delete(m); continue; }
      if (m.getClientRects().length) continue;
      off.push(m);
    }
    for (const m of off) {
      const pa = m.parentNode; mine.delete(m);
      if (!pa || !m.classList.contains("k-term")) continue;
      m.replaceWith(D.createTextNode(m.textContent || ""));
      try { pa.normalize(); } catch (e) { /* 無視 */ }
      N.unpre = (N.unpre || 0) + 1;
    }
  }
  function pre(full) {
    const R = W.RDX;
    if (full && R && typeof R.termScan === "function") {
      preClean();
      const wl = D.getElementById("well");
      const b0 = wl && V.opt.preclean !== false ? new Set(wl.querySelectorAll("abbr.k-term")) : null;
      const made = R.termScan(); N.pre = (N.pre || 0) + 1;
      if (made && b0) {
        const L = wl.querySelectorAll("abbr.k-term"); for (let i = 0; i < L.length; i++) if (!b0.has(L[i])) mine.add(L[i]);
        // 最後の見直し（11秒後）の後に隠れる所もあるので、覚えた印がある間は 2.5秒後に1回だけ見直す（続けて回るタイマーにはしない）
        if (mine.size && !pct) pct = setTimeout(() => { pct = 0; try { preClean(); } catch (e) { err("preclean", e); } }, 2500);
      }
    }
    const Z = W.V107ztAPI;
    // zt の見直しは1回 6ms まで（続きは 60ms 後）。続きが残る間（6ms を超えた回）は、ここで最大4回まで続ける
    if (Z && typeof Z.termRun === "function") for (let i = 0; i < 4; i++) { const t = performance.now(); Z.termRun(); N.zt = (N.zt || 0) + 1; if (performance.now() - t < 5) break; }
  }
  try {
    Object.defineProperty(U.opt, "mark", {
      configurable: true, enumerable: true,
      get() {
        if (mk0 && !inPre && want()) try { tagNo(); } catch (e) { err("nomark", e); }
        if (mk0 && !inPre && V.opt.order !== false && want()) {
          const t = performance.now(), full = t - lastPre > 400;
          if (full) lastPre = t;
          inPre = true; try { pre(full); } catch (e) { err("order", e); } finally { inPre = false; }
        }
        return mk0;
      },
      set(v) { mk0 = v !== false; },
    });
  } catch (e) { err("order", e); }

  let kt = 0, rounds = 0;
  // v116 の見直しは1回 10ms まで（続きは手が空いた時＝重い時は 1秒近く後）。ヒアリングの画面は描き直すたびに吹き出しの文字が全部新しくなるので、
  // ここでは続けて最大4回見直して、画面の下の注まで一度に付ける。1回が 9ms より短ければ終わり（続きが無い）。
  // それでも続きが残る時（重い時・答えた問いが多く吹き出しが長い時）は、手が空くのを待たずに 50ms 後にもう1回。1回の描き直しにつき 3回まで（続けて回るタイマーにしない）。
  function run() {
    N.kick++;
    let more = false;
    if (U.mark) for (let i = 0; i < 4; i++) { U.mark(); more = !!(U.n && U.n.ms >= 9); if (!more) break; }
    markCi();
    if (more && rounds < 3) { rounds++; N.round = (N.round || 0) + 1; kt = setTimeout(() => { kt = 0; try { run(); } catch (e) { err("kick", e); } }, 50); }
  }
  // 答えた後は描き直しが続けて数回来る（1回の答えで 3〜4回）。最後の描き直しの 60ms 後に1回だけ
  function kick() {
    if (V.opt.hear === false || !want()) return;
    if (kt) clearTimeout(kt);
    rounds = 0;
    kt = setTimeout(() => { kt = 0; try { run(); } catch (e) { err("kick", e); } }, 60);
  }
  try {
    const f0 = W.fillRender;
    if (typeof f0 === "function" && !f0.__v117word) {
      const g = function () { const r = f0.apply(this, arguments); try { kick(); } catch (x) { err("fillRender", x); } return r; };
      g.__v117word = 1;
      W.fillRender = g;
    }
  } catch (e) { err("fillRender", e); }
  // ヒアリングの画面は、寸法の欄などで fillRender を通らずに描き直すことがある → 画面の描き直し（RDX.after）でも、ヒアリングの画面の時だけ同じ1回
  try {
    const R = W.RDX;
    if (R && typeof R.after === "function" && !R.after.__v117word) {
      const a0 = R.after;
      const g = function () { const r = a0.apply(this, arguments); try { if (typeof cur !== "undefined" && cur === "up") kick(); } catch (x) { /* 無視 */ } return r; }; // eslint-disable-line no-undef
      g.__v117word = 1;
      R.after = g;
    }
  } catch (e) { err("after", e); }

  /* ───────── AI の欄のすぐ下の「用語」の行（V117WORD.opt.aiz・既定 true。12/14 まとめ役の決め） ─────────
     22.09 cty は AI の文（規制を調べる・販売先国の総評・理由など）を「1文ずつの span（data-noterm・contenteditable=false・class に aians）」に組み直し、
     中には印を付けない（UAT の人の道具で全文を読めるように）と決めた。そのため AI の答えに出る略語（KEBS・KRA・RTA・UN3166・IATA・PI 966・IMDG など）は
     説明が無いまま（/L-all の6画面の洗い出しで t:2 の規制を調べるに 7語）。
     → AI の欄の中には手を入れず、欄のすぐ下（欄の外）に1行「用語：KEBS＝ケニア基準局／KRA＝ケニア歳入庁／…」を足す。
     ・入れる語：AI の欄の文に出てきた語のうち、辞書（V116WORD_X・V113WORD_M の足し・V112WORD_G。v116 と同じ順・前後の条件）にある英字の語だけ。
       22.12 の PI（見積書）は後ろに数字が来る時は当たらない決まり。「PI 966」のような IATA の包装基準の番号は、ここだけの1語として入れる（意味は下の PIN）。
     ・語の印は v116 と同じ abbr.w16-t（押すと同じ説明の窓・名前〔aria-label〕＝語・aria-description＝押すと説明）。意味は辞書の短い名前（無ければ1行の意味の最初の区切りまで）。
       印と意味の所には data-noterm（ほかの用語のエンジン〔zt・22.12 の添え字・zu〕が中に印を足さない）。行には data-w16no（v116 も足さない）・data-noi18n（言語ごとに作る）。
     ・4言語：日本語以外は v116 が動かない（V117WORD.opt.ja）ので、この行の印を押した時の窓（V116WORD.open）・閉じる・印の見た目は、ここで受け持つ。
     ・置き場所：AI の欄を含む段落・箱（p・div など）のすぐ後ろ（22.10 zs の畳みの見出し・rd の「続き」が後ろに付いていればその後ろ）。箇条（li など）は、その中の最後。
       表の枠（td・th）の中の AI の文は、表の下に1行（表だけを包む枠があればその下）。
       AI の欄が見えていない所（畳まれた注・隠れた列）には出さない。語が無ければ出さない。前と同じ中身なら作り直さない。
     ・いつ動くか：日本語は v116 の見直しの終わり（V116WORD.n.pass が増えた時）。日本語以外は画面が描かれた後（RDX.after）の 1.8秒・6.5秒と、押した 1.2秒後に1回ずつ。
       見張り（MutationObserver）と繰り返しのタイマーは使わない。 */
  const AIZ_SPAN = ".v109c-w[data-noterm],[data-noterm][contenteditable=false]";
  const AIZ_BLK = "p,li,td,th,dd,dt,div,section,blockquote";
  const AIZ_IN = /^(LI|DD|DT)$/;
  const AIZ_STICK = ".zs-sum,.rd-more";
  const L4 = (l) => (/^en/.test(l) ? "en" : /^zh/.test(l) ? "zh" : /^es/.test(l) ? "es" : "ja");
  const LI4 = { ja: 0, en: 1, zh: 2, es: 3 };
  const AZT = {
    lab: { ja: "用語：", en: "Terms: ", zh: "术语：", es: "Términos: " },
    eq: { ja: "＝", en: " = ", zh: "＝", es: " = " },
    sep: { ja: "／", en: " / ", zh: "／", es: " / " },
    dot: { ja: "・", en: ", ", zh: "、", es: ", " },
  };
  // IATA の危険物規則（DGR）の包装基準（Packing Instruction）の番号。リチウム電池は 965〜970（966＝機器と同じ箱に入れた電池・967＝機器に組み込んだ電池）
  //   出どころ：IATA Lithium Battery Guidance Document（https://www.iata.org/en/programs/cargo/dgr/lithium-batteries/）
  const PIN = {
    ja: "航空便の危険物の包装基準の番号（電池は入れ方ごとに番号が違う）",
    en: "Packing Instruction number in the air dangerous goods rules (batteries have one for each way of packing)",
    zh: "航空危险品的包装说明编号（电池按包装方式分别编号）",
    es: "Número de instrucción de embalaje de las normas aéreas de mercancías peligrosas (las baterías tienen uno por cada forma de embalaje)",
  };
  const PIRX = /(?<![A-Za-z0-9\-_/.])PI\s?(\d{3})(?![0-9])/g;
  let RX2 = null, ALT2 = null;
  function aizDict() {
    if (RX2) return;
    ALT2 = new Map();
    const parts = [];
    const M = new Map(); (W.V113WORD_M || []).forEach((y) => { if (y && y.k && !M.has(y.k)) M.set(y.k, y); });
    const put = (a, y, k, pre0, post0) => {
      if (!a || ALT2.has(a) || !/^[A-Za-z]/.test(a)) return;
      ALT2.set(a, { k, ctx: y && y.ctx ? new RegExp(y.ctx) : null, nb: y && y.nb ? new RegExp(y.nb) : null, na: y && y.na ? new RegExp(y.na) : null });
      parts.push({ len: a.length, src: (pre0 || "(?<![A-Za-z0-9\\-_/.])") + ESC(a) + (post0 || (/[A-Za-z0-9]$/.test(a) ? "(?![A-Za-z0-9\\-])" : "")) });
    };
    (W.V116WORD_X || []).forEach((y) => { if (y && y.k) (y.m || [y.k]).forEach((a) => put(a, y, y.k)); });
    (W.V113WORD_M || []).forEach((y) => { if (y && y.add) (y.m || []).forEach((a) => put(a, y, y.k)); });
    (W.V112WORD_G || []).forEach((y) => { if (y) (y.m || []).forEach((a) => put(a, M.get(y.same || y.k) || y, y.same || y.k, y.pre, y.post)); });
    parts.sort((a, b) => b.len - a.len);
    RX2 = parts.length ? new RegExp(parts.map((p) => p.src).join("|"), "g") : /(?!)/g;
  }
  const zts = () => { try { return W.V107ztAPI && W.V107ztAPI.terms ? W.V107ztAPI.terms() : W.V107ZT_TERMS || []; } catch (e) { return []; } };
  // 1行の意味：辞書の短い名前（22.12 の訳語・22.13 の short）。無ければ 1行の意味（22.16・22.13・zt）の最初の区切りまで（区切りまでが語そのものなら次の区切り）
  function meanOf(k, surf, l) {
    const X = (W.V116WORD_X || []).find((y) => y && y.k === k && !y.w17 && (y.ja || y.en));
    const M = (W.V113WORD_M || []).find((y) => y && y.k === k);
    const G = (W.V112WORD_G || []).find((y) => y && (y.same || y.k) === k && y[l]);
    const s = (G && G[l]) || (M && M.short && M.short[l]) || (l === "ja" && X && X.s) || "";
    if (s) return String(s).trim();
    const z = zts().find((y) => y && (y.k === k || (y.lat || []).indexOf(surf) >= 0));
    let m = String((X && X[l]) || (M && M[l]) || (z && z.t && z.t[l]) || "").replace(/\s+/g, " ").trim();
    if (!m) return "";
    const lat = String(k).replace(/[^A-Za-z0-9 ]/g, " ").trim();
    const hasK = (t) => !!lat && new RegExp("(^|[^A-Za-z0-9])" + ESC(lat) + "([^A-Za-z0-9]|$)", "i").test(t);
    const ps = (l === "ja" || l === "zh" ? m.split(/[。；;]/) : m.split(/;\s|:\s|,\s|\.\s|\.$/)).map((x) => x.trim()).filter(Boolean);
    let t = ps[0] || m;
    if ((hasK(t) || t.length < 4) && ps[1]) t = ps[1];
    const ci = t.search(/[：:]/);
    if (ci > 0 && hasK(t.slice(0, ci)) && t.slice(ci + 1).trim()) t = t.slice(ci + 1).trim();
    return t;
  }
  // AI の欄の文から、辞書の語（出てきた順）
  function hitsOf(txt, out) {
    aizDict();
    RX2.lastIndex = 0; let m, g = 0;
    while ((m = RX2.exec(txt)) && g++ < 80) {
      const x = ALT2.get(m[0]); if (!x) continue;
      const before = txt.slice(0, m.index), after = txt.slice(m.index + m[0].length);
      if (x.ctx && !x.ctx.test(before.slice(-24) + " " + after.slice(0, 24))) continue;
      if (x.nb && x.nb.test(before)) continue;
      if (x.na && x.na.test(after)) continue;
      out.push({ ix: out.base + m.index, k: x.k, s: m[0] });
    }
    PIRX.lastIndex = 0; g = 0;
    while ((m = PIRX.exec(txt)) && g++ < 20) out.push({ ix: out.base + m.index, k: "PI#", s: "PI " + m[1], pi: 1 });
    out.base += txt.length + 1;
  }
  const aizLocked = () => { try { return !!(W.RDX && W.RDX.locked && W.RDX.locked()); } catch (e) { return false; } };
  const aizOn = () => sw && V.opt.aiz !== false && !aizLocked();
  // 行の置き場所（試験の洗い出し〔audit117.mjs〕も同じ決まりで探す）
  function aizHost(sp, root) {
    const b = sp.parentElement && sp.parentElement.closest(AIZ_BLK);
    if (!b || b === root || !root.contains(b)) return { el: sp, inside: false };
    // 表の枠（td・th）の中の AI の文：枠の中は狭い（スマホ幅で 86px など）ので、表の下に1行（表だけを包む枠〔横に動かす枠など〕があればその下）
    const tb = sp.closest("table");
    if (tb && tb !== root && root.contains(tb)) { const pa = tb.parentElement; return { el: pa && pa !== root && root.contains(pa) && pa.children.length === 1 ? pa : tb, inside: false }; }
    return { el: b, inside: AIZ_IN.test(b.tagName) };
  }
  function aizLineOf(el, inside) {
    if (inside) return el.querySelector(":scope > .w17-aiz");
    let x = el.nextElementSibling;
    while (x && !x.classList.contains("w17-aiz") && x.matches(AIZ_STICK)) x = x.nextElementSibling;
    return x && x.classList.contains("w17-aiz") ? x : null;
  }
  function aizCss() {
    if (D.getElementById("w17aiz-css")) return;
    const s = D.createElement("style"); s.id = "w17aiz-css";
    s.textContent = ".w17-aiz{display:block;margin:4px 0 8px;font-size:.9em;line-height:1.7;color:#475569;overflow-wrap:anywhere}"
      + ".w17-aiz .w17-aizl{font-weight:700;color:#334155}"
      // 印の見た目は v116（html.w16 abbr.w16-t）と同じ。日本語以外（v116 が動かない時）も同じに見せる
      + ".w17-aiz abbr.w16-t{border-bottom:2px dotted #F08A1C;cursor:help;text-decoration:none;background:linear-gradient(transparent 60%,rgba(255,196,128,.32) 60%);border-radius:2px;padding:0 1px;color:inherit}"
      + ".w17-aiz abbr.w16-t::after{content:\"?\";content:\"?\" / \"\";display:inline-grid;place-items:center;width:15px;height:15px;margin-left:2px;border-radius:50%;background:#F26C0B;color:#fff;font:900 10px/1 \"Noto Sans JP\",sans-serif;vertical-align:2px}";
    (D.head || D.documentElement).appendChild(s);
  }
  function aizBuild(line, items, l) {
    line.textContent = "";
    const sp = (cls, t) => { const e = D.createElement("span"); e.className = cls; e.textContent = t; return e; };
    line.appendChild(sp("w17-aizl", AZT.lab[l]));
    const tap = (W.V116WORD_T && W.V116WORD_T.tap && W.V116WORD_T.tap[LI4[l]]) || "押すと説明";
    items.forEach((it, i) => {
      if (i) line.appendChild(sp("w17-aizs", AZT.sep[l]));
      const one = D.createElement("span"); one.className = "w17-aizi";
      it.s.forEach((s, j) => {
        if (j) one.appendChild(sp("w17-aizs", AZT.dot[l]));
        const ab = D.createElement("abbr");
        ab.className = "w16-t"; ab.tabIndex = 0;
        const key = it.pi ? s : it.k; // PI は 22.12 の PI（見積書）の窓にならないよう、番号つきの語を見出しに
        ab.setAttribute("data-kterm", key); ab.setAttribute("data-w16k", key);
        ab.setAttribute("aria-label", s); ab.setAttribute("aria-description", tap);
        ab.setAttribute("data-noterm", "1");
        if (it.mean) { ab.setAttribute("data-w17def", it.mean); if (l === "ja") ab.setAttribute("data-def", it.mean); }
        ab.textContent = s;
        one.appendChild(ab);
      });
      if (it.mean) { const m = sp("w17-aizm", AZT.eq[l] + it.mean); m.setAttribute("data-noterm", "1"); one.appendChild(m); }
      line.appendChild(one);
    });
  }
  let aizBusy = false;
  function aizPass() {
    if (aizBusy) return 0;
    const rs = rootsOf();
    if (!aizOn()) { rs.forEach((r) => r.querySelectorAll(".w17-aiz").forEach((x) => x.remove())); return 0; }
    aizBusy = true;
    const t0 = performance.now();
    let made = 0;
    try {
      const l = L4(curLang());
      const G = new Map();
      rs.forEach((r) => {
        const S = r.querySelectorAll(AIZ_SPAN);
        for (let i = 0; i < S.length; i++) {
          const sp = S[i];
          if (sp.parentElement && sp.parentElement.closest(AIZ_SPAN + ",.w17-aiz")) continue;
          if (!sp.getClientRects().length) continue;
          const h = aizHost(sp, r);
          let g = G.get(h.el);
          if (!g) { g = { h, hits: [] }; g.hits.base = 0; G.set(h.el, g); }
          hitsOf(sp.textContent || "", g.hits);
        }
      });
      const keep = new Set();
      G.forEach((g) => {
        if (!g.hits.length) return;
        g.hits.sort((a, b) => a.ix - b.ix);
        const by = new Map();
        g.hits.forEach((x) => { const id = x.pi ? "PI#" : x.k; let it = by.get(id); if (!it) { it = { k: x.k, pi: !!x.pi, s: [] }; by.set(id, it); } if (it.s.indexOf(x.s) < 0 && it.s.length < 6) it.s.push(x.s); });
        const items = [...by.values()];
        items.forEach((it) => { it.mean = it.pi ? PIN[l] : meanOf(it.k, it.s[0], l); });
        const sig = l + "|" + items.map((it) => it.k + ":" + it.s.join(",") + ":" + it.mean).join("|");
        const nMk = items.reduce((n, it) => n + it.s.length, 0);
        let line = aizLineOf(g.h.el, g.h.inside);
        if (line && line.getAttribute("data-w17sig") === sig && line.querySelectorAll("abbr.w16-t").length === nMk) { keep.add(line); return; }
        if (!line) {
          aizCss();
          line = D.createElement("div");
          line.className = "w17-aiz";
          line.setAttribute("data-w17aiz", "1"); line.setAttribute("data-w16no", "w17aiz"); line.setAttribute("data-noi18n", "1");
          if (g.h.inside) g.h.el.appendChild(line);
          else { let ref = g.h.el; while (ref.nextElementSibling && ref.nextElementSibling.matches(AIZ_STICK)) ref = ref.nextElementSibling; ref.after(line); }
        }
        aizBuild(line, items, l);
        line.setAttribute("data-w17sig", sig);
        keep.add(line); made++;
      });
      rs.forEach((r) => r.querySelectorAll(".w17-aiz").forEach((x) => { if (!keep.has(x)) { x.remove(); N.aizDel = (N.aizDel || 0) + 1; } }));
      N.aiz = (N.aiz || 0) + made; N.aizRun = (N.aizRun || 0) + 1;
      const dt = performance.now() - t0; N.aizMs = Math.round(dt * 10) / 10; if (dt > (N.aizMax || 0)) N.aizMax = N.aizMs;
    } catch (e) { err("aiz", e); } finally { aizBusy = false; }
    return made;
  }
  V.aiz = aizPass;
  V.aizHost = aizHost; V.aizLineOf = aizLineOf; // 確かめ用
  // 日本語以外（v116 が動かない時）：画面が描かれた後の 1.8秒・6.5秒と、押した 1.2秒後に1回ずつ（v116 と同じ間）
  let az1 = 0, az2 = 0, az3 = 0;
  function aizSoon(fast) {
    if (!aizOn()) return;
    const f = () => { try { aizPass(); } catch (e) { err("aiz", e); } };
    if (fast) { if (!az3) az3 = setTimeout(() => { az3 = 0; f(); }, 1200); return; }
    if (!az1) az1 = setTimeout(() => { az1 = 0; f(); }, 1800);
    if (!az2) az2 = setTimeout(() => { az2 = 0; f(); }, 6500);
  }
  V.aizSoon = aizSoon;
  // 日本語：v116 の見直しの終わり（finally の V116WORD.n.pass++）の後に1回
  try {
    let np0 = (U.n && +U.n.pass) || 0, aq = false;
    if (U.n) Object.defineProperty(U.n, "pass", {
      configurable: true, enumerable: true,
      get: () => np0,
      set(v) { np0 = v; if (!aq) { aq = true; queueMicrotask(() => { aq = false; try { aizPass(); } catch (e) { err("aiz", e); } }); } },
    });
  } catch (e) { err("aiz pass", e); }
  try {
    const R = W.RDX;
    if (R && typeof R.after === "function" && !R.after.__v117aiz) {
      const a0 = R.after;
      const g = function () { const r = a0.apply(this, arguments); try { if (!U.sw) aizSoon(false); } catch (x) { /* 無視 */ } return r; };
      g.__v117aiz = 1; g.__v117word = 1;
      R.after = g;
    }
  } catch (e) { err("aiz after", e); }
  // 押した時：この行の印を押すと説明の窓（日本語は v116 が先に受け取って同じ窓を開く。ここへは来ない）。日本語以外は窓の × ・外を押した時に閉じる
  let aizFor = null;
  function aizOpen(mk) {
    if (!U.open) return;
    U.open(mk);
    const d = D.querySelector(".w16-tp");
    if (d && !d.querySelector(".w16-tpm")) {
      const def = mk.getAttribute("data-w17def");
      if (def) { const p = D.createElement("p"); p.className = "w16-tpm"; p.textContent = def; const h = d.querySelector(".w16-tph"); if (h) h.after(p); else d.prepend(p); }
    }
    aizFor = mk; N.aizOpen = (N.aizOpen || 0) + 1;
  }
  const aizClose = () => { if (U.close) U.close(); aizFor = null; };
  W.addEventListener("click", (e) => {
    try {
      if (!aizOn()) return;
      const t = e.target; if (!t || !t.closest) return;
      if (t.closest(".w16-tp")) { if (!U.sw && t.closest("[data-w16x]")) { e.preventDefault(); e.stopImmediatePropagation(); aizClose(); } return; }
      const mk = t.closest(".w17-aiz abbr.w16-t");
      if (mk) {
        e.preventDefault(); e.stopImmediatePropagation();
        if (aizFor === mk && D.querySelector(".w16-tp")) aizClose(); else aizOpen(mk);
        return;
      }
      if (!U.sw) { if (aizFor && D.querySelector(".w16-tp")) aizClose(); aizSoon(true); }
    } catch (x) { err("aiz click", x); }
  }, true);
  W.addEventListener("keydown", (e) => {
    try {
      if (!aizOn() || U.sw) return;
      if (e.key === "Escape" && aizFor && D.querySelector(".w16-tp")) { const f = aizFor; aizClose(); if (f && f.focus) f.focus(); return; }
      const mk = e.target && e.target.closest ? e.target.closest(".w17-aiz abbr.w16-t") : null;
      if (mk && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopImmediatePropagation(); aizOpen(mk); const x = D.querySelector(".w16-tp [data-w16x]"); if (x) x.focus(); }
    } catch (x) { err("aiz key", x); }
  }, true);

  /* ───────── 書類の画面の「発行の前に直す手順」の SWIFT/BIC（V117WORD.opt.pi） ─────────
     22.13 pi は「22.12 の添え字が無い時」だけ、直し方の文に SWIFT/BIC の意味を書き足す（長い文）。
     1つの形（22.16 word）は 22.12 の添え字を作らないので、既定で入れると長い文になり、見える文字が 19字増える（/L-all の比べで見つけた）。
     1つの形では SWIFT/BIC に印が付き、押すと同じ意味（V113WORD_M の SWIFT/BIC）が出るので、22.16.2 と同じ短い文に戻す。
     V113PI.steps の結果の文だけを差し替える（手順の数・ボタン・順番は変えない）。英・中・西（1つの形を入れない）はもとから短い文。 */
  const PI_L = "通帳・銀行の案内のとおりに英語で入れます（SWIFT/BIC＝海外の送金で受け取る銀行を指すコード。銀行の案内に書いてあります）";
  const PI_S = "通帳・銀行の案内のとおりに英語で入れます（SWIFT/BIC も銀行の案内に書いてあります）";
  try {
    const P = W.V113PI;
    if (P && typeof P.steps === "function" && !P.steps.__v117word) {
      const s0 = P.steps;
      const g = function () {
        const r = s0.apply(this, arguments);
        try { if (V.opt.pi !== false && want() && r && Array.isArray(r.st)) r.st.forEach((x) => { if (x && x.how === PI_L) x.how = PI_S; }); } catch (x) { err("pi", x); }
        return r;
      };
      g.__v117word = 1;
      P.steps = g;
    }
  } catch (e) { err("pi", e); }
})();
