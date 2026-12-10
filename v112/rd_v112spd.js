/* 22.12 spd（画面の側）：ログインの待ちの表示を1つにして、実際に合わせる（第23回 UAT N7・属性B の提案6）。最上位 window.V112SPD（logic_v2212spd.js と同じ）。
   ・いま何をしているか（5つの段階を実際の出来事で区切る）・止まっていない印（回る印〔画面が忙しい間も動く〕と、経過の秒）
   ・あと何秒か（実測の既定＋この端末の記録〔荷主と物流会社で分ける〕の真ん中から）
   ・遅いとき：「いつもより時間がかかっています。止まってはいません（あと約◯秒）」とその理由（サーバーの返事待ち／この端末で画面づくり）
   ・とても遅いとき：読み込み直すボタン（ページの中の部品。ブラウザの確認の窓は使わない）
   ・鍵が外れたあと、画面がまだ重い間（仕上げ）：下に小さな札（押せる。画面をふさがない）
   前の2つの表示（rd_v92all の「中央値◯秒」の窓・22.10 spd の「あと約 20 秒」の覆い）は、切り替え hideOld が入っている間は出さない。
   style 属性・インラインの onclick は使わない（CSP）。外から来る文字は使わない（自分の決まった文だけ・textContent）。1秒ごとの更新はログインの間だけ。
   切り替え：V112SPD.sw の prog（表示）・tail（仕上げの札）・alt（読み込み直す）・hideOld。 */
(function () {
  "use strict";
  const W = window, DOC = document;
  const V = (W.V112SPD = W.V112SPD || {});
  if (V.__rd) return;
  V.__rd = 1;
  V.sw = Object.assign({ stage: true, hideOld: true, prog: true, tail: true, alt: true }, V.sw || {});
  V.opt = V.sw;
  V.n = V.n || {};
  ["prog", "slow", "vslow", "tail", "reload"].forEach((k) => { if (V.n[k] == null) V.n[k] = 0; });
  V.errs = V.errs || [];
  const err = V.e || ((k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = s; V.errs.push(s); } catch (x) { /* */ } });
  const lang = V.lang || (() => 0);
  const M = function () { const a = arguments; return a[lang()] || a[0]; };
  const now = () => (W.performance && performance.now ? performance.now() : Date.now());
  const locked = () => { try { return !!(DOC.body && DOC.body.classList.contains("locked")); } catch (e) { return false; } };
  const el = (tag, cls, txt) => { const e = DOC.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const setTxt = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const tog = (e, c, on) => { if (e && e.classList.contains(c) !== !!on) e.classList.toggle(c, !!on); };

  let box = null, tail = null, tick = 0;
  function mk() {
    if (box && box.isConnected) return box;
    box = el("div", "v112spd-lp");
    box.id = "v112spdLp";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    const c = el("div", "v112spd-c");
    const h = el("div", "v112spd-h");
    const sp = el("span", "v112spd-spin"); sp.setAttribute("aria-hidden", "true");
    h.appendChild(sp);
    h.appendChild(el("span", "v112spd-t", ""));
    h.appendChild(el("span", "v112spd-sec", ""));
    c.appendChild(h);
    c.appendChild(el("p", "v112spd-now", ""));
    const pg = el("progress", "v112spd-bar"); pg.max = 100; pg.value = 0;
    c.appendChild(pg);
    c.appendChild(el("p", "v112spd-left", ""));
    c.appendChild(el("ol", "v112spd-st"));
    c.appendChild(el("p", "v112spd-why", ""));
    const alt = el("div", "v112spd-alt");
    alt.appendChild(el("p", "v112spd-altp", ""));
    const b = el("button", "v112spd-rl", ""); b.type = "button";
    b.addEventListener("click", () => { try { V.n.reload++; W.location.reload(); } catch (e) { err("reload", e); } });
    alt.appendChild(b);
    c.appendChild(alt);
    c.appendChild(el("p", "v112spd-src", ""));
    box.appendChild(c);
    DOC.body.appendChild(box);
    return box;
  }
  function mkTail() {
    if (tail && tail.isConnected) return tail;
    tail = el("div", "v112spd-tail");
    tail.id = "v112spdTail";
    tail.setAttribute("role", "status");
    const sp = el("span", "v112spd-spin"); sp.setAttribute("aria-hidden", "true");
    tail.appendChild(sp);
    tail.appendChild(el("span", "v112spd-tt", ""));
    DOC.body.appendChild(tail);
    return tail;
  }
  function off() {
    try { if (box) box.remove(); } catch (e) { /* */ } box = null;
    try { if (tail) tail.remove(); } catch (e) { /* */ } tail = null;
    if (tick) { clearInterval(tick); tick = 0; }
    if (V.watchOff) V.watchOff();
  }
  V.off = off;
  const secs = (s) => M(s + "秒", s + " s", s + " 秒", s + " s");
  const leftTxt = (s) => M("あと約 " + s + " 秒", "About " + s + " s left", "还需约 " + s + " 秒", "Faltan unos " + s + " s");

  // 今の段階のあと何秒：目安を過ぎても 0 にしない（過ぎたら、その段階の目安の 4割〔2〜10秒〕を足し続ける＝正直に「まだかかる」）
  function plan() {
    const LP = V.lp || {};
    const E = V.est ? V.est(LP.role || "ship") : [{ e: 3, up: 11 }, { e: 10, up: 20 }, { e: 2, up: 10 }, { e: 6, up: 14 }, { e: 10, up: 20 }];
    const t = now();
    const st = Math.min(5, LP.st || 1);
    const i = st - 1;
    const inCur = Math.max(0, (t - (LP.at[i] || t)) / 1000);
    const pad = Math.min(10, Math.max(2, E[i].e * 0.4));
    // 目安までは減っていく。目安を過ぎたら、上限（記録の最大の 1.3倍など）までは小さな残りのまま（「いつもより時間がかかっています」を出す）。上限も過ぎたら、待った時間の 3割（長く待つほど、正直に長めに）。
    //   （12/10 直し：目安を過ぎた瞬間に「あと」が大きく増えないように、目安から上限までは小さな残り〔pad の半分〕で止めておく）
    const curLeft = Math.max(E[i].e - inCur, inCur <= E[i].up ? pad * 0.5 : Math.max(pad, inCur * 0.3));
    let left = curLeft;
    const last = st <= 4 ? 3 : 4; // 鍵が外れるまで（①〜④）／仕上げ（⑤）
    for (let k = i + 1; k <= last; k++) left += E[k].e;
    const elapsed = Math.max(0, (t - (LP.t0 || t)) / 1000);
    const total = E.slice(0, 4).reduce((a, x) => a + x.e, 0);
    const over = inCur > E[i].e + 3 || (st <= 4 && elapsed > total + 6);
    const slow = inCur > E[i].up || (st <= 4 && elapsed > total * 1.5 + 8);
    const vmin = +V.VSMIN || 75; // とても遅い：押してから 75秒（または目安の3倍）を過ぎ、今の段階も 30秒（またはその段階の上限）を過ぎた
    const vslow = st <= 4 && elapsed >= Math.max(vmin, total * 3) && inCur > Math.max(vmin * 0.4, E[i].up);
    return { st, i, E, inCur, left: Math.max(1, Math.ceil(left)), elapsed, total, over, slow, vslow };
  }
  V.plan = plan;

  let inDraw = 0;
  function draw() {
    if (inDraw) return;
    inDraw = 1;
    try { draw0(); } finally { inDraw = 0; }
  }
  function draw0() {
    try {
      const LP = V.lp || {};
      if (V.check) V.check();
      if (!V.sw.prog || !LP.st || LP.st >= 6) { off(); return; }
      const P = plan();
      if (P.st <= 4 && locked()) {
        if (tail) { tail.remove(); tail = null; }
        const b = mk();
        const S = V.NAMES ? V.NAMES() : [];
        setTxt(b.querySelector(".v112spd-t"), M("ログインしています", "Signing in", "正在登录", "Iniciando sesión"));
        setTxt(b.querySelector(".v112spd-sec"), M("経過 ", "", "已用 ", "") + secs(Math.floor(P.elapsed)) + M("", " elapsed", "", " transcurridos"));
        setTxt(b.querySelector(".v112spd-now"), M("いま：", "Now: ", "现在：", "Ahora: ") + (S[P.i] || "") + M("（" + P.st + "/4）", " (" + P.st + "/4)", "（" + P.st + "/4）", " (" + P.st + "/4)"));
        const pg = b.querySelector(".v112spd-bar");
        const pct = Math.max(3, Math.min(96, Math.round(100 * P.elapsed / (P.elapsed + P.left))));
        if (pg && +pg.value !== pct) pg.value = pct;
        setTxt(b.querySelector(".v112spd-left"), P.over
          ? M("いつもより時間がかかっています。止まってはいません（" + leftTxt(P.left) + "）", "This is taking longer than usual. It has not stopped (" + leftTxt(P.left).toLowerCase() + ").", "比平时花的时间更长。并没有停止（" + leftTxt(P.left) + "）", "Está tardando más de lo habitual. No se ha detenido (" + leftTxt(P.left).toLowerCase() + ").")
          : leftTxt(P.left));
        tog(b, "over", P.over);
        const ol = b.querySelector(".v112spd-st");
        if (ol && ol.children.length !== 4) { ol.textContent = ""; for (let k = 0; k < 4; k++) ol.appendChild(el("li", "", "")); }
        if (ol) Array.from(ol.children).forEach((li, k) => {
          const cls = k < P.i ? "done" : k === P.i ? "cur" : "";
          if (li.className !== cls) li.className = cls;
          setTxt(li, (k < P.i ? "✓ " : k === P.i ? "● " : "・") + (S[k] || ""));
        });
        // 遅いときの理由（どこで待っているか）
        const why = P.slow ? (P.st <= 2
          ? M("サーバーの返事を待っています。混み合っていると遅くなります。", "Waiting for the server to reply. It is slower when the server is busy.", "正在等待服务器的回复。服务器繁忙时会变慢。", "Esperando la respuesta del servidor. Tarda más cuando está ocupado.")
          : M("この端末で画面をつくっています。パソコンがほかの作業で忙しいと遅くなります。", "This device is building your screen. It is slower when the computer is busy with other work.", "正在本设备上生成画面。电脑忙于其他工作时会变慢。", "Este equipo está preparando la pantalla. Tarda más si el equipo está ocupado con otras tareas.")) : "";
        setTxt(b.querySelector(".v112spd-why"), why);
        if (P.slow && !b.__slow) { b.__slow = 1; V.n.slow++; }
        const va = !!(V.sw.alt && P.vslow);
        tog(b, "vslow", va);
        if (va) {
          if (!b.__vs) { b.__vs = 1; V.n.vslow++; }
          setTxt(b.querySelector(".v112spd-altp"), M("とても時間がかかっています。このまま待つか、ページを読み込み直してください（データは消えません）。",
            "This is taking a very long time. You can keep waiting, or reload the page (no data will be lost).",
            "花费的时间非常长。您可以继续等待，或者重新加载页面（数据不会丢失）。",
            "Está tardando mucho. Puede seguir esperando o recargar la página (no se perderán datos)."));
          setTxt(b.querySelector(".v112spd-rl"), M("ページを読み込み直す", "Reload the page", "重新加载页面", "Recargar la página"));
        }
        setTxt(b.querySelector(".v112spd-src"), (LP.role === "fwd" ? M("物流会社", "Forwarder", "物流公司", "Transitario") : M("荷主", "Shipper", "货主", "Exportador")) + "　" +
          M("目安は、実際のログインの記録（この端末の最近の回を含む）からです。", "Estimates come from real sign-in records (including recent ones on this device).", "预计时间来自实际登录记录（包括本设备最近的记录）。", "La estimación viene de inicios de sesión reales (incluidos los recientes en este equipo)."));
        return;
      }
      // 鍵が外れた：仕上げ（⑤）の札
      if (box) { box.remove(); box = null; }
      if (P.st === 5 && V.sw.tail) {
        const t = mkTail();
        if (!t.__n) { t.__n = 1; V.n.tail++; }
        setTxt(t.querySelector(".v112spd-tt"), M("仕上げています。しばらく画面の反応が遅いことがあります（" + leftTxt(P.left) + "）", "Finishing up. The screen may respond slowly for a moment (" + leftTxt(P.left).toLowerCase() + ").", "正在完成。画面可能暂时反应较慢（" + leftTxt(P.left) + "）", "Terminando. La pantalla puede responder despacio un momento (" + leftTxt(P.left).toLowerCase() + ")."));
      } else if (tail) { tail.remove(); tail = null; }
    } catch (e) { err("draw", e); off(); }
  }
  V.draw = draw;
  function on() {
    if (!V.sw.prog) return;
    V.n.prog++;
    if (V.watchOn) V.watchOn();
    draw();
    if (!tick) tick = setInterval(draw, 1000);
  }
  const prevOn = V.onStage;
  V.onStage = function (n) {
    try { if (typeof prevOn === "function" && prevOn !== V.onStage) prevOn(n); } catch (e) { err("prevOn", e); }
    if (n === 1) on();
    else if (n >= 6) off();
    else if (!inDraw) draw();
  };
  if (V.lp && V.lp.st && V.lp.st < 6) on();
  if (V.apply) V.apply();
})();
