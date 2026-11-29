/* 22.03 part：刷新版での見せ方（中身は logic_v2203part.js・window.V103PART）
   324 案件のカードに「完了：いつ・誰が」／戻った依頼の知らせと「もう一度完了にする」
   334 通知のボタン（ベル）に重なる表示を、どの深さの要素でもずらし、何が重なったかを記録（V103PART.bell334()）
   397 物流レート管理に「見本レートの整理」（整理案・保存できるときは「整理する」）
   403 利用の推移・利用内訳に母数の1行（アカウントの数・台帳の行の数・記録の数）
   409 API コストの日次推移を日付の軸に（0 の日も棒・日付は棒の真ん中）。日ごと・エンジンごとの金額を合計と同じに
   430 物流会社の明細・案件のカードに荷主の HS（正）
   526 Ver1.0 の週次の取込が届かないときの直し方（認証切れ）
   インラインの onclick・style は使わない（CSP）。外から来た文字はエスケープする。 */
(function () {
  "use strict";
  const W = window, V = W.V103PART, RD = W.RDX;
  if (!V || W.__v103partRd) return;
  W.__v103partRd = 1;
  const M = V.M, E = V.E, Y = V.Y, on = V.on, cnt = V.cnt;
  const err = (k, e) => { try { V.e("rd " + k, e); } catch (x) { /* 記録だけ */ } };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const curKey = () => { try { return RD && RD.curKey ? RD.curKey() : ""; } catch (e) { return ""; } };
  const isFwd = () => { try { return typeof FWDON !== "undefined" && !!FWDON; } catch (e) { return false; } };   // eslint-disable-line no-undef
  const isAdm = () => { try { return typeof SES !== "undefined" && SES && SES.t === "admin"; } catch (e) { return false; } };   // eslint-disable-line no-undef

  /* ══════════ 324 案件のカード ══════════ */
  function p324() {
    if (!on("p324") || !isFwd()) return;
    const w = document.getElementById("well"); if (!w) return;
    const secs = $$(".v33case", w);
    if (!secs.length) return;
    /* 21.82 の説明の文（全部が完了になると「対応：完了」）を、いまの札に合わせる */
    $$(".v82fcsn", w).forEach((p) => { const t = p.textContent || ""; if (/全部が完了になると「対応：完了」/.test(t)) p.textContent = t.replace(/全部が完了になると「対応：完了」/, "全部が完了になると「対応済み m/m件（完了）」で、上の流れの「完了」に入ります"); });
    const C = V.c324.cases();
    secs.forEach((sec, i) => {
      /* 案件の欄の「B/L・出荷の情報を入れる」（data-csed＝案件の番号）で案件を決める。無ければ並び順（数が同じときだけ） */
      const ed = sec.querySelector("[data-csed]");
      let cid = ed ? String(ed.dataset.csed || "") : "";
      let c = cid ? V.c324.caseOf(cid) : null;
      if (!c && C.length === secs.length) { c = C[i]; try { cid = W.v33CsId(c.key); } catch (e) { return; } }
      if (!c || !cid) return;
      const S = V.c324.state(cid, c);
      let box = $(".v103p-done", sec);
      if (!S) { if (box) box.remove(); return; }
      const sig = JSON.stringify([S.rec.at, S.rev.map((x) => x.id + x.at), S.add]);
      if (box && box.dataset.sig === sig) return;
      if (!box) { box = document.createElement("div"); box.className = "v103p-done"; box.setAttribute("role", "note"); box.setAttribute("data-noi18n", ""); const h = $(".v33case-h", sec); if (h) h.insertAdjacentElement("afterend", box); else sec.prepend(box); }
      box.dataset.sig = sig;
      const who = S.rec.by ? "・" + S.rec.by : "";
      if (S.ok) {
        box.className = "v103p-done ok";
        box.innerHTML = `<span>${E(M(`✓ 完了：${V.MDHM(S.rec.at)}${who}（依頼 ${S.rec.ids.length}件）`, `✓ Done: ${V.MDHM(S.rec.at)}${who} (${S.rec.ids.length} requests)`))}</span>`;
        return;
      }
      box.className = "v103p-done ng";
      const parts = [];
      if (S.rev.length) parts.push(M(`${V.MDHM(S.rec.at)} に完了にした依頼のうち ${S.rev.map((x) => x.id).join("・")} が「${S.rev[0].st === "mine" ? "対応中" : "未担当"}」に戻っています${S.rev[0].by && S.rev[0].at ? `（変えた人：${S.rev[0].by}・${V.MDHM(S.rev[0].at)}）` : ""}`,
        `${S.rev.map((x) => x.id).join(", ")} went back to open after the case was marked done`));
      if (S.add.length) parts.push(M(`完了のあとに届いた依頼 ${S.add.join("・")} があります`, `New request(s) after completion: ${S.add.join(", ")}`));
      box.innerHTML = `<span>⚠ ${E(parts.join("。"))}</span><button type="button" class="btn g v103p-redo">${E(M("もう一度完了にする", "Mark done again"))}</button>`;
      $(".v103p-redo", box).addEventListener("click", () => {
        const b = sec.querySelector("[data-v69fcsdone]");
        if (b) { b.scrollIntoView({ block: "center" }); b.click(); } else { try { W.toast(M("この案件の完了のボタンが見つかりません。「担当・状態を変える」で完了にしてください", "The done button was not found; use “Change assignment / status”")); } catch (e) { /* 無視 */ } }
      });
    });
  }

  /* ══════════ 334 通知のボタン（ベル）を覆わせない ══════════ */
  const BELLK = "bc20_v103part_bell";
  const bellLog = () => { try { const a = JSON.parse(localStorage.getItem(BELLK) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  V.bell334 = () => bellLog();
  function modal(el) {
    try {
      if (!el || el === document.body || el === document.documentElement) return true;
      if (el.closest('[role="dialog"],[aria-modal="true"],#dw,.dw,#pn,#v33sheet,.v33sheet,#lgv,#welv,#v1811ov,.k-dd,[role="menu"],[role="listbox"],header,.rd-bar,nav')) return true;   /* 窓・メニュー・ヘッダーの中の部品は動かさない */
      const r = el.getBoundingClientRect();
      if (r.width * r.height > innerWidth * innerHeight * 0.5) return true;   /* 画面の半分より大きいもの（覆いの窓）は、わざと前に出しているもの */
      return false;
    } catch (e) { return true; }
  }
  function posAnc(el, bell) {
    let x = el;
    for (let i = 0; i < 12 && x && x !== document.body; i++) {
      if (x.contains(bell)) return null;
      const cs = getComputedStyle(x);
      if (/fixed|sticky|absolute/.test(cs.position)) return x;
      x = x.parentElement;
    }
    return null;
  }
  function bellFree(why) {
    try {
      if (!on("p334")) return 0;
      const bell = document.getElementById("bell");
      if (!bell || !bell.getClientRects().length) return 0;
      const b = bell.getBoundingClientRect();
      const pts = [[b.left + b.width / 2, b.top + b.height / 2], [b.left + b.width * 0.3, b.top + b.height / 2], [b.left + b.width * 0.7, b.top + b.height / 2]];
      const hd = bell.closest("header,.rd-bar,.bar,#top,.top") || bell.parentElement;
      const below = Math.round(Math.max(b.bottom, (hd && hd.getBoundingClientRect().bottom) || 0) + 8);
      let moved = 0;
      pts.forEach(([x, y]) => {
        const t = document.elementFromPoint(x, y);
        if (!t || t === bell || bell.contains(t)) return;
        const cul = posAnc(t, bell) || t;
        if (cul.contains(bell) || modal(cul)) return;
        cul.style.setProperty("top", below + "px", "important");
        cul.style.setProperty("bottom", "auto", "important");
        cul.dataset.v103bell = "1";
        moved++;
        const rec = { t: Date.now(), id: cul.id || "", cls: String(cul.className || "").slice(0, 60), tag: cul.tagName, txt: String(cul.innerText || cul.textContent || "").replace(/\s+/g, " ").trim().slice(0, 50), pos: getComputedStyle(cul).position, page: curKey(), w: innerWidth, why: why || "" };
        V.bellLast = rec;
        try { const L = bellLog(); L.push(rec); localStorage.setItem(BELLK, JSON.stringify(L.slice(-20))); } catch (e) { /* 無視 */ }
        cnt("334moved");
      });
      return moved;
    } catch (e) { err("334", e); return 0; }
  }
  V.bellFree = bellFree;
  /* 押した所がベルの上なのに、上に別の表示があって届かなかったとき：その表示をずらしてベルを押す */
  document.addEventListener("click", (e) => {
    try {
      if (!on("p334")) return;
      const bell = document.getElementById("bell");
      if (!bell || !e.isTrusted || bell.contains(e.target) || (e.target && e.target.contains && e.target.contains(bell))) return;
      const b = bell.getBoundingClientRect();
      if (!(e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom)) return;
      const cul = posAnc(e.target, bell) || e.target;
      if (modal(cul)) return;
      e.preventDefault(); e.stopPropagation();
      bellFree("click");
      bell.click();
    } catch (x) { err("334click", x); }
  }, true);
  if (typeof W.toast === "function" && !W.toast.__v103partBell) {
    const t0 = W.toast;
    const f = function () { const r = t0.apply(this, arguments); try { setTimeout(() => bellFree("toast"), 30); setTimeout(() => bellFree("toast"), 400); } catch (e) { /* 無視 */ } return r; };
    f.__v103partBell = 1; f.__v103part = 1;
    W.toast = f;
  }

  /* ══════════ 397 物流レート管理：見本レートの整理 ══════════ */
  function p397() {
    if (!on("p397") || !isFwd() || curKey() !== "frates") return;
    const w = document.getElementById("well"); if (!w) return;
    const tb = $$("table", w).find((t) => /物流会社/.test((t.querySelector("th") || {}).textContent || "") && /運賃/.test(t.textContent || ""));
    const card = tb && (tb.closest(".c,section,.k-card") || tb.parentElement);
    if (!card) return;
    const P = V.r397.plan(), C = V.r397.can();
    const sig = JSON.stringify([P.del.length, P.ren.length, P.days.length, C.ok, P.rows]);
    let box = $("#v103p397", w);
    if (box && box.dataset.sig === sig) return;
    if (!P.n && !P.days.length) { if (box) box.remove(); return; }
    const open = box ? box.open : false;
    if (!box) { box = document.createElement("details"); box.id = "v103p397"; box.className = "v103p-397"; box.setAttribute("data-noi18n", ""); card.insertAdjacentElement("beforebegin", box); }
    box.dataset.sig = sig;
    const row = (x, k) => `<li><b>${E(x.r.co || "")}</b> ${E(x.r.pol || "")} → ${E(x.r.pod || "")} ${E(x.r.mode || "")} ${E(Y(x.r.price))}${E(x.r.unit || "")}${x.r.valid ? "（" + E(x.r.valid) + "）" : ""}<br><small>${E(k)}</small></li>`;
    const sum = M(`見本レートの整理：消す候補 ${P.del.length}本・書き方をそろえる ${P.ren.length}本・日数の確かめ ${P.days.length}本`, `Rate tidy-up: ${P.del.length} to remove, ${P.ren.length} to rename, ${P.days.length} days to check`);
    box.innerHTML = `<summary>${E(sum)} <span class="v103p-i" title="${E(M("同じ国の別の書き方（大韓民国／韓国など）・同じ区間の重複・桁違いの運賃・小包の日数が全部同じ、を見つけます。運賃・日数の値は作りません（消すか、書き方をそろえるだけ）", "Finds duplicates, name variants, outliers and identical courier days. No prices or days are created"))}">ⓘ</span></summary>
      ${P.del.length ? `<p class="v103p-h">${E(M("消す候補（同じ区間に、使えるレートが別にある）", "Remove (another valid rate exists for the same lane)"))}</p><ul>${P.del.map((x) => row(x, x.why)).join("")}</ul>` : ""}
      ${P.ren.length ? `<p class="v103p-h">${E(M("書き方をそろえる", "Unify names"))}</p><ul>${P.ren.map((x) => row(x, x.why)).join("")}</ul>` : ""}
      ${P.days.length ? `<p class="v103p-h">${E(M(`日数の確かめ：小包 ${P.days.length}本の日数が全部 ${P.days[0].tt || "未登録"}${P.days[0].tt ? "日" : ""}（仮の値の可能性・要確認）`, `Check days: all ${P.days.length} courier rates have the same days (${P.days[0].tt || "none"})`))}</p><p class="v103p-m">${E(M("国ごとの日数を、各社の表（出どころ）から入れてください。この画面では日数を作りません", "Enter the days per country from each carrier’s table; this screen does not invent days"))}</p>` : ""}
      <div class="v103p-act">${P.n && on("p397apply") ? `<button type="button" class="btn v103p-apply"${C.ok ? "" : " disabled aria-disabled=\"true\""}>${E(M(`整理する（${P.n}本）`, `Tidy (${P.n})`))}</button>` : ""}${C.ok ? "" : `<small class="v103p-m">${E(C.why || "")}</small>`}</div>`;
    if (open) box.open = true;
    const ap = $(".v103p-apply", box);
    if (ap) ap.addEventListener("click", () => {
      if (!V.r397.can().ok) { try { W.toast(V.r397.can().why); } catch (e) { /* 無視 */ } return; }
      const act = $(".v103p-act", box);
      if ($(".v103p-ask", box)) return;
      act.insertAdjacentHTML("beforeend", `<span class="v103p-ask" role="group"><span>${E(M(`${P.del.length}本を消し、${P.ren.length}本の書き方をそろえます（運賃の値は変えません）。よろしいですか？`, `Remove ${P.del.length} and rename ${P.ren.length}? Prices are not changed`))}</span><button type="button" class="btn v103p-yes">${E(M("整理する", "Tidy"))}</button><button type="button" class="btn g v103p-no">${E(M("やめる", "Cancel"))}</button></span>`);
      $(".v103p-yes", box).addEventListener("click", () => { V.r397.apply(); });
      $(".v103p-no", box).addEventListener("click", () => { const a = $(".v103p-ask", box); if (a) a.remove(); });
    });
    cnt("397paint");
  }

  /* ══════════ 403 母数の1行（管理者：利用の推移・利用内訳） ══════════ */
  function basis() {
    try {
      if (typeof W.V103admCount === "function") { const C = W.V103admCount(); return { acc: C.accounts, rows: C.rows, ov: C.overlap }; }
      const A = (typeof ADB !== "undefined" && ADB && Array.isArray(ADB.accounts)) ? ADB.accounts : [];   // eslint-disable-line no-undef
      const codes = new Set(A.map((a) => a && a.code).filter((c) => c && !/^k[0-9a-f]{16}$/.test(c)));
      return { acc: codes.size, rows: A.length, ov: A.length - codes.size };
    } catch (e) { return null; }
  }
  function p403() {
    if (!on("p403") || !isAdm()) return;
    const B = basis(); if (!B) return;
    const t = M(`母数：アカウント ${B.acc}件（台帳の行 ${B.rows}行＝重なり ${B.ov}行を含む）の記録の件数。件数はアカウントの数ではなく、操作の記録の数です`, `Basis: records of ${B.acc} accounts (${B.rows} ledger rows incl. ${B.ov} overlapping). Counts are records, not accounts`);
    const sp = document.getElementById("admspark");
    if (sp) {
      let p = $("#v103p403s", sp);
      if (!p) { p = document.createElement("p"); p.id = "v103p403s"; p.className = "v103p-basis"; p.setAttribute("data-noi18n", ""); const h = sp.querySelector("h3,h4,p.lbl,b"); if (h) h.insertAdjacentElement("afterend", p); else sp.prepend(p); }
      setT(p, t);
    }
    const lb = $$("#well p.lbl, #well h2, #well h3, #well h4").find((x) => /^利用内訳/.test((x.textContent || "").trim()));
    if (lb) {
      let p = document.getElementById("v103p403u");
      if (!p) { p = document.createElement("p"); p.id = "v103p403u"; p.className = "v103p-basis"; p.setAttribute("data-noi18n", ""); lb.insertAdjacentElement("afterend", p); }
      setT(p, M(`母数：アカウント ${B.acc}件（台帳の行 ${B.rows}行）の累計。重なりの行の分は、そのアカウントの分として数えています`, `Basis: totals of ${B.acc} accounts (${B.rows} ledger rows); overlapping rows count for their account`));
    }
  }

  /* ══════════ 409 API コストの日次推移（日付の軸・合計と同じ金額） ══════════ */
  function p409() {
    if (!on("p409") || !isAdm()) return;
    const cc = document.getElementById("costcard"); if (!cc) return;
    let fx, A, rg;
    try { fx = costFx(); rg = costRange(); A = costAgg(rg[0], rg[1]); } catch (e) { return; }   // eslint-disable-line no-undef
    const T = costYen(A.usd, fx);   // eslint-disable-line no-undef
    /* 期間の端（いまの時刻）は呼ぶたびに変わるので、印には入れない（入れると描き直しが止まらない） */
    let per = ""; try { per = [COSTV.per, COSTV.from, COSTV.to].join(","); } catch (e) { per = ""; }   // eslint-disable-line no-undef
    const sig = [T, Object.keys(A.byDay).sort().join(","), per, fx.v, A.usd].join("|");
    if (cc.dataset.v103p409 === sig && $("#v103p409", cc)) return;
    cc.dataset.v103p409 = sig;
    const lb = $$("p.lbl", cc).find((p) => /日次推移/.test(p.textContent || ""));
    const host = lb && lb.parentElement; if (!host) return;
    const keys = Object.keys(A.byDay).sort();
    if (!keys.length) return;
    /* 日付の軸：記録の最初の日〜期間の終わり（60日まで）。記録の無い日は 0 の棒 */
    const D = 864e5, day0 = new Date(keys[0] + "T00:00:00").getTime(), dayN = Math.max(new Date(keys[keys.length - 1] + "T00:00:00").getTime(), Math.min(+rg[1] || Date.now(), Date.now()));
    const days = [];
    for (let t = Math.max(day0, dayN - 59 * D); t <= dayN + 1000; t += D) days.push(V.ymd(t));
    const parts = days.map((k) => (A.byDay[k] || 0) * fx.v);
    const amt = on("p409alloc") ? V.alloc(T, parts) : parts.map((v) => Math.round(v));
    const sumD = amt.reduce((s, v) => s + v, 0);
    const n = days.length, bw = Math.max(6, Math.min(22, Math.floor(320 / n) - 2)), gap = 2, Wd = n * (bw + gap), H = 58, top = 4, base = 44;
    const mx = Math.max(1, ...amt);
    const every = Math.max(1, Math.ceil(n / 7));
    const bars = days.map((k, i) => {
      const x = i * (bw + gap), h = amt[i] > 0 ? Math.max(2, amt[i] / mx * (base - top)) : 0;
      const lbl = (+k.slice(5, 7)) + "/" + (+k.slice(8, 10));
      return `<g data-day="${k}"><rect x="${x}" y="${(base - h).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="var(--bl)" rx="1"><title>${lbl}：${Y(amt[i])}</title></rect>${amt[i] === 0 ? `<rect x="${x}" y="${base - 1}" width="${bw}" height="1" fill="var(--line)"></rect>` : ""}${((n - 1 - i) % every === 0) ? `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 3}" text-anchor="middle" font-size="8" fill="var(--ink-3)">${lbl}</text>` : ""}</g>`;
    }).join("");
    const svg = `<svg id="v103p409svg" viewBox="0 0 ${Wd} ${H}" width="${Wd}" height="${H}" role="img" aria-label="${E(M(`API コストの日次推移 ${days[0]}〜${days[n - 1]}・合計 ${Y(sumD)}`, `Daily API cost ${days[0]}–${days[n - 1]}, total ${Y(sumD)}`))}">${bars}</svg>`;
    const list = days.map((k, i) => [k, amt[i]]).filter((x) => x[1] > 0).reverse();
    const box = document.createElement("div");
    box.id = "v103p409"; box.className = "v103p-409"; box.setAttribute("data-noi18n", "");
    box.innerHTML = `<div class="v103p-409w">${svg}</div><p class="v103p-m">${E(M(`${days[0]} 〜 ${days[n - 1]}（記録の無い日は 0）・日ごとの合計 ${Y(sumD)}＝上の合計 ${Y(T)}`, `${days[0]} – ${days[n - 1]} (no-record days are 0) · daily sum ${Y(sumD)} = total ${Y(T)}`))}</p>
      <details class="v103p-409d"${V.p409open ? " open" : ""}><summary>${E(M(`日ごとの金額（${list.length}日）`, `Amount per day (${list.length} days)`))}</summary><ul>${list.map((x) => `<li>${E(x[0])}　<b>${E(Y(x[1]))}</b></li>`).join("")}</ul></details>`;
    $(".v103p-409d", box).addEventListener("toggle", (ev) => { V.p409open = ev.target.open; });
    /* 元の棒（記録のある日だけを詰めて並べる）を置き換える */
    const old = $$("svg", host).find((s) => s.querySelector("rect title") && /：¥|：¥1未満/.test(s.textContent || ""));
    const oldP = old && old.nextElementSibling && /日別の実記録/.test(old.nextElementSibling.textContent || "") ? old.nextElementSibling : null;
    const prev = $("#v103p409", host); if (prev) prev.remove();
    if (old && on("p409axis")) { old.style.display = "none"; old.dataset.v103hide = "1"; if (oldP) { oldP.style.display = "none"; oldP.dataset.v103hide = "1"; } old.insertAdjacentElement("beforebegin", box); }
    else host.appendChild(box);
    /* エンジン別の表：合計と同じになるように */
    try {
      const provs = Object.entries(A.byProv).sort((x, y) => y[1].usd - x[1].usd);
      const tb = $$("table", host).find((t) => /エンジン/.test((t.querySelector("th") || {}).textContent || ""));
      if (tb && provs.length && on("p409alloc")) {
        const al = V.alloc(T, provs.map((p) => p[1].usd * fx.v));
        $$("tbody tr", tb).forEach((tr, i) => { const b = tr.cells[tr.cells.length - 1] && tr.cells[tr.cells.length - 1].querySelector("b"); if (b && al[i] != null) setT(b, al[i] >= 1 ? Y(al[i]) : (provs[i][1].usd > 0 ? "¥1未満" : "¥0")); });
      }
    } catch (e) { err("409prov", e); }
    /* 注記：ずれる、ではなく、合計と同じにしていること */
    const rn = document.getElementById("v90costRound");
    if (rn && on("p409alloc")) setT(rn, M(`※ 日ごと・エンジンごと・ユーザーごとの金額は、足すと合計（${Y(T)}）と同じになるように1円未満を配っています（各行の差は1円未満）。`, `* Per-day, per-engine and per-user amounts distribute the fractions so that they add up to the total (${Y(T)}); each differs by less than ¥1.`));
    $$(".v82adm-n", cc).forEach((p) => { if (/ユーザー別の金額は、足すと上の合計/.test(p.textContent || "") && rn) p.classList.add("v103p-dup"); });
    cnt("409paint");
  }

  /* ══════════ 430 物流会社：明細・案件のカードに荷主の HS ══════════ */
  if (typeof W.openFwdQuote === "function" && !W.openFwdQuote.__v103part) {
    const o = W.openFwdQuote;
    const f = function (id) {
      const r0 = o.apply(this, arguments);
      try {
        if (!on("p430")) return r0;
        const r = ((typeof FWDB !== "undefined" && FWDB && FWDB.reqs) || []).find((x) => x && x.id === id);   // eslint-disable-line no-undef
        const pn = document.getElementById("pn");
        if (!r || !pn || $(".v103p-hs", pn)) return r0;
        if (!isFwd() && !r.hs) return r0;   /* 荷主の画面：載せた HS があるときだけ（無いときは物流会社の画面で「未登録」） */
        const p = document.createElement("p"); p.className = "v103p-hs"; p.setAttribute("data-noi18n", "");
        p.textContent = r.hs ? M(isFwd() ? `HS コード（荷主の商品情報・正）：${r.hs}` : `HS コード（商品情報から物流会社に伝えます）：${r.hs}`, `HS code (shipper’s product info, reference): ${r.hs}`) : M("HS コード：荷主の商品情報に未登録（荷主に確かめてください）", "HS code: not registered in the shipper’s product info");
        const h = pn.querySelector("h3"); if (h) h.insertAdjacentElement("afterend", p); else pn.prepend(p);
      } catch (e) { err("430q", e); }
      return r0;
    };
    f.__v103part = 1; W.openFwdQuote = f;
  }
  if (typeof W.v44CaseMore === "function" && !W.v44CaseMore.__v103part) {
    const o = W.v44CaseMore;
    const f = function (sec, cs) {
      const r0 = o.apply(this, arguments);
      try {
        if (!on("p430") || !sec) return r0;
        const S = V.h430.ofCase(cs);
        if (!S.hs) return r0;
        const R = (typeof W.v33One === "function" ? W.v33One("cs", cs) : null) || {};
        const dl = sec.querySelector(".v33dl");
        if (!dl || dl.querySelector(".v103p-hsc")) return r0;
        const own = String(R.hs || "").trim();
        const N = own ? V.h430.note(R.item, own, S.hs) : null;
        const old = dl.querySelector(".v90hsq"); if (old) old.classList.add("v103p-dup");
        const dt = dl.querySelector('[data-v44k="hs"]');
        const txt = !own ? M(`荷主の商品情報の HS：${S.hs}（B/L の欄はまだ空。正は荷主の HS）`, `Shipper’s HS: ${S.hs} (B/L field empty)`)
          : N ? M(`要確認：荷主の商品情報の HS は ${S.hs} です。${N.join("。")}`, `Check: the shipper’s HS is ${S.hs}`)
            : M(`荷主の商品情報の HS（${S.hs}）と一致`, `Matches the shipper’s HS (${S.hs})`);
        const sm = document.createElement("small"); sm.className = "v103p-hsc" + (N ? " ng" : ""); sm.setAttribute("data-noi18n", ""); sm.textContent = txt;
        if (dt && dt.nextElementSibling) dt.nextElementSibling.appendChild(sm);
        else { const t = document.createElement("dt"); t.textContent = M("HS（荷主）", "HS (shipper)"); const d = document.createElement("dd"); d.appendChild(sm); dl.appendChild(t); dl.appendChild(d); }
      } catch (e) { err("430c", e); }
      return r0;
    };
    f.__v103part = 1; W.v44CaseMore = f;
  }

  /* ══════════ 526 Ver1.0 の週次の取込が届かないときの直し方 ══════════ */
  function p526() {
    if (!on("p526") || !isAdm()) return;
    $$("#v90v1why.late").forEach((p) => {
      if (p.querySelector(".v103p-v1")) return;
      const s = document.createElement("span"); s.className = "v103p-v1"; s.setAttribute("data-noi18n", "");
      s.textContent = M(" 認証切れのとき：管理者 PC で digitrad-openapi-cli auth（管理者のアカウント）を入れ直してから python v1_learn.py --push。取込のログ（v1_learn.log）に「auth refresh: FAILED」が続くときは、届いていても早めに入れ直してください。",
        " If authentication expired: on the admin PC run digitrad-openapi-cli auth (admin account), then python v1_learn.py --push. If v1_learn.log keeps showing “auth refresh: FAILED”, re-authenticate soon even if imports still arrive.");
      p.appendChild(s);
      cnt("526paint");
    });
  }

  /* ══════════ 描いたあとに足す ══════════ */
  function paint() {
    try { p324(); } catch (e) { err("p324", e); }
    try { bellFree("paint"); } catch (e) { err("p334", e); }
    try { p397(); } catch (e) { err("p397", e); }
    try { p403(); } catch (e) { err("p403", e); }
    try { p409(); } catch (e) { err("p409", e); }
    try { p526(); } catch (e) { err("p526", e); }
  }
  W.v103partPaint = paint;
  let T0 = 0;
  const soon = () => { if (T0) return; T0 = setTimeout(() => { T0 = 0; paint(); }, 140); };
  try { new MutationObserver(() => soon()).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("obs", e); }
  setTimeout(paint, 0);
})();
