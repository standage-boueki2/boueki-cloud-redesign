/* 22.27 spd（両版）：遅いスマホ（CPU 4倍・遅い 4G・390）で、ログインの直後などに 10〜17 秒止まり、2〜3 回に 1 回 20 秒以上固まる件（12/23）。
   調べ（tmp\qa127\spd\RESULT127.md）：止まりは 1 つの手番。アプリの描き直し（render 3〜4 秒）と、その直後に同じ手番で rd の見張り onWell（rd_v92all.js:1145）が
   呼ぶ仕上げ（RDX.after・約 200 層 7〜13 秒）が続く。解析の終わり（DOMContentLoaded）の直後の一斉の動き出しとログインが重なると、20 秒の間に手が空かず固まる。
   直し（前の層は書き換えず、上から包む）。最上位 window.V127SPD（印 __v127spd）。
   V127SPD.sw = false で 22.26 と同じ動き（読み込む前なら window.V127SPD = { sw: false } で何も包まない）。V127SPD.err＝最後のエラー・.n＝回数・.t＝時間（ms）。
   V127SPD.opt（読み込む前に window.V127SPD = { opt: {…} } でも変えられる。gate と mo は読み込む前に決める。mo は後から false にすると、それより後は列に入れない）：
     fast  （12/23 足し）ふつうの速さの機械では 22.26 と同じに動かす（覆い・分け・hold の待ちをしない）。機械の速さの目安は、解析の終わりまでの
              長い手番（50ms 超）の合計（PerformanceObserver の longtask・buffered。Chrome・Edge）が、幅の広い画面（bootW＝900px 以上）は bootMs（15 秒）・
              狭い画面（スマホ）は bootMsN（10 秒）以上なら遅い機械＝前の形
              （描き直しの前から覆う）。CPU 1倍の機械で 3〜8 秒（刷新版 1440 は 11〜13 秒）・CPU 4倍で 13.5〜47 秒（刷新版 1440 は 17〜47 秒）だった。
              （12/23 昼：初めは 11 秒にしたが、CPU 1倍の刷新版 1440 で 13.0 秒・11.0 秒になり、遅い方に入って画面が見えるまでが 17〜19 秒になったので広い画面は 15 秒に上げた。
               狭い画面は CPU 1倍で 3.0〜8.7 秒・CPU 4倍で 11.6〜36.9 秒（トライアル版 390 の 4倍で 11.6 秒の回があり、15 秒では速い方に入る）なので 10 秒）
               決まった計算を続けて 1 回測る形〔6000〜15000 件の並べ替え〕も試したが、開発ツールの CPU 4倍は止める間が粗く、4倍でも 1倍と同じ 2〜10ms の回が多く、分けられなかった）
              測れない時（Safari など）と、ふつうの速さの時は、
              ログインの描き直しの手番をそのまま走らせ（見張りの呼び出しもそのまま）、最初の仕上げ（RDX.after）が来た時に、
              描き直しが rMs（3 秒）以上かかっていたら、そこから覆いと分けを始める（前の形と同じ所で分ける）。短ければ、仕上げもその手番の中で回す
              （22.26 と同じ順）。覆いは一度も出ない。nhold（既定オフ）：最初の仕上げまで見張りの呼び出しを列に止め、短ければその場で呼ぶ
              （止めた呼び出しが仕上げの入口の中〔RDX._busy の間〕で動くことになるので、既定ではしない）
              （同じ手番の途中で bMs〔7 秒〕を超えたら切り替える形も試したが、CPU 1倍でも 2 回目の仕上げの見込みで切り替わり、画面が見えるまでが 5〜9 秒延びたのでやめた）
              （足した訳：ふつうの機械〔CPU 1倍〕で、押してから画面が見えて押せるまでが 22.26 より 5〜13 秒延びていた。覆いの下で列を回す間に、
               22.26 では画面が見えた後に動く手番まで待っていたため）
              false で、前の形（ログインの描き直しの前から必ず覆う）
     dog   （12/23 足し・試し・既定オフ）列の次の一歩を積んでから 2 秒たっても始まらない時は、積み直す（見張りの呼び出しが列に来た時と、覆いの 1 秒ごとの書き換えの時に見る）。
              刷新版 1440・CPU 4倍で、覆いの間に列が 20 秒以上進まず、最初の仕上げが覆いの中で回らないまま上限で外し、覆いの外で 12〜13 秒の手番になった回が 9 回中 2 回あったため
              （試した結果：積み直しは 1 回の覆いで 8 回動き、仕上げは覆いの中で回るようになったが、いちばん長い手番は 14.2・11.9・7.0 秒で、
              入れない時〔4.1〜13.0 秒〕よりよくならなかった。仕上げそのものが 8〜12 秒になる回と、上限で外した直後の長い手番が残るため。既定オフ）
     late  （12/23 足し・試し・既定オフ）覆いが lateMs（12 秒）を過ぎても最初の仕上げ（split）がまだ列の後ろ（見張りの呼び出しの後ろ）で待っていたら、
              1 回だけ列の先頭に移す（刷新版 1440・CPU 4倍で、見張りの呼び出しが 25 秒続いて仕上げが覆いの中で回らず、上限で外した後に
              仕上げが覆いの外で 13 秒の手番になった回があったため）
              （試した結果：刷新版 1440 は 11.7・4.1・4.7 秒、トライアル版 390 は先頭に移した仕上げそのものが 9.6 秒になり 10.2 秒。よくならないので既定オフ）
     capx  （既定オフ・試し）覆いが上限（25 秒）に来た時に、覆いの間に来た描き直し（one でまとめた分）が残っていたら、覆いを 1 回だけ capxMs（12 秒）延ばし、
              その描き直しを覆いの下で描く（仕上げも別の手番に）。オフの時は、覆いを外した次の手番で 22.26 と同じに描く
              （試した結果：刷新版 1440・CPU 4倍で、入りは 8.6・10.3 秒、切りは 13.0・8.5・4.8 秒。覆いが 40〜52 秒に延びるうえ、よくならないので既定オフ）
     hold  F：解析の終わりの後のログインは、通信（syncStart：ログインの照合とデータ）は先に流し、返事が来てから手番が空くまで（上限 3 秒）
              ログインの描き直しだけを待たせる。待つ間は 22.12 spd の窓（「画面をつくっています」）が出たまま。押した事・入れた字はそのまま
     cover F：ログインの描き直しから仕上げが終わるまで、22.12 spd の窓と同じ形の覆い（地は白）を出したままにする（途中の画面を見せない・押せない）
     split F：覆いの下で、描き直しと仕上げ（RDX.after）を別の手番に分ける。仕上げは 1 回にまとめる（覆いがある時だけ）
     pullc F：覆いの下では 22.17 well の pull（zt・zu・pi）も別の手番に（その仕上げの間だけ V117WELL.opt.pull を false にし、次の手番で V117WELL.pull() を 1 回）
     mo    F：覆いの間は、見張り（MutationObserver。この層より後に作られた物＝解析の終わりの start で作る約 100 の見張りの多く）の呼び出しを、
              その手番の中では動かさず、来た順の列に入れて 1 つずつ別の手番で呼ぶ（50ms ごとに手を返す・ときどき 1 コマ描かせて覆いの秒を進める）。
              仕上げ（split）・pull・終わり（finish）も同じ列に入れて、来た順を保つ。仕上げが #well を変えたのを見張りが見て呼ぶもう 1 回の仕上げ（echo）も、
              その手番では回さず列に 1 つだけ置く（pull は列に 1 つだけ・覆い 1 回につき echo は 6 回まで）。列が空になるまで覆いを外さない（上限 25 秒・上限で外した後も列は最後まで回す）
     prio  F：pull（zt・zu・pi を当てる・軽い）は、見張りの呼び出しの列より先に回す（ふだんは仕上げの終わりで、見張りより先に動く）。
              仕上げ（split）・もう 1 回の仕上げ（echo）は来た順のまま（先に回すと、刷新版 1440 で仕上げが 7.7 秒 → 16.5 秒に延びた＝
              先に回した見張りの呼び出しが仕上げの手間を減らしている）。false で pull も来た順
     yield F：列を回す間、400ms ごと（と重い一歩の後）は 1 コマ描かせてから setTimeout で次へ進み、それより前に積まれたふつうの手番
              （通信の返事・タイマー・開発ツールの問い合わせ）を先に通す（false で、急ぎの順番〔postTask user-blocking〕だけで回す）。
              ふつうの手番を 1 つだけ通す形（急ぎの順番に 1ms 遅らせて積む）も試したが、開発ツールの問い合わせが 25 秒通らない回があった。
              覆いを出した後の最初の一歩の前も同じ（12/23 足し）。ふつうの手番を通す時は yMs（20ms）空ける（0 だと、開発ツールの問い合わせが 25 秒通らない回があった）。
              前の一歩の後ろ（その手番の終わりに動く、この層より前に作られた見張りの呼び出し）が 250ms を超えた時も、次の一歩の前にふつうの手番を通す
     boot  （既定オフ・決め：試せていないため）F：ログインした後に解析が終わった時（読み込みの途中でログインした・ログインしたまま読み込み直した）も、解析の終わりの最初の仕上げ
              （それまで止めていた内側の層が初めて全部動く・7〜13 秒）を同じ覆い（「画面を仕上げています」）の下で別の手番に分け、pull も分ける
     one   A：覆いの間に来た描き直し（人が押したもの以外）は、覆いを外した次の手番で 1 回にまとめて 22.26 と同じに描く（覆いの上限 25 秒は、タイマーのほか列を回すたびにも見る）
     rqin  （既定オフ・決め）A の描き直しを、覆いが 15 秒までなら覆いの下で描く（仕上げもまた別の手番に）。オンにすると、トライアル版 390 の最初のホームで
              相手の一覧の「FOB 神戸（Kobe）」が「引渡条件 FOB（神戸港・Kobe）」（22.26 ui1 F42 の言い直し）に変わって見えた（22.26 は最初も最後も「FOB 神戸（Kobe）」）
     quiet B：重い見直し（1.5 秒ごとなど・この層より後に始まった物）は、仕上げの直後 1.2 秒と覆いの間は回さない。
              画面の印（キー・#well の部品の数と字の長さ・幅・言語など）が前に回した後と同じなら回さない（6 秒に 1 回は必ず回す）
     gate  （既定オフ・決め：全画面の突き合わせで AI商社マンの「01」の数〔7→8〕と書類の「直す 2つ」が変わったため）E：21.94 r9p の boot gate を、いちばん外の仕上げにかけ直す（22.16 から層が前の関数の印 __rdGate を写すため、外側の約 60 層に効いていなかった）。
              仕上げの後の見張りの空回り（何も変わっていない仕上げ）を飛ばす。かけ直すのは解析の終わりの後（読み込み中の動きは 22.26 と同じ）
     pull  C：覆いの外でも pull を別の手番に（既定 false：1 コマ、zt・zu・pi を当てる前の画面が見えることがあるため）
   常時の見張り（MutationObserver・短い間隔のタイマー）は置かない（覆いの間だけ 1 秒ごとに経過の秒を書き換える）。外から来る文字は使わない。 */
(function () {
  "use strict";
  const W = window, D = document, H = D.documentElement;
  const pre = W.V127SPD === false ? { sw: false } : (W.V127SPD && typeof W.V127SPD === "object" ? W.V127SPD : {});
  if (pre.__v127spd) return;
  const OPT = Object.assign({ fast: true, bootMs: 15000, bootMsN: 10000, bootW: 900, rMs: 3000, nhold: false, yMs: 20, late: false, lateMs: 12000, dog: false, capx: false, capxMs: 12000, hold: true, cover: true, split: true, pullc: true, mo: true, yield: true, prio: true, rqin: false, boot: false, one: true, quiet: true, gate: false, pull: false }, pre.opt || {});
  const V = (W.V127SPD = pre);
  V.__v127spd = 1; V.ver = "22.27 spd"; V.err = null; V.errs = []; V.opt = OPT;
  if (V.sw == null) V.sw = true;
  V.n = { hold: 0, holdMs: 0, cover: 0, split: 0, merge: 0, rq: 0, qWrap: 0, qRun: 0, qSkip: 0, ssWrap: 0, afWrap: 0, moQ: 0, moRun: 0, job: 0 };
  V.t = {};
  V.tl = []; // 道のり（試験・調べ用）：[ページの中の時刻 ms, 出来事, ms]
  if (V.sw === false) return; // 何も包まない（22.26 と同じ）
  const now = () => (W.performance && performance.now ? performance.now() : Date.now());
  const err = (k, e) => { try { V.err = k + "：" + String((e && (e.stack || e.message)) || e).slice(0, 300); V.errs.push(V.err); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  const on = (k) => V.sw !== false && OPT[k] !== false;
  const locked = () => { try { return !!(D.body && D.body.classList.contains("locked")); } catch (e) { return false; } };
  /* eslint-disable no-undef */
  const ses = () => { try { return typeof SES !== "undefined" ? SES : null; } catch (e) { return null; } };
  /* eslint-enable no-undef */
  const tl = (ev, ms) => { try { V.tl.push([Math.round(now()), ev, ms == null ? "" : Math.round(ms)]); if (V.tl.length > 60) V.tl.shift(); } catch (e) { /* 記録だけ */ } };
  const OURS = new WeakSet();
  const copyKeys = (a, b, noGate) => { try { Object.keys(a).forEach((k) => { if (noGate && k === "__rdGate") return; try { if (!(k in b)) b[k] = a[k]; } catch (e) { /* 無視 */ } }); } catch (e) { /* 無視 */ } };
  // 今の状態（試験・調べ用）
  const S = (V.s = { capT: 0, capx: 0, nat: 0, natHold: 0, natAt: 0, natSrc: null, cv: null, cvAt: 0, armed: 0, pend: 0, inRun: 0, rq: 0, round: 0, enterTok: 0, wd: 0, lastWork: 0, inRender: 0, pullSave: undefined, tick: 0, cap: 0 });
  let dclAt = 0;

  /* ═════════ fast：機械の速さの目安＝解析の終わりまでの長い手番（50ms 超）の合計（Chrome・Edge。見られない時は null） ═════════ */
  // 読み込みの途中の 1 回だけ（解析の終わりの 5 秒後に止める）。この層より前の長い手番も buffered で届く
  const BOOT = (V.boot = { ok: 0, sum: 0, n: 0, max: 0, done: 0 });
  try {
    const PO = W.PerformanceObserver;
    if (on("fast") && PO && Array.isArray(PO.supportedEntryTypes) && PO.supportedEntryTypes.indexOf("longtask") >= 0) {
      const add = (L) => { for (let i = 0; i < L.length; i++) { const e = L[i]; if (dclAt && e.startTime > dclAt) continue; BOOT.sum += e.duration; BOOT.n++; if (e.duration > BOOT.max) BOOT.max = e.duration; } };
      const po = new PO((l) => { if (!BOOT.done) add(l.getEntries()); });
      po.observe({ type: "longtask", buffered: true });
      BOOT.ok = 1;
      BOOT.take = () => { if (!BOOT.done) { try { add(po.takeRecords()); } catch (e) { /* 無視 */ } } }; // まだ届いていない分も（決める時に）
      BOOT.stop = () => { if (BOOT.done) return; BOOT.take(); BOOT.done = 1; try { po.disconnect(); } catch (e) { /* 無視 */ } BOOT.sum = Math.round(BOOT.sum); BOOT.max = Math.round(BOOT.max); };
    }
  } catch (e) { err("bootLt", e); }
  // true＝遅い機械（前の形：描き直しの前から覆う）・false＝ふつうの速さ（22.26 と同じに走らせる・待たせない）・null＝分からない（描き直しの長さで決める）
  function bootSlow() {
    if (!on("fast")) return true;
    if (!BOOT.ok || !dclAt) return null;
    if (BOOT.take) BOOT.take();
    const nar = (W.innerWidth || 1e4) < (+OPT.bootW || 900);
    return BOOT.sum >= (nar ? +OPT.bootMsN || 10000 : +OPT.bootMs || 15000);
  }
  V.bootSlow = bootSlow;

  /* ═════════ F hold：ログインの描き直しだけを、手番が空くまで待たせる ═════════ */
  // 手番が空いた＝40ms のタイマーが 2 回続けて遅れずに来た。上限を過ぎたら必ず進む。最後に 1 コマ描かせて（待ちの窓の「画面をつくっています」を出してから）進む
  function waitQuiet(max) {
    return new Promise((res) => {
      const t0 = now(); let ok = 0, exp = t0 + 40;
      const done = () => {
        let d = 0; const fin = () => { if (d) return; d = 1; res(); };
        try { requestAnimationFrame(() => setTimeout(fin, 0)); } catch (e) { fin(); }
        setTimeout(fin, 150);
      };
      const step = () => {
        const t = now();
        ok = t - exp < 25 ? ok + 1 : 0;
        if (ok >= 2 || t - t0 >= max) { done(); return; }
        exp = t + 40; setTimeout(step, 40);
      };
      setTimeout(step, 40);
    });
  }
  V.waitQuiet = waitQuiet;
  // ログインの画面から押した syncStart か（SES はもう入っている・鍵がかかっている・ログインの窓がある）
  const loginish = () => { try { const s = ses(); return !!(s && s.t === "trial" && locked() && D.getElementById("lgv")); } catch (e) { return false; } };
  const postBoot = () => { const B = W.__rdBoot; return !!(dclAt && (!B || !B.on)); };
  function gateEnter(x, ok) {
    const fail = ok && x && x.ok === false;
    const sl = bootSlow(); V.t.boot = BOOT.ok ? Math.round(BOOT.sum) : null; V.t.bootSlow = sl;
    const go = () => {
      if (!fail && locked() && D.getElementById("lgv")) { if (sl !== true && on("cover")) natOn(); else coverOn(); }
      if (ok) return x;
      throw x;
    };
    if (fail || !postBoot()) return go();
    if (sl === false) return go(); // ふつうの速さ：待たせない
    if (!on("hold") || now() - dclAt > 60000) return go();
    V.n.hold++;
    const t0 = now();
    tl("hold");
    return waitQuiet(3000).then(() => { const d = Math.round(now() - t0); V.t.hold = d; V.n.holdMs += d; tl("held", d); return go(); });
  }
  let ssDepth = 0;
  function wrapSS() {
    try {
      /* eslint-disable no-undef, no-global-assign */
      if (typeof syncStart !== "function" || OURS.has(syncStart)) return;
      const prev = syncStart;
      const f = function () {
        if (ssDepth > 0 || V.sw === false || !(on("hold") || on("cover"))) return prev.apply(this, arguments);
        const lg = loginish();
        ssDepth++;
        let p;
        try { p = prev.apply(this, arguments); } finally { ssDepth--; }
        if (!lg) return p;
        V.t.ss0 = Math.round(now());
        return Promise.resolve(p).then((x) => { V.t.ss1 = Math.round(now()); return gateEnter(x, true); }, (e) => gateEnter(e, false));
      };
      copyKeys(prev, f, false);
      OURS.add(f);
      try { syncStart = f; } catch (e) { W.syncStart = f; }
      if (W.syncStart !== f) W.syncStart = f;
      /* eslint-enable no-undef, no-global-assign */
      V.n.ssWrap++;
    } catch (e) { err("wrapSS", e); }
  }

  /* ═════════ F cover：ログインの描き直しから仕上げが終わるまでの覆い ═════════ */
  const SP = () => W.V112SPD || null;
  const M = function () { const P = SP(); if (P && typeof P.M === "function") return P.M.apply(null, arguments); return arguments[0]; };
  const setTxt = (e, t) => { if (e && e.textContent !== t) e.textContent = t; };
  const el = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  function mkBox() {
    const box = el("div", "v112spd-lp");
    const c = el("div", "v112spd-c");
    const h = el("div", "v112spd-h");
    const sp = el("span", "v112spd-spin"); sp.setAttribute("aria-hidden", "true");
    h.appendChild(sp); h.appendChild(el("span", "v112spd-t", "")); h.appendChild(el("span", "v112spd-sec", ""));
    c.appendChild(h);
    c.appendChild(el("p", "v112spd-now", ""));
    const pg = el("progress", "v112spd-bar"); pg.max = 100; pg.value = 50;
    c.appendChild(pg);
    c.appendChild(el("p", "v112spd-left", ""));
    c.appendChild(el("ol", "v112spd-st"));
    c.appendChild(el("p", "v112spd-why", ""));
    box.appendChild(c);
    return box;
  }
  function paintCover() {
    const cv = S.cv; if (!cv) return;
    try {
      const P = SP();
      const N = P && typeof P.NAMES === "function" ? P.NAMES() : [];
      const LP = (P && P.lp) || {};
      const boot = S.kind === "boot";
      setTxt(cv.querySelector(".v112spd-t"), boot ? M("画面を仕上げています", "Finishing your screen", "正在完成画面", "Terminando la pantalla") : M("ログインしています", "Signing in", "正在登录", "Iniciando sesión"));
      const el2 = Math.max(0, Math.floor((now() - (boot ? S.cvAt : (LP.t0 || S.cvAt))) / 1000));
      setTxt(cv.querySelector(".v112spd-sec"), M("経過 ", "", "已用 ", "") + M(el2 + "秒", el2 + " s", el2 + " 秒", el2 + " s") + M("", " elapsed", "", " transcurridos"));
      if (boot) {
        setTxt(cv.querySelector(".v112spd-now"), M("いま：読み込みの最後に、画面の仕上げをまとめて行っています", "Now: finishing the screen at the end of loading", "现在：加载的最后，正在统一完成画面", "Ahora: terminando la pantalla al final de la carga"));
        setTxt(cv.querySelector(".v112spd-left"), M("この間は押せません。終わるとそのまま使えます（入れた字は消えません）", "You cannot tap during this. When it ends you can continue (what you typed is kept).", "此期间无法点击。完成后可直接继续使用（已输入的文字不会消失）。", "No se puede tocar mientras tanto. Al terminar puede continuar (lo escrito se conserva)."));
        const pg0 = cv.querySelector(".v112spd-bar"); if (pg0) pg0.removeAttribute("value"); // 進み具合の分からない棒（動く）
        return;
      }
      setTxt(cv.querySelector(".v112spd-now"), M("いま：", "Now: ", "现在：", "Ahora: ") + (N[3] || M("画面をつくっています", "Building your screen", "正在生成画面", "Preparando la pantalla")) + M("（4/4）", " (4/4)", "（4/4）", " (4/4)"));
      let left = 0;
      try { if (P && typeof P.plan === "function") left = P.plan().left || 0; } catch (e) { left = 0; }
      // 残りの目安（22.12 spd の見込み）。見込みを過ぎたら「もう少し」と出す（止まった数を出したままにしない）
      setTxt(cv.querySelector(".v112spd-left"), left > 0 ? M("あと約 " + left + " 秒", "About " + left + " s left", "还需约 " + left + " 秒", "Faltan unos " + left + " s") : M("もう少しで終わります", "Almost done", "马上就好", "Casi listo"));
      const pg = cv.querySelector(".v112spd-bar");
      if (pg) { const pct = Math.max(3, Math.min(96, left > 0 ? Math.round(100 * el2 / (el2 + left)) : 90)); if (+pg.value !== pct) pg.value = pct; }
      const ol = cv.querySelector(".v112spd-st");
      if (ol && N.length >= 4) {
        if (ol.children.length !== 4) { ol.textContent = ""; for (let k = 0; k < 4; k++) ol.appendChild(el("li", "", "")); }
        Array.from(ol.children).forEach((li, k) => { const cls = k < 3 ? "done" : "cur"; if (li.className !== cls) li.className = cls; setTxt(li, (k < 3 ? "✓ " : "● ") + (N[k] || "")); });
      }
      setTxt(cv.querySelector(".v112spd-why"), "");
    } catch (e) { err("paint", e); }
  }
  // fast：ログインの描き直しの手番は、まず 22.26 と同じに走らせる（覆いも分けもしない）。遅いと分かった所で覆いと分けを始める
  function natOn() {
    if (S.nat || S.cv || !D.body) return;
    S.nat = 1; S.natAt = now(); S.armed = on("split") ? 1 : 0; S.natHold = on("mo") && OPT.nhold === true ? 1 : 0; tl("nat");
    try { const lp = D.getElementById("v112spdLp"); S.natSrc = lp ? lp.cloneNode(true) : null; } catch (e) { S.natSrc = null; }
    // この手番（とその後ろの見張りの呼び出し）が終わった：切り替えなかった＝ふつうの速さ。覆いは一度も出さない
    setTimeout(() => {
      if (!S.nat) return;
      // 仕上げが来ないまま手番が終わり、見張りの呼び出しを列に止めている：前の形（覆いの下で列を回す）に
      if (S.natHold && qn()) { switchSlow("nodraw"); if (S.cv && !S.pend && !(on("mo") && (qn() || jqOn))) finish(); return; }
      S.nat = 0; S.natHold = 0; S.armed = 0; S.natSrc = null; V.n.fast = (V.n.fast || 0) + 1; V.t.fast = Math.round(now() - S.natAt); tl("fast", V.t.fast);
    }, 0);
  }
  // fast：止めていた見張りの呼び出しを、いまの手番の中で来た順に全部呼ぶ（ふだんなら、もう呼ばれていた物）
  function flushJQ() {
    let n = 0;
    while (JQ.size && n < 500) {
      const [k, e] = JQ.entries().next().value; JQ.delete(k); n++;
      try { if (e.run) e.run(); else { V.n.moRun++; e.cb.call(e.self, e.recs, k); } } catch (x) { if (e.run) err("flush", x); else setTimeout(() => { throw x; }, 0); }
    }
    V.n.flush = (V.n.flush || 0) + n;
  }
  function switchSlow(why) {
    if (!S.nat) return false;
    S.nat = 0; S.natHold = 0; V.n.slow = (V.n.slow || 0) + 1; V.t.slowAt = Math.round(now() - S.natAt); V.t.slowWhy = why; tl("slow " + why, V.t.slowAt);
    const ok = coverOn("login");
    S.natSrc = null;
    return ok;
  }
  V.switchSlow = switchSlow;
  function coverOn(kind) {
    if (!on(kind === "boot" ? "boot" : "cover") || S.cv || !D.body) return false;
    try {
      S.kind = kind === "boot" ? "boot" : "login";
      const src = S.kind === "login" ? (D.getElementById("v112spdLp") || S.natSrc) : null;
      const cv = src ? src.cloneNode(true) : mkBox();
      cv.removeAttribute("id"); cv.classList.remove("vslow", "over");
      cv.id = "v127spdCv"; cv.classList.add("v112spd-lp", "v127spd-cv");
      cv.setAttribute("role", "status"); cv.setAttribute("aria-live", "polite"); cv.setAttribute("aria-busy", "true");
      const rl = cv.querySelector(".v112spd-rl"); // 写した「読み込み直す」の押せる物は、ここで押せるようにする（とても遅い時だけ見える）
      if (rl) rl.addEventListener("click", () => { try { W.location.reload(); } catch (e) { /* 無視 */ } });
      S.cv = cv; S.cvAt = now(); S.yd0 = 0; S.late = 0; S.round = 0; S.rq = 0; S.echoN = 0; S.aq = 0; S.pullQ = 0; V.n.cover++; tl("cover");
      paintCover();
      D.body.appendChild(cv);
      H.classList.add("v127spd-on");
      S.tick = setInterval(() => { paintCover(); jqDog(); }, 1000);
      S.capT = S.cvAt + 25000; S.capx = 0;
      S.cap = setTimeout(() => coverOff("cap"), 25000);
      if (on("split") && S.kind === "login") S.armed = 1;
      if (on("one")) wrapRender();
      // ログインの描き直しは、この手番の中（このあとすぐ）。それより後の手番の描き直しは「まとめる」側
      S.enterTok = 1;
      setTimeout(() => { S.enterTok = 0; if (S.cv && S.armed && !S.pend && !(on("mo") && (qn() || jqOn))) { S.armed = 0; V.t.coverWhy0 = "nodraw"; finish(); } }, 0);
      return true;
    } catch (e) { err("coverOn", e); coverOff("err"); return false; }
  }
  function coverOff(why) {
    if (!S.cv) return;
    // capx：上限で、覆いの間に来た描き直し（まとめた分）が残っていたら、覆いを 1 回だけ capxMs 延ばして、その描き直しを覆いの下で描く（その仕上げも別の手番に）
    if (why === "cap" && on("capx") && !S.capx && S.rq && !S.inRender) {
      S.capx = 1; V.n.capx = (V.n.capx || 0) + 1; tl("capx");
      const ms = +OPT.capxMs || 12000;
      clearTimeout(S.cap); S.capT = now() + ms; S.cap = setTimeout(() => coverOff("cap"), ms);
      S.rq = 0; S.round++; V.n.rq++;
      S.armed = on("split") ? 1 : 0;
      S.enterTok = 1;
      renderNow();
      setTimeout(() => { S.enterTok = 0; if (S.cv && S.armed && !S.pend && !(on("mo") && (qn() || jqOn))) { S.armed = 0; finish(); } }, 0);
      if (!S.armed && !S.pend) soon(finish);
      return;
    }
    try { S.cv.remove(); } catch (e) { /* 無視 */ }
    V.t.cover = Math.round(now() - S.cvAt); V.t.coverWhy = why; tl("off " + why, V.t.cover);
    V.t.offQ = qn() + "/" + (jqOn ? "on" : "-") + "/" + (jqSched ? Math.round(now() - jqSched) : "-"); // 外した時の列の残り・列が回っているか・次の一歩を積んでからの ms
    const p0 = S.pend && !S.inRun;
    S.cv = null; S.armed = 0; S.pend = 0;
    // 上限で外した時に、まだ回していない仕上げが残っていたら回す（まとめて止めた分を落とさない）
    if (p0) soon(() => { try { const R = W.RDX; if (R && typeof R.after === "function") R.after(); } catch (e) { err("afterCap", e); } });
    clearInterval(S.tick); clearTimeout(S.cap); S.tick = 0; S.cap = 0;
    H.classList.remove("v127spd-on");
    // まとめて待たせていた描き直しが残っていたら（覆いが 15 秒を過ぎた・上限・エラーの時）、覆いを外した次の手番で描く（22.26 と同じ描き直し）
    if (S.rq) { S.rq = 0; setTimeout(() => { if (!S.cv) renderNow(); else S.rq = 1; }, 0); }
  }
  V.coverOff = coverOff;
  function renderNow() {
    S.inRender = 1; tl("render");
    try { if (typeof W.render === "function") W.render(); } catch (e) { err("render", e); } finally { S.inRender = 0; }
  }

  /* ═════════ F split：覆いの下で、描き直しと仕上げを別の手番に ═════════ */
  // 次の手番に（ほかのタイマーより先に：postTask の user-blocking → MessageChannel → setTimeout）
  function soon(fn) {
    try { if (W.scheduler && typeof W.scheduler.postTask === "function") { W.scheduler.postTask(fn, { priority: "user-blocking" }).catch((e) => err("soon", e)); return; } } catch (e) { /* 次へ */ }
    try { const ch = new MessageChannel(); ch.port1.onmessage = () => fn(); ch.port2.postMessage(0); return; } catch (e) { /* 次へ */ }
    setTimeout(fn, 0);
  }
  // 1 コマ描かせてから（覆いの経過の秒と進み具合を描いてから）次の手番へ。描けない時（裏のタブなど）は、いまの手番の後 150ms で進む
  function soonP(fn) {
    let d = 0; const go = () => { if (d) return; d = 1; soon(fn); };
    try { requestAnimationFrame(() => { paintCover(); go(); }); } catch (e) { go(); }
    setTimeout(() => setTimeout(go, 150), 0); // 待ちの上限は、いまの手番が終わってから数える
  }
  // 1 コマ描かせてから、ふつうの順番（setTimeout）で次へ：列が長く続く時も、それより前に積まれたふつうの手番
  // （通信の返事・タイマー・開発ツールの問い合わせなど）を先に通す（列だけが 20 秒以上続けて走らないように）
  function soonY(fn) {
    let d = 0; const go = () => { if (d) return; d = 1; V.n.yield = (V.n.yield || 0) + 1; setTimeout(fn, +OPT.yMs || 0); };
    try { requestAnimationFrame(() => { paintCover(); go(); }); } catch (e) { go(); }
    setTimeout(() => setTimeout(go, 150), 0);
  }
  function kick() { if (on("mo")) jq(runSplit, "split"); else soonP(runSplit); }
  // 次の一歩（mo のときは列の最後に・そうでなければ 1 コマ描かせてから）
  const next = (fn, nm) => { if (on("mo")) jq(fn, nm); else soonP(fn); };
  function runSplit() {
    if (!S.pend) return;
    S.pend = 0; S.inRun = 1;
    // pullc：22.17 well の pull（仕上げの終わりに zt・zu・pi を当てる）は、この仕上げの中では呼ばず、次の手番で 1 回だけ呼ぶ
    const P = W.V117WELL;
    const usePull = on("pullc") && !!P && !!P.opt && P.opt.pull !== false && typeof P.pull === "function";
    if (usePull) P.opt.pull = false;
    const t0 = now();
    try { const R = W.RDX; if (R && typeof R.after === "function") R.after(); } catch (e) { err("split", e); } finally { S.inRun = 0; S.lastWork = now(); if (usePull) P.opt.pull = true; }
    V.t.split = Math.round(now() - t0); tl("split", now() - t0);
    if (usePull) { if (on("mo")) pullQ(); else next(() => { pullNow(); next(finish, "finish"); }, "pull"); }
    if (!usePull || on("mo")) next(finish, "finish");
  }
  function pullNow() { const P = W.V117WELL; const t1 = now(); try { if (P && typeof P.pull === "function") P.pull(); } catch (e) { err("pull", e); } V.t.pull = Math.round(now() - t1); tl("pull", now() - t1); }
  // pull は覆いの間に 1 つだけ列に置く（仕上げのたびに置かない）
  function pullQ() { if (S.pullQ) return; S.pullQ = 1; jq(() => { S.pullQ = 0; pullNow(); }, "pull", 1); }
  // echo：覆いの間に、仕上げの外から来た仕上げの呼び出し（仕上げが #well を変えたのを見張りが見て、もう 1 回呼ぶ）は、
  // その手番では回さず列に 1 つだけ置いて別の手番で回す（pull はその中では呼ばず、列の pull に任せる）。覆い 1 回につき 6 回まで（それより後はその場で回す）
  function echoQ() {
    if (S.aq) { V.n.merge++; return true; }
    if ((S.echoN || 0) >= 6) return false;
    S.aq = 1; S.echoN = (S.echoN || 0) + 1; V.n.echo = (V.n.echo || 0) + 1;
    jq(() => {
      S.aq = 0;
      const P = W.V117WELL;
      const usePull = on("pullc") && !!P && !!P.opt && P.opt.pull !== false && typeof P.pull === "function";
      if (usePull) P.opt.pull = false;
      S.inRun = 1; const t0 = now();
      try { const R = W.RDX; if (R && typeof R.after === "function") R.after(); } catch (e) { err("echo", e); } finally { S.inRun = 0; S.lastWork = now(); if (usePull) P.opt.pull = true; }
      tl("echo", now() - t0);
      if (usePull) pullQ();
    }, "echo");
    return true;
  }
  function finish() {
    if (!S.cv) return;
    // 列にまだ見張りの呼び出しが残っていたら、その後にもう一度（覆いを外すのは列が空になってから）
    if (on("mo") && qn()) { if (now() < (S.capT || S.cvAt + 25000) - 1000) { jq(finish, "finish"); return; } if (on("capx")) { coverOff("cap"); return; } }
    if (S.rq && S.round < 2 && on("rqin") && now() - S.cvAt < 15000) {
      // 覆いの間に来た描き直しを、ここで 1 回にまとめて描く（その仕上げもまた別の手番に）
      S.rq = 0; S.round++; V.n.rq++; tl("rq " + S.round);
      S.armed = on("split") ? 1 : 0;
      const tok = () => { S.enterTok = 0; if (S.cv && S.armed && !S.pend && !(on("mo") && (qn() || jqOn))) { S.armed = 0; finish(); } };
      S.enterTok = 1;
      renderNow();
      setTimeout(tok, 0);
      if (!S.armed && !S.pend) soon(finish);
      return;
    }
    coverOff("done");
  }
  // RDX.after の包み（いちばん外）：覆いの直後の最初の仕上げは、この手番では動かさず、次の手番で 1 回だけ動かす
  function mkW(f) {
    const w = function () {
      let tA = 0;
      if (S.wd === 0 && V.sw !== false) {
        // fast：最初の仕上げで、描き直しが rMs 以上かかっていたら遅い機械（ここから覆いと分け）。短ければ止めていた見張りの呼び出しを呼んでから、この仕上げをそのまま回す
        if (S.nat) {
          if (S.armed) {
            S.armed = 0;
            if (now() - S.natAt >= (+OPT.rMs || 3000)) switchSlow("render");
            else { S.natHold = 0; tl("fastgo", now() - S.natAt); flushJQ(); tA = now(); }
          }
        }
        if (S.armed) { S.armed = 0; S.pend = 1; V.n.split++; tl("defer" + (W.RDX && W.RDX._busy ? " well" : "")); kick(); return undefined; }
        if (S.pend && !S.inRun) { V.n.merge++; return undefined; }
        if (S.cv && on("mo") && on("split") && !S.inRun && !S.enterTok && echoQ()) return undefined;
      }
      S.wd++;
      try { return f.apply(this, arguments); } finally { S.wd--; if (S.wd === 0) { S.lastWork = now(); if (tA) V.t.natA = Math.round(now() - tA); } }
    };
    copyKeys(f, w, on("gate"));
    OURS.add(w);
    V.n.afWrap++;
    return w;
  }
  function hookAfter() {
    try {
      const R = W.RDX;
      if (!R || typeof R !== "object" || R.__v127spdAfter) return;
      const d = Object.getOwnPropertyDescriptor(R, "after");
      let get0, set0;
      if (d && typeof d.get === "function" && typeof d.set === "function") { get0 = d.get; set0 = d.set; }
      else { let cur = R.after; get0 = function () { return cur; }; set0 = function (f) { cur = f; }; }
      const put = (f) => {
        if (typeof f !== "function" || OURS.has(f)) { set0.call(R, f); return; }
        const w = mkW(f);
        set0.call(R, w);
        // gate にかけ直したとき、外から見える関数（gate の包み）にも、層が見る印（__v119fwd など）を写す
        try { const g = get0.call(R); if (g !== w && typeof g === "function") copyKeys(f, g, true); } catch (e) { /* 無視 */ }
      };
      Object.defineProperty(R, "after", { configurable: true, enumerable: true, get() { return get0.call(R); }, set(f) { put(f); } });
      R.__v127spdAfter = 1;
      put(get0.call(R));
    } catch (e) { err("hookAfter", e); }
  }

  /* ═════════ F mo：覆いの間の見張りの呼び出しを、来た順の列で 1 つずつ別の手番に ═════════ */
  // 列：Map（入れた順）。見張りは見張りごとに 1 つ（記録はまとめる＝ふだんの MutationObserver と同じ）、仕上げなどの一歩は 1 つずつ
  const JQ = (V.jq = new Map());
  let jqOn = 0, jqPaint = 0, jqLast = 0, jqYd = 0;
  // 先の列（PQ）：仕上げ（split）・もう 1 回の仕上げ（echo）・pull。ふだんは仕上げも pull も、仕上げの後の見張りの呼び出しより先に動く
  // （仕上げは最初の見張り onWell の中で・pull は仕上げの終わりで）ので、見張りの列より先に回す。終わり（finish）は後ろの列
  const PQ = (V.pq = []);
  const qn = () => JQ.size + PQ.length;
  function jq(fn, nm, pr) { const k = { nm: nm || "job" }; if (pr && on("prio")) PQ.push({ run: fn, nm: k.nm }); else JQ.set(k, { run: fn }); V.n.job++; tl("q " + k.nm); jqKick(); }
  // 列の次の一歩を積んだ時刻（積んだのに 2 秒たっても始まらない時は、覆いの 1 秒ごとの書き換えの時に積み直す＝列が止まったままにしない）
  // （積み直した時は、前に積んだ方は動かない＝列を回す流れは 1 本のまま）
  let jqSched = 0, jqGen = 0;
  const qS = (how) => { jqSched = now(); const g = ++jqGen; const fn = () => { if (g === jqGen) jqRun(); }; if (how === "y") soonY(fn); else if (how === "p") soonP(fn); else soon(fn); };
  function jqKick() { if (jqOn) { jqDog(); return; } jqOn = 1; jqPaint = now(); qS(); }
  function jqDog() {
    if (jqOn && on("dog") && qn() && jqSched && now() - jqSched > 2000) { V.n.rekick = (V.n.rekick || 0) + 1; tl("rekick", now() - jqSched); qS(); }
  }
  function jqRun() {
    if (S.cv && now() > (S.capT || S.cvAt + 25000)) coverOff("cap"); // 上限の 25 秒のタイマーは、列が回っている間は遅れて来ることがあるので、ここでも見る
    // 覆いを出した後の最初の一歩の前は、必ず 1 コマ描かせて（覆いを見せて）、ふつうの手番を通す（ログインの描き直しの長い手番の直後に、列の重い一歩を続けない）
    jqSched = 0; V.n.jqr = (V.n.jqr || 0) + 1;
    if (S.cv && on("yield") && !S.yd0) { S.yd0 = 1; jqPaint = now(); jqLast = 0; qS("y"); return; }
    const t0 = now();
    // 前の一歩の後ろ（その手番の終わりに動く、この層より前に作られた見張りの呼び出しなど）が長かった時は、先にふつうの手番を通す
    if (on("yield") && !jqYd && jqLast && t0 - jqLast > 250) { jqYd = 1; jqLast = 0; V.n.tail = (V.n.tail || 0) + 1; qS("y"); return; }
    jqYd = 0;
    // late：覆いが lateMs（12 秒）を過ぎても最初の仕上げ（split）が列の後ろで待っていたら、1 回だけ列の先頭に移す（上限で覆いを外した後に、仕上げが覆いの外で 22.26 と同じ長い手番になるのを避ける）
    if (S.cv && S.pend && !S.late && on("late") && now() - S.cvAt > (+OPT.lateMs || 12000)) {
      S.late = 1; tl("late? q" + JQ.size + "/" + PQ.length);
      for (const [k, e] of JQ) { if (e.run && k.nm === "split") { JQ.delete(k); PQ.unshift({ run: e.run, nm: "split" }); V.n.late = (V.n.late || 0) + 1; tl("late"); break; } }
    }
    let heavy = 0;
    while (qn() && now() - t0 < 50) {
      let k = null, e;
      if (PQ.length) e = PQ.shift();
      else { [k, e] = JQ.entries().next().value; JQ.delete(k); }
      const t1 = now();
      try {
        if (e.run) e.run();
        else { V.n.moRun++; e.cb.call(e.self, e.recs, k); }
      } catch (x) { if (e.run) err("job", x); else setTimeout(() => { throw x; }, 0); } // 見張りのエラーは、ふだんどおり外に出す
      if (now() - t1 > 200) { heavy = 1; break; }
    }
    if (!qn()) {
      jqOn = 0; jqLast = 0;
      // 列が空になった：覆いが出ていて、仕上げも描き直しも残っていなければ終わる（仕上げが来なかった時も、覆いを残さない）
      if (S.cv && !S.pend && !S.inRun && !S.enterTok) { S.armed = 0; finish(); }
      return;
    }
    // 重い一歩の後と、400ms ごとに 1 コマ描かせる（覆いの経過の秒を進める）
    if (heavy || now() - jqPaint > 400) { jqPaint = now(); jqLast = 0; qS(on("yield") ? "y" : "p"); } else { jqLast = now(); qS(); }
  }
  const moHold = () => (!!S.cv || !!(S.nat && S.natHold)) && V.sw !== false && on("mo");
  try {
    const MO0 = W.MutationObserver;
    if (typeof MO0 === "function" && on("mo")) {
      const MO1 = class MutationObserver extends MO0 {
        constructor(cb) {
          if (typeof cb !== "function") { super(cb); return; }
          super(function (recs, obs) {
            if (moHold() || JQ.has(obs)) {
              const q = JQ.get(obs);
              if (q) { for (let i = 0; i < recs.length; i++) q.recs.push(recs[i]); }
              else JQ.set(obs, { cb, self: this, recs: Array.from(recs) });
              V.n.moQ++; jqKick();
              return undefined;
            }
            return cb.call(this, recs, obs);
          });
        }
        // disconnect・takeRecords は包まない：列に置いた呼び出しは、ふだんならそれより前に届いていた物なので、列から外さず後で必ず呼ぶ
      };
      W.MutationObserver = MO1;
    }
  } catch (e) { err("mo", e); }

  /* ═════════ A one：覆いの間に来た描き直しを 1 回に ═════════ */
  const USER = /^(click|keydown|keyup|input|change|submit|pointerup|pointerdown|touchend|touchstart|mouseup|mousedown)$/;
  function wrapRender() {
    try {
      if (typeof W.render !== "function" || OURS.has(W.render)) return;
      const prev = W.render;
      const f = function () {
        if (V.sw !== false && on("one") && S.cv && !S.enterTok && !S.inRender) {
          let user = false;
          try { const ev = W.event; user = !!(ev && ev.isTrusted && USER.test(ev.type)); } catch (e) { user = false; }
          if (!user) { S.rq = 1; V.n.merge++; tl("rqIn " + callers()); return undefined; }
        }
        return prev.apply(this, arguments);
      };
      copyKeys(prev, f, false);
      OURS.add(f);
      W.render = f;
    } catch (e) { err("wrapRender", e); }
  }

  /* ═════════ B quiet：重い見直しを、仕上げの直後と覆いの間は回さない・印が同じなら回さない ═════════ */
  function sigQ() {
    const a = [];
    try {
      const R = W.RDX;
      a.push(R && R.curKey ? R.curKey() : "", D.body ? D.body.className : "", H.className, H.lang, W.innerWidth, W.innerHeight, Math.round((W.scrollY || 0) / 40), S.lastWork);
      const B = W.__rdBoot; a.push(B ? B.runs : "");
      const ae = D.activeElement; a.push(ae ? ae.tagName + "#" + (ae.id || "") : "");
      ["well", "dw", "ft", "nav"].forEach((id) => { const e = D.getElementById(id); if (e) a.push(id, e.getElementsByTagName("*").length, e.textContent.length, (e.dataset && e.dataset.open) || ""); });
    } catch (e) { a.push("x" + now()); }
    return a.join("|");
  }
  V.sigQ = sigQ;
  const LAYER = /\/(?:rd|v9\d|v1\d\d|v1\d\dt|dz\d*|xs)\/[^/?#]+\.js/;
  function siteOf() {
    const o = Error.stackTraceLimit; Error.stackTraceLimit = 8;
    const s = new Error().stack || ""; Error.stackTraceLimit = o;
    const L = s.split("\n");
    for (let i = 1; i < L.length; i++) { const ln = L[i]; if (/rd_v127spd\.js/.test(ln)) continue; const m = ln.match(/(https?:\/\/[^\s)]+):(\d+):\d+\)?\s*$/); if (m) return m[1].replace(/[?#].*$/, "") + ":" + m[2]; }
    return "";
  }
  function callers() {
    try {
      const o = Error.stackTraceLimit; Error.stackTraceLimit = 14;
      const s = new Error().stack || ""; Error.stackTraceLimit = o;
      return s.split("\n").slice(2).map((ln) => { const m = ln.match(/\/([^/\s)]+?)(?:\?[^:\s)]*)?:(\d+):\d+\)?\s*$/); return m ? m[1].replace(/\.js$/, "") + ":" + m[2] : ""; }).filter((x) => x && !/^rd_v127spd/.test(x)).slice(0, 5).join("<");
    } catch (e) { return ""; }
  }
  const QS = (V.q = {});
  try {
    const SI = W.setInterval;
    if (typeof SI === "function") {
      const f = function (fn, ms) {
        if (typeof fn !== "function" || !(+ms >= 500)) return SI.apply(this, arguments);
        let site = "";
        try { site = siteOf(); } catch (e) { site = ""; }
        if (!LAYER.test(site) || /\/v112\//.test(site)) return SI.apply(this, arguments); // 22.12 spd の 1 秒ごとの表示（ログインの待ち・仕上げの札）は時計なので包まない
        V.n.qWrap++;
        const k = site.replace(/^https?:\/\/[^/]+\//, "");
        const st = (QS[k] = QS[k] || { ema: 0, n: 0, last: 0, sig: "", skip: 0 });
        const g = function () {
          if (V.sw === false || !on("quiet")) return fn.apply(this, arguments);
          const t = now();
          if (st.n >= 2 && st.ema > 20 && t - st.last < 6000) {
            if (S.cv || S.pend || t - S.lastWork < 1200) { st.skip++; V.n.qSkip++; return undefined; }
            if (st.sig && sigQ() === st.sig) { st.skip++; V.n.qSkip++; return undefined; }
          }
          const t0 = now();
          try { return fn.apply(this, arguments); } finally {
            const t1 = now(), d = t1 - t0;
            st.n++; st.last = t1; st.ema = st.n === 1 ? d : st.ema * 0.7 + d * 0.3;
            st.sig = st.ema > 20 ? sigQ() : "";
            V.n.qRun++;
          }
        };
        const args = Array.prototype.slice.call(arguments); args[0] = g;
        return SI.apply(this, args);
      };
      W.setInterval = f;
    }
  } catch (e) { err("quiet", e); }

  /* ═════════ 入れる時 ═════════ */
  function dcl0() {
    hookAfter();
    wrapSS();
    if (on("pull")) { try { const P = W.V117WELL; if (P && P.opt) P.opt.defer = true; } catch (e) { err("pullC", e); } }
  }
  // boot：ログインしたまま解析の終わりを迎えた。解析の終わりの最初の仕上げを、覆いの下で次の手番に 1 回だけ行う（それまでの仕上げの呼び出しはまとめる）
  function bootSplit() {
    try {
      const s0 = ses();
      if (!on("boot") || !on("split") || locked() || !s0 || !s0.code || !D.getElementById("well") || !W.RDX) return;
      if (!coverOn("boot")) return;
      V.n.boot = (V.n.boot || 0) + 1;
      S.pend = 1; tl("boot");
      soon(runSplit);
    } catch (e) { err("boot", e); }
  }
  // 解析の終わり：window の capture で受ける（document に付けたほかの層の DOMContentLoaded より先に動く）
  if (D.readyState === "loading") W.addEventListener("DOMContentLoaded", () => { dclAt = now(); V.t.dcl = Math.round(dclAt); if (BOOT.stop) setTimeout(BOOT.stop, 5000); hookAfter(); wrapSS(); bootSplit(); setTimeout(dcl0, 0); }, true);
  else { dclAt = now(); setTimeout(dcl0, 0); if (BOOT.stop) setTimeout(BOOT.stop, 5000); }
  W.addEventListener("load", () => setTimeout(() => { hookAfter(); wrapSS(); }, 0));
  // 押した時：ほかの層が後から syncStart を包んでいても、この層がいちばん外になるように（通信を待たせない）
  W.addEventListener("click", (e) => { try { if (e.target && e.target.closest && e.target.closest("#lg-go")) wrapSS(); } catch (x) { err("click", x); } }, true);
  W.addEventListener("keydown", (e) => { try { if (e.key === "Enter" && e.target && /^lg-(code|name)$/.test(e.target.id || "")) wrapSS(); } catch (x) { err("key", x); } }, true);
  wrapSS();
})();
