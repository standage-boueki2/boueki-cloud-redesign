/* 22.37 */
(function () {
  "use strict";
  const W = window, V = W.VC25;
  if (!V || !V.__c || V.PR || !V.on("prod")) return;
  const P = (V.PR = { G: "vc25ask" });
  /* eslint-disable no-undef */
  try { if (typeof V68P_G === "undefined" || typeof V68P_GL === "undefined" || typeof V68P_FL === "undefined" || typeof W.v68pGroups !== "function") return; } catch (e) { return; }

  /* ───── ① 商品の項目 ───── */
  // [鍵, [4か国語], 例, 資料の見出し（完全一致）, 追加の質問に当てる言葉]
  const F = [
    ["vcTm", ["商標を取った国", "Countries where the trademark is registered", "已注册商标的国家", "Países con la marca registrada"], "例：日本・アメリカ（無ければ「なし」）", "商標取得国|商標の取得国|商標登録国|商標を取った国|商標の登録国|trademark\\s*countries", /商標(?:を|の)?(?:取得|取った|登録|出願)/],
    ["vcOem", ["OEM（相手のブランドで作る）", "OEM (made under the buyer's brand)", "OEM（以对方品牌生产）", "OEM (con la marca del comprador)"], "例：できる・3,000個から・1個 ¥480", "oem|oem対応|oem可否|oemの可否|oem可能|oem/odm", /OEM/i],
    ["vcCh", ["いまの販売先（お店・ECのURL）", "Current sales channels (shops, online store URL)", "目前的销售渠道（店铺・网店网址）", "Canales de venta actuales (tiendas, URL)"], "例：百貨店・自社EC（https://…）", "現在の販売チャネル|販売チャネル|いまの販売先|現在の販売先|sales\\s*channels?", /販売チャネル|(?:いま|現在)の販売先/],
    ["vcUse", ["導入実績", "Track record", "导入实绩", "Referencias"], "例：ホテル20施設・カフェ50店", "導入実績|採用実績|納入実績|track\\s*record", /導入実績|採用実績|納入実績/]
  ];
  P.KEYS = F.map((x) => x[0]);
  if (!V68P_G[P.G]) {
    V68P_G[P.G] = { ja: "バイヤーによく聞かれること", opt: 1, f: F.map((x) => ({ k: x[0], ja: x[1][0], ex: x[2], g: P.G, w: x[3], re: new RegExp("^(?:" + x[3] + ")$", "i"), loose: x[4] })) };
    V68P_GL[P.G] = ["バイヤーによく聞かれること", "What buyers often ask", "买家常问的内容", "Lo que suelen preguntar los compradores"];
    F.forEach((x) => { V68P_FL[x[0]] = x[1]; });
  }
  const used = (t, g) => V.safe(() => v68pUsed(t), false) || /中古/.test(String((t && t.cat) || "")) || V.safe(() => (g || v68pGroups0(t)).indexOf("vehicle") >= 0, false);
  const v68pGroups0 = W.v68pGroups;
  if (!v68pGroups0.vc25) {
    const w = function (t) {
      const g = v68pGroups0.apply(this, arguments);
      try {
        if (V.on("prod") && Array.isArray(g) && t && /^(?:upload|sample2?)$/.test(String(t.src || "")) && g.indexOf(P.G) < 0 && !used(t, g)) {
          const i = g.findIndex((k) => k === "wholesale" || k === "retail"); g.splice(i < 0 ? g.length : i, 0, P.G);
        }
      } catch (e) { V.err("prod.groups", e); }
      return g;
    };
    Object.assign(w, v68pGroups0); w.vc25 = 1; W.v68pGroups = w;
  }

  // 見本の商品（架空の会社）には、見本の答えを入れておく。商品の説明・価格表に書いてある内容と合わせてある
  const SM = {
    "SM-TB350": { vcTm: "日本（登録済み）", vcOem: "できる（名入れ・色・化粧箱）・1,000個から", vcCh: "百貨店・自社のオンラインショップ", vcUse: "国内のホテル・カフェ 120社" },
    "MN-JD720": { vcTm: "日本（登録済み）", vcOem: "なし（自社のブランドだけ）", vcCh: "百貨店・酒販店・自社のオンラインショップ", vcUse: "香港・シンガポールへ毎月出荷" },
    "KD-SV148": { vcTm: "日本（登録済み）", vcOem: "できる（別注のウォッシュ加工）・1,000本から", vcCh: "セレクトショップ・自社のオンラインショップ", vcUse: "国内のセレクトショップで販売" },
    "MC-FA100": { vcTm: "日本（登録済み）", vcOem: "できる（現地語の包装）・5,000セットから", vcCh: "薬局チェーン・企業の備蓄用", vcUse: "薬局チェーンのプライベートブランド" }
  };
  P.sample = (t) => {
    const s = t && t.src === "sample2" && SM[String(t.sku || "")]; if (!s) return 0; let n = 0;
    const A = t.v68attrs && typeof t.v68attrs === "object" ? t.v68attrs : (t.v68attrs = {}), S = t.v68src && typeof t.v68src === "object" ? t.v68src : (t.v68src = {});
    P.KEYS.forEach((k) => { if (A[k] === undefined) { A[k] = s[k]; S[k] = "見本のデータ（架空）"; n++; } }); return n;
  };
  const sampleAll = () => { try { V.tens().forEach(P.sample); const t = V.ten(); if (t) P.sample(t); } catch (e) { V.err("prod.sample", e); } };
  if (V.fn("syncTenant") && !W.syncTenant.vc25) { const o = W.syncTenant, w = function () { if (V.on("prod")) sampleAll(); return o.apply(this, arguments); }; Object.assign(w, o); w.vc25 = 1; W.syncTenant = w; }
  sampleAll();

  /* ───── ② 商品リストの取り込み ───── */
  // 見出しは norm() の後の形（空白・かっこ・中黒を取り、小文字）で比べる。先に当てるので、「OEM最小ロット」が普通の MOQ に混ざらない
  // 仕入・原価の列も先に当てる（そのままだと「価格」の列として、バイヤーに見せる価格表に入ってしまう）
  const COL = [
    // 社内だけの単価・仕切値・底値・値引きの限度なども同じ。「社内品番」「内部寸法」のような、番号と大きさの列は除く
    ["vc_cost", new RegExp("仕入|仕切り?値|原価|原単価|下代|粗利|(?<![ご御])利益|マージン|コスト(?!パフォ)|社外秘|極秘|マル秘|confidential|底値|(?:最低|最小|下限)(?:販売|売|卸売|卸|提示|許容)(?:価格|単価|金額)|(?:最低|下限)(?:価格|単価|売価)|値引き?(?:限度|余地|下限|上限|可能)|(?:原材料|材料|製造|人件|包材|販管|間接)費|^cost$|(?:unit|product|production|purchase|factory|material|landed)cost|costprice|costper|purchaseprice|profit|margin|(?:社内|内部|internal)(?!.*(?:品番|コード|番号|型番|寸法|サイズ|構造|規格|容量|径|温度|code|size|sku|no\\.?$))")],
    ["vc_tm", /商標.*(?:国|登録|取得|出願|有無|状況)|trademark/],
    ["vc_oeml", /^(?:oem|odm|pb).*(?:ロット|数量|moq|最小|最低|個数|lot|qty)/], ["vc_oemp", /^(?:oem|odm|pb).*(?:価格|単価|金額|費用|price|cost)/], ["vc_oem", /^(?:oem|odm|pb対応|pb可|pb生産|プライベートブランド|相手先ブランド)/],
    ["vc_ch", /販売(?:チャネル|チャンネル)|(?:現在|いま|今)の販売先|取扱店|販路|^(?:掲載|自社)?ec(?:サイト|url|掲載)?$|掲載(?:している)?ec|ecサイト|通販サイト|オンラインショップ|saleschannel/],
    ["vc_use", /(?:導入|採用|納入|販売|取引)実績|trackrecord/], ["vc_aw", /受賞|award/],
    ["vc_pay", /^(?:お?支払い?条件|決済条件|paymentterms?)$/], ["vc_pol", /^(?:仕出港|積出港|積み出し港|船積港|portofloading|pol)$/]
  ];
  try { if (typeof PCOL !== "undefined" && Array.isArray(PCOL) && !PCOL.some((x) => x && x[0] === "vc_tm")) PCOL.unshift.apply(PCOL, COL); } catch (e) { V.err("prod.pcol", e); }

  // もとの読み取りで「1列目だけ使う」項目・「値段の表に入る時だけ残る」項目・「全部残る」項目
  const ONE = "sku model itemEn cat hs shelf store lead cert origin region brand co coEn".split(" ");
  const PR = "msrp wholesale rate cur unit term moq".split(" ");
  const ALL = new Set("item desc packW gross L W H size weight vol ctn plt pack comp uprice targets".split(" "));
  const SKIP = /^(?:no\.?|№|番号|項番|行|id|通し番号|更新日|登録日|作成日|担当者?|入力者|ステータス|status)$|画像|写真|image|photo|サムネ/i;
  const MEMO = /備考|メモ|memo|^notes?$|remarks?|コメント|comment|申し?送り|特記|担当/i; // 社内の話が混ざりやすい列
  // 「〇〇以外」「〇〇は可」のように、国の名前を拾うだけでは意味が逆になる書き方
  const UNSURE = /以外|除[くき外]|のみ|だけ|限[るり定]|(?<!不)可(?!能性)|\bok\b|相談|条件|場合|一部|未定|確認|except|exclud|only|allow|permit|unless|subject/i;
  const BLANK = /^(?:-|－|ー|—|−|―|n\/a)?$/i;
  const tidy = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
  const cut = (s, n) => (s.length > n ? s.slice(0, n) : s);

  P.cols = (H, map, r, p) => {
    const d = { a: {}, ban: [], more: [], skip: [] }, by = {}; Object.keys(map || {}).forEach((k) => (map[k] || []).forEach((i) => { by[i] = k; }));
    const val = (i) => tidy(r[i]), of = (k) => (map[k] || []).map((i) => [tidy(H[i]), val(i)]).filter((x) => !BLANK.test(x[1])), one = (k) => { const L = of(k); return L.length ? L[0][1] : ""; };
    const uniq = (L) => L.filter((x, i) => x && L.indexOf(x) === i);
    // 商標・OEM・販売先・導入実績
    const tm = uniq(of("vc_tm").map((x) => x[1])).join("・"); if (tm) d.a.vcTm = cut(tm, 200);
    d.lot = one("vc_oeml");
    const oem = uniq([one("vc_oem"), one("vc_oeml") && "最小 " + one("vc_oeml"), one("vc_oemp") && "価格 " + one("vc_oemp")]).join("・"); if (oem) d.a.vcOem = cut(oem, 200);
    const web = [], ch = of("vc_ch").map((x) => x[1]);
    (map.url || []).forEach((i) => { const h = tidy(H[i]), v = val(i); if (BLANK.test(v)) return; if (/^url$|商品|ec|shop|ショップ|販売|サイト|店/i.test(h) && !/動画|画像|資料|カタログ/.test(h)) { web.push(v); by[i] = "vc_ch"; } });
    const sale = uniq(ch.filter((x) => !/^https?:/.test(x)).concat(ch.filter((x) => /^https?:/.test(x)), web)).join(" "); if (sale) d.a.vcCh = cut(sale, 300);
    const use = uniq(of("vc_use").map((x) => x[1])).join("・"); if (use) d.a.vcUse = cut(use, 200);
    if (p) {
      of("vc_aw").forEach((x) => { const s = "受賞：" + x[1]; if (Array.isArray(p.strengths) && !/^(?:なし|無し|無)$/.test(x[1])) p.strengths.push([s.slice(0, 60), s.slice(60, 150)]); });
      if (one("vc_pay") && !p.pay) p.pay = one("vc_pay"); if (one("vc_pol") && !p.pol) p.pol = one("vc_pol");
    }
    // 残りの列
    const seen = {}, inPrice = new Set(((p && p.priceRows) || []).map((x) => tidy(Array.isArray(x) ? x[0] : "")));
    H.forEach((h0, i) => {
      const h = tidy(h0), v = val(i), k = by[i] || ""; if (!h || BLANK.test(v) || (/^vc_/.test(k) && k !== "vc_cost")) return;
      const fo = V.safe(() => W.v68pFieldOfLabel(h), null);
      // 仕入価格・仕入先は、今ある「社内参考」の欄へ。それ以外の社内用の列は入れない
      if (k === "vc_cost") { const c = fo && fo.f && fo.f.internal && !/[率%％]/.test(h) ? V.safe(() => W.v68pCleanV(v, fo.unit), v) : ""; if (!c) d.skip.push(cut(h, 20)); else if (!d.a[fo.f.k]) d.a[fo.f.k] = c; return; }
      if (fo && fo.f && !fo.f.ref && !fo.f.type && !(k === "comp")) { const c = V.safe(() => W.v68pCleanV(v, fo.unit), v); if (c && !d.a[fo.f.k]) d.a[fo.f.k] = c; if (!ONE.includes(k) || seen[k]) return; }
      if (ALL.has(k)) return;
      if (ONE.includes(k)) { if (k === "model" && !of("sku").length) return; if (k !== "model" && !seen[k]) { seen[k] = 1; return; } }
      if (PR.includes(k) && (inPrice.has(h) || (!seen[k] && /^(?:term|moq|msrp)$/.test(k)))) { seen[k] = 1; return; }
      // 販売禁止国：はっきり読み取れた国だけ登録する。読み切れない物（「〇〇以外」「EU」など）が混ざる時は、元の文を「ほかの列」と気づきに残す
      if (k === "ban") {
        if (/^(?:なし|無し|無|特になし)$/.test(v)) return; const R = V.safe(() => W.v54upldTargets(v), null) || [], J = V.safe(() => W.v54upldCty().ja, []), odd = UNSURE.test(v); let left = odd || !R.length || (R.bad || []).length > 0;
        if (!odd) R.forEach((c) => { if (c === "日本") return; if (!J.includes(c)) left = true; else if (!d.ban.includes(c)) d.ban.push(c); }); if (!left) return; d.banLeft = 1;
      }
      if (SKIP.test(h.replace(/[\s　]/g, ""))) return;
      if (d.more.length < 15 && !d.more.some((x) => x[0] === h)) d.more.push([cut(h, 30), cut(v, 200), MEMO.test(h) || k === "ban" ? 1 : 0]);
    });
    return d;
  };
  const any = (d) => !!d && (Object.keys(d.a).length || d.ban.length || d.more.length);

  const wrap = (n, f) => { const o = W[n]; if (typeof o !== "function" || o.vc25) return; const w = f(o); Object.assign(w, o); w.vc25 = 1; W[n] = w; };
  wrap("productTableToFields", (o) => function (tabs) {
    const R = o.apply(this, arguments);
    try {
      if (V.on("prod") && R && Array.isArray(R.prods) && R.prods.length) {
        const B = W.v56upldBest(tabs), sk = [];
        if (B && B.rows.length === R.prods.length) R.prods.forEach((p, i) => {
          const r = B.rows[i]; if (!p || !r || tidy(p.item) !== tidy(r[B.map.item[0]])) return;
          const d = P.cols(B.t.cols, B.map, r, p); d.skip.forEach((h) => { if (!sk.includes(h)) sk.push(h); }); if (any(d)) p.vc25 = d;
        });
        // 登録まで済んだ内容（販売禁止国・販売できる地域・供給能力）は、気づきに二度書かない
        const d0 = R.prods[0] && R.prods[0].vc25; if (d0 && Array.isArray(R.notes)) R.notes = R.notes.filter((x) => !(/^販売禁止国・地域の記載あり/.test(x) && d0.ban.length && !d0.banLeft) && !/^(?:販売可能エリアの記載あり|供給能力)：/.test(x));
        if (sk.length) { const n = V.M("原価・利益・社内用の列は、登録していません：", "Columns for cost, profit or internal use were not registered: ", "成本・利润・内部用的列未登记：", "No se registraron las columnas de costo, beneficio o uso interno: ") + sk.join("・"); R.notes = (R.notes || []).filter((x) => x !== n).slice(0, 2).concat([n]); }
      }
    } catch (e) { V.err("prod.table", e); }
    return R;
  });
  // 見出しと値を拾う別の読み取りが、「OEM最小ロット」を普通の MOQ に入れていたら外す（商品リストの MOQ の列が入り直す）
  wrap("applyStructured", (o) => function (t, PT) {
    try { const p0 = V.on("prod") && PT && PT.prods && PT.prods[0], z = (x) => tidy(x).replace(/[\s,，]/g, ""), l = p0 && p0.vc25 && z(p0.vc25.lot); if (l && t && z(t.moq) === l && z(p0.moq) !== l) t.moq = ""; } catch (e) { V.err("prod.moq", e); }
    return o.apply(this, arguments);
  });
  const carry = (r, p) => { if (r && p) { if (p.vc25) r.vc25 = p.vc25; ["pay", "pol"].forEach((k) => { if (p[k] && tidy(p[k])) r[k] = p[k]; }); } return r; };
  wrap("xProdFlat", (o) => function (x, p) { const r = o.apply(this, arguments); return V.on("prod") ? carry(r, p) : r; });
  wrap("xPend", (o) => function (t, x) { if (V.on("prod") && x && x._multi && x._multi[0] && !x.vc25) carry(x, x._multi[0]); return o.apply(this, arguments); });

  // 商品に入れる。今ある答えは上書きしない（同じ資料から先に入った短い答え「可能」は、くわしい答え「可能・最小 3000個」に替える。手で入れた物は替えない）
  P.put = (t, d) => {
    const ch = []; if (!t || !d) return ch;
    const all = V.safe(() => W.v68pAllF(), []);
    Object.keys(d.a || {}).forEach((k) => { const f = all.find((x) => x.k === k); if (!f) return; const c = W.v68pGet(t, f); if (W.v68pHas(c) && !W.v68pPlace(c)) { const n = tidy(d.a[k]), o = tidy(c); if ((t.v68src || {})[k] === "手入力" || n.length <= o.length || !n.includes(o)) return; } W.v68pSetF(t, f, d.a[k], "資料"); ch.push(W.v68pFL(k)); });
    if ((d.ban || []).length && V.fn("v83banSt")) {
      const s = W.v83banSt(t), at = V.now(), by = V.safe(() => W.v83banMe(), ""), L = [], memo = "商品リストの「販売禁止国」の列から";
      d.ban.forEach((c) => { if (s.m[c] && !s.m[c].off) return; s.m[c] = { c, why: "other", memo, scope: "item", at, by }; s.log.unshift({ at, by, act: "add", c, why: "other", memo, scope: "item" }); L.push(c); });
      if (L.length) ch.push(V.M("開拓しない国", "Countries not to approach", "不开发的国家", "Países excluidos") + "（" + L.join("・") + "）");
    }
    if ((d.more || []).length) {
      const X = Array.isArray(t.extraQA) ? t.extraQA : (t.extraQA = []), L = [];
      d.more.forEach(([h, v, z]) => { const q = "商品リストの「" + h + "」" + (z ? "（社内用・バイヤーには見せない）" : ""); if (X.some((x) => x && x.q === q)) return; X.push({ q, a: v, vc25: z ? 2 : 1 }); L.push(h); });
      if (L.length) ch.push(V.M("ほかの列", "Other columns", "其他列", "Otras columnas") + "（" + L.join("・") + "）");
    }
    return ch;
  };

  /* ───── ③ 社内用の列を、外へ出す文の材料に入れない ─────
     取り込んだ商品リストは原文も残っていて、営業資料・メールの文を AI が作る時の材料になる（仕入価格や備考の列もそのまま入っていた）。
     材料を集める間だけ、備考の列（vc25: 2）と、原文の中の社内用の列を外す。保存してある物は変えない。社内の相談（AI商社マン）では今までどおり使える */
  const QK = /仕入|仕切|原価|下代|粗利|利益|マージン|コスト|掛け?率|秘|底値|最低|最小|下限|値引|社内|内部|[料造件材管接]費|備考|メモ|コメント|送り|特記|担当|調達先|cost|profit|margin|internal|confidential|memo|note|remark|comment|purchase|supplier|vendor/i;
  const inner = (h, memo) => { const m = V.safe(() => W.mapProductCols([h]), {}) || {}, f = V.safe(() => W.v68pFieldOfLabel(h), null); return !!(m.vc_cost || m.rate || (memo && MEMO.test(h)) || (f && f.f && f.f.internal)); };
  const isH = (c) => c.length >= 3 && !!(V.safe(() => W.mapProductCols(c), {}) || {}).item;
  const csv = (s) => { const R = [[]]; let c = "", q = 0; for (let i = 0; i < s.length; i++) { const x = s[i]; if (q) { if (x !== '"') c += x === "\n" ? " " : x; else if (s[i + 1] === '"') { c += x; i++; } else q = 0; } else if (x === '"' && !c) q = 1; else if (x === ",") { R[R.length - 1].push(c); c = ""; } else if (x === "\n") { R[R.length - 1].push(c); c = ""; R.push([]); } else c += x; } R[R.length - 1].push(c); return R; };
  const CL = new Map();
  const lab = (h) => !!h && h.length <= 20 && (MEMO.test(h) || Object.keys(V.safe(() => W.mapProductCols([h]), {}) || {}).length > 0 || !!V.safe(() => W.v68pFieldOfLabel(h), null));
  // 「項目｜値｜項目｜値」と横に並べた行か（見出しの行との違い＝次の行の先頭も項目の名前）
  const side = (t, nx) => t.length >= 4 && t.every((h, j) => (j % 2 ? !lab(h) : !h || lab(h))) && (!nx || lab(nx[0]));
  // 見出しの行で列を見分ける。空のセルが詰められて桁がずれた行は、行ごと外す（大事な中身は、商品の項目と価格表に入っている）
  // 何冊もまとめた原文（=== ファイル: … ===）は、1冊ずつ見る（区切りの文字が違う・前の表が次の資料に効かない）
  P.clean = (txt) => {
    const s = String(txt == null ? "" : txt).replace(/\r/g, ""); if (!s || !QK.test(s)) return txt; if (CL.has(s)) return CL.get(s);
    const S = s.split(/^(?==== [^\n]{1,300} ===$)/m), R = S.map((x) => (QK.test(x) ? part(x) : x)), r = R.some((x, i) => x !== S[i]) ? R.join("") : txt; if (CL.size > 60) CL.clear(); CL.set(s, r); return r;
  };
  const part = (s) => {
    const L = s.split("\n"), has = (x) => L.some((l) => isH(l.split(x).map(tidy))), sep = has(" | ") ? " | " : has("\t") ? "\t" : csv(L.slice(0, 40).join("\n")).some((c) => isH(c.map(tidy))) ? "," : " | ";
    const R = (sep === "," ? csv(s) : L.map((l) => l.split(sep))).map((c) => [c, c.map(tidy)]), out = []; let H = null, hit = 0;
    R.forEach(([c, t], i) => {
      if (!t.some(Boolean)) { if (H) H.s = 1; out.push(c.join(sep)); return; } // 空の行：表の切れ目。後の文は残す（列の数が同じ行は、まだ表の続きとして見る）
      const nx = () => (R.slice(i + 1).find((y) => y[1].some(Boolean)) || [])[1];
      if (isH(t) && !side(t, nx())) { const x = new Set(); t.forEach((h, j) => { if (h && inner(h, 1)) x.add(j); }); H = x.size ? { n: t.length, x } : null; if (H) { hit = 1; out.push(t.filter((h, j) => !x.has(j)).join(sep)); } else out.push(c.join(sep)); return; }
      if (H && t.length === 1 && /^【.*】$/.test(t[0])) { const z = nx(); if (!z || z.length < 3 || isH(z)) H = null; }
      if (H && t.length === H.n) { out.push(t.filter((v, j) => !H.x.has(j)).join(sep)); return; }
      if (H && !(H.s && t.length === 1)) { hit = 1; return; }
      const kv = t.length === 2 ? t[0] : t.length === 1 ? (/^[・■●○◆\-*\s]*([^：:]{1,20})[：:]\s*\S/.exec(t[0]) || [])[1] : ""; if (kv && inner(kv)) { hit = 1; return; }
      if (t.length > 2) { const x = new Set(); t.forEach((h, j) => { if (h && h.length <= 14 && !/[をがはでにと]/.test(h) && QK.test(h) && inner(h)) { x.add(j); if (j + 1 < t.length && !lab(t[j + 1])) x.add(j + 1); } }); if (x.size) { hit = 1; if (x.size < t.length) out.push(t.filter((v, j) => !x.has(j)).join(sep)); return; } }
      out.push(c.join(sep));
    });
    return hit ? out.join("\n") : s;
  };
  /* 会社名の推測：仕入先・販売先・導入実績などの列に書いた「株式会社〇〇」を、自社の名前（資料の「販売する会社」）にしない */
  const OTHER = /仕入|調達|取引先|販売先|販路|納入|納品先|導入|採用|実績|競合|輸入元|代理店|問屋|卸先|バイヤー|顧客|客先|店舗|チャネル|チャンネル|受賞|supplier|vendor|buyer|customer|client|distributor|importer/i;
  const CO = /株式会社|有限会社|合同会社|合資会社|Co\.,? ?Ltd|Inc\.?(?![a-z])|Corp\.?(?![a-z])|GmbH|Pte\.? ?Ltd/;
  P.grid = (g, bad) => { let x = null; const out = (h) => !!h && (OTHER.test(h) || inner(h, 1)), no = (v) => { const s = tidy(v); if (CO.test(s)) bad.push(s); return ""; };
    return g.map((r) => { const t = (r || []).map(tidy), F = t.map((h, j) => (h ? j : -1)).filter((j) => j >= 0); if (!F.length) return r;
      if (isH(t)) { x = new Set(); t.forEach((h, j) => { if (out(h)) x.add(j); }); return r; }
      if (F.length === 2 && t[F[0]].length <= 20 && out(t[F[0]])) return r.map((v, j) => (j === F[1] ? no(v) : v));
      return x && x.size ? r.map((v, j) => (x.has(j) ? no(v) : v)) : r; }); };
  wrap("findCompany", (o) => function (S, all) {
    try {
      if (V.on("prod") && Array.isArray(S)) {
        const bad = [], a = S.map((s) => (s && Array.isArray(s.grid) ? Object.assign({}, s, { grid: P.grid(s.grid, bad) }) : s));
        if (bad.length) { const r = o.call(this, a, a.map((s) => ((s && s.grid) || []).map((c) => (c || []).join(" ")).join("\n")).join("\n")); if (r) return r;
          let b = String(all == null ? "" : all); [...new Set(bad)].sort((p, q) => q.length - p.length).forEach((v) => { b = b.split(v).join(" "); }); return o.call(this, a, b); }
      }
    } catch (e) { V.err("prod.co", e); }
    return o.apply(this, arguments);
  });
  P.hide = (T, f) => {
    const B = [];
    try {
      if (V.on("prod")) new Set([T || V.ten()].concat(V.tens())).forEach((t) => {
        if (!t) return; const q = t.extraQA, s = t.sources, c = t.srcCorpus; let n = 0, q2 = q, s2 = s, c2 = c;
        if (Array.isArray(q) && q.some((x) => x && x.vc25 === 2)) { q2 = q.filter((x) => !(x && x.vc25 === 2)); n = 1; }
        if (Array.isArray(s)) { let z = 0; const L = s.map((x) => { if (!x || !x.txt) return x; const y = P.clean(x.txt); if (y === x.txt) return x; z = 1; return Object.assign({}, x, { txt: y }); }); if (z) { s2 = L; n = 1; } }
        if (c) { c2 = P.clean(c); if (c2 !== c) n = 1; }
        if (n) { B.push([t, q, s, c]); if (q2 !== q) t.extraQA = q2; if (s2 !== s) t.sources = s2; if (c2 !== c) t.srcCorpus = c2; }
      });
    } catch (e) { V.err("prod.hide", e); }
    try { return f(); } finally { B.reverse().forEach(([t, q, s, c]) => { if (t.extraQA !== q) t.extraQA = q; if (t.sources !== s) t.sources = s; if (t.srcCorpus !== c) t.srcCorpus = c; }); }
  };
  wrap("dk3Corpus", (o) => function (T) { const me = this, ar = arguments; return P.hide(T, () => o.apply(me, ar)); });
  try { // メールなど外へ出す文の材料（V127LRN.hideSeal。out が false の時は社内の相談なので、そのまま）と、おまかせ4工程の材料
    const N = W.V127LRN, F = W.V129FLOW;
    if (N && typeof N.hideSeal === "function" && !N.vc25) { const h0 = N.hideSeal, c0 = N.noCost; N.hideSeal = function (t, f, out) { return out === false ? h0.apply(this, arguments) : P.hide(t, () => h0(t, f, out)); }; if (typeof c0 === "function") N.noCost = (s) => c0(V.on("prod") ? P.clean(s) : s); N.vc25 = 1; }
    if (F && typeof F.mats === "function" && !F.vc25q) { const m0 = F.mats; F.vc25q = 1; F.mats = async function (T) { const L = await m0.apply(this, arguments); try { if (V.on("prod") && Array.isArray(L)) L.forEach((m) => { if (m && m.t === "これまでの追加の質問と答え") m.x = String(m.x).replace(/質問：商品リストの「[^」\n]*」（社内用・バイヤーには見せない）\n答え：[\s\S]*?(?=\n質問：|$)\n?/g, "").trim() || "（なし）"; }); } catch (e) { V.err("prod.mats", e); } return L; }; }
  } catch (e) { V.err("prod.out", e); }
  // 別の商品へ入れ直す仕組み（56）が先に働く時は、同じ商品へ入れる
  const target = (t) => V.safe(() => { const A = W.V56UPLD && W.V56UPLD.add; return A && A.t && !W.V56UPLD.hold && t !== A.t && t === V.ten() && (V.tens().includes(A.t) || A.t.src === "sample") ? A.t : t; }, t);
  wrap("mergeTen", (o) => function (t, x) {
    const d = V.on("prod") && x && x.vc25, tt = d ? target(t) : t, ch = o.apply(this, arguments);
    try { if (d && tt) P.put(tt, d).forEach((n) => { if (Array.isArray(ch) && !ch.includes(n)) ch.push(n); }); } catch (e) { V.err("prod.merge", e); }
    return ch;
  });
  /* eslint-enable no-undef */
})();
