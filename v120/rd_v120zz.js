/* 22.20.1 zz（2026-12-18 昼）：1024×768 のホームの横すべりを 0 に（見た目は rd_v120zz.css）。
   この JS は切り替えだけ：html に印 v121zz-kvw（値を札の中で折り返す）・v121zz-kv2（狭い時は 2×2）を付け外しする。
   切り替え：読み込む前に window.V121ZZ = false で入れない／V121ZZ.sw = false で 22.20 と同じ（印を全部外す）／V121ZZ.set("kv2", false) か
     V121ZZ.opt.kv2 = false; V121ZZ.apply() で1組ずつ外せる（opt の既定は全部 true）。最後のエラーは V121ZZ.err。
   いつ：読み込んだ時に1回と、RDX.after（仕上げ）の後に1回（同じなら何も書き換えない）。タイマー・見張りは作らない。#well の中は触らない。 */
(function () {
  "use strict";
  const W = window, H = document.documentElement;
  if (W.V121ZZ === false) return;
  const V = (W.V121ZZ = Object.assign({ ver: "22.20.1 zz" }, W.V121ZZ && typeof W.V121ZZ === "object" ? W.V121ZZ : {}));
  if (V.__v121zz) return;
  V.__v121zz = 1;
  V.err = null;
  V.n = { apply: 0, set: 0 };
  const err = (where, e) => { V.err = where + "：" + String((e && e.message) || e).slice(0, 200); };
  // kvw … ホームの数の4枚：値（文字）を札の中で折り返す／kv2 … 4枚の並びが 780px より狭い時は 2×2
  V.opt = Object.assign({ kvw: true, kv2: true }, V.opt && typeof V.opt === "object" ? V.opt : {});
  const CLS = { kvw: "v121zz-kvw", kv2: "v121zz-kv2" };
  let sw = V.sw !== false;
  function apply() {
    try {
      Object.keys(CLS).forEach((k) => {
        const want = sw && V.opt[k] !== false;
        if (H.classList.contains(CLS[k]) !== want) { H.classList.toggle(CLS[k], want); V.n.apply++; }
      });
    } catch (e) { err("apply", e); }
  }
  V.apply = apply;
  V.set = (k, v) => { V.opt[k] = v !== false; V.n.set++; apply(); return V.opt[k]; };
  try {
    Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get: () => sw, set: (v) => { sw = v !== false; apply(); } });
  } catch (e) { err("sw", e); }
  try {
    const RD = W.RDX;
    const a0 = RD && RD.after;
    if (typeof a0 === "function" && !a0.__v121zz) {
      const fn = function () { const r = a0.apply(this, arguments); try { apply(); } catch (e) { err("after", e); } return r; };
      fn.__v121zz = 1;
      Object.keys(a0).forEach((x) => { try { fn[x] = a0[x]; } catch (e) { /* 無視 */ } });
      RD.after = fn;
    }
  } catch (e) { err("after0", e); }
  apply();
})();
