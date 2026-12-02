/* 22.08 zue：物流会社のステップの画面に「いまのステップ」の1行を出す（Must Have の抜け・2026-12-02）
   - 大森さん 12/2「Must Have の表記が抜けていないか。抜けていれば、シンプルに・貿易素人でもわかりやすい表記で追記」。
     荷主の画面の「STEP 03 規制：売る国で売れるかを確かめる」と同じ形で、物流会社の画面に「ステップの名前：何をそろえれば次へ進めるか」を1行。
   - 名前はホームの「見積から出荷までの流れ」（1. レート登録〜6. 出荷手配）と同じ。日本語の画面だけ（辞書と同じ決まり）。
   - 切り替え：window.V108ZUE.sw = false（読み込む前なら window.V108ZUE = false）で出さない（0.7秒以内に消える）。
     二重に読み込んでも1回だけ動く（__v108zue の印）。押せる部品は足さない・消さない。 */
(function () {
  "use strict";
  const W = window, D = document;
  const pre = W.V108ZUE;
  if (pre && pre.__v108zue) return;
  const API = { ver: "22.08 zue", __v108zue: 1, sw: !(pre === false || (pre && pre.sw === false)), n: 0, err: null };
  W.V108ZUE = API;
  // 画面のキー（#well の .rd-hero の data-k）→［ステップの名前, 何をそろえれば次へ進めるか］
  const ST = {
    frates: ["1. レート登録", "依頼の区間に、期限内のレートを入れる"],
    finbox: ["2. 見積対応・3. 例外対応", "要確認を 0件にして、見積を返す"],
    fagg: ["4. 選ばれる工夫", "相見積の順位を見て、選ばれるレートにする"],
    fcase: ["5. 仮押さえ・6. 出荷手配", "本予約を確かめ、B/L を入れて完了にする"],
  };
  API.steps = ST;
  // 物流レート管理の「見本レートを整理する」の窓（辞書 zue8_w01 の now）：画面に出す1行＝見出しの文（見本レートの整理：消す候補 n本・書き方をそろえる n本・日数の確かめ n本）
  W.V108ZUE_p397Now = (el) => { try { const s = el && el.querySelector("summary"); return ((s && s.textContent) || "").replace(/\s+/g, " ").trim() || "見本レートの整理"; } catch (e) { return "見本レートの整理"; } };
  function lang() {
    try { const s = D.getElementById("lang"); const v = (s && s.value) || (typeof I18N !== "undefined" && I18N && I18N.lang) || "ja"; return /^(en|zh|es)/.test(v) ? "x" : "ja"; } catch (e) { return "ja"; } // eslint-disable-line no-undef
  }
  function pass() {
    try {
      const w = D.getElementById("well"); if (!w) return;
      const hero = w.querySelector(":scope > .rd-hero[data-k]");
      const k = hero ? hero.getAttribute("data-k") : "";
      const want = API.sw && W.V107ZU !== false && !(W.V107ZU && W.V107ZU.sw === false) && lang() === "ja" && ST[k] ? k : "";   // エンジンを切ったとき（V107ZU.sw=false）も出さない
      let el = w.querySelector(":scope > .v108zue-st");
      if (!want) { if (el) el.remove(); return; }
      if (el && el.getAttribute("data-v108zue") === want) return;   // あれば動かさない（ほかの層と場所を取り合わない）
      if (!el) {
        el = D.createElement("p"); el.className = "v108zue-st"; el.setAttribute("data-noi18n", "");
        const one = w.querySelector(":scope > .z6-one");
        (one || hero).after(el);
      }
      el.setAttribute("data-v108zue", want);
      el.textContent = "";
      const b = D.createElement("b"); b.textContent = ST[want][0];
      el.append(b, "：" + ST[want][1]);
      API.n++;
    } catch (e) { API.err = String((e && e.message) || e); }
  }
  let q = false;
  const mo = new MutationObserver(() => { if (q) return; q = true; Promise.resolve().then(() => { q = false; pass(); }); });
  function start() { mo.observe(D.body, { childList: true, subtree: true }); pass(); setInterval(pass, 700); }
  if (D.body) start(); else D.addEventListener("DOMContentLoaded", start);
})();
