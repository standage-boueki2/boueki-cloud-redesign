/* 貿易クラウドAI商社マン 22.16 nav（移動と並び）：数えの層（第25回 UAT の f・P1-メニュー／R-N8／U）
   ・f：左のメニューの項目を、その人の画面の字（字体・文字の大きさ・ゆったり／標準／コンパクト）で測り、1行に収まる段（fit）を決める。
       直す前：22.13 は「palt と幅 262px」で直したが、日本語でも「ほかの言葉の画面のための折り返し」（rd_v92all.css の
       html.rd:not([lang|="ja"]) #rdside .rd-ni span{white-space:normal}）が効いていた（<html> に lang="ja" が無い）。
       手元の Noto Sans JP では 6〜8% の余裕で1行だったが、幅の広い字（Meiryo・MS Gothic・BIZ UDGothic など）では2行に折れた。
   ・R-N8：商品一覧の「ほかの会社の商品」を、いまの商品に近い順（同じ業種 → 同じ物差し → 近い業種 → ほかの業種）に並べる順位。
   ・U：ベルの「期限切れのタスク n件」「3日以内が期限のタスク n件」をタスクの画面と同じ数え方（小さいタスクも含む taskStats）に。
   公開：window.V116NAV = { ver, __v116nav, err, n, sw, opt, on, lang, M, F, grp, rank, typeOf, taskNums }
   切り替え：V116NAV.sw=false で直す前の動き。部分は V116NAV.opt.{fit,near,more,bell,late}=false。読み込む前に window.V116NAV=false で層ごと外す。
   土台・ほかの層は書き換えない（読むだけ）。包むのは notifCalc（ベル）だけ。 */
(function () {
  "use strict";
  const W = window;
  if (W.V116NAV === false) return;
  const pre = W.V116NAV && typeof W.V116NAV === "object" ? W.V116NAV : {};
  if (pre.__v116navL) return;
  const V = (W.V116NAV = pre);
  V.__v116navL = 1;
  V.__v116nav = 1;
  V.ver = "22.16-nav";
  if (V.sw == null) V.sw = true;
  V.opt = Object.assign({ fit: false, near: true, more: true, bell: true, late: true }, V.opt || {}); // fit（メニューを1行に）は試験が通っていないので既定は外す（12/13 締切）
  V.n = V.n || {};
  V.err = V.err || "";
  const err = (w, e) => { V.err = w + ": " + ((e && e.message) || e); try { console.error("[v116nav] " + w, e); } catch (x) { /* 無視 */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  V._cnt = cnt;
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;

  /* ── 言葉（日・英・中・西） ── */
  const lang = () => { try { const s = document.getElementById("lang"); const v = (s && s.value) || "ja"; return /^en/.test(v) ? 1 : /^zh/.test(v) ? 2 : /^es/.test(v) ? 3 : 0; } catch (e) { return 0; } };
  const M = function () { const a = arguments; return a[lang()] || a[0]; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  V.lang = lang; V.M = M; V.F = F;

  /* ══════ R-N8：業種の近さ ══════
     業種（22.10 must の V110MUST_LOGIC.type）を6つの組に分け、組どうしの近さの表で並べる。
     食べる（食品・酒・サプリ・生鮮）／からだ（化粧品・医療）／暮らし（雑貨・家具・アパレル・日用品・ペット・工芸）／
     機械（工業部品・電機・車・中古機械）／農（肥料）／その他 */
  const GRP = { food: "eat", alcohol: "eat", supp: "eat", fresh: "eat", cosme: "body", med: "body", ind: "mach", elec: "mach", car: "mach", machine: "mach", goods: "life", furniture: "life", apparel: "life", daily: "life", pet: "life", craft: "life", fert: "agri", other: "other" };
  const NEI = {
    eat: ["eat", "agri", "body", "life", "mach", "other"],
    body: ["body", "eat", "life", "agri", "mach", "other"],
    life: ["life", "body", "eat", "mach", "agri", "other"],
    mach: ["mach", "life", "agri", "body", "eat", "other"],
    agri: ["agri", "eat", "mach", "life", "body", "other"],
    other: ["other", "life", "eat", "body", "mach", "agri"],
  };
  V.GRP = GRP; V.NEI = NEI;
  const grp = (ty) => GRP[(ty && (ty.type || ty.prof)) || "other"] || GRP[(ty && ty.prof) || "other"] || "other";
  V.grp = grp;
  // 業種の答えは商品の名前・分類・HS で決まるので、その3つで覚える（同じ一覧を何度も描くので）
  const TC = new Map();
  function typeOf(t) {
    if (!t) return { type: "other", prof: "other" };
    const k = [t.item || t.file || "", t.cat || "", t.hs || t.hsGuess || "", t.co || ""].join("\u0001");
    if (TC.has(k)) return TC.get(k);
    let r = null;
    try { const L = W.V110MUST_LOGIC; if (L && typeof L.type === "function") r = L.type(t); } catch (e) { r = null; }
    r = r && r.prof ? { type: r.type || r.prof, prof: r.prof } : { type: "other", prof: "other" };
    if (TC.size > 400) TC.clear();
    TC.set(k, r);
    return r;
  }
  V.typeOf = typeOf;
  V.typeReset = () => TC.clear();
  // 近さ：0＝同じ業種（細かい型まで）・1＝同じ物差し・2＝同じ組・3〜＝組の近さの表の順
  function rank(a, b) {
    const A = a && a.prof ? a : typeOf(a), B = b && b.prof ? b : typeOf(b);
    if (A.type === B.type) return 0;
    if (A.prof === B.prof) return 1;
    const ga = grp(A), gb = grp(B);
    if (ga === gb) return 2;
    const i = (NEI[ga] || NEI.other).indexOf(gb);
    return 3 + (i < 0 ? 9 : i);
  }
  V.rank = rank;
  // list（[{t, i}]）を、いまの商品 cur に近い順に（同じ近さはもとの順）
  function near(cur, list) {
    const C = typeOf(cur);
    return list.map((x, o) => ({ x, o, r: rank(C, typeOf(x.t)) })).sort((p, q) => p.r - q.r || p.o - q.o).map((p) => Object.assign({ rank: p.r }, p.x));
  }
  V.near = near;
  V.nearTxt = () => M("業種の近い順", "closest industry first", "按行业相近排序", "sector más cercano primero");

  /* ══════ U：タスクの数え方をタスクの画面とそろえる ══════ */
  const todayS = () => { try { return String(typeof TODAYS !== "undefined" ? TODAYS : "").slice(0, 10); } catch (e) { return ""; } }; // eslint-disable-line no-undef
  const addD = (s, n) => { try { if (typeof addDays === "function") return addDays(s, n); } catch (e) { /* 下で */ } const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }; // eslint-disable-line no-undef
  function taskNums() {
    let all = [];
    try { if (typeof taskStats === "function") all = (taskStats() || {}).all || []; } catch (e) { all = []; } // eslint-disable-line no-undef
    const td = todayS();
    const open = (t) => t && t.st !== "完了" && t.st !== "中止" && t.e;
    const od = all.filter((t) => open(t) && String(t.e).slice(0, 10) < td);
    const sn = all.filter((t) => open(t) && String(t.e).slice(0, 10) >= td && String(t.e).slice(0, 10) <= addD(td, 3));
    return { od, sn, td };
  }
  V.taskNums = taskNums;
  // ベル：土台は D.tasks（大きいタスクだけ）で数え、タスクの画面・今日やることは taskStats（小さいタスクも）で数える → 食品で 1件と 2件に分かれた
  function wrapBell() {
    try {
      if (typeof notifCalc !== "function" || notifCalc.__v116nav) return !!(typeof notifCalc === "function"); // eslint-disable-line no-undef
      const o = notifCalc; // eslint-disable-line no-undef
      const f = function () {
        const out = o.apply(this, arguments);
        try {
          if (!on("bell") || !Array.isArray(out) || !todayS()) return out;
          let P = {}; try { P = (notifDB() || {}).prefs || {}; } catch (e) { P = {}; } // eslint-disable-line no-undef
          if (P.task === false) return out;
          const N = taskNums();
          const fix = (pre, L, mk) => {
            const i = out.findIndex((x) => x && x.cat === "task" && String(x.key || "").indexOf(pre) === 0);
            if (!L.length) { if (i >= 0) { out.splice(i, 1); cnt("bellDrop"); } return; }
            if (i >= 0) {
              const x = out[i];
              const n0 = +((/(\d+)件/.exec(String(x.t)) || [])[1] || -1);
              if (n0 === L.length) return;
              x.t = String(x.t).replace(/\d+件/, L.length + "件");
              x.key = pre + L.length;
              if (pre === "taskod:") x.d = `「${String(L[0].n || "").slice(0, 22)}」ほか`;
              cnt("bellFix");
              return;
            }
            // 土台に無かった（大きいタスクには無く、小さいタスクにだけある）→ 土台と同じ形で足す
            const it = mk(L);
            let at = out.findIndex((x) => x && x.cat === "task");
            if (pre === "tasksn:" && at >= 0) at += 1;
            if (at < 0) { at = 0; for (let k = 0; k < out.length; k++) if (out[k] && (out[k].cat === "today" || out[k].cat === "pay")) at = k + 1; }
            out.splice(at, 0, it);
            cnt("bellAdd");
          };
          fix("taskod:", N.od, (L) => ({ cat: "task", icon: "⏰", t: `期限切れのタスク ${L.length}件`, d: `「${String(L[0].n || "").slice(0, 22)}」ほか`, act: { pg: "task" }, key: "taskod:" + L.length }));
          fix("tasksn:", N.sn, (L) => ({ cat: "task", icon: "📅", t: `3日以内が期限のタスク ${L.length}件`, d: "早めの着手がおすすめです", act: { pg: "task" }, key: "tasksn:" + L.length }));
        } catch (e) { err("bell", e); }
        return out;
      };
      Object.keys(o).forEach((k) => { try { f[k] = o[k]; } catch (e) { /* 無視 */ } });
      f.__v116nav = 1;
      notifCalc = f; // eslint-disable-line no-func-assign, no-global-assign
      cnt("bellWrap");
      return true;
    } catch (e) { err("wrapBell", e); return false; }
  }
  V.wrapBell = wrapBell;
  if (!wrapBell()) W.addEventListener("load", wrapBell, { once: true });
})();
