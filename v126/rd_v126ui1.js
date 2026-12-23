/* 22.26 ui1（両版に共通の画面の部品）：2つのレポート（Muse の 2版比較 UAT・CODEX の比較 UAT）の F40〜F43。見た目は rd_v126ui1.css。
   F40 やりとり（CODEX X10・X16〜23 P2 B・X24 最優先｜誤操作）：上の商品の選択欄が見えない位置でも、商品名・相手先・共有範囲が一覧と入力欄の両方で分かる。長い件名を切らない。
       ・入力欄の「宛先：全員・Cc：全員」の行の頭に「商品：〈いまの商品名〉」（共有範囲は入力欄の上の［社内のみ／共有］）。
         入力欄の下の「可視範囲：社内のみ」は、選んでいる［社内のみ］と同じ時は出さない（22.20 zy ms-scope の決め・22.25 では効いていなかった）＝文字を増やさない分
       ・見出し「この案件」は変えない（直接連絡の一覧には同じ会社の別の商品の件名の行もあるため。商品は入力欄と各行の件名で分かる）
       ・直接連絡（バイヤーとのメール）の行：名前の横に共有範囲の札「社外」。2行目は「相手：〈件名〉／〈本文の頭〉」で、件名は切らない。
         本文の頭は文の切れ目まで（文字の途中で切らない）。重なりの「【見本・商談の記録（日付）から】」は外す（日付は右の欄・見本は件名の【見本】にある）＝行の文字は増えない
       ・行（直接連絡・スレッド一覧）は「…」で切らずに折り返す（CSS）。スレッド一覧の2行目（本文の頭・70字）は文の切れ目まで
       ・商品の切り替え中の入力の守りは flow（F27）。ここは見せ方だけ。22.25 ui2 の C51（下書きの行の相手名・入力欄が覆う）は変えない
   F42 用語（CODEX X12）：「FOB 神戸」→「引渡条件 FOB（神戸港）」。FOB は押すと用語の説明（rd の用語の窓 k-term＝22.25 ui1 C46 の用語集と同じ辞書）。
       前提の札（上の帯・全画面）と、本文の中の「FOB 〈港〉」（見本の条件・受注・書類・AI の答え・提案）を同じ言い方に。V126UI1.incFix(文) は文字だけ直す（aiq などが使える）
   見張りのタイマー・MutationObserver は作らない（画面の切り替え RDX.after・前提の帯の描き直し RDX.jnyPaint・直接連絡の描き直し v70dealMsgPaint の後と、一度きりのタイマーだけ）。
   F43 の続き（opt.font）：本文の 14px 未満の文字を 14px（長い文は 16px）に・左のメニュー 16px・押せる高さ 44px（下の fontPass と CSS）。
   F43 の追加（opt.tile）：狭い札の見出しを語の途中で 2〜3字ずつ折らない（タスクの画面の「タスクの状況（件数）」の箱を空いている右まで広げる・札の見出しは語の切れ目で折る）。CSS だけ（html.v126u1-tile）。
   F43 の追加の続き（opt.orphan）：2行以上で最後の行が 2字以下（記号・括弧だけの行も）になる「取り残し」を、その文字の箱だけ行の長さをそろえて（text-wrap-style: balance・
       まず文節〔auto-phrase〕で、だめなら字の区切りで・3行以上はまず pretty）なくす。折れ目が語の途中（Intl.Segmenter の語の区切りでない所）になる時は使わない。
       字は足さない・小さくしない・行間も同じ。下の orphPass と CSS（html.v126u1-orphan）。
   切り替え：V126UI1.sw = false で 22.25 と同じ（apply() で戻る）。直しごと V126UI1.opt.msg / inc / list / fit / font / tile / orphan = false。エラーは V126UI1.err。 */
(function () {
  "use strict";
  var W = window, Dc = document, H = Dc.documentElement;
  var V = W.V126UI1 = W.V126UI1 || {};
  if (V.__v126ui1) return;
  V.__v126ui1 = 1;
  V.v = "22.26 ui1";
  V.err = V.err || [];
  if (typeof V.sw !== "boolean") V.sw = true;
  V.opt = Object.assign({ msg: true, inc: true, list: true, fit: true, font: true, tile: true, orphan: true }, V.opt || {});
  V.n = { cx: 0, sc: 0, row: 0, cut: 0, chip: 0, inc: 0, list: 0, fit: 0, f14: 0, f16: 0, f12: 0, ob: 0, obb: 0, obu: 0, obk: 0, ohw: 0, obn: 0, op: 0, oleft: 0, oms: 0, ow: 0, owd: 0, tw: 0, tg: 0, tc: 0, tp: 0, rp: 0, gw: 0, cow: 0, ofp: 0 };
  function err(w, e) { try { V.err.push(w + ": " + ((e && e.message) || e)); if (V.err.length > 40) V.err.shift(); } catch (x) { /* 無視 */ } }
  function on(k) { return V.sw !== false && V.opt[k] !== false; }
  function locked() { return !!(Dc.body && Dc.body.classList.contains("locked")); }
  function curKey() { try { return W.RDX && typeof W.RDX.curKey === "function" ? String(W.RDX.curKey() || "") : ""; } catch (e) { return ""; } }
  function lang() { try { var el = Dc.getElementById("lang"); var v = String((el && el.value) || (W.I18N && W.I18N.lang) || H.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }
  function M(ja, en, zh, es) { var l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; }
  function ten() { try { return typeof TEN !== "undefined" && TEN ? TEN : (W.TEN || null); } catch (e) { return null; } } // eslint-disable-line no-undef
  function item() { var T = ten(); return T && T.item ? String(T.item).trim() : ""; }
  function plain(h) { return String(h || "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(); }
  function setT(el, t) { if (el && el.textContent !== t) el.textContent = t; }
  // F43（X12・X24 次点）：機械の測り（1366×768・1440×960・100%/125%）で欠けた所だけ。CSS の印 html.v126u1-fit（rd_v126ui1.css の F43 の段）
  var CLS = { msg: "v126u1-msg", inc: "v126u1-inc", fit: "v126u1-fit", font: "v126u1-font", tile: "v126u1-tile", orphan: "v126u1-orphan" };

  /* ═════ F40 やりとり ═════ */
  // 文の切れ目（。！？.!?）まで。無ければ読点・空白まで。どれも無ければ出さない（文字の途中で切らない）
  function cutAt(s, L) {
    s = String(s || "");
    if (s.length <= L) return s;
    if (L < 6) return "";
    var t = s.slice(0, L), i = -1, m, re = /[。！？!?]|\.(?=\s|$)/g;
    while ((m = re.exec(t))) i = m.index;
    if (i > 0) return t.slice(0, i + 1);
    var j = Math.max(t.lastIndexOf("、"), t.lastIndexOf("，"), t.lastIndexOf(","), t.lastIndexOf(" "));
    return j > 0 ? t.slice(0, j).replace(/[、，,\s]+$/, "") : "";
  }
  V.cutAt = cutAt;
  // 入力欄の下の「可視範囲：社内のみ」：上で選んでいる［社内のみ］（色の付いたボタン）と同じ時は出さない。
  //   22.20 zy の決め（ms-scope）と同じ。zy は選んだボタンの印 .v37sec で見分けるが、22.25 のボタンにはその印が無く（選んでいない方に .g）効いていなかった
  function scopeDup() {
    var sc = Dc.getElementById("mscopeNow"), sp = sc && sc.parentElement;
    if (!sp || !/^可視範囲：/.test((sp.textContent || "").trim())) return;
    var comp = sp.closest(".composer"); if (!comp) return;
    var v = (sc.textContent || "").trim(), b = null;
    Array.prototype.forEach.call(comp.querySelectorAll("button[data-mscope]"), function (x) { if (!x.classList.contains("g") && x.getClientRects().length && (x.textContent || "").trim().indexOf(v) === 0) b = x; });
    var want = !!b;
    if (sp.classList.contains("v126u1-sd") !== want) sp.classList.toggle("v126u1-sd", want);
  }
  // 入力欄：「宛先：…」の行（z7u の窓の行）の頭に「商品：〇〇」。z7u は行の1つ目の子を「いまの値」に使うので、行の最後に足して見た目だけ先頭へ（CSS order）
  function compFix() {
    var it = item();
    var ta = Dc.getElementById("mtext"), comp = ta && ta.closest(".composer");
    if (!comp || !it) return;
    // 入力欄には z7u の行が2つある（宛先の行・書式の行）。「宛先」の行（m20）を選ぶ
    var bars = comp.querySelectorAll(".z7u-winbar"), bar = null;
    for (var i = 0; i < bars.length; i++) { var nw = bars[i].querySelector(".z7u-now"); if (bars[i].getAttribute("data-z7uwb") === "m20" || (nw && /宛先|To:|收件|Para/.test(nw.textContent || ""))) { bar = bars[i]; break; } }
    var host = bar;
    if (!host) { var sc = Dc.getElementById("mscopeNow"); host = sc && sc.parentElement && sc.parentElement.parentElement; }
    if (!host) return;
    // 1つだけ（行が作り直された・別の行に残った物は外す）
    Array.prototype.forEach.call(comp.querySelectorAll(".v126u1-cx"), function (x) { if (x.parentElement !== host) x.remove(); });
    var cx = host.querySelector(":scope > .v126u1-cx");
    var t = M("商品：", "Product: ", "商品：", "Producto: ") + it;
    if (!cx) {
      cx = Dc.createElement("b"); cx.className = "v126u1-cx"; cx.setAttribute("data-v126u1", "cx"); cx.setAttribute("data-noterm", "1");
      if (host === bar) host.appendChild(cx); else host.insertBefore(cx, host.firstChild);
      V.n.cx++;
    }
    setT(cx, t);
  }
  // やりとりの目的の絞り込み（22.09 pro3：行の文字で 価格・交渉／商談… に分ける）は、直す前の文字で分ける（数を 22.25 と同じに保つ）
  function keepPurpose(e, scope) {
    try {
      if (e.dataset.v109p3p) return;
      var LG = W.V109PRO3_LOGIC; if (!LG || typeof LG.purpose !== "function") return;
      var p = LG.purpose(e.textContent || "", scope == null ? (e.textContent || "") : scope);
      if (p) e.dataset.v109p3p = p;
    } catch (x) { /* 無視 */ }
  }
  // 直接連絡の行：名前の横に「社外」・2行目は件名を切らない
  function dmThreads() { try { return typeof bmThreadsAll === "function" ? bmThreadsAll() || [] : []; } catch (e) { return []; } } // eslint-disable-line no-undef
  function rowsFix() {
    var box = Dc.getElementById("v70dealdm"); if (!box) return;
    var rows = box.querySelectorAll("button.th-row[data-v70dm]"); if (!rows.length) return;
    var L = dmThreads(), by = {};
    L.forEach(function (th) { if (th && th.id != null) by[String(th.id)] = th; });
    Array.prototype.forEach.call(rows, function (b) {
      try {
        keepPurpose(b, "共有");
        var tt = b.querySelector(".th-t");
        if (tt && !tt.querySelector(":scope > .v126u1-sc")) {
          var sc = Dc.createElement("span"); sc.className = "p lo v126u1-sc"; sc.setAttribute("data-v126u1", "sc");
          sc.textContent = M("社外", "External", "对外", "Externo");
          sc.title = M("社外の相手（バイヤー）とのメールです", "Email with the external buyer", "与外部对象（买家）的邮件", "Correo con el comprador externo");
          tt.appendChild(sc); V.n.sc++;
        }
        var th = by[String(b.getAttribute("data-v70dm"))], s = b.querySelector(".th-s");
        if (!th || !s) return;
        var last = (th.msgs || [])[(th.msgs || []).length - 1] || {};
        var subj = plain(last.subj);
        // AI の下書きの行（22.18 zw ms-draft・22.25 ui2 C51 が文を隠す行）は今のまま（文字で見分けているため）
        if (s.closest("[data-v118zh]") || s.querySelector("[data-v118zh]") || /文案|\*\*|作成しました/.test(s.textContent || "")) return;
        var who = last.w === "by" ? M("相手", "Buyer", "对方", "Comprador") : M("自社", "Us", "我方", "Nosotros");
        var body = plain(last.body).replace(/^【[^】]{0,40}記録[^】]{0,40}】\s*/, "");
        // 本文の頭は件名と合わせて 56字まで（前は件名＋本文で 70字。「社外」の札・件名を切らない分を、本文の頭を短くして相殺＝行の文字は増やさない）
        var cut = cutAt(body, 56 - (subj ? subj.length + 1 : 0));
        if (!subj && !cut) return; // 件名が無く、本文の頭も文の切れ目で切れない時は今のまま
        var t = who + "：" + (subj ? subj + (cut ? " ／ " + cut : "") : cut);
        if (s.__v126o == null) s.__v126o = s.textContent;
        if (s.textContent !== t) { s.textContent = t; V.n.row++; }
        s.setAttribute("data-v126u1", "s");
      } catch (e) { err("row", e); }
    });
  }
  // スレッド一覧の2行目（本文の頭・今のアプリが 70字で切る）：文の切れ目まで（途中で切れた形を見せない）
  function listCut() {
    Array.prototype.forEach.call(Dc.querySelectorAll("#well .th-rowlist button.th-row[data-thopen] .th-s"), function (s) {
      try {
        if (s.getAttribute("data-v126u1") === "s") return;
        // 22.18 zw（ms-draft：AI の下書きの作り方の文を隠す）・22.25 ui2 C51 が見ている行は触らない（文字で見分けているため）
        if (s.closest("[data-v118zh]") || s.querySelector("[data-v118zh]") || /文案|\*\*|作成しました/.test(s.textContent || "")) return;
        var t = s.textContent || "", k = t.indexOf("：");
        if (k < 0) return;
        var head = t.slice(0, k + 1), rest = t.slice(k + 1);
        if (rest.length < 70) return; // 切られていない
        var c = cutAt(rest, 70);
        if (!c) return;
        var row = s.closest(".th-row"); if (row && row.matches("#mlist [data-thid], #mlist .th-li")) keepPurpose(row, null);
        s.__v126o = t; s.textContent = head + c; s.setAttribute("data-v126u1", "s"); V.n.cut++;
      } catch (e) { err("cut", e); }
    });
  }
  function msgFix() {
    try {
      if (!on("msg") || locked() || curKey() !== "msg") return;
      compFix(); scopeDup(); rowsFix(); listCut();
    } catch (e) { err("msg", e); }
  }
  V.msgFix = msgFix;
  function msgBack() {
    Array.prototype.forEach.call(Dc.querySelectorAll(".v126u1-sd"), function (x) { x.classList.remove("v126u1-sd"); });
    Array.prototype.forEach.call(Dc.querySelectorAll('[data-v126u1="cx"],[data-v126u1="sc"]'), function (x) { x.remove(); });
    Array.prototype.forEach.call(Dc.querySelectorAll('[data-v126u1="s"]'), function (s) { if (s.__v126o != null) s.textContent = s.__v126o; s.__v126o = null; s.removeAttribute("data-v126u1"); });
  }

  /* ═════ F42 引渡条件 FOB（神戸港） ═════ */
  var INC = "EXW|FCA|FAS|FOB|CFR|CNF|CIF|CPT|CIP|DAP|DPU|DDP";
  var JP = "横浜|東京|名古屋|神戸|大阪|博多|門司|清水|四日市|仙台塩釜|仙台|新潟|北九州|広島|千葉|川崎|那覇|苫小牧|堺泉北|堺|姫路|水島|下関|徳山下松|高松|松山|今治|舞鶴|境|浜田|福山|三河|御前崎|和歌山下津|成田|羽田|関西|中部";
  var EN = { 横浜: "Yokohama", 東京: "Tokyo", 名古屋: "Nagoya", 神戸: "Kobe", 大阪: "Osaka", 博多: "Hakata", 門司: "Moji", 清水: "Shimizu", 四日市: "Yokkaichi", 仙台: "Sendai", 新潟: "Niigata", 北九州: "Kitakyushu", 広島: "Hiroshima", 千葉: "Chiba", 川崎: "Kawasaki", 那覇: "Naha", 成田: "Narita", 羽田: "Haneda", 関西: "Kansai", 中部: "Chubu" };
  var ZH = { 神戸: "神户", 横浜: "横滨", 関西: "关西" };
  // 後ろに英語の港名の括弧（「FOB 神戸（Kobe）」）が続く時は、港の括弧の中に入れる（括弧を重ねない）
  var RE_JA = new RegExp("(^|[^A-Za-z])(" + INC + ")[ \\u3000]+(" + JP + ")(?:(空港|港)|(?![\\u3040-\\u309f\\u30a0-\\u30fa\\u30fc-\\u30ff\\u4e00-\\u9fff]))(?:[（(]([A-Za-z][A-Za-z .]{1,24})[）)])?", "g");
  var RE_EN = new RegExp("(^|[^A-Za-z])(" + INC + ")[ ]+(" + Object.keys(EN).map(function (k) { return EN[k]; }).join("|") + ")(?:[ ]+(Port|Airport))?(?![A-Za-z(])", "g");
  var BEFORE = /(引渡条件|取引条件|貿易条件|条件|Incoterms?|Trade terms|Terms|交货条件|交易条件|贸易条件|Condiciones|Términos)[\s：:]*$/i;
  function placeJa(p, suf) { return p + (suf || (/^(成田|羽田|関西|中部)$/.test(p) ? "空港" : "港")); }
  function enOf(p) { var k; for (k in EN) if (EN[k] === p) return k; return ""; }
  // 1つの文の中の「FOB 神戸」などを、いまの言語の言い方に（前に「取引条件」などがある時は頭の語を足さない）。ctx＝この文の前に見えている文字（表の見出し・札の名前など）
  function incFix(s, ctx) {
    s = String(s == null ? "" : s);
    if (!on("inc")) return s;
    var l = lang(), c0 = String(ctx || "");
    var out = s.replace(RE_JA, function (all, pre, inc, port, suf, enp, at, str) {
      var lead = BEFORE.test(c0 + str.slice(0, at) + pre);
      var pl = placeJa(port, suf), air = /空港/.test(pl);
      var en = enp ? String(enp).trim() : "";
      if (l === "en") return pre + (lead ? "" : "Incoterms ") + inc + " (" + (en || EN[port] || port) + (air ? " Airport" : " Port") + ")";
      if (l === "zh") return pre + (lead ? "" : "交货条件 ") + inc + "（" + (ZH[port] || port) + (air ? "机场" : "港") + "）";
      if (l === "es") return pre + (lead ? "" : "Incoterm ") + inc + " (" + (air ? "aeropuerto de " : "puerto de ") + (en || EN[port] || port) + ")";
      return pre + (lead ? "" : "引渡条件 ") + inc + "（" + pl + (en ? "・" + en : "") + "）";
    });
    if (l !== "ja") {
      out = out.replace(RE_EN, function (all, pre, inc, port, kind, at, str) {
        var lead = BEFORE.test(c0 + str.slice(0, at) + pre), air = kind === "Airport" || /^(Narita|Haneda|Kansai|Chubu)$/.test(port);
        var ja = enOf(port);
        if (l === "zh") return pre + (lead ? "" : "交货条件 ") + inc + "（" + (ZH[ja] || ja || port) + (air ? "机场" : "港") + "）";
        if (l === "es") return pre + (lead ? "" : "Incoterm ") + inc + " (" + (air ? "aeropuerto de " : "puerto de ") + port + ")";
        return pre + (lead ? "" : "Incoterms ") + inc + " (" + port + (air ? " Airport" : " Port") + ")";
      });
    }
    return out;
  }
  V.incFix = incFix;
  V.incText = function (inc, port) { return incFix(String(inc || "") + " " + String(port || "").replace(/港$/, "")); };
  // 前提の札：文字を言い直し、FOB などは用語の印（押すと説明）にする
  function chipFix() {
    try {
      if (!on("inc")) return;
      var pts = Dc.querySelectorAll(".v119j-pr .v119j-pt");
      for (var i = 0; i < pts.length; i++) {
        var b = pts[i], src = b.__v126src;
        var cur = b.textContent || "";
        if (src != null && b.__v126out === cur) continue; // もう直した（同じ中身なら入れ替えない）
        src = cur;
        var nt = incFix(src);
        var btn = b.closest(".v119j-pr");
        if (btn) ["title", "aria-label", "data-v122t"].forEach(function (a) { var v = btn.getAttribute(a); if (v) { var v2 = incFix(v); if (v2 !== v) btn.setAttribute(a, v2); } });
        if (nt === src) { b.__v126src = src; b.__v126out = cur; continue; }
        // 用語の印：rd の k-term（押すと説明の窓・Enter でも開く）。辞書に無い語は文字のまま
        var D = null; try { D = W.RDX && typeof W.RDX.termDict === "function" ? W.RDX.termDict() : null; } catch (e) { D = null; }
        while (b.firstChild) b.removeChild(b.firstChild);
        var re = new RegExp("(" + INC + ")", "g"), at = 0, m;
        while ((m = re.exec(nt))) {
          if (m.index > at) b.appendChild(Dc.createTextNode(nt.slice(at, m.index)));
          if (D && D[m[1]] && lang() === "ja") {
            var ab = Dc.createElement("abbr");
            ab.className = "k-term v126u1-t"; ab.tabIndex = 0; ab.setAttribute("data-kterm", m[1]); ab.setAttribute("data-noterm", "");
            ab.setAttribute("aria-label", m[1] + "（押すと説明）");
            ab.textContent = m[1];
            b.appendChild(ab);
          } else b.appendChild(Dc.createTextNode(m[1]));
          at = m.index + m[1].length;
        }
        if (at < nt.length) b.appendChild(Dc.createTextNode(nt.slice(at)));
        b.__v126src = src; b.__v126out = b.textContent; b.setAttribute("data-v126u1", "pt");
        V.n.chip++;
      }
    } catch (e) { err("chip", e); }
  }
  V.chipFix = chipFix;
  function chipBack() {
    Array.prototype.forEach.call(Dc.querySelectorAll('.v119j-pt[data-v126u1="pt"]'), function (b) {
      if (b.__v126src != null) b.textContent = b.__v126src;
      b.__v126src = null; b.__v126out = null; b.removeAttribute("data-v126u1");
    });
  }
  // 本文の中の「FOB 〈港〉」（見本の条件・受注・書類・AI の答え・提案）。入力欄・用語集の説明・用語の印の中は触らない。
  // 人が書いたメッセージ（やりとりのカード・スレッド・直接連絡・入力欄）は書いたままに（言い換えない。やりとりの分類〔価格・交渉／物流など〕は画面の文字で数えるので、変えると数が変わる）
  // ホームの案件の表の「取引条件」（22.09 deal の列・22.19 zxa が全部の行で同じ時に表の上へ1回・22.21 zw が上の札と同じ時は隠す）は、
  //   zxa・zw が値を文字で比べるので、行が2行以上の表と、表の上の1行（p.v119zxa-inct）は触らない（触ると隠れていた1行が出る）
  var SKIPSEL = "script,style,textarea,input,select,option,code,pre,abbr,[contenteditable],#v90gll,#v54gl,#k-gll,.v119j-pr,#mlist,[data-mi],.th-card,.th-row,.th-dw,#v70dealdm,.composer,.v84me,.me,p.v119zxa-inct,[data-v119xinc]";
  function blockOf(el) { return (el && el.closest && el.closest("td,th,li,p,.c,.k-card,section,div")) || el; }
  // この文字の前に、同じ塊の中で見えている文字（最大 16 字）。表の欄はその列の見出し
  function ctxOf(t) {
    try {
      var pe = t.parentElement, td = pe && pe.closest("td");
      if (td) { var tb = td.closest("table"), i = td.cellIndex, th = tb && tb.tHead && tb.tHead.rows[0] && tb.tHead.rows[0].cells[i]; if (th) return (th.textContent || "").trim() + "："; }
      var bl = blockOf(pe), tw = Dc.createTreeWalker(bl, NodeFilter.SHOW_TEXT), s = "", n;
      tw.currentNode = t;
      while (s.length < 16 && (n = tw.previousNode())) s = n.data + s;
      return s.slice(-16);
    } catch (e) { return ""; }
  }
  var QUICK = null;
  function wellInc() {
    try {
      if (!on("inc") || locked()) return;
      var w = Dc.getElementById("well"); if (!w) return;
      var tw = Dc.createTreeWalker(w, NodeFilter.SHOW_TEXT), n, hit = [];
      var quick = QUICK || (QUICK = new RegExp("(" + INC + ")[ \\u3000]+(" + JP + "|" + Object.keys(EN).map(function (k) { return EN[k]; }).join("|") + ")"));
      while ((n = tw.nextNode())) { if (quick.test(n.data)) hit.push(n); }
      hit.forEach(function (t) {
        var pe = t.parentElement; if (!pe || pe.closest(SKIPSEL)) return;
        // 表の取引条件の欄は、見えている行が1行の表だけ（2行以上は 22.19 zxa が比べる）
        var td = pe.closest("td[data-v109-inc]");
        if (td) { var tb = td.closest("table"); if (!tb || tb.querySelectorAll("tbody > tr.k-clrow").length > 1) return; }
        var v = incFix(t.data, ctxOf(t)); if (v !== t.data) { t.data = v; V.n.inc++; }
      });
      // 押せる部品の見えない説明（title・aria-label）も同じ言い方に（上と同じ所は触らない）
      Array.prototype.forEach.call(w.querySelectorAll("[title],[aria-label]"), function (x) {
        var t1 = x.getAttribute("title"), t2 = x.getAttribute("aria-label"); if (!(t1 && quick.test(t1)) && !(t2 && quick.test(t2))) return; // 字を先に見る（合わない物は、場所を調べない）
        if (x.closest(SKIPSEL) || x.closest("td[data-v109-inc]")) return;
        ["title", "aria-label"].forEach(function (a) { var v = x.getAttribute(a); if (v && quick.test(v)) { var v2 = incFix(v); if (v2 !== v) x.setAttribute(a, v2); } });
      });
    } catch (e) { err("wellInc", e); }
  }
  V.wellInc = wellInc;

  /* ═════ F41 商品の一覧：カードの名前の下（副見出し）に商品の要点（aiq F06 の V126AIQ.prodKey と同じ8種の言い方） ═════
     カード（22.07 rd の prodView・22.09 prd の「表示中」のカード）の「会社・分類・品番」の行の下に1行。探す・並べ替え（22.09 prd の paint）はカードを作り直さないので消えない。
     要点が作れない商品（部品の行が無い）は出さない。aiq が無い・prodKey が空なら何もしない */
  function tens() { try { return typeof TENS !== "undefined" && Array.isArray(TENS) ? TENS : []; } catch (e) { return []; } } // eslint-disable-line no-undef
  function listFix() {
    try {
      if (!on("list") || locked() || curKey() !== "dash:prod") return;
      var A = W.V126AIQ; if (!A || typeof A.prodKey !== "function") return;
      var grid = Dc.querySelector("#well .k-pl .k-plgrid"); if (!grid) return;
      var T = tens(), t0 = ten();
      Array.prototype.forEach.call(grid.querySelectorAll(":scope > .k-pc"), function (card, o) {
        var nm = card.querySelector(".k-pcnm"); if (!nm) return;
        var pi = card.getAttribute("data-v109pi"), i = pi == null ? (T.length ? o : -1) : +pi;
        var t = i >= 0 ? T[i] : t0; if (!t) return;
        var key = "";
        try { key = String(A.prodKey(t) || "").trim(); } catch (e) { key = ""; }
        // 同じカードの「販売先国」の行に出ている国は、要点の「販売国 〇〇」から外す（同じ国を2回出さない＝文字を増やしすぎない）
        var sep = M("・", " · ", "・", " · "), mk = M("販売国", "Market", "销售国", "Mercado") + " ";
        var rowT = Array.prototype.map.call(card.querySelectorAll(".k-pcrow"), function (r) { return r.textContent || ""; }).join(" ");
        if (key) key = key.split(sep).filter(function (x) { return !(x.indexOf(mk) === 0 && rowT.indexOf(x.slice(mk.length).trim()) >= 0); }).join(sep);
        // 要点に品番（型番）が出る時は、上の「会社・分類・品番」の行の品番を外す（同じ品番を2回出さない）
        var sm = nm.querySelector(":scope > small:not(.v126u1-key)"), sku = String(t.sku || "").trim();
        if (sm && sku && key.indexOf(sku) >= 0) {
          var st = sm.textContent || "", tail = "・" + sku;
          if (st.slice(-tail.length) === tail) { if (sm.__v126o == null) sm.__v126o = st; sm.textContent = st.slice(0, -tail.length); sm.setAttribute("data-v126u1", "sm"); }
        }
        var el = nm.querySelector(":scope > .v126u1-key");
        if (!key) { if (el) el.remove(); return; }
        if (!el) { el = Dc.createElement("small"); el.className = "v126u1-key"; el.setAttribute("data-v126u1", "key"); el.setAttribute("data-noterm", "1"); nm.appendChild(el); V.n.list++; }
        setT(el, key);
      });
    } catch (e) { err("list", e); }
  }
  V.listFix = listFix;
  V.listApply = function () {
    if (on("list")) return listFix();
    Array.prototype.forEach.call(Dc.querySelectorAll('[data-v126u1="key"]'), function (x) { x.remove(); });
    Array.prototype.forEach.call(Dc.querySelectorAll('[data-v126u1="sm"]'), function (x) { if (x.__v126o != null) x.textContent = x.__v126o; x.__v126o = null; x.removeAttribute("data-v126u1"); });
  };

  /* ═════ 重さの決まり（12/22 公開前：遅いスマホで画面が固まった件）═════
     字の大きさ（font）・折れ（orphan）の直しは、画面が出た後に、手が空いた時に少しずつ行う（遅い端末：1回 30ms まで・表1つは 45ms まで）。1つの画面で使うのは
     遅い端末で 100ms＋足す分まで（超えたら残りはやめる＝その所は 22.25 の見た目のまま）。見直すのは、この層の外で中身が変わった所だけ（この層が変えた分は数えない）。画面の近くから先に */
  var SLICE = 30, SLICE_MAX = 45, CAP = 100, REFILL = 30, GMAX = 30, GSMAX = 90; // 1つの画面：はじめ 100ms＋描き直し・押した後に足す分は合わせて 30ms まで（下へ送った時は別に 90ms まで）
  var ABORT = { v126u1: "abort" }, DL = 0, TJOB = false;
  V.tm = 0; // この層の入口で使った時間の合計（ms・試験で読む）
  // 端末の速さ：決まった計算1回の時間（混み具合で数倍に動く。この PC の CPU 1倍で 3〜24ms・CPU 4倍遅くで 4〜19ms）
  V.bench = (function () { var a = nowMs(), x = 0; for (var i = 0; i < 1000000; i++) x = (x + i * 7) % 1013; V.__bx = x; return Math.round((nowMs() - a) * 10) / 10; })();
  // 速い端末＝マウスの端末（PC）：1つの画面の上限 3000ms（ふつうは 0.1〜0.3秒で終わる。混んでいる時の分）・1回 150ms（計算が 9ms 以上の時〔遅い PC・混んでいる時〕は 1回 60ms）。
  //   同じ所で止まり続ける時は1回を長く（4倍まで）。表1つは 300ms まで続けてよい（表は途中の形を見せないため）
  // 指の端末（スマホ・タブレット）はいつも 100ms・1回 30ms（表も 45ms まで）。計算の時間は端末の混み具合で数倍に動くので、指の端末の速さの見分けには使わない
  var FINE = false; try { FINE = !!(W.matchMedia && W.matchMedia("(pointer: fine)").matches); } catch (e) { /* 無視 */ }
  var FAST = FINE, TMAX = 300, TJ0 = 0; V.fine = FINE;
  if (FAST) { CAP = 3000; SLICE = V.bench > 9 ? 60 : 150; SLICE_MAX = V.bench > 9 ? 80 : 200; REFILL = 300; GMAX = 1500; GSMAX = 1500; } // 速い端末：描き直しの後に足す分も多く
  V.cap = CAP;
  V.tmb = {};
  var TDEP = 0;
  function timed(f, nm) { return function () { var a = nowMs(); TDEP++; try { return f.apply(this, arguments); } finally { TDEP--; var d = nowMs() - a; V.tmb[nm] = (V.tmb[nm] || 0) + d; if (!TDEP) { V.tm += d; if (nm !== "run" && SCH) SCH.used += d; } } }; }
  function nowMs() { return W.performance && W.performance.now ? W.performance.now() : Date.now(); }
  function tick() { if (DL && nowMs() > DL) throw ABORT; }
  function tock() { if (TJOB && DL && nowMs() > (FAST ? TJ0 + TMAX : DL + SLICE_MAX - SLICE)) throw ABORT; } // 表・横に動く列の1つの仕事の中（止めたら、その表は元に戻す）
  function eh(w, e) { if (e === ABORT) throw e; err(w, e); }
  /* ═════ F43 の続き（opt.font・まとめ役 12/21）：本文の中の 14px 未満の文字を、補足は 14px・長い文（40字以上）は 16px に ═════
     CODEX X12（本文 16px・補足 14px 以上）と、もとの決まり（文字 16px 以上・札だけ 12px まで）。CSS では「14px より小さい時だけ上げる」が書けないので、
     描いた後に #well の文字の葉を1回読んで（getComputedStyle）、14px 未満の物にだけ印（v126u1-f14／f16）を付ける。印の大きさは rd_v126ui1.css。
     上げない物：札（押せない・地の色と丸み・短い文＝状態の印）は 12px まで（12px 未満なら 12px に＝v126u1-f12）／記号だけ（? ✎ 絵文字）・2字までの丸い印（頭文字・番号）／
     読み上げだけの 1px の箱／入力欄・用語の窓の中。押せる物（ボタン・リンク）の中の文字は 14px に（小さなボタン・日付・件数も）。
     いつ：pass と同じ（RDX.after の後・0.4/1.5/3.2 秒後の1回ずつ・やりとりの描き直しの後）＋押した 0.3・1.2 秒後の1回。見張りは作らない。 */
  var FONT = { f14: "v126u1-f14", f16: "v126u1-f16", f12: "v126u1-f12" };
  // 時間が足りずに直せなかった表：その表の中の字の大きさも 22.25 のまま（字だけ大きくすると、右の列が 22.25 より外へ押し出されるため）
  var TNOF = typeof WeakSet === "function" ? new WeakSet() : null, TNOFN = 0;
  function inNoFont(e) { if (!TNOFN) return false; var t = e.closest("table"); return !!t && TNOF.has(t); }
  function tNoFont(tb) {
    if (!TNOF || TNOF.has(tb)) return; TNOF.add(tb); TNOFN++; V.n.tnof = (V.n.tnof || 0) + 1;
    Array.prototype.forEach.call(tb.querySelectorAll("." + FONT.f14 + ",." + FONT.f16 + ",." + FONT.f12 + ",.v126u1-lh"), function (x) {
      var o = x.__v126u1fs; if (o) { x.style.setProperty("font-size", o[0], o[1]); x.__v126u1fs = null; }
      x.classList.remove(FONT.f14, FONT.f16, FONT.f12, "v126u1-lh");
    });
  }
  var FSKIP = "textarea,input,select,option,svg,code,pre,#k-tp,#v54gl,#k-gll,#v90gll,[contenteditable],html.v126u1-cja .v83b-listonly"; // 12/22 夜（まとめ役の 3）：指の端末では、タスクの一覧の表（.v83b-listonly）の字を上げない＝22.25 の大きさ（上げると 22.25 で全部見えていた列が右の端で切れ、欄の中で語の途中で折れるため）
  var RE_SYM = /[A-Za-z0-9\u3040-\u30ff\u3400-\u9fff\uff10-\uff19\uff21-\uff5a]/;
  function ownText(e) { var t = "", any = false; for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3) { t += n.data; any = true; } if (!any) return ""; return /\S/.test(t) ? t.replace(/\s+/g, " ").trim() : ""; }
  function bgOn(cs) { var bg = cs.backgroundColor || ""; return !!bg && bg !== "transparent" && !/rgba\([^)]*,\s*0\)$/.test(bg); }
  // 札＝押せる物そのものではなく・地の色と丸み（4px 以上）があり・短い（16字まで）。札の中の字（（候補）など）も札のうち
  function badgeEl(x, cs) {
    if (!x || x.nodeType !== 1 || /^(BUTTON|A|LABEL|SUMMARY|INPUT|SELECT|TEXTAREA)$/.test(x.tagName) || x.getAttribute("role") === "button") return false;
    if (x.id === "well") return false;
    cs = cs || getComputedStyle(x);
    if (!bgOn(cs) || !(parseFloat(cs.borderTopLeftRadius) >= 4)) return false;
    return Array.from((x.textContent || "").replace(/\s+/g, "")).length <= 16;
  }
  function isBadge(e, cs) { return badgeEl(e, cs) || badgeEl(e.parentElement); }
  var FPIN = []; // 直に書いた要素（切り替えで戻す）
  var SEEN = typeof WeakMap === "function" ? new WeakMap() : null; // 見た葉（同じ字のあいだは読み直さない）
  function fontCands(regs) {
    var cand = [];
    regs.forEach(function (R) {
      var all = R.getElementsByTagName("*"), n = all.length;
      var one = function (e) {
        if (e.classList.contains(FONT.f14) || e.classList.contains(FONT.f16) || e.classList.contains(FONT.f12)) return;
        if (!e.firstChild || inNoFont(e)) return;
        var t = ownText(e); if (!t) return;
        var pe = e.parentElement, gpe = pe && pe.parentElement;
        var sk = t + "|" + e.className + "|" + (pe ? pe.className : "") + "|" + (gpe ? gpe.className : ""); // 14px 以上だった葉は、字・自分と親・その親の印が同じあいだは読み直さない
        if (SEEN && SEEN.get(e) === sk) return;
        cand.push([e, t, sk]);
      };
      one(R); for (var i = 0; i < n; i++) one(all[i]);
    });
    return cand;
  }
  // 候補を 40 ずつ（指の端末は 15 ずつ）読む（時間を見て次の回へ）。読んだ分は、その回の終わりにまとめて付ける（読む・付けるを交互にしない）。
  // far でない時は、画面の近く（上 0.6 画面・下 1.6 画面）の物だけ読み、遠い物は後へ（st.later）
  function fontRun(st, far) {
    var Wl = Dc.getElementById("well"); if (!Wl) { st.cand = []; st.later = []; return; }
    var VH = W.innerHeight || 800, add = [];
    try {
      for (;;) {
        if (st.i >= st.cand.length) { if (!far || !st.later.length) return; st.cand = st.later; st.later = []; st.i = 0; st.far = true; }
        tick();
        var end = Math.min(st.cand.length, st.i + (FAST ? 40 : 15)), i, e;
        for (i = st.i; i < end; i++) {
          e = st.cand[i][0]; var tx = st.cand[i][1]; if (!e.isConnected) continue;
          var r = e.getBoundingClientRect();
          if (!st.far && r.width > 2 && r.height > 2 && (r.top > VH * 1.6 || r.bottom < -VH * 0.6)) { st.later.push(st.cand[i]); continue; }
          var cs = getComputedStyle(e); var f = parseFloat(cs.fontSize), sk = st.cand[i][2];
          if (cs.display === "none" || cs.visibility === "hidden") continue;
          if (r.width <= 2 || r.height <= 2) continue; // 隠れている・読み上げだけの箱（見えたら次の回で読む）
          if (!(f > 0 && f < 14)) { if (SEEN && f >= 14) SEEN.set(e, sk); continue; }
          // 上げない物（札・記号・丸い印・入力欄の中）も、字・印が同じあいだは読み直さない（幅が変わった時は fontBack で全部読み直す）
          if (e.closest(FSKIP)) { if (SEEN) SEEN.set(e, sk); continue; }
          if (!RE_SYM.test(tx)) { if (SEEN) SEEN.set(e, sk); continue; } // 記号・絵文字だけ（? ✎ 👍）
          var cp = Array.from(tx).length, inBtn = !!e.closest("button,a,[role=button]");
          if (cp <= 2 && r.width <= 30 && !inBtn) { if (SEEN) SEEN.set(e, sk); continue; } // 頭文字・番号の丸い印
          if (cp <= 2 && r.width <= 22) { if (SEEN) SEEN.set(e, sk); continue; } // ボタンの中の番号の丸（01 など）
          if (isBadge(e, cs)) { if (f < 12) add.push([e, FONT.f12, f, cs.lineHeight]); else if (SEEN) SEEN.set(e, sk); continue; }
          var blk = inBtn ? null : (/^(P|DD|BLOCKQUOTE)$/.test(e.tagName) ? e : e.closest("p,dd,blockquote"));
          var longTx = cp >= 40 || (!!blk && Wl.contains(blk) && parseFloat(getComputedStyle(blk).fontSize) < 14 && Array.from((blk.textContent || "").replace(/\s+/g, " ").trim()).length >= 40);
          add.push([e, longTx ? FONT.f16 : FONT.f14, f, cs.lineHeight]);
        }
        st.i = end;
      }
    } finally { fontWrite(add); }
  }
  function fontWrite(add) {
    for (var i = 0; i < add.length; i++) {
      var x = add[i], to = x[1] === FONT.f16 ? 16 : x[1] === FONT.f12 ? 12 : 14;
      if (!x[0].isConnected || inNoFont(x[0])) continue;
      x[0].classList.add(x[1]);
      // 22.08 の下限（ux19Floor）が字の大きさを要素に直に書いている（12.5px → 13px !important）物は、同じ所に書く（元は覚えて、切り替えで戻す）
      var ist = x[0].style; if (ist && ist.getPropertyValue("font-size")) { if (!x[0].__v126u1fs) x[0].__v126u1fs = [ist.getPropertyValue("font-size"), ist.getPropertyPriority("font-size")]; ist.setProperty("font-size", to + "px", "important"); FPIN.push(x[0]); }
      var lh = x[3]; if (/px$/.test(lh) && parseFloat(lh) < to * 1.2) x[0].classList.add("v126u1-lh");
      V.n[x[1] === FONT.f16 ? "f16" : x[1] === FONT.f12 ? "f12" : "f14"]++;
    }
  }
  function fontJob(regs) { if (FPIN.length > 400) FPIN = FPIN.filter(function (x) { return x.isConnected; }); return { cand: fontCands(regs), i: 0, later: [], far: false }; }
  function fontPass() { // 時間を区切らずに全部（試験・切り替えの時だけ）
    if (!on("font") || locked()) return;
    var Wl = Dc.getElementById("well"); if (!Wl) return;
    var d0 = DL; DL = 0; try { fontRun(fontJob([Wl]), true); } finally { DL = d0; }
  }
  function fontBack() { if (SEEN) SEEN = new WeakMap(); if (TNOF) { TNOF = new WeakSet(); TNOFN = 0; } try { SCH.fj = null; } catch (e) { /* 無視 */ }
    FPIN.forEach(function (x) { var o = x.__v126u1fs; if (o) { x.style.setProperty("font-size", o[0], o[1]); x.__v126u1fs = null; } }); FPIN = []; Array.prototype.forEach.call(Dc.querySelectorAll("." + FONT.f14 + ",." + FONT.f16 + ",." + FONT.f12 + ",.v126u1-lh"), function (x) { x.classList.remove(FONT.f14, FONT.f16, FONT.f12, "v126u1-lh"); }); }
  V.fontPass = fontPass;

  /* ═════ F43 の追加の続き（opt.orphan）：取り残し（2行以上で最後の行が 2字以下・記号だけ）═════
     文字の箱（行を並べる箱＝inline でない一番近い親）ごとに、字の矩形から行を出し、最後の行の字を後ろから数える。<br>・改行で分けた最後の行は数えない。
     取り残しの箱にだけ印を付けて、行の長さをそろえる：① 文節で balance（v126u1-ob）→ ② 字の区切りで balance（v126u1-obb）→ 3行以上は先に pretty（v126u1-op）。
     付けたら測り直し、直らなければ印を外して、同じ字・同じ幅のあいだは試さない。上の帯（前提・いまここ）・入力欄のまわりは触らない（ui2 の受け持ち）。 */
  var OK_SKIP = "textarea,input,select,option,svg,code,pre,script,style,template";
  // 語を span で包まない所：国の比較の理由の文（22.09 の No.730＝道具で読んでも語の順が崩れない形）と、商品一覧の商品名（22.07 buy が直下の字だけで商品を見分ける）。折り方の印（ow・ows・ob）は今までどおり使う
  var WD_NO = ".v109c-w,.v109c-ck,.k-pcnm";
  function wdNo(o) { return !!(o && o.nodeType === 1 && (o.closest(WD_NO) || o.querySelector(WD_NO))); }
  // 触らない所：貿易ジャーニーの帯（#rdjny・.k-jny＝7段の帯・.v118jb 今日の1手）・成長の段階（.g2track）・相談の画面の提案の STEP 01〜07 の丸（.v116s-ph）・入力欄のまわり。
  // 相談の画面（AI商社マン）では上の部分（.rd-hero）と成長の段階の箱（.c.grow）も触らない（ui2 の受け持ち）
  // （F46 12/22：今日の1手〔.v118jb〕は相談の画面の時だけ触らない＝ほかの画面〔ホームなど〕の今日の1手の題は直す）
  var O_NOT = "#rdjny,.k-jny,.g2track,.v116s-ph,.composer,#well form,#v110mob form,[contenteditable]";
  // スマホの画面（#v110mob）で［AIに聞く］のタブを開いている時は、その画面の全部を触らない
  function oNot() {
    var ai = false, mai = false;
    try { ai = !!(W.RDX && RDX.curKey && RDX.curKey() === "ai"); } catch (e) { ai = false; }
    try { mai = !!Dc.querySelector('#v110mob [data-v110="tab:ai"][aria-selected="true"]'); } catch (e) { mai = false; }
    return O_NOT + (ai ? ",.rd-hero,.c.grow,.v118jb" : "") + (mai ? ",#v110mob" : "");
  }
  var O_CLS = ["v126u1-op", "v126u1-ob", "v126u1-obb", "v126u1-obu", "v126u1-obn1", "v126u1-obn2"]; // （v126u1-obk は箱の中の行の中の箱に付ける）
  var RE_OSYM = /^[\s!-\/:-@\[-`{-~\u3000-\u303f\uff01-\uff0f\uff1a-\uff20\uff3b-\uff40\uff5b-\uff65\u2010-\u2027\u2030-\u205e\u2190-\u21ff\u2500-\u257f\u25a0-\u25ff\u2600-\u27bf]+$/;
  var OSEEN = typeof WeakMap === "function" ? new WeakMap() : null;
  // 字の形（Web フォント）が後から読み込まれると、箱の幅・高さが同じでも行の折れ目が変わる → 読み込みのたびに見直す
  var FGEN = 0;
  try { if (Dc.fonts && Dc.fonts.addEventListener) Dc.fonts.addEventListener("loadingdone", function () { FGEN++; try { if (TSEEN) TSEEN = new WeakMap(); if (RSEEN) RSEEN = new WeakMap(); if (GSEEN) GSEEN = new WeakMap(); if (on("orphan") || on("font")) { SCH.grant = Math.max(SCH.grant, 60); want("fonts", 120, true); } } catch (x) { /* 無視 */ } }); } catch (e) { /* 無視 */ }
  function oIn(d) { return d === "inline" || d === "contents" || d === "ruby" || d === "ruby-text"; }
  function oGroups(Wl, rej) {
    var DC = new Map(), OC = new Map(), VH = W.innerHeight || 800;
    function disp(x) { var d = DC.get(x); if (d === undefined) { d = getComputedStyle(x).display; DC.set(x, d); } return d; }
    function owner(el) { if (OC.has(el)) return OC.get(el); var x = el, r = Wl; while (x && x !== Wl) { if (!oIn(disp(x))) { r = x; break; } x = x.parentElement; } OC.set(el, r); return r; }
    var tw = Dc.createTreeWalker(Wl, 5, { acceptNode: function (x) {
      if (x.nodeType !== 1) return 1;
      if (x.matches(OK_SKIP)) return 2;
      if (rej && x !== Wl) { var q = x.getBoundingClientRect(); if ((q.width > 0 || q.height > 0) && (q.top > VH * 1.6 || q.bottom < -VH * 0.6) && !oIn(disp(x))) { rej.push(x); return 2; } }
      return 1;
    } });
    var G = new Map(), n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 1) { if (n.tagName === "BR" && n.parentElement) { var gb = G.get(owner(n.parentElement)); if (gb) gb.push("BR"); } continue; }
      var pe = n.parentElement; if (!pe) continue;
      var o = owner(pe);
      var key = o === pe && /flex|grid/.test(disp(o)) ? n : o; // flex／grid の直の字は、字の塊ごと（別々の箱になる）
      if (!n.data.trim()) { if (/\n/.test(n.data)) { var g0 = G.get(key); if (g0 && /pre/.test(getComputedStyle(pe).whiteSpace)) g0.push("BR"); } continue; }
      if (!G.has(key)) G.set(key, []);
      G.get(key).push(n);
    }
    return G;
  }
  // 戻り値：{ bad: 取り残しか, L: 行の数 }（字の無い箱は null）
  // 行の切れ目のしるし（字の形・字の間が後から変わると、箱の幅・高さが同じでも折れ目が変わる）：字のノードごとの行の数と最後の行の右の端
  function oSig(list, rg, r) {
    var out = "";
    for (var i = 0; i < list.length; i++) { var t = list[i]; if (t === "BR") continue; rg.selectNodeContents(t); var qs = rg.getClientRects(), n = qs.length; out += n + (n ? ":" + Math.round(qs[n - 1].right - r.left) : "") + ","; }
    return out;
  }
  function oCheck(list, rg) {
    var rs = [], i, j, t, q, qs;
    for (i = 0; i < list.length; i++) { t = list[i]; if (t === "BR") continue; rg.selectNodeContents(t); qs = rg.getClientRects(); for (j = 0; j < qs.length; j++) { q = qs[j]; if (q.width >= 0.5 && q.height >= 0.5) rs.push(q); } }
    if (!rs.length) return null;
    rs.sort(function (a, b) { return a.top - b.top; });
    var L = [];
    // 新しい行：前の行の下から 2px 以内に上がある、または前の行の高さの 7割より下に上がある（行の間が詰まった大きな見出しは、字の箱が 2px より重なる）
    for (i = 0; i < rs.length; i++) { q = rs[i]; var c = L[L.length - 1]; if (!c || q.top >= c.b - 2 || q.top >= c.t + (c.b - c.t) * 0.7) L.push({ t: q.top, b: q.bottom }); else c.b = Math.max(c.b, q.bottom); }
    if (L.length < 2) return { bad: false, L: L.length };
    var lastTop = L[L.length - 1].t, cnt = 0, txt = "", done = false, OKR = { bad: false, L: L.length };
    for (i = list.length - 1; i >= 0 && !done; i--) {
      t = list[i]; if (t === "BR") return OKR;
      var pre = /pre/.test(getComputedStyle(t.parentElement).whiteSpace), s = t.data;
      for (j = s.length - 1; j >= 0; j--) {
        var ch = s.charAt(j);
        if (ch === "\n" && pre) return OKR;
        if (/\s/.test(ch)) continue;
        var st = j, cc = s.charCodeAt(j); if (cc >= 0xdc00 && cc <= 0xdfff && j > 0) st = j - 1;
        rg.setStart(t, st); rg.setEnd(t, j + 1);
        q = rg.getClientRects()[0]; var piece = s.slice(st, j + 1); j = st;
        if (!q || q.width < 0.5) continue;
        if (q.bottom <= lastTop + 2) { done = true; break; }
        cnt++; txt = piece + txt;
        if (cnt > 6) { done = true; break; }
      }
    }
    if (!cnt) return OKR;
    return { bad: cnt <= 2 || RE_OSYM.test(txt), L: L.length };
  }
  // 折れ目が語の途中でないか（Intl.Segmenter の語の区切り・無い画面は見ない）。字の前が空白の折れ目は語の区切り
  var OSEG = null; try { if (typeof Intl !== "undefined" && Intl.Segmenter) OSEG = new Intl.Segmenter("ja", { granularity: "word" }); } catch (e) { OSEG = null; }
  function oWordOk(list, rg, o) { return oWordBad(list, rg, o) === 0; }
  /* F46（12/22）：語の途中の折れ目。語＝Intl.Segmenter('ja',{granularity:'word'}) の1語。加えて、次の折れ目も語の途中とみる：
     小さい仮名・「ー」の前（フォ/ロー・フォロ/ー）・カタカナの続きの中・数字と単位の間（5/日・12/件・100/g）・数字の中・英字の中。
     1語が箱の中の幅より長い時（長い品番・メールアドレス・URL）は、どこかで折れるしかないので数えない（long）。 */
  var RE_SMALL = /[ァィゥェォッャュョヮヵヶぁぃぅぇぉっゃゅょゎー々ゝゞヽヾ]/, RE_KATA = /[ァ-ヺー]/, RE_DIG = /[0-9０-９]/, RE_LAT = /[A-Za-z]/;
  var RE_UNIT = /^(日|件|個|点|時|分|秒|月|年|回|人|社|名|%|％|g|kg|mg|ml|mL|L|t|円|ドル|本|枚|箱|台|か月|ヶ月|週|位|行|字|px|cm|mm|m|km|度|割|倍|歳|期|号|万|億|千|百)/;
  // 字の並び S・字ごとの [ノード, 位置, 左, 右]・折れ目（次の行の最初の字の S の位置）
  function oScan(list, rg) {
    var S = "", nd = [], of = [], lf = [], rt = [], brk = [], cur = null, i, j;
    for (i = 0; i < list.length; i++) {
      var t = list[i]; if (t === "BR") { S += "\n"; nd.push(null); of.push(0); lf.push(null); rt.push(null); continue; }
      var s = t.data;
      for (j = 0; j < s.length; j++) {
        var ch = s.charAt(j), at = S.length, cc = s.charCodeAt(j), sur = cc >= 0xd800 && cc <= 0xdbff && j + 1 < s.length;
        S += ch; nd.push(t); of.push(j); lf.push(null); rt.push(null);
        if (sur) { S += s.charAt(j + 1); nd.push(t); of.push(j + 1); lf.push(null); rt.push(null); }
        if (/\s/.test(ch)) { if (sur) j++; continue; }
        rg.setStart(t, j); rg.setEnd(t, sur ? j + 2 : j + 1);
        if (sur) j++;
        var q = rg.getClientRects()[0]; if (!q || q.width < 0.5) continue;
        lf[at] = q.left; rt[at] = q.right;
        if (!cur || q.top >= cur.b - 2 || q.top >= cur.t + (cur.b - cur.t) * 0.7) { if (cur) brk.push(at); cur = { t: q.top, b: q.bottom }; } else cur.b = Math.max(cur.b, q.bottom);
      }
    }
    return { S: S, nd: nd, of: of, lf: lf, rt: rt, brk: brk };
  }
  // 語の途中の折れ目の一覧（{k, s0, e0, long}）
  function oWords(list, rg, o, sc) {
    sc = sc || oScan(list, rg);
    var S = sc.S, out = [], i;
    if (!sc.brk.length || !OSEG) return { sc: sc, bad: out, n: 0 };
    var st = [], en = [], it = OSEG.segment(S)[Symbol.iterator](), x;
    while (!(x = it.next()).done) { st.push(x.value.index); en.push(x.value.index + x.value.segment.length); }
    function segAt(k) { for (var q = 0; q < st.length; q++) if (st[q] <= k && k < en[q]) return q; return -1; }
    var LONG = [], re = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+|https?:\/\/\S+|[A-Za-z0-9._\/-]{16,}/g, m;
    while ((m = re.exec(S))) LONG.push([m.index, m.index + m[0].length]);
    var inner = 1e9;
    if (o && o.nodeType === 1) { var cs = getComputedStyle(o); inner = o.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0); if (!(inner > 0)) inner = o.getBoundingClientRect().width; }
    var n = 0;
    for (i = 0; i < sc.brk.length; i++) {
      var k = sc.brk[i], a = S.charAt(k - 1), c = S.charAt(k);
      if (/\s/.test(a)) continue;
      var q0 = segAt(k), s0, e0, bad = false, zr = null;
      for (var zi = 0; zi < LONG.length; zi++) if (k > LONG[zi][0] && k < LONG[zi][1]) { zr = LONG[zi]; break; }
      if (zr) { bad = true; s0 = zr[0]; e0 = zr[1]; } // メールアドレス・URL・16字以上の英数字は、続きの全部を1語に（行より長い時だけ「長い語」）
      else if (q0 >= 0 && st[q0] < k) { bad = true; s0 = st[q0]; e0 = en[q0]; }
      else {
        if (RE_SMALL.test(c) || (RE_KATA.test(a) && RE_KATA.test(c)) || (RE_DIG.test(a) && (RE_UNIT.test(S.slice(k, k + 3)) || RE_DIG.test(c))) || (RE_LAT.test(a) && RE_LAT.test(c))) bad = true;
        var qa = segAt(k - 1); s0 = qa >= 0 ? st[qa] : k - 1; e0 = q0 >= 0 ? en[q0] : k + 1;
      }
      if (!bad) continue;
      var ww = 0; for (var u = s0; u < e0; u++) if (sc.lf[u] != null) ww += sc.rt[u] - sc.lf[u];
      var lg = ww > inner + 1;
      out.push({ k: k, s0: s0, e0: e0, long: lg });
      if (!lg) n++;
    }
    return { sc: sc, bad: out, n: n };
  }
  // 語の途中の折れ目の数（長い語を除く・Segmenter が無い画面は 0）
  function oWordBad(list, rg, o) { if (!OSEG) return 0; return oWords(list, rg, o).n; }
  // 見る所：本文の段（#well と同じ段の「次にやること」「困ったとき」）・横のメニュー（#rdside）・ログインの画面（#lgv）。
  // 820px 以下は加えて、スマホの画面（#v110mob：下のタブ・カード・その他・通知）・下のタブの列（#tabbar・#v125u1-mdock）。ログイン前（body.locked）はログインの画面だけ
  function oRoots() {
    var ids = locked() ? ["lgv"] : ["well", "rdside", "lgv"];
    if (W.innerWidth <= 820 && !locked()) ids = ids.concat(["v110mob", "tabbar", "v125u1-mdock"]);
    var L = ids.map(function (id) { return Dc.getElementById(id); }).filter(function (x) { return !!x; });
    // 本文の横の「次にやること」「困ったとき」の帯（刷新版のホーム・#well の外の同じ段）も本文として見る
    var wl = L[0] && L[0].id === "well" ? L[0] : null, st = wl && wl.parentElement;
    if (st && st.classList.contains("stage")) L[0] = st;
    return L;
  }
  function oShown(o) { // 隠れている・画面の外（閉じた引き出し）の箱は触らない
    var r = o.getBoundingClientRect(); if (r.right <= 0 || r.left >= W.innerWidth) return false;
    for (var x = o; x && x !== H; x = x.parentElement) { var c = getComputedStyle(x); if (c.display === "none" || c.visibility === "hidden" || c.opacity === "0") return false; }
    return true;
  }
  function orphPass() { // 時間を区切らずに全部（試験の時だけ。ふだんは run が少しずつ）
    if (!on("orphan")) return;
    var roots = oRoots(); if (!roots.length) return;
    var d0 = DL; DL = 0; try { oStep(oJob(roots, roots), true); } finally { DL = d0; }
  }
  function oTail(o, list) {
    var bi = list.lastIndexOf("BR"); if (bi < 0 || bi >= list.length - 1) return null;
    var tail = list.slice(bi + 1); if (tail.indexOf("BR") >= 0) return null;
    var E = tail[0].parentElement;
    while (E && E !== o && !tail.every(function (t) { return E.contains(t); })) E = E.parentElement;
    if (!E || E === o || !o.contains(E) || getComputedStyle(E).display !== "inline") return null;
    var a = (E.textContent || "").replace(/\s+/g, ""), b = tail.map(function (t) { return t.data; }).join("").replace(/\s+/g, "");
    return a === b ? E : null;
  }
  // 箱の今の様子：取り残し・行の数・語の途中の折れ目（長い語を除く）・細かい折れ（3行以上・1行 4字以下）・幅・高さ・はみ出し
  function oEval(o, list, rg) {
    var c = oCheck(list, rg); if (!c) return null;
    var r = o.getBoundingClientRect(), wb = 0, nch = 0, over = false;
    if (c.L >= 2) {
      var wd = oWords(list, rg, o), sc = wd.sc, cs = getComputedStyle(o);
      var Rr = r.right - (parseFloat(cs.paddingRight) || 0) - (parseFloat(cs.borderRightWidth) || 0) + 1.5, Ll = r.left + (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.borderLeftWidth) || 0) - 1.5;
      for (var i = 0; i < sc.S.length; i++) if (sc.lf[i] != null) { nch++; if (sc.rt[i] > Rr || sc.lf[i] < Ll) over = true; }
      wb = wd.n;
    }
    return { orph: c.bad, L: c.L, wb: wb, fold: (c.L >= 3 && nch > 0 && nch / c.L <= 4) || (c.L >= 3 && oFoldEl(list, rg)), w: r.width, h: r.height, over: over };
  }
  // 細かい折れを要素ごとにも見る（その要素の直の字だけで 3行以上・1行 4字以下〈平均〉。中に札・印の要素があって箱の字が多い時も、その要素の字が細かく折れていれば折れ）
  function oFoldEl(list, rg) {
    var byP = [], ps = [];
    list.forEach(function (t) { if (t === "BR" || !t.parentElement) return; var i = ps.indexOf(t.parentElement); if (i < 0) { ps.push(t.parentElement); byP.push([t]); } else byP[i].push(t); });
    for (var j = 0; j < byP.length; j++) {
      var n = 0, tops = {}, L = 0;
      byP[j].forEach(function (t) { n += Array.from(t.data.replace(/\s+/g, "")).length; rg.selectNodeContents(t); var rs = rg.getClientRects(); for (var i = 0; i < rs.length; i++) { if (rs[i].width < 1 || rs[i].height < 1) continue; var k = Math.round(rs[i].top / 3); if (!tops[k]) { tops[k] = 1; L++; } } });
      if (n >= 3 && L >= 3 && n / L <= 4) return true;
    }
    return false;
  }
  // 付けてよいか：取り残しが無く・はみ出さず・細かい折れにならず・幅が同じ・行は1行増えるまで（word＝語の直し。取り残しの直しは 4行以上の文だけ1行増えるまで）・高さも1行ぶんまで
  function oOk(e0, e1, o, word) {
    if (!e1 || e1.orph || (e1.over && !e0.over) || (e1.fold && !e0.fold)) return false;
    if (Math.abs(e1.w - e0.w) > 1) return false;
    var fz = parseFloat(getComputedStyle(o).fontSize) || 16;
    var allow = word ? (e0.L >= 6 ? Math.max(2, Math.ceil(e0.L / 5)) : 1) : (e0.L >= 4 ? 1 : 0); // 語の直しは 6行以上の文で 2行（10行を超える文は行の数の 5分の1）まで増えてよい
    if (e1.L > e0.L + allow) return false;
    var lh = Math.max(fz * 1.7, e0.L ? e0.h / e0.L : 0); // 1行の高さ（中の字が箱の字より大きい時は、箱の高さ÷行の数）
    return e1.h <= e0.h + lh * Math.max(allow, 1) + 1;
  }
  function oOwner(el, stop) { for (var x = el; x && x !== stop; x = x.parentElement) { if (!oIn(getComputedStyle(x).display)) return x; } return stop; }
  // 箱 o の字（o が持ち主の字の塊）を並べ直す（span で包んだ後）
  function oCollect(o) {
    var out = [], tw = Dc.createTreeWalker(o, 5, { acceptNode: function (x) { return x.nodeType === 1 && x.matches(OK_SKIP) ? 2 : 1; } }), n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 1) { if (n.tagName === "BR" && oOwner(n.parentElement, o) === o) out.push("BR"); continue; }
      if (n.data.trim() && oOwner(n.parentElement, o) === o) out.push(n);
    }
    return out;
  }
  // 語の途中で折れている語（長い語を除く・1つの字のノードの中の語だけ）を、折らない span（v126u1-wd）で包む。字は変えない
  function oWrap(wd) {
    var sc = wd.sc, did = 0, seen = {};
    wd.bad.filter(function (b) { return !b.long; }).sort(function (a, b) { return b.s0 - a.s0; }).forEach(function (b) {
      var s0 = b.s0, e0 = b.e0; while (s0 < e0 && /\s/.test(sc.S.charAt(s0))) s0++; while (e0 > s0 && /\s/.test(sc.S.charAt(e0 - 1))) e0--;
      if (e0 - s0 < 2 || seen[s0]) return; seen[s0] = 1;
      var t = sc.nd[s0], u = sc.nd[e0 - 1]; if (!t || !u || !t.parentNode || !u.parentNode) return;
      if (u !== t) {
        // 語が、前に包んだ span（wd）の境目にかかる時（「12」＋［ヶ月］など）：その span を語の分だけ前・後ろへ広げる（字は変えない）
        var W2 = u.parentElement, W1 = t.parentElement;
        if (W2 && W2.classList.contains("v126u1-wd") && W1 && !W1.closest(".v126u1-wd") && W2.parentNode === t.parentNode && t.nextSibling === W2) { var tail = t.splitText(sc.of[s0]); W2.insertBefore(tail, W2.firstChild); did++; return; }
        if (W1 && W1.classList.contains("v126u1-wd") && W2 && !W2.closest(".v126u1-wd") && W1.parentNode === u.parentNode && W1.nextSibling === u) { var rest2 = u.splitText(sc.of[e0 - 1] + 1); rest2.__v126rest = 1; u.__v126rest = 0; W1.appendChild(u); did++; return; }
        return;
      }
      var pe = t.parentElement; if (!pe || pe.closest(".v126u1-wd") || pe.closest(WD_NO)) return;
      if (/flex|grid/.test(getComputedStyle(pe).display)) return; // flex／grid の直の字は包まない（span が並びの1つになる。字が1つだけの箱は wordFix が先に wdw に入れる）
      var a = sc.of[s0], z = sc.of[e0 - 1] + 1;
      var mid = t.splitText(a), rest = mid.splitText(z - a); rest.__v126rest = 1;
      var sp = Dc.createElement("span"); sp.className = "v126u1-wd"; t.parentNode.insertBefore(sp, mid); sp.appendChild(mid);
      did++;
    });
    return did;
  }
  // 包んだ span を外して、字のノードを元の1つに戻す（後ろから）
  function oUnwrap(root) {
    oUnwrapW(root);
    var wps = root.querySelectorAll(".v126u1-wdw");
    for (var j = wps.length - 1; j >= 0; j--) {
      var wp = wps[j], pp = wp.parentNode; if (!pp) continue;
      var f = wp.firstChild;
      if (f && f.nodeType === 3) { f.data = wp.textContent; while (wp.lastChild && wp.lastChild !== f) wp.removeChild(wp.lastChild); pp.insertBefore(f, wp); }
      else while (wp.firstChild) pp.insertBefore(wp.firstChild, wp);
      pp.removeChild(wp);
    }
  }
  function oUnwrapW(root) {
    var sps = root.querySelectorAll(".v126u1-wd");
    for (var i = sps.length - 1; i >= 0; i--) {
      var sp = sps[i], p = sp.parentNode; if (!p) continue;
      var pv = sp.previousSibling, nx = sp.nextSibling, tx = sp.textContent, rs = nx && nx.nodeType === 3 && nx.__v126rest ? nx : null;
      if (pv && pv.nodeType === 3) pv.data += tx + (rs ? rs.data : "");
      else p.insertBefore(Dc.createTextNode(tx + (rs ? rs.data : "")), sp);
      if (rs) p.removeChild(rs);
      p.removeChild(sp);
    }
  }
  // 包んでみる（最大3回・新しい折れ目がまた語の途中なら、その語も）。だめなら元に戻す
  function oWrapTry(o, list, rg, e0, word) {
    var lst = list, e2 = null, rounds = 0;
    while (rounds < 6) {
      var wd = oWords(lst, rg, o); if (!wd.n) break;
      if (!oWrap(wd)) break;
      rounds++; lst = oCollect(o); e2 = oEval(o, lst, rg);
      if (!e2 || !e2.wb) break;
    }
    if (rounds && e2 && oOk(e0, e2, o, word) && e2.wb < (e0.wb || 1e9) && (word || e2.wb === 0)) return e2;
    if (rounds) oUnwrap(o);
    return null;
  }
  var W_TRY = ["v126u1-ows", "v126u1-ow", "v126u1-ob"];
  // 語の途中の折れを直す（取り残しは無い箱）：字の区切りの決まり（小さい仮名・「ー」の前で折らない）→ 文節 → 文節でそろえる → 語を span で包む
  function wordFix(o, list, rg, e0) {
    if (o.childNodes.length === 1 && o.firstChild.nodeType === 3 && /flex|grid/.test(getComputedStyle(o).display)) {
      var t = o.firstChild, wp = Dc.createElement("span"); wp.className = "v126u1-wdw"; o.insertBefore(wp, t); wp.appendChild(t);
      var l2 = oCollect(wp), e2w = oEval(wp, l2, rg);
      if (e2w && e2w.wb && wordFix(wp, l2, rg, e2w)) { var eo = oEval(o, list, rg); if (eo && !eo.orph && (!eo.fold || e0.fold) && Math.abs(eo.w - e0.w) <= 1) return true; }
      oUnwrap(o); return false;
    }
    var best = null;
    for (var i = 0; i < W_TRY.length; i++) {
      o.classList.add(W_TRY[i]);
      var e1 = oEval(o, list, rg);
      if (oOk(e0, e1, o, true) && e1.wb < e0.wb) { if (!e1.wb) { V.n.ow++; return true; } if (!best || e1.wb < best.wb) best = { c: W_TRY[i], wb: e1.wb }; }
      o.classList.remove(W_TRY[i]);
    }
    var e2 = oWrapTry(o, list, rg, e0, true);
    if (e2 && !e2.wb) { o.classList.add("v126u1-owd"); V.n.owd++; return true; }
    if (best) {
      // 字の区切りの決まり・文節（best）と、語を span で包むのを合わせる（「12／ヶ月」は strict で・ほかの語は span で直る長い文など）
      var w2 = e2 ? e2.wb : 1e9; if (e2) oUnwrap(o);
      o.classList.add(best.c);
      var e3 = oWrapTry(o, oCollect(o), rg, e0, true);
      if (e3 && e3.wb < Math.min(best.wb, w2)) { o.classList.add("v126u1-owd"); V.n.owd++; return true; }
      if (best.wb <= w2) { V.n.ow++; return true; }
      o.classList.remove(best.c);
      var e4 = oWrapTry(o, oCollect(o), rg, e0, true); if (e4) { o.classList.add("v126u1-owd"); V.n.owd++; return true; }
      return oWrapJoin(o, rg, e0);
    }
    if (e2) { o.classList.add("v126u1-owd"); V.n.owd++; return true; }
    return oWrapJoin(o, rg, e0);
  }
  // 1つの箱を直す（取り残し・語の途中の折れ）。chk＝隠れている箱は触らない。戻り値：直した／もとから良い＝true
  // 細かい折れ（取り残し・語の途中の折れは無い）の札・箱：箱の左右の余白を 2px ずつ詰める（6px まで・箱の幅は変えない・字の大きさも変えない）
  function foldPad(o, list, rg, e0) {
    var cs = getComputedStyle(o), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0;
    if (pl <= 6 && pr <= 6) return false;
    for (var d = 2; d <= 10; d += 2) {
      var nl = Math.max(6, Math.min(pl, pl - d)), nr = Math.max(6, Math.min(pr, pr - d));
      o.classList.add("v126u1-rpd"); o.style.setProperty("--v126u1-pl", nl + "px"); o.style.setProperty("--v126u1-pr", nr + "px");
      var e1 = oEval(o, list, rg);
      if (e1 && !e1.fold && !e1.orph && e1.wb <= e0.wb && !(e1.over && !e0.over) && Math.abs(e1.w - e0.w) <= 1) { V.n.ofp++; return true; }
      if (nl <= 6 && nr <= 6) break;
    }
    o.classList.remove("v126u1-rpd"); o.style.removeProperty("--v126u1-pl"); o.style.removeProperty("--v126u1-pr");
    return false;
  }
  // 大きな字（20px 以上）の見出しなどで、語の途中の折れ・細かい折れが、字の区切りの決まり・span でも直らない時（1行に入る字の数が足りない。スマホ幅の「次にやること」の題 28px など）：
  // 親の箱の左右の余白を 2px ずつ詰める（12px まで）。親の幅は変えない・字の大きさも行間も変えない。その箱の問題が無くなり・行が増えず・親の中のほかの字の問題が増えない時だけ残す（表の中は触らない）
  function parPad(o, rg, e0) {
    var P = o.parentElement; if (!P || P === Dc.body || o.closest("td,th,table") || (parseFloat(getComputedStyle(o).fontSize) || 16) < 20) return false;
    var cs = getComputedStyle(P), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0;
    if ((pl <= 12 && pr <= 12) || P.classList.contains("v126u1-rpd")) return false;
    var pw = P.getBoundingClientRect().width, list = oCollect(o);
    var others = function () { var n = 0; oGroups(P).forEach(function (l2, k) { var b = k && k.nodeType === 3 ? k.parentElement : k; if (!b || b === o || o.contains(b) || !l2.length) return; var e = oEval(b, l2, rg); if (e) n += (+e.orph) + (+e.fold) + e.wb; }); return n; };
    var n0 = others();
    for (var d = 2; d <= 28; d += 2) {
      var nl = Math.max(12, pl - d), nr = Math.max(12, pr - d);
      P.classList.add("v126u1-rpd"); P.style.setProperty("--v126u1-pl", nl + "px"); P.style.setProperty("--v126u1-pr", nr + "px");
      // 余白を詰めた幅で、字の区切りの決まり（なし・strict・文節・文節でそろえる）を順に試す
      for (var ci = -1; ci < W_TRY.length; ci++) {
        if (ci >= 0) o.classList.add(W_TRY[ci]);
        var e1 = oEval(o, list, rg);
        if (e1 && !e1.wb && !e1.orph && !e1.fold && !(e1.over && !e0.over) && e1.L <= e0.L && Math.abs(P.getBoundingClientRect().width - pw) <= 1 && others() <= n0) { V.n.ppd = (V.n.ppd || 0) + 1; return true; }
        if (ci >= 0) o.classList.remove(W_TRY[ci]);
      }
      if (nl <= 12 && nr <= 12) break;
    }
    P.classList.remove("v126u1-rpd"); P.style.removeProperty("--v126u1-pl"); P.style.removeProperty("--v126u1-pr");
    return false;
  }
  function oFixBox(o, list, rg, chk) {
    var c0 = oCheck(list, rg); if (!c0 || c0.L < 2) return true;
    if (chk && !oShown(o)) return true;
    var e0 = oEval(o, list, rg); if (!e0) return true;
    if (!c0.bad) { if (e0.wb) return wordFix(o, list, rg, e0) || parPad(o, rg, e0); if (e0.fold && !foldPad(o, list, rg, e0)) parPad(o, rg, e0); return true; }
    var r = o.getBoundingClientRect();
    var tries = c0.L >= 3 ? ["v126u1-op", "v126u1-ob", "v126u1-obb", "v126u1-obu"] : ["v126u1-ob", "v126u1-obb", "v126u1-obu"];
    var fz = parseFloat(getComputedStyle(o).fontSize) || 16, i;
    for (i = 0; i < tries.length; i++) {
      o.classList.add(tries[i]);
      var c1 = oCheck(list, rg), r1 = o.getBoundingClientRect();
      // 直って、字の行の数が増えず、箱の幅が変わらない時だけ残す（表の列の幅・まわりの並びを動かさない）。
      // 高さは、字の後ろの札（行の中の箱）が次の行へ回る分（1行ぶん）まで
      // 4行以上の長い文（やりとりの本文など）は、語の区切りで折り直して1行増えるのまで（高さも1行ぶんまで）
      if (c1 && !c1.bad && c1.L <= c0.L + (c0.L >= 4 ? 1 : 0) && Math.abs(r1.width - r.width) <= 1 && r1.height <= r.height + fz * 1.7 + 1 && oWordOk(list, rg, o)) { V.n[tries[i].replace("v126u1-", "")]++; return true; }
      o.classList.remove(tries[i]);
    }
    // F46：そろえたら語の途中で折れた時は、その語を span で包んでからもう一度（balance・pretty）
    for (i = 0; i < tries.length - 1; i++) {
      o.classList.add(tries[i]);
      var c5 = oCheck(list, rg);
      if (c5 && !c5.bad && !oWordOk(list, rg, o)) { var e5 = oWrapTry(o, list, rg, e0, false); if (e5) { o.classList.add("v126u1-owd"); V.n.owd++; return true; } }
      o.classList.remove(tries[i]);
    }
    // 強い改行（<br>）の後の段が、行の中の箱（span など）1つに収まっている時：その箱だけを行内ブロックにして、その段の行をそろえる
    // （Chrome は <br> のある箱では balance を効かせないため）
    var E = oTail(o, list);
    if (E) {
      E.classList.add("v126u1-obk");
      var c2 = oCheck(list, rg), r2 = o.getBoundingClientRect();
      if (c2 && !c2.bad && c2.L <= c0.L && Math.abs(r2.width - r.width) <= 1 && r2.height <= r.height + 1 && oWordOk(list, rg, o)) { V.n.obk++; return true; }
      E.classList.remove("v126u1-obk");
    }
    // 6行以上の長い文（balance が効かない）：右の余白を 1字・2字ぶん足して折り目をずらす（語の途中の折れ目は前より増やさない）
    if (c0.L >= 6) {
      var wb0 = oWordBad(list, rg, o);
      for (var k2 = 1; k2 <= 2; k2++) {
        var cn = "v126u1-obn" + k2; o.classList.add(cn);
        var c4 = oCheck(list, rg), r4 = o.getBoundingClientRect();
        if (c4 && !c4.bad && c4.L <= c0.L + 1 && Math.abs(r4.width - r.width) <= 1 && r4.height <= r.height + fz * 1.7 + 1 && oWordBad(list, rg, o) <= wb0) {
          V.n.obn++;
          // 前からあった語の途中の折れ目が残る時は、続けて語の直し（取り残しが出ない時だけ残る）
          var e4 = oEval(o, list, rg); if (e4 && e4.wb) wordFix(o, list, rg, e4);
          return true;
        }
        o.classList.remove(cn);
      }
    }
    // スマホの画面の上の列（← 戻る・題・🔔・👤）で題が押しつぶされている時：題を2段目に横いっぱいに
    var hd = o.closest("#v110mob .v110p-hd");
    if (hd && !hd.classList.contains("v126u1-ohw")) {
      hd.classList.add("v126u1-ohw");
      var c3 = oCheck(list, rg);
      if (c3 && !c3.bad && oWordOk(list, rg, o)) { V.n.ohw++; return true; }
      hd.classList.remove("v126u1-ohw");
    }
    return false;
  }
  var O_ALL = O_CLS.concat(["v126u1-ow", "v126u1-ows", "v126u1-owd", "v126u1-pib"]);
  // 箱1つ：skip＝触らない箱（根）。redo＝直した箱がまた悪くなって外した物（親ごと直し直す）
  function oBox(k, list, skip, rg, NOT, chk, redo) {
    var o = k && k.nodeType === 3 ? k.parentElement : k; // flex の直の字は、その flex の箱に印（字の塊は印を受け継ぐ）
    if (!o || skip(o) || !o.isConnected) return;
    var had = O_ALL.some(function (c) { return o.classList.contains(c); });
    if (o.closest(NOT)) return;
    var r = o.getBoundingClientRect(); if (r.width <= 2 || r.height <= 2) return;
    if (had) {
      // 直した箱：行の切れ目のしるしが前に見た時と同じあいだは見ない。変わった時（後から字の形・字の間が変わった時など）に、まだ問題が無いかを見て、あれば直し直す（1つの箱で3回まで）
      var tl = (o.textContent || "").length; if (o.__v126rl !== tl) { o.__v126rl = tl; o.__v126rf = 0; } // 字の数が変わった（開く・閉じる・後から足された）時は、見直しの回数を数え直す
      if (!OSEEN || (o.__v126rf || 0) >= 3) return;
      var kh = Math.round(r.width) + "|" + Math.round(r.height) + "|" + tl + "|" + oSig(list, rg, r);
      if (OSEEN.get(o) === kh) return;
      if (o.closest(".v126u1-twc,.v126u1-tww")) { OSEEN.set(o, kh); return; } // 表の欄の中は表の見直し（tblPass）に任せる
      var ev = oEval(o, list, rg);
      if (!ev || (!ev.orph && !ev.wb && !ev.fold)) { OSEEN.set(o, kh); return; } // F46：細かい折れになった時も（字の区切りの決まりを付けた後に幅が変わった見出しなど）
      o.__v126rf = (o.__v126rf || 0) + 1;
      oUnwrap(o); O_ALL.forEach(function (c) { o.classList.remove(c); });
      if (redo) redo.push(o); // 外して、次の見回しで直し直す
      return;
    }
    var key = Math.round(r.width) + "|" + Math.round(r.height) + "|" + (o.textContent || "").length + "|" + o.getElementsByClassName("v126u1-f14").length + "|" + o.getElementsByClassName("v126u1-f16").length + "|" + FGEN + "|" + oSig(list, rg, r);
    if (OSEEN && OSEEN.get(o) === key) return; // 前に見て直せなかった・直す所が無かった（字と幅と高さが同じあいだは見ない）
    var c0 = oCheck(list, rg); if (!c0 || c0.L < 2) return;
    if (chk && !oShown(o)) return;
    if (oFixBox(o, list, rg, false)) { if (!O_ALL.some(function (c) { return o.classList.contains(c); }) && OSEEN) OSEEN.set(o, key); return; }
    V.n.oleft++;
    if (OSEEN) OSEEN.set(o, key);
  }
  function orphRoot(Wl, chk, again) {
    var G = oGroups(Wl), rg = Dc.createRange(), NOT = oNot(), redo = again ? null : [], skip = function (o) { return o === Wl; };
    G.forEach(function (list, k) { oBox(k, list, skip, rg, NOT, chk, redo); });
    if (redo && redo.length) redo.forEach(function (o) { if (o.isConnected) orphRoot(o.parentElement || o, chk, true); });
  }
  /* F46：表の列（横スクロールの箱の中の表・22.25 の1画面目で全部見えている列は全部見えるまま・右の端で字が切れる列を増やさない）
     字の欄（語の途中で折れる・取り残し・細かい折れのある列）に、その範囲で幅を足し（--v126u1-mw・足りる最も狭い幅）、欄の字を語の切れ目で折る */
  var TSEEN = typeof WeakMap === "function" ? new WeakMap() : null;
  function tScroller(tb, stop) { for (var x = tb.parentElement; x && x !== stop && x !== Dc.body; x = x.parentElement) { var ox = getComputedStyle(x).overflowX; if (ox === "auto" || ox === "scroll") return x; } return null; }
  function tCols(tb) {
    var hr = tb.querySelector("thead tr") || tb.querySelector("tr"); if (!hr) return null;
    var n = hr.children.length; if (n < 2) return null;
    var rows = Array.prototype.filter.call(tb.querySelectorAll("tr"), function (tr) { return tr.closest("table") === tb && tr.children.length === n && tr.getClientRects().length; });
    // 長い表：列の幅は、見出しと、画面に入る所の行（上から 18 行まで）で決める（全部の行を何度も測ると重い。下の行は同じ幅を使う）
    if (rows.length > 18) { var vb = (W.innerHeight || 800) * 1.5, keep = []; for (var r = 0; r < rows.length && keep.length < 18; r++) { if (r === 0 || rows[r].parentElement.tagName === "THEAD" || rows[r].getBoundingClientRect().top < vb) keep.push(rows[r]); } rows = keep; V.n.tlong = (V.n.tlong || 0) + 1; }
    var cols = []; for (var i = 0; i < n; i++) cols.push(rows.map(function (tr) { return tr.children[i]; }));
    return cols;
  }
  function tState(cols, Rl, rg) {
    tock();
    return cols.map(function (cells) {
      tock();
      var L = 1e9, R = -1e9, any = false;
      cells.forEach(function (c) { var tw = Dc.createTreeWalker(c, 4), n; while ((n = tw.nextNode())) { if (!n.data.trim()) continue; rg.selectNodeContents(n); var qs = rg.getClientRects(); for (var j = 0; j < qs.length; j++) { var q = qs[j]; if (q.width < 0.5 || q.height < 0.5) continue; any = true; if (q.left < L) L = q.left; if (q.right > R) R = q.right; } } });
      return { st: !any ? "" : R <= Rl + 0.5 ? "f" : L < Rl - 0.5 ? "c" : "o", r: R, l: L };
    });
  }
  // 欄の中の問題の数（取り残し＋細かい折れ＋語の途中の折れ目〔長い語も〕）
  function tBad(cells, rg) {
    tock(); var n = 0;
    cells.forEach(function (c) { tock(); oGroups(c).forEach(function (list, k) { var o = k && k.nodeType === 3 ? k.parentElement : k; if (!o) return; var e = oCheck(list, rg); if (!e || e.L < 2) return; var ev = oEval(o, list, rg); if (ev.orph) n++; if (ev.fold) n++; n += oWords(list, rg, o).bad.length; }); });
    return n;
  }
  // 同じ・長い語（1語が行より長い＝どこかで折れるしかない）は数えない
  function tBadN(cells, rg) {
    tock(); var n = 0;
    cells.forEach(function (c) { tock(); oGroups(c).forEach(function (list, k) { var o = k && k.nodeType === 3 ? k.parentElement : k; if (!o) return; var e = oCheck(list, rg); if (!e || e.L < 2) return; var ev = oEval(o, list, rg); if (ev.orph) n++; if (ev.fold) n++; n += ev.wb; }); });
    return n;
  }
  function tSetW(cells, w) {
    cells.forEach(function (c) {
      if (!w) { c.classList.remove("v126u1-twc"); c.style.removeProperty("--v126u1-mw"); return; }
      // 欄の幅は、欄の中の終わりに置く高さ 0 の箱（::after・字は無い）の幅で決める（表の欄の min-width・width は、表が箱より広い時に効かない）
      if (!tAfterFree([c])) return; // アプリが ::after を使う欄（並べ替えの印など）には付けない
      // w は画面の上の幅（getBoundingClientRect）。#well などに zoom がある時は CSS の px に直す
      var cs = getComputedStyle(c), pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0) + (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.borderRightWidth) || 0);
      c.classList.add("v126u1-twc"); c.style.setProperty("--v126u1-mw", Math.max(0, Math.floor(w / tZoom(c) - pad)) + "px");
    });
  }
  function tZoom(e) { var z = 1; for (var x = e; x && x.nodeType === 1; x = x.parentElement) { var v = parseFloat(getComputedStyle(x).zoom); if (v > 0) z *= v; } return z || 1; }
  function tAfterFree(cells) { return cells.every(function (c) { if (c.classList.contains("v126u1-twc")) return true; var a = getComputedStyle(c, "::after").content; return !a || a === "none" || a === "normal"; }); }
  function tFixCells(cells, rg) { cells.forEach(function (c) { tock(); oGroups(c).forEach(function (list, k) { var o = k && k.nodeType === 3 ? k.parentElement : k; if (!o || O_ALL.some(function (x) { return o.classList.contains(x); })) return; oFixBox(o, list, rg, false); if (O_ALL.some(function (x) { return o.classList.contains(x); })) return; var e = oEval(o, oCollect(o), rg); if (e && e.orph && !e.wb) oJoin(o, rg, e); else if (e && (e.orph || e.fold || e.wb)) { if (!pibFix(o, rg, e) && e.wb) oWrapAll(o, rg, e); } }); }); }
  // 表の欄の箱で、語の途中の折れが残る時の最後の手：箱の中の字の語（Intl.Segmenter の語）を全部、折らない span で包む（語と語の間だけで折れる・字は変えない）。
  // 問題が減り（取り残し・細かい折れが出ず）・はみ出さず・幅が同じ・行は直しの決まり（oOk）までの時だけ残す
  function oWrapAll(o, rg, e0) {
    if (!OSEG || wdNo(o)) return false;
    var tw = Dc.createTreeWalker(o, 4), n, ts = []; while ((n = tw.nextNode())) { if (!n.data.trim() || !n.parentElement || n.parentElement.closest(".v126u1-wd")) continue; if (/flex|grid/.test(getComputedStyle(n.parentElement).display)) return false; ts.push(n); }
    if (!ts.length) return false;
    var did = 0;
    ts.forEach(function (t) {
      var segs = Array.from(OSEG.segment(t.data)); var cur = t;
      for (var i = segs.length - 1; i >= 0; i--) { var g = segs[i]; if (!g.isWordLike || g.segment.length < 2) continue; var mid = t.splitText(g.index), rest = mid.splitText(g.segment.length); rest.__v126rest = 1; var sp = Dc.createElement("span"); sp.className = "v126u1-wd"; t.parentNode.insertBefore(sp, mid); sp.appendChild(mid); did++; }
    });
    if (!did) return false;
    var e1 = oEval(o, oCollect(o), rg);
    if (e1 && !e1.wb && !e1.orph && (!e1.fold || e0.fold) && oOk(e0, e1, o, true)) { o.classList.add("v126u1-owd"); V.n.owa = (V.n.owa || 0) + 1; return true; }
    oUnwrapW(o); return false;
  }
  // 表の欄の中の札（inline-flex）で、字と中の要素が横に並んで押しつぶされ、細かく折れる・語の途中で折れる時（長い補足の札など）：
  // その札だけ、中を横に並べず1つの文として流す（inline-block・余白と色と丸みはそのまま・字は変えない）。問題が減り・幅が同じ・高さが2行ぶんまでの時だけ残す
  function pibFix(o, rg, e0) {
    var cs = getComputedStyle(o); if (cs.display !== "inline-flex" || o.children.length < 1) return false;
    var n0 = (+e0.orph) + (+e0.fold) + e0.wb;
    o.classList.add("v126u1-pib");
    var best = null, e1 = oEval(o, oCollect(o), rg), lh = (parseFloat(cs.fontSize) || 12) * 1.7;
    var okE = function (e) { return e && !(e.over && !e0.over) && Math.abs(e.w - e0.w) <= 1 && e.h <= e0.h + lh * 2 + 1; };
    if (okE(e1)) best = { c: "", n: (+e1.orph) + (+e1.fold) + e1.wb };
    if (!best || best.n) for (var i = 0; i < W_TRY.length; i++) { o.classList.add(W_TRY[i]); var e2 = oEval(o, oCollect(o), rg); if (okE(e2)) { var n2 = (+e2.orph) + (+e2.fold) + e2.wb; if (!best || n2 < best.n) best = { c: W_TRY[i], n: n2 }; } o.classList.remove(W_TRY[i]); if (best && !best.n) break; }
    if (best && best.n < n0) { if (best.c) o.classList.add(best.c); else o.classList.add("v126u1-owd"); V.n.pib = (V.n.pib || 0) + 1; return true; }
    o.classList.remove("v126u1-pib"); return false;
  }
  // 表の欄の取り残し（「株式会社みなと／酒造」など・文節の区切りが無い所）：最後の2語（Intl.Segmenter の語・10字まで）を折らない span で包んで、折れ目を前の語の切れ目へ（字は変えない）。
  // 取り残し・細かい折れ・語の途中の折れが出ず・はみ出さず・幅が同じ・行が1行増えるまでの時だけ残す
  function oJoin(o, rg, e0) {
    if (!OSEG || wdNo(o)) return false;
    var tw = Dc.createTreeWalker(o, 4), n, t = null; while ((n = tw.nextNode())) { if (n.data.trim() && !(n.parentElement && n.parentElement.closest(".v126u1-wd"))) t = n; }
    if (!t || !t.parentNode || /flex|grid/.test(getComputedStyle(t.parentElement).display)) return false;
    var d = t.data.replace(/\s+$/, ""), segs = Array.from(OSEG.segment(d));
    var wl = []; for (var i = 0; i < segs.length; i++) if (segs[i].isWordLike) wl.push(i);
    if (wl.length < 3) return false; // 包んだ後も、前に折れる所が残る時だけ
    var a = segs[wl[wl.length - 2]].index, z = d.length;
    if (z - a > 10 || z - a < 3) return false;
    var mid = t.splitText(a), rest = mid.splitText(z - a); rest.__v126rest = 1;
    var sp = Dc.createElement("span"); sp.className = "v126u1-wd"; t.parentNode.insertBefore(sp, mid); sp.appendChild(mid);
    var e1 = oEval(o, oCollect(o), rg);
    if (e1 && !e1.orph && !e1.fold && !e1.wb && !(e1.over && !e0.over) && Math.abs(e1.w - e0.w) <= 1 && e1.L <= e0.L + 1) { o.classList.add("v126u1-owd"); V.n.ojn = (V.n.ojn || 0) + 1; return true; }
    oUnwrapW(o); return false;
  }
  // 語の途中の折れを直すと、最後の語が2字までの取り残しになる箱（大きな見出しの「ハラル認証 取得可否の／判断」など）：
  // 語（Intl.Segmenter の語・2字以上）を全部折らない span で包み、最後の2語（3〜10字）は1つの span にまとめる（折れ目は語と語の間だけ・最後の行は3字以上・字は変えない）。
  // 語の途中の折れ・取り残しが無くなり・細かい折れが出ず・はみ出さず・幅が同じ・行は直しの決まり（oOk）までの時だけ残す
  function oWrapJoin(o, rg, e0) {
    if (!OSEG || wdNo(o) || o.closest("td,th,table")) return false; // 表の欄では使わない（折らない span で欄の最小の幅が太り、表の列の幅の配り直しでほかの欄が細くなって取り残しが出た＝1194 の担当者の欄）
    var tw = Dc.createTreeWalker(o, 4), n, ts = []; while ((n = tw.nextNode())) { if (!n.data.trim() || !n.parentElement || n.parentElement.closest(".v126u1-wd")) continue; if (/flex|grid/.test(getComputedStyle(n.parentElement).display)) return false; ts.push(n); }
    if (!ts.length) return false;
    var did = 0, joined = 0;
    ts.forEach(function (t, k) {
      var segs = Array.from(OSEG.segment(t.data)), wl = [], jl = -1, j0 = -1, i;
      for (i = 0; i < segs.length; i++) if (segs[i].isWordLike) wl.push(i);
      if (k === ts.length - 1 && wl.length >= 3) { var a1 = segs[wl[wl.length - 2]].index, z1 = segs[wl[wl.length - 1]].index + segs[wl[wl.length - 1]].segment.length; if (z1 - a1 >= 3 && z1 - a1 <= 10) { jl = wl[wl.length - 1]; j0 = wl[wl.length - 2]; } }
      for (i = segs.length - 1; i >= 0; i--) {
        var g = segs[i], a0 = g.index, z0 = g.index + g.segment.length;
        if (i === jl) { a0 = segs[j0].index; i = j0; joined++; }
        else if (!g.isWordLike || g.segment.length < 2) continue;
        var mid = t.splitText(a0), rest = mid.splitText(z0 - a0); rest.__v126rest = 1; var sp = Dc.createElement("span"); sp.className = "v126u1-wd"; t.parentNode.insertBefore(sp, mid); sp.appendChild(mid); did++;
      }
    });
    if (!did || !joined) { if (did) oUnwrapW(o); return false; }
    var e1 = oEval(o, oCollect(o), rg);
    if (e1 && !e1.wb && !e1.orph && (!e1.fold || e0.fold) && oOk(e0, e1, o, true)) { o.classList.add("v126u1-owd"); V.n.owj = (V.n.owj || 0) + 1; return true; }
    oUnwrapW(o); return false;
  }
  function tUnfixCells(cells) { cells.forEach(function (c) { oUnwrap(c); [c].concat(Array.prototype.slice.call(c.querySelectorAll("*"))).forEach(function (x) { O_ALL.forEach(function (k) { x.classList.remove(k); }); x.classList.remove("v126u1-obk"); }); }); }
  // 22.25 の形（この層の字の大きさ・折り方の印を外した形＝html.v126u1-font・v126u1-orphan を外して測る）で、列ごとに 全部（f）・切れ（c）・外（o）
  function tLim(sc) { var box = sc.getBoundingClientRect(), csb = getComputedStyle(sc); return Math.min(box.left + (parseFloat(csb.borderLeftWidth) || 0) + sc.clientWidth, W.innerWidth); }
  // 22.25 の形にする・戻す（html の印を外し、22.08 の下限が要素に直に書いた字の大きさを 14px に書き換えた物は元の値に戻す）
  function baseOn(all, noFp) {
    // all：表の幅を変える F43 の印（fit＝会社名の折り返し・tile＝案件の表の欄の幅・inc）も外す
    var hc = H.classList, st = { F: hc.contains("v126u1-font"), O: hc.contains("v126u1-orphan"), X: all ? ["v126u1-fit", "v126u1-tile", "v126u1-inc"].filter(function (c) { return hc.contains(c); }) : [], P: [] };
    if (st.F) hc.remove("v126u1-font"); if (st.O) hc.remove("v126u1-orphan"); st.X.forEach(function (c) { hc.remove(c); });
    if (st.F && !noFp) FPIN.forEach(function (x) { var o = x.__v126u1fs; if (o && x.isConnected) { st.P.push([x, x.style.getPropertyValue("font-size"), x.style.getPropertyPriority("font-size")]); x.style.setProperty("font-size", o[0], o[1]); } });
    return st;
  }
  function baseOff(st) {
    var hc = H.classList;
    st.P.forEach(function (y) { y[0].style.setProperty("font-size", y[1], y[2]); });
    if (st.F) hc.add("v126u1-font"); if (st.O) hc.add("v126u1-orphan"); st.X.forEach(function (c) { hc.add(c); });
  }
  function tBase1(cols, sc, rg, all, noFp) {
    var bs = baseOn(all, noFp), sb;
    // 右の端から 16px までの「切れ」は「全部」とみる（ほかの層が日付などの欄を 3px ずつ広げた分・字が 12〜13px → 14px になった分で、22.25 で全部見えていた列が切れと測られるのを防ぐ。直すのは、問題が減る時だけ）
    try { var Lb = tLim(sc); sb = tState(cols, Lb, rg); sb.forEach(function (x, j) { x.w = cols[j][0].getBoundingClientRect().width; if (x.st === "c" && x.r <= Lb + 16) { x.st = "f"; x.tol = true; } }); }
    finally { baseOff(bs); }
    return sb;
  }
  // 22.25 の形は、このページの中で2通りに測る（字の大きさ・折り方の印だけ外す／F43 の表の幅の印も外す）。本物の 22.25 はどちらかに近い。
  // 列ごとに「全部」がどちらかにあれば全部、無ければ F43 の表の幅の印も外した形の値（見える列は多く・切れる列は 22.25 に近い方）
  // 3つ目：字の大きさの下限（22.08）が要素に直に書いた字の大きさは今のまま（14px）で、印だけ外した形（表の幅が決まっている表では、ほかの列の字が小さいと、余った幅が字の長い欄に回って、22.25 より太く測れることがある）
  // 22.25 の形は表ごとに覚える（同じ表・同じ鍵の間は測り直さない。html の印を外すと画面の全部の字の形を計算し直すので重い）
  var TBASE = typeof WeakMap === "function" ? new WeakMap() : null;
  function tBase(cols, sc, rg, tb, key) {
    var mem = tb && TBASE && TBASE.get(tb); if (mem && mem.k === key && mem.n === cols.length) return mem.v;
    var t0 = nowMs();
    var a = tBase1(cols, sc, rg, false); tock();
    var b = tBase1(cols, sc, rg, true); tock();
    var c = tBase1(cols, sc, rg, false, true);
    if (V.dbg) { V._tt = V._tt || []; V._tt.push("base " + Math.round(nowMs() - t0)); }
    var v = a.map(function (x, j) { var y = b[j], z = c[j]; if (x.st === "f") return x; if (y.st === "f") return y; if (z.st === "f") return z; return y.st ? y : x; }); // 全部がどれかにあれば全部・無ければ F43 の印も外した形
    if (tb && TBASE) TBASE.set(tb, { k: key, n: cols.length, v: v });
    return v;
  }
  function tNcut(st) { return st.filter(function (x) { return x.st === "c"; }).length; }
  // 22.25 で全部見えていた列が、前（s0）より見えなくなった（全部→切れ・切れ→外）か
  function tRank(x) { return x.st === "f" ? 2 : x.st === "c" ? 1 : 0; }
  function tWorse(sb, s0, s1, ex) { for (var j = 0; j < s1.length; j++) if (j !== ex && sb[j].st === "f" && tRank(s1[j]) < tRank(s0[j])) return true; return false; } // ex＝外へ押し出す列（切れを外にするのは悪くしたとみない）
  function tLost(sb, st) { var n = 0; for (var j = 0; j < st.length; j++) if (sb[j].st === "f" && st[j].st !== "f") n++; return n; }
  // 幅を戻すための今の印（twc・--v126u1-mw）
  function tSave(cells) { return cells.map(function (c) { return [c, c.classList.contains("v126u1-twc"), c.style.getPropertyValue("--v126u1-mw")]; }); }
  function tRestore(sv) { sv.forEach(function (x) { if (x[1]) { x[0].classList.add("v126u1-twc"); x[0].style.setProperty("--v126u1-mw", x[2]); } else { x[0].classList.remove("v126u1-twc"); x[0].style.removeProperty("--v126u1-mw"); } }); }
  // 22.25 で全部見えていた列が、今は右の端に切れる・外に出る時（字を 14px にした札・補足が幅を取った時など）：
  // 22.25 で全部見えていた字の欄（td の中・nowrap の補足も）を、幅が増えた欄から1つずつ文節で折れるようにし（tww・語の途中では折らない）、
  // 外に出た列が戻ったら、その欄の幅を、戻った列が全部見えるままの範囲で元の幅まで戻す（twc）
  function tGuard(tb, sc, cols, rg, NOT, sb) {
    var Rl = tLim(sc), s1 = tState(cols, Rl, rg), psw0 = H.scrollWidth;
    if (!tLost(sb, s1)) return;
    var cand = [];
    for (var k = 0; k < cols.length; k++) {
      if (sb[k].st !== "f") continue;
      var cells = cols[k].slice(1).filter(function (c) { return c.tagName === "TD"; }); if (!cells.length || cells.some(function (c) { return c.closest(NOT); }) || !tAfterFree(cells)) continue;
      var wk = cols[k][0].getBoundingClientRect().width;
      cand.push({ k: k, cells: cells, g: wk - sb[k].w, w: wk });
    }
    cand.sort(function (a, b) { return (b.g - a.g) || (b.w - a.w); });
    for (var ci = 0; ci < cand.length; ci++) {
      var c = cand[ci], st = tState(cols, tLim(sc), rg), L0 = tLost(sb, st); if (!L0) break;
      var cw0 = cols[c.k][0].getBoundingClientRect().width, sv = tSave(c.cells);
      var bq0 = tBadN(c.cells, rg);
      c.cells.forEach(function (x) { x.classList.add("v126u1-tww"); });
      var Rl2 = tLim(sc), s2 = tState(cols, Rl2, rg);
      if (!(tLost(sb, s2) < L0 && H.scrollWidth <= psw0 + 1)) { c.cells.forEach(function (x) { x.classList.remove("v126u1-tww"); }); tRestore(sv); continue; }
      V.n.tg++;
      // 戻せる幅：22.25 で全部見えていた列（この欄から右）が全部見えるままの分だけ・元の幅まで
      var maxR = -1e9; for (var j = c.k; j < cols.length; j++) if (sb[j].st === "f" && s2[j].st === "f") maxR = Math.max(maxR, s2[j].r);
      var cwn = cols[c.k][0].getBoundingClientRect().width, slack = Math.floor(Rl2 - maxR - 2);
      if (slack > 2 && cwn < cw0 - 1) {
        var L1 = tLost(sb, s2), cut1 = tNcut(s2), w2 = Math.min(cw0, cwn + slack), sv2 = tSave(c.cells);
        tSetW(c.cells, w2);
        var s3 = tState(cols, tLim(sc), rg);
        if (tLost(sb, s3) > L1 || tNcut(s3) > cut1 || H.scrollWidth > psw0 + 1) tRestore(sv2);
      }
      // 折れるようにした欄に、取り残し・細かい折れ・語の途中の折れが増えた時：欄の字の直しを試し、それでも増えるなら、この欄は元に戻す
      if (tBadN(c.cells, rg) > bq0) { tFixCells(c.cells, rg); if (tBadN(c.cells, rg) > bq0) { tUnfixCells(c.cells); c.cells.forEach(function (x) { x.classList.remove("v126u1-tww"); }); tRestore(sv); V.n.tg--; } }
    }
  }
  // 右の端で字が切れる列が 22.25 より増えた時：切れた列の左どなりの欄に、切れた列が右の外に出るだけの幅を足す（字は変えない）
  function tCutFix(cols, sc, rg, sb, NOT) {
    var cutB = tNcut(sb), psw0 = H.scrollWidth;
    for (var round = 0; round < 3; round++) {
      var Rl = tLim(sc), st = tState(cols, Rl, rg), nc = tNcut(st); if (nc <= cutB) return;
      // 切れた列：22.25 で切れでも全部でもなかった列と、22.25 の右の端から 16px までの切れを「全部」とみた列（tol）で、全部に戻せなかった物
      var j = -1; for (var x = 0; x < st.length; x++) if (st[x].st === "c" && ((sb[x].st !== "c" && sb[x].st !== "f") || sb[x].tol)) { j = x; break; }
      if (j <= 0) return;
      var delta = Math.ceil(Rl - st[j].l + 1); if (delta <= 0) return;
      // 広げる欄：その列より左の欄のうち、字の塊が一番高い欄（折り返しの多い欄＝広げると行が減る）から。だめなら1つ左の欄
      var cand = [];
      for (var k = 0; k < j; k++) { if (!cols[k].length || cols[k].some(function (c) { return c.closest(NOT); }) || !cols[k][0].getBoundingClientRect().width) continue; var hh = 0; cols[k].forEach(function (c) { rg.selectNodeContents(c); hh = Math.max(hh, rg.getBoundingClientRect().height); }); cand.push({ k: k, h: hh }); }
      cand.sort(function (a, b) { return b.h - a.h || b.k - a.k; });
      var okk = false;
      for (var ci2 = 0; ci2 < cand.length && ci2 < 3 && !okk; ci2++) {
        var pc = cols[cand[ci2].k], sv = tSave(pc), w = pc[0].getBoundingClientRect().width + delta;
        tSetW(pc, w);
        var s2 = tState(cols, tLim(sc), rg);
        if (tLost(sb, s2) > tLost(sb, st) || tWorse(sb, st, s2, j) || tNcut(s2) >= nc || H.scrollWidth > psw0 + 1) tRestore(sv); else okk = true;
      }
      if (!okk) return;
      V.n.tc++;
    }
  }
  function tblFix(tb, sc, rg, NOT, key) {
    var cols = tCols(tb); if (!cols) return;
    var sb = tBase(cols, sc, rg, tb, key);
    try { tGuard(tb, sc, cols, rg, NOT, sb); } catch (e) { eh("tguard", e); }
    var box = sc.getBoundingClientRect(), csb = getComputedStyle(sc), over0 = sc.scrollWidth > sc.clientWidth + 1;
    var Rl = Math.min(box.left + (parseFloat(csb.borderLeftWidth) || 0) + sc.clientWidth, W.innerWidth);
    // 右の端で字が切れる列の数の許し：直す前の数（22.25 の形はこのページの中で測るので、ほかの層の分だけ本物の 22.25 とずれることがある。直して増やさない。22.25 の形より多い分は後の tCutFix で減らす）
    var st0 = tState(cols, Rl, rg), cut0 = tNcut(st0), lost0 = tLost(sb, st0), psw0 = H.scrollWidth;
    for (var ci = 0; ci < cols.length; ci++) {
      var hid = st0[ci].st !== "f"; // 右の端で切れている列・外の列（横に動かすと見える）の字の問題も直す（その列を広げても、左の見えている列は動かない）
      if (st0[ci].st !== "f" && !hid) continue;
      var cells = cols[ci]; if (cells.some(function (c) { return c.closest(NOT); })) continue;
      var b0 = tBad(cells, rg); if (!b0) continue;
      var th = cells[0], cw = th.getBoundingClientRect().width, fz = parseFloat(getComputedStyle(cells[cells.length - 1]).fontSize) || 14;
      // 幅を足してよい分：22.25 で全部見えていた列（この欄から右）の字の右の端まで
      var maxR = -1e9, j; for (j = ci; j < cols.length; j++) if (sb[j].st === "f" && st0[j].st === "f") maxR = Math.max(maxR, st0[j].r);
      if (maxR < -1e8) maxR = st0[ci].r;
      var ws = [];
      if (hid) for (j = 1; j <= 6; j++) ws.push(Math.round(cw + fz * j));
      else if (over0) {
        // 表が箱より広い：右の空き（slack）の分と、字の大きさの段（表の幅が決まっている表〔min-width〕では、ほかの列が縮んで右の端は動かない）。見えている列が減る幅は下の決まりで外す
        var slack = Math.floor(Rl - maxR - 2);
        if (slack >= 4) [0.25, 0.5, 0.75, 1].forEach(function (f) { ws.push(Math.round(cw + slack * f)); });
        for (j = 1; j <= 6; j++) ws.push(Math.round(cw + fz * j));
        ws.sort(function (a, b) { return a - b; });
      }
      else for (j = 1; j <= 6; j++) ws.push(Math.round(cw + fz * j));
      var oth0 = 0; for (j = 0; j < cols.length; j++) if (j !== ci) oth0 += tBad(cols[j], rg);
      var best = null, sv = tSave(cells);
      for (var wi = 0; wi < ws.length; wi++) {
        tSetW(cells, ws[wi]); tFixCells(cells, rg);
        var st1 = tState(cols, Rl, rg), ok = H.scrollWidth <= psw0 + 1 && tLost(sb, st1) <= lost0 && !tWorse(sb, st0, st1);
        if (ok && tNcut(st1) > cut0) ok = false;
        if (ok && !over0 && sc.scrollWidth > sc.clientWidth + 1) ok = false;
        var b1 = ok ? tBad(cells, rg) : 1e9;
        if (ok) { var o1 = 0; for (j = 0; j < cols.length; j++) if (j !== ci) o1 += tBad(cols[j], rg); if (o1 > oth0) ok = false; }
        if (ok && (!best || b1 < best.b)) best = { w: ws[wi], b: b1 };
        tUnfixCells(cells);
        if (ok && !b1) break;
      }
      if (best && best.b < b0) { tSetW(cells, best.w); tFixCells(cells, rg); V.n.tw++; st0 = tState(cols, Rl, rg); }
      else tRestore(sv); // 上の見張り（tGuard）で決めた幅は残す
    }
    try { tPad(tb, cols, sc, rg, sb, NOT); } catch (e) { eh("tpad", e); }
    try { tCutFix(cols, sc, rg, sb, NOT); } catch (e) { eh("tcut", e); }
    try { tShrink(tb, cols, sc, rg, sb, NOT); } catch (e) { eh("tshrink", e); }
    try { tFinal(cols, sc, rg, NOT, sb); } catch (e) { eh("tfinal", e); }
  }
  // 最後に：見えている欄の中で、まだ取り残し・細かい折れ・語の途中の折れがある箱（直しの印が無い物）だけ、箱の中の直し（oFixBox・oJoin。どれも箱の幅は変えない）
  function tFinal(cols, sc, rg, NOT, sb) {
    var st = tState(cols, tLim(sc), rg);
    for (var j = 0; j < cols.length; j++) {
      if (st[j].st !== "f" || cols[j].some(function (c) { return c.closest(NOT); }) || !tBadN(cols[j], rg)) continue;
      tFixCells(cols[j], rg);
      // 前の幅で付けた直しの印が、今の幅では効いていない箱：印を外して直し直す（問題が増える時は元の印に戻す）
      cols[j].forEach(function (c) { oGroups(c).forEach(function (list, k) {
        var o = k && k.nodeType === 3 ? k.parentElement : k; if (!o) return;
        var had = O_ALL.filter(function (x) { return o.classList.contains(x); }); if (!had.length) return;
        var e0 = oEval(o, oCollect(o), rg); if (!e0 || (!e0.orph && !e0.fold && !e0.wb)) return;
        var n0 = (+e0.orph) + (+e0.fold) + e0.wb;
        had.forEach(function (x) { o.classList.remove(x); });
        tFixCells([o], rg);
        var e1 = oEval(o, oCollect(o), rg), n1 = e1 ? (+e1.orph) + (+e1.fold) + e1.wb : 1e9;
        if (n1 > n0) { O_ALL.forEach(function (x) { o.classList.remove(x); }); had.forEach(function (x) { o.classList.add(x); }); } else V.n.tre = (V.n.tre || 0) + 1;
      }); });
    }
  }
  // それでも 22.25 で全部見えていた列（期限の日付など）が右の端に切れる・外に出る時（表が箱より広い表だけ）：
  // 欄の幅を今の幅のまま止め（v126u1-tlk・::after）、22.25 より太った字の欄（タスク名など）を、その列が戻る分だけ細くして、文節で折る（字は変えない・字の大きさも変えない）
  function tShrink(tb, cols, sc, rg, sb, NOT) {
    if (sc.scrollWidth <= sc.clientWidth + 1) return;
    var Rl = tLim(sc), st0 = tState(cols, Rl, rg), L0 = tLost(sb, st0); if (!L0) return;
    var j0 = -1, need = 0;
    for (var j = 0; j < cols.length; j++) if (sb[j].st === "f" && st0[j].st !== "f") { if (j0 < 0) j0 = j; need = Math.max(need, Math.ceil(st0[j].r - Rl + 1)); }
    if (j0 <= 0 || need <= 0) return;
    var W0 = cols.map(function (c) { return c[0].getBoundingClientRect().width; }), cut0 = tNcut(st0), psw0 = H.scrollWidth;
    var cand = [];
    for (var k = 0; k < j0; k++) {
      if (sb[k].st !== "f" || !cols[k].length || cols[k].some(function (c) { return c.closest(NOT); })) continue;
      var g = W0[k] - sb[k].w; if (W0[k] - need < 48) continue;
      cand.push({ k: k, g: g, w: W0[k] });
    }
    cand.sort(function (a, b) { return (b.g - a.g) || (b.w - a.w); });
    var hadL = tb.classList.contains("v126u1-tlk"), svAll = cols.map(function (c) { return tSave(c); });
    var inner = cols.map(function (c, j) { return c.map(function (x) { var cs = getComputedStyle(x); return W0[j] / tZoom(x) - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - (parseFloat(cs.borderLeftWidth) || 0) - (parseFloat(cs.borderRightWidth) || 0); }); });
    var setIn = function (j, add) { cols[j].forEach(function (x, i) { if (!tAfterFree([x])) return; x.classList.add("v126u1-twc"); x.style.setProperty("--v126u1-mw", Math.max(0, Math.ceil(inner[j][i] + add / tZoom(x) - 0.01)) + "px"); }); };
    var undo = function () { svAll.forEach(tRestore); if (!hadL) tb.classList.remove("v126u1-tlk"); };
    var oth = function (kk) { var n = 0; for (var q = 0; q < cols.length; q++) if (q !== kk && st0[q].st === "f") n += tBad(cols[q], rg); return n; };
    for (var ci = 0; ci < cand.length && ci < 3; ci++) {
      var c = cand[ci], o0 = oth(c.k), best = null, bk0 = tBadN(cols[c.k], rg);
      [need, need + 4, need + 8].forEach(function (d) {
        if (best && !best.b) return;
        tb.classList.add("v126u1-tlk"); for (var q = 0; q < cols.length; q++) setIn(q, q === c.k ? -d : 0);
        tFixCells(cols[c.k], rg);
        var s1 = tState(cols, tLim(sc), rg), ok = tLost(sb, s1) < L0 && !tWorse(sb, st0, s1) && tNcut(s1) <= cut0 && H.scrollWidth <= psw0 + 1 && oth(c.k) <= o0;
        if (ok) { var b = tBadN(cols[c.k], rg), l = tLost(sb, s1); if (b <= bk0 && (!best || l < best.l || (l === best.l && b < best.b))) best = { d: d, b: b, l: l }; } // 細くした欄の問題が増えない時だけ
        tUnfixCells(cols[c.k]); undo();
      });
      if (best) { tb.classList.add("v126u1-tlk"); for (var q2 = 0; q2 < cols.length; q2++) setIn(q2, q2 === c.k ? -best.d : 0); tFixCells(cols[c.k], rg); V.n.tsh = (V.n.tsh || 0) + 1; return; }
    }
  }
  // 見えている字の欄に、まだ語の途中の折れ・取り残し・細かい折れが残る時（字を 14px にして、折らない欄〔日付・札など〕が広がり、字の欄が狭まった時など）：
  // 表の欄の左右の余白を 2px ずつ詰め（6px まで・字の大きさと行の間は変えない）、空いた幅を字の欄に回す。問題が減る最も少ない詰め方だけを残す
  function tPadBad(cols, st, rg, NOT) { var n = 0; for (var j = 0; j < cols.length; j++) if (st[j].st === "f" && !cols[j].some(function (c) { return c.closest(NOT); })) n += tBad(cols[j], rg); return n; }
  function tHasFix(cells) { return cells.some(function (c) { return O_ALL.some(function (k) { return c.classList.contains(k) || !!c.querySelector("." + k); }) || !!c.querySelector(".v126u1-wd"); }); }
  function tPad(tb, cols, sc, rg, sb, NOT) {
    var Rl = tLim(sc), st0 = tState(cols, Rl, rg), lost0 = tLost(sb, st0), b0 = lost0 * 1000 + tPadBad(cols, st0, rg, NOT);
    if (!b0) return; // 22.25 で全部見えていた列が見えない（×1000）・字の欄の問題が無ければ何もしない
    var row = cols[0].length > 1 ? cols.map(function (c) { return c[1]; }) : cols.map(function (c) { return c[0]; });
    var pads = row.map(function (c) { var cs = getComputedStyle(c); return Math.min(parseFloat(cs.paddingLeft) || 0, parseFloat(cs.paddingRight) || 0); }).sort(function (a, b) { return a - b; });
    var pad0 = Math.floor(pads[Math.floor(pads.length / 2)]);
    var cutM = tNcut(st0), psw0 = H.scrollWidth, fit0 = sc.scrollWidth <= sc.clientWidth + 1, best = null;
    var okSt = function (st) { return tLost(sb, st) <= lost0 && !tWorse(sb, st0, st) && tNcut(st) <= cutM && H.scrollWidth <= psw0 + 1 && (!fit0 || sc.scrollWidth <= sc.clientWidth + 1); };
    // 表が箱より広い時は、余白を詰めて空いた分（22.25 で全部見えていた列の右の端が左へ動いた分）を、問題のある字の欄の幅に足す
    var qb = -1, bmax = 0; for (var q0 = 0; q0 < cols.length; q0++) if (st0[q0].st === "f" && !cols[q0].some(function (c) { return c.closest(NOT); })) { var bq0 = tBad(cols[q0], rg); if (bq0 > bmax) { bmax = bq0; qb = q0; } }
    var maxRf = function (st) { var m = -1e9; for (var j = 0; j < st.length; j++) if (sb[j].st === "f" && st[j].st === "f") m = Math.max(m, st[j].r); return m; };
    // 表が箱より広い時は、欄の幅を今の中身の幅のまま止め（::after）、表の幅は欄の幅の和にする（v126u1-tlk）。
    // 止めないと、余白を詰めて空いた分が、字の長い欄に配り直されて、右の列が押し出される
    var lock = !fit0 && qb >= 0, svAll = cols.map(function (c) { return tSave(c); }), last = cols.length - 1;
    var W0 = cols.map(function (c) { return c[0].getBoundingClientRect().width; });
    var inner0 = cols.map(function (c, j) { return c.map(function (x) { var cs = getComputedStyle(x); return W0[j] / tZoom(x) - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - (parseFloat(cs.borderLeftWidth) || 0) - (parseFloat(cs.borderRightWidth) || 0); }); });
    var added = cols.map(function () { return 0; });
    var setIn = function (j, add) { added[j] = add; cols[j].forEach(function (x, k) { if (!tAfterFree([x])) return; x.classList.add("v126u1-twc"); x.style.setProperty("--v126u1-mw", Math.max(0, Math.ceil(inner0[j][k] + add / tZoom(x) - 0.01)) + "px"); }); };
    var notCol = function (q) { return cols[q].some(function (c) { return c.closest(NOT); }); };
    // 問題のある字の欄（22.25 で全部見えていた列）。いちばん右の欄も問題がある時は、その欄の余白も詰める（tpl）
    var badCols = []; for (var q1 = 0; q1 < cols.length; q1++) if (st0[q1].st === "f" && sb[q1].st === "f" && !notCol(q1) && tBad(cols[q1], rg)) badCols.push(q1);
    var lockOn = function () {
      if (!lock) return; tb.classList.add("v126u1-tlk");
      if (badCols.indexOf(last) >= 0) cols[last].forEach(function (x) { x.classList.add("v126u1-tpl"); });
      for (var j = 0; j < cols.length; j++) setIn(j, 0);
    };
    var undo = function () { tb.classList.remove("v126u1-tpd", "v126u1-tlk"); tb.style.removeProperty("--v126u1-pd"); Array.prototype.forEach.call(tb.querySelectorAll(".v126u1-tpl"), function (x) { x.classList.remove("v126u1-tpl"); }); svAll.forEach(tRestore); for (var j = 0; j < added.length; j++) added[j] = 0; };
    // 足す幅：22.25 で全部見えていた列の字の右の端が、箱の右の端の 1px 手前に来るまで（その右の列は外のまま）
    var maxRb = function (st) { var m = -1e9; for (var j = 0; j < st.length; j++) if (sb[j].st === "f") m = Math.max(m, st[j].r); return m; };
    var slackNow = function () { var L = tLim(sc); return Math.floor(L - maxRf(tState(cols, L, rg)) - 1); };
    var over = function () { return maxRb(tState(cols, tLim(sc), rg)) > tLim(sc) - 1; };
    // 空いた分の配り方：問題の多い欄から順に、問題が無くなる（減らなくなる）いちばん少ない幅を足す。残りは、22.25 で全部見えていた列のいちばん右の欄へ（右の列を元の所に戻す）
    var give = function () {
      if (!lock) return;
      var fz = parseFloat(getComputedStyle(cols[0][cols[0].length - 1]).fontSize) || 14, stp = Math.max(4, Math.ceil(fz / 2));
      var bl = badCols.map(function (q) { return { q: q, b: tBad(cols[q], rg) }; }).filter(function (x) { return x.b; }).sort(function (a, b) { return b.b - a.b; });
      for (var t = 0; t < bl.length; t++) {
        var q = bl[t].q, sl = slackNow(); if (sl <= 2) break;
        var base = added[q], bB = tBad(cols[q], rg), bA = 0;
        for (var a = stp; ; a += stp) {
          if (a > sl) a = sl;
          setIn(q, base + a);
          if (over()) break;
          var bn = tBad(cols[q], rg); if (bn < bB) { bB = bn; bA = a; }
          if (!bn || a >= sl) break;
        }
        setIn(q, base + bA);
      }
      var kR = -1; for (var j = cols.length - 1; j >= 0; j--) if (sb[j].st === "f" && !notCol(j)) { kR = j; break; }
      if (kR < 0) return;
      var add = slackNow();
      for (var k = 0; k < 3 && add > 2; k++) { var b2 = added[kR]; setIn(kR, b2 + add); var ov = maxRb(tState(cols, tLim(sc), rg)) - (tLim(sc) - 1); if (ov <= 0) return; setIn(kR, b2); add -= Math.ceil(ov) + 1; }
    };
    // 欄の字の直し（tFixCells）を、問題が減る欄だけ足していった時の問題の数（後の直しと同じ選び方。試した直しは外して返す）
    var evalFix = function (st) {
      var n0 = okSt(st) ? tLost(sb, st) * 1000 + tPadBad(cols, st, rg, NOT) : 1e6, done = [];
      for (var q = 0; q < cols.length && n0 < 1e6; q++) {
        if (st[q].st !== "f" || notCol(q) || tHasFix(cols[q]) || !tBad(cols[q], rg)) continue;
        tFixCells(cols[q], rg); var s3 = tState(cols, tLim(sc), rg), n1 = okSt(s3) ? tLost(sb, s3) * 1000 + tPadBad(cols, s3, rg, NOT) : 1e6;
        if (n1 < n0) { n0 = n1; done.push(q); } else tUnfixCells(cols[q]);
      }
      done.forEach(function (q) { tUnfixCells(cols[q]); });
      return n0;
    };
    var tryP = function (P) {
      undo(); tb.classList.add("v126u1-tpd"); tb.style.setProperty("--v126u1-pd", P + "px"); lockOn();
      var st1 = tState(cols, tLim(sc), rg);
      if (!tLost(sb, st1)) { give(); st1 = tState(cols, tLim(sc), rg); } // 見えない列が戻った後だけ、空いた分を字の欄に回す
      return st1;
    };
    b0 = evalFix(st0);
    if (pad0 > 7 && b0) {
      for (var P = pad0 - 2; P >= Math.max(6, pad0 - 8); P -= 2) {
        var st1 = tryP(P), b1 = okSt(st1) ? evalFix(st1) : 1e9;
        if (b1 < b0 && (!best || b1 < best.b)) best = { P: P, b: b1 };
        if (best && !best.b) break;
      }
      if (best) { tryP(best.P); V.n.tp++; } else undo();
    }
    // まだ問題が残る欄：その欄の字の直し（tFixCells）を試し、ほかの欄の問題・22.25 で全部見えていた列・右の端の切れ・ページの横の動きが増えない時だけ残す
    var st2 = tState(cols, tLim(sc), rg);
    for (var q = 0; q < cols.length; q++) {
      if (st2[q].st !== "f" || cols[q].some(function (c) { return c.closest(NOT); }) || tHasFix(cols[q])) continue;
      var bq = tBad(cols[q], rg); if (!bq) continue;
      var all0 = tPadBad(cols, st2, rg, NOT);
      tFixCells(cols[q], rg);
      var st3 = tState(cols, tLim(sc), rg);
      if (okSt(st3) && tPadBad(cols, st3, rg, NOT) < all0) st2 = st3; else tUnfixCells(cols[q]);
    }
  }
  // 表の印を全部外す（時間切れで止めた時）
  function tReset(tb) {
    tSetW(Array.prototype.slice.call(tb.querySelectorAll(".v126u1-twc")), 0);
    tb.classList.remove("v126u1-tpd", "v126u1-tlk"); tb.style.removeProperty("--v126u1-pd");
    Array.prototype.forEach.call(tb.querySelectorAll(".v126u1-tww,.v126u1-tpl,.v126u1-pib,.v126u1-rpd"), function (x) { x.classList.remove("v126u1-tww", "v126u1-tpl", "v126u1-pib", "v126u1-rpd"); x.style.removeProperty("--v126u1-pl"); x.style.removeProperty("--v126u1-pr"); });
    oUnwrap(tb);
    Array.prototype.forEach.call(tb.querySelectorAll(".v126u1-op,.v126u1-ob,.v126u1-obb,.v126u1-obu,.v126u1-obk,.v126u1-obn1,.v126u1-obn2,.v126u1-ow,.v126u1-ows,.v126u1-owd"), function (x) { x.classList.remove("v126u1-op", "v126u1-ob", "v126u1-obb", "v126u1-obu", "v126u1-obk", "v126u1-obn1", "v126u1-obn2", "v126u1-ow", "v126u1-ows", "v126u1-owd"); });
  }
  function tblList(R) { return R.tagName === "TABLE" ? [R] : Array.prototype.slice.call(R.querySelectorAll("table")); }
  // 表1つ（root＝その表のある根）。時間切れで止めた表は元に戻し、同じ中身のあいだは2回目から試さない
  function tblOne(tb, root, rg, NOT) {
    if (!tb.isConnected || tb.closest(NOT) || !tb.getClientRects().length || !oShown(tb)) return;
    var sc = tScroller(tb, root.parentElement) || tb.parentElement; if (!sc) return;
    // 鍵：箱の幅・字の数・表の幅（字の大きさの直しが後から効いた時も見直す）
    var tkey = function () { return Math.round(sc.clientWidth) + "|" + (tb.textContent || "").length + "|" + Math.round(sc.scrollWidth) + "|" + tb.querySelectorAll("*:not(.v126u1-wd):not(.v126u1-wdw)").length; };
    var key = tkey(); // 字の数が同じでも、中の要素が後から足された時（用語の印など）は見直す
    if (TNOF && TNOF.has(tb)) return; // 時間が足りずにやめた表は試さない（22.25 の形のまま・字の大きさも）
    var prev = TSEEN ? TSEEN.get(tb) : null;
    if (prev != null) {
      // 前に直した表：後から欄の字の直し（ほかの欄の語を包んだ・字の大きさの直しが後から効いた等）で形が変わっても、欄に問題が出た時だけ、もう一度（1つの表で3回まで）
      if ((tb.__v126u1tr || 0) >= 3) { if (prev !== key) TSEEN.set(tb, key); return; }
      var nb = 0; TJOB = true; TJ0 = nowMs();
      try { var cq = tCols(tb); if (!cq) return; for (var q = 0; q < cq.length && !nb; q++) if (!cq[q].some(function (c) { return c.closest(NOT); })) nb += tBadN(cq[q], rg); }
      catch (e) { if (e === ABORT) throw e; err("tblchk", e); return; }
      finally { TJOB = false; }
      if (!nb) { if (prev !== key) TSEEN.set(tb, key); return; }
      tb.__v126u1tr = (tb.__v126u1tr || 0) + 1;
    } else tb.__v126u1tr = 0;
    var old = Array.prototype.slice.call(tb.querySelectorAll(".v126u1-twc"));
    if (old.length) tSetW(old, 0);
    Array.prototype.forEach.call(tb.querySelectorAll(".v126u1-tww"), function (x) { x.classList.remove("v126u1-tww"); });
    if (tb.classList.contains("v126u1-tpd") || tb.classList.contains("v126u1-tlk")) { tb.classList.remove("v126u1-tpd", "v126u1-tlk"); tb.style.removeProperty("--v126u1-pd"); }
    Array.prototype.forEach.call(tb.querySelectorAll(".v126u1-tpl"), function (x) { x.classList.remove("v126u1-tpl"); });
    var sl = sc.scrollLeft; if (sl) sc.scrollLeft = 0;
    TJOB = true; var tt0 = nowMs(); TJ0 = tt0;
    try {
      tblFix(tb, sc, rg, NOT, key);
      // 1回目で幅を決めた欄を土台に、もう1回（余白を詰めて空いた分を字の欄に回すのは、字の欄の幅が決まった後の方が効く）
      var c2 = tCols(tb); if (c2 && tPadBad(c2, tState(c2, tLim(sc), rg), rg, NOT)) tblFix(tb, sc, rg, NOT, key);
    } catch (e) {
      if (e === ABORT) { TJOB = false; tReset(tb); tNoFont(tb); if (sl) sc.scrollLeft = sl; V.n.tab = (V.n.tab || 0) + 1; throw e; }
      err("tbl", e);
    } finally { TJOB = false; var tt = nowMs() - tt0; if (tt > (V.n.tmax || 0)) V.n.tmax = Math.round(tt); if (V.dbg) { V._tt = V._tt || []; V._tt.push(dsc(tb) + " " + Math.round(tt)); } }
    if (sl) sc.scrollLeft = sl;
    if (TSEEN) TSEEN.set(tb, tkey());
  }
  // F46：表でない横に動く列（ホームの状況の札・表の上の並べ替えのボタンなど、丸い札が横に並んで横に動く列）で、22.25 の1画面目に全部見えていた札が
  // 右の端で切れる・外に出る時（札の字を 14px にした時など）：札の中の左右の余白を 1px ずつ詰める（6px まで・字の大きさは変えない）。全部見えるようになる最も少ない詰め方だけ
  var RSEEN = typeof WeakMap === "function" ? new WeakMap() : null;
  function rPadEl(it) {
    var cs = getComputedStyle(it); if ((parseFloat(cs.paddingLeft) || 0) >= 7) return it;
    var r0 = it.getBoundingClientRect().width, d = it.querySelectorAll("*");
    for (var i = 0; i < d.length && i < 12; i++) { var c = getComputedStyle(d[i]); if ((parseFloat(c.paddingLeft) || 0) >= 7 && d[i].getBoundingClientRect().width >= r0 * 0.7) return d[i]; }
    return null;
  }
  function rowFix(sc, rg) {
    var its = Array.prototype.filter.call(sc.children, function (x) { return x.getClientRects().length && x.getBoundingClientRect().width > 1; }); if (its.length < 2) return;
    var cols = its.map(function (x) { return [x]; }), Rl = tLim(sc), st0 = tState(cols, Rl, rg);
    if (!tNcut(st0)) return; // 右の端で切れている札が無い列は見ない（22.25 の形を測るのは切れている時だけ）
    var sb = tBase(cols, sc, rg, sc, Math.round(sc.clientWidth) + "|" + (sc.textContent || "").length + "|" + Math.round(sc.scrollWidth));
    var lost0 = tLost(sb, st0), cutB = tNcut(sb); if (!lost0 && tNcut(st0) <= cutB) return;
    // 22.25 で全部見えていて今は見えない札のうち一番右のもの（k）まで、札の中の左右の余白を 1px ずつ詰める（6px まで）。
    // k より右の札は、左の余白（margin）で元の位置のままにする（右の端に新しく切れる札を出さない）
    var k = -1; for (var q = 0; q < its.length; q++) if (sb[q].st === "f" && st0[q].st !== "f") k = q;
    if (k < 0) k = its.length - 1;
    var els = []; for (q = 0; q <= k; q++) { var e = rPadEl(its[q]); if (e) els.push(e); } if (!els.length) return;
    var org = els.map(function (e) { var cs = getComputedStyle(e); return [e, parseFloat(cs.paddingLeft) || 0, parseFloat(cs.paddingRight) || 0]; });
    var nx = its[k + 1] || null, nl0 = nx ? nx.getBoundingClientRect().left : 0, ml0 = nx ? parseFloat(getComputedStyle(nx).marginLeft) || 0 : 0, tz = nx ? tZoom(nx) : 1;
    var psw0 = H.scrollWidth, done = false;
    // 札と札の間（gap）も 2px まで詰める（k までの札の左の余白〔margin〕を負にして・6px 以上の間だけ）
    var csr = getComputedStyle(sc), gap = parseFloat(csr.columnGap) || 0, gmax = gap >= 6 ? Math.min(4, gap - 2) : 0, gi = [];
    for (q = 1; q <= k; q++) gi.push([its[q], parseFloat(getComputedStyle(its[q]).marginLeft) || 0, tZoom(its[q])]);
    var undo = function () { org.forEach(function (o) { o[0].classList.remove("v126u1-rpd"); o[0].style.removeProperty("--v126u1-pl"); o[0].style.removeProperty("--v126u1-pr"); }); gi.forEach(function (g) { g[0].classList.remove("v126u1-rpm"); g[0].style.removeProperty("--v126u1-ml"); }); if (nx) { nx.classList.remove("v126u1-rpm"); nx.style.removeProperty("--v126u1-ml"); } };
    for (var r = 1; r <= 6 + gmax && !done; r++) {
      org.forEach(function (o) { o[0].classList.add("v126u1-rpd"); o[0].style.setProperty("--v126u1-pl", Math.max(6, o[1] - r) + "px"); o[0].style.setProperty("--v126u1-pr", Math.max(6, o[2] - r) + "px"); });
      var gc = Math.max(0, Math.min(gmax, r - 4));
      gi.forEach(function (g) { if (gc) { g[0].classList.add("v126u1-rpm"); g[0].style.setProperty("--v126u1-ml", (g[1] - gc).toFixed(2) + "px"); } else { g[0].classList.remove("v126u1-rpm"); g[0].style.removeProperty("--v126u1-ml"); } });
      if (nx) { nx.classList.remove("v126u1-rpm"); var d = nl0 - nx.getBoundingClientRect().left; if (d > 0.5) { nx.classList.add("v126u1-rpm"); nx.style.setProperty("--v126u1-ml", (ml0 + d / tz).toFixed(2) + "px"); } }
      var st1 = tState(cols, tLim(sc), rg);
      if (!tLost(sb, st1) && tNcut(st1) <= cutB && H.scrollWidth <= psw0 + 1) { done = true; V.n.rp++; }
    }
    if (!done) undo();
  }
  function rowClean(sc) {
    Array.prototype.forEach.call(sc.querySelectorAll(".v126u1-rpd"), function (x) { x.classList.remove("v126u1-rpd"); x.style.removeProperty("--v126u1-pl"); x.style.removeProperty("--v126u1-pr"); });
    Array.prototype.forEach.call(sc.querySelectorAll(".v126u1-rpm"), function (x) { x.classList.remove("v126u1-rpm"); x.style.removeProperty("--v126u1-ml"); });
  }
  // 横にはみ出している箱（R の中・R 自身も）
  function scList(R) {
    var all = R.getElementsByTagName("*"), out = [], i, e;
    if (R.scrollWidth > R.clientWidth + 1 && R.clientWidth > 0) out.push(R);
    for (i = 0; i < all.length; i++) { e = all[i]; if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0) out.push(e); }
    return out;
  }
  function rowOne(sc, rg, NOT) {
    if (!sc.isConnected || sc.children.length < 2) return;
    var cs = getComputedStyle(sc); if (!/(auto|scroll)/.test(cs.overflowX) || !/flex/.test(cs.display) || /column/.test(cs.flexDirection)) return;
    if (sc.closest(NOT) || sc.querySelector("table") || !oShown(sc)) return;
    var key = Math.round(sc.clientWidth) + "|" + (sc.textContent || "").length + "|" + Math.round(sc.scrollWidth);
    if (RSEEN && RSEEN.get(sc) === key) return;
    if (sc.__v126u1ab === key) return;
    rowClean(sc);
    var sl = sc.scrollLeft; if (sl) sc.scrollLeft = 0;
    TJOB = true;
    try { rowFix(sc, rg); } catch (e) { if (e === ABORT) { TJOB = false; rowClean(sc); if (sl) sc.scrollLeft = sl; sc.__v126u1ab = key; throw e; } err("row", e); } finally { TJOB = false; }
    if (sl) sc.scrollLeft = sl;
    if (RSEEN) RSEEN.set(sc, Math.round(sc.clientWidth) + "|" + (sc.textContent || "").length + "|" + Math.round(sc.scrollWidth));
  }
  // F46：22.25 では横に動かなかった箱（ホームの相手の一覧など）が、この層で字を 14px にした折らない札（引渡条件の札など）で横に動くようになった時：
  // 箱の右の端を越えた折らない札だけを、文節で折れるようにする（gww・語の途中では折らない）。箱が横に動かなくなった時だけ残す
  var GSEEN = typeof WeakMap === "function" ? new WeakMap() : null;
  function gFix(sc, NOT) {
    var fitB = sc.__v126u1fb;
    if (typeof fitB !== "boolean") { var bs = baseOn(); try { fitB = sc.scrollWidth <= sc.clientWidth + 1; } finally { baseOff(bs); } }
    sc.__v126u1fb = null;
    // 22.25 の形でも横に動く時（札の置き場所が先に決まっている時など）は、自分の入っている欄（親）からはみ出した折らない札だけを見る
    var Rl = tLim(sc), psw0 = H.scrollWidth, sw0 = sc.scrollWidth, cand = [];
    Array.prototype.forEach.call(sc.querySelectorAll("*"), function (e) {
      if (e.closest(NOT) || e.closest("thead") || !(e.textContent || "").trim()) return;
      var cs = getComputedStyle(e); if (!/nowrap|pre/.test(cs.whiteSpace)) return;
      var r = e.getBoundingClientRect(); if (!(r.width > 0 && r.right > Rl + 1)) return;
      var pe = e.parentElement; if (pe && pe !== sc && /nowrap|pre/.test(getComputedStyle(pe).whiteSpace) && pe.getBoundingClientRect().right > Rl + 1) return; // 箱を越えた折らない札の一番外だけ
      if (!fitB && !(pe && r.right > pe.getBoundingClientRect().right + 1)) return;
      cand.push(e);
    });
    if (!cand.length) return;
    cand.forEach(function (e) { e.classList.add("v126u1-gww"); });
    if (sc.scrollWidth <= sc.clientWidth + 1 && H.scrollWidth <= psw0 + 1) { V.n.gw = (V.n.gw || 0) + cand.length; return; }
    if (sc.scrollWidth < sw0 && H.scrollWidth <= psw0 + 1) { V.n.gw = (V.n.gw || 0) + cand.length; return; }
    cand.forEach(function (e) { e.classList.remove("v126u1-gww"); });
  }
  function gWant(sc, NOT) {
    if (!sc.isConnected || !(sc.scrollWidth > sc.clientWidth + 1 && sc.clientWidth > 0)) return false;
    var cs = getComputedStyle(sc); if (!/(auto|scroll)/.test(cs.overflowX) || sc.closest(NOT) || !oShown(sc)) return false;
    var key = Math.round(sc.clientWidth) + "|" + (sc.textContent || "").length; return !(GSEEN && GSEEN.get(sc) === key);
  }
  function gOne(sc, NOT) {
    if (!gWant(sc, NOT)) return;
    var key = Math.round(sc.clientWidth) + "|" + (sc.textContent || "").length;
    try { gFix(sc, NOT); } catch (e) { eh("grow", e); }
    if (GSEEN) GSEEN.set(sc, key);
  }
  /* ═════ 折れの直しの仕事（1回の処理は時間を見て止め、次の回に続きから）═════
     regs＝見直す所（根、または中身が変わった所）。所ごとに：表 → 横に動く列 → 横に動く箱 → 字の箱（画面の近く）。遠い箱は最後（later）*/
  function oJob(regs, roots) { return { regs: regs.slice(), roots: roots, ri: 0, ph: 0, a: null, i: 0, later: [], redo: [], far: false, sa: null, si: 0, sl: null, gb: false }; }
  function rootOf(x, roots) { for (var i = 0; i < roots.length; i++) if (roots[i].contains(x)) return roots[i]; return roots[0] || Dc.body; }
  function oStep(j, far) {
    var NOT = oNot(), rg = Dc.createRange(), skip = function (o) { return j.roots.indexOf(o) >= 0; };
    for (;;) {
      if (j.ri >= j.regs.length) {
        if (j.far || !j.later.length) return true;
        if (!far) return false; // 遠い所は後（字の大きさの遠い所の後）
        var VH = W.innerHeight || 800;
        j.regs = j.later.filter(function (x) { return x.isConnected; }).sort(function (a, b) { var p = a.getBoundingClientRect(), q = b.getBoundingClientRect(); return Math.abs(p.top - VH / 2) - Math.abs(q.top - VH / 2); });
        j.later = []; j.ri = 0; j.ph = 3; j.a = null; j.far = true;
        continue;
      }
      var R = j.regs[j.ri];
      if (!R || !R.isConnected) { j.ri++; j.ph = j.far ? 3 : 0; j.a = null; continue; }
      var root = rootOf(R, j.roots);
      if (j.ph === 0) {
        if (!j.a) { j.a = tblList(R); j.i = 0; }
        while (j.i < j.a.length) {
          if (DL && CAP - SCH.used < (FAST ? 150 : 25)) { for (var ti = j.i; ti < j.a.length; ti++) if (j.a[ti].isConnected && !(TSEEN && TSEEN.get(j.a[ti]) != null)) tNoFont(j.a[ti]); j.i = j.a.length; V.n.tskip = (V.n.tskip || 0) + 1; break; } // この画面の残りが 25ms ないなら、表は試さない（まだ直していない表は字の大きさも 22.25 のまま）
          if (DL && nowMs() + (FAST ? 100 : 25) > DL + SLICE_MAX - SLICE) throw ABORT; // 表は、回の残りが 25ms（速い端末は 100ms）以上ある時だけ始める（足りなければ次の回の始めから）
          var tb = j.a[j.i++]; tblOne(tb, root, rg, NOT);
        }
        j.ph = 1; j.a = null;
      }
      if (j.ph === 1) {
        if (!j.a) {
          if (!j.sa) { tick(); j.sa = R.getElementsByTagName("*"); j.si = 0; j.sl = []; if (R.scrollWidth > R.clientWidth + 1 && R.clientWidth > 0) j.sl.push(R); }
          while (j.si < j.sa.length) { var se = j.sa[j.si++]; if (se.scrollWidth > se.clientWidth + 1 && se.clientWidth > 0) j.sl.push(se); if ((j.si & 255) === 0) tick(); }
          j.a = j.sl; j.sa = null; j.sl = null; j.i = 0;
        }
        while (j.i < j.a.length) { tick(); rowOne(j.a[j.i++], rg, NOT); }
        j.ph = 2; j.i = 0;
      }
      if (j.ph === 2) {
        if (j.i === 0 && !j.gb) { tick(); var gl = j.a.filter(function (sc) { return gWant(sc, NOT); }); if (gl.length) { var gbs = baseOn(); try { gl.forEach(function (sc) { sc.__v126u1fb = sc.scrollWidth <= sc.clientWidth + 1; }); } finally { baseOff(gbs); } } j.a = gl; j.gb = true; }
        while (j.i < j.a.length) { tick(); gOne(j.a[j.i++], NOT); }
        j.gb = false;
        j.ph = 3; j.a = null;
      }
      if (j.ph === 3) {
        if (!j.a) { tick(); var G = oGroups(R, j.far ? null : j.later); j.a = []; G.forEach(function (list, k) { j.a.push([k, list]); }); j.i = 0; }
        while (j.i < j.a.length) { tick(); var it = j.a[j.i++]; oBox(it[0], it[1], skip, rg, NOT, true, j.redo); }
        while (j.redo.length) { tick(); var o2 = j.redo.shift(); if (o2.isConnected) orphRoot(o2.parentElement || o2, true, true); }
        j.ri++; j.ph = j.far ? 3 : 0; j.a = null;
      }
    }
  }
  function orphBack() {
    try { SCH.ojs = []; } catch (e) { /* 無視 */ }
    if (OSEEN) OSEEN = new WeakMap(); if (TSEEN) TSEEN = new WeakMap(); if (RSEEN) RSEEN = new WeakMap();
    if (GSEEN) GSEEN = new WeakMap(); Array.prototype.forEach.call(Dc.querySelectorAll(".v126u1-gww"), function (x) { x.classList.remove("v126u1-gww"); });
    Array.prototype.forEach.call(Dc.querySelectorAll(".v126u1-rpd"), function (x) { x.classList.remove("v126u1-rpd"); x.style.removeProperty("--v126u1-pl"); x.style.removeProperty("--v126u1-pr"); });
    Array.prototype.forEach.call(Dc.querySelectorAll(".v126u1-rpm"), function (x) { x.classList.remove("v126u1-rpm"); x.style.removeProperty("--v126u1-ml"); });
    Array.prototype.forEach.call(Dc.querySelectorAll("table.v126u1-tpd, table.v126u1-tlk"), function (x) { x.classList.remove("v126u1-tpd", "v126u1-tlk"); x.style.removeProperty("--v126u1-pd"); });
    Array.prototype.forEach.call(Dc.querySelectorAll(".v126u1-tpl"), function (x) { x.classList.remove("v126u1-tpl"); });
    try { var co0 = Dc.querySelector(".bar.k-bar2 .k-co.v126u1-cow"), sp0 = co0 && co0.querySelector(":scope > span"); if (sp0) coUn(co0, sp0); else if (co0) co0.classList.remove("v126u1-cow"); } catch (e) { err("co", e); }
    oUnwrap(Dc);
    Array.prototype.forEach.call(Dc.querySelectorAll(".v126u1-op,.v126u1-ob,.v126u1-obb,.v126u1-obu,.v126u1-obk,.v126u1-ohw,.v126u1-obn1,.v126u1-obn2,.v126u1-ow,.v126u1-ows,.v126u1-owd"), function (x) { x.classList.remove("v126u1-op", "v126u1-ob", "v126u1-obb", "v126u1-obu", "v126u1-obk", "v126u1-ohw", "v126u1-obn1", "v126u1-obn2", "v126u1-ow", "v126u1-ows", "v126u1-owd"); });
    tSetW(Array.prototype.slice.call(Dc.querySelectorAll(".v126u1-twc")), 0);
    Array.prototype.forEach.call(Dc.querySelectorAll(".v126u1-tww"), function (x) { x.classList.remove("v126u1-tww"); });
    Array.prototype.forEach.call(Dc.querySelectorAll(".v126u1-pib"), function (x) { x.classList.remove("v126u1-pib"); });
  }
  V.orphPass = orphPass;
  V._t = { parPad: parPad, oEval: oEval, oCollect: oCollect, oCheck: oCheck, oWrapJoin: oWrapJoin, oWrapAll: oWrapAll, wordFix: wordFix, oUnwrap: oUnwrap, tCols: tCols, tState: tState, tBad: tBad, tPadBad: tPadBad, tLim: tLim, tScroller: tScroller, tblFix: tblFix, tBase: tBase, oNot: oNot, rowFix: rowFix, gFix: gFix, rPadEl: rPadEl, tLost: tLost, tNcut: tNcut,
    seen: function (o) { var r = o.getBoundingClientRect(); return { seen: OSEEN && OSEEN.get(o), key: Math.round(r.width) + "|" + Math.round(r.height) + "|" + (o.textContent || "").length }; },
    cellDiag: function () { // 試験で中を測るため：見えている表の欄の、問題のある字の箱と、直し方ごとの結果
      var rg = Dc.createRange(), NOT = oNot(), out = [];
      Array.prototype.forEach.call(Dc.querySelectorAll("table"), function (tb) {
        if (tb.closest(NOT) || !tb.getClientRects().length || !oShown(tb)) return;
        var cols = tCols(tb); if (!cols) return; var sc = tScroller(tb, Dc.body) || tb.parentElement;
        var sb = tBase(cols, sc, rg), st = tState(cols, tLim(sc), rg);
        out.push("表 " + tb.className + " 列 " + cols.map(function (c) { return Math.round(c[0].getBoundingClientRect().width); }).join(",") + " 22.25 " + sb.map(function (x) { return x.st + Math.round(x.w); }).join(" ") + " 今 " + st.map(function (x) { return x.st; }).join(""));
        cols.forEach(function (cells, j) { cells.forEach(function (c) { oGroups(c).forEach(function (list, k) {
          var o = k && k.nodeType === 3 ? k.parentElement : k; if (!o) return; var e = oCheck(list, rg); if (!e || e.L < 2) return; var ev = oEval(o, list, rg); if (!ev || (!ev.orph && !ev.fold && !ev.wb)) return;
          var cs = getComputedStyle(o), line = "  欄" + j + " " + o.tagName + "." + o.className + " " + cs.display + " w" + Math.round(ev.w) + " L" + ev.L + " o" + (+ev.orph) + " f" + (+ev.fold) + " wb" + ev.wb + " 「" + (o.textContent || "").trim().slice(0, 40) + "」 td." + c.className;
          var had = O_ALL.filter(function (x) { return o.classList.contains(x); });
          if (had.length) { line += " 印あり " + had.join(","); out.push(line); return; }
          W_TRY.forEach(function (cl) { o.classList.add(cl); var e1 = oEval(o, oCollect(o), rg); line += " | " + cl + ":" + (e1 ? "w" + Math.round(e1.w) + " L" + e1.L + " o" + (+e1.orph) + " f" + (+e1.fold) + " wb" + e1.wb + " ok" + (+oOk(ev, e1, o, true)) : "null"); o.classList.remove(cl); });
          var e2 = oWrapTry(o, list, rg, ev, true); line += " | wrap:" + (e2 ? "w" + Math.round(e2.w) + " L" + e2.L + " wb" + e2.wb : "null"); if (e2) oUnwrap(o);
          var wd = oWords(list, rg, o); line += " | 語 " + (wd.bad || []).map(function (b) { return wd.sc.S.slice(b.s0, b.e0) + (b.long ? "(長)" : ""); }).join(",");
          var nw = oWrap(wd); var e3 = oEval(o, oCollect(o), rg); line += " 包む" + nw + " → " + (e3 ? "w" + Math.round(e3.w) + " L" + e3.L + " o" + (+e3.orph) + " f" + (+e3.fold) + " wb" + e3.wb + " ok" + (+oOk(ev, e3, o, true)) + " h" + Math.round(ev.h) + "→" + Math.round(e3.h) : "null"); oUnwrap(o);
          out.push(line);
        }); }); });
      });
      return out.join("\n");
    },
    fix: function (o) { var G = oGroups(o.parentElement || o), out = null, rg = Dc.createRange(); G.forEach(function (list, k) { var x = k && k.nodeType === 3 ? k.parentElement : k; if (x === o) { var e0 = oEval(o, list, rg); out = { e0: e0, ok: oFixBox(o, list, rg, false), cls: o.className }; } }); return out; } }; // 試験で中を測るため（画面の動きには使わない）
  // 知らせ（#tst）は後から出る（LINE の取り込み・保存の知らせなど）＝その時だけ、左の列の下の知らせの欄（22.25 の #v125u1-dock・#v125u1-mdock）の中の #tst を見直す。
  // 字が変わるので、前の知らせに付けた印を外してから（直らなければ何も付けない）
  var TTS = null;
  function orphTst() {
    if (!on("orphan")) return;
    var t = Dc.getElementById("tst"), d = t && t.parentElement;
    if (!d || !/^v125u1-m?dock$/.test(d.id)) return;
    oUnwrap(t);
    [t].concat(Array.prototype.slice.call(t.querySelectorAll("*"))).forEach(function (x) { x.classList.remove("v126u1-op", "v126u1-ob", "v126u1-obb", "v126u1-obu", "v126u1-obk", "v126u1-obn1", "v126u1-obn2", "v126u1-ow", "v126u1-ows", "v126u1-owd"); if (OSEEN) OSEEN["delete"](x); });
    orphRoot(d, true);
  }
  function hookToast() { if (typeof W.toast === "function") wrapObj(W, "toast", function () { if (!on("orphan")) return; clearTimeout(TTS); TTS = setTimeout(timed(function () { try { orphTst(); } catch (e) { err("orphTst", e); } }, "toast"), 150); }, "__v126ui1"); }
  // 字の大きさ（fontPass）の後に取り残し（orphPass）
  // F46（12/22）：821〜900px・① だけの上の列の会社名は、22.25 の「みど／り製／茶」を直すため 1行（nowrap）にした。長い会社名（倉敷デニムワークス など）で
  // 1行では入らず上の列・ページが横にはみ出す時だけ、語（Intl.Segmenter）の切れ目で折る：語ごとに折らない span で包む（字は変えない）
  function coWant() { return on("orphan") && !locked() && VW >= 821 && VW <= 900 && H.classList.contains("v120sel-co") && !H.classList.contains("dz"); }
  function coUn(co, sp) {
    var mine = sp.__v126co != null && sp.__v126orig && (sp.textContent || "") === sp.__v126co && !!sp.querySelector(".v126u1-cwd");
    if (mine) { var same = sp.__v126same && co.__v108o === co.innerHTML; sp.textContent = ""; sp.__v126orig.forEach(function (n) { sp.appendChild(n); }); if (same) co.__v108o = co.innerHTML; }
    sp.__v126orig = null; sp.__v126co = null; sp.__v126same = null; co.classList.remove("v126u1-cow");
  }
  function coFix() {
    var co = Dc.querySelector(".bar.k-bar2 .k-co"), sp = co && co.querySelector(":scope > span"); if (!sp) return;
    var t = sp.textContent || "", want = coWant();
    if (co.classList.contains("v126u1-cow")) { if (want && sp.__v126co === t) return; coUn(co, sp); }
    if (!want || !OSEG || !t.trim()) return;
    if (Array.prototype.some.call(sp.childNodes, function (n) { return n.nodeType !== 3; })) return;
    var bar = co.parentElement;
    if (bar.scrollWidth <= bar.clientWidth + 1 && H.scrollWidth <= W.innerWidth + 1) return;
    var orig = Array.prototype.slice.call(sp.childNodes), fr = Dc.createDocumentFragment();
    Array.from(OSEG.segment(t)).forEach(function (g) { var e = Dc.createElement("span"); e.className = "v126u1-cwd"; e.textContent = g.segment; fr.appendChild(e); });
    var same = co.__v108o === co.innerHTML;
    sp.textContent = ""; sp.appendChild(fr); sp.__v126orig = orig; sp.__v126co = t; sp.__v126same = same; co.classList.add("v126u1-cow"); V.n.cow++;
    if (same) co.__v108o = co.innerHTML; // rd_bar の build()（1.5秒ごと）が「前に書いた中身と同じ」と見て書き直さないように（22.19・22.20 の会社名を短くした時と同じやり方）
  }
  /* ═════ いつ見直すか（12/22）═════
     画面を開いた時（RDX.after）・この層の外で中身が変わった時（見張り＝MutationObserver。この層が変えた分は数えない）・字の形が読み込まれた時・幅が変わった時。
     1回の処理は 30ms まで（表1つは 45ms まで）で止め、手が空いた時に続きから。1つの画面で 150ms まで（押した・画面を動かした時は少し足す） */
  var SCH = { t: 0, raf: 0, ric: 0, sk: "", used: 0, all: true, reg: [], fj: null, ojs: [], grant: 0, sgrant: 0, gsum: 0, ssum: 0, dirty: false, reset: 0, t0: 0, scr: 0, boost: 1, ab: false };
  var VW = W.innerWidth; // 幅（幅が変わった時だけ読み直す。innerWidth を読むと描き直しの計算が走るため、見張りの中では読まない）
  function scrKey() { return (locked() ? "lock" : curKey()) + "|" + VW + "|" + lang(); }
  function dsc(x) { return x && x.nodeType === 1 ? (x.tagName.toLowerCase() + (x.id ? "#" + x.id : "") + (typeof x.className === "string" && x.className ? "." + x.className.trim().split(/\s+/).slice(0, 2).join(".") : "")) : String(x); }
  function want(why, ms, el) {
    if (!on("font") && !on("orphan")) return;
    if (el === true) SCH.all = true; else if (el && el.nodeType === 1) SCH.reg.push(el);
    SCH.dirty = true; soon(ms);
  }
  function soon(ms) {
    // 指の端末（遅い端末）：いつも画面を描いた後の手が空いた時に（アプリが描いた直後の配置の計算を、この層が先に呼んで長い1回にしないため）
    if (!FAST && W.requestIdleCallback) {
      if (SCH.t || SCH.raf || SCH.ric) return;
      var go = function () { SCH.t = 0; if (!SCH.ric) SCH.ric = W.requestIdleCallback(function () { SCH.ric = 0; run(); }, { timeout: 300 }); };
      if (typeof ms === "number" && ms > 0) SCH.t = setTimeout(go, ms); else go();
      return;
    }
    if (ms === "raf") {
      if (SCH.raf) return; if (SCH.t) { clearTimeout(SCH.t); SCH.t = 0; }
      if (W.requestAnimationFrame) { SCH.raf = W.requestAnimationFrame(function () { SCH.raf = 0; run(); }); return; }
      ms = 0;
    }
    if (SCH.t || SCH.raf) return;
    SCH.t = setTimeout(function () { SCH.t = 0; run(); }, ms || 0);
  }
  function nextSlice() {
    if (SCH.t || SCH.raf || SCH.ric) return;
    if (W.requestIdleCallback) SCH.ric = W.requestIdleCallback(function () { SCH.ric = 0; run(); }, { timeout: 300 });
    else SCH.t = setTimeout(function () { SCH.t = 0; run(); }, 16);
  }
  // 中身が変わった所 → 見直す所（表の中なら表ごと・横に動く箱の中ならその箱ごと・それ以外は字の箱の親〔となりの箱の幅も変わる〕）
  function regsOf(L, roots) {
    var out = [], i, seen = new Set();
    for (i = 0; i < L.length; i++) {
      var x = L[i]; if (!x || !x.isConnected || seen.has(x)) continue; seen.add(x);
      if (out.some(function (y) { return y.contains(x); })) continue;
      var r0 = null; for (var q = 0; q < roots.length; q++) if (roots[q].contains(x)) { r0 = roots[q]; break; }
      if (!r0) continue;
      var tb = x.closest("table"); if (tb && r0.contains(tb)) x = tb;
      x = oOwner(x, r0); if (x !== r0 && x.parentElement) x = x.parentElement;
      for (var y = x, d = 0; y && y !== r0 && d < 12; y = y.parentElement, d++) { var ox = getComputedStyle(y).overflowX; if (ox === "auto" || ox === "scroll") { x = y; break; } }
      if (!r0.contains(x)) x = r0;
      out.push(x);
    }
    return out.filter(function (x, k) { for (var m = 0; m < out.length; m++) if (m !== k && out[m] !== x && out[m].contains(x)) return false; return out.indexOf(x) === k; });
  }
  function fontRegs(regs) {
    var wl = Dc.getElementById("well"), out = []; if (!wl) return out;
    regs.forEach(function (r) { var x = wl.contains(r) ? r : r.contains(wl) ? wl : null; if (x && out.indexOf(x) < 0) out.push(x); });
    return out.filter(function (x) { return !out.some(function (y) { return y !== x && y.contains(x); }); });
  }
  function run() {
    var fOn = on("font") && !locked(), oOn = on("orphan");
    langSync(); // 画面の作り直しで #well が替わった時・言葉を切り替えた時
    if (!fOn) SCH.fj = null; if (!oOn) SCH.ojs = [];
    if (!fOn && !oOn) { SCH.dirty = false; SCH.reg = []; return; }
    var t0 = nowMs(), k = scrKey();
    if (k !== SCH.sk) { V.n.sk = (V.n.sk || 0) + 1; if (V.dbg) { V._sk = V._sk || []; V._sk.push(Math.round(t0) + " " + k + " ← " + SCH.sk + " used " + Math.round(SCH.used)); } SCH.sk = k; SCH.used = 0; SCH.gsum = 0; SCH.ssum = 0; SCH.reset = Date.now(); SCH.all = true; SCH.dirty = true; SCH.fj = null; SCH.ojs = []; }
    if (SCH.grant || SCH.sgrant) {
      var g = Math.max(0, Math.min(SCH.grant, GMAX - SCH.gsum)), sg = Math.max(0, Math.min(SCH.sgrant, GSMAX - SCH.ssum)), u0 = SCH.used, nu = Math.max(0, Math.min(u0, CAP - g - sg));
      if (u0 > nu) { var gg = Math.min(g, u0 - nu); SCH.gsum += gg; SCH.ssum += (u0 - nu) - gg; SCH.used = nu; }
      SCH.grant = 0; SCH.sgrant = 0;
    }
    if (SCH.used >= CAP) { if (SCH.dirty) V.n.ocap = (V.n.ocap || 0) + 1; SCH.dirty = false; SCH.all = false; SCH.reg = []; return; } // この画面の分は使い切った（残りは直さない）
    SCH.t0 = t0; SCH.ab = false; DL = t0 + Math.min(SLICE * SCH.boost, CAP - SCH.used); // 速い端末で、同じ所で2回止まった時は、次の回を長く（4倍まで）
    try {
      if (SCH.soft) {
        var since = t0 - (SCH.lastAll || 0);
        if (since >= 3000) { SCH.all = true; SCH.dirty = true; SCH.soft = 0; }
        else { clearTimeout(SCH.softT); SCH.softT = setTimeout(function () { soon(0); }, Math.ceil(3000 - since)); }
      }
      if (SCH.dirty) {
        SCH.dirty = false;
        var all = SCH.all, reg = SCH.reg; SCH.all = false; SCH.reg = [];
        if (all) SCH.lastAll = t0;
        try { coFix(); } catch (e) { err("co", e); }
        var roots = oRoots(), regs = all ? roots.slice() : regsOf(reg, roots);
        if (regs.length) {
          V.n.ojob = (V.n.ojob || 0) + 1;
          if (V.dbg) { V._dl = V._dl || []; if (V._dl.length < 200) V._dl.push(Math.round(t0) + " " + (all ? "ALL " : "") + regs.map(dsc).join(" , ").slice(0, 300)); }
          if (fOn) { var fr = fontRegs(regs); if (fr.length) { var nj = fontJob(fr); if (SCH.fj && !all) { nj.cand = nj.cand.concat(SCH.fj.cand.slice(SCH.fj.i)); nj.later = SCH.fj.later; } SCH.fj = nj; } }
          if (oOn) { var oj = oJob(regs, roots); if (all) SCH.ojs = [oj]; else SCH.ojs.unshift(oj); }
        }
      }
      // 近くの字の大きさ → 近くの折れ → 遠くの字の大きさ → 遠くの折れ
      if (SCH.fj) fontRun(SCH.fj, false);
      var i; for (i = 0; i < SCH.ojs.length; i++) oStep(SCH.ojs[i], false);
      if (SCH.fj) { fontRun(SCH.fj, true); SCH.fj = null; }
      while (SCH.ojs.length) { oStep(SCH.ojs[0], true); SCH.ojs.shift(); }
    } catch (e) { if (e !== ABORT) err("run", e); else SCH.ab = true; if (e === ABORT && V.dbg) { V._ab = V._ab || []; if (V._ab.length < 100) V._ab.push(Math.round(nowMs() - t0) + " " + (SCH.fj ? "f" + SCH.fj.i + "/" + SCH.fj.cand.length : "-") + " " + SCH.ojs.map(function (j) { return j.ri + "/" + j.regs.length + "." + j.ph + "." + j.i + "/" + (j.a ? j.a.length : "-") + (j.far ? "F" : ""); }).join(",")); } }
    finally {
      DL = 0; TJOB = false;
      var sd = nowMs() - t0; SCH.used += sd; V.n.oms = Math.round(SCH.used); V.n.osl = (V.n.osl || 0) + 1;
      if (sd > (V.n.smax || 0)) V.n.smax = Math.round(sd); if (sd > SLICE_MAX + 5) V.n.slong = (V.n.slong || 0) + 1; // 1回の長さ（試験で読む）
      if (DMO) try { DMO.takeRecords(); } catch (x) { /* 無視 */ }
    }
    var sig = (SCH.fj ? SCH.fj.i + "/" + SCH.fj.cand.length + "/" + SCH.fj.later.length : "-") + "|" + SCH.ojs.map(function (j) { return j.ri + "." + j.ph + "." + j.i + "." + j.si + "." + j.later.length + "." + j.redo.length; }).join(",");
    if (FAST) SCH.boost = sig === SCH.lsig && SCH.ab ? Math.min(SCH.boost * 2, 4) : 1;
    if (sig === SCH.lsig && !SCH.dirty && (SCH.fj || SCH.ojs.length) && (!FAST || SCH.boost >= 4)) { if (++SCH.still >= 3) { SCH.fj = null; SCH.ojs = []; V.n.ostill = (V.n.ostill || 0) + 1; } } else SCH.still = 0;
    SCH.lsig = sig;
    if (SCH.used < CAP && (SCH.fj || SCH.ojs.length || SCH.dirty)) nextSlice();
  }
  // 試験で読む内訳（run の中の時間・V126UI1.tmb の x.〇〇）
  function acc(f, nm) { return function () { var a = nowMs(); try { return f.apply(this, arguments); } finally { V.tmb[nm] = (V.tmb[nm] || 0) + nowMs() - a; } }; }
  tblOne = acc(tblOne, "x.tbl"); oBox = acc(oBox, "x.box"); fontRun = acc(fontRun, "x.font"); coFix = acc(coFix, "x.co"); baseOn = acc(baseOn, "x.base"); rowOne = acc(rowOne, "x.row"); gOne = acc(gOne, "x.g"); orphRoot = acc(orphRoot, "x.root");
  run = timed(run, "run"); V.run = run;
  // 見張り：この層の外で中身が変わった所（字・子・印〔class〕・開閉・隠す・style）。この層の処理の後には takeRecords で、自分の変更を捨てる
  var DMO = null, dmoCb = null;
  // この層の文字の直し（やりとり・取引条件・商品の要点）：前に貯まった変化（アプリの物）を先に見張りに渡してから直す
  // （文字を変えた所は、折れの見直しが要るので、後の変化も見張りに渡す。この層の折れの直しの印・span の変化は見張りが自分で見分けて捨てる）
  function own(f) { return function () { if (DMO && dmoCb) { var rs = DMO.takeRecords(); if (rs.length) dmoCb(rs); } try { return f.apply(this, arguments); } finally { if (DMO && dmoCb) { var rs2 = DMO.takeRecords(); if (rs2.length) dmoCb(rs2); } } }; }
  function mRoots() { return ["well", "rdside", "lgv", "v110mob", "tabbar", "v125u1-mdock"].map(function (id) { var e = Dc.getElementById(id); return e && id === "well" && e.parentElement && e.parentElement.classList.contains("stage") ? e.parentElement : e; }).filter(function (x) { return !!x; }); }
  function dmoStart() {
    if (DMO || typeof MutationObserver !== "function") return;
    try {
      DMO = new MutationObserver(dmoCb = timed(function (ms) {
        if (!on("font") && !on("orphan")) return;
        // 画面が変わった・すでに全部を見直す予定の時は、1つずつ見ない（次の回で全部を見る）
        if (SCH.all || scrKey() !== SCH.sk) { SCH.dirty = true; SCH.all = true; soon(120); return; }
        var roots = null, hit = false;
        for (var i = 0; i < ms.length; i++) {
          var t = ms[i].target; if (t && t.nodeType !== 1) t = t.parentElement; if (!t || !t.isConnected) continue;
          roots = roots || mRoots();
          var inR = false, q; for (q = 0; q < roots.length; q++) if (roots[q].contains(t)) { inR = true; break; }
          if (!inR) { for (q = 0; q < roots.length; q++) if (t.contains(roots[q])) { if (ms[i].type === "childList" ? !nodesHaveRoot(ms[i], roots) : ms[i].type === "attributes" && ms[i].attributeName === "class" ? !clsDiff(ms[i].oldValue, t.getAttribute("class")) : ms[i].type !== "attributes" || (t !== H && t !== Dc.body) || (ms[i].attributeName === "style" && !fontStyleDiff(ms[i].oldValue, t.getAttribute("style")))) break;
            if (ms[i].type === "attributes") SCH.soft = SCH.soft || nowMs(); else SCH.all = true; // html・body の印の変化は、3秒に1回までまとめて全部を見直す（ほかの層が印を何度も付け外しするため）
            hit = true; V.n.dall = (V.n.dall || 0) + 1; if (V.dbg) { V._dm = V._dm || []; var o1 = String(ms[i].oldValue || "").split(/\s+/), n1 = String(t.getAttribute(ms[i].attributeName || "class") || "").split(/\s+/); if (V._dm.length < 400) V._dm.push(Math.round(nowMs()) + " ALL " + ms[i].type + ":" + (ms[i].attributeName || "") + " " + dsc(t) + (ms[i].attributeName === "class" ? " +" + n1.filter(function (c) { return o1.indexOf(c) < 0; }).join(",") + " -" + o1.filter(function (c) { return n1.indexOf(c) < 0; }).join(",") : " " + String(ms[i].oldValue || "").slice(0, 60))); } break; } continue; }
          if (t.closest(O_NOT)) continue;
          SCH.reg.push(t); hit = true; if (V.dbg) { V._dm = V._dm || []; if (V._dm.length < 400) V._dm.push(Math.round(nowMs()) + " " + ms[i].type + (ms[i].attributeName ? ":" + ms[i].attributeName : "") + " " + dsc(t)); }
        }
        if (hit) { SCH.dirty = true; V.n.dmo = (V.n.dmo || 0) + 1; soon(120); }
      }, "dmo"));
      DMO.observe(H, { childList: true, subtree: true, characterData: true, attributes: true, attributeOldValue: true, attributeFilter: ["class", "open", "hidden", "style"] });
    } catch (e) { err("dmo", e); }
  }
  // 根より外（body・本文の外の箱）の子の足し引き：根そのもの（または根を含む物）が足された・外された時だけ（知らせ・窓の足し引きは数えない）
  function nodesHaveRoot(m, roots) {
    var f = function (L) { for (var i = 0; i < L.length; i++) { var n = L[i]; if (n.nodeType !== 1) continue; for (var q = 0; q < roots.length; q++) if (n === roots[q] || n.contains(roots[q])) return true; if (n.id && /^(well|rdside|lgv|v110mob|tabbar|v125u1-mdock)$/.test(n.id)) return true; } return false; };
    return f(m.addedNodes) || f(m.removedNodes);
  }
  // 根より外（html・body など）の印の変化：この層の印（v126u1-）だけの違いは数えない
  // html・body の style の変化で、字の大きさ・拡大に関わる物があるか（CSS の変数〔--vvh など〕だけの変化は見ない）
  function fontStyleDiff(a, b) { var f = function (x) { return String(x || "").split(";").filter(function (d) { return /^\s*(font|zoom|-webkit-text-size|text-size)/i.test(d); }).map(function (d) { return d.trim(); }).join(";"); }; return f(a) !== f(b); }
  function clsDiff(a, b) {
    var f = function (x) { return String(x || "").split(/\s+/).filter(function (c) { return c && c.indexOf("v126u1-") !== 0; }).sort().join(" "); };
    return f(a) !== f(b);
  }
  var pMsg = timed(function () { msgFix(); }, "p.msg"), pChip = timed(function () { chipFix(); }, "p.chip"), pWell = timed(function () { wellInc(); }, "p.well"), pList = timed(function () { if (typeof V.listFix === "function") V.listFix(); }, "p.list");
  function pass() { pMsg(); pChip(); pWell(); pList(); }
  var PPR = 0;
  var postPass = timed(own(function () { PPR = 0; try { pass(); } catch (e) { err("post", e); } }), "post");
  var post = timed(function () {
    try {
      hookPaint(); hookJny(); hookFloor(); hookToast(); dmoStart();
      // 文字の直しは、この描き直しの後の最初の描画の前に1回（同じ描画の前に何回呼ばれてもまとめて1回）
      if (!PPR) { if (W.requestAnimationFrame) PPR = W.requestAnimationFrame(postPass); else postPass(); }
      // 違う画面＝この画面の時間を数え直す（run で）。同じ画面の描き直し＝30秒たっていれば数え直す・それより早い時は少し足す（合わせて GMAX まで。描き直しがくり返しても重くならない）
      if (scrKey() === SCH.sk) { if (Date.now() - SCH.reset > 30000) { SCH.used = 0; SCH.gsum = 0; SCH.ssum = 0; SCH.reset = Date.now(); } else SCH.grant = Math.max(SCH.grant, REFILL); }
      want("post", "raf", true);
    } catch (e) { err("post", e); }
  }, "post");
  V.post = post;
  function wrapObj(o, k, after, tag) {
    try {
      var f0 = o && o[k];
      if (typeof f0 !== "function" || f0[tag]) return false;
      var f = function () { var r = f0.apply(this, arguments); try { after(); } catch (e) { err(k, e); } return r; };
      Object.keys(f0).forEach(function (x) { if (!(x in f)) { try { f[x] = f0[x]; } catch (e) { /* 無視 */ } } });
      f[tag] = 1; f.__v126orig = f0;
      o[k] = f;
      return true;
    } catch (e) { err("wrap " + k, e); return false; }
  }
  function hookAfter() { var R = W.RDX; if (!R || typeof R.after !== "function") return false; wrapObj(R, "after", post, "__v126ui1"); return true; }
  // 直接連絡の描き直し（mRows の後に呼ばれる）の後
  var PRAF = 0;
  var paintFix = timed(own(function () { PRAF = 0; try { if (on("msg")) { rowsFix(); listCut(); compFix(); scopeDup(); } } catch (e) { err("paint", e); } soon(60); }), "paint");
  function hookPaint() { if (typeof W.v70dealMsgPaint === "function") wrapObj(W, "v70dealMsgPaint", function () { if (PRAF) return; if (W.requestAnimationFrame) PRAF = W.requestAnimationFrame(paintFix); else paintFix(); }, "__v126ui1"); }
  // 前提の帯の描き直しの後（札が作り直される）
  // 描き直しの後に 22.08 の文字の下限（ux19Floor）が呼ばれる（render・renderAdmin・fwdRender・openDW の後・幅の変更）。その後に1回だけ本文の字を見る（60ms まとめ・見張りは作らない）
  function hookFloor() {
    try {
      if (typeof W.ux19Floor !== "function" || W.ux19Floor.__v126u1) return;
      var f0 = W.ux19Floor;
      var f1 = function () { var r = f0.apply(this, arguments); try { if (on("font") || on("orphan")) soon(60); } catch (x) { /* 無視 */ } return r; };
      f1.__v126u1 = 1; f1.__orig = f0;
      W.ux19Floor = f1;
    } catch (e) { err("floorHook", e); }
  }
  function hookJny() { var R = W.RDX; if (R && typeof R.jnyPaint === "function") wrapObj(R, "jnyPaint", timed(own(chipFix), "jny"), "__v126ui1"); }
  // 入力欄の［社内のみ／共有］・宛先を変えた後は入力欄が描き直されることがある → 一度だけ付け直す
  // 幅・拡大率が変わったら、印を外して測り直す（狭い画面の決まりで字が大きくなる物を 14px に押さえたままにしない）。22.08 の下限（幅の変更の 260ms 後）の後に
  var TRS = null, WSIG = W.innerWidth + "|" + (W.devicePixelRatio || 1);
  W.addEventListener("resize", function () {
    var sig = W.innerWidth + "|" + (W.devicePixelRatio || 1); VW = W.innerWidth;
    if (sig === WSIG) return; // 高さだけ（スマホのアドレスの帯の出入り）は測り直さない
    WSIG = sig;
    clearTimeout(TRS);
    TRS = setTimeout(function () { try { if (on("font")) fontBack(); if (on("orphan")) orphBack(); SCH.sk = ""; want("resize", 0, true); } catch (x) { err("font", x); } }, 400);
  });
  Dc.addEventListener("click", function (e) {
    try {
      if (!on("font") && !on("orphan")) return;
      // ログインを押した：入る前の画面はすぐ消えるので、その画面の残りの直しはやめる（入った後の画面の分に回す）
      if (locked() && e.target && e.target.closest && e.target.closest("#lg-go")) { if (SCH.sk.indexOf("lock|") === 0) SCH.used = CAP; SCH.fj = null; SCH.ojs = []; return; }
      SCH.grant = Math.max(SCH.grant, REFILL); soon(300);
    } catch (x) { /* 無視 */ }
  }, true);
  // 画面を動かした時：遠くて後に回した所が近くに来たら、少し足して続きを
  Dc.addEventListener("scroll", function () {
    try {
      if (!on("font") && !on("orphan")) return;
      var nw = Date.now(); if (nw - SCH.scr < 250) return; SCH.scr = nw;
      if ((SCH.fj && SCH.fj.later.length) || SCH.ojs.some(function (j) { return j.far || j.later.length; })) { SCH.sgrant = Math.max(SCH.sgrant || 0, 30); soon(60); }
    } catch (x) { /* 無視 */ }
  }, { capture: true, passive: true });
  Dc.addEventListener("click", function (e) {
    try { if (V.sw !== false && e.target && e.target.closest && e.target.closest("#well .composer [data-mscope], #well .composer .z7u-winbtn, #v70dealdm, #thbar")) setTimeout(own(msgFix), 120); } catch (x) { /* 無視 */ }
  }, true);

  // 12/22 夜（まとめ役）：指の端末の CSS（rd_v126ui1.css の v126u1-cja）。word-break:auto-phrase は要素の lang が ja の時だけ効く（日本語の画面の html には lang が無い）ので、
  // 日本語の画面で #well に lang="ja"、html に印 v126u1-cja を付ける。測らない（属性を読むだけ）。html には lang を付けない（左のメニューの html:not([lang|=ja]) の決まりを変えないため）。opt.orphan を外すと両方外す
  function langSync() {
    try {
      var hl = H.getAttribute("lang"), ja = hl ? /^ja/i.test(hl) : (H.getAttribute("data-lang") || "ja") === "ja";
      var want = !FINE && on("orphan") && ja, wl = Dc.getElementById("well");
      if (wl) { if (want && !wl.hasAttribute("lang")) { wl.setAttribute("lang", "ja"); wl.__v126u1lang = 1; } else if (!want && wl.__v126u1lang) { if (wl.getAttribute("lang") === "ja") wl.removeAttribute("lang"); wl.__v126u1lang = 0; } }
      if (H.classList.contains("v126u1-cja") !== want) H.classList.toggle("v126u1-cja", want);
    } catch (e) { err("lang", e); }
  }
  /* ═════ 切り替え ═════ */
  var BOOTN = 0, BPT = 0;
  V.apply = timed(function () {
    try {
      Object.keys(CLS).forEach(function (k) { var want = on(k); if (H.classList.contains(CLS[k]) !== want) H.classList.toggle(CLS[k], want); });
      own(langSync)();
      var boot1 = BOOTN < 3; BOOTN++;
      if (!on("msg")) msgBack(); else if (!boot1) msgFix();
      if (!on("inc")) chipBack(); else if (!boot1) { chipFix(); wellInc(); }
      if (boot1) { clearTimeout(BPT); BPT = setTimeout(timed(own(function () { try { if (on("msg")) msgFix(); if (on("inc")) { chipFix(); wellInc(); } if (on("list")) listFix(); } catch (e) { err("boot", e); } }), "boot"), 0); }
      else if (typeof V.listApply === "function") V.listApply();
      if (!on("font")) fontBack();
      if (!on("orphan")) orphBack(); else { try { coFix(); } catch (e) { err("co", e); } }
      if (!boot1) { SCH.sk = ""; SCH.fj = null; SCH.ojs = []; } // 測り直し（この画面の時間も数え直す。読み込みの時の3回は1つの画面として数える）
      if (on("font") || on("orphan")) { dmoStart(); want("apply", 0, true); }
    } catch (e) { err("apply", e); }
  }, "apply");
  function boot() { hookAfter(); hookPaint(); hookJny(); hookFloor(); hookToast(); dmoStart(); V.apply(); }
  V.apply();
  if (Dc.readyState === "loading") Dc.addEventListener("DOMContentLoaded", boot); else boot();
  W.addEventListener("load", function () { boot(); }, { once: true });
})();
