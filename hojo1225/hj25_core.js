/* 22.42 */
(function () {
  "use strict";
  const W = window, D = document;
  if (W.HJ25 === false || (W.HJ25 && W.HJ25.__c)) return;
  const V = (W.HJ25 = Object.assign({ ver: "1225" }, W.HJ25 || {}, { __c: 1, errs: [] }));
  V.opt = Object.assign({ prop: true, list: true, cost: true, ai: true }, V.opt || {});
  const DAY = 864e5, on = (V.on = (k) => V.opt[k] !== false);
  const err = (V.err = (k, e) => { V.errs.push(k + "：" + String((e && e.message) || e).slice(0, 200)); if (V.errs.length > 30) V.errs.shift(); });
  const safe = (f, d) => { try { const r = f(); return r === undefined ? d : r; } catch (e) { return d; } };
  const lang = (V.lang = () => { const s = D.getElementById("lang"), v = String((s && s.value) || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; });
  const M = (ja, en, zh, es) => ({ ja, en, zh, es })[lang()] || en || ja;
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const now = (V.now = () => Date.now() + (+V.shift || 0)); // shift は試験の時だけ
  const ten = () => safe(() => (typeof TEN !== "undefined" ? TEN : null), null); // eslint-disable-line no-undef

  /* ───── 種類と、合う段階（1〜7）。申し込みは支払いの前に要るので、使う段階の1つ前から出す ───── */
  const K = (V.K = {
    sales: { st: [2, 3, 4, 5, 6], n: ["海外の販路開拓", "Overseas sales", "海外市场开拓", "Ventas en el exterior"] },
    fair: { st: [3, 4, 5], n: ["海外の展示会", "Trade shows abroad", "海外展会", "Ferias en el extranjero"] },
    ec: { st: [3, 4, 5], n: ["越境EC・オンライン販促", "Cross-border e-commerce and online promotion", "跨境电商和线上推广", "Comercio y promoción en línea"] },
    cert: { st: [2, 3], n: ["海外の認証・規制の対応", "Certification and compliance", "海外认证和法规应对", "Certificación y normativa"] },
    tm: { st: [2, 3, 4], n: ["外国での商標・特許の出願", "Trademarks and patents abroad", "海外商标和专利申请", "Marcas y patentes en el exterior"] },
    promo: { st: [3, 4], n: ["外国語の資料・動画", "Foreign-language materials and videos", "外语资料和视频", "Materiales y vídeos en otros idiomas"] },
    equip: { st: [1, 2, 3, 6, 7], n: ["輸出に向けた設備", "Equipment for exporting", "出口所需设备", "Equipos para exportar"] },
  });
  const kn = (k) => M(...K[k].n);

  /* ───── 情報（新しい方を使う） ───── */
  // asks＝公開情報でははっきりしない制度。unc：term＝今年度の受付が続いているか／abroad＝海外が対象か／start＝いつ始まるか。問い合わせ先（担当課と、電話かメール）がある物だけ
  const TEL = /^0\d{1,4}-\d{1,4}-\d{3,4}$/, MAIL = /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/;
  // 公式のページは https だけ。ただし自治体のドメイン名（lg.jp・city.市.県.jp など）は http だけの所があるので許す
  const URLOK = /^(?:https:\/\/|http:\/\/(?:[\w-]+\.)*(?:lg\.jp|(?:city|town|vill)\.[a-z-]+\.[a-z]+\.jp)\/)[^\s"'<>`]+$/;
  const goodA = (A, L) => (Array.isArray(A) ? A : []).filter((r) => r && /^[a-z0-9_]{3,60}$/.test(String(r.id || "")) && !L.some((x) => x.id === r.id) && r.nm && r.org && r.dept && r.basis && r.unc_note && /^(term|abroad|start)$/.test(r.unc) && (TEL.test(String(r.tel || "")) || (!r.tel && MAIL.test(String(r.mail || "")))) && URLOK.test(String(r.url || "")) && Array.isArray(r.kind) && r.kind.some((k) => K[k]) && /^\d{4}-\d{2}-\d{2}$/.test(String(r.checked || "")) && (!r.to || /^\d{4}-\d{2}-\d{2}$/.test(r.to)));
  const good = (j) => {
    if (!j || !Array.isArray(j.items) || !/^\d{4}-\d{2}-\d{2}$/.test(String(j.asof || ""))) return null;
    const L = j.items.filter((r) => r && /^[a-z0-9_]{3,60}$/.test(String(r.id || "")) && r.nm && URLOK.test(String(r.url || "")) && Array.isArray(r.kind) && r.kind.some((k) => K[k]) && [r.from, r.to].concat(...(r.wins || [])).every((d) => !d || /^\d{4}-\d{2}-\d{2}$/.test(d)));
    return L.length ? { asof: j.asof, items: L, asks: goodA(j.asks, L) } : null;
  };
  V.good = good;
  V.kb = good(W.HJ25_KB) || { asof: "", items: [], asks: [] };
  V.load = () => { try { if (V.tried || !/^https?:$/.test(location.protocol) || typeof fetch !== "function") return; V.tried = 1; fetch("rm/hojo.json", { cache: "no-cache", credentials: "omit" }).then((r) => (r && r.ok ? r.json() : null)).then((j) => { const k = good(j); if (k && k.asof >= V.kb.asof) { V.kb = k; V.src = "net"; } }).catch(() => {}); } catch (e) { err("load", e); } };

  /* ───── 日付（日本時間） ───── */
  const at = (d, h) => Date.parse(d + "T" + (h || "00:00") + ":00+09:00"), endOf = (d, h) => (/^\d\d:\d\d$/.test(h || "") ? at(d, h) : at(d) + DAY);
  // 次の締切・いまの状態：open 受付中／pre これから／end 終わった
  //   wins＝年に何回か受付がある物の [始まり, 締切] の並び。いまの回（無ければ次の回）で見る ／ about＝「2027-01」のように、月だけ出ている始まり（その月が過ぎたら出さない）
  const turn = (r, t) => { const L = (r.wins || []).filter((x) => endOf(x[1]) > t); return r.wins && r.wins.length ? Object.assign({}, r, { from: (L[0] || r.wins[r.wins.length - 1])[0], to: (L[0] || r.wins[r.wins.length - 1])[1], rounds: [], wins: null }) : r; };
  const state = (V.state = (r, t) => {
    t = t == null ? now() : +t; r = turn(r, t);
    if (!r.from && !r.to && /^\d{4}-\d{2}$/.test(r.about || "")) { const m = r.about.split("-"), e = at(+m[1] === 12 ? +m[0] + 1 + "-01-01" : m[0] + "-" + String(+m[1] + 1).padStart(2, "0") + "-01"); return t < e ? { s: "pre", d: r.about, n: Math.max(0, Math.ceil((at(r.about + "-01") - t) / DAY)), z: "", ab: 1 } : { s: "end", d: "", n: 0, z: "" }; }
    const ds = (r.rounds || []).concat(r.to ? [r.to] : []).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)).sort(), nx = ds.find((d) => endOf(d, r.to_time) > t) || "";
    if (r.from && t < at(r.from)) return { s: "pre", d: r.from, n: Math.ceil((at(r.from) - t) / DAY), z: nx };
    if (nx) return { s: "open", d: nx, n: Math.max(0, Math.ceil((endOf(nx, r.to_time) - t) / DAY) - 1), z: nx };
    if (ds.length) return { s: "end", d: ds[ds.length - 1], n: 0, z: "" };
    // 締切が書かれていない物は、確かめてから60日までだけ「受付中」と扱う
    return r.state === "open" && r.checked && t - at(r.checked) < 60 * DAY ? { s: "open", d: "", n: 999, z: "" } : { s: "end", d: "", n: 0, z: "" };
  });

  /* ───── 会社の所在地：登録した住所から読む。無ければ、窓で選んだ都道府県 ───── */
  const PF = (V.PF = "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県".split(" "));
  const RO = "Hokkaido Aomori Iwate Miyagi Akita Yamagata Fukushima Ibaraki Tochigi Gunma Saitama Chiba Tokyo Kanagawa Niigata Toyama Ishikawa Fukui Yamanashi Nagano Gifu Shizuoka Aichi Mie Shiga Kyoto Osaka Hyogo Nara Wakayama Tottori Shimane Okayama Hiroshima Yamaguchi Tokushima Kagawa Ehime Kochi Fukuoka Saga Nagasaki Kumamoto Oita Miyazaki Kagoshima Okinawa".split(" ");
  const rec = () => safe(() => { const R = W.XS.rec(); return R.hj && typeof R.hj === "object" ? R.hj : (R.hj = {}); }, {}) || {};
  const adr = () => { const T = ten() || {}, m = safe(() => W.dk3Meta(T), null) || {}, f = m.facts || {}; return [T.sellerAddr, T.corp && T.corp.addr, m.addr, f.addr, f.addrEn, m.addrEn].filter((x) => typeof x === "string" && x.trim()).join(" ／ "); };
  V.place = () => {
    const a = adr().normalize("NFKC"), i = PF.map((p) => a.indexOf(p)).reduce((b, x, k) => (x >= 0 && (b[0] < 0 || x < b[0]) ? [x, k] : b), [-1, -1])[1];
    if (i >= 0) return { pref: PF[i], adr: a, src: "adr" };
    const p = String(rec().pref || ""); if (PF.indexOf(p) >= 0) return { pref: p, adr: a, src: "pick" };
    const j = RO.findIndex((x) => new RegExp("\\b" + x + "\\b", "i").test(a)); return j >= 0 ? { pref: PF[j], adr: a, src: "adr" } : { pref: "", adr: a, src: "" };
  };
  V.setPref = (p) => { try { const r = rec(); r.pref = PF.indexOf(p) >= 0 ? p : ""; if (W.XS && W.XS.save) W.XS.save(); } catch (e) { err("pref", e); } };

  /* ───── いまのお客様（読むだけ） ───── */
  V.facts = (F) => {
    F = F || safe(() => W.V127PROP.facts(), null); const T = ten(); if (!T || !T.item) return null;
    const x = safe(() => W.XS.ctx(W.RDX && W.RDX.jnyNow ? W.RDX.jnyNow() : null), null) || {};
    const cty = Array.from(new Set(((F && F.ctys) || x.ctyNm || safe(() => W.v88Targets(), []) || []).concat(((F && F.mine) || []).map((c) => c.cty)).map((c) => String(c || "").trim()).filter(Boolean)));
    return { prof: (F && F.prof) || x.prof || safe(() => W.v88Prof(), "") || "other", step: (F && F.step) || x.step || 1, cty, item: String(T.item || ""), pl: V.place(), t: now() };
  };
  const hit = (L, C) => safe(() => W.v88CtyHit(L, C), null) || L.some((a) => C.indexOf(a) >= 0);

  const inCity = (V.inCity = (a, c) => { for (let i = a.indexOf(c); i >= 0; i = a.indexOf(c, i + 1)) { const p = a[i - 1] || ""; if (!/[一-龠々ヶケ]/.test(p) || /[都道府県郡市区]/.test(p)) return true; } return false; });
  // 商材・国・所在地が合うか（合わない物は null）
  const rel = (r, Q) => {
    const ap = r.applies || []; if (ap.length && ap.indexOf("all") < 0 && ap.indexOf(Q.prof) < 0) return null;
    if (r.need && r.need.length && !r.need.some((k) => Q.item.indexOf(k) >= 0)) return null; // 決まった商品だけの物（例：運動の用具）
    const cs = r.countries || []; if (cs.length && Q.cty.length && !hit(cs, Q.cty)) return null;
    let lv = 0, sure = true; // 0 全国・1 都道府県・2 市区町村
    if (r.pref) { if (r.pref !== Q.pl.pref) return null; lv = 1; if (r.city) { lv = 2; sure = inCity(Q.pl.adr, r.city); if (!sure && Q.pl.src === "adr" && /[市区町村]/.test(Q.pl.adr.split(r.pref)[1] || "")) return null; } }
    const ks = r.kind.filter((k) => K[k]), kf = ks.filter((k) => K[k].st.indexOf(Q.step) >= 0);
    return { r, lv, sure, fit: kf.length > 0, k: kf[0] || ks[0], ks, cty: cs.length && Q.cty.length ? cs.filter((c) => hit([c], Q.cty)) : [], ap: ap.length > 0 && ap.indexOf("all") < 0 };
  };
  /* ───── 合う補助金：合わない物は出さない。並び＝いまの段階 → 受付中 → 所在地が近い → 締切が近い ───── */
  V.list = (Q, o) => {
    Q = Q || V.facts(); o = o || {}; if (!Q) return []; const out = [];
    V.kb.items.forEach((r) => {
      const z = state(r, Q.t); if (z.s === "end" || (z.s === "pre" && z.n > 200)) return;
      const x = rel(r, Q); if (x) { x.z = z; out.push(x); }
    });
    const w = (x) => (x.fit ? 0 : 1000) + (x.z.s === "open" ? 0 : x.z.n <= 30 ? 60 : 300) + (x.sure ? 0 : 400) - x.lv * 60 - (x.cty.length ? 40 : 0) - (x.ap ? 20 : 0) + (x.z.s === "open" && x.z.n < 4 ? 450 : Math.min(120, x.z.n)); // 30日以内に始まる物は前へ。会社がその市区にあるか分からない物・締切まで3日以内の物（今からの準備では難しい）は後ろへ
    return out.sort((a, b) => w(a) - w(b));
  };
  // 公開情報でははっきりしない制度：確かめてから60日まで・締切まで10日より多く残る物だけ。並び＝いまの段階 → 会社の市区町村 → 締切の無い物
  V.asks = (Q) => { Q = Q || V.facts(); if (!Q || V.opt.asks === false) return []; const w = (x) => (x.fit ? 0 : 1000) + (x.sure ? 0 : 400) - x.lv * 60 + (x.r.unc === "start" ? 80 : 0);
    return (V.kb.asks || []).filter((r) => Q.t - at(r.checked) < 60 * DAY && (!r.to || endOf(r.to) - Q.t > 10 * DAY)).map((r) => rel(r, Q)).filter(Boolean).sort((a, b) => w(a) - w(b)); };
  V.ended = (Q) => { Q = Q || V.facts(); return Q ? V.kb.items.filter((r) => state(r, Q.t).s === "end" && (r.to || (r.rounds || []).length || r.state === "closed") && (!r.pref || r.pref === Q.pl.pref) && (!r.city || inCity(Q.pl.adr, r.city)) && (!(r.applies || []).length || r.applies.indexOf("all") >= 0 || r.applies.indexOf(Q.prof) >= 0) && (!(r.need || []).length || r.need.some((k) => Q.item.indexOf(k) >= 0)) && (!(r.countries || []).length || !Q.cty.length || hit(r.countries, Q.cty))).slice(0, 8) : []; };
  V.hidden = (Q) => { Q = Q || V.facts(); return Q && !Q.pl.pref ? V.kb.items.filter((r) => r.pref && state(r, Q.t).s !== "end").length : 0; };

  /* ───── 言い方 ───── */
  const nm = (r) => (lang() === "ja" || lang() === "zh" ? r.nm : r.nm_en || r.nm);
  const yen = (n) => (lang() === "ja" || lang() === "zh" ? (n >= 1e8 ? Math.round(n / 1e7) / 10 + M("億円", "", "亿日元", "") : n >= 1e4 ? (Math.round(n / 1e3) / 10).toLocaleString("en-US") + M("万円", "", "万日元", "") : n.toLocaleString("en-US") + M("円", "", "日元", "")) : "JPY " + n.toLocaleString("en-US"));
  const rate = (r) => { const s = String(r.rate || ""); if (lang() === "ja") return s; const f = s.normalize("NFKC").match(/\d\s*\/\s*\d+/g) || (s.match(/(\d+)分の(\d+)/) ? [s.replace(/^.*?(\d+)分の(\d+).*$/, "$2/$1")] : null) || s.match(/\d+\s*%/g); return f ? Array.from(new Set(f)).join(" – ") : ""; };
  const hm = (r) => (/^\d\d:\d\d$/.test(r.to_time || "") ? " " + r.to_time : "");
  const when = (V.when = (r, t) => { const z = state(r, t);
    if (z.ab) { const m = z.d.split("-"); return M(`${m[0]}年${+m[1]}月ごろ受付開始の予定`, `Expected to open around ${z.d}`, `预计 ${m[0]}年${+m[1]}月左右开始受理`, `Apertura prevista hacia ${z.d}`); }
    return z.s === "pre" ? M(`${z.d} から受付${z.z ? `（${z.z} まで）` : ""}`, `Opens ${z.d}${z.z ? ` (until ${z.z})` : ""}`, `${z.d} 起受理${z.z ? `（至 ${z.z}）` : ""}`, `Abre el ${z.d}${z.z ? ` (hasta el ${z.z})` : ""}`)
      : z.d ? M(`${z.d}${hm(r)} まで受付`, `Open until ${z.d}${hm(r)}`, `受理至 ${z.d}${hm(r)}`, `Abierta hasta el ${z.d}${hm(r)}`) : M("受付中（締切は公式の案内で）", "Open (see official page for the deadline)", "受理中（截止日期见官方说明）", "Abierta (plazo en la web oficial)"); });
  const money = (V.money = (r) => { const a = [], q = rate(r); if (q) a.push(M(/^\d/.test(q) ? `費用の${q}` : q, `${q} of costs`, `费用的 ${q}`, `${q} de los gastos`)); if (r.cap_yen) a.push(M(`上限 ${yen(r.cap_yen)}`, `up to ${yen(r.cap_yen)}`, `上限 ${yen(r.cap_yen)}`, `hasta ${yen(r.cap_yen)}`)); return a.join(M("・", ", ", "・", ", ")); });
  const area = (x) => (x.r.city || x.r.pref ? (lang() === "ja" || lang() === "zh" ? x.r.city || x.r.pref : RO[PF.indexOf(x.r.pref)] + (x.r.city ? " (" + x.r.city + ")" : "")) : M("全国", "Nationwide", "全国", "Todo Japón"));
  // 要確認の言い方：受付中とも、対象になるとも言い切らない。何がはっきりしないか・どこへ聞くかを添える
  const MAYBE = () => M("公開情報でははっきりしませんが、対象の可能性があります", "Public information leaves this unclear, but you may qualify", "公开信息尚不明确，但可能符合条件", "La información pública no lo aclara, pero podría encajar");
  const desk = (V.desk = (r) => (r.org.indexOf(r.dept) >= 0 ? r.org : r.dept.indexOf(r.org) === 0 ? r.dept : r.org + " " + r.dept)), con = (r) => r.tel || r.mail, con1 = (r) => con(r).replace(/-/g, "-\u2060") /* 電話番号の途中で行を割らない（見えない印） */, telA = (r) => `<a class="hj25-l hj25-tel" href="${E(r.tel ? "tel:" + r.tel.replace(/-/g, "") : "mailto:" + r.mail)}">${E(con(r))}</a>`;
  const uncT = (r) => (lang() === "ja" ? r.unc_note : r.unc === "abroad" ? M("", "Whether overseas trade shows or sales are covered", "是否包含海外展会或海外销售", "Si cubre ferias o ventas en el exterior") : r.unc === "start" ? M("", "When applications open", "何时开始受理", "Cuándo se abre el plazo") : M("", "Whether applications are still open this fiscal year", "本年度是否仍在受理", "Si el plazo sigue abierto este ejercicio"));
  const basT = (r) => (lang() === "ja" ? r.basis : r.unc === "abroad" ? (r.to ? M("", `The official page shows applications until ${r.to}`, `官方页面显示受理至 ${r.to}`, `La web oficial indica plazo hasta el ${r.to}`) : M("", "The official page shows this year's program is running", "官方页面显示本年度制度正在实施", "La web oficial indica que el programa de este año está en marcha")) : M("", "The official page mentions overseas activities", "官方页面提到海外活动", "La web oficial menciona actividades en el exterior"));
  // なぜ合うか（確かめた条件だけ）
  const why = (V.why = (x, Q) => { const a = []; if (x.fit) a.push(M(`いまの STEP ${Q.step} に合う`, `Fits STEP ${Q.step}`, `适合当前 STEP ${Q.step}`, `Encaja con el STEP ${Q.step}`)); if (x.lv && x.sure) a.push(M(`${area(x)}の会社`, `Companies in ${area(x)}`, `${area(x)}的公司`, `Empresas de ${area(x)}`)); if (x.lv && !x.sure) a.push(M(`会社が${area(x)}にある時だけ`, `Only if you are in ${area(x)}`, `仅限公司位于${area(x)}`, `Solo si está en ${area(x)}`)); if (x.cty.length) a.push(M(`${x.cty.slice(0, 2).join("・")}向け`, `For ${x.cty.slice(0, 2).map(loc).join(", ")}`, `面向${x.cty.slice(0, 2).map(loc).join("・")}`, `Para ${x.cty.slice(0, 2).map(loc).join(", ")}`)); if (x.ap) a.push(M("この商材が対象の制度", "Covers your product type", "适用于该商品类别", "Cubre su tipo de producto")); return a; });
  function loc(c) { return lang() === "ja" ? c : safe(() => { const s = D.getElementById("lang"); return W.ctyL(lang() === "zh" ? (/tw|hant|hk/i.test((s && s.value) || "") ? "zhTW" : "zhCN") : lang(), c); }, c) || c; }

  /* ───── ① 今日の提案：いまの順番係の「足す候補」の口に入れる（1日1件・断ったら休む、は向こうの決まりのまま） ───── */
  const OPEN = () => M("くわしく見る", "See details", "查看详情", "Ver más");
  V.cand = (F) => {
    const Q = V.facts(F); if (!Q) return []; const vc = safe(() => W.VC25.on("prop") && !!W.VC25.PP, false);
    const A = V.asks(Q).filter((x) => x.fit && x.sure).slice(0, 2).map((x, i) => ({ id: "H:" + x.r.id, key: "H:" + x.r.id, th: "H:hojo", stg: Q.step, pri: 66 + x.lv * 4 - i * 2, ask: 1,
      ti: M(`${area(x)}の補助金を${kn(x.k)}の費用に使えるか、問い合わせてみましょう`, `Ask whether a ${area(x)} subsidy covers ${kn(x.k).toLowerCase()}`, `咨询${area(x)}的补助金能否用于${kn(x.k)}`, `Pregunte si una ayuda de ${area(x)} cubre: ${kn(x.k).toLowerCase()}`),
      wh: MAYBE() + M(`。${desk(x.r)}（${con1(x.r)}）への問い合わせをおすすめします`, `. We suggest asking ${desk(x.r)} (${con1(x.r)})`, `。建议咨询${desk(x.r)}（${con1(x.r)}）`, `. Le sugerimos preguntar a ${desk(x.r)} (${con1(x.r)})`), go: { k: "hj", b: OPEN() }, src: { u: x.r.url, p: [x.r.org, x.r.org, x.r.org, x.r.org] }, rest: 30, co: 1, nm: nm(x.r) }));
    return V.list(Q).filter((x) => x.fit && x.sure && !(vc && (x.r.dup || []).indexOf("vc_smartregi") >= 0) && x.z.d && (x.z.s === "open" ? x.z.n >= 5 : x.z.n <= 45)).slice(0, 4).map((x, i) => {
      const r = x.r, m = money(r), soon = x.z.s === "open" && x.z.n <= 30;
      return { id: "H:" + r.id, key: "H:" + r.id, th: "H:hojo", stg: Q.step, pri: 74 + (soon ? 10 : 0) + x.lv * 4 + (x.cty.length ? 3 : 0) - i * 2,
        ti: M(`${kn(x.k)}の費用に、${x.lv ? area(x) + "の" : "国や公的機関の"}補助金を使えるか見てみましょう`, `Check a ${x.lv ? area(x) + " " : "public "}subsidy for ${kn(x.k).toLowerCase()}`, `看看${kn(x.k)}的费用能否使用${x.lv ? area(x) + "的" : "公共"}补助金`, `Vea si una ayuda ${x.lv ? "de " + area(x) : "pública"} cubre: ${kn(x.k).toLowerCase()}`),
        wh: [when(r, Q.t), m].filter(Boolean).join(M("。", ". ", "。", ". ")), go: { k: "hj", b: OPEN() }, src: { u: r.url, p: [r.org, r.org, r.org, r.org] }, rest: 30, co: 1, nm: nm(r) };
    }).concat(A);
  };
  const PR = W.V130PRIO;
  if (PR) { const x0 = PR._mutX; PR._mutX = function (L, F) { if (typeof x0 === "function") x0.apply(this, arguments); try { if (on("prop") && F) V.cand(F).forEach((c) => L.push(c)); } catch (e) { err("cand", e); } }; }
  D.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const b = t.closest('[data-v127p="go"][data-k^="H:"]'); if (b) { const id = b.getAttribute("data-k").slice(2), m = !!b.closest("#v110mob"); setTimeout(() => V.open(id), m ? 500 : 80); return; }
    const h = t.closest("[data-hj]"); if (!h) return; const k = h.getAttribute("data-hj");
    try { if (k === "open") { e.preventDefault(); V.open(); } else if (k === "ask") { e.preventDefault(); V.ask(h.getAttribute("data-id")); } else if (k === "more") { e.preventDefault(); const s = D.getElementById("hj25-more"); if (s) { s.hidden = false; h.remove(); const f = s.querySelector("a,button"); if (f) f.focus({ preventScroll: true }); } } } catch (x) { err("act", x); }
  }, true);
  D.addEventListener("change", (e) => { if (e.target && e.target.id === "hj25-pref") { V.setPref(e.target.value); V.open(); setTimeout(() => { const s = D.getElementById("hj25-pref"); if (s) s.focus(); }, 60); } });

  /* ───── ② 使える補助金の窓 ───── */
  const cardOf = (x, Q) => {
    const r = x.r, m = money(r), z = x.z, ja = lang() === "ja", tg = z.s === "open" ? (z.n <= 14 ? ["sn", M(`あと${z.n}日`, `${z.n} days left`, `还剩 ${z.n} 天`, `Quedan ${z.n} días`)] : ["op", M("受付中", "Open", "受理中", "Abierta")]) : ["pr", M("これから", "Coming up", "即将开始", "Próxima")];
    const row = (a, b) => (b ? `<dt>${E(a)}</dt><dd>${E(b)}</dd>` : "");
    return `<li class="hj25-c" data-id="${E(r.id)}"><div class="hj25-h"><span class="hj25-t ${tg[0]}">${E(tg[1])}</span><b>${E(nm(r))}</b></div><p class="hj25-y">${why(x, Q).map((s) => `<span>✓ ${E(s)}</span>`).join("")}</p><dl>${row(M("受付", "Dates", "受理", "Plazo"), when(r, Q.t) + (r.early_end ? M("・予算に達すると早く終わります", "; may close early", "・预算用完可能提前截止", "; puede cerrar antes") : ""))}${row(M("補助", "Support", "补助", "Ayuda"), ja && r.cap_note ? (m ? `${m}（${r.cap_note}）` : r.cap_note) : m)}${row(M("使える費用", "Covers", "可用费用", "Cubre"), ja ? r.cost || x.ks.map(kn).join("・") : x.ks.map(kn).join(", "))}${row(M("対象", "For", "对象", "Para"), ja ? r.who : area(x))}${ja ? row("申し込み", r.before) : ""}</dl>
      <div class="hj25-a"><a class="hj25-go" href="${E(r.url)}" target="_blank" rel="noopener noreferrer">${E(M("公式の案内を開く", "Open official page", "打开官方说明", "Abrir web oficial"))}</a><button type="button" class="hj25-l" data-hj="ask" data-id="${E(r.id)}">${E(M("AI商社マンに聞く", "Ask the AI agent", "询问AI商社员", "Preguntar a la IA"))}</button></div></li>`;
  };
  const askOf = (x, Q) => {
    const r = x.r, ja = lang() === "ja", m = money(r), row = (a, b, h) => (b ? `<dt>${E(a)}</dt><dd>${h ? b : E(b)}</dd>` : ""), y = why(x, Q);
    return `<li class="hj25-c ak" data-id="${E(r.id)}"><div class="hj25-h"><span class="hj25-t ak">${E(M("要確認", "To confirm", "需确认", "Por confirmar"))}</span><b>${E(nm(r))}</b></div>${y.length ? `<p class="hj25-y">${y.map((s) => `<span>✓ ${E(s)}</span>`).join("")}</p>` : ""}<dl>${row(M("公式の記載", "Official page", "官方记载", "Web oficial"), basT(r))}${row(M("確かめる点", "To confirm", "需确认之处", "Por aclarar"), uncT(r))}${row(M("問い合わせ先", "Contact", "咨询窗口", "Contacto"), E(desk(r)) + " " + telA(r), 1)}${row(M("補助", "Support", "补助", "Ayuda"), ja && r.cap_note ? (m ? `${m}（${r.cap_note}）` : r.cap_note) : m)}${row(M("使える費用", "Covers", "可用费用", "Cubre"), ja ? r.cost || x.ks.map(kn).join("・") : x.ks.map(kn).join(", "))}${row(M("対象", "For", "对象", "Para"), ja ? r.who : area(x))}${ja ? row("申し込み", r.before) : ""}${row(M("ページの更新", "Page updated", "页面更新", "Página actualizada"), r.upd)}</dl>
      <div class="hj25-a"><a class="hj25-go" href="${E(r.url)}" target="_blank" rel="noopener noreferrer">${E(M("公式の案内を開く", "Open official page", "打开官方说明", "Abrir web oficial"))}</a><button type="button" class="hj25-l" data-hj="ask" data-id="${E(r.id)}">${E(M("問い合わせで聞くことをAIに作ってもらう", "Have the AI prepare what to ask", "让AI准备咨询内容", "Que la IA prepare las preguntas"))}</button></div></li>`;
  };
  const askSec = (L, Q) => (L.length ? `<h3 class="hj25-k">${E(M("問い合わせると使えるかもしれない制度", "Programs worth asking about", "值得咨询的制度", "Programas por los que conviene preguntar"))}</h3><p class="hj25-n">${E(MAYBE() + M("。申し込みの準備の前に、担当の窓口への問い合わせをおすすめします", ". We suggest asking the office in charge before preparing an application", "。建议在准备申请前先向主管窗口咨询", ". Le sugerimos preguntar a la oficina responsable antes de preparar la solicitud"))}</p><ul class="hj25-u">${L.map((x) => askOf(x, Q)).join("")}</ul>` : "");
  V.html = (id) => {
    const Q = V.facts(); if (!Q) return ""; const L = V.list(Q); if (id) { const i = L.findIndex((x) => x.r.id === id); if (i > 0) L.unshift(L.splice(i, 1)[0]); }
    const S0 = V.asks(Q), S1 = S0.filter((x) => x.r.id === id), S = S1.concat(S0.filter((x) => x.r.id !== id && x.fit)).slice(0, 6), first = S1.length > 0, A = L.filter((x) => x.fit || x.r.id === id), B = L.filter((x) => A.indexOf(x) < 0), hd = V.hidden(Q), pick = Q.pl.src !== "adr";
    const cond = [Q.item.slice(0, 40), Q.cty.slice(0, 3).map(loc).join(M("・", ", ", "・", ", ")), "STEP " + Q.step].concat(Q.pl.pref ? [lang() === "ja" || lang() === "zh" ? Q.pl.pref : RO[PF.indexOf(Q.pl.pref)]] : []).filter(Boolean);
    return `<div class="hj25" data-noi18n="1" data-noterm="1"><p class="hj25-q">${cond.map((s) => `<span>${E(s)}</span>`).join("")}</p>
      ${pick ? `<label class="hj25-p"><span>${E(M("会社の所在地", "Company location", "公司所在地", "Ubicación de la empresa"))}</span><select id="hj25-pref"><option value="">${E(M("選ぶ", "Select", "选择", "Elegir"))}</option>${PF.map((p, i) => `<option value="${p}"${p === Q.pl.pref ? " selected" : ""}>${E(lang() === "ja" || lang() === "zh" ? p : RO[i])}</option>`).join("")}</select>${hd ? `<small>${E(M(`選ぶと、都道府県・市の制度（${hd}件）からも探します`, `Select to also search ${hd} local programs`, `选择后，还会从 ${hd} 项地方制度中查找`, `Elija para buscar también en ${hd} programas locales`))}</small>` : ""}</label>` : ""}
      ${first ? askSec(S, Q) + `<h3 class="hj25-k">${E(M("受付中・これから始まる制度", "Open or opening soon", "正在受理・即将开始的制度", "Abiertas o próximas"))}</h3>` : ""}
      ${A.length ? `<ul class="hj25-u">${A.map((x) => cardOf(x, Q)).join("")}</ul>` : `<p class="hj25-n">${E(M("いまの段階に合う物は、確かめた中にはありません", "None of the programs we checked fits your current step", "在已确认的制度中，没有适合当前阶段的", "Ninguno de los programas comprobados encaja con su etapa"))}</p>`}
      ${B.length ? `<button type="button" class="hj25-l" data-hj="more">${E(M(`ほかの段階で使える物（${B.length}件）`, `For other steps (${B.length})`, `其他阶段可用（${B.length} 项）`, `Para otras etapas (${B.length})`))}</button><ul class="hj25-u" id="hj25-more" hidden>${B.map((x) => cardOf(x, Q)).join("")}</ul>` : ""}
      ${first ? "" : askSec(S, Q)}
      <p class="hj25-f">${E(M(`${V.kb.asof} に公式のページで確認。対象になるかは、申し込む前に公式の案内で確かめてください`, `Checked on official pages on ${V.kb.asof}. Confirm eligibility on the official page before applying`, `${V.kb.asof} 已在官方页面确认。申请前请在官方说明中确认是否符合条件`, `Comprobado en webs oficiales el ${V.kb.asof}. Confirme los requisitos en la web oficial antes de solicitar`))}</p></div>`;
  };
  V.open = (id) => { try { const h = V.html(id); if (h) W.v33Sheet({ title: M("使える補助金", "Subsidies you may use", "可用的补助金", "Ayudas que puede usar"), html: h, wide: 1 }); } catch (e) { err("open", e); } };
  // AI商社マンに聞く：質問を入れるだけ。送るのはお客様が押した時
  V.ask = (id) => {
    const r = V.kb.items.concat(V.kb.asks || []).find((x) => x.id === id), Q = V.facts(), R = W.RDX; if (!r || !Q || !R) return; safe(() => W.v33SheetClose()); R.goKey("ai");
    const q = r.unc ? M(`${r.org}の補助金「${r.nm}」を、${Q.item}の輸出に使えるか、${r.dept}（${con(r)}）に問い合わせます。聞くことを短く並べて`, `I will contact ${r.org} (${con(r)}) to ask whether the subsidy “${r.nm_en || r.nm}” can be used to export ${Q.item}. List briefly what to ask`, `我将联系${r.org}（${con(r)}），咨询补助金「${r.nm}」能否用于${Q.item}的出口。请简要列出要问的内容`, `Voy a contactar con ${r.org} (${con(r)}) para preguntar si la ayuda «${r.nm_en || r.nm}» sirve para exportar ${Q.item}. Enumere brevemente qué preguntar`) : M(`${r.org}の補助金「${r.nm}」は、${Q.item}の輸出に使えますか？確かめる条件・用意する書類・申し込みの順番を短く教えて`, `Can we use the subsidy “${r.nm_en || r.nm}” (${r.org}) to export ${Q.item}? Briefly list the conditions to check, documents to prepare and order of steps`, `${r.org}的补助金「${r.nm}」能用于${Q.item}的出口吗？请简要说明需确认的条件、要准备的资料和申请顺序`, `¿Podemos usar la ayuda «${r.nm_en || r.nm}» (${r.org}) para exportar ${Q.item}? Indique brevemente condiciones, documentos y pasos`);
    // 画面が描き直されると欄が空に戻るので、5秒の間だけ見張って入れ直す。お客様が何か打った・消した・ほかの画面へ移ったら、すぐやめる
    let last = null, own = false, t1 = 0; const t0 = Date.now(), typed = (e) => { if (e.isTrusted && e.target && e.target.id === "k-askq") own = true; };
    const sent = (e) => { const x = D.getElementById("k-askq"), f = x && x.closest("form"); if (last && f && f.contains(e.target) && (e.type === "submit" || (e.target.closest && e.target.closest("button")))) own = true; }; // 送った後の空の欄に、同じ質問を入れ直さない
    const EV = [["input", typed], ["keydown", typed], ["submit", sent], ["click", sent]]; EV.forEach(([n, f]) => D.addEventListener(n, f, true)); const end = () => EV.forEach(([n, f]) => D.removeEventListener(n, f, true));
    const go = () => {
      const x = D.getElementById("k-askq"), late = Date.now() - (last ? t1 : t0) > (last ? 5000 : 20000); if (own || late || (last && !x)) { end(); return; }
      if (x && !x.value) { const first = !last; if (first) t1 = Date.now(); last = x; x.value = q; x.dispatchEvent(new Event("input", { bubbles: true })); if (first || D.activeElement === D.body) safe(() => x.focus({ preventScroll: true })); }
      setTimeout(go, 200);
    }; setTimeout(go, 500);
  };
  // 「すべて見る」の段ごとの一覧（合う補助金がある段だけ）
  const X = safe(() => W.V116SUG.EXTRA, null), C7 = safe(() => W.V127PROP.COND, null);
  const has = (ks) => (F) => { const Q = V.facts(F); return !!Q && V.list(Q).some((x) => x.sure && x.ks.some((k) => ks.indexOf(k) >= 0)); };
  const I = (id, ph, scr, ks, ja, en, zh, es) => { if (C7) C7["sug:hj:" + id] = has(ks); return { id: "hj:" + id, ph, scr, tip: ja[0], ask: ja[1], en: { tip: en[0], ask: en[1] }, zh: { tip: zh[0], ask: zh[1] }, es: { tip: es[0], ask: es[1] } }; };
  V.EX = [
    I("tm", 2, "item", ["tm"], ["商標の出願に使える補助金を見ますか？", "{商品}の商標を{国}に出願する費用に使える補助金を、いま受付中か近く始まる物から、締切と確かめる条件つきで短く教えて。"], ["See subsidies for trademark filing?", "Briefly list subsidies, open now or opening soon, for filing a trademark for {商品} in {国}, with deadlines and conditions to check."], ["要看商标申请可用的补助金吗？", "请简要列出在{国}申请{商品}商标时可用的、正在受理或即将开始的补助金，并附截止日期和需确认的条件。"], ["¿Ver ayudas para registrar la marca?", "Enumere brevemente las ayudas abiertas o próximas para registrar la marca de {商品} en {国}, con plazos y condiciones."]),
    I("cert", 3, "ops:reg", ["cert", "equip"], ["認証や設備に使える補助金を見ますか？", "{商品}を{国}へ出すための認証・検査・設備の費用に使える補助金を、いま受付中か近く始まる物から、締切と確かめる条件つきで短く教えて。"], ["See subsidies for certification?", "Briefly list subsidies, open now or opening soon, for certification, testing or equipment needed to export {商品} to {国}, with deadlines and conditions to check."], ["要看认证和设备可用的补助金吗？", "请简要列出{商品}出口{国}所需认证、检测、设备可用的、正在受理或即将开始的补助金，并附截止日期和需确认的条件。"], ["¿Ver ayudas para certificación?", "Enumere brevemente las ayudas abiertas o próximas para certificación, ensayos o equipos al exportar {商品} a {国}, con plazos y condiciones."]),
    I("ec", 4, "deck", ["ec", "promo"], ["越境ECや販促に使える補助金を見ますか？", "{商品}の越境EC・外国語のページ・オンライン販促の費用に使える補助金を、いま受付中か近く始まる物から、締切と確かめる条件つきで短く教えて。"], ["See subsidies for online promotion?", "Briefly list subsidies, open now or opening soon, for cross-border e-commerce, foreign-language pages and online promotion of {商品}, with deadlines and conditions to check."], ["要看跨境电商和推广的补助金吗？", "请简要列出{商品}的跨境电商、外语网页、线上推广可用的、正在受理或即将开始的补助金，并附截止日期和需确认的条件。"], ["¿Ver ayudas para promoción en línea?", "Enumere brevemente las ayudas abiertas o próximas para comercio electrónico, webs en otros idiomas y promoción en línea de {商品}, con plazos y condiciones."]),
    I("fair", 5, "deal", ["fair", "sales"], ["海外の展示会に使える補助金を見ますか？", "{商品}を{国}の展示会や商談会に出す費用に使える補助金を、いま受付中か近く始まる物から、締切と確かめる条件つきで短く教えて。"], ["See subsidies for trade shows abroad?", "Briefly list subsidies, open now or opening soon, for exhibiting {商品} at trade shows in {国}, with deadlines and conditions to check."], ["要看海外展会可用的补助金吗？", "请简要列出{商品}参加{国}展会或洽谈会可用的、正在受理或即将开始的补助金，并附截止日期和需确认的条件。"], ["¿Ver ayudas para ferias en el exterior?", "Enumere brevemente las ayudas abiertas o próximas para exponer {商品} en ferias de {国}, con plazos y condiciones."]),
  ];
  if (on("list") && Array.isArray(X)) V.EX.forEach((x) => { if (!X.some((y) => y.id === x.id)) X.push(x); });

  /* 同じ関数を2回包まない。元の関数に付いている印も写す */
  const wrap = (n, mk) => { try { const f0 = W[n]; if (typeof f0 !== "function" || f0.__hj25) return false; const f = mk(f0); Object.keys(f0).forEach((k) => { f[k] = f0[k]; }); f.__hj25 = 1; W[n] = f; return true; } catch (e) { err("wrap:" + n, e); return false; } };
  V.wrapped = {};

  /* ───── ③ 目標と道筋の表：合う補助金を5件まで。前からある行は、同じ制度の物だけ入れ替える ───── */
  V.row = (x, Q) => ({ id: "hj_" + x.r.id, kind: "subsidy", topic: nm(x.r), fact: [when(x.r, Q.t), money(x.r), lang() === "ja" ? x.r.cost : x.ks.map(kn).join(", ")].filter(Boolean).join(M("。", ". ", "。", ". ")), note: why(x, Q).join(M("・", "; ", "・", "; ")), jpy_min: null, jpy_max: x.r.cap_yen || null, unit: M("補助の上限（1社）", "Max. support per company", "补助上限（每家公司）", "Máximo por empresa"), applies: x.r.applies || ["all"], countries: x.r.countries || [], tags: ["subsidy"], ph: 1, publisher: x.r.org, url: x.r.url, status: "確認済み", checked: x.r.checked || V.kb.asof, hj25: 1, hjm: money(x.r) || "—" });
  const gone = (id, t) => /^vc_/.test(id) && safe(() => { const U = W.VC25.HJ, r = U.L.find((y) => y.id === id); return !!r && U.state(r, t) === "end"; }, false); // 受付が終わった物は「使える」表に出さない
  V.merge = (L, Q) => {
    L = Array.isArray(L) ? L : []; if (!Q || !V.kb.items.length) return L; const off = {}; V.kb.items.forEach((r) => (r.dup || []).forEach((d) => { off[d] = 1; }));
    const mine = V.list(Q).filter((x) => x.sure).slice(0, 5).map((x) => V.row(x, Q)); return L.filter((x) => !(x && x.kind === "subsidy" && !x.hj25 && off[x.id])).filter((x) => !(x && x.kind === "subsidy" && !x.vc25 && !x.hj25 && !/^vc_/.test(x.id))).filter((x) => !(x && x.kind === "subsidy" && gone(x.id, Q.t))).concat(mine);
  };
  V.wrapped.cost = wrap("v88Costs", (f0) => function () { const L = f0.apply(this, arguments); try { return on("cost") ? V.merge(L, V.facts()) : L; } catch (e) { err("cost", e); return L; } });
  // 上限の金額が無い補助金の行に「無料／条件あり」と出るのを、補助の割合（無ければ —）に直す
  const amount = (s, pl) => { ((pl && pl.costs) || []).filter((x) => x && x.hj25 && x.jpy_max == null).forEach((x) => { const k = E(x.topic) + '</td><td class="v88num">', i = s.indexOf(k), j = i < 0 ? -1 : s.indexOf("</td>", i + k.length); if (j > 0) s = s.slice(0, i + k.length) + E(x.hjm) + s.slice(j); }); return s; };
  V.wrapped.html = wrap("v88CostHtml", (f0) => function () { const s = f0.apply(this, arguments); try { return on("cost") && typeof s === "string" && s ? amount(s, arguments[0]).replace("</h3>", `</h3><p class="hj25-m"><button type="button" class="hj25-go" data-hj="open" data-noi18n="1">${E(M("使える補助金をすべて見る", "See all subsidies", "查看全部补助金", "Ver todas las ayudas"))}</button></p>`) : s; } catch (e) { err("html", e); return s; } });

  /* ───── ④ AI の答え：補助金のことを聞かれた時だけ、このお客様に合う物を材料に足す ───── */
  const RE = (V.RE = /補助金|助成|支援金|奨励金|給付金|(?<!栄養)補助(?!食品|飲料|的|具|輪|線|錠|剤|機|金|者|員|人|資料|材|電源|席|犬|ツール)|(?:公的|行政|自治体)(?:な|の|から)?(?:支援|援助)|(?:[都道府県市区町村]|国)の(?:支援|援助)(?:制度|策|事業|金|メニュー|は|が|って)|(?:費用|経費|資金|旅費|渡航費|出展料)の?(?:支援|援助)|支援(?:制度|策)|补助(?!食品|剂)|补贴|资助|\bsubsid(?:y|ies|i[sz]\w*)\b|\b(?:public|government|govt|export|state|national)\s+(?:grants?|funding|financial\s+(?:support|aid|assistance))\b|\bgrant\s+(?:program|scheme|money|application)|\bfinancial\s+(?:support|aid|assistance)\b|subvenci|ayudas?\s+(?:p[úu]blic|econ[óo]mic|del?\s+(?:gobierno|estado|ayuntamiento))|ayudas\s+para\s+(?:export|ferias?|expon)/i);
  const MARK = "このお客様に合う補助金（公式のページで";
  // 聞かれた費用（展示会・越境EC・商標など）に合う物を先頭に。段階が先か後でも、聞かれた物は答える
  const ASK = [[["fair"], /展示会|見本市|商談会|出展|展会|trade\s?(?:show|fair)|exhibi|feria/i], [["ec"], /EC|越境|ネット(?:通販|販売)|通販|モール|电商|e-?commerce|online\s+(?:store|shop|sales)|tienda\s+online/i], [["promo"], /販促|プロモーション|広告|宣伝|オンライン|推广|promoti|advertis|publicidad/i], [["tm"], /商標|特許|知財|意匠|商标|专利|trademark|patent|marca/i], [["cert"], /認証|検査|HACCP|ハラル|ハラール|认证|certif/i], [["equip"], /設備|機械|工場|设备|equipment|machin|equipos/i]];
  V.asked = (q) => [].concat(...ASK.filter((x) => x[1].test(String(q || ""))).map((x) => x[0]));
  const front = (L, ks) => (ks.length ? L.filter((x) => x.ks.some((k) => ks.indexOf(k) >= 0)).concat(L.filter((x) => !x.ks.some((k) => ks.indexOf(k) >= 0))) : L);
  V.ctx = (q) => { const Q = V.facts(); if (!Q) return ""; const ks = V.asked(q), L = front(V.list(Q), ks).slice(0, 10);
    const li = L.map((x) => { const r = x.r, z = x.z; return `- ${r.nm}（${r.org}）：${z.ab ? `${z.d} ごろ受付開始の予定` : z.s === "pre" ? `${z.d} から受付${z.z ? `・${z.z} まで` : ""}` : z.d ? `受付中・締切 ${z.d}${hm(r)}` : "受付中（締切は公式の案内で確かめる）"}。${r.rate ? `補助率 ${r.rate}。` : ""}${r.cap_yen ? `上限 ${(r.cap_yen / 1e4).toLocaleString("en-US")}万円${r.cap_note ? `（${r.cap_note}）` : ""}。` : ""}${r.cost ? `使える費用：${r.cost}。` : ""}${r.who ? `対象：${r.who}。` : ""}${r.before ? `申し込み：${r.before}。` : ""}${ks.length && x.ks.some((k) => ks.indexOf(k) >= 0) ? "聞かれた費用に合う。" : x.fit ? "いまの段階に合う。" : "いまの段階では先か後。"}${x.sure ? "" : `会社が${r.city}にある時だけ。`}出どころ：${r.url}（${r.checked || V.kb.asof} 確認）`; }).join("\n");
    // 質問に制度の名前か市区町村の名前がある物は、段階が違っても先に渡す
    const s0 = String(q || ""), named = (x) => !!s0 && (s0.indexOf(x.r.nm) >= 0 || (!!x.r.city && s0.indexOf(x.r.city) >= 0)), S = front(V.asks(Q), ks), T = S.filter(named).concat(S.filter((x) => !named(x))).slice(0, 4);
    const la = T.map((x) => { const r = x.r; return `- ${r.nm}（${r.org}）：分かっている点＝${r.basis}。はっきりしない点＝${r.unc_note}。問い合わせ先＝${desk(r)} ${r.tel ? "電話 " + r.tel : "メール " + r.mail}。${r.rate ? `補助率 ${r.rate}。` : ""}${r.cap_yen ? `上限 ${(r.cap_yen / 1e4).toLocaleString("en-US")}万円${r.cap_note ? `（${r.cap_note}）` : ""}。` : ""}${r.cost ? `費用の例：${r.cost}。` : ""}${r.who ? `会社の条件：${r.who}。` : ""}${r.before ? `申し込み：${r.before}。` : ""}${r.to ? `受付は ${r.to} まで。` : ""}${r.upd ? `ページの更新日 ${r.upd}。` : ""}${ks.length && x.ks.some((k) => ks.indexOf(k) >= 0) ? "聞かれた費用に合う。" : ""}${x.sure ? "" : `会社が${r.city}にある時だけ。`}出どころ：${r.url}（${r.checked} 確認）`; }).join("\n");
    const ed = V.ended(Q).map((r) => `${r.nm}（${r.org}${r.to ? `・${r.to} 締切` : ""}）`).join("／");
    return `お客様：商品 ${Q.item}／売る国 ${Q.cty.slice(0, 5).join("・") || "未定"}／いまの段階 STEP ${Q.step}／会社の所在地 ${Q.pl.pref || "未登録"}。今日は ${new Date(Q.t + 9 * 36e5).toISOString().slice(0, 10)}。\n${li || "- 条件に合う物は、確かめた中には無い"}${la ? `\n【公開情報でははっきりしない制度（問い合わせをすすめる物。受付中・対象とは言えない）】\n${la}` : ""}${ed ? `\n受付が終わっている物（いまは申し込めない。次の回は公式の案内で）：${ed}` : ""}`; };
  const RULE = "\n【このお客様に合う補助金の答え方】\n・まず、上の節の上から順に3件まで。「聞かれた費用に合う」物があればそれを先に。受付中の物だけでなく、まもなく受付が始まる物も入れる。名前・受付の期間・補助率と上限・使える費用・公式の URL を書く\n・「会社が〇〇にある時だけ」と書いてある物は、その条件を必ず添え、会社全体に使える物より後に書く\n・数字と日付は節にある物だけ。節に無い補助金の率や締切を作らない。受付が終わっている物は、いま使えるように書かない\n・「対象になります」と言い切らない。確かめる条件（所在地・会社の規模・支払いの前に申し込むか）を書く\n・会社の所在地が未登録なら、都道府県を教えてもらえれば地元の制度も探せると1文で書く\n・「公開情報でははっきりしない制度」がある時は、上の補助金を書いた後に「問い合わせをおすすめする制度」として2件まで書く。ただし、上の節に「聞かれた費用に合う」物が無い時は、順番を逆にする：先に「問い合わせをおすすめする制度」を書き、聞かれた費用に合わない制度は最後に1文で触れるだけにする。書き方：「公開情報でははっきりしませんが、対象の可能性があります。〇〇（担当課と、電話かメール）への問い合わせをおすすめします」。何がはっきりしないか・問い合わせ先・公式の URL を必ず添え、受付中とも、対象になるとも言い切らない。「公表されていない」「決まっていない」とも言い切らず、「公式ページには書かれていない」のように、どこを見たかで書く。電話番号とメールは節にある物だけを、そのまま写す\n・問い合わせで聞くことを頼まれたら、その制度のはっきりしない点を先に、次に、この商品と売る国が対象か・申し込みの順番と期限・要る書類を、短い質問の形で並べる";
  // eslint-disable-next-line no-undef
  const qnow = () => safe(() => (typeof V49 !== "undefined" && V49.q) || "", "") || safe(() => V33ANS.q, "") || safe(() => W.V130ANS.askNow, "") || "";
  V.wrapped.sys = wrap("llmSysPrompt", (f0) => function () {
    const s = f0.apply(this, arguments);
    try {
      if (!on("ai") || typeof s !== "string" || s.indexOf(MARK) >= 0 || !RE.test(qnow()) || !V.kb.items.length) return s; const c = V.ctx(qnow()); if (!c) return s; let n = 0;
      safe(() => { if (V33ANS.chat) { n = (V33ANS.map || []).reduce((a, x) => Math.max(a, +x.n || 0), 0) + 1; V33ANS.map = (V33ANS.map || []).concat([{ n, h: M("このお客様に合う補助金（公式のページ・", "Subsidies matched to you (official pages, ", "适合您的补助金（官方页面・", "Ayudas para usted (webs oficiales, ") + V.kb.asof + M(" 確認）", ")", " 确认）", ")"), k: "guide", b: M("✓ 公式のページ", "✓ Official page", "✓ 官方页面", "✓ Web oficial"), ok: 1 }]); } }); // eslint-disable-line no-undef
      return s + "\n## " + (n ? "[S" + n + "] " : "") + MARK + " " + V.kb.asof + " に確認）\n" + c + "\n" + RULE;
    } catch (e) { err("sys", e); return s; }
  });
  V.wrapped.brief = wrap("v88Brief", (f0) => function (pl) { const s = f0.apply(this, arguments); try { if (!on("ai") || typeof s !== "string") return s; const c = V.ctx(); return c && V.kb.items.length ? s + "\n## " + MARK + " " + V.kb.asof + " に確認。対象になるとは言い切らない）\n" + c : s; } catch (e) { err("brief", e); return s; } });
  // AI につながっていない時：登録した事実だけで答える（レジ・効果報告の質問は、前の層の答えのまま）
  V.answer = (q) => { const Q = V.facts(); if (!Q) return null; const L = front(V.list(Q), V.asked(q)).slice(0, 5), S = front(V.asks(Q), V.asked(q)).filter((x) => x.sure).slice(0, 2); if (!L.length && !S.length) return null; const ak = V.asked(q), hitQ = (x) => x.ks.some((k) => ak.indexOf(k) >= 0), late = !!L.length && ak.length > 0 && S.some(hitQ) && !L.some(hitQ);
    const sh = S.length ? `<p><b>${E(M("問い合わせをおすすめする制度", "Worth asking about", "建议咨询的制度", "Conviene preguntar"))}</b>${E(M("：", ": ", "：", ": ") + MAYBE() + M("。", ".", "。", "."))}</p><ul>${S.map((x) => `<li><b>${E(nm(x.r))}</b>${E(M("：確かめる点＝", ": to ask – ", "：需咨询＝", ": por aclarar – ") + uncT(x.r) + M("。問い合わせ先＝", ". Contact: ", "。咨询窗口＝", ". Contacto: ") + desk(x.r) + " " + con(x.r))} <a href="${E(x.r.url)}" target="_blank" rel="noopener noreferrer">${E(M("公式の案内", "Official page", "官方说明", "Web oficial"))}</a></li>`).join("")}</ul>` : ""; const o = L.filter((x) => x.z.s === "open").length;
    return { a: `<p><b>${E(M("結論：", "Answer: ", "结论：", "Conclusión: "))}</b>${E(late ? M("聞かれた費用に使えて、受付中と確かめられた物はありませんが、問い合わせをおすすめする制度があります。", "None confirmed as open covers that cost, but some are worth asking about.", "目前没有已确认可用于该费用且正在受理的项目，但有建议咨询的制度。", "Ninguna confirmada como abierta cubre ese gasto, pero conviene preguntar por algunas.") : o ? M(`いま受付中で、条件が合いそうな補助金が${o}件あります。`, `${o} open subsidies may fit you.`, `目前有 ${o} 项正在受理、条件可能相符的补助金。`, `Hay ${o} ayudas abiertas que pueden encajar.`) : L.length ? M("これから受付が始まる物があります。", "Some open soon.", "有即将开始受理的项目。", "Hay ayudas que abren pronto.") : M("いま受付中と確かめられた物はありませんが、問い合わせをおすすめする制度があります。", "None is confirmed open now, but some are worth asking about.", "目前没有已确认正在受理的项目，但有建议咨询的制度。", "Ninguna está confirmada como abierta, pero conviene preguntar por algunas."))}</p>${late ? sh + `<p><b>${E(M("ほかの費用に使える制度", "For other costs", "可用于其他费用的制度", "Para otros gastos"))}</b></p>` : ""}<ul>${L.map((x) => `<li><b>${E(nm(x.r))}</b>${E(M("：", ": ", "：", ": ") + [when(x.r, Q.t), money(x.r)].filter(Boolean).join(M("。", ". ", "。", ". ")))} <a href="${E(x.r.url)}" target="_blank" rel="noopener noreferrer">${E(M("公式の案内", "Official page", "官方说明", "Web oficial"))}</a></li>`).join("")}</ul>${late ? "" : sh}<p>${E(Q.pl.pref ? M("対象になるかは、申し込む前に公式の案内で確かめてください。", "Confirm eligibility on the official page before applying.", "申请前请在官方说明中确认是否符合条件。", "Confirme los requisitos en la web oficial antes de solicitar.") : M("会社の所在地を選ぶと、地元の制度も探せます。", "Select your company location to include local programs.", "选择公司所在地后，也可查找地方制度。", "Elija su ubicación para incluir programas locales."))} <button type="button" class="hj25-l" data-hj="open">${E(M("すべて見る", "See all", "查看全部", "Ver todo"))}</button></p>`, c: M("根拠：公式のページ（", "Source: official pages (checked ", "依据：官方页面（", "Fuente: webs oficiales (") + V.kb.asof + M(" に確かめた事実）", ")", " 确认）", ")") }; };
  // eslint-disable-next-line no-undef
  V.wrapped.ans = wrap("ansFallback", (f0) => function (q) { try { const s = String(q || ""); if (on("ai") && RE.test(s) && !/レジ|効果報告|G\s?ビズ|会計|POS|regist|checkout|收银|caja/i.test(s)) { const r = V.answer(s); if (r) return r; } } catch (e) { err("ans", e); } return f0.apply(this, arguments); });
  /* ───── ⑤ 補助金の質問の答えに、輸送の計算の印を残さない ─────
     前の層（vc1225）は、補助金の質問の答えでは「前提：国・数量・送料」の1行と、規制の表への入れ替えを休ませる。見分け方をこの層と同じ広さにそろえないと、「市の支援制度は」「費用の補助は」の答えにだけ残る。
     補助の上限額に「（別の計算）」（送料の計算とちがう数の札）を付けない。数の出どころの行は、公式のページから来た数だと分かるように書く（出どころ不明の数がある時は、そのまま） */
  safe(() => { const U = W.VC25 && W.VC25.HJ; if (U && U.RE && !U.RE.hj25) { const r = new RegExp(U.RE.source + "|" + RE.source, "i"); r.hj25 = 1; U.RE = r; } });
  const MIXQ = /規制|関税|検疫|輸入許可|送料|運賃|輸送費|見積|tariff|import dut|regulation|freight|shipping|法规|关税|运费|arancel|normativa|flete/i;
  V.tidy = (a) => a.replace(/（別の計算）|（不同算法）| ?\(different basis\)| ?\(otro cálculo\)/g, "").replace(/(<p class="v84cf-foot[^>]*data-v84cf-num="0"[^>]*>)([^<]*)(<\/p>)/g, (m, x, t, z) => { const c = /その計算|calculations|及其计算|cálculos/.test(t);
    return x + E(M("数の出どころ：補助金の公式のページ（", "Where the numbers come from: official subsidy pages (checked ", "数字的出处：补助金官方页面（", "Origen de los números: webs oficiales de las ayudas (") + V.kb.asof + M(" 確認）と、登録データ", ") and your data", " 确认）和登记数据", ") y sus datos") + (c ? M("と、その計算。", ", and calculations from them.", "及其计算。", ", y cálculos con ellos.") : M("。", ".", "。", "."))) + z; });
  V.wrapped.post = wrap("v92aiPost", (f0) => function (x, c) {
    const r = f0.apply(this, arguments), q = String((c && c.q0) || "").slice(0, 600); if (!on("ai") || !q || !RE.test(q) || MIXQ.test(q) || !V.kb.items.length) return r;
    const g = (y) => { try { if (y && typeof y.a === "string") y.a = V.tidy(y.a); } catch (e) { err("post", e); } return y; }; return r && typeof r.then === "function" ? r.then(g) : g(r);
  });
  V.load();
})();
