/* 22.17 word（2026-12-13）：22.16 word の印（abbr.w16-t）が、22.07〜22.09 の「文の一部を消す・言い直す」（22.07 zu のエンジン・V107ZU_DICT の part）とぶつからないようにする辞書の足し。
   ・わけ：zu のエンジンは「1つの文字の塊（テキストノード）の中」で part の文字を探して消す・言い直す。印で塊を分けると見つからず、消すはずの文
     （例：中古車の商品の「取引条件「FOB」から」「登録の MOQ の単位を使っています」）が残る＝見える文字が増える（22.16 では印を付けた後に zu が元に戻した文が残った）。
   ・やること：part の文の中に出てくる用語（FOB・MOQ・MoCRA・CPNP・BIS など 15行）は、その文の中では印を付けない（V116WORD_X に ctx〔前後の文字の条件〕だけの行を足す）。
     zu が消した後・言い直した後の文の中の用語には、今まで通り印が付く。
   ・足す行は m:[]（画面の書き方を持たない）＝22.12・22.13 の語の見つけ方・意味・短い名前は変えない（意味は 22.13 の V113WORD_M を写す）。
   ・読み込みの時に1回だけ作る（v116 の辞書は最初の見直しで作るので、その前）。V117WORD.opt.zu = false を読み込む前に置くと足さない。 */
(function () {
  "use strict";
  const W = window;
  if (W.V117WORD === false) return;
  const V = (W.V117WORD = W.V117WORD && typeof W.V117WORD === "object" ? W.V117WORD : {});
  V.opt = Object.assign({ on: true, ja: true, zu: true, hear: true, pi: true, ttbLone: false }, V.opt || {}); // ttbLone：22.17 で zu が z8t04 を Web 調査メモだけに絞った（V117ZU.opt.t04）ので、既定は外す（TTB にも印）
  V.zuGuard = [];
  // 第26回 UAT（P1 が新規商品登録のヒアリングで用語に迷った）：登録・ヒアリングの画面にだけ出ていて、どの辞書にも無かった語。
  //   NET：画面の注「（例：「NETとGrossどちら？」…）」。意味はアプリの梱包明細の説明（「正味重量（NET）と総重量（Gross）」）と同じ。
  //   Gross は小文字まじりで、22.16 の洗い出しの数え方（英大文字の語）に当たらない＝NET の窓の中で一緒に説明する。
  try {
    if (V.opt.hear !== false) {
      const X0 = (W.V116WORD_X = W.V116WORD_X || []);
      const add = [
        { k: "NET", m: ["NET"], ja: "中身だけの重さ（正味重量）。箱や包装も入れた重さは Gross（総重量）", en: "Net weight: the goods only. Gross weight also includes the box and packing.", zh: "净重：只算货物本身。含箱子和包装的重量是毛重（Gross）。", es: "Peso neto: solo la mercancía. El peso bruto (Gross) incluye la caja y el embalaje.", s: "正味重量", ctx: "Gross|GROSS|重量|重さ|kg|ＫＧ", w17add: 1 },
        // ヒアリングの問いの「例：」に出る語（8業種の新規登録の流れ・t_hear117.mjs で洗い出し）
        // FSSC 22000：食品安全の認証の仕組み。ISO 22000 に前提条件プログラム（ISO/TS 22002）などを足したもの。GFSI が認める。持ち主は Foundation FSSC（https://www.fssc.com/）
        { k: "FSSC 22000", m: ["FSSC 22000", "FSSC22000", "FSSC"], ja: "食品の安全の国際的な認証（ISO 22000 に工場の衛生の決まりなどを足したもの）", en: "International food safety certification (ISO 22000 plus prerequisite programmes)", zh: "食品安全国际认证（在 ISO 22000 基础上增加前提方案）", es: "Certificación internacional de inocuidad alimentaria (ISO 22000 más programas de prerrequisitos)", s: "食品安全の認証", w17add: 1 },
        // BG：化粧品の成分の表示名称で 1,3-ブチレングリコール（INCI 名 Butylene Glycol）。保湿などに使う（日本化粧品工業会の成分表示名称リスト）
        { k: "BG", m: ["BG"], ja: "化粧品の成分の名前（ブチレングリコール）。うるおいを保つためなどに使う", en: "Cosmetic ingredient name for butylene glycol, used e.g. as a moisturiser", zh: "化妆品成分名（丁二醇），用于保湿等", es: "Nombre del ingrediente cosmético butilenglicol, usado p. ej. como hidratante", s: "ブチレングリコール", ctx: "グリセリン|成分|化粧|保湿|配合|INCI|全成分|エキス|水、|美容", w17add: 1 },
        // UL：米国の安全の試験・認証の機関 UL（UL Solutions）の規格と認証マーク。電気製品などで米国の売り先に求められることが多い（https://www.ul.com/）
        { k: "UL", m: ["UL"], ja: "米国の安全規格の認証（電気製品などの安全を試験して、UL のマークを付ける）", en: "U.S. safety certification (UL tests products such as electrical goods and grants the UL mark)", zh: "美国安全认证（UL 对电器等产品进行测试并授予 UL 标志）", es: "Certificación de seguridad de EE. UU. (UL prueba productos como los eléctricos y otorga la marca UL)", s: "米国の安全認証", ctx: "認証|規格|マーク|CE|RoHS|安全|米国|アメリカ|取得|適合|／", w17add: 1 },
        // RTA：ドバイの道路交通局（Roads and Transport Authority）。車の登録などの決まりを出す（https://www.rta.ae/）。中古車の「規制を調べる」の文（/L-all の洗い出し）
        { k: "RTA", m: ["RTA"], ja: "ドバイの道路交通局（車の登録などの決まりを出す役所）", en: "Dubai Roads and Transport Authority (sets rules such as vehicle registration)", zh: "迪拜道路交通局（制定车辆登记等规定的机构）", es: "Autoridad de Carreteras y Transporte de Dubái (fija normas como el registro de vehículos)", s: "ドバイ道路交通局", ctx: "道路交通局|ドバイ|UAE|登録|車|ハンドル", w17add: 1 },
      ];
      add.forEach((y) => { if (!X0.some((z) => z && z.k === y.k)) X0.push(y); });
    }
  } catch (e) { V.err = "logic add：" + String((e && (e.stack || e.message)) || e).slice(0, 300); }
  if (V.opt.zu === false) return;
  try {
    const X = (W.V116WORD_X = W.V116WORD_X || []);
    const ESC = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
    // v116 の辞書と同じ順（V116WORD_X → V113WORD_M の足し → V112WORD_G）で、画面の書き方 → 語の見出し
    const alts = new Map();
    X.forEach((y) => (y.m || [y.k]).forEach((a) => { if (a && !alts.has(a)) alts.set(a, y.k); }));
    (W.V113WORD_M || []).forEach((y) => { if (y.add) (y.m || []).forEach((a) => { if (a && !alts.has(a)) alts.set(a, y.k); }); });
    (W.V112WORD_G || []).forEach((y) => (y.m || []).forEach((a) => { if (a && !alts.has(a)) alts.set(a, y.same || y.k); }));
    if (!alts.size) return;
    const L = [...alts.keys()].sort((a, b) => b.length - a.length);
    const RX = new RegExp(L.map((a) => (/^[A-Za-z0-9]/.test(a) ? "(?<![A-Za-z0-9\\-_/.])" : "") + ESC(a) + (/[A-Za-z0-9]$/.test(a) ? "(?![A-Za-z0-9\\-])" : "")).join("|"), "g");
    const J = new Map(); // 語の見出し → 前後の文字の組（「前の文字 後の文字」）
    (W.V107ZU_DICT || []).forEach((r) => {
      if (!r || typeof r.part !== "string" || !r.part) return;
      RX.lastIndex = 0; let m, g = 0;
      while ((m = RX.exec(r.part)) && g++ < 10) {
        const k = alts.get(m[0]); if (!k) continue;
        const pre = r.part.slice(0, m.index).slice(-12), suf = r.part.slice(m.index + m[0].length).slice(0, 12);
        if (!pre && !suf) continue;
        const s = ESC(pre) + " " + ESC(suf);
        const a = J.get(k) || []; if (a.indexOf(s) < 0) a.push(s); J.set(k, a);
        V.zuGuard.push((r.g || "") + ":" + (r.id || "") + ":" + m[0]);
      }
    });
    const M = new Map(); (W.V113WORD_M || []).forEach((y) => { if (y && y.k && !M.has(y.k)) M.set(y.k, y); });
    J.forEach((pats, k) => {
      const not = "(?![\\s\\S]*(?:" + pats.join("|") + "))";
      const old = X.find((z) => z && z.k === k && !z.w17);
      if (old) { old.ctx = "^" + (old.ctx ? "(?=[\\s\\S]*?(?:" + old.ctx + "))" : "") + not; return; } // 22.16 の行に同じ語があれば、その行の条件に足す
      const y = M.get(k) || {};
      // v116 の辞書は V116WORD_X の ctx を「前24字＋空白＋後24字」に当てる。part の文の中（前と後が part の文字）なら付けない
      X.push({ k, m: [], ja: y.ja, en: y.en, zh: y.zh, es: y.es, s: "", ctx: "^" + not, w17: 1 });
    });
    // 「）」だけの文字を消す zu の決まり（22.08 zua の z8t04＝今日の画面・「^\s*）\s*$」。Web 調査メモの（日付・会社名）を消した後の残りの「）」用）とのぶつかり：
    //   STANDAGE のサービスの提案の見出し「酒類のラベル登録（米国 TTB）」の TTB に印を付けると、後ろの「）」が1つだけの文字の塊になり、今日の画面で消される
    //   （/L-all の文字の比べで見つけた・`word\probe_ttb.mjs`）。→ 行の終わりが「）」だけの TTB には印を付けない（22.16.2 と同じ見え方）。
    //   ほかの語・ほかの所（「ラベルの登録（TTB）が」＝すぐ前の日本語が名前＝前から印なし）は変わらない。zu の z8t04 を Web 調査メモだけに絞れば、ここも印を付けられる（zu へ NOTE）。
    if (V.opt.ttbLone === true && W.V107ZU_DICT && W.V107ZU_DICT.some((r) => r && typeof r.partRe === "string" && (() => { try { return new RegExp(r.partRe).test("）"); } catch (x) { return false; } })())) {
      const lone = "(?![\\s\\S]*\\s[）)]\\s*$)";
      ["TTB"].forEach((k) => {
        const old = X.find((z) => z && z.k === k);
        if (old) { old.ctx = "^" + (old.ctx ? "(?=[\\s\\S]*?(?:" + String(old.ctx).replace(/^\^/, "") + "))" : "") + lone; }
        else X.push({ k, m: [], s: "", ctx: "^" + lone, w17: 1, w17lone: 1 });
        V.zuGuard.push("lone:" + k);
      });
    }
  } catch (e) { V.err = "logic zu：" + String((e && (e.stack || e.message)) || e).slice(0, 300); }
})();
