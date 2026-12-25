/* 22.37 */
(function () {
  "use strict";
  // 通貨：[記号, 小数のけた, よく使うお札]
  const CUR = {
    JPY: ["¥", 0, [1000, 5000, 10000]], USD: ["US$", 2, [20, 50, 100]], EUR: ["€", 2, [20, 50, 100]], GBP: ["£", 2, [10, 20, 50]], CHF: ["CHF ", 2, [20, 50, 100]],
    CNY: ["CN¥", 2, [50, 100]], HKD: ["HK$", 2, [100, 500, 1000]], TWD: ["NT$", 0, [500, 1000]], KRW: ["₩", 0, [10000, 50000]], SGD: ["S$", 2, [10, 50, 100]],
    THB: ["฿", 2, [100, 500, 1000]], MYR: ["RM", 2, [20, 50, 100]], VND: ["₫", 0, [100000, 200000, 500000]], IDR: ["Rp", 0, [50000, 100000]], PHP: ["₱", 2, [100, 500, 1000]],
    INR: ["₹", 2, [100, 200, 500]], AED: ["AED ", 2, [50, 100, 200]], SAR: ["SAR ", 2, [50, 100, 500]], AUD: ["A$", 2, [20, 50, 100]], CAD: ["C$", 2, [20, 50, 100]], MXN: ["MX$", 2, [200, 500, 1000]],
  };
  const has = (c) => typeof c === "string" && Object.prototype.hasOwnProperty.call(CUR, c);
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), p2 = (n) => String(n).padStart(2, "0");
  const money = (n, cu) => { const c = CUR[has(cu) ? cu : "JPY"], v = Math.abs(Math.round(+n || 0)), k = Math.pow(10, c[1]); return (+n < 0 && v ? "-" : "") + c[0] + Math.floor(v / k).toLocaleString("en-US") + (c[1] ? "." + p2(v % k) : ""); };
  // 日本で売った物は日本時間（外国のお客様が帰国してから開いても、日付が変わらないように）。海外で売った物は、売った所の時刻と時差
  const DT = (ms, fx, tz) => {
    tz = fx ? +tz || 0 : 540; const d = new Date(+ms + tz * 6e4), a = Math.abs(tz); if (!isFinite(d)) return ""; const y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, n = d.getUTCDate(), h = p2(d.getUTCHours()) + ":" + p2(d.getUTCMinutes());
    return fx ? `${y}-${p2(m)}-${p2(n)} ${h} (UTC${tz < 0 ? "-" : "+"}${Math.floor(a / 60)}${a % 60 ? ":" + p2(a % 60) : ""})` : `${y}年${m}月${n}日 ${h}`;
  };
  const PAY = { cash: ["現金", "Cash"], card: ["カード", "Card"], em: ["電子マネー", "E-money"], qr: ["QRコード決済", "QR payment"], etc: ["その他", "Other"] };
  const ok = (d) => Array.isArray(d) && d[0] === 1 && /^[srv]$/.test(d[1]) && Array.isArray(d[9]) && Array.isArray(d[10]) && d[9].length <= 400 && isFinite(+d[11]) && (d[18] == null || has(d[18]));
  window.VC25RC = function (d) {
    if (!ok(d)) return "";
    const cu = d[18] || "JPY", fx = cu !== "JPY", r = d[1] === "r", g = r ? -1 : 1, red = !fx && d[9].some((x) => x[5]), Y = (n) => money(n, cu), D = (ms, tz) => E(DT(ms, fx, tz == null ? d[19] : tz));
    const B = (ja, en) => (fx ? `${en} <small>${ja}</small>` : `${ja} <small>${en}</small>`), L = (ja, en) => (fx ? en : ja), pay = PAY[d[12]];
    const tax = fx ? d[10].filter((x) => x[0]).map((x) => `<tr><td>Tax ${E(x[0])}% (included)</td><td>${Y(g * x[2])}</td></tr>`) : d[10].map((x) => `<tr><td>${x[0] ? `${E(x[0])}%対象${x[3] ? " ※" : ""}` : "消費税の対象外"}</td><td>${Y(g * x[1])}</td><td>${x[0] ? `うち消費税 ${Y(g * x[2])}` : ""}</td></tr>`);
    return `<article class="rc${d[1] === "v" ? " rc-void" : ""}">
      <h1>${r ? B("返品の控え", "Return receipt") : B("領収書", "Receipt")}</h1>
      ${d[1] === "v" ? `<p class="rc-v">${B("取り消し済み", "Voided")}</p>` : ""}
      <p class="rc-co"><b>${E(d[2])}</b>${d[3] && !fx ? `<br>登録番号 ${E(d[3])}` : ""}${d[4] ? `<br>${E(d[4])}` : ""}${d[5] ? `<br>${L("電話", "Tel.")} ${E(d[5])}` : ""}</p>
      <p class="rc-no">${D(d[7])}<br>No. ${E(d[6])}${d[8] ? `<br>${E(d[8])}` : ""}${d[16] ? `<br>${L("元の売上", "Original sale")} No. ${E(d[16])}（${D(d[17], d[20])}）` : ""}</p>
      <table class="rc-l"><tbody>${d[9].map((x) => `<tr><td>${E(x[0])}${x[5] && !fx ? " ※" : ""}<br><small>${E(x[1])} × ${Y(x[2])}</small></td><td>${Y(g * x[1] * x[2])}</td></tr>${+x[4] ? `<tr class="rc-d"><td>${B("値引き", "Discount")}</td><td>${Y(-g * x[4])}</td></tr>` : ""}`).join("")}</tbody></table>
      <p class="rc-t"><span>${fx ? B(r ? "返金の合計" : "合計", r ? "Refund total" : "Total") : `${r ? "返金の合計" : "合計"}<em class="rc-nb">（税込）</em><small>Total</small>`}</span><b>${Y(g * d[11])}</b></p>
      ${tax.length ? `<table class="rc-x"><tbody>${tax.join("")}</tbody></table>` : ""}
      <table class="rc-p"><tbody><tr><td>${r ? L("返金の方法", "Refunded by") : L("お支払い", "Payment")}</td><td>${pay ? (fx ? pay[1] : pay.join(" ")) : E(d[12])}${d[13] ? `<br>${E(d[13])}` : ""}</td></tr>${d[14] !== "" && d[14] != null ? `<tr><td>${B("お預かり", "Received")}</td><td>${Y(d[14])}</td></tr><tr><td>${B("お釣り", "Change")}</td><td>${Y(d[15])}</td></tr>` : ""}</tbody></table>
      ${red ? '<p class="rc-n">※は軽減税率の対象です</p>' : ""}</article>`;
  };
  Object.assign(window.VC25RC, { CUR, has, money });
})();
