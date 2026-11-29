/* 22.04 buy（2026-11-29 第17回 UAT〔22.03.2／22.03.3〕の直し）：STEP04 外国語営業資料・STEP05 バイヤー（AIバイヤー開拓）の中身。見せ方は rd_v104buy.js
   土台（22.03.3）・前の層は書き換えず、前の関数を控えてから包む（__v104buy の印・何度通っても同じ結果）。最後のエラーは window.V104BUY.err。
   切り替え：window.V104BUY.opt.{sort, sum, same, ind, few, only, dk, src}（false でその直しを外す＝直す前の動き）

   No.650 バイヤー表が点数の降順になっていない（A〜E・G・H。G は 33点が8番目・43点が9番目）
     原因：22.01 buyer（v101）の表は「公式サイトを確かめた会社を上・確かめられなかった会社を下」の組（V101BUYER.grp）で先に並べ、組の中だけ点数の順にしていた。
           確かめられなかった会社に高い点の会社があると、点数の順が崩れる（F は全社が同じ組だったので降順に見えた）。さらに 22.03 step（v103）は
           「選んでいる間は前の順を保つ」ため、確かめの途中で選ぶと組の順が残った。
     直し：表は「見込みの点の高い順」だけで並べる（同じ点は、確かめた会社を先・そのあとは AI が挙げた順＝毎回同じ順）。公式サイトの確かめは各行の札と理由で見せる。
           点は確かめで変わらないので、選んでいる間も行は動かない（v103 の「順を止めています」の知らせは要らなくなるので出さない）。
           見出しの下に「並び：見込みの点の高い順」と書く。v101 の「確かめられなかった会社は表の下のほうに並べ」の文は出さない（事実と合わないため）。
   No.622・676 要約の件数と表の行が合わない（G：要約「1社は確かめられませんでした」・表の未確認 2行／C：要約 7/10・表は確認済み6・要確認1・未確認3）
     原因：要約の行（v79 の確かめの行を 22.00・22.01 の層が言い直したもの）は、「URL があって確かめに行けなかった会社」だけを「確かめられなかった」と数え、
           URL の無い会社は別の文で数えていた。「7/10」は「サイトに届いた会社」（✓ 公式サイト確認 6＋サイト確認・宛先は要確認 1）を1つに数えていた。
           表の各行の札は「✓ 確認済み／宛先は要確認／別のサイトへ転送／未確認」の4つなので、言葉も数も合わなかった。
     直し：要約の行を、表の行の札と同じ分け方（V101BUYER.grp）で、表の行から数えて作る（AI の文・前の層の言い直しを使わない）。
           「公式サイトの確認（表の 10社）：✓ 確認済み 6社・宛先は要確認 1社・未確認 3社（URL なし 2社・確かめられず 1社）」。合計はいつも表の行数。
   No.657（バイヤー）同じ入力でもバイヤーの件数・分母・並び順が実行ごとに変わる
     原因：「リストを作らせる」を押すたびに AI に聞き直すため、挙げる会社・点数が毎回変わる（AI の答えの揺れ）。並び順は上の 650 の組の順でも揺れた。
     直し：同じ条件（国・業態・件数・商品の内容）で 14日以内に作ったリストがあれば、AI に聞き直さず、そのリストを開く（知らせと「新しく作り直す」ボタン）。
           並び順は点数だけで決める（上の 650）。分母（要約の「表の N社」）は表の行数。
   F（ブレーキ）のバイヤーが4社だけで点数も低い（Dah Chong Hong 53点・HKTVmall 43点＝ブレーキ部品と合わない相手）
     原因：AI への頼みに「商品の業種を扱う会社だけ」の決まりが無く、件数を埋めるために総合の商社・総合 EC を挙げていた。少ないときの説明も次の一手も無かった。
     直し：① リストの頼み（llmAsk の task "ob"）に、商品カテゴリーを実際に扱う会社だけを挙げる決まりと、業種ごとの相手の例を足す（数を業種の違う会社で埋めない）。
           ② できたリストの各社を、商品カテゴリーの言葉（ブレーキ・自動車部品・整備…）が業態・合う理由に出てくるかで見て、出てこない会社は
              「業種の合い方：要確認」の札を付け、合い方の点（fit）を 10点下げる（理由を行に書く。22.04 より前に作ったリストは札だけで点は変えない）。
           ③ 件数が頼んだ数の半分以下、または一番高い点が 55点未満のときは、表の上に理由と次の一手（業態を広げて作り直す・国を変える・自社のバイヤーを入れる）を出す。
   No.611・632・652 根拠確認で外した「のみ」が資料の画面・繁体中文の文面に残る／また出る
     原因：22.03 doc（v103）の「外した主張の一覧」は、外した文を「趣旨の辞書（CONC）・数字・英語の言葉」で見分ける。
           「〜のみ使用」「only」「僅使用」のような限定の言い切りは辞書に無く、英語の言葉の重なり（3語以上）でしか見分けられないため、
           ① 外した文が日本語・中国語だと一覧に入らない、② 英語で外した文と同じ趣旨の中国語の文（Four Seas 向けの繁体中文の文面）を見分けられなかった。
           資料の画面の「営業資料の表紙（見本）」は、資料を組んだときのバッジの控え（v101）を出すため、そのあとで外した文が見本に残った（611）。
     直し：趣旨の辞書（V103DOC.CONC＝v103 と同じもの）に「限定の言い切り（〜のみ・だけ・only・僅・只・únicamente）」を足す（原料・材料・作り方の限定だけ。
           「only 3 days」のような数の言い方は見ない）。これで資料の全ページ・全言語の文面・言い換えの両方で同じ一覧が効く。
           文面の窓を開くとき（v71obOpen）、前に作った文面にも同じ一覧を当て直す（22.04 より前に作った文面も直る）。表紙の見本は rd で外す。
   No.656 B の英語資料が開始から5分以上「読み込み中…」のまま下書きが出ない
     原因：営業資料の画面の「保存した資料」の一覧の読み込み（dk14Load）が終わらないと、一覧の数の所が「読み込み中…」のままになり、できた資料もそこに出ない。
           読み込みの中の端末の保存（IndexedDB）・同期サーバーの一覧・保存の送り直しのどれかが返ってこないと、時間の上限が無く、いつまでも続いた。
           資料づくり（dk3Generate）も、AI の答えを待つ間は段の表示が変わらず、どれだけ待っているか・いつ終わるかが分からなかった。
     直し：① 一覧の読み込みに 40 秒の上限を付け、超えたら「読み込めなかった」として一覧を出し（前に読めた一覧か、この端末の分）、理由と「↻ 読み直す」を出す。
           ② 資料づくりの間、段ごとの経過の時間を出し、2分以上同じ段のままなら「AI の答えを待っています（混んでいるときは時間がかかります）」と、
              やり直しの道（終わったあとに「もう一度作る」・急ぐときは「下書き（空欄つき）を作る」）を出す（rd）。
   No.621 G シンガポールの CPSO『List of Controlled Goods』が名称のみでリンクなし
     原因：書類の判断の表の行（V85DOC_D）は、ベトナム・マレーシア・シンガポールの3つの資料に、URL を1つ（JETRO のベトナムの Q&A）しか持っていない。
           22.01 buyer が国で絞るとシンガポールの部分だけが残り、URL はベトナムの頁なので外れて、名前だけになった。
     直し：名前だけの出どころに、確かな入口（当局の公式サイトのトップ。URL が確かなものだけを登録）と、名前での検索の道を添え、「リンク未登録・要確認」と書く（rd）。
           CPSO＝シンガポール 消費者製品安全室（Enterprise Singapore）の公式サイト https://www.consumerproductsafety.gov.sg/ （頁の場所は要確認）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V104BUY && W.V104BUY.__logic) return;
  const V = (W.V104BUY = W.V104BUY || {});
  V.__logic = 1;
  V.v = "22.04";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  V.opt = Object.assign({ sort: true, sum: true, same: true, ind: true, few: true, only: true, dk: true, src: true }, V.opt || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const lang = () => { try { const v = String((typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } }; // eslint-disable-line no-undef
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const NK = (s) => { let x = String(s == null ? "" : s); try { x = x.normalize("NFKC"); } catch (e) { /* そのまま */ } return x; };
  V.M = M; V.F = F; V.E = E; V.lang = lang; V.NK = NK;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ob = () => { try { return typeof V71OB !== "undefined" ? V71OB : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.ob = ob;
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v104buy) return false;
      const g = mk(o);
      g.__v104buy = 1;
      W[name] = g;
      return true;
    } catch (e) { err("wrap " + name, e); return false; }
  }
  V.wrap = wrap;
  const toast = (s) => { try { if (fn("v71obToast")) W.v71obToast(s); else if (fn("toast")) W.toast(s); } catch (e) { /* 無視 */ } };

  /* ══════════ 表の行の分け方（表の札と同じ）＝ V101BUYER.grp：0 確認済み／1 宛先は要確認／2 転送／3 未確認 ══════════ */
  function grp(l) {
    try { if (W.V101BUYER && typeof W.V101BUYER.grp === "function") return W.V101BUYER.grp(l); } catch (e) { /* 下へ */ }
    if (!l || l.smp) return 0;
    if (l.v79x) return 9;
    const st = l.v79u && l.v79u.st;
    let ver = false; try { ver = fn("v79obVerified") ? !!W.v79obVerified(l) : st === "ok"; } catch (e) { ver = st === "ok"; }
    if (l.v79ok || (st === "ok" && ver)) return 0;
    if (st === "ok") return 1;
    if (st === "redir") return 2;
    return 3;
  }
  V.grp = grp;
  const pts = (l) => { const p = +(l && l.pts); return isFinite(p) ? p : 0; };
  V.pts = pts;

  /* ══════════ No.650 並べ方：見込みの点の高い順（同じ点は、確かめた会社を先・そのあとは AI が挙げた順） ══════════ */
  function order(leads) {
    const L = (Array.isArray(leads) ? leads : []).map((l, i) => ({ l, i, g: grp(l) }));
    L.sort((a, b) => (pts(b.l) - pts(a.l)) || (Math.min(a.g, 3) - Math.min(b.g, 3)) || (a.i - b.i));
    return L.map((x) => x.l);
  }
  V.order = order;

  /* ══════════ No.622・676 要約：表の行と同じ分け方で、表の行から数える ══════════ */
  function rowsOf(run) { return ((run && run.leads) || []).filter((l) => l && !l.smp && !l.v79x); }
  V.rowsOf = rowsOf;
  function counts(run) {
    const L = rowsOf(run);
    const all = ((run && run.leads) || []).filter((l) => l && !l.smp);
    const c = { n: L.length, ok: 0, mid: 0, redir: 0, un: 0, noUrl: 0, fail: 0, yet: 0, gone: all.length - L.length };
    L.forEach((l) => {
      const g = grp(l);
      if (g === 0) c.ok++;
      else if (g === 1) c.mid++;
      else if (g === 2) c.redir++;
      else {
        c.un++;
        if (!String(l.url || "").trim()) c.noUrl++;
        else if (l.v79u && l.v79u.st) c.fail++;
        else c.yet++;
      }
    });
    return c;
  }
  V.counts = counts;
  function busyRun(run) {
    try { if (W.V101BUYER && typeof W.V101BUYER.busyRun === "function") return !!W.V101BUYER.busyRun(run); } catch (e) { /* 下へ */ }
    try { return !!(typeof V79OB !== "undefined" && V79OB && V79OB.busy); } catch (e) { return false; } // eslint-disable-line no-undef
  }
  function sumLine(run) {
    const c = counts(run);
    if (!c.n && !c.gone) return "";
    const parts = [];
    parts.push(F(M("✓ 確認済み {a}社", "✓ verified {a}", "✓ 已确认 {a} 家", "✓ verificadas {a}"), { a: c.ok }));
    if (c.mid) parts.push(F(M("宛先は要確認 {b}社", "address to check {b}", "收件地址待确认 {b} 家", "dirección por confirmar {b}"), { b: c.mid }));
    if (c.redir) parts.push(F(M("別のサイトへ転送 {r}社", "redirected {r}", "跳转到其他网站 {r} 家", "redirigidas {r}"), { r: c.redir }));
    parts.push(F(M("未確認 {u}社", "unverified {u}", "未确认 {u} 家", "sin verificar {u}"), { u: c.un }));
    let t = F(M("公式サイトの確認（表の {n}社）：", "Website check (the {n} in the table): ", "官网确认（表中 {n} 家）：", "Verificación web (las {n} de la tabla): "), { n: c.n }) + parts.join(M("・", ", ", "・", ", "));
    const sub = [];
    if (c.noUrl) sub.push(F(M("URL なし {x}社", "no URL {x}", "无网址 {x} 家", "sin URL {x}"), { x: c.noUrl }));
    if (c.fail) sub.push(F(M("確かめられず {y}社", "could not check {y}", "无法核实 {y} 家", "no se pudo verificar {y}"), { y: c.fail }));
    if (c.yet) sub.push(F(M("まだ確かめていない {z}社", "not checked yet {z}", "尚未核实 {z} 家", "aún sin verificar {z}"), { z: c.yet }));
    if (c.un && sub.length) t += M("（", " (", "（", " (") + sub.join(M("・", ", ", "・", ", ")) + M("）", ")", "）", ")");
    t += M("。", ".", "。", ".");
    if (c.un) t += M("未確認の会社は、各行に理由を書いています（「要確認」のまま）。", " The reason is on each unverified row (still “to be confirmed”).", "未确认的公司在各行写明了原因（仍为“需确认”）。", " El motivo figura en cada fila sin verificar (sigue “por confirmar”).");
    if (c.yet && run && ((run.v100chk && run.v100chk.capped) || (run.v79chk && run.v79chk.why === "cap"))) t += M("今日の確かめの上限に達したため、まだの会社は 0時（日本時間）以降に「確かめ直す」で続きから確かめられます。", " Today's check limit was reached; use “Check again” after midnight JST to continue.", "已达到今日核实上限，请在日本时间 0 点以后点“重新核实”继续。", " Se alcanzó el límite diario; use «Verificar de nuevo» después de medianoche (JST).");
    if (c.gone) t += F(M("ほかに、公式サイトに届かず外した会社 {g}社（表の下で理由を見て、戻せます）。", " Plus {g} removed because the website could not be reached (see below the table; you can put them back).", "另有 {g} 家因官网无法访问而移除（可在表格下方查看原因并恢复）。", " Además, {g} retiradas porque su web no respondía (ver debajo de la tabla; puede restaurarlas)."), { g: c.gone });
    const re = c.fail + c.yet;
    return `<div class="v79chk v100ai-chk v104b-chk" data-v104b-chk="1" data-v100chk="1" role="status" data-noi18n="1" data-zskeep="1"><span>🔎 ${E(t)}</span>${re ? `<button type="button" class="btn g" data-v79chk="1" data-v100chkbtn="1">${E(F(M("確かめ直す（{k}社）", "Check again ({k})", "重新核实（{k} 家）", "Verificar de nuevo ({k})"), { k: re }))}</button>` : ""}</div>`;
  }
  V.sumLine = sumLine;
  wrap("v79obCheckHtml", (o) => function (run) {
    const h = o.apply(this, arguments);
    try {
      if (!V.opt.sum || !run || run.how === "smp" || run.v100smp) return h;
      if (!run.v79chk || run.v79chk.st !== "ok" || busyRun(run)) return h;
      if (!rowsOf(run).length && !counts(run).gone) return h;
      const s = sumLine(run);
      if (s) { cnt("sum"); return s; }
    } catch (e) { err("sum", e); }
    return h;
  });
  // v101 の件数の注記：「確かめられなかった会社は表の下のほうに並べ…」は、点数の順に並べるので出さない（未確認の数は上の要約の行に出す）
  (function () {
    try {
      const B = W.V101BUYER;
      if (!B || typeof B.obCount !== "function" || B.obCount.__v104buy) return;
      const o = B.obCount;
      B.obCount = function (run) {
        const c = o.apply(this, arguments);
        try { if (V.opt.sort && c && c.unchk) { c.v104unchk = c.unchk; c.unchk = 0; } } catch (e) { err("obCount", e); }
        return c;
      };
      B.obCount.__v104buy = 1;
    } catch (e) { err("obCountW", e); }
  })();

  /* ══════════ No.657 同じ条件なら同じリスト（AI に聞き直さない） ══════════ */
  function hash(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function briefKey() {
    try {
      const b = fn("v71obBrief") ? W.v71obBrief() : {};
      const T = ten() || {};
      return hash(JSON.stringify([T.uid || "", b.itemJa || b.item || "", b.cat || "", (b.st || []).join("|"), b.price || "", b.moq || "", b.term || "", NK(String((dd() || {}).hs || ""))]));
    } catch (e) { return ""; }
  }
  function condKey(cty, biz, n) {
    const bz = (Array.isArray(biz) && biz.length ? biz.slice() : ["*"]).map(String).sort().join(",");
    return [String(cty || ""), bz, String(+n || 10), briefKey()].join("|");
  }
  V.condKey = condKey;
  V.reuse = V.reuse || null;
  V.force = 0;
  const DAY = 864e5;
  function findSame(key) {
    try {
      const S = fn("v71obSt") ? W.v71obSt() : null;
      if (!S || !Array.isArray(S.runs)) return -1;
      for (let i = S.runs.length - 1; i >= 0; i--) {
        const r = S.runs[i];
        if (!r || r.how !== "ai" || r.v104key !== key) continue;
        if (Date.now() - (+r.at || 0) > 14 * DAY) continue;
        if (!rowsOf(r).length) continue;
        return i;
      }
    } catch (e) { err("findSame", e); }
    return -1;
  }
  V.findSame = findSame;
  wrap("v71obBuild", (o) => async function () {
    let key = "";
    try {
      const O = ob();
      if (O && !O.busy && fn("v71obReadForm")) {
        const f = W.v71obReadForm();
        if (f && f.cty) {
          key = condKey(f.cty, f.biz, f.n);
          if (V.opt.same && !V.force) {
            const i = findSame(key);
            if (i >= 0) {
              const S = W.v71obSt();
              S.cur = i;
              O.sel = {};
              try { W.v71obSave(); } catch (e) { /* 無視 */ }
              V.reuse = { at: Date.now(), runAt: S.runs[i].at, key };
              cnt("reuse");
              try { W.v71obPaint(); } catch (e) { /* 無視 */ }
              toast(M("前と同じ条件で作ったリストを開きました（AI に聞き直していません）", "Opened the list made with the same conditions (the AI was not asked again)", "已打开相同条件下生成的名单（未重新询问 AI）", "Se abrió la lista creada con las mismas condiciones (no se volvió a preguntar a la IA)"));
              return;
            }
          }
        }
      }
    } catch (e) { err("same", e); }
    V.force = 0;
    V.reuse = null;
    const S0 = fn("v71obSt") ? W.v71obSt() : null;
    const n0 = S0 && Array.isArray(S0.runs) ? S0.runs.length : 0;
    const last0 = n0 ? S0.runs[n0 - 1] : null;
    const r = await o.apply(this, arguments);
    try {
      const S = W.v71obSt();
      const run = S.runs[S.runs.length - 1];
      if (run && run !== last0) {
        run.v104 = V.v;
        if (key) run.v104key = key;
        if (run.how === "ai") indApply(run, true);
        try { W.v71obSave(); } catch (e) { /* 無視 */ }
        try { W.v71obPaint(); } catch (e) { /* 無視 */ }
      }
    } catch (e) { err("stamp", e); }
    return r;
  });
  V.rebuild = function () {
    try {
      const O = ob();
      if (O && O.busy) return;
      V.force = 1;
      cnt("rebuild");
      return W.v71obBuild();
    } catch (e) { V.force = 0; err("rebuild", e); }
  };

  /* ══════════ F：業種の合い方（商品カテゴリーの言葉が、相手の業態・合う理由に出てくるか） ══════════ */
  const IND = [
    { k: "auto", lab: "自動車部品", hit: /ブレーキ|brake|自動車|車両|カー用品|カーパーツ|\bcar\b|cars\b|vehicle|automotive|\bauto\b|auto ?parts|motor|モーター|整備|修理工場|garage|workshop|aftermarket|アフターマーケット|補修部品|タイヤ|tyre|tire|二輪|バイク|motorcycle|汽車|汽车|車用|车用|零件|配件|煞車|刹车|維修|维修|repuestos|automotriz/i,
      cat: /ブレーキ|brake|自動車|カー用品|車両|二輪|automotive|auto ?parts|^87(?:08|14)/i,
      hint: "自動車部品（ブレーキなど）なら、自動車部品の輸入商社・卸、整備工場・修理工場向けの部品販売店、アフターマーケットの専門店、自動車部品の EC を挙げる" },
    { k: "mach", lab: "機械・工業部品", hit: /bearing|ベアリング|軸受|industrial|工業|産業|機械|machinery|machine|engineering|hardware|automation|\bFA\b|transmission|motion|spare ?parts|部品|parts|MRO|工具|tools?\b|maintenance|保全|製造|manufactur|工厂|工廠|轴承|軸承|机械|五金|rodamientos|industria/i,
      cat: /軸受|ベアリング|bearing|機械|工業部品|工具|^84(?:82|83|84|66)/i,
      hint: "工業部品（軸受など）なら、産業用部品の輸入商社・卸、保全・MRO の販売店、機械メーカー・整備会社向けの代理店を挙げる" },
    { k: "food", lab: "食品", hit: /food|食品|食材|grocery|groceries|supermarket|スーパー|飲食|restaurant|horeca|catering|ホテル|hotel|日本食|調味|seasoning|sauce|deli|beverage|飲料|\btea\b|茶|snack|菓子|confection|bakery|味噌|miso|\bsoy|醤油|餐|超市|alimentos|comida|gourmet/i,
      cat: /食品|味噌|醤油|調味|菓子|飲料|茶|酒|はちみつ|健康食品|^(?:0[1-9]|1\d|2[0-2])\d{2}/i,
      hint: "食品なら、日本食品の輸入商社・卸、スーパー・日系の小売、飲食店向けの業務用卸、食品の EC を挙げる" },
    { k: "cosme", lab: "化粧品・美容", hit: /cosmetic|cosme|beauty|skin ?care|化粧|コスメ|美容|drug ?store|ドラッグ|pharmacy|薬局|salon|サロン|personal care|美妆|美妝|护肤|護膚|药妆|藥妝|cosmética|belleza/i,
      cat: /化粧品|美容|コスメ|スキンケア|セラム|美容液|^330[4-7]/i,
      hint: "化粧品なら、化粧品の輸入代理店・卸、ドラッグストア・美容の小売チェーン、美容の EC・サロン向けの卸を挙げる" },
    { k: "toy", lab: "玩具・知育", hit: /\btoys?\b|玩具|おもちゃ|\bkids\b|children|child|子ども|子供|\bbaby\b|ベビー|educational|知育|教育|\bbooks?\b|stationery|文具|hobby|ホビー|puzzle|パズル|\bgames?\b|learning|STEM|STEAM|montessori|兒童|儿童|益智|juguete|niños/i,
      cat: /玩具|おもちゃ|パズル|知育|文化・教育|^950[34]/i,
      hint: "玩具・知育なら、玩具の輸入商社・卸、玩具・知育の専門店、子ども用品の小売チェーン、教材の販売店を挙げる" },
    { k: "pet", lab: "ペット用品", hit: /\bpets?\b|ペット|\bdogs?\b|犬|\bcats?\b|猫|animal|動物|\bvet|veterinar|獣医|寵物|宠物|狗|貓|mascota/i,
      cat: /ペット|犬用|猫用|\bpet\b|^2309/i,
      hint: "ペット用品なら、ペット用品の輸入商社・卸、ペットショップ・ペットの小売チェーン、動物病院向けの卸、ペット用品の EC を挙げる" },
    { k: "med", lab: "医療・衛生用品", hit: /medical|医療|hospital|病院|clinic|クリニック|pharma|薬|health ?care|surgical|disposable|\bPPE\b|衛生|hygiene|\bmasks?\b|マスク|protective|防護|醫療|医疗|卫生|口罩|médic|sanitari|higiene/i,
      cat: /医療|衛生|マスク|ガーゼ|手袋|^(?:6307|3005|9018|4015)/i,
      hint: "医療・衛生用品なら、医療・衛生用品の輸入商社・卸、病院・介護施設向けの卸、ドラッグストア、衛生用品の EC を挙げる" }
  ];
  V.IND = IND;
  function prodInd() {
    try {
      const d = dd() || {}, b = fn("v71obBrief") ? W.v71obBrief() : {};
      const s = NK([b.cat, d.cat, b.itemJa, d.item, d.itemEn].filter(Boolean).join(" "));
      const hs = NK(String(d.hs || "")).replace(/\D/g, "");
      for (const x of IND) { if (x.cat.test(s) || (hs && x.cat.test(hs))) return x; }
    } catch (e) { err("prodInd", e); }
    return null;
  }
  V.prodInd = prodInd;
  function leadText(l) { return NK([l.name, l.biz, l.why, l.basis, l.note, l.size].filter(Boolean).join(" ")); }
  function indOf(l, P) {
    if (!P || !l || l.smp) return null;
    return P.hit.test(leadText(l)) ? { ok: 1, k: P.k } : { ok: 0, k: P.k, lab: P.lab };
  }
  V.indOf = indOf;
  // 点の付け直し（今の点の決め方に合わせる：v79 の 100点換算をした行はそれ、まだなら fit＋kb＋準備）
  function rescore(l) {
    try {
      if (l.v79s && fn("v79obScore")) l.pts = W.v79obScore(l);
      else l.pts = (+l.fit || 0) + (+l.kb || 0) + (+l.ready || 0);
      if (fn("v71obRank")) l.rank = W.v71obRank(l.pts);
    } catch (e) { err("rescore", e); }
  }
  const IND_ADJ = 10;
  V.IND_ADJ = IND_ADJ;
  function indApply(run, adj) {
    if (!V.opt.ind || !run || !Array.isArray(run.leads) || run.how === "smp" || run.v100smp) return 0;
    const P = prodInd();
    if (!P) return 0;
    let n = 0;
    run.leads.forEach((l) => {
      if (!l || l.smp) return;
      if (!l.v104ind || l.v104ind.k !== P.k) {
        const r = indOf(l, P);
        if (!r) return;
        if (l.v104ind && l.v104ind.adj) { l.fit = (+l.fit || 0) + l.v104ind.adj; rescore(l); } // 商品のカテゴリーが変わったら、前の下げを戻してから見直す
        l.v104ind = r;
      }
      if (l.v104ind.ok) return;
      n++;
      // 22.04 で作ったリストだけ、合い方の点を下げる（1回だけ。前に作ったリストは札だけ）
      if (adj && run.v104 && l.v104ind.adj == null) {
        const f0 = +l.fit || 0, cut = Math.min(IND_ADJ, f0);
        l.v104ind.adj = cut;
        l.v104ind.pts0 = l.pts;
        l.fit = f0 - cut;
        rescore(l);
      }
    });
    if (n) cnt("indNg");
    return n;
  }
  V.indApply = indApply;
  // AI への頼み（リストの段だけ）：商品カテゴリーを扱う会社だけ・少ないときは数を埋めない
  V.llmAug = function (opts) {
    if (!V.opt.ind || !opts || opts.task !== "ob" || typeof opts.sys !== "string" || !/アウトバウンド担当/.test(opts.sys) || opts.sys.indexOf("【v104ind】") >= 0) return null;
    const b = fn("v71obBrief") ? W.v71obBrief() : {};
    const P = prodInd();
    const cat = String(b.cat || (dd() || {}).cat || "").slice(0, 40), item = String(b.itemJa || b.item || "").slice(0, 60);
    const add = "\n【v104ind】業種の決まり：\n・商品（" + (item || "この商品") + (cat ? "・カテゴリー「" + cat + "」" : "") + "）を実際に扱っている会社だけを挙げる。総合 EC・百貨店・食品や日用品の総合商社など取扱品目の違う会社は、その品目を扱っていることを公開情報で確かめられたときだけ挙げ、why にその根拠（取扱品目・売場・ブランド）を書く"
      + (P ? "\n・" + P.hint : "")
      + "\n・条件に合う会社が少ないときは、業種の違う会社で数を埋めない（少ないまま返し、insight に少ない理由と、広げるとよい業態・国を書く）";
    const o2 = Object.assign({}, opts, { sys: opts.sys + add });
    cnt("prompt");
    V.lastSys = o2.sys.slice(-900);
    return o2;
  };
  (function () {
    try {
      const o = W.llmAsk;
      if (typeof o !== "function" || o.__v104buy) return;
      const g = function (q, maxTok, opts) {
        try { const o2 = V.llmAug(opts); if (o2) return o.call(this, q, maxTok, o2); } catch (e) { err("llmAsk", e); }
        return o.apply(this, arguments);
      };
      g.__v104buy = 1;
      W.llmAsk = g;
      try { llmAsk = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("llmAskW", e); }
  })();
  // 件数が少ない・点が低い・業種の合い方を確かめたい会社が多いときの知らせ（表の上）
  function fewOf(run) {
    if (!V.opt.few || !run || run.how !== "ai" || run.v100smp) return null;
    const L = rowsOf(run);
    if (!L.length) return null;
    const asked = +((run.v101 && run.v101.asked) || run.n || 0) || 0;
    const top = L.reduce((m, l) => Math.max(m, pts(l)), 0);
    const ng = L.filter((l) => l.v104ind && !l.v104ind.ok).length;
    const few = asked > 0 && L.length <= Math.max(5, Math.floor(asked / 2)) && L.length < asked;
    const low = top < 55;
    const many = ng * 2 >= L.length;
    if (!few && !low && !many) return null;
    return { n: L.length, asked, top, few, low, ng };
  }
  V.fewOf = fewOf;
  function fewHtml(run) {
    const x = fewOf(run);
    if (!x) return "";
    const P = prodInd();
    const cty = (fn("v71obT") ? W.v71obT(run.cty) : run.cty) || "";
    const head = x.few
      ? F(M("候補が少なめです（{n}社・頼んだのは {a}社・いちばん高い点 {p}点）", "Few candidates ({n} of {a} requested; top score {p})", "候选较少（{n} 家・请求 {a} 家・最高 {p} 分）", "Pocos candidatos ({n} de {a} pedidos; máx. {p})"), { n: x.n, a: x.asked, p: x.top })
      : x.low ? F(M("合う度合いが低めです（いちばん高い点 {p}点）", "Low fit scores (top score {p})", "匹配度偏低（最高 {p} 分）", "Puntuaciones bajas (máx. {p})"), { p: x.top })
        : F(M("業種の合い方を確かめたい会社が多めです（{g}社／{n}社）", "Many companies whose industry fit needs checking ({g} of {n})", "需确认行业匹配的公司较多（{g}/{n} 家）", "Muchas empresas cuyo sector hay que confirmar ({g} de {n})"), { g: x.ng, n: x.n });
    const why = [];
    if (P) why.push(F(M("{c}で{k}を実際に扱っていると確かめられた会社が、この条件では少なかったためです。", "Few companies in {c} were confirmed to actually handle {k} under these conditions.", "在此条件下，能确认在{c}实际经营{k}的公司较少。", "Con estas condiciones, pocas empresas de {c} manejan {k} de forma confirmada."), { c: cty, k: P.lab }));
    else why.push(F(M("{c}で、この商品に合うと確かめられた会社が、この条件では少なかったためです。", "Few companies in {c} were confirmed to fit this product under these conditions.", "在此条件下，能确认适合该商品的{c}公司较少。", "Con estas condiciones, pocas empresas de {c} encajan de forma confirmada."), { c: cty }));
    if (x.ng) why.push(F(M("業種の合い方を確かめたい会社（{g}社）は、行に「業種の合い方：要確認」と理由を書いています。", "{g} companies whose industry fit is unclear are marked on their rows with the reason.", "行业匹配不明的 {g} 家已在该行标注原因。", "{g} empresas con sector dudoso están marcadas en su fila con el motivo."), { g: x.ng }));
    const O = ob(), f = (O && O.f) || {};
    const narrow = Array.isArray(f.biz) && f.biz.length > 0;
    const btns = [];
    btns.push(`<button type="button" class="btn g" data-v104b-widen="1">${E(narrow ? M("業態を全部にして作り直す", "Rebuild with all business types", "改为全部业态并重新生成", "Rehacer con todos los tipos") : (+f.n || 10) < 20 ? M("20社で作り直す", "Rebuild with 20 companies", "按 20 家重新生成", "Rehacer con 20 empresas") : M("新しく作り直す", "Rebuild", "重新生成", "Rehacer"))}</button>`);
    btns.push(`<button type="button" class="btn g" data-v104b-go="cty">${E(M("ほかの国も考える（販売先国の選定）", "Consider other countries (market selection)", "考虑其他国家（选择销售国）", "Considerar otros países"))}</button>`);
    btns.push(`<button type="button" class="btn g" data-v104b-go="deal">${E(M("知っている相手を自社のバイヤーに入れる", "Add buyers you already know", "添加已认识的买家", "Añadir compradores que ya conoce"))}</button>`);
    return `<div class="v104b-few" data-v104b-few="1" role="note" data-noi18n="1" data-zskeep="1"><b>📉 ${E(head)}</b><p>${E(why.join(" "))}</p><p class="v104b-next"><span>${E(M("次の一手：", "Next step: ", "下一步：", "Siguiente paso: "))}</span>${btns.join("")}</p></div>`;
  }
  V.fewHtml = fewHtml;

  /* ══════════ No.611・632・652 限定の言い切り（〜のみ・only・僅）を、外した主張の趣旨に足す ══════════ */
  const ONLY_RE = new RegExp([
    // 英語：made/brewed … only with、uses only、only uses、contains only、nothing but、100% domestic …（「only 3 days」「only one」は見ない）
    "\\b(?:only|solely|exclusively|purely)\\s+(?:uses?|using|made|crafted|brewed|produced|fermented|grown|sourced|contains?)\\b",
    "\\b(?:uses?|using|made|crafted|brewed|produced|fermented|grown|sourced|contains?|containing)\\s+(?:with\\s+|from\\s+)?(?:only|solely|exclusively)\\b(?!\\s+(?:\\d|one\\b|a\\b|an\\b|in\\b|for\\b|by\\b|on\\b|at\\b|to\\b))",
    "\\b(?:made|crafted|brewed|produced)\\s+(?:with|from)\\s+nothing but\\b",
    "\\bnothing but\\b",
    "\\b100\\s?%\\s+(?:domestic|japanese|natural|pure|organic|local|home-?grown)\\b",
    // 日本語：〜のみ使用・だけを使う・のみで仕込む・原料は〜のみ
    "(?:のみ|だけ)(?:を)?(?:使用|使っ|使い|使う|用い|配合|原料|で(?:作|造|仕込|醸造|製造|仕上|つく))",
    "(?:原料|原材料|材料|素材|成分)(?:は|に)[^。\\n]{1,24}(?:のみ|だけ)",
    // 中国語（繁体・簡体）：僅使用・只使用・只採用・純以・100% 使用日本
    "(?:僅|仅|只|唯)(?:使用|採用|采用|選用|选用|用|以)",
    "(?:100\\s?%|百分之百|全部|全程)\\s*(?:使用|採用|采用)?\\s*(?:日本|國產|国产|天然|純|纯)",
    "純(?:天然|日本產|日本产|國產|国产)",
    // スペイン語
    "(?:únicamente|exclusivamente|solamente)\\s+con\\b",
    "\\b(?:solo|sólo)\\s+con\\s+(?:ingredientes|materias|soja|arroz)"
  ].join("|"), "i");
  V.ONLY_RE = ONLY_RE;
  function addOnly() {
    try {
      const D3 = W.V103DOC;
      if (!V.opt.only || !D3 || !Array.isArray(D3.CONC)) return false;
      if (D3.CONC.some((c) => c && c.k === "only")) return true;
      D3.CONC.push({ k: "only", lab: "「〜のみ・だけ」の限定の言い切り", re: ONLY_RE });
      cnt("only");
      return true;
    } catch (e) { err("addOnly", e); return false; }
  }
  V.addOnly = addOnly;
  addOnly();
  // 前に作った文面（22.04 より前）にも、文面の窓を開くときに同じ一覧を当て直す（利用者が手で書いた文面は触らない＝fixMsg の決まり）
  function refixAp(L) {
    try {
      const D3 = W.V103DOC;
      if (!L || !L.ap || !Array.isArray(L.ap.seq) || !D3 || typeof D3.fixMsg !== "function") return false;
      let ch = false;
      L.ap.seq.forEach((m) => { try { if (D3.fixMsg(m, L.ap.lang || "")) ch = true; } catch (e) { err("refix1", e); } });
      if (ch) cnt("refix");
      return ch;
    } catch (e) { err("refix", e); return false; }
  }
  V.refixAp = refixAp;
  wrap("v71obOpen", (o) => function (id) {
    try {
      if (V.opt.only && fn("v71obLead")) {
        const x = W.v71obLead(id);
        if (x && x.l && refixAp(x.l)) { try { W.v71obSave(); } catch (e) { /* 無視 */ } }
      }
    } catch (e) { err("open", e); }
    return o.apply(this, arguments);
  });
  // 資料の画面の見本などで使う：文（短い）が外した主張と同じ趣旨か
  V.exclHit = function (s) {
    try {
      const D3 = W.V103DOC;
      if (!D3 || typeof D3.fixText !== "function" || typeof D3.ctxOf !== "function") return null;
      const T = ten();
      if (!T) return null;
      const C = D3.ctxOf(T, false);
      if (!C || !Array.isArray(C.X) || !C.X.length) return null;
      const r = D3.fixText(String(s || ""), T, Object.assign({}, C, { O: { known: true }, noSample: false, leadUnk: false, ingrChk: false, noClause: true }));
      return r && r.hits && r.hits.length ? r.hits[0] : null;
    } catch (e) { err("exclHit", e); return null; }
  };

  /* ══════════ No.656 保存した資料の一覧の読み込みに上限（40秒） ══════════ */
  V.dkLimit = 40000;
  V.dk = V.dk || { loadAt: 0, timeout: 0, gen: null };
  (function () {
    try {
      const o = W.dk14Load;
      if (typeof o !== "function" || o.__v104buy) return;
      const g = async function () {
        if (!V.opt.dk) return o.apply(this, arguments);
        const K = (typeof DK14 !== "undefined") ? DK14 : null; // eslint-disable-line no-undef
        V.dk.loadAt = Date.now();
        let timer = 0;
        const p = o.apply(this, arguments);
        const lim = new Promise((res) => { timer = setTimeout(() => res("__v104to"), V.dkLimit); });
        let r;
        try { r = await Promise.race([p, lim]); } finally { clearTimeout(timer); }
        if (r === "__v104to") {
          try {
            if (K && K.busy) {
              // 前に読めた一覧があればそれを残し、無ければこの端末の分だけでも出す（3秒で読めたら）
              let loc = Array.isArray(K.items) ? K.items : [];
              try {
                const all = !loc.length && fn("dk14LocalAll") ? await Promise.race([W.dk14LocalAll(), new Promise((res) => setTimeout(() => res([]), 3000))]) : [];
                const acct = fn("dk14Acct") ? W.dk14Acct() : "";
                if (!loc.length) loc = (Array.isArray(all) ? all : []).filter((x) => x && x.acct === acct && x.uid === K.uid).map((x) => ({ id: x.id, uid: x.uid, lang: x.lang, at: x.at, m: x.m || {}, pending: x.pending ? 1 : 0, local: x.local ? 1 : 0 }));
              } catch (e) { /* 前の一覧のまま */ }
              K.seq = (+K.seq || 0) + 1; // 遅れて返ってきた答えで、あとから上書きしない（「もう一度読み込む」で取り直す）
              K.items = loc;
              K.err = F(M("{s}秒たっても返ってきませんでした（通信か同期サーバーが混んでいます）。この端末で作った資料は下に出しています。少し待って「↻ 読み直す」を押してください", "No reply after {s} s (network or sync server busy). Decks made on this device are shown below. Wait a moment and press “↻ Reload”.", "{s} 秒后仍无回应（网络或同步服务器繁忙）。本设备上制作的资料显示在下方。请稍候再点“↻ 重新读取”。", "Sin respuesta tras {s} s (red o servidor ocupado). Las presentaciones de este equipo se muestran abajo. Espere y pulse «↻ Recargar»."), { s: Math.round(V.dkLimit / 1000) });
              K.at = Date.now();
              K.busy = 0;
              try { if (typeof v70docS !== "undefined" && v70docS) { v70docS.inflight = 0; v70docS.fullUid = K.uid; } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
              V.dk.timeout = Date.now();
              cnt("dkTimeout");
              try { if (fn("dk14Paint")) W.dk14Paint(); } catch (e) { /* 無視 */ }
            }
          } catch (e) { err("dkTo", e); }
          return undefined;
        }
        return r;
      };
      g.__v104buy = 1;
      W.dk14Load = g;
      try { dk14Load = g; } catch (e) { /* 宣言の名前が無い版 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("dkW", e); }
  })();
  // 資料づくりの段の経過（段が変わった時刻）
  (function () {
    try {
      const o = W.dk3SetStep;
      if (typeof o !== "function" || o.__v104buy) return;
      const g = function (k, st) {
        try {
          const G = V.dk.gen || (V.dk.gen = { at: Date.now(), k: "", stepAt: Date.now() });
          if (st === "on" && G.k !== k) { G.k = k; G.stepAt = Date.now(); }
        } catch (e) { err("step", e); }
        return o.apply(this, arguments);
      };
      g.__v104buy = 1;
      W.dk3SetStep = g;
      try { dk3SetStep = g; } catch (e) { /* 無視 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("stepW", e); }
  })();
  (function () {
    try {
      const o = W.dk3Generate;
      if (typeof o !== "function" || o.__v104buy) return;
      const g = async function () {
        let mine = false;
        try { if (!(typeof DK3G !== "undefined" && DK3G.run)) { V.dk.gen = { at: Date.now(), k: "", stepAt: Date.now() }; mine = true; } } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
        try { return await o.apply(this, arguments); } finally { if (mine) { try { V.dk.lastGen = Object.assign({}, V.dk.gen, { end: Date.now() }); } catch (e) { /* 無視 */ } V.dk.gen = null; } }
      };
      g.__v104buy = 1;
      W.dk3Generate = g;
      try { dk3Generate = g; } catch (e) { /* 無視 */ } // eslint-disable-line no-global-assign, no-undef
    } catch (e) { err("genW", e); }
  })();

  /* ══════════ No.621 名前だけの出どころ：確かな入口（当局の公式サイトのトップ）と検索の道 ══════════
     URL は、当局の公式サイトのトップだけ（頁の場所は変わりやすいので登録しない）。確かでないものは登録しない（検索の道だけ） */
  V.SRC = [
    { re: /CPSO|消費者製品安全室|消費品安全|消费品安全|Consumer Product Safety Office|List of Controlled Goods/i, u: "https://www.consumerproductsafety.gov.sg/", nm: "CPSO（シンガポール 消費者製品安全室・Enterprise Singapore）", q: "CPSO Singapore List of Controlled Goods" }
  ];
  V.srcFor = function (name) {
    const s = NK(name);
    for (const x of V.SRC) if (x.re.test(s)) return x;
    return null;
  };
  V.searchUrl = function (q) { return "https://www.google.com/search?q=" + encodeURIComponent(String(q || "").slice(0, 200)); };
})();
