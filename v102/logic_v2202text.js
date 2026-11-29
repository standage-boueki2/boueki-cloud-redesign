/* ═══ v22.02 text（2026-11-22 改修一覧 No.559〜588＝はじめてガイド Ver.6.0 の撮影で見つけた課題のうち「言葉・名前」）アプリの中身の層
   No.562 もう無い画面名（貿易実務・書類・出荷・取り込んだ情報一覧・メンバー・担当・ダッシュボード）を、刷新版の左メニュー（RDX.NAV_S）の名前に。
          ・日本語の表示は、画面に出た文字（テキスト）と title・aria-label を、下の表（WORDS）で置き換える（置き換えは rd_v102text.js が行う）
          ・英語・中文・スペイン語は、訳の辞書（I18N.dict と I18N.pat）の中の古い名前を新しい名前に直し、置き換えた後の日本語にも同じ訳を足す
          ・言語を切り替えたときに、置き換えた日本語のせいで訳が外れないよう、i18nText の前に元の日本語へ戻す（訳はその元の日本語から作る）
   No.578 次回の会議を登録する窓の「ダッシュボード」→「分析・レポート」（WORDS の1行）
   No.579 タスクのやりとりの説明「Ver.1 のタスクのチャットログと同じ使い方」→ お客様に分かる説明（WORDS の1行と訳）
   ほかの層と同じ関数を包むので、何度通っても同じ結果になるように書く（印 __v102textLogic）。
   1つの直しで例外が出ても画面を止めない（window.V102TEXT.err に最後のエラー）。 */
(function () {
  "use strict";
  if (window.__v102textLogic) return;
  window.__v102textLogic = 1;
  const V = window.V102TEXT || (window.V102TEXT = { v: "22.02", err: null, errs: [], n: {} });
  const err = (k, e) => { try { const m = "logic." + k + ": " + String((e && e.message) || e).slice(0, 180); V.err = m; (V.errs = V.errs || []).push(m); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録できないときは何もしない */ } };

  /* ── 古い画面名 → 刷新版の名前（日本語）。先に長い・具体的なものから当てる ── */
  const P = "物流・出荷 › 出荷を進める", H = "物流・出荷 › 書類をつくる";
  const WORDS = [
    // No.579（タスクのやりとり）
    [/進み具合・確認したこと・ファイルをここに残せます（Ver\.1 のタスクのチャットログと同じ使い方）。/g, "このタスクの進み具合・確認したこと・ファイルを、コメントとして日時つきで残せます（あとから経緯を見返せます）。"],
    // No.578（次回の会議を登録する窓）
    [/ダッシュボード・やりとり・会議メモの上に/g, "分析・レポート・やりとり・会議メモの上に"],
    // No.562（AI見積の窓・Ctrl+K の確認の窓）
    // 「AI見積の履歴」の欄（fwdHistCardHtml）は、刷新版では「物流・出荷 › 書類をつくる」に出る（出荷を進めるには、出荷の先行プレビューがあるときだけ）
    [/「貿易実務・書類・出荷」の先行プレビュー（出荷を進める）の「AI見積の履歴」/g, "「" + H + "」の「AI見積の履歴」"],
    [/貿易実務・書類・出荷の先行プレビューの「AI見積の履歴」/g, "「" + H + "」の「AI見積の履歴」"],
    [/「貿易実務・書類・出荷」の「1 規制を調べる」/g, "「調査・規制 › 規制を調べる」"],
    [/「貿易実務・書類・出荷」の「2 書類をつくる」/g, "「物流・出荷 › 書類をつくる」"],
    [/「貿易実務・書類・出荷」の「3 出荷を進める」/g, "「" + P + "」"],
    [/関税率と必要書類は「貿易実務・書類・出荷」で確認できます/g, "関税率と必要書類は「調査・規制 › 規制を調べる」で確認できます"],
    [/貿易実務・書類・出荷 › 書類をつくる/g, "物流・出荷 › 書類をつくる"],
    [/貿易実務・書類・出荷 › 出荷を進める/g, P],
    [/貿易実務・書類・出荷 › 出荷(?!を)/g, P],
    [/貿易実務・書類・出荷 › この案件の書類/g, "物流・出荷 › この案件の書類"],
    [/貿易実務・書類・出荷 → 規制を調べる/g, "調査・規制 › 規制を調べる"],
    [/貿易実務・書類・出荷（規制）/g, "調査・規制 › 規制を調べる"],
    [/（貿易実務・書類・出荷）/g, "（物流・出荷 › 書類をつくる）"],
    [/「貿易実務・書類・出荷」/g, "「物流・出荷」"],
    [/貿易実務・書類・出荷/g, "物流・出荷"],
    // 取り込んだ情報一覧 → 取り込んだ情報（左メニュー「資産（ナレッジ）› 取り込んだ情報」）
    [/取り込んだ情報一覧/g, "取り込んだ情報"],
    // メンバー・担当 → メンバー・権限・セキュリティ（「メンバー・担当者」「メンバー・担当の変更」〔記録の種類〕は変えない）
    [/「メンバー・担当」/g, "「メンバー・権限・セキュリティ」"],
    [/メンバー・担当を開く/g, "メンバー・権限・セキュリティを開く"],
    [/メンバー・担当 › /g, "メンバー・権限・セキュリティ › "],
    [/メンバー・担当の画面/g, "メンバー・権限・セキュリティの画面"],
    // ダッシュボード → 分析・レポート（「これまでのダッシュボード」＝ホームの下にたたんだ欄の名前・「各社のダッシュボード」＝AI 各社の画面 は変えない）
    [/ダッシュボードの「/g, "分析・レポートの「"],
    [/「ダッシュボード」の「/g, "「分析・レポート」の「"],
    [/ダッシュボード › 📦 データを持ち出す/g, "分析・レポート › 📦 データを持ち出す"],
    [/ダッシュボードの成長レベル/g, "分析・レポートの成長レベル"],
    [/一覧・ダッシュボードの数・成長レベル/g, "一覧・分析・レポートの数・成長レベル"],
    [/この記録がダッシュボード・AIの回答/g, "この記録が分析・レポート・AIの回答"],
    [/ダッシュボード・脈あり度・AIの回答/g, "分析・レポート・脈あり度・AIの回答"],
    [/ダッシュボードの累計受注金額/g, "分析・レポートの累計受注金額"],
    [/（ダッシュボードの貴社の数には入りません）/g, "（分析・レポートの貴社の数には入りません）"],
    [/ダッシュボードや AI商社マンの答え/g, "分析・レポートや AI商社マンの答え"],
    [/ダッシュボードの数字は、ここから/g, "分析・レポートの数字は、ここから"],
    [/^ダッシュボードへ$/g, "ホーム（案件一覧）へ"],
    [/^ダッシュボードを見る$/g, "ホーム（案件一覧）を見る"]
  ];
  const HAS = /貿易実務・書類・出荷|取り込んだ情報一覧|メンバー・担当|ダッシュボード|Ver\.1 のタスクのチャットログ/;
  function rename(s) {
    if (typeof s !== "string" || !HAS.test(s)) return s;
    let v = s;
    for (const [re, to] of WORDS) { re.lastIndex = 0; v = v.replace(re, to); }
    return v;
  }
  window.v102textWords = { WORDS, HAS, rename };

  /* ── 訳：辞書の古い名前を直し、置き換えた後の日本語にも同じ訳を足す ── */
  const FIX = {
    en: [[/Trade ops · Docs · Shipping › Shipping/g, "Logistics & shipping › Proceed to shipping"], [/Trade ops · Docs · Shipping/g, "Logistics & shipping"],
      [/under “AI quote history” in the preview of Trade operations\.?/g, "under “AI quote history” in Logistics & shipping › Create documents."],
      [/from “AI quote history” in the Trade operations preview \(Proceed to shipping\)/g, "from “AI quote history” in Logistics & shipping › Create documents"],
      [/Trade operations/g, "Logistics & shipping"], [/Imported sources/g, "Sources"], [/Members & assignments/g, "Members, roles & security"],
      [/at the top of the Dashboard, Messages and Meeting notes/g, "at the top of Analytics & reports, Messages and Meeting notes"],
      [/\(used like the task chat log in Ver\.1\)/g, "as time-stamped comments, so you can look back on what happened later"]],
    zh: [[/贸易实务・单证・出货 › 出货/g, "物流・出货 › 推进出货"], [/贸易实务・单证・出货/g, "物流・出货"], [/“贸易实务・文件・出货”抢先预览（推进出货）中的/g, "“物流・出货 › 制作单证”中的"],
      [/“贸易实务・文件・出货”的抢先预览中的/g, "“物流・出货 › 制作单证”中的"], [/贸易实务・文件・出货/g, "物流・出货"], [/已导入的信息/g, "已导入信息"], [/成员与负责/g, "成员・权限・安全"],
      [/显示在仪表盘・往来沟通・会议记录的上方/g, "显示在分析・报告・往来沟通・会议记录的上方"], [/（用法与 Ver\.1 的任务聊天记录相同）/g, "（作为带时间的评论保存，之后可以回顾经过）"]],
    es: [[/Operaciones · Documentos · Envío/g, "Logística y envíos"], [/de la vista previa de Operaciones( \(Avanzar al envío\))?/g, "de Logística y envíos › Crear documentos"],
      [/en la vista previa de Operaciones \(Avanzar al envío\)/g, "en Logística y envíos › Crear documentos"], [/Fuentes importadas/g, "Fuentes"], [/Miembros y asignaciones/g, "Miembros, permisos y seguridad"],
      [/arriba en el Panel, Mensajes y Actas/g, "arriba en Análisis e informes, Mensajes y Actas"], [/\(como el chat de tareas de Ver\.1\)/g, "como comentarios con fecha, para revisar luego lo ocurrido"]]
  };
  // 英文を新しく書いたもの（上の機械的な直しでは足りない文）
  const EXACT = {
    "出荷の手続き（STEP 7）は開発中です。届いた見積は、貿易実務・書類・出荷の先行プレビューの「AI見積の履歴」で開けます。": [
      "Shipping procedures (STEP 7) are still in development. Quotes you receive can be opened under “AI quote history” in Logistics & shipping › Create documents.",
      "出货手续（STEP 7）正在开发中。收到的报价可在“物流・出货 › 制作单证”的“AI报价历史”中打开。",
      "Los trámites de envío (PASO 7) están en desarrollo. Las cotizaciones recibidas se abren en «Historial de cotizaciones IA» de Logística y envíos › Crear documentos."],
    "この見積は「貿易実務・書類・出荷」の先行プレビュー（出荷を進める）の「AI見積の履歴」から開けます。": [
      "You can reopen this quote from “AI quote history” in Logistics & shipping › Create documents.",
      "可在“物流・出货 › 制作单证”的“AI报价历史”中再次打开此报价。",
      "Puede reabrir esta cotización desde «Historial de cotizaciones IA» en Logística y envíos › Crear documentos."],
    "進み具合・確認したこと・ファイルをここに残せます（Ver.1 のタスクのチャットログと同じ使い方）。": [
      "Leave this task's progress, what you checked and files as time-stamped comments (so you can look back on what happened later).",
      "可以把这项任务的进度、已确认事项和文件作为带时间的评论留下（之后可以回顾经过）。",
      "Deje el avance de esta tarea, lo comprobado y archivos como comentarios con fecha (para revisar luego lo ocurrido)."],
    "ダッシュボードへ": ["Go to Home (cases)", "前往首页（案件列表）", "Ir a Inicio (casos)"],
    "ダッシュボードを見る": ["See Home (cases)", "查看首页（案件列表）", "Ver Inicio (casos)"]
  };
  const LS = ["en", "zh", "es"];
  function fixStr(l, s, dash) {
    if (typeof s !== "string") return s;
    let v = s;
    (FIX[l] || []).forEach(([re, to]) => { re.lastIndex = 0; v = v.replace(re, to); });
    if (dash) {
      if (l === "en") v = v.replace(/\b(the )?Dashboard\b/g, "Analytics & reports");
      if (l === "zh") v = v.replace(/仪表盘|仪表板/g, "分析・报告");
      if (l === "es") v = v.replace(/\b(el )?Panel\b/g, "Análisis e informes");
    }
    return v;
  }
  let dictDone = 0;
  function fixDict() {
    try {
      if (typeof I18N === "undefined" || !I18N || !I18N.dict) return false; // eslint-disable-line no-undef
      const D = I18N.dict; // eslint-disable-line no-undef
      let n = 0;
      // 1) 文ごとの訳（キーが古い名前を含むもの）
      const keys = new Set();
      LS.forEach((l) => { if (D[l]) Object.keys(D[l]).forEach((k) => { if (HAS.test(k)) keys.add(k); }); });
      keys.forEach((k) => {
        const k2 = rename(k);
        const dash = /ダッシュボード/.test(k) && !/これまでのダッシュボード|各社のダッシュボード/.test(k);
        LS.forEach((l, i) => {
          if (!D[l]) return;
          let t = D[l][k];
          if (EXACT[k]) t = EXACT[k][i];
          else if (typeof t === "string") t = fixStr(l, t, dash);
          if (typeof t !== "string") return;
          if (D[l][k] !== t) { D[l][k] = t; n++; }
          if (k2 !== k && D[l][k2] !== t) { D[l][k2] = t; n++; }
        });
      });
      // 2) 決まった形の文（I18N.pat）の訳
      (I18N.pat || []).forEach((p) => { // eslint-disable-line no-undef
        if (!p || !p.re || !HAS.test(p.re.source)) return;
        const dash = /ダッシュボード/.test(p.re.source);
        LS.forEach((l) => { if (typeof p[l] === "string") { const t = fixStr(l, p[l], dash); if (t !== p[l]) { p[l] = t; n++; } } });
      });
      V.n.dict = (V.n.dict || 0) + n;
      dictDone = 1;
      return true;
    } catch (e) { err("dict", e); return false; }
  }
  fixDict();
  // あとから訳を足す層があるので、読み込みの終わりと少しあとにもう一度（同じ直しを何度かけても同じ結果）
  try { window.addEventListener("load", () => { fixDict(); setTimeout(fixDict, 1500); setTimeout(fixDict, 6000); }); } catch (e) { err("dictload", e); }
  V.fixDict = fixDict;

  /* ── 言語の切り替え：置き換えた日本語を、訳す前に元の日本語へ戻す ── */
  const ORIG = window.__v102textOrig || (window.__v102textOrig = new WeakMap());
  try {
    if (typeof i18nText === "function" && !i18nText.__v102) { // eslint-disable-line no-undef
      const o = i18nText; // eslint-disable-line no-undef
      const w = function (n) {
        try {
          if (n && ORIG.has(n)) {
            const src = ORIG.get(n); ORIG.delete(n);
            if (!(I18N.orig && I18N.orig.has(n)) && typeof src === "string") n.nodeValue = src; // eslint-disable-line no-undef
          }
        } catch (e) { err("i18nText", e); }
        return o.apply(this, arguments);
      };
      w.__v102 = 1;
      i18nText = w; // eslint-disable-line no-global-assign, no-undef
    }
  } catch (e) { err("wrapI18n", e); }
  /* ── Ctrl+K の候補（画面に出す前のデータ）：日本語の表示のとき、名前と下の行を新しい名前に ── */
  try {
    if (typeof uxPalItems === "function" && !uxPalItems.__v102) { // eslint-disable-line no-undef
      const o = uxPalItems; // eslint-disable-line no-undef
      const w = function () {
        const items = o.apply(this, arguments);
        try {
          const ja = !(typeof I18N !== "undefined" && I18N && I18N.lang && I18N.lang !== "ja"); // eslint-disable-line no-undef
          if (ja && Array.isArray(items)) items.forEach((it) => { if (!it) return; ["t", "sub"].forEach((f) => { if (typeof it[f] === "string") it[f] = rename(it[f]); }); });
        } catch (e) { err("pal", e); }
        return items;
      };
      w.__v102 = 1;
      uxPalItems = w; // eslint-disable-line no-global-assign, no-undef
    }
  } catch (e) { err("wrapPal", e); }
  V.logic = 1;
  V.dictDone = () => dictDone;
})();
