/* 22.03 分野 doc（英語営業資料・バイヤー向け文面・生成の揺れ）2026-11-29 第15回・第16回 UAT（22.01.4）の直し
   No.632（高）根拠確認で外した主張が、資料の後ろのページに言い換えで入る（E「Delivered to medical and nursing care settings」・G「Adopted by nursery schools…」）
   No.652（高）外した主張がバイヤー向け文面にそのまま入る（E の PFE・BFE・VFE 99%・G の ST 基準・H の無添加）。文面だけの新しい断定（B の「日本企業」）
   No.638     見出しの件数（Three …）と、載っている件数が合わない（F）
   No.654     外した強みの枠が「売れる理由」に空のまま残る（H の 02）
   No.657     同じ入力でも生成ごとに事実（原産地の断定・アレルゲンの表示）が変わる
   No.543     A のアレルゲンが生成によって資料のどこにも出ない（回帰）
   No.616     原産地が未登録なのに「Japan」の断定（A・C で生成によって出る）（回帰）
   No.618     根拠の無い断定（B：成分を登録していないのに成分を列挙・C：リードタイム不明なのに期限つきの約束・G：サンプルの可否）（回帰）
   No.620     「営業資料の完成度は N%」の帯の数と、営業資料の画面の完成度が合わない（回帰）
   考え方：AI の答えの後に、登録の事実と「外した主張の一覧（1つ）」で必ず上書き・照合する（毎回同じ結果）。
     ・外した主張の一覧＝照合（根拠確認）で外した文＋「不明」と答えた事柄＋未登録の原産地。資料の全部のページと文面で同じ一覧を使う。
     ・外した文は「趣旨」（医療・介護の納入先、保育園・幼稚園、無添加、ST 基準、ろ過率の数字 など）でも見る＝言い換えでも入れない。
     ・登録の表の値（成分・仕様の表）は消さずに「(to be confirmed)」を付ける（登録の値そのものは入力が正）。
   書き方：前の層の関数を控えてから包む・何度通っても同じ結果（__v103doc の印）・例外は window.V103DOC.err に残す。
   切り替え（決め）：V103DOC.on.{excl, origin, why, allergen, msg, coJp, sample, ingr, lead, ctn, newClaim, banner, keepDom, ctyMemo}（false で外せる） */
(function () {
  "use strict";
  var W = window;
  var V = W.V103DOC = W.V103DOC || {};
  if (V.__logic) return;
  V.__logic = 1; V.ver = "22.03-doc"; V.err = null; V.errs = []; V.n = {}; V.log = [];
  V.on = Object.assign({ excl: true, origin: true, why: true, allergen: true, msg: true, coJp: true, sample: true, ingr: true, lead: true, ctn: true, newClaim: true, banner: true, keepDom: true, ctyMemo: true }, V.on || {});
  function err(k, e) { var m = k + ": " + String((e && e.message) || e).slice(0, 200); V.err = m; V.errs.push(m); if (V.errs.length > 40) V.errs.shift(); try { console.warn("v103doc", m); } catch (x) { /* 記録だけ */ } }
  function cnt(k, d) { V.n[k] = (V.n[k] || 0) + (d || 1); }
  function lg(o) { try { o.at = Date.now(); V.log.push(o); if (V.log.length > 300) V.log.shift(); } catch (e) { /* 記録だけ */ } }
  V.errf = err;
  function NF(s) { return String(s == null ? "" : s).normalize("NFKC"); }
  function fn(n) { try { return typeof W[n] === "function"; } catch (e) { return false; } }
  function curT() { try { return (typeof DK3G !== "undefined" && DK3G && DK3G.run && DK3G.ten) || (typeof TEN !== "undefined" ? TEN : null); } catch (e) { return null; } } // eslint-disable-line no-undef
  function lang() { try { return (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; } catch (e) { return "ja"; } } // eslint-disable-line no-undef
  function M(ja, en, zh, es) { var l = lang(); return l === "en" ? en || ja : l === "zh" ? zh || en || ja : l === "es" ? es || en || ja : ja; }
  V.M = M;
  function prodsOf(T) { try { if (fn("dk3Prods")) { var a = W.dk3Prods(T); if (Array.isArray(a) && a.length) return a; } } catch (e) { /* 無視 */ } return T ? [T] : []; }
  var UNK = /^(?:わから(?:ない|ず)|分から(?:ない|ず)|不明|未定|未確認|知らない|なし（不明）|unknown|n\/?a|tbd|to be confirmed|要確認)(?:[（(].*)?$/i;
  function isUnk(v) { try { if (W.V101FACT && typeof W.V101FACT.isUnk === "function") return !!W.V101FACT.isUnk(v); } catch (e) { /* 無視 */ } var s = NF(v).trim(); return !s || UNK.test(s) || /^(?:不明|わからない|分からない)/.test(s); }
  function regText(T) { var a = []; prodsOf(T).forEach(function (t) { try { a.push(t.item, t.itemEn, t.cat, t.desc, t.cert, t.shelf, t.store, JSON.stringify(t.strengths || []), JSON.stringify(t.compRows || []), JSON.stringify(t.dimRows || []), (t.allergens || []).join(" ")); (t.extraQA || []).forEach(function (x) { if (x && x.a && !isUnk(x.a)) a.push(x.q + " " + x.a); }); (t.sources || []).forEach(function (s) { if (s && s.on !== false) a.push(String(s.txt || "").slice(0, 6000)); }); } catch (e) { /* 無視 */ } }); return NF(a.filter(Boolean).join("\n")); }
  V.regText = regText;

  /* ══════════ 趣旨の辞書（外した主張の「同じ趣旨」を見分ける・英中西日） ══════════
     gen:1 は一般的すぎる（それだけでは同じ趣旨と見ない）。言い換えの例は UAT の E・G・H・B・C と、同じ種類の A〜H の主張から。 */
  var CONC = [
    { k: "med", lab: "医療・介護の現場", re: /\bhospitals?\b|\bclinics?\b|\bmedical (?:settings?|facilit\w*|institutions?|sites?|field|professionals?|staff|workers?|teams?|care|centers?|centres?|environments?|scenes?|use)\b|\bnursing(?:[- ]care)?(?: homes?| facilit\w*| settings?| sites?| staff| environments?)?\b|\b(?:elderly|aged|senior|long[- ]term|residential) care\b|\bcare (?:homes?|facilit\w*|settings?|providers?|workers?|givers?)\b|\bcaregivers?\b|\bhealth ?care (?:settings?|facilit\w*|institutions?|professionals?|workers?|providers?)\b|\bdental (?:clinics?|offices?)\b|医療(?:機関|現場|施設|従事)|介護(?:現場|施設)?|病院|クリニック|醫療|医疗|醫院|医院|護理|护理|照護|照护|安養|养老院|養老院|診所|诊所|hospital(?:es)?\b|cl[ií]nicas?|residencias? de (?:mayores|ancianos)|centros? m[eé]dicos?|sanitari[oa]s?/i },
    { k: "edu", lab: "保育園・幼稚園・学校", re: /\bnurser(?:y|ies)(?: schools?)?\b|\bkindergartens?\b|\bpre-?schools?\b|\bday ?-?care(?: centers?| centres?)?\b|\bchild ?care (?:centers?|centres?|facilit\w*|settings?|providers?)\b|\bearly[- ](?:childhood|years) (?:educat\w*|settings?|centers?|centres?|teachers?)\b|\bschools?\b|\bclassrooms?\b|\beducators?\b|\bteachers?\b|\bmontessori\b|保育園|幼稚園|保育所|こども園|学校|教育機関|幼兒園|幼儿园|托兒所|托儿所|學校|学校|幼教|早教|教育機構|教育机构|guarder[ií]as?|jard[ií]n(?:es)? de infancia|escuelas?|preescolar|educadores?/i },
    { k: "adopt", lab: "納入・採用の実績", gen: 1, re: /\b(?:adopted|used|chosen|trusted|selected|supplied|delivered|installed|purchased|ordered|relied (?:up)?on|preferred|approved|stocked|carried) (?:by|to|in|at|across|for)\b|\btrack record\b|\bproven (?:record|history|in)\b|\bin use (?:at|by|in)\b|\b(?:customers|clients|users) include\b|納入|採用|導入実績|実績|採用|采用|導入|导入|供應給|供应给|實績|实绩|使用於|用于|adoptad[oa]s? por|utilizad[oa]s? (?:por|en)|suministrad[oa]s? a|entregad[oa]s? a/i },
    { k: "addfree", lab: "無添加", re: /\badditive[- ]free\b|\b(?:no|zero|without|free (?:of|from)) (?:\w+ )?additives?\b|\bno artificial (?:additives?|preservatives?|colou?rs?|flavou?rs?|ingredients?)\b|\bnothing artificial\b|\b(?:all[- ])?natural,? with no added\b|無添加|无添加|不含添加|零添加|sin aditivos|libre de aditivos/i },
    { k: "st", lab: "ST 基準（玩具の安全基準）", re: /\bST (?:mark|standards?|safety|certif\w*|toy safety|compliant|approved|criteria)\b|\bST[- ]marked\b|\bJapan Toy Association\b|\b(?:meets?|complies? with|compliant with|conforms? to|certified (?:to|under))\s+(?:the\s+)?(?:Japanese\s+)?(?:ST|toy safety)\b|ST基準|STマーク|ST標準|ST標誌|ST标志|ST標章|ST认证|ST認證|玩具安全基準|玩具安全标准|玩具安全標準|norma ST|marca ST/i },
    { k: "filt", lab: "ろ過率（PFE・BFE・VFE）", re: /\b[PBV]FE\b|\bfiltration (?:efficiency|rate|performance)\b|\bfilters? (?:out )?(?:up to )?\d+(?:\.\d+)?\s?%|\b\d+(?:\.\d+)?\s?% (?:filtration|of (?:particles|bacteria|viruses|pollen|droplets))\b|過濾|过滤|filtraci[oó]n/i },
    { k: "award", lab: "受賞・No.1", re: /\baward(?:-winning|ed|s)?\b|\bNo\.\s?1\b|\bnumber one\b|\b#1\b|\bbest[- ]sell(?:ing|er)\b|\btop[- ]sell(?:ing|er)\b|\bmost popular\b|受賞|受賞歴|獲獎|获奖|第一名|最暢銷|最畅销|premiad[oa]|m[aá]s vendid[oa]/i },
    { k: "clin", lab: "臨床・専門家の推奨", re: /\bclinically\b|\bdermatologist\w*\b|\bvet(?:erinarian)?s?[- ](?:recommended|approved|tested)\b|\brecommended by (?:vets?|veterinarians?|doctors?|dermatologists?|experts?)\b|\bhypoallergenic\b|臨床|皮膚科|獣医|獸醫|兽医|cl[ií]nicamente|dermatol[oó]g/i }
  ];
  V.CONC = CONC;
  var STOP_EN = /^(?:the|and|for|with|from|that|this|these|those|our|your|their|its|are|was|were|has|have|had|been|being|into|onto|over|under|each|per|any|all|can|will|may|not|but|also|more|most|very|such|than|then|they|them|you|we|us|out|use|used|using|made|make|product|products|item|items|available|offer|offers|offered|provide|provides|ideal|great|high|quality|buyers?|market|markets|customers?|clients?|retail|wholesale|japan|japanese)$/;
  function stems(s) { return (NF(s).toLowerCase().match(/[a-z][a-z-]{3,}/g) || []).filter(function (w) { return !STOP_EN.test(w); }).map(function (w) { return w.replace(/-/g, "").slice(0, 6); }); }
  var ACR_STOP = /^(?:HS|MOQ|FOB|CIF|CFR|EXW|DDP|DAP|FCA|USD|US|UK|EU|JP|TT|T\/T|PP|PE|PET|PVC|PU|OEM|ODM|SKU|PCS|QTY|NAO|ZZ|SUJ|LCL|FCL|PI|CI|PL|BL|COA|SDS|MSDS|INCI|ID|OK|FAQ|URL|PDF|CEO|LTD|CO|INC|KG|CM|MM|ML|DRAFT|AI)$/;
  function toksOf(s, T) {
    s = NF(s);
    var out = [], m, re = /\b\d+(?:\.\d+)?\s?%/g;
    while ((m = re.exec(s))) out.push(m[0].replace(/\s/g, ""));
    var re2 = /\b[A-Z]{2,5}\d{0,4}\b/g;
    while ((m = re2.exec(s))) { if (!ACR_STOP.test(m[0])) out.push(m[0]); }
    var safe = safeText(T);
    return out.filter(function (x, i, a) { return a.indexOf(x) === i && safe.indexOf(x) < 0; });
  }
  /* 取引条件・価格・品番・HS など（主張でない登録の値）に出てくる数字・略語は、外した主張の印にしない（「T/T 100%」の 100% など） */
  function safeText(T) { var a = []; prodsOf(T).forEach(function (t) { a.push(t.pay, t.term, t.sku, t.hs, t.item, t.itemEn, t.moq, t.lead, t.ctn, t.pol, JSON.stringify(t.priceRows || []), JSON.stringify(t.dimRows || [])); }); return NF(a.filter(Boolean).join(" ")); }
  function concOf(s) { var o = []; CONC.forEach(function (c) { if (c.re.test(s)) o.push(c.k); }); return o; }
  V.concOf = concOf;

  /* ══════════ 外した主張の一覧（1つ）：資料の照合で外した文＋この回の生成で外した文 ══════════ */
  var EVID = /根拠|照合|不支持|記載なし|裏づけ|裏付け|断定|不明|未登録|未確認|引用|拡大|一般化|最上級|唯一|効能|食い違|入力と|登録に無い|無い事実|試験|実績|同じ趣旨/;
  var NOT_EVID = /見出し|表紙|重複|2回|２回|同じこと|形が不正|返事に含まれなかった|はみ出|長すぎ|言語|訳/;
  function dropsOf(T) {
    var out = [];
    try {
      var P = T && T.deck3 && T.deck3.plans;
      var key0 = T && (T.uid || T.item), curL = V.cur && V.cur.key === key0 ? V.cur.lang : null;
      if (P && typeof P === "object") Object.keys(P).forEach(function (l) { if (l === curL) return; var e = P[l]; (e && Array.isArray(e.dropped) ? e.dropped : []).forEach(function (d) { if (d && d.txt) out.push({ txt: String(d.txt), why: String(d.why || ""), lang: l }); }); });
    } catch (e) { err("dropsOf", e); }
    try { var key = T && (T.uid || T.item); (V.cur && V.cur.key === key ? V.cur.drops : []).forEach(function (d) { out.push(d); }); } catch (e) { /* 無視 */ }
    var seen = {};
    return out.filter(function (d) {
      var k = d.txt; if (seen[k]) return false; seen[k] = 1;
      if (/^v103:|と同じ趣旨/.test(d.why)) return false; // この層が言い換えとして外した文（元の主張の写し）は、一覧の元にしない（外した文から次の文を外す連鎖を起こさない）
      /* 原産地・所在地の言い切りで外した文（「Authentic Japanese miso, naturally brewed in wooden barrels」など）は、原産地の決まり（下の origin）で見る。
         一覧に入れると、同じ言葉（wooden barrels＝登録の強み「木桶で天然醸造」）の文まで外してしまう（11/29 の試験 A で見つけた直し過ぎ） */
      if (/原産国|製造国|原産地|産地|所在地/.test(d.why) && !/実績|採用|納入|試験|基準|無添加|医療|介護|効能|最上級/.test(d.why)) return false;
      return EVID.test(d.why) && !NOT_EVID.test(d.why);
    });
  }
  function restoredOf(T) { var o = {}; try { var P = T && T.deck3 && T.deck3.plans; if (P) Object.keys(P).forEach(function (l) { (P[l] && Array.isArray(P[l].restored) ? P[l].restored : []).forEach(function (x) { var t = typeof x === "string" ? x : x && (x.txt || x.t); if (t) o[String(t)] = 1; }); }); } catch (e) { /* 無視 */ } return o; }
  /* 資料に残っている文（保存した計画・表示中の資料）＝文面で同じことを書いてよい根拠（資料と文面をそろえる） */
  function keptText(T) { var a = []; try { var P = T && T.deck3 && T.deck3.plans; if (P) Object.keys(P).forEach(function (l) { if (P[l] && P[l].p) a.push(JSON.stringify(P[l].p)); }); } catch (e) { /* 無視 */ } try { if (typeof DK3G !== "undefined" && DK3G && DK3G.deck && (DK3G.ten === T || !DK3G.ten)) (DK3G.deck.slides || []).forEach(function (S) { (S.els || []).forEach(function (e) { if (e && e.k === "text" && Array.isArray(e.ps)) e.ps.forEach(function (p) { a.push((p.r || []).map(function (r) { return r && r.t != null ? String(r.t) : ""; }).join("")); }); }); }); } catch (e) { /* 無視 */ } return NF(a.join("\n")); } // eslint-disable-line no-undef
  V.keptText = keptText;
  function exclOf(T) {
    var D = dropsOf(T), items = [];
    var rest = restoredOf(T);
    D.forEach(function (d) {
      if (rest[d.txt]) return; // 利用者が「戻す」で資料に戻した文は、外した主張にしない
      var c = concOf(d.txt), tk = toksOf(d.txt, T), st = stems(d.txt);
      var spec = c.filter(function (k) { return !CONC.filter(function (x) { return x.k === k; })[0].gen; });
      /* 21.97（No.533）の判定で「数字そのものは根拠どおり（強い表現の文だけ外した）」とされた文は、数字・ろ過率の印を広げない（普通の書き方の文は残す決まり） */
      if (/自体は根拠どおり/.test(d.why)) { tk = []; spec = spec.filter(function (k) { return k !== "filt"; }); }
      if (!spec.length && !tk.length && st.length < 3) return;
      items.push({ txt: d.txt, why: d.why, cons: c, spec: spec, toks: tk, stems: st });
    });
    return items;
  }
  V.exclOf = exclOf;
  W.v103excl = function (T) { try { return exclOf(T || curT()); } catch (e) { err("exclApi", e); return []; } };
  var ITEMW = function (T) { var a = []; prodsOf(T).forEach(function (t) { a = a.concat(stems((t.itemEn || "") + " " + (t.cat || "")).concat(stems(t.item || ""))); }); return a; };
  /* 文が外した主張と同じ趣旨か → 当たった主張（無ければ null） */
  function hitExcl(s, X, T, iw) {
    s = NF(s);
    if (!s.trim() || !X.length) return null;
    if (/to be confirmed|待確認|待确认|por confirmar|要確認/i.test(s) && s.length < 90) return null;
    var c = concOf(s), st = null;
    for (var i = 0; i < X.length; i++) {
      var x = X[i];
      var sp = x.spec.filter(function (k) { return c.indexOf(k) >= 0; });
      if (sp.length) return { x: x, k: sp[0] };
      if (x.toks.some(function (tk) { return new RegExp("(?:^|[^0-9A-Za-z.])" + tk.replace(/[.%]/g, "\\$&") + "(?![0-9A-Za-z])").test(s); })) return { x: x, k: "tok:" + x.toks.filter(function (tk) { return s.indexOf(tk) >= 0; })[0] };
      if (x.cons.indexOf("adopt") >= 0 && c.indexOf("adopt") >= 0) { st = st || stems(s); var ov0 = x.stems.filter(function (w) { return st.indexOf(w) >= 0 && (iw || []).indexOf(w) < 0; }); if (ov0.length >= 1) return { x: x, k: "adopt" }; }
      if (x.stems.length >= 3) { st = st || stems(s); var ov = x.stems.filter(function (w, j, a) { return a.indexOf(w) === j && st.indexOf(w) >= 0 && (iw || []).indexOf(w) < 0; }); if (ov.length >= 3) return { x: x, k: "words" }; }
    }
    return null;
  }
  V.hitExcl = hitExcl;
  function labOf(k) { var c = CONC.filter(function (x) { return x.k === k; })[0]; return c ? c.lab : /^tok:/.test(k) ? "「" + k.slice(4) + "」" : "同じ言い回し"; }
  function whyOf(h) { return "v103:根拠確認で外した「" + String(h.x.txt).slice(0, 60) + "」と同じ趣旨（" + labOf(h.k) + "）のため入れません（外した主張は、資料のどのページにも・バイヤー向けの文面にも入れません）"; }
  V.whyOf = whyOf;

  /* ══════════ 原産地が未登録のとき：日本の言い切りを、許す言い方（会社の所在地・積出・法令や規格の名前）以外はすべて外す（No.616・657） ══════════ */
  function origin(T) { try { if (fn("v101origin")) return W.v101origin(T) || { known: false }; } catch (e) { /* 無視 */ } return { known: !!(T && T.origin && !isUnk(T.origin)) }; }
  var JPW = /\bJapan(?:ese|'s|’s)?\b|日本|Jap[oó]n|japon[eé]s[ae]?s?|\bNippon\b/i;
  var OK_CTX = [
    /\b(?:port|ports|ship\w*|export\w*|FOB|CIF|CFR|EXW|FCA|freight|dispatch\w*|warehouse|loading|lead time|transit)\b[^.!?。]{0,40}\bJapan\b/i,
    /\bJapan\b[^.!?。]{0,8}\b(?:port|ports)\b/i,
    /\b(?:based|headquartered|located|established|founded|registered|incorporated)\s+in\s+[^.!?。]{0,30}\bJapan\b|\bJapan[- ]based\b/i,
    /\bJapan(?:ese|'s|’s)?\s+(?:Agricultural Standards?|Industrial Standards?|Food Sanitation|Pharmaceutical|Ministry|Customs|Act|Acts|Law|Laws|regulations?|standards? (?:for|of)|Toy Association|Cosmetic|Organic)\b|\bJA[SI]\b/i,
    /\bExport side \(Japan\)|\(Japan\)\s*[:：]|輸出側（日本）/i,
    /日本[^。！？\n]{0,14}(?:港|仕出|積出)|(?:出口|出貨|出货|發貨|发货|離岸|离岸)[^。！？\n]{0,10}日本|(?:本社|總部|总部|所在地|位於|位于)[^。！？\n]{0,12}日本|日本(?:の)?(?:法|法規|法规|食品衛生法|薬機法|農林規格|工業規格)|puerto[^.]{0,30}Jap[oó]n|con sede en[^.]{0,20}Jap[oó]n/
  ];
  var CO_W = "(?:company|companies|maker|makers|manufacturer|manufacturers|supplier|suppliers|exporter|exporters|producer|producers|firm|firms|brand|brands|business|team|corporation|enterprise)";
  function coCtx(s) { return new RegExp("\\bJapanese\\s+(?:[A-Za-z-]+\\s+){0,1}" + CO_W + "\\b", "i").test(s) || /日本(?:の)?(?:企業|会社|メーカー|公司|企業|廠商|厂商|製造商|制造商)|empresa japonesa|fabricante japon[eé]s/.test(s); }
  function allowed(s) { return OK_CTX.some(function (re) { return re.test(s); }); }
  function stripJp(s, msg, coOk) {
    var o = String(s), b = o;
    o = o.replace(/\bauthentic(?:ally)?\s+(?=Japanese\b)/gi, "")
      .replace(/\b(?:a |the )?(?:taste|flavou?r|spirit|heart|best) of (?:traditional )?Japan(?:'s|’s)?\s*/gi, "")
      .replace(/\b(?:engineered|designed|developed|crafted|perfected|refined|made|produced|manufactured|brewed|built)\s+(?:\w+\s+){0,2}in\s+(?:[A-Z][\w-]+(?:\s+Prefecture)?\s*,\s*)?Japan\b/gi, "")
      .replace(/\s*,?\s*\b(?:from|of|in)\s+(?:[A-Z][\w-]+(?:\s+Prefecture)?\s*,\s*)Japan\b/g, function (m0, off, all) { var pre = all.slice(Math.max(0, off - 40), off); return /\b(?:ship\w*|export\w*|port|FOB|based|headquartered|located|company|maker|manufacturer|supplier)\b[^.!?]{0,30}$/i.test(pre) ? m0 : ""; })
      .replace(/\bJapan(?:'s|’s)\s+(?!Food Sanitation|Pharmaceutical|Ministry|Customs|Act|Law|Agricultural|Industrial|Toy Association)/g, "")
      .replace(/\bJapan(?:ese)?[- ](?:quality|grade|engineered|designed|crafted|style)\b/gi, function (m0) { return /quality/i.test(m0) ? "quality" : ""; })
      .replace(/日本(?:製造|制造|製|制|生產|生产|產|产|原裝|原装|進口|进口|品質|品质|工藝|工艺|匠心|國產|国产)(?:的)?/g, "").replace(/(?:來自|来自|源自|產自|产自)日本(?:的)?/g, "")
      /* 「日本除菌噴霧」「日本の木製パズル」のように、商品の名前の前に付けた「日本（の・的）」（会社・法令・港の言い方は残す） */
      .replace(/日本(?:の|的)?(?=[一-龯ァ-ヺ])(?!(?:企業|会社|公司|廠商|厂商|製造商|制造商|法|法規|法规|港|食品衛生|薬機|農林|工業規格|国内|國內|本社|總部|总部|市場|市场|向け|語|语|円|圆|時間|时间|側|侧|國|国))/g, "")
      .replace(/(?:hecho|fabricad[oa]|producid[oa]|elaborad[oa])\s+en\s+Jap[oó]n/gi, "").replace(/\bde Jap[oó]n\b/gi, "").replace(/\b(?:calidad|artesan[ií]a|tradici[oó]n)\s+japones[a]?\b/gi, function (m0) { return m0.split(/\s+/)[0]; });
    try { if (W.V101FACT && typeof W.V101FACT.stripOrigin === "function") { var x = W.V101FACT.stripOrigin(o); if (x != null) o = x; } } catch (e) { /* 無視 */ }
    /* 「Japanese ○○」（会社の言い方・規格の名前以外）は形容の「Japanese」を外す */
    o = o.replace(/\bJapanese\s+(?=[A-Za-z-]+)/g, function (m0, off, all) { var rest = all.slice(off + m0.length, off + m0.length + 40); if (new RegExp("^(?:[A-Za-z-]+\\s+){0,1}" + CO_W + "\\b", "i").test(rest)) return (msg && !coOk) ? "" : m0; if (/^(?:Agricultural|Industrial|Food Sanitation|Pharmaceutical|Ministry|Customs|Toy Association|law|laws|regulations?|standards?|market|buyers?|yen)\b/i.test(rest)) return m0; return ""; });
    if (msg && !coOk) o = o.replace(/日本(?:の)?(企業|会社|メーカー|公司|廠商|厂商|製造商|制造商)/g, "$1").replace(/\b(empresa|fabricante) japon[eé]s[a]?\b/gi, "$1");
    /* 抜いた後の言葉のつなぎ（「is made in Japan and naturally brewed」→「is naturally brewed」） */
    o = o.replace(/\b(is|are|was|were|be|been)\s+(?:and|but|,)\s+/gi, "$1 ").replace(/\b(and|or)\s+(?:and|or)\b/gi, "$1").replace(/^\s*(?:and|but)\s+/i, "").replace(/,\s*(?:and|but)\s*([.!?]|$)/gi, "$1").replace(/\s+(?:and|but)\s*([.!?])/gi, "$1");
    o = o.replace(/(^|\s)['’]s\b/g, "$1").replace(/\s{2,}/g, " ").replace(/\s+([,.;:!?)])/g, "$1").replace(/\(\s*\)/g, "").replace(/^\s*[,;:–—-]\s*/, "").replace(/([,;:])\s*([.!?]|$)/g, "$2").trim();
    if (/^[A-Z]/.test(b.trim()) && /^[a-z]/.test(o)) o = o.charAt(0).toUpperCase() + o.slice(1);
    return o;
  }
  /* 文に原産地の言い切りが残っているか（許す言い方を除いて） */
  function jpLeft(s, msg, coOk) {
    s = NF(s).replace(/日本(?:語|语|円|圆|時間|时间|側|侧)|\bJapanese (?:yen|language|version|translation|text)\b|\bJapan (?:time|Standard Time)\b/gi, " "); /* 言葉・お金・時間の「日本」は原産地ではない */
    if (!JPW.test(s)) return false;
    if (allowed(s)) { var t = s; OK_CTX.forEach(function (re) { t = t.replace(new RegExp(re.source, re.flags.indexOf("g") >= 0 ? re.flags : re.flags + "g"), " "); }); if (!JPW.test(t)) return false; s = t; }
    if (coCtx(s) && (!msg || coOk)) { var u = s.replace(new RegExp("\\bJapanese\\s+(?:[A-Za-z-]+\\s+){0,1}" + CO_W + "\\b", "gi"), " ").replace(/日本(?:の)?(?:企業|会社|メーカー|公司|廠商|厂商|製造商|制造商)/g, " "); if (!JPW.test(u)) return false; s = u; }
    return JPW.test(s);
  }
  V.jpLeft = jpLeft; V.stripJp = stripJp;
  function coAddrKnown(T) { try { var DM = (fn("dk3Meta") ? W.dk3Meta(T) : (T && T.deckMeta)) || {}, F = DM.facts || {}; var a = NF([DM.addr, F.addr, F.addrEn, DM.city].filter(Boolean).join(" ")); return /日本|japan|[都道府県]|東京|大阪|京都|北海道/i.test(a) && !isUnk(a); } catch (e) { return false; } }
  V.coAddrKnown = coAddrKnown;

  /* ══════════ 登録に無い事実（No.618 の残り）：サンプルの可否・リードタイム・期限つきの返事の約束・成分の列挙 ══════════ */
  var SAMPLE_RE = /\b(?:free\s+)?samples?\s+(?:are|is|can be|will be)\s+(?:\w+\s+)?(?:available|provided|offered|sent|shipped|free)\b|\bfree samples?\b|\bwe (?:can|could|will|'ll|are happy to|would be happy to) (?:\w+ )?(?:send|provide|ship|offer|arrange|prepare) (?:you )?(?:a |some |free )?samples?\b|\bsamples? (?:available|on request|upon request)\b|\bsample orders? (?:are )?(?:welcome|accepted|available)\b|(?:免費|免费|可(?:先)?(?:提供|安排|寄送)|提供|安排|寄送)(?:免費|免费)?樣品|(?:免費|免费|可(?:先)?(?:提供|安排|寄送)|提供|安排|寄送)(?:免費|免费)?样品|樣品(?:可|免費|免费)|样品(?:可|免费)|サンプル(?:を)?(?:無料|無償|ご用意|お送り|提供)|muestras? (?:gratis|gratuitas?|disponibles?)|podemos (?:enviar|ofrecer|proporcionar) muestras?/i;
  var LEAD_RE = /\blead[- ]time (?:is|of|:)?\s*(?:about |approximately |around |within )?\d+|\b(?:ship(?:s|ped)?|deliver(?:s|ed|y)?|dispatch(?:es|ed)?|ready)\s+(?:with)?in\s+\d+\s*(?:business\s+|working\s+)?(?:days?|weeks?|months?)\b|\b\d+\s*(?:business\s+|working\s+)?(?:days?|weeks?)\s+(?:after|from|of)\s+(?:order|PO|confirmation|payment)\b|\bin stock\b|\bimmediate (?:shipment|delivery)\b|交期(?:約|约|為|为|:|：)?\s*\d+|\d+\s*(?:天|日|週|周|個?月)\s*(?:內|内)?(?:出貨|出货|交貨|交货|發貨|发货)|接單後\s*\d+|接单后\s*\d+|plazo de entrega (?:de )?\d+|entrega en \d+/i;
  var REPLY_RE = /\b(?:reply|respond|get back to you|revert|confirm|answer|send (?:you )?(?:a |the )?(?:quote|quotation|details))\s+(?:to you\s+)?(?:with(?:in)?|in)\s+(?:\d+|one|two|24|48)\s*(?:business\s+|working\s+)?(?:hours?|days?|h)\b|\bwithin (?:24|48|72) hours\b|\bby (?:tomorrow|the end of (?:the )?(?:day|week))\b|\d+\s*(?:小時|小时)(?:內|内)(?:回覆|回复|答覆|答复|回應|回应|確認|确认|提供|報價|报价)|(?:24|48)\s*時間以内|en (?:\d+|24|48) horas\b|dentro de (?:\d+|24|48) horas/i;
  var INGR_RE = /\b(?:active ingredients?|key ingredients?|ingredients? (?:include|are|:)|formulated with|formulated from|contains?|made with|made from|composed of|blend of|consists? of)\b|(?:成分|配方|主要成分|有效成分)(?:為|为|包括|包含|含有|：|:)|(?:含有|採用|采用).{0,6}(?:成分|配方)|ingredientes?(?: activos?)?(?: son|:)|formulad[oa] con|contiene/i;
  var CHEM_CAT = /除菌|洗剤|消臭|スプレー|化学|薬品|洗浄|漂白|殺菌|化粧|美容|コスメ|食品|飲料|調味|サプリ|健康食品|ペットフード|おやつ|食用/;
  function hasIngr(T) { return prodsOf(T).some(function (t) { var cr = NF(JSON.stringify(t.compRows || [])); return /成分|原材料|配合|ingredient|INCI|組成|全成分/i.test(cr) || (Array.isArray(t.inci) && t.inci.length > 0); }); }
  function hasSample(T) { var r = regText(T); return /サンプル|試供|sample/i.test(r); }
  function leadUnk(T) { var t = prodsOf(T)[0] || {}; return !t.lead || isUnk(t.lead); }
  /* 成分の列挙の文の中の物質の言葉が、登録の言葉（英語の訳を含む）に無いか */
  function ingrUnreg(s, vocab) { var w = (NF(s).toLowerCase().match(/[a-z][a-z-]{3,}/g) || []).filter(function (x) { return !STOP_EN.test(x) && !/^(?:contain\w*|formula\w*|ingredient\w*|active|composed|blend|consist\w*|made|gentle|safe|natural|purified|water|based|every|daily|surface\w*|kitchen\w*|table\w*|spray\w*|bottle\w*|refill\w*|which|while|leave\w*|residue|effective\w*|cleaning|clean|fresh|scent\w*|odou?r\w*|free)$/.test(x); }); var un = w.filter(function (x) { return vocab.indexOf(x.slice(0, 6)) < 0; }); return un.length >= 2 ? un : null; }
  V.ingrUnreg = ingrUnreg;

  /* ══════════ 文の直し（資料の文・文面の文の共通）：外した主張・原産地・登録に無い事実 ══════════
     opt: {msg: 文面か, table: 表の値か, X: 外した主張の一覧, iw: 商品名の言葉, O: 原産地, vocab: 登録の英語の言葉} → {t, hits:[{k, m, why}]} */
  /* 文に分ける（区切りの後ろの空白は前の文に付けたまま＝つなぎ直しても元と同じ。「Co., Ltd.」では分けない） */
  function sentsOf(s) { s = String(s); var out = [], re = /[.!?]+\s+(?=[A-Z"“(\[0-9])|[。！？]+\s*/g, m, at = 0; while ((m = re.exec(s))) { out.push(s.slice(at, m.index + m[0].length)); at = m.index + m[0].length; } if (at < s.length) out.push(s.slice(at)); return out.length ? out : [s]; }
  /* 句に分けて、当たった句だけを外す（中国語・日本語の「，」「；」・英語の「; 」「, and 」「, but 」「 and are／and is …」で分ける。「、」の並び〔A、B、C〕では分けない） */
  function clauseFix(z, T, opt) {
    var parts = String(z).split(/(，|；|;\s+|,\s+(?:and|but|while)\s+|\s+and\s+(?=(?:is|are|was|were|has|have|contains?|uses?|it|its|they|we)\b))/);
    if (parts.length < 3) return null;
    var keep = [], drop = 0;
    for (var i = 0; i < parts.length; i += 2) {
      var c = parts[i]; if (!c || !c.trim()) continue;
      var r = fixText(c, T, Object.assign({}, opt, { noClause: true }));
      if (r.hits.length && !r.t.trim()) { drop++; continue; }
      keep.push({ c: r.hits.length ? r.t : c, sep: i > 0 ? parts[i - 1] : (parts[1] || "") });
    }
    if (!drop || !keep.length) return null;
    var o = keep.map(function (x, j) { return (j ? x.sep : "") + x.c; }).join("");
    var end = (String(z).match(/[。.!?！？]\s*$/) || [""])[0].trim();
    o = o.replace(/[，,；;]\s*$/, "").replace(/\s+$/, "");
    if (end && !/[。.!?！？]$/.test(o)) o += end;
    if (o.replace(/[\s。.!?！？，,]/g, "").length < 4) return null;
    if (fixText(o, T, Object.assign({}, opt, { noClause: true })).hits.length) return null;
    return o;
  }
  function fixText(s, T, opt) {
    opt = opt || {};
    var o = String(s == null ? "" : s), hits = [];
    if (!o.trim()) return { t: o, hits: hits };
    var X = opt.X || [], O = opt.O || { known: true }, msg = !!opt.msg, coOk = opt.coOk !== false;
    var one = function (z) {
      var y = z, why = null, k = null;
      if (V.on.excl && X.length) { var h = hitExcl(y, X, T, opt.iw); if (h) { why = whyOf(h); k = h.k; } }
      if (!why && V.on.origin && !O.known && JPW.test(y) && jpLeft(y, msg, coOk)) {
        var st = stripJp(y, msg, coOk);
        var broken = /\b(?:is|are|was|were|be|by|of|in|from|and|or|with|the|a|an|to)\s*[.!?]?\s*$/i.test(st.trim()) || /^\s*[a-z]/.test(st) && /^[A-Z]/.test(y.trim());
        if (st && st.trim() && !broken && !jpLeft(st, msg, coOk) && (st.split(/\s+/).length >= 2 || /[一-龯ぁ-ゖァ-ヺ]{4,}/.test(st))) { hits.push({ k: "origin", m: y.slice(0, 60), why: "v103:原産国・製造国が未登録のため、原産地の言い切りを外しました" }); return st; }
        why = "v103:原産国・製造国が未登録のため、原産地を言い切る文を入れません（商品情報の「産地・製造国」に入れると載せられます）"; k = "origin";
      }
      /* No.652 の後半：文面だけの新しい断定（資料にも登録にも無い「納入・採用の実績」「無添加」「ST 基準」「受賞・No.1」「臨床・専門家の推奨」「ろ過率」）は入れない。
         「医療・介護」「保育園・学校」は、使う場面の提案（for hospitals）は残し、納入・採用の実績の言い方（delivered to / adopted by）のときだけ見る */
      if (!why && V.on.newClaim !== false && msg && opt.allowC) {
        var cc = concOf(y), nw = cc.filter(function (k) { if (opt.allowC.indexOf(k) >= 0) return false; if (k === "adopt") return false; if (k === "med" || k === "edu") return cc.indexOf("adopt") >= 0; return true; });
        if (nw.length) { why = "v103:資料にも登録にも無い主張（" + labOf(nw[0]) + "）を、文面だけで言い切りません（資料と文面をそろえます。載せたいときは商品情報か追加ヒアリングに書いてから）"; k = nw[0]; }
      }
      if (!why && V.on.sample && opt.noSample && SAMPLE_RE.test(y)) { why = "v103:サンプルの可否が登録にないため、「サンプルあり・無料」と言い切りません（商品情報にサンプルの条件を入れると載せられます）"; k = "sample"; }
      if (!why && V.on.lead && opt.leadUnk && LEAD_RE.test(y)) { why = "v103:リードタイムが登録にない（または「不明」）ため、納期を言い切りません"; k = "lead"; }
      if (!why && V.on.lead && msg && REPLY_RE.test(y)) { why = "v103:期限つきの返事の約束（例「24時間以内に回答」）は、送る人が決めることなので文面に入れません"; k = "reply"; }
      if (!why && V.on.ingr && opt.ingrChk && INGR_RE.test(y)) { var un = opt.vocab ? ingrUnreg(y, opt.vocab) : ["(未登録)"]; if (un) { why = "v103:成分を登録していない（または登録に無い成分の）列挙のため入れません：" + un.slice(0, 3).join(", "); k = "ingr"; } }
      if (!why) return z;
      hits.push({ k: k, m: z.slice(0, 60), why: why });
      if (opt.table) return /to be confirmed/i.test(z) ? z : z.replace(/\s*([.!?。])?\s*$/, function (m0, pu) { return " (to be confirmed)" + (pu || ""); });
      /* 11/29 続き：1つの文に「残す事実」と「外す主張」が並ぶとき（「本木製拼圖採用山毛櫸，…，並符合ST基準。」）は、当たった句だけを外す（文ごと外すと、登録の事実＝山毛櫸まで消える） */
      if (!opt.noClause) { var cf = clauseFix(z, T, opt); if (cf) return cf; }
      return "";
    };
    if (opt.table) { var r0 = one(o); return { t: r0, hits: hits }; }
    var lines = o.split("\n"), outL = [];
    lines.forEach(function (ln) {
      if (!ln.trim()) { outL.push(ln); return; }
      var lead = (ln.match(/^\s*(?:[・•\-–*]|\d+[.)、]|[①-⑳])\s*/) || [""])[0];
      var body = ln.slice(lead.length);
      var parts = sentsOf(body), keep = [];
      parts.forEach(function (z) { var sp = (z.match(/\s+$/) || [""])[0], y = one(z.slice(0, z.length - sp.length)); if (y && y.trim()) keep.push(y + sp); });
      if (!keep.length) return; // 行ごと外す（箇条書きの1行）
      outL.push((lead + keep.join("")).replace(/\s+$/, ""));
    });
    var t = outL.join("\n").replace(/\n{3,}/g, "\n\n");
    return { t: hits.length ? t : o, hits: hits };
  }
  V.fixText = fixText;
  function ctxOf(T, msg) {
    var X = V.on.excl ? exclOf(T) : [], O = origin(T);
    /* 文面：資料に同じ数字・言葉が残っている（照合で根拠ありとされた普通の書き方）なら、文面でも書いてよい＝資料と文面をそろえる */
    if (msg && X.length) { var KT = keptText(T); X = X.map(function (x) { var y = Object.assign({}, x); y.toks = x.toks.filter(function (tk) { return KT.indexOf(tk) < 0; }); return y; }).filter(function (y) { return y.spec.length || y.toks.length || y.stems.length >= 3; }); }
    var t0 = prodsOf(T)[0] || {};
    /* 文面：資料（残っている文）か登録に同じ趣旨があるもの＝文面でも書いてよい趣旨（それ以外は文面だけの新しい断定） */
    var allowC = null;
    if (msg) { try { allowC = concOf(keptText(T) + "\n" + regText(T)); } catch (e) { allowC = null; } }
    return { X: X, O: O, msg: msg, allowC: allowC, iw: ITEMW(T), coOk: !msg || !V.on.coJp || O.known || coAddrKnown(T), noSample: !hasSample(T), leadUnk: leadUnk(T), ingrChk: !hasIngr(T) && CHEM_CAT.test(NF((t0.cat || "") + " " + (t0.item || ""))) };
  }
  V.ctxOf = ctxOf;

  /* ══════════ 資料①：書き手の答え（照合の後の計画）：同じ趣旨の文も外す（No.632） ══════════ */
  function setAt(p, path, val) { var seg = String(path).split("."), o = p; for (var i = 0; i < seg.length - 1; i++) { if (o == null) return false; o = o[seg[i]]; } if (o == null) return false; var k = seg[seg.length - 1]; if (typeof o[k] !== "string") return false; o[k] = val; return true; }
  if (fn("dk3Plan") && !W.dk3Plan.__v103doc) {
    var oPL = W.dk3Plan;
    var gPL = async function (lang, say, force, T) {
      var r = await oPL.apply(this, arguments);
      try {
        var TT = T || curT();
        if (!r || !r.plan || !lang || /^ja/.test(lang) || !TT) return r;
        V.cur = { key: TT.uid || TT.item, lang: lang, drops: (r.dropped || []).map(function (d) { return { txt: String(d && d.txt || ""), why: String(d && d.why || "") }; }) };
        var C = ctxOf(TT, false), add = [], dropN = 0;
        if (fn("dk3Leaves")) {
          W.dk3Leaves(r.plan).forEach(function (c) {
            if (!c || !c.txt || /^(?:contact\.title)$/.test(c.path)) return;
            var f = fixText(c.txt, TT, Object.assign({}, C, { ingrChk: false }));
            if (!f.hits.length) return;
            var nv = f.t.trim();
            if (nv && nv.split(/\s+/).length >= 2 && setAt(r.plan, c.path, nv)) { add.push({ path: c.path, txt: c.txt, why: f.hits[0].why.replace(/^v103:/, "") }); return; }
            try { W.dk3Drop(r.plan, c.path); dropN++; } catch (e) { /* 無視 */ }
            add.push({ path: c.path, txt: c.txt, why: f.hits[0].why.replace(/^v103:/, "") });
          });
          if (dropN) { try { if (fn("dk3Compact")) W.dk3Compact(r.plan); } catch (e) { /* 無視 */ } }
        }
        if (add.length) {
          var seen = {}; (r.dropped || []).forEach(function (d) { if (d) seen[String(d.txt || "")] = 1; });
          r.dropped = (r.dropped || []).concat(add.filter(function (d) { if (seen[d.txt]) return false; seen[d.txt] = 1; return true; }));
          cnt("planDrop", add.length); lg({ k: "planDrop", d: add.slice(0, 10).map(function (x) { return String(x.txt).slice(0, 50) + "｜" + String(x.why).slice(0, 40); }) });
          try { var SP = TT.deck3 && TT.deck3.plans && TT.deck3.plans[lang]; if (SP) { SP.dropped = r.dropped.map(function (d) { return { path: d.path, txt: d.txt, why: d.why }; }); SP.p = JSON.parse(JSON.stringify(r.plan)); } } catch (e) { err("plansync", e); }
        }
      } catch (e) { err("plan", e); }
      return r;
    };
    gPL.__v103doc = 1; W.dk3Plan = gPL;
  }

  /* ══════════ 資料②：組み立ての前の形（dk3Model）：売れる理由・バッジ・特長の項目ごと外す・空の枠を残さない・見出しの件数・アレルゲン ══════════ */
  var NUMW = { 1: "One", 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten" };
  var NUM_RE = /\b(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|[2-9]|10)\b(?=\s+(?:[A-Za-z-]+\s+){0,3}(?:reasons?|advantages?|benefits?|strengths?|points?|features?|facts?|ways?|things?|highlights?|pillars?|differentiators?|keys?|steps?|qualities|proofs?|selling points?)\b)/i;
  function fixCount(title, n) {
    var s = String(title || ""), m = s.match(NUM_RE);
    if (!m) return null;
    var want = NUMW[n] || String(n);
    var got = m[1];
    var gotN = /^\d+$/.test(got) ? +got : (Object.keys(NUMW).filter(function (k) { return NUMW[k].toLowerCase() === got.toLowerCase(); })[0] | 0);
    if (gotN === n) return null;
    var rep = /^\d+$/.test(got) ? String(n) : (got === got.toUpperCase() ? want.toUpperCase() : (got.charAt(0) === got.charAt(0).toUpperCase() ? want : want.toLowerCase()));
    if (n <= 1) return s.replace(NUM_RE, "").replace(/\s{2,}/g, " ").trim();
    return s.replace(NUM_RE, rep);
  }
  V.fixCount = fixCount;
  var ALG = { "大豆": "Soybeans", "小麦": "Wheat", "卵": "Egg", "鶏卵": "Egg", "乳": "Milk", "乳成分": "Milk", "牛乳": "Milk", "えび": "Shrimp", "エビ": "Shrimp", "海老": "Shrimp", "かに": "Crab", "カニ": "Crab", "蟹": "Crab", "そば": "Buckwheat", "落花生": "Peanuts", "ピーナッツ": "Peanuts", "くるみ": "Walnuts", "ごま": "Sesame", "胡麻": "Sesame", "鶏肉": "Chicken", "牛肉": "Beef", "豚肉": "Pork", "さけ": "Salmon", "鮭": "Salmon", "さば": "Mackerel", "いか": "Squid", "あわび": "Abalone", "いくら": "Salmon roe", "オレンジ": "Orange", "キウイフルーツ": "Kiwi", "バナナ": "Banana", "もも": "Peach", "りんご": "Apple", "やまいも": "Yam", "ゼラチン": "Gelatin", "カシューナッツ": "Cashew nuts", "アーモンド": "Almonds", "マカダミアナッツ": "Macadamia nuts", "まつたけ": "Matsutake", "なし": "None", "無し": "None" };
  function algOf(T) {
    var t = prodsOf(T)[0] || {}, a = [];
    if (Array.isArray(t.allergens)) a = t.allergens.map(function (x) { return NF(x).trim(); }).filter(Boolean);
    if (!a.length) { (t.compRows || []).forEach(function (r) { var k = NF(Array.isArray(r) ? r[0] : (r && (r.k || r.name)) || ""), v = NF(Array.isArray(r) ? r.slice(1).join(" ") : (r && (r.v || r.value)) || ""); if (/アレルゲン|アレルギー|allergen/i.test(k) && v.trim()) a = v.split(/[、,，・\/／\s]+/).filter(Boolean); else { var m = (k + "：" + v).match(/アレルゲン\s*[：:]\s*([^　\n／]+)/); if (m) a = m[1].split(/[、,，・\/]+/).filter(Boolean); } }); }
    if (!a.length && t.allergenNone) a = ["なし"];
    a = a.map(function (x) { return x.replace(/[（(].*$/, "").trim(); }).filter(function (x) { return x && !isUnk(x); });
    if (!a.length) return null;
    var en = a.map(function (x) { return ALG[x] || null; });
    if (en.some(function (x) { return !x; })) return { ja: a, en: null };
    return { ja: a, en: en.filter(function (x, i, z) { return z.indexOf(x) === i; }).join(", ") };
  }
  V.algOf = algOf;
  var ALW = /\ballerg|alérg|allergè|过敏|過敏|アレルゲン|アレルギー|알레르/i;
  function elText(it) { if (!it) return ""; if (typeof it === "string") return it; return [it.t, it.d, it.name, it.need, it.benefit, it.title, it.desc, it.k && it.v ? it.k + " " + it.v : ""].filter(function (x) { return typeof x === "string"; }).join(" "); }
  function fixArr(arr, TT, C, rec, where) {
    if (!Array.isArray(arr)) return arr;
    return arr.filter(function (it) {
      if (!it) return false;
      var tx = elText(it);
      if (!tx.trim()) return true;
      var f = fixText(tx, TT, C);
      if (!f.hits.length) return true;
      /* 文だけを外して項目が残せるなら（説明の文の1つだけが当たる）、その文を外す */
      if (it && typeof it === "object" && typeof it.d === "string" && it.d) {
        var fd = fixText(it.d, TT, C), ft = fixText(String(it.t || ""), TT, C);
        if (!ft.hits.length && fd.hits.length && fd.t.trim() && fd.t.trim().split(/\s+/).length >= 3) { rec.push({ where: where, txt: it.d, why: fd.hits[0].why }); it.d = fd.t.trim(); return true; }
      }
      rec.push({ where: where, txt: tx, why: f.hits[0].why });
      return false;
    });
  }
  function fixStr(o, key, TT, C, rec, where, fallback) {
    if (!o || typeof o[key] !== "string" || !o[key].trim()) return;
    var f = fixText(o[key], TT, C);
    if (!f.hits.length) return;
    rec.push({ where: where, txt: o[key], why: f.hits[0].why });
    o[key] = f.t.trim() || (fallback || "");
  }
  function fixModel(Mo, lang, data, T) {
    var TT = T || curT();
    if (!Mo || !TT || /^ja/.test(String(lang || ""))) return null;
    var C = ctxOf(TT, false), rec = [], info = { rec: rec };
    try {
      var vocab = [];
      try { var vv = JSON.stringify([Mo.specsList, data && data.prods, Mo.products && Mo.products.map(function (p) { return p.name; })]); vocab = (NF(vv).toLowerCase().match(/[a-z][a-z-]{3,}/g) || []).map(function (w) { return w.slice(0, 6); }); } catch (e) { /* 無視 */ }
      C.vocab = vocab;
      var H = Mo.hero;
      if (H) { fixStr(H, "headline", TT, C, rec, "hero", (Mo.products && Mo.products[0] && Mo.products[0].name) || ""); fixStr(H, "sub", TT, C, rec, "hero"); fixStr(H, "eyebrow", TT, C, rec, "hero"); if (Array.isArray(H.badges)) H.badges = fixArr(H.badges, TT, C, rec, "badge"); }
      (Mo.products || []).forEach(function (p) { if (!p) return; fixStr(p, "tag", TT, C, rec, "product"); fixStr(p, "desc", TT, C, rec, "product"); if (Array.isArray(p.feats)) p.feats = fixArr(p.feats, TT, C, rec, "feat"); if (Array.isArray(p.chips)) p.chips = fixArr(p.chips, TT, C, rec, "chip"); });
      ["quality", "targets", "stats", "usage", "tech", "history", "story", "diff", "spotlight"].forEach(function (k) { var o = Mo[k]; if (!o || typeof o !== "object") return; ["title", "sub", "statement", "lead", "note"].forEach(function (s) { fixStr(o, s, TT, C, rec, k); }); ["items", "steps", "pillars", "points", "rows"].forEach(function (a) { if (Array.isArray(o[a])) o[a] = fixArr(o[a], TT, C, rec, k); }); });
      if (Mo.about) { fixStr(Mo.about, "lead", TT, C, rec, "about"); fixStr(Mo.about, "title", TT, C, rec, "about"); }
      if (Mo.contact) fixStr(Mo.contact, "sub", TT, C, rec, "contact", ({ en: "Contact us for quotes and product details.", zh: "歡迎洽詢報價與產品資料。", es: "Contáctenos para cotizaciones y detalles del producto." })[String(lang).slice(0, 2)] || "");
      if (Mo.ingr && typeof Mo.ingr === "object") { fixStr(Mo.ingr, "note", TT, C, rec, "ingr"); if (Array.isArray(Mo.ingr.groups)) Mo.ingr.groups.forEach(function (g) { if (g && Array.isArray(g.items)) g.items = fixArr(g.items, TT, C, rec, "ingr"); }); }
      /* 売れる理由（Why It Sells / Reasons to Stock）：外した趣旨の項目・説明が空の枠を、項目ごと外す（No.654）・見出しの件数（No.638） */
      var WP = Mo.v85 && Mo.v85.plan;
      if (V.on.why && WP && Array.isArray(WP.items)) {
        var before = WP.items.length;
        WP.items = fixArr(WP.items.filter(Boolean), TT, C, rec, "why");
        /* 説明の無い枠のうち、照合で外した文と同じ見出し（外した強み）の枠は残さない（H「Additive-free」が 02 に空のまま） */
        var dropT = {}; dropsOf(TT).forEach(function (d) { dropT[NF(d.txt).toLowerCase().replace(/[.\s]+$/, "")] = 1; });
        WP.items = WP.items.filter(function (it) { var t = String((it && it.t) || "").trim(), d = String((it && it.d) || "").trim(); if (!t || (!d && dropT[NF(t).toLowerCase().replace(/[.\s]+$/, "")])) { rec.push({ where: "why", txt: t || "(空の枠)", why: "v103:説明の無い枠（外した強みの枠）は、資料に残しません" }); return false; } return true; });
        info.why = { before: before, after: WP.items.length };
        if (WP.title) { var nt = fixCount(WP.title, WP.items.length); if (nt != null) { info.count = { a: WP.title, b: nt }; WP.title = nt; } }
      }
      ["quality", "targets", "stats", "usage", "tech", "story"].forEach(function (k) { var o = Mo[k]; if (!o || !o.title) return; var arr = o.items || o.steps || o.pillars; if (!Array.isArray(arr)) return; var nt = fixCount(o.title, arr.length); if (nt != null) { (info.counts = info.counts || []).push({ a: o.title, b: nt }); o.title = nt; } });
      /* アレルゲン（No.543・657）：登録にあれば、成分・仕様の表に必ず1行（AI の答えの有無に左右されない） */
      if (V.on.allergen) {
        var al = algOf(TT);
        if (al) {
          var inTbl = [].concat(Mo.specsList || []).some(function (sp) { return (sp && sp.rows || []).some(function (r) { return Array.isArray(r) && ALW.test(String(r[0] || "") + " " + String(r[1] || "")); }); });
          var inIngr = !!(Mo.ingr && JSON.stringify(Mo.ingr).match(ALW));
          if (!inTbl && !inIngr) {
            if (al.en) {
              if (!Array.isArray(Mo.specsList)) Mo.specsList = [];
              if (!Mo.specsList.length) Mo.specsList.push({ idx: 0, title: "Ingredients & Specifications", eb: "", sub: "", ph: (Mo.photos && Mo.photos.hero) || "", hdr: ["Item", "Details · Notes"], rows: [] });
              Mo.specsList[0].rows = (Mo.specsList[0].rows || []).concat([["Allergen", al.en]]);
              info.allergen = { add: al.en };
            } else info.allergen = { noTr: al.ja.join("・") };
          } else info.allergen = { have: inTbl ? "table" : "ingr" };
        }
      }
      if (rec.length) { cnt("model", rec.length); lg({ k: "model", d: rec.slice(0, 10).map(function (x) { return x.where + "｜" + String(x.txt).slice(0, 50) + "｜" + String(x.why).slice(4, 40); }) }); }
    } catch (e) { err("model", e); }
    V.lastModel = { at: Date.now(), uid: String((TT && TT.uid) || ""), lang: lang, rec: rec.map(function (x) { return { where: x.where, txt: String(x.txt).slice(0, 120), why: String(x.why).replace(/^v103:/, "") }; }), why: info.why || null, count: info.count || null, counts: info.counts || null, allergen: info.allergen || null };
    return info;
  }
  V.fixModel = fixModel;
  if (fn("dk3Model") && !W.dk3Model.__v103doc) {
    var oMD = W.dk3Model;
    var gMD = function (lang, plan, data, ph, deck, src, T) {
      var Mo = oMD.apply(this, arguments);
      try { if (Mo && lang && !/^ja/.test(String(lang))) { fixModel(Mo, lang, data, T || curT()); if (deck && Mo.v85) deck.v85 = Mo.v85; } } catch (e) { err("modelW", e); }
      return Mo;
    };
    gMD.__v103doc = 1; W.dk3Model = gMD;
  }

  /* ══════════ 資料③：組み上がった資料の全部の文字（安全網）：同じ趣旨・原産地・見出しの件数 ══════════ */
  function paraTxt(p) { return (p.r || []).filter(function (r) { return r && typeof r.t === "string"; }).map(function (r) { return r.t; }).join(""); }
  /* No.618（E「Master carton: 50 pcs」）：外装（カートン）の入数が登録に無い・「わからない」なのに、1箱の中身（商品名の「50枚入り」など）を
     外装の入数として書いた行は、数字を出さずに「To be confirmed」にする（ヒアリングの AI が入数を外装の欄に入れた形＝No.653 の経路も、資料ではふさぐ） */
  var CTN_RE = /\b(Master|Outer|Export|Shipping)\s+cartons?\s*(?:\([^)]*\))?\s*[:：|｜]\s*(\d[\d,]*)\s*([A-Za-z]+)?/i;
  function ctnBad(s, T) {
    var m = NF(s).match(CTN_RE); if (!m) return null;
    var n = m[2].replace(/,/g, ""), t = prodsOf(T)[0] || {}, ctn = NF(t.ctn || "");
    var marked = /外装|外箱|カートン|ケース|段ボール|carton|case|ctn/i.test(ctn);
    if (marked && ctn.replace(/,/g, "").indexOf(n) >= 0 && !isUnk(ctn)) return null; // 登録の外装の入数どおり
    var inName = new RegExp("(?:^|[^0-9])" + n + "\\s*(?:枚|個|本|袋|pcs|pieces|sheets|masks)").test(NF((t.item || "") + " " + (t.itemEn || "")));
    if (!ctn || isUnk(ctn) || (!marked && inName) || (!marked && ctn.replace(/,/g, "").indexOf(n) >= 0)) return m;
    return null;
  }
  V.ctnBad = ctnBad;
  function sweepDeck(deck, T) {
    var log = [];
    if (!deck || !Array.isArray(deck.slides) || /^ja/.test(String(deck.lang || ""))) return log;
    var TT = T || curT(); if (!TT) return log;
    var C = ctxOf(TT, false); C.ingrChk = false;
    deck.slides.forEach(function (S, si) {
      var tbl = /^(?:specs|ingr|pack|pricing|glance|markets)/.test(String(S.kind || ""));
      (S.els || []).forEach(function (e) {
        if (!e || e.k !== "text" || !Array.isArray(e.ps) || e.name === "foot" || e.name === "pno") return;
        var ch = false;
        e.ps.forEach(function (p) {
          var rs = (p.r || []).filter(function (r) { return r && typeof r.t === "string"; });
          if (!rs.length) return;
          var full = rs.map(function (r) { return r.t; }).join("");
          if (!full.trim() || /^\s*(?:DRAFT|\[Missing)/.test(full)) return;
          var cb = V.on.ctn !== false ? ctnBad(full, TT) : null;
          if (cb && !/to be confirmed/i.test(full)) {
            var nt = full.replace(CTN_RE, function (m0, a) { return a + " carton: To be confirmed"; });
            rs[0].t = nt; for (var j = 1; j < rs.length; j++) rs[j].t = "";
            log.push({ si: si + 1, kind: S.kind, a: full.slice(0, 90), b: nt.slice(0, 90), why: "外装（カートン）の入数が登録に無い（または「わからない」）ため、「" + cb[0].trim() + "」（1箱の中身の数）を外装の入数として書きません" });
            ch = true; return;
          }
          var short = full.length <= 70 && !/[.!?。]\s+\S/.test(full);
          var f = fixText(full, TT, Object.assign({}, C, { table: tbl && short }));
          if (!f.hits.length || f.t === full) return;
          rs[0].t = f.t; for (var i = 1; i < rs.length; i++) rs[i].t = "";
          log.push({ si: si + 1, kind: S.kind, a: full.slice(0, 90), b: f.t.slice(0, 90), why: f.hits[0].why.replace(/^v103:/, "") }); ch = true;
        });
        if (ch) { try { delete e.mh; } catch (z) { /* 無視 */ } }
      });
      if (typeof S.notes === "string" && S.notes) { var fn2 = fixText(S.notes, TT, C); if (fn2.hits.length) S.notes = fn2.t; }
      /* 見出しの件数（No.638）：売れる理由のページの番号（01・02…）の数と見出しの数を合わせる */
      try {
        var nums = 0, heads = [];
        (S.els || []).forEach(function (e) { if (!e || e.k !== "text" || !Array.isArray(e.ps)) return; e.ps.forEach(function (p) { var t = paraTxt(p).trim(); if (/^0?\d$/.test(t) && e.name !== "pno") nums++; else if (NUM_RE.test(t) && t.length < 90) heads.push(p); }); });
        if (nums >= 1 && heads.length) heads.forEach(function (p) { var t = paraTxt(p), nt = fixCount(t, nums); if (nt != null && nt !== t) { var rs = (p.r || []).filter(function (r) { return r && typeof r.t === "string"; }); rs[0].t = nt; for (var i = 1; i < rs.length; i++) rs[i].t = ""; log.push({ si: si + 1, kind: S.kind, a: t, b: nt, why: "見出しの件数を、載せた件数（" + nums + "件）に合わせました" }); } });
      } catch (e) { err("count", e); }
    });
    deck.v103doc = log;
    if (log.length) { cnt("sweep", log.length); lg({ k: "sweep", n: log.length, ex: log.slice(0, 10) }); }
    return log;
  }
  V.sweepDeck = sweepDeck;
  if (fn("dk3Assemble") && !W.dk3Assemble.__v103doc) {
    var oAS = W.dk3Assemble;
    var gAS = async function (lang, opts) {
      var deck = await oAS.apply(this, arguments);
      try { if (deck && deck.slides && deck.lang && !/^ja/.test(deck.lang)) sweepDeck(deck, (opts && opts.T) || curT()); } catch (e) { err("sweepW", e); }
      return deck;
    };
    gAS.__v103doc = 1; W.dk3Assemble = gAS;
  }
  if (fn("v85dkOneDeck") && !W.v85dkOneDeck.__v103doc) {
    var oOD = W.v85dkOneDeck;
    var gOD = function () {
      var r = oOD.apply(this, arguments);
      var fin = function (one) { try { if (one && Array.isArray(one.slides) && one.lang && !/^ja/.test(one.lang)) sweepDeck(one, curT()); } catch (e) { err("one", e); } return one; };
      return (r && typeof r.then === "function") ? r.then(fin) : fin(r);
    };
    gOD.__v103doc = 1; W.v85dkOneDeck = gOD;
  }
  /* 最終チェックの欄（dk3Check）に、外した理由を利用者に分かる形で出す */
  if (fn("dk3Check") && !W.dk3Check.__v103doc) {
    var oCK = W.dk3Check;
    var gCK = function (deck) {
      var r = oCK.apply(this, arguments);
      var fin = function (c) {
        try {
          if (!c || !Array.isArray(c.ok)) return c;
          var L = (deck && deck.v103doc) || [], LM = V.lastModel && Date.now() - V.lastModel.at < 600000 ? V.lastModel : null;
          var recs = (LM ? LM.rec : []).concat(L.filter(function (x) { return !/件数/.test(x.why); }).map(function (x) { return { txt: x.a, why: x.why }; }));
          var sg = recs.filter(function (x) { return /同じ趣旨/.test(x.why); }).length;
          var og = recs.filter(function (x) { return /原産/.test(x.why); }).length;
          var ot = recs.filter(function (x) { return /サンプル|リードタイム|成分|約束|外装/.test(x.why); }).length;
          var em = recs.filter(function (x) { return /空の|説明の無い枠/.test(x.why); }).length;
          var push = function (s) { if (c.ok.indexOf(s) < 0) c.ok.push(s); };
          if (sg) push("根拠確認で外した主張と同じ趣旨の文（言い換え）を、ほかのページからも外しました（" + sg + "件）。外した主張は資料のどこにも、バイヤー向けの文面にも入れません");
          if (og) push("原産国・製造国が未登録のため、原産地を言い切る言い方を外しました（" + og + "件。会社の所在地・積出港の言い方は残しています）");
          if (ot) push("登録に無い事実（サンプルの可否・納期・登録に無い成分・外装の入数）を言い切る文を外しました（" + ot + "件）");
          if (em) push("「売れる理由」から、説明の無い枠（外した強みの枠）を取り除きました（" + em + "件）");
          if (LM && LM.count) push("「売れる理由」の見出しの件数を、載せた件数に合わせました：「" + LM.count.a + "」→「" + LM.count.b + "」");
          L.filter(function (x) { return /件数/.test(x.why); }).forEach(function (x) { push("見出しの件数を載せた件数に合わせました：「" + x.a + "」→「" + x.b + "」"); });
          if (LM && LM.allergen && LM.allergen.add) push("アレルゲン（登録：" + algOf(curT()).ja.join("・") + "）を、成分・仕様の表に入れました（生成の答えに左右されず毎回載せます）：Allergen｜" + LM.allergen.add);
          if (LM && LM.allergen && LM.allergen.noTr && Array.isArray(c.warn)) c.warn.push({ k: "v103alg", t: "登録のアレルゲン（" + LM.allergen.noTr + "）を英語にできず、資料の表に入れていません。商品情報のアレルゲンを確かめてください" });
        } catch (e) { err("check", e); }
        return c;
      };
      return (r && typeof r.then === "function") ? r.then(fin) : fin(r);
    };
    gCK.__v103doc = 1; W.dk3Check = gCK;
  }

  /* ══════════ 文面（No.652）：AI バイヤー開拓の文面（初回・フォロー）・DM・返信・見積の文面にも同じ一覧を当てる ══════════ */
  /* 前の層（22.01 の原産地の外し）が残した言葉のつなぎ（「is and naturally brewed」「barrels(Organic JAS)」）を整える。英字の文だけ・何度かけても同じ */
  function tidy(s) {
    if (typeof s !== "string" || !/[A-Za-z]/.test(s)) return s;
    return s.replace(/\b(is|are|was|were)\s+(?:and|but)\s+/g, "$1 ").replace(/([a-z])\((?=[A-Za-z])/g, "$1 (");
  }
  V.tidy = tidy;
  function fixMsg(m, hint, T) {
    if (!m || typeof m.body !== "string" || m.v101typed || !V.on.msg) return false;
    var TT = T || curT(); if (!TT) return false;
    var C = ctxOf(TT, true);
    var r = fixText(m.body, TT, C), r2 = fixText(String(m.subj || ""), TT, Object.assign({}, C, { table: false }));
    var ch = false;
    if (r.hits.length && r.t.trim()) { m.body = r.t; ch = true; }
    var td = tidy(m.body); if (td !== m.body) { m.body = td; ch = true; }
    if (r2.hits.length) {
      var sj = r2.t.trim();
      /* 件名は空にしない：「○○ with △△」「○○｜△△」の当たった部分だけを外す（全部当たるなら商品名） */
      if (!sj) { var segs = String(m.subj || "").split(/\s+(?:with|featuring|for|and)\s+|\s*[|｜:：–—]\s*|\s+-\s+/); var keep = segs.filter(function (z) { return z.trim() && !fixText(z, TT, C).hits.length; }); sj = keep.join(" ｜ ").trim(); if (!sj) { var t0 = prodsOf(TT)[0] || {}; sj = /[ぁ-ゖァ-ヺ]/.test(String(m.subj || "")) ? String(t0.item || "") : String(t0.itemEn || t0.item || ""); /* かなのある件名（日本語の文面）だけ日本語の商品名。中国語の文面は英語の商品名 */ } }
      if (sj && sj !== m.subj) { m.subj = sj; ch = true; }
    }
    var hs = r.hits.concat(r2.hits);
    if (hs.length) { var old = Array.isArray(m.v103x) ? m.v103x : []; m.v103x = old.concat(hs.map(function (h) { return { k: h.k, m: h.m, why: String(h.why).replace(/^v103:/, "") }; })).filter(function (x, i, a) { return a.findIndex(function (y) { return y.k === x.k && y.m === x.m; }) === i; }).slice(0, 20); cnt("msg", hs.length); lg({ k: "msg", d: hs.slice(0, 6).map(function (h) { return h.k + "｜" + h.m; }) }); }
    return ch;
  }
  V.fixMsg = fixMsg;
  if (fn("v79obFinish") && !W.v79obFinish.__v103doc) {
    var oOF = W.v79obFinish;
    var gOF = function (L, run) {
      var r = oOF.apply(this, arguments);
      try { var ap = L && L.ap; if (ap && Array.isArray(ap.seq)) { var hint = ap.lang || (run && run.lang) || ""; ap.seq.forEach(function (m) { try { fixMsg(m, hint); } catch (e) { err("msg1", e); } }); } } catch (e) { err("finish", e); }
      return r;
    };
    gOF.__v103doc = 1; W.v79obFinish = gOF;
  }
  /* ほかの文面（DM・返信の案・見積の文面）は v101unkFix を通る（取り決め）→ そこに重ねる */
  function wrapUnkFix() {
    if (!fn("v101unkFix") || W.v101unkFix.__v103doc) return;
    var oUF = W.v101unkFix;
    var gUF = function (t, hint) { var s = oUF.apply(this, arguments); try { if (typeof s === "string" && V.on.msg) { var TT = curT(); if (TT) { var f = fixText(s, TT, ctxOf(TT, true)); if (f.hits.length && f.t.trim()) { s = f.t; cnt("unkFix", f.hits.length); } s = tidy(s); } } } catch (e) { err("unkFix", e); } return s; };
    gUF.__v103doc = 1; W.v101unkFix = gUF;
  }
  wrapUnkFix();
  V.msgCheck = function (text) { try { var TT = curT(); if (!TT) return []; return fixText(text, TT, ctxOf(TT, true)).hits; } catch (e) { err("msgCheck", e); return []; } };
  /* AI への頼み（文面の段）に、外した主張の一覧を書く（頼みの文だけに頼らず、できた文面は上の突き合わせで必ず直す） */
  function exclPrompt(T) {
    var X = exclOf(T); if (!X.length) return "";
    return "■【v103excl】営業資料の根拠確認で外した主張（文面でも書かない。言い換えも書かない）\n" + X.slice(0, 12).map(function (x) { return "・" + String(x.txt).slice(0, 80) + (x.spec.length ? "（" + x.spec.map(labOf).join("・") + "）" : ""); }).join("\n");
  }
  V.exclPrompt = exclPrompt;
  if (fn("v71obCtx") && !W.v71obCtx.__v103doc) {
    var oCX = W.v71obCtx;
    var gCX = function () { var s = String(oCX.apply(this, arguments) || ""); try { var a = exclPrompt(curT()); if (a && s.indexOf("【v103excl】") < 0) s = s + "\n\n" + a; } catch (e) { err("ctx", e); } return s; };
    gCX.__v103doc = 1; W.v71obCtx = gCX;
  }

  /* ══════════ No.620：「営業資料の完成度は N%」の帯を、営業資料の画面の完成度（納品レベルチェック 21項目）と同じ数にする ══════════
     原因：xs の帯（c_photo）は現在地バーの STEP04 の％（21項目＋「営業資料を作った」の22項目）を「営業資料の完成度」と書いていた。
           資料を作ると STEP04 だけが 1項目ふえ（E 38%→41%）、営業資料の画面の「完成度 38%（8/21項目）」と食い違った。 */
  function gate() { try { var G = fn("dk3Gate") ? W.dk3Gate() : []; var n = 0, m = 0; (G || []).forEach(function (g) { if (!g || typeof g !== "object") return; m++; if (Array.isArray(g) ? g[5] : g.ok) n++; }); return m ? { n: n, m: m, pct: Math.round(n / m * 100) } : null; } catch (e) { return null; } }
  V.gate = gate;
  function fixXsWhy(s) { if (!V.on.banner || typeof s !== "string" || !/営業資料の完成度は\s*\d+%/.test(s)) return s; var g = gate(); if (!g) return s; return s.replace(/営業資料の完成度は\s*\d+%\s*(?:（[^）]*）)?\s*です/, "営業資料の完成度は " + g.pct + "%（" + g.n + "/" + g.m + "項目・営業資料の画面と同じ数え方）です"); }
  V.fixXsWhy = fixXsWhy;
  function wrapXs() {
    var XS = W.XS;
    if (!XS || typeof XS.rank !== "function" || XS.rank.__v103doc) return;
    var oRK = XS.rank;
    var gRK = function () { var R = oRK.apply(this, arguments); try { if (R && Array.isArray(R.list)) R.list.forEach(function (x) { if (x && x.m && x.m.id === "c_photo") x.why = fixXsWhy(x.why); }); } catch (e) { err("xs", e); } return R; };
    gRK.__v103doc = 1; XS.rank = gRK;
    /* 保存済みの提案（前の数のまま）も直す */
    try { var R0 = XS.rec && XS.rec(); if (R0 && Array.isArray(R0.props)) R0.props.forEach(function (p) { if (p && p.m === "c_photo" && typeof p.why === "string") p.why = fixXsWhy(p.why); }); } catch (e) { /* 無視 */ }
  }
  wrapXs();

  /* ══════════ No.657（国）：販売先国の分析（STEP02）で、同じ条件なら同じ推奨にする ══════════
     原因：販売先国の分析（ctyRun）は、押すたびに AI に「候補から3か国」を選ばせ（ctyAnalyzeAI）、その答え（top3）をそのまま推奨にしていた。
           候補の国・点数（規制・市場性・競合・拠点）・商品の登録が同じでも、AI の答えは実行ごとに変わる（UAT 第16回：STEP02 の国の選び方が実行ごとに変わった）。
           登録した進出希望国を先に選ぶ決まり（21.97）は、その後に効く＝希望国が3つ未満のときの残りと、AI の理由の文は揺れる。
     直し：AI に渡す事実（商品・HS・候補の国と点数・進出希望国）が前の分析と同じなら、前の AI の分析（推奨の3か国・理由・リスク・最初の一歩）をそのまま使う。
           同じ商品を登録し直したとき（ほかの商品で同じ事実）も同じ。事実が変わったとき（候補を足した・HS が決まった など）と、
           利用者が「もう一度分析」を押したときだけ AI にもう一度聞く。AI に聞く回数も減る。切り替え：V103DOC.on.ctyMemo */
  V.on.ctyMemo = V.on.ctyMemo !== false;
  function ctySig(rec) {
    try {
      var d = (typeof D !== "undefined" && D) || {}; // eslint-disable-line no-undef
      var T = curT() || {};
      var tg = (T.targets || []).map(String).slice().sort();
      var rr = (rec || []).map(function (r) { return [String(r.c), Math.round(+r.sc || 0)]; }).sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
      return JSON.stringify([NF(d.item || T.item || ""), NF(d.cat || T.cat || ""), NF(d.hs || T.hs || ""), tg, rr]);
    } catch (e) { return ""; }
  }
  V.ctySig = ctySig;
  function ctyMemoFind(sig) {
    var hit = null;
    try {
      var own = curT(), all = [own].concat((typeof TENS !== "undefined" && Array.isArray(TENS)) ? TENS : []); // eslint-disable-line no-undef
      all.forEach(function (t) { var m = t && t.ctySel && t.ctySel.v103memo; if (m && m.sig === sig && m.ai && (!hit || (t === own && hit.t !== own) || m.at > hit.m.at)) hit = { t: t, m: m }; });
    } catch (e) { err("ctyMemoFind", e); }
    return hit;
  }
  function wrapCty() {
    if (!fn("ctyAnalyzeAI") || W.ctyAnalyzeAI.__v103doc) return;
    var oCA = W.ctyAnalyzeAI;
    var gCA = async function (rec) {
      var sig = V.on.ctyMemo ? ctySig(rec) : "";
      var force = !!V.ctyForce; V.ctyForce = false;
      if (sig && !force) {
        var h = ctyMemoFind(sig);
        if (h) {
          var ai = JSON.parse(JSON.stringify(h.m.ai));
          var names = (rec || []).map(function (r) { return String(r.c); });
          if (Array.isArray(ai.top3) && ai.top3.every(function (c) { return names.indexOf(c) >= 0; })) {
            ai.v103memo = { at: h.m.at, from: h.t === curT() ? "self" : "other" };
            try { var s0 = W.ctyStore && W.ctyStore(); if (s0) s0.v103memo = { sig: sig, at: h.m.at, ai: JSON.parse(JSON.stringify(h.m.ai)), used: Date.now() }; } catch (e) { /* 無視 */ }
            cnt("ctyMemoHit"); lg({ k: "ctyMemo", hit: 1, top3: ai.top3 });
            return ai;
          }
        }
      }
      var r = await oCA.apply(this, arguments);
      try {
        if (sig && r && Array.isArray(r.top3) && r.top3.length) {
          var s = W.ctyStore && W.ctyStore();
          if (s) s.v103memo = { sig: sig, at: Date.now(), ai: JSON.parse(JSON.stringify(r)) };
          cnt("ctyMemoSave"); lg({ k: "ctyMemo", hit: 0, top3: r.top3, force: force });
        }
      } catch (e) { err("ctyMemoSave", e); }
      return r;
    };
    gCA.__v103doc = 1; W.ctyAnalyzeAI = gCA;
  }
  wrapCty();
  /* 「もう一度分析」：同じ条件でも AI にもう一度聞く（推奨が変わることがあります） */
  V.ctyAgain = function () { try { V.ctyForce = true; if (fn("ctyRun")) W.ctyRun(); } catch (e) { err("ctyAgain", e); } };

  V.wrapLate = function () { wrapXs(); wrapUnkFix(); wrapCty(); };
  try { setTimeout(V.wrapLate, 0); setTimeout(V.wrapLate, 2500); } catch (e) { /* 無視 */ }
})();
