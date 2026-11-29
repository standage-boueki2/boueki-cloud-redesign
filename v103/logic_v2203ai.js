/* ═══ 22.03 分野 ai（2026-11-29 大森さん「AI商社マンの精度が非常に大事。最新のモデルでなければ、最新へのアップデートが可能か確かめて」）＝機能の中身 ═══
   土台・前の層は書き換えず、表（PROV・PLANS）の中身を差し替え、fetch を外側から包むだけ。切り替え：window.V103AI = false で全部外す。
   ・Claude：上位 claude-opus-5 → claude-opus-5-5（Opus 5.5・2026 年の最新の Opus。料金は $5/$25 → $4/$20 に下がる）。
            標準 claude-haiku-4-5 → V103AI_CFG.std.anthropic（推奨 claude-sonnet-5-5＝精度を優先。同期サーバーの許可の一覧〔claude-sonnet-5 の枝番として通る〕にそのまま入る）。
            Opus 5.5 は思考を止められない（thinking:disabled は 400）・effort の既定が medium・temperature は送らない（今も送っていない）・
            思考の分も max_tokens から使う＝出力が途中で切れて「3倍で頼み直し」（待ち時間が2回分）にならないよう、思考の分の余裕を足す。
            Web 検索の道具は web_search_20250305 → web_search_20260209（Opus 4.6 以降の新しい版。結果の絞り込みつき）。
   ・ChatGPT・Gemini：V103AI_CFG に最新のモデルの名前を入れる（調べた結果 tmp\qa103\ai\MODELS.md に合わせる）。
   ・前に保存した設定（管理者が選んだ古いモデルの名前）は消さない。プラン（上位・標準）の表のモデルだけを差し替える。
   ・同期サーバー経由のときは、サーバーの許可の一覧に無い名前はサーバーが管理者の選んだモデル（無ければ上位の既定）に置き換える＝止まらない。 */
/* 社ごとの切り替え（11/29 大森さん「ChatGPT と Gemini も最新モデルに切り替えて」＝3社とも入れる）。調べた結果：tmp\qa103\ai\MODELS.md
   同期サーバー経由では、許可の一覧に無い名前はサーバーが管理者の選んだモデル（無ければ上位の既定 gpt-5.6・gemini-3.8-flash）に置き換える＝止まらない。
   新しい名前を許可に足すのは、管理コンソールの「AI のモデル（11/29 最新に）」のボタン（air_conf の allow）。足すまでは今のモデルで答える */
/* 11/29 16時台（22.03.1）：Gemini 4 は本番の Gemini のキーで使えなかった（gemini-4-neon＝429「利用枠を超えた・プランと支払いを確かめて」＝有料の枠が要る／gemini-4-hydrogen＝503「需要が多い」）。
   → Gemini だけ元のモデル（上位 gemini-3.8-flash・標準 gemini-3.6-flash）に戻す。Google の AI Studio のプロジェクトに有料の枠を付けたら true に戻し、管理コンソールで許可する */
const V103AI_PROV_ON = { anthropic: true, openai: true, gemini: false };
const V103AI_CFG = {
  pro: { anthropic: "claude-opus-5-5", openai: "gpt-6.2-astra", gemini: "gemini-4-neon" },
  std: { anthropic: "claude-sonnet-5-5", openai: "gpt-6.2-sol", gemini: "gemini-4-hydrogen" },
  /* 選べる一覧の先頭に足す名前（古い名前は残す＝前の設定と同期サーバーの許可の一覧が使えるように） */
  add: { anthropic: ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"], openai: ["gpt-6.2-astra", "gpt-6.2-sol", "gpt-6.1-terra", "gpt-6-luna"], gemini: ["gemini-4-neon", "gemini-4-hydrogen", "gemini-4-carbon"] },
  def: { anthropic: "claude-opus-5-5", openai: "gpt-6.2-sol", gemini: "gemini-4-hydrogen" },
  /* 廃止・削除済みの名前は選べる一覧から外す（どの社の切り替えでも外す）：gemini-2.5-flash＝2026-12-01 から自動で 3.5 Flash-Lite へ／sonar-reasoning＝2025-12-15 削除 */
  drop: { gemini: ["gemini-2.5-flash"], perplexity: ["sonar-reasoning"] },
  /* ChatGPT の GPT-6.x：reasoning_effort（6.2 は none を断る＝minimal も low に）と思考の分の余裕。アプリの元の決まりは gpt-5 だけを思考のモデルとみなす */
  oaEffort: { "gpt-6.2-astra": "medium" }, oaRoom: 8000,
  /* Gemini 4：思考は切れない。thinkingLevel を明示（既定 high は遅い）。temperature などは送らない */
  gmLevel: { "gemini-4-neon": "medium", "gemini-4-hydrogen": "low", "gemini-4-carbon": "medium" },
  /* Claude の思考の量（effort）と、思考の分の max_tokens の余裕 */
  effort: { "claude-opus-5-5": { big: "high", small: "medium" }, "claude-sonnet-5-5": { big: "medium", small: "medium" }, "claude-haiku-5-5": { big: "medium", small: "low" } },
  room: { low: 1500, medium: 4000, high: 8000 },
  bigTok: 1500,
  webTool: { type: "web_search_20260209", name: "web_search", max_uses: 5 },
  /* 11/29 17時台（22.03.3）：新しい版 20260209 は Claude がコード実行の中から検索を呼び、同じ検索を2回するなどで1回の答えの上限（max_uses 5）を使い切り、
     規制の追加調査で「検索の利用回数の上限に達し、確認できたのは1件だけ」と答えた（再現：古い版＝検索2回・17秒・税関の公式 PDF まで／新しい版＝検索5回・34秒）。
     → どのモデルでも替えない（直接の経路と同じ web_search_20250305 のまま）。新しい版に戻すときは下の正規表現を元に戻し、max_uses も見直す。控え tmp\qa103\ai\search_cap_1129 */
  webToolModels: /^$/   /* 元：/^claude-(opus-(4-[6-9]|5)|sonnet-(4-6|5)|fable|mythos)/ */
};
const V103AI = { on: true, n: { body: 0, effort: 0, tool: 0, err: 0 }, last: null, before: null };
window.V103AI_CFG = V103AI_CFG;
window.V103AI_STATE = V103AI;
function v103aiOn() { try { return window.V103AI !== false; } catch (e) { return true; } }
function v103aiApplyTables() {
  if (!v103aiOn()) return false;
  try {
    if (typeof PLANS === "undefined" || typeof PROV === "undefined") return false;
    if (!V103AI.before) V103AI.before = { pro: Object.assign({}, PLANS.pro && PLANS.pro.models), std: Object.assign({}, PLANS.std && PLANS.std.models), def: {} };
    ["pro", "std"].forEach((t) => {
      const m = V103AI_CFG[t] || {};
      Object.keys(m).forEach((p) => { if (V103AI_PROV_ON[p] && PLANS[t] && PLANS[t].models && m[p]) PLANS[t].models[p] = m[p]; });
    });
    Object.keys(V103AI_CFG.drop).forEach((p) => {
      if (PROV[p] && Array.isArray(PROV[p].models)) PROV[p].models = PROV[p].models.filter((x) => V103AI_CFG.drop[p].indexOf(x) < 0 || x === PROV[p].def);
    });
    Object.keys(V103AI_CFG.add).forEach((p) => {
      if (!V103AI_PROV_ON[p]) return;
      if (!PROV[p] || !Array.isArray(PROV[p].models)) return;
      if (!(p in V103AI.before.def)) V103AI.before.def[p] = PROV[p].def;
      const add = V103AI_CFG.add[p].filter((x) => PROV[p].models.indexOf(x) < 0);
      if (add.length) PROV[p].models = add.concat(PROV[p].models);
      if (V103AI_CFG.def[p]) PROV[p].def = V103AI_CFG.def[p];
    });
    return true;
  } catch (e) { V103AI.n.err++; return false; }
}
v103aiApplyTables();
/* 外す（V103AI=false にしてから呼ぶと、表を前に戻す） */
function v103aiRevert() {
  try {
    const b = V103AI.before; if (!b) return;
    ["pro", "std"].forEach((t) => { if (PLANS[t] && PLANS[t].models) Object.assign(PLANS[t].models, b[t]); });
    Object.keys(b.def).forEach((p) => { if (PROV[p]) { PROV[p].def = b.def[p]; PROV[p].models = PROV[p].models.filter((x) => (V103AI_CFG.add[p] || []).indexOf(x) < 0 || x === b.def[p]); } });
  } catch (e) { V103AI.n.err++; }
}
window.v103aiRevert = v103aiRevert;
/* Claude の依頼の中身を、新しいモデルの作法に合わせる（直接でも、同期サーバー経由でも同じ中身が送られる） */
function v103aiFixAnth(b) {
  if (!b || typeof b !== "object") return false;
  const model = String(b.model || "");
  const E = V103AI_CFG.effort[model];
  let ch = false;
  if (E) {
    const mt = +b.max_tokens || 0;
    const oc = (b.output_config && typeof b.output_config === "object") ? b.output_config : null;
    if (!oc || !oc.effort) {
      const ef = mt >= V103AI_CFG.bigTok ? E.big : E.small;
      b.output_config = Object.assign({}, oc || {}, { effort: ef });
      if (!b.__v103room) { b.max_tokens = Math.min(16000, Math.max(mt, 700) + (V103AI_CFG.room[ef] || 0)); }
      V103AI.n.effort++; ch = true;
    }
    /* 思考を止める・予算の指定・temperature は新しいモデルでは 400＝あれば外す */
    if (b.thinking && (b.thinking.type === "disabled" || b.thinking.type === "enabled")) { delete b.thinking; ch = true; }
    ["temperature", "top_p", "top_k"].forEach((k) => { if (k in b) { delete b[k]; ch = true; } });
  }
  /* Web 検索の道具は、付いているときだけ新しい版へ（付けるかどうかは 21.92 の層 r10w が決める。ここでは足さない） */
  if (V103AI_CFG.webToolModels.test(model) && Array.isArray(b.tools)) {
    b.tools.forEach((t, i) => { if (t && t.type === "web_search_20250305") { b.tools[i] = Object.assign({}, t, { type: V103AI_CFG.webTool.type }); V103AI.n.tool++; ch = true; } });
  }
  return ch;
}
/* ChatGPT（GPT-6.x）：Chat Completions のまま（アプリは OpenAI で道具を使っていない）。思考のモデルとして effort と余裕を付け、6.2 が断る none・minimal を low に */
function v103aiFixOA(b) {
  if (!b || typeof b !== "object") return false;
  const m = String(b.model || "");
  if (!/^gpt-6/.test(m)) return false;
  let ch = false;
  /* アプリの元の決まりは gpt-6 に reasoning_effort を付けない＝付いていれば、この層が付けた後（2回目は余裕を足さない） */
  if (!b.reasoning_effort) {
    b.reasoning_effort = V103AI_CFG.oaEffort[m] || "low";
    const mt = b.max_completion_tokens != null ? b.max_completion_tokens : b.max_tokens;
    b.max_completion_tokens = Math.min(16000, (+mt || 900) + V103AI_CFG.oaRoom); delete b.max_tokens; ch = true;
  } else if ((b.reasoning_effort === "none" || b.reasoning_effort === "minimal") && /^gpt-6\.2/.test(m)) { b.reasoning_effort = "low"; ch = true; }
  ["temperature", "top_p", "logprobs", "top_logprobs"].forEach((k) => { if (k in b) { delete b[k]; ch = true; } });
  return ch;
}
/* Gemini 4：thinkingLevel を明示し、temperature などを外す（思考の分の余裕はアプリの元の決まりで +8000 が付く） */
function v103aiFixGM(b, url) {
  if (!b || typeof b !== "object") return false;
  const mm = /\/models\/([^:?#/]+)/.exec(String(url || "")); const m = mm ? decodeURIComponent(mm[1]) : "";
  if (!/^gemini-4/.test(m)) return false;
  const g = b.generationConfig = (b.generationConfig && typeof b.generationConfig === "object") ? b.generationConfig : {};
  let ch = false;
  ["temperature", "topP", "topK", "top_p", "top_k"].forEach((k) => { if (k in g) { delete g[k]; ch = true; } });
  const tc = g.thinkingConfig = (g.thinkingConfig && typeof g.thinkingConfig === "object") ? g.thinkingConfig : {};
  if (!tc.thinkingLevel || tc.thinkingLevel === "minimal") { tc.thinkingLevel = V103AI_CFG.gmLevel[m] || "low"; ch = true; }
  if ("thinkingBudget" in tc) { delete tc.thinkingBudget; ch = true; }
  return ch;
}
/* 同期サーバー経由（本番の既定）：21.92 の層が Web 検索の道具を付けた後の中身がここを通る＝道具の版をここで新しくする。
   新しい版を断られたとき（400・道具の名前を含む）は、前の版で1回だけ送り直す */
if (typeof v63aRelay === "function") {
  const __rl103ai = v63aRelay;
  v63aRelay = async function (url, init) { // eslint-disable-line no-global-assign
    let init2 = init, changed = false, raw = "";
    try {
      const U = String(url || "");
      if (v103aiOn() && init && typeof init.body === "string" && init.body.charAt(0) === "{") {
        raw = init.body;
        const b = JSON.parse(raw);
        const ok = /api\.anthropic\.com/.test(U) ? v103aiFixAnth(b) : /api\.openai\.com/.test(U) ? v103aiFixOA(b) : /generativelanguage\.googleapis\.com/.test(U) ? v103aiFixGM(b, U) : false;
        if (ok) { changed = true; init2 = Object.assign({}, init, { body: JSON.stringify(b) }); }
      }
    } catch (e) { V103AI.n.err++; }
    const r = await __rl103ai.call(this, url, init2);
    try {
      if (changed && r && r.status === 400 && /web_search_20260209/.test(init2.body)) {
        let t = ""; try { t = await r.clone().text(); } catch (e) { /* 無視 */ }
        if (/web_?search|tool/i.test(t)) {
          V103AI.n.toolBack = (V103AI.n.toolBack || 0) + 1; V103AI_CFG.webToolModels = /^$/;
          const b0 = JSON.parse(raw); v103aiFixAnth(b0);
          return __rl103ai.call(this, url, Object.assign({}, init, { body: JSON.stringify(b0) }));
        }
      }
    } catch (e) { V103AI.n.err++; }
    return r;
  };
}
(function () {
  try {
    if (typeof window.fetch !== "function" || window.fetch.__v103ai) return;
    const of = window.fetch;
    const W = function (u, init) {
      try {
        if (v103aiOn()) {
          const url = String((u && u.url) || u || "");
          const isA = /api\.anthropic\.com\/v1\/messages/.test(url), isO = /api\.openai\.com\//.test(url), isG = /generativelanguage\.googleapis\.com\//.test(url);
          if ((isA || isO || isG) && init && typeof init.body === "string" && init.body.charAt(0) === "{") {
            const b = JSON.parse(init.body);
            if (isA ? v103aiFixAnth(b) : isO ? v103aiFixOA(b) : v103aiFixGM(b, url)) {
              V103AI.n.body++; V103AI.last = { model: b.model, effort: b.output_config && b.output_config.effort, max: b.max_tokens, tool: (b.tools || []).map((t) => t && t.type).join(",") };
              init = Object.assign({}, init, { body: JSON.stringify(b) });
            }
          }
        }
      } catch (e) { V103AI.n.err++; }
      return of.call(this, u, init);
    };
    Object.keys(of).forEach((k) => { try { W[k] = of[k]; } catch (e) { /* 無視 */ } });
    W.__v103ai = 1;
    window.fetch = W;
  } catch (e) { V103AI.n.err++; }
})();
/* 管理者の「AI エンジンの設定」で、選べる一覧が新しい名前を先頭に出すよう、描き直しのたびに表を当て直す（別の層が表を戻しても） */
if (typeof render === "function") {
  const __r103ai = render;
  render = function () { try { v103aiApplyTables(); } catch (e) { /* 無視 */ } return __r103ai.apply(this, arguments); };
}
/* llmAsk：GPT-6.x・Gemini 4・Opus 5.5 は思考を止められず、答えが遅くなることがある＝待ち時間の上限を、呼ぶ側が決めていないときだけ延ばす。
   11/29 22.03.2：一律 60 秒にしたら、Gemini が混んでいる（503・時間切れ）とき、ほかの AI に回るまで 60 秒待つようになった（本番で 73 秒）。
   → 社ごとに：新しいモデルに替えた社だけ 60 秒。モデルを替えていない社（Gemini を戻している間）は元のまま（Claude 45 秒・ほか 25 秒） */
function v103aiTimeoutFor(opts) {
  opts = opts || {};
  let prov = opts.prov;
  if (!prov && typeof llmRoute === "function") {
    try {
      const wantWeb = !!(opts.forceWeb || ((typeof WEBON !== "undefined" && WEBON && (typeof webPerm !== "function" || webPerm())) && !opts.noWeb));
      const RT = llmRoute({ att: opts.att, needWeb: wantWeb && !opts.noWeb, task: opts.task, model: opts.model, planTier: opts.planTier });
      prov = RT && RT.prov;
    } catch (e) { prov = ""; }
  }
  return (prov && V103AI_PROV_ON[prov]) ? 60000 : 0;
}
window.v103aiTimeoutFor = v103aiTimeoutFor;
if (typeof llmAsk === "function") {
  const __la103ai = llmAsk;
  llmAsk = function (q, maxTok, opts) { // eslint-disable-line no-global-assign
    try { if (v103aiOn() && !(opts && opts.timeout)) { const T = v103aiTimeoutFor(opts); if (T) opts = Object.assign({}, opts || {}, { timeout: T }); } } catch (e) { V103AI.n.err++; }
    return __la103ai.call(this, q, maxTok, opts);
  };
}
/* ── 管理コンソール：同期サーバーの許可の一覧に、新しいモデルの名前を足すボタン（air_conf の allow。今ある許可は残して足す） ── */
function v103aiWant() {
  const W = {};
  ["anthropic", "openai", "gemini"].forEach((p) => {
    if (!V103AI_PROV_ON[p]) return;
    const L = [V103AI_CFG.pro[p], V103AI_CFG.std[p], V103AI_CFG.def[p]].concat(V103AI_CFG.add[p] || []).filter(Boolean);
    W[p] = L.filter((x, i) => L.indexOf(x) === i);
  });
  return W;
}
/* サーバーの決まり（v229AirModelOk_）と同じ：同じ名前、または「名前-数字…」の枝番なら通る */
function v103aiOk(m, L) { m = String(m || ""); return (L || []).some((x) => x && (m === x || (m.indexOf(x + "-") === 0 && /^\d/.test(m.slice(x.length + 1))))); }
const V103AI_SRV_DEF = { openai: ["gpt-5.6", "gpt-5.6-terra", "gpt-5.6-luna", "gpt-5.4-mini"], gemini: ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-2.5-flash"], anthropic: ["claude-opus-5", "claude-sonnet-5", "claude-haiku-4-5"] };
function v103aiMissing() {
  let R = V103AI.adm || null;
  try { if (!R && typeof V63A !== "undefined" && V63A.adm) R = V63A.adm; } catch (e) { /* 無視 */ }
  const C = (R && R.conf) || {}, AD = (R && R.allowDef) || V103AI_SRV_DEF;
  const W = v103aiWant(), miss = {};
  Object.keys(W).forEach((p) => {
    const L = [].concat(AD[p] || [], (C.allow && C.allow[p]) || [], (C.models && C.models[p]) ? [C.models[p]] : []);
    const m = W[p].filter((x) => !v103aiOk(x, L)); if (m.length) miss[p] = m;
  });
  return { miss, known: !!R };
}
window.v103aiMissing = v103aiMissing;
function v103aiCardSec() {
  const E = (x) => String(x == null ? "" : x).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NM = { anthropic: "Claude", openai: "ChatGPT", gemini: "Gemini" };
  const M = v103aiMissing(), keys = Object.keys(M.miss);
  const rows = ["anthropic", "openai", "gemini"].filter((p) => V103AI_PROV_ON[p]).map((p) => `<li><b>${NM[p]}</b>：上位 ${E(V103AI_CFG.pro[p])}／標準 ${E(V103AI_CFG.std[p])} ${M.miss[p] ? `<span class="p lo" style="font-size:10.5px">サーバー未許可 ${M.miss[p].length}</span>` : `<span class="p on" style="font-size:10.5px">使えます</span>`}</li>`).join("");
  const gmNote = V103AI_PROV_ON.gemini ? "" : `<li><b>Gemini</b>：今のモデルのまま（Gemini 4 は Google の有料の枠が要る） <span class="p lo" style="font-size:10.5px">未切り替え</span></li>`;
  return `<div id="v103aiSec" style="margin-top:10px;padding:10px 12px;border:1px solid var(--line,#e3e6ea);border-radius:10px" data-noi18n data-ai18n-skip>
<div style="font-weight:700;font-size:13px">AI のモデル（11/29 最新に）</div>
<ul style="margin:6px 0 0 18px;padding:0;font-size:12px;line-height:1.7">${rows}${gmNote}</ul>
${keys.length ? `<p class="nn" style="margin:6px 0 0;font-size:12px">未許可のモデルは、許可するまで今のモデルで答えます。</p><button type="button" class="btn" data-v103aiallow style="margin-top:6px">新しいモデルを許可する</button>` : `<p class="nn" style="margin:6px 0 0;font-size:12px">新しいモデルは同期サーバーで使えます。</p>`}
</div>`;
}
window.v103aiCardSec = v103aiCardSec;
async function v103aiAllow() {
  if (typeof v63aCall !== "function") return { ok: false, msg: "管理コンソールの AI の設定が読めません" };
  const r0 = await v63aCall("air_get");
  if (!r0 || r0.ok === false) return r0 || { ok: false, msg: "同期サーバーにつながりませんでした" };
  V103AI.adm = r0;
  const C = r0.conf || {}, cur = (C.allow && typeof C.allow === "object") ? C.allow : {}, W = v103aiWant(), AL = {};
  ["openai", "gemini", "anthropic", "perplexity"].forEach((p) => {
    const L = [].concat(Array.isArray(cur[p]) ? cur[p] : [], W[p] || []).map(String);
    const u = L.filter((x, i) => x && L.indexOf(x) === i).slice(0, 20); if (u.length) AL[p] = u;
  });
  const r = await v63aCall("air_conf", { allow: AL });
  if (r && r.ok !== false) { V103AI.allowAt = Date.now(); V103AI.allowSent = AL; try { const r2 = await v63aCall("air_get"); if (r2 && r2.ok) V103AI.adm = r2; } catch (e) { /* 無視 */ } }
  return r;
}
window.v103aiAllow = v103aiAllow;
if (typeof v63aCardHtml === "function") {
  const __ch103ai = v63aCardHtml;
  v63aCardHtml = function () { // eslint-disable-line no-global-assign
    let h = __ch103ai.apply(this, arguments);
    try {
      if (v103aiOn() && typeof h === "string" && h.indexOf('id="v103aiSec"') < 0) {
        try { if (typeof V63A !== "undefined" && V63A.adm) V103AI.adm = V63A.adm; } catch (e) { /* 無視 */ }
        const i = h.lastIndexOf("</div>"); if (i > 0) h = h.slice(0, i) + v103aiCardSec() + h.slice(i);
      }
    } catch (e) { V103AI.n.err++; }
    return h;
  };
}
document.addEventListener("click", (ev) => {
  const b = ev.target && ev.target.closest && ev.target.closest("[data-v103aiallow]");
  if (!b) return;
  ev.preventDefault();
  if (typeof v63aDo === "function") v63aDo(b, () => v103aiAllow());
  else v103aiAllow().then(() => { try { v63aPaint(); } catch (e) { /* 無視 */ } });
});
