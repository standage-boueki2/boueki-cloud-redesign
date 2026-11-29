/* 22.04 ver の見せ方（No.673・680・666 の残り）。決まりは logic_v2204ver.js（window.V104VER）
   ・帯（#v214upd）：いま表示中の版 → 新しい版・急ぎかどうか・主な変更。「あとで」はこのタブでその版を覚える（同じ版では出し直さない）
   ・左下の版の表示（#v90ver）の下：新しい版があれば「新しい版 22.xx があります」のボタン（押すと帯を開く）と、このタブでの版の移り変わり
   ・ログインの画面：ログインの前に自動で読み込み直したときは「版を A から B に更新しました」を1回 */
(function () {
  "use strict";
  const W = window;
  const V = W.V104VER;
  if (!V || V.__rd) return;
  V.__rd = 1;
  const M = V.M;
  const err = V.e;
  const setT = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; e.setAttribute("data-noi18n", ""); return e; };
  const vlabel = (v, b) => (v ? M("版 ", "v", "版本 ", "v") + v : "") + (b ? (v ? M("（build " + b + "）", " (build " + b + ")", "（build " + b + "）", " (build " + b + ")") : "build " + b) : "");

  /* ── 帯の中身 ── */
  function fillBar(d) {
    const n = V.next || {};
    const b = n.b || ((typeof V214 !== "undefined" && V214 && V214.newer) || ""); // eslint-disable-line no-undef
    let box = d.querySelector(".v104ver-msg");
    const span = d.querySelector(":scope > span");
    if (!box) {
      box = mk("div", "v104ver-msg");
      if (span) span.replaceWith(box); else d.insertBefore(box, d.firstChild);
    }
    const head = n.need
      ? M("🔄 新しい版を公開しました。この版は再読み込みが必要です", "🔄 A new version is out. Please reload to keep working", "🔄 已发布新版本。请重新加载后继续", "🔄 Hay una nueva versión. Recargue para seguir")
      : M("🔄 新しい版を公開しました（急ぎではありません）", "🔄 A new version is out (not urgent)", "🔄 已发布新版本（不着急）", "🔄 Hay una nueva versión (no es urgente)");
    const cur = M("いま表示中：", "Showing now: ", "当前显示：", "Ahora: ") + vlabel(V.curV(), V.curB());
    const nxt = M("新しい版：", "New: ", "新版本：", "Nueva: ") + (vlabel(n.v, b) || M("（番号を確かめています）", "(checking…)", "（正在确认）", "(comprobando…)"));
    const how = n.need
      ? M("保存済みの内容はそのまま残ります。［いま再読み込み］を押してください。", "Saved work stays. Press [Reload now].", "已保存的内容会保留。请按［立即重新加载］。", "Lo guardado se conserva. Pulse [Recargar ahora].")
      : M("作業の区切りで［いま再読み込み］を押すと反映されます（保存済みの内容はそのまま）。［あとで］にすると、この版では二度と出さず、左下の版の表示からいつでも再読み込みできます。", "Reload when convenient (saved work stays). [Later] hides this for this version; you can reload any time from the version label at the bottom left.", "方便时按［立即重新加载］即可（已保存内容保留）。选［稍后］后，此版本不再提示，可随时从左下角的版本处重新加载。", "Recargue cuando le convenga (lo guardado se conserva). [Más tarde] no vuelve a avisar de esta versión; puede recargar desde la etiqueta de versión abajo a la izquierda.");
    const lines = [["v104ver-h", head], ["v104ver-v", cur + "　→　" + nxt]];
    if (n.note) lines.push(["v104ver-n", M("主な変更：", "What's new: ", "主要变更：", "Cambios: ") + n.note]);
    lines.push(["v104ver-how", how]);
    const want = lines.map((x) => x[1]).join("\n");
    if (box.__t !== want) {
      box.textContent = "";
      lines.forEach(([c, t]) => box.appendChild(mk("p", c, t)));
      box.__t = want;
    }
    const later = d.querySelector("#v214later");
    if (later && !later.__v104) {
      later.__v104 = 1;
      later.textContent = M("あとで（この版では出さない）", "Later (don't show again for this version)", "稍后（此版本不再提示）", "Más tarde (no volver a avisar)");
      later.onclick = () => {
        try { V.later(b); } catch (e) { err("later", e); }
        d.remove();
        try { if (typeof toast === "function") toast(M("左下の版の表示から、いつでも再読み込みできます", "You can reload any time from the version label at the bottom left", "可随时从左下角的版本处重新加载", "Puede recargar desde la etiqueta de versión abajo a la izquierda")); } catch (e) { /* なし */ } // eslint-disable-line no-undef
        paint();
      };
    }
    d.classList.toggle("v104ver-need", !!n.need);
  }
  if (typeof W.v214Bar === "function" && !W.v214Bar.__v104ver) {
    const p0 = W.v214Bar;
    const f = function () {
      const r = p0.apply(this, arguments);
      try { const d = document.getElementById("v214upd"); if (d) fillBar(d); } catch (e) { err("bar", e); }
      return r;
    };
    f.__v104ver = 1; f.__prev = p0;
    W.v214Bar = f;
  }

  /* ── 左下の版の表示：新しい版のボタン・このタブでの版の移り変わり ── */
  function side() {
    const f = document.getElementById("sft");
    if (!f) return;
    const lab = document.getElementById("v90ver");
    let w = document.getElementById("v104verSide");
    const b = (V.next && V.next.b) || ((typeof V214 !== "undefined" && V214 && V214.newer) || ""); // eslint-disable-line no-undef
    const has = !!(b && b !== V.curB() && V.ses());
    const hist = V.histText();
    if (!has && !hist) { if (w) w.remove(); return; }
    if (!w) {
      w = mk("div", "v104ver-side");
      w.id = "v104verSide";
    }
    if (lab && lab.nextSibling !== w) lab.after(w); else if (!lab && w.parentElement !== f) f.appendChild(w);
    let btn = w.querySelector("button.v104ver-new");
    if (has) {
      if (!btn) {
        btn = mk("button", "v104ver-new");
        btn.type = "button";
        btn.addEventListener("click", () => { try { const d0 = document.getElementById("v214upd"); if (d0) d0.remove(); W.v214Bar(); } catch (e) { err("side", e); } });
        w.insertBefore(btn, w.firstChild);
      }
      setT(btn, M("新しい版 ", "New version ", "新版本 ", "Nueva versión ") + (V.next && V.next.v ? V.next.v : "") + M("・再読み込み", " — reload", " · 重新加载", " — recargar"));
    } else if (btn) btn.remove();
    let h = w.querySelector(".v104ver-hist");
    if (hist) { if (!h) { h = mk("p", "v104ver-hist"); w.appendChild(h); } setT(h, hist); } else if (h) h.remove();
  }

  /* ── ログインの画面：自動で読み込み直したときの1回の知らせ ── */
  function login() {
    const lg = document.getElementById("lgv");
    if (!lg || !document.body.classList.contains("locked")) return;
    const x = V.autoNote();
    const card = lg.querySelector(".lgc") || lg;
    let p = document.getElementById("v104verAuto");
    if (!x || (x.seen && Date.now() - x.seen > 10 * 60000)) { if (p) p.remove(); return; }
    if (!p || !card.contains(p)) {
      if (p) p.remove();
      p = mk("p", "v104ver-auto");
      p.id = "v104verAuto";
      p.setAttribute("role", "status");
      const ref = document.getElementById("v103admVer");
      if (ref && card.contains(ref)) ref.before(p); else card.appendChild(p);
    }
    const from = x.from.v || x.from.b || "—", to = V.curV() || x.to.v || x.to.b;
    setT(p, M(`版を ${from} から ${to} に更新しました（ログインの前だったので、自動で読み込み直しました。入力していた内容はありません）`, `Updated from ${from} to ${to} automatically (you were not signed in, so nothing was lost)`, `已自动从 ${from} 更新到 ${to}（尚未登录，不会丢失内容）`, `Actualizado de ${from} a ${to} automáticamente (aún no había iniciado sesión)`));
    V.autoSeen();
  }

  function paint() {
    try { side(); } catch (e) { err("side", e); }
    try { login(); } catch (e) { err("login", e); }
  }
  W.V104VERpaint = paint;
  let T = 0;
  const soon = () => { if (T) return; T = setTimeout(() => { T = 0; paint(); }, 200); };
  try { new MutationObserver((ms) => { for (const m of ms) { const t = m.target; if (t && (t.id === "v104verSide" || (t.closest && t.closest("#v104verSide,#v104verAuto")))) continue; soon(); return; } }).observe(document.body, { childList: true, subtree: true }); } catch (e) { err("obs", e); }
  setTimeout(paint, 0);
})();
