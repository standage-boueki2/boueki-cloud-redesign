/* 22.26 flow（刷新版だけ）：見た目は rd_dz5flow.css。html.dz の時だけ html に dz5f-on を付ける。window.DZ5FLOW.sw = false（読み込む前に window.DZ5FLOW = false でも）で外す */
(function () {
  "use strict";
  const W = window, H = document.documentElement;
  if (W.DZ5FLOW && W.DZ5FLOW.__dz5flow) return;
  const pre = W.DZ5FLOW;
  const OPT = { wide: true };
  const V = { ver: "22.26 flow dz5", __dz5flow: 1, err: null, n: {}, opt: OPT };
  let SW = !(pre === false || (pre && pre.sw === false));
  if (pre && typeof pre === "object" && pre.opt) Object.keys(pre.opt).forEach((k) => { if (k in OPT) OPT[k] = !!pre.opt[k]; });
  W.DZ5FLOW = V;
  const apply = () => { try { H.classList.toggle("dz5f-on", SW !== false && OPT.wide !== false && H.classList.contains("dz")); } catch (e) { V.err = String(e); } };
  Object.defineProperty(V, "sw", { configurable: true, enumerable: true, get() { return SW; }, set(v) { SW = !!v; apply(); } });
  V.set = function (k, v) { if (k in OPT) { OPT[k] = !!v; apply(); } };
  apply();
  if (document.readyState !== "complete") W.addEventListener("load", apply, { once: true });
})();
