/* ═══ 22.03 分野 adm の見せ方（刷新版の管理コンソール・ログイン前の画面）：
   643・669 重なりの数を「台帳の行 N件＝アカウント M件＋重なり K行」の1つの書き方に／644 7日以内に利用の内訳／
   646 パスワードの進み・メール未登録・メンバー管理・重要なお知らせの人数を同じ数え方に／648 重なりを除いた集計の内訳とログインが変わらない理由／
   666 ログイン前の画面にも版・build／667 初回利用が発行日より前にならない／668 推移グラフに全部の操作とサーバー経由の AI の日別／670 累計と今日（サーバー）を同じ数え方で。
   中身は logic_v2203adm.js（V103ADM）。描いたあとに足す。onclick= は書かない。何度描いても同じ結果（文字が同じなら書かない＝ほかの層と書き合いにならない）。 */
(function () {
  if (typeof V103ADM === "undefined" || V103ADM.rd) return;
  V103ADM.rd = 1;
  const M = v103admM, E = v103admE, F = v103admF, on = v103admOn, err = (k, e) => v103admErr("rd " + k, e);
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const show = (el, v) => { if (el && el.hidden === !!v) el.hidden = !v; };
  function mk(id, tag, cls, after) {
    let x = document.getElementById(id);
    if (!x) { x = document.createElement(tag); x.id = id; x.className = cls; x.setAttribute("data-noi18n", ""); }
    if (after && after.nextElementSibling !== x) after.after(x);
    return x;
  }
  const fd = (t) => { try { if (typeof fdate2 === "function") return fdate2(t); } catch (e) { /* 無視 */ } return v103admYmdHm(t); };   // eslint-disable-line no-undef

  /* ══════════ 643・669：「アカウントの状況」の母数（v90 の「重なりの印 34行」）を同じ書き方に ══════════ */
  function statusCard() {
    const w = document.getElementById("well"); if (!w) return;
    const card = [...w.querySelectorAll("section.k-card")].find((c) => /アカウントの状況|Account status|账户状况|Estado de las cuentas/.test(((c.querySelector(".k-h h2") || {}).textContent) || ""));
    const hs = card && card.querySelector(".k-hs:not(.v103adm-hs)"); if (!hs) return;
    if (!hs.classList.contains("v103adm-hid")) hs.classList.add("v103adm-hid");
    let m = card.querySelector(".v103adm-hs");
    if (!m) { m = document.createElement("span"); m.className = "k-hs v103adm-hs"; m.setAttribute("data-noi18n", ""); }
    if (hs.nextElementSibling !== m) hs.after(m);
    setT(m, "（" + window.V103admCountTxt() + "）");
  }

  /* ══════════ 644・648：数字（概要） ══════════ */
  function kpi() {
    const k = document.getElementById("admkpi"); if (!k) return;
    const C = window.V103admCount();
    const anchor0 = document.getElementById("v100admKpiDup");
    const anchor = anchor0 && !anchor0.hidden && anchor0.previousElementSibling === k ? anchor0 : k;
    /* 644 */
    if (on("act7")) {
      const b = [...k.querySelectorAll(".kpi")].find((x) => /7日以内|Active in 7 days|7天内|7 días/.test(((x.querySelector(".lbl") || {}).textContent) || ""));
      const A = window.V103admActive7();
      if (b) {
        const kv = b.querySelector(".kv"), kd = b.querySelector(".kd");
        const h = `${F(A.n)}<small>${E(M("件", "", "个", ""))}</small>`;
        if (kv && kv.innerHTML !== h) kv.innerHTML = h;
        if (kv) kv.setAttribute("data-noi18n", "");
        if (kd) { kd.setAttribute("data-noi18n", ""); setT(kd, M("直近1週間に使ったアカウント（重なりを除く・内訳は下）", "Accounts used in the last week (overlaps excluded; see below)", "近一周使用过的账户（不含重叠・明细见下）", "Cuentas usadas en la última semana (sin superposiciones; ver abajo)")); }
      }
      const d = mk("v103admAct7", "details", "v103adm-act7", anchor);
      if (!d.hasAttribute("data-zskeep")) d.setAttribute("data-zskeep", "1");   /* 開いた中身を、引き算の層（zs）が二重にたたまない */
      const sig = A.list.map((x) => x.code + x.lastActive).join("|") + "|" + v103admLang();
      if (d.dataset.sig !== sig) {
        const open = d.open;
        d.dataset.sig = sig;
        const rows = A.list.map((x) => `<li><span class="acode">${E(x.code)}</span> ${E(String((x.main && x.main.co) || "").slice(0, 40))}　<b>${E(M("最終利用", "Last used", "最后使用", "Último uso"))} ${E(fd(x.lastActive))}</b>${x.lastFrom === "copy" ? `<small>${E(M("（重なりの行＝この端末の控えの記録の時刻）", " (time from an overlapping row = this device's copy)", "（重叠行＝本设备副本的记录时间）", " (hora de una fila superpuesta)"))}</small>` : ""}</li>`).join("");
        d.innerHTML = `<summary>${E(M(`「7日以内に利用 ${F(A.n)}件」の内訳を見る`, `Show the ${F(A.n)} accounts active in 7 days`, `查看“7天内使用 ${F(A.n)} 个”的明细`, `Ver las ${F(A.n)} cuentas activas en 7 días`))}</summary>`
          + (A.list.length ? `<ul>${rows}</ul>` : `<p>${E(M("直近7日に使ったアカウントはありません。", "No account was used in the last 7 days.", "近 7 天没有使用过的账户。", "Ninguna cuenta se usó en los últimos 7 días."))}</p>`)
          + `<p class="v103adm-note">${E(M(`数え方：アカウント（本物のアクセスコード）ごとに、重なりの行も含めていちばん新しい「最終利用」が、いまから7日以内のものです。アカウント一覧の「最終利用」と同じ時刻です。${A.rowsN !== A.n ? `台帳の行で数えると ${F(A.rowsN)}行ですが、重なりの行は同じアカウントなので1件にまとめています。` : ""}`,
            `How it is counted: per account (real access code), the latest “last used” time including overlapping rows, within 7 days. Same time as “Last used” in the account list.${A.rowsN !== A.n ? ` Counting ledger rows gives ${F(A.rowsN)}, but overlapping rows belong to the same account and are counted once.` : ""}`,
            `计算方法：按账户（真实访问代码），含重叠行在内的最新“最后使用”在 7 天以内。与账户一览的“最后使用”时间相同。${A.rowsN !== A.n ? `按台账行数为 ${F(A.rowsN)} 行，重叠行属于同一账户，合并为 1 个。` : ""}`,
            `Cómo se cuenta: por cuenta (código real), el «último uso» más reciente incluidas las filas superpuestas, dentro de 7 días.${A.rowsN !== A.n ? ` Por filas serían ${F(A.rowsN)}, pero las superpuestas son la misma cuenta.` : ""}`))}</p>`;
        if (open) d.open = true;
      }
    }
    /* 648：重なりを除いた集計の内訳（重なりの行の分）と、変わらない数の理由 */
    if (on("kpiWhy")) {
      const p = mk("v103admKpiWhy", "div", "v103adm-kpiwhy", document.getElementById("v103admAct7") || anchor);
      if (!C.overlap) { show(p, false); return; }
      const fs = [["logins", M("ログイン", "sign-ins", "登录", "inicios")], ["uploads", M("解析", "analyses", "解析", "análisis")], ["aiQ", M("AI質問", "AI questions", "AI 提问", "preguntas IA")], ["webQ", M("Web検索", "web searches", "网页搜索", "búsquedas web")]];
      const sum = { logins: 0, uploads: 0, aiQ: 0, webQ: 0 };
      const per = C.groups.filter((g) => g.extra > 0).map((g) => {
        const s = { logins: 0, uploads: 0, aiQ: 0, webQ: 0 };
        g.rows.forEach((r) => { if (r.a === g.main) return; const u = r.a.usage || {}; Object.keys(s).forEach((f) => { s[f] += +u[f] || 0; }); });
        Object.keys(s).forEach((f) => { sum[f] += s[f]; });
        return `<li><span class="acode">${E(g.code)}</span> ${E(M(`の重なり ${F(g.extra)}行`, ` — ${F(g.extra)} overlapping rows`, ` 的重叠 ${F(g.extra)} 行`, ` — ${F(g.extra)} filas`))}：${fs.map(([f, l]) => `${E(l)} ${F(s[f])}`).join("・")}</li>`;
      });
      const zero = fs.filter(([f]) => !sum[f]).map(([, l]) => l);
      const sig = per.join("") + zero.join() + v103admLang();
      if (p.dataset.sig !== sig) {
        p.dataset.sig = sig;
        p.innerHTML = `<p class="h">${E(M(`🔁 重なりを除いた数の内訳：上の「重なりを除くと」は、全部の行の合計から、次の重なりの行（同じアカウントの写し・${F(C.overlap)}行）の分を引いた数です。`, `🔁 Breakdown of “without overlaps”: the totals minus these overlapping rows (copies of the same accounts, ${F(C.overlap)} rows).`, `🔁 “去掉重叠后”的明细：全部行的合计减去以下重叠行（同一账户的副本・${F(C.overlap)} 行）。`, `🔁 Desglose de «sin superposiciones»: los totales menos estas filas superpuestas (${F(C.overlap)} filas).`))}</p><ul>${per.join("")}</ul>`
          + (zero.length ? `<p class="w">${E(M(`${zero.join("・")}は、重なりの行に記録が無い（0）ので、重なりを除いても同じ数です（ログインの回数は、ログインしたアカウントの行に数え、端末の控えの行には増えないため）。`, `${zero.join(", ")}: the overlapping rows have no records (0), so the number is the same with or without overlaps.`, `${zero.join("・")}：重叠行没有记录（0），所以去掉重叠后数字相同。`, `${zero.join(", ")}: las filas superpuestas no tienen registros (0), por eso la cifra no cambia.`))}</p>` : "");
      }
      show(p, true);
    }
  }

  /* ══════════ 646：人数（パスワードの進み・メール未登録・お知らせ） ══════════ */
  function people() {
    if (!on("people")) return;
    const P = window.V103admPeople();
    const exTxt = P.exempt ? M(`体験用の共通コード（${P.exemptCodes.join("・")}）の ${F(P.exempt)}名は、確認コードとパスワードが要らないので数えていません。`, `${F(P.exempt)} people on shared trial codes (${P.exemptCodes.join(", ")}) need no code or password and are not counted.`, `共用体验代码（${P.exemptCodes.join("・")}）的 ${F(P.exempt)} 人不需要验证码和密码，未计入。`, `${F(P.exempt)} personas con códigos de prueba compartidos (${P.exemptCodes.join(", ")}) no necesitan código ni contraseña y no se cuentan.`) : "";
    const basis = M("人数はアカウントごとの実人数です。", "People are counted per account.", "人数按账户计实际人数。", "Se cuentan personas por cuenta.");
    /* バナー（v65a） */
    const c = document.getElementById("v65a-admcard");
    const cp = c && c.querySelector("p");
    if (cp) {
      const t0 = cp.textContent || "";
      const m = /(\d{1,2})\/(\d{1,2}) まで/.exec(t0);
      const md = m ? m[1] + "/" + m[2] : "";
      const t = M(`パスワードを作った人 ${P.made} 名・まだの人 ${P.not} 名（うちメール未登録 ${P.noMail} 名＝メンバー ${P.memNoMail} 名・代表 ${P.repNoMail} 名）。${md ? `メール未登録の人は ${md} まで、アクセスコードと氏名でログインできます。それまでにメールアドレスを登録してください。` : ""}${basis}${exTxt}`,
        `Password created: ${P.made} / not yet: ${P.not} (no email: ${P.noMail} = members ${P.memNoMail}, representatives ${P.repNoMail}).${md ? ` People without an email can sign in with the access code and name until ${md}.` : ""} ${basis} ${exTxt}`,
        `已设置密码 ${P.made} 人・尚未设置 ${P.not} 人（其中未登记邮箱 ${P.noMail} 人＝成员 ${P.memNoMail} 人・代表 ${P.repNoMail} 人）。${md ? `未登记邮箱的人在 ${md} 之前可使用访问码和姓名登录。` : ""}${basis}${exTxt}`,
        `Con contraseña: ${P.made} / aún no: ${P.not} (sin correo: ${P.noMail} = miembros ${P.memNoMail}, representantes ${P.repNoMail}).${md ? ` Sin correo pueden entrar con código y nombre hasta el ${md}.` : ""} ${basis} ${exTxt}`);
      if (!cp.hasAttribute("data-noi18n")) cp.setAttribute("data-noi18n", "");
      setT(cp, t);
    }
    /* メンバー管理の「メール未登録：メンバー N 名・代表 M 名」（重要なお知らせはこの文を読む） */
    const box = document.getElementById("admmem");
    if (box) {
      let s = box.querySelector(".v61cnt .p");
      const t = M(`メール未登録：メンバー ${P.memNoMail} 名・代表 ${P.repNoMail} 名（${basis}メールの無い方は、確認コードなしでログインできる状態です）`, `No email: ${P.memNoMail} members, ${P.repNoMail} representatives (${basis} People without an email can sign in without a code)`, `未登记邮箱：成员 ${P.memNoMail} 人、代表 ${P.repNoMail} 人（${basis}未登记邮箱的人目前无需验证码即可登录）`, `Sin correo: ${P.memNoMail} miembros, ${P.repNoMail} representantes (${basis} quienes no tienen correo pueden entrar sin código)`);
      if (!s && (P.memNoMail + P.repNoMail) > 0) {
        const head = box.querySelector("p.nn");
        if (head) { const p = document.createElement("p"); p.className = "nn v61cnt v103adm-cnt"; p.innerHTML = '<span class="p mid"></span>'; head.after(p); s = p.querySelector(".p"); }
      }
      if (s) { s.setAttribute("data-noi18n", ""); setT(s, t); const pp = s.closest(".v61cnt"); if (pp) show(pp, (P.memNoMail + P.repNoMail) > 0 || !!P.exempt); }
      let ex = document.getElementById("v103admMemEx");
      const anchor = box.querySelector(".v61cnt") || box.querySelector("p.nn");
      if (exTxt && anchor) { ex = mk("v103admMemEx", "p", "nn v103adm-note", anchor); setT(ex, exTxt); show(ex, true); } else if (ex) show(ex, false);
    }
    /* 重要なお知らせの「メール未登録の方がいます」 */
    const w = document.getElementById("well");
    const row = w && [...w.querySelectorAll(".k-row")].find((r) => /メール未登録の方がいます/.test(((r.querySelector("b") || {}).textContent) || ""));
    if (row) {
      const sm = row.querySelector("small");
      const n = P.memNoMail + P.repNoMail;
      if (sm) { sm.setAttribute("data-noi18n", ""); setT(sm, M(`メンバー ${P.memNoMail}名・代表 ${P.repNoMail}名（アカウントごとの実人数）。メールの無い方は、確認コードなしでログインできる状態です。`, `${P.memNoMail} members, ${P.repNoMail} representatives. People without an email can sign in without a code.`, `成员 ${P.memNoMail} 人・代表 ${P.repNoMail} 人。未登记邮箱的人目前无需验证码即可登录。`, `${P.memNoMail} miembros, ${P.repNoMail} representantes. Sin correo pueden entrar sin código.`)); }
      show(row, n > 0);
    }
  }

  /* ══════════ 670：累計と今日（サーバー） ══════════ */
  function tot() {
    if (!on("tot")) return;
    const acc = document.getElementById("accounts"); if (!acc) return;
    acc.querySelectorAll("tbody tr").forEach((tr) => {
      const det = tr.querySelector("[data-det]"); if (!det) return;
      const code = det.getAttribute("data-det") || "";
      const s0 = tr.querySelector(".v100adm-ait");
      let s = tr.querySelector(".v103adm-tot");
      const T = v103admIsLid(code) ? null : window.V103admTot(code);
      if (!s0 || !T) { if (s) s.remove(); return; }
      const C = typeof window.v100admCum === "function" ? window.v100admCum(code) : null;
      const t = T.has ? M(`・累計（サーバー）${F(T.tot)}回${T.since ? `（${v103admMd(T.since)} から）` : ""}`, ` · total (server) ${F(T.tot)}${T.since ? ` since ${v103admMd(T.since)}` : ""}`, `・累计（服务器）${F(T.tot)} 次${T.since ? `（自 ${v103admMd(T.since)}）` : ""}`, ` · total (servidor) ${F(T.tot)}${T.since ? ` desde ${v103admMd(T.since)}` : ""}`)
        : (C && C.v103lt ? M("・左の累計は端末の数え（AI を使う操作）で、サーバーの数え（AI に頼んだ回数）とは別の数です", " · the total on the left is counted on devices (AI operations), not the server's count (AI requests)", "・左侧累计为设备计数（使用 AI 的操作），与服务器计数（AI 请求次数）不同", " · el total de la izquierda se cuenta en los equipos, no en el servidor") : "");
      if (!t) { if (s) s.remove(); return; }
      if (!s) { s = document.createElement("small"); s.className = "v103adm-tot"; s.setAttribute("data-noi18n", ""); }
      if (s0.nextElementSibling !== s) s0.after(s);
      setT(s, t);
    });
    const n0 = document.getElementById("v100admCumNote");
    if (n0) {
      if (!n0.classList.contains("v103adm-hid")) n0.classList.add("v103adm-hid");
      const anyTot = [...acc.querySelectorAll(".v103adm-tot")].length > 0;
      const n = mk("v103admCumNote", "p", "v100adm-cumnote v103adm-cumnote", n0);
      setT(n, M(`📊「AI質問」の大きい数字＝お客様の端末が数えた「AI を使う操作」の累計。小さい字＝同期サーバーが数えた「AI に頼んだ回数」（今日・累計${anyTot ? "。今日 ≦ 累計" : ""}）。1つの操作で AI に何回も頼むことがあるので、比べるときはサーバーの数どうしで。`,
        `📊 Large number in “AI questions” = AI operations counted on customers' devices (cumulative). Small figures = AI requests counted by the sync server (today / total${anyTot ? "; today ≤ total" : ""}). One operation can make several requests, so compare server figures with each other.`,
        `📊“AI 提问”的大数字＝客户设备统计的“使用 AI 的操作”累计。小字＝同步服务器统计的“向 AI 请求的次数”（今天・累计${anyTot ? "。今天 ≦ 累计" : ""}）。一次操作可能多次请求 AI，请用服务器的数字互相比较。`,
        `📊 Número grande de «Preguntas IA» = operaciones con IA contadas en los equipos (acumulado). Cifras pequeñas = solicitudes contadas por el servidor (hoy / total${anyTot ? "; hoy ≤ total" : ""}). Compare las cifras del servidor entre sí.`));
      show(n, !n0.hidden);
    }
  }
  function detTot(code) {
    if (!on("tot")) return;
    const box = document.getElementById("v73admDet");
    if (!box || !code) return;
    const T = window.V103admTot(code);
    let p = document.getElementById("v103admDetTot");
    if (!T) { if (p) p.remove(); return; }
    if (p && p.parentNode !== box) { p.remove(); p = null; }
    if (!p) { p = document.createElement("p"); p.id = "v103admDetTot"; p.className = "nn v103adm-note"; p.setAttribute("data-noi18n", ""); box.appendChild(p); }
    setT(p, T.has ? M(`同期サーバーの数え（AI に頼んだ回数）：今日 ${F(T.today)}回・累計 ${F(T.tot)}回${T.since ? `（${v103admMd(T.since)} から）` : ""}。上の「AI質問」は端末の数え（AI を使う操作の回数）で、別の数え方です。`, `Sync server count (AI requests): today ${F(T.today)}, total ${F(T.tot)}${T.since ? ` since ${v103admMd(T.since)}` : ""}. “AI questions” above is counted on devices (AI operations) — a different measure.`, `同步服务器计数（向 AI 请求的次数）：今天 ${F(T.today)} 次・累计 ${F(T.tot)} 次${T.since ? `（自 ${v103admMd(T.since)}）` : ""}。上面的“AI 提问”是设备计数，计数方法不同。`, `Servidor (solicitudes a la IA): hoy ${F(T.today)}, total ${F(T.tot)}${T.since ? ` desde ${v103admMd(T.since)}` : ""}. «Preguntas IA» de arriba se cuenta en los equipos.`)
      : M(`同期サーバーの数え（AI に頼んだ回数）：今日 ${F(T.today)}回（この同期サーバーは累計を返しません）。上の「AI質問」は端末の数えで、別の数え方です。`, `Sync server count (AI requests): today ${F(T.today)} (this server does not return a total). “AI questions” above is counted on devices.`, `同步服务器计数：今天 ${F(T.today)} 次（此服务器不返回累计）。上面的“AI 提问”是设备计数。`, `Servidor: hoy ${F(T.today)} (este servidor no devuelve el total). «Preguntas IA» se cuenta en los equipos.`));
  }

  /* ══════════ 667：初回利用が発行日より前にならない（詳細の窓） ══════════ */
  function detFirst(code) {
    if (!on("first")) return;
    const dw = [...document.querySelectorAll("dl")].find((d) => [...d.querySelectorAll("dt")].some((t) => /^(初回利用|First used|首次使用|Primer uso)$/.test((t.textContent || "").trim())));
    if (!dw) return;
    const a = (typeof findAcct === "function" ? findAcct(code) : null) || {};   // eslint-disable-line no-undef
    const X = window.V103admAcct(code);
    const created = +a.created || 0, first = (X && X.first) || +((a.usage || {}).first) || 0;
    if (!(created > 0 && first > 0 && first < created)) return;
    const dt = [...dw.querySelectorAll("dt")].find((t) => /^(初回利用|First used|首次使用|Primer uso)$/.test((t.textContent || "").trim()));
    const dd = dt && dt.nextElementSibling; if (!dd) return;
    const t = M(`${fd(created)}（発行日）`, `${fd(created)} (issue date)`, `${fd(created)}（发放日）`, `${fd(created)} (fecha de emisión)`);
    if (dd.firstChild && dd.firstChild.nodeType === 3) { if (dd.firstChild.nodeValue !== t) dd.firstChild.nodeValue = t; } else if (!dd.querySelector(".v103adm-first")) dd.textContent = t;
    dd.setAttribute("data-noi18n", "");
    let s = dd.querySelector(".v103adm-first");
    if (!s) { s = document.createElement("small"); s.className = "v103adm-first"; dd.appendChild(s); }
    setT(s, M(`端末の記録の初回は ${fd(first)} で、発行日より前です。発行し直す前に同じコードを使った端末の記録が合わさったためと考えられるので、発行日を初回として出しています（要確認）。`, `The device record says ${fd(first)}, before the issue date — probably records from before the code was re-issued, so the issue date is shown (to be confirmed).`, `设备记录的首次为 ${fd(first)}，早于发放日，可能混入了重新发放前的记录，因此显示发放日（需确认）。`, `El registro del equipo dice ${fd(first)}, antes de la emisión; se muestra la fecha de emisión (por confirmar).`));
    /* 行動の時系列の「初めて使った」も、発行より前なら印を付ける */
    document.querySelectorAll("#v73admDet *, .tl *").forEach((el) => {
      if (el.children.length || !/^(初めて使った)$/.test((el.textContent || "").trim())) return;
      setT(el, M("初めて使った（端末の記録・発行日より前＝発行し直す前の記録・要確認）", "First used (device record, before the issue date — to be confirmed)"));
    });
  }
  if (typeof admDetail === "function" && !admDetail.__v103admRd) {   // eslint-disable-line no-undef
    const __ad = admDetail;   // eslint-disable-line no-undef
    const f = function (code) {
      const r = __ad.apply(this, arguments);
      const run = () => { try { detFirst(code); detTot(code); detSpark(code); } catch (e) { err("det", e); } };
      run(); setTimeout(run, 350); setTimeout(run, 1200);
      return r;
    };
    f.__v103admRd = 1;
    admDetail = f;   // eslint-disable-line no-global-assign
  }

  /* ══════════ 668：利用の推移の棒（端末の記録の全部の操作＋サーバー経由の AI の日別） ══════════
     元の棒（ログイン・解析・AI質問・Web検索）の数は、棒の <title>（「11/22 AI質問 3」）から読み、同じ形で描き直す。 */
  const NM = { "ログイン": "login", "解析": "upload", "AI質問": "ai", "Web検索": "web" };
  /* 端末の記録の種類（logU の type）を、棒の説明で読める言葉に */
  const EVN = { fill: "入力", deck: "営業資料", doc: "書類", connect: "AI の接続", fwd: "物流会社とのやりとり", learn: "学習", member: "メンバー", reg: "登録", sec: "セキュリティ" };
  function bars(svgHtml, days, withSrv) {
    const m = /<svg[^>]*>([\s\S]*?)<\/svg>/.exec(svgHtml);
    if (!m) return null;
    const val = {}; days.forEach((d) => { val[d.lbl] = { login: 0, upload: 0, ai: 0, web: 0 }; });
    const re = /<title>(\d{1,2}\/\d{1,2}) (ログイン|解析|AI質問|Web検索) (\d+)<\/title>/g;
    let x, hit = 0; while ((x = re.exec(m[1]))) { if (val[x[1]]) { val[x[1]][NM[x[2]]] = +x[3]; hit++; } }
    if (hit !== (m[1].match(/<title>/g) || []).length) return null;   /* 読めない棒（訳された・形が違う）があれば描き直さない */
    const H = 76, top = 12;
    const tot = (d) => { const v = val[d.lbl]; return v.login + v.upload + v.ai + v.web + d.other; };
    const mx = Math.max(1, ...days.map(tot));
    const mxS = Math.max(1, ...days.map((d) => +d.srv || 0));
    const body = days.map((d, i) => {
      const v = val[d.lbl], x0 = i * 34 + 4;
      let y = H - 8;
      const seg = (n, col, nm, op) => { if (!n) return ""; const h = n / mx * (H - 8 - top); y -= h; return `<rect x="${x0}" y="${y.toFixed(1)}" width="24" height="${h.toFixed(1)}" rx="2" fill="${col}"${op ? ` opacity="${op}"` : ""}><title>${d.lbl} ${nm} ${n}</title></rect>`; };
      const oT = Object.entries(d.otherT).map(([k, n]) => (EVN[k] || k) + " " + n).join("・");
      let s = seg(v.login, "var(--ink-3)", "ログイン") + seg(v.upload, "var(--good)", "解析") + seg(v.ai, "var(--or)", "AI質問") + seg(v.web, "var(--bl)", "Web検索") + (d.other ? seg(d.other, "var(--ink-2)", "そのほかの操作（" + oT + "）", ".45") : "");
      if (withSrv && +d.srv > 0) { const h = Math.max(2, d.srv / mxS * (H - 8 - top)); s += `<rect x="${x0 + 25}" y="${(H - 8 - h).toFixed(1)}" width="5" height="${h.toFixed(1)}" rx="1" fill="var(--or)" opacity=".55" class="v103adm-srvbar"><title>${d.lbl} サーバー経由の AI ${d.srv}</title></rect><text x="${x0 + 14}" y="8" text-anchor="middle" font-size="6.5" fill="var(--or)">☁${F(d.srv)}</text>`; }
      return s + `<text x="${x0 + 12}" y="${H - 1}" text-anchor="middle" font-size="7" fill="var(--ink-3)">${d.lbl}</text>`;
    }).join("");
    const W = days.length * 34;
    return { svg: `<svg viewBox="0 0 ${W} ${H}" style="width:${W}px;height:${H}px;display:block" data-v103spark="1">${body}</svg>`, total: days.reduce((s, d) => s + tot(d), 0), other: days.reduce((s, d) => s + d.other, 0), srvDays: days.filter((d) => +d.srv > 0) };
  }
  function legend(withSrv) {
    return `<p class="v103adm-spk" data-noi18n>${E(M(`棒＝端末の記録（■ログイン・■解析・■AI質問・■Web検索・■そのほかの操作〔書類・資料の作成など〕）。${withSrv ? "右の細い棒と ☁ の数＝同期サーバーの日別の「サーバー経由の AI」（AI に頼んだ回数）。端末の記録が届いていない日も、サーバーの記録があれば棒が立ちます。" : ""}端末の記録はアカウントごとに新しい80件までなので、古い日は少なく出ることがあります。`,
      `Bars = device records (sign-ins, analyses, AI questions, web searches, other operations such as documents).${withSrv ? " Thin bar and ☁ = the sync server's daily “AI via the server” (AI requests); days with only server records still get a bar." : ""} Devices keep the newest 80 records per account, so older days may look smaller.`,
      `柱＝设备记录（登录・解析・AI 提问・网页搜索・其他操作〔文件・资料制作等〕）。${withSrv ? "右侧细柱和 ☁ 数字＝同步服务器每日的“经服务器的 AI”（请求次数）。只有服务器记录的日子也会显示柱。" : ""}设备记录每个账户只保留最新 80 条，较早的日子可能偏少。`,
      `Barras = registros del equipo (inicios, análisis, preguntas IA, búsquedas web, otras operaciones).${withSrv ? " Barra fina y ☁ = «IA vía servidor» diaria del servidor; los días solo con registros del servidor también tienen barra." : ""} Los equipos guardan los 80 registros más recientes por cuenta.`))}</p>`;
  }
  if (typeof admSparkHtml === "function" && !admSparkHtml.__v103adm) {   // eslint-disable-line no-undef
    const __sp = admSparkHtml;   // eslint-disable-line no-undef
    const f = function () {
      const h = __sp.apply(this, arguments);
      try {
        if (!on("spark") || typeof h !== "string" || h.indexOf("data-v103spark") >= 0) return h;
        const days = window.V103admDays(null);
        const B = bars(h, days, true);
        if (!B) return h;
        let out = h.replace(/<svg viewBox="[^"]*" style="[^"]*">[\s\S]*?<\/svg>/, B.svg + legend(true));
        out = out.replace(/この14日間の記録 (\d+)件/, () => `この14日間の記録 ${B.total}件${B.other ? `（うち そのほかの操作 ${B.other}件）` : ""}${B.srvDays.length ? `・サーバー経由の AI ${F(B.srvDays.reduce((s, d) => s + d.srv, 0))}回（${B.srvDays.length}日）` : ""}`);
        if (B.total && /まだ記録がありません|日別の記録はまだありません/.test(out) && !/この14日間の記録/.test(out)) out = out.replace(/(<p class="nn"[^>]*>)[\s\S]*?(<\/p>)/, `$1${E(`この14日間の記録 ${B.total}件（うち そのほかの操作 ${B.other}件）。`)}$2`);
        return out;
      } catch (e) { err("spark", e); return h; }
    };
    f.__v103adm = 1;
    admSparkHtml = f;   // eslint-disable-line no-global-assign
  }
  /* 詳細の窓の「利用の推移（直近14日・このアカウント）」 */
  function detSpark(code) {
    if (!on("spark")) return;
    const C = window.V103admCount();
    const key = C.of[code] || code;
    const g = C.groups.find((x) => x.code === key);
    const codes = g ? [...new Set(g.rows.map((r) => String(r.a.code || "")))] : [code];
    const hd = [...document.querySelectorAll("h3,h4,p,b,div")].find((x) => !x.children.length && /^利用の推移（直近14日・このアカウント）$/.test((x.textContent || "").trim()));
    if (!hd) return;
    let box = hd.parentElement, svg = null;
    for (let i = 0; i < 4 && box && !svg; i++) { svg = box.querySelector("svg:not([data-v103spark])"); if (!svg) box = box.parentElement; }
    if (!svg || svg.getAttribute("data-v103spark")) return;
    const days = window.V103admDays([String(code)]);   /* この行（findAcct の行）の記録＝元の棒と同じ範囲 */
    const B = bars(svg.outerHTML, days, false);
    if (!B || !B.other) return;
    const tmp = document.createElement("div"); tmp.innerHTML = B.svg;
    svg.replaceWith(tmp.firstElementChild);
    const n = [...box.querySelectorAll("p")].find((p) => /この14日間の記録 \d+件/.test(p.textContent || ""));
    if (n) { const t = (n.textContent || "").replace(/この14日間の記録 (\d+)件/, `この14日間の記録 ${B.total}件（うち そのほかの操作 ${B.other}件）`); setT(n, t); }
    void codes;
  }

  /* ══════════ 666：ログイン前の画面（トップ・確認コードの入力）にも版と build ══════════ */
  function ver() {
    if (!on("ver")) return;
    const lg = document.getElementById("lgv");
    if (!lg) return;
    const card = lg.querySelector(".lgc") || lg;
    const V = window.V103admVer();
    if (!V.v && !V.b) return;
    let p = document.getElementById("v103admVer");
    if (!p || !card.contains(p)) { if (p) p.remove(); p = document.createElement("p"); p.id = "v103admVer"; p.className = "v103adm-ver"; p.setAttribute("data-noi18n", ""); card.appendChild(p); }
    setT(p, M("版 ", "Version ", "版本 ", "Versión ") + (V.v || "—") + (V.b ? M("（build " + V.b + "）", " (build " + V.b + ")", "（build " + V.b + "）", " (build " + V.b + ")") : ""));
  }

  /* ══════════ 第16回 7章：操作の記録（CSV）＝書き出した知らせ（押す→画面に件数とファイル名） ══════════ */
  function csvPaint() {
    if (!on("log")) return;
    const c = document.getElementById("v33admlog"); if (!c) return;
    const x = V103ADM.csv;
    let p = document.getElementById("v103admCsvSt");
    if (!p || !c.contains(p)) {
      if (p) p.remove();
      p = document.createElement("p"); p.id = "v103admCsvSt"; p.className = "v103adm-csvst"; p.setAttribute("role", "status"); p.setAttribute("aria-live", "polite"); p.setAttribute("data-noi18n", "");
      const row = c.querySelector(".v33row"); if (row) row.after(p); else c.appendChild(p);
    }
    const t = x ? window.V103admCsvNote(x) : "";
    setT(p, t); show(p, !!t);
    if (p.classList.contains("none") !== !!(x && x.none)) p.classList.toggle("none", !!(x && x.none));
  }
  window.v103admCsvPaint = csvPaint;

  /* 643・669 の続き：「発行済みアカウント」の数は台帳の行の数（重なりを含む）なので、小さい字にアカウントの数を添える（数は変えない） */
  function kpiAcct() {
    if (!on("count")) return;
    const k = document.getElementById("admkpi"); if (!k) return;
    const b = [...k.querySelectorAll(".kpi")].find((x) => /発行済みアカウント|Issued accounts|已发放账户|Cuentas emitidas/.test(((x.querySelector(".lbl") || {}).textContent) || ""));
    const kd = b && b.querySelector(".kd"); if (!kd) return;
    const C = window.V103admCount(); if (!C.overlap) return;
    let s = kd.querySelector(".v103adm-kd");
    if (!s) { s = document.createElement("span"); s.className = "v103adm-kd"; s.setAttribute("data-noi18n", ""); kd.appendChild(s); }
    setT(s, M(`台帳の行の数（アカウント ${F(C.accounts)}件＋重なり ${F(C.overlap)}行）`, `ledger rows (${F(C.accounts)} accounts + ${F(C.overlap)} overlapping)`, `台账行数（账户 ${F(C.accounts)} 个＋重叠 ${F(C.overlap)} 行）`, `filas (${F(C.accounts)} cuentas + ${F(C.overlap)} superpuestas)`));
  }

  /* ══════════ 描いたあとに足す ══════════ */
  function paint() {
    try {
      ver();
      if (!v103admIs()) return;
      V103ADM.n.paint++;
      if (on("count")) statusCard();
      kpi();
      kpiAcct();
      people();
      tot();
      csvPaint();
    } catch (e) { err("paint", e); }
  }
  window.v103admPaint = paint;
  let T = 0;
  const soon = () => { if (T) return; T = setTimeout(() => { T = 0; paint(); }, 120); };
  try { new MutationObserver(() => soon()).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("obs", e); }
  const RD = window.RDX;
  if (RD && RD.page && typeof RD.page.adm === "function" && !RD.page.adm.__v103adm) {
    const p0 = RD.page.adm;
    const f = function () { const r = p0.apply(this, arguments); soon(); return r; };
    f.__v103adm = 1;
    RD.page.adm = f;
  }
  setTimeout(paint, 0);
})();
