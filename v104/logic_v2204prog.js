/* 22.04 prog：荷主の貿易ジャーニー（STEP 01〜05）の数と言い方を1つにそろえる。見せ方は rd_v104prog.js。2026-11-29 第17回 UAT（22.03.2／22.03.3）の直し
   土台・前の層は書き換えず、前の関数を控えてから包む（何度通っても同じ結果）。最後のエラーは window.V104PROG.err。切り替えは window.V104PROG.sw。
   No.615・631（未解消）規制のタブ・帯・書類の画面の規制の欄・現在地バーの STEP03 の数が食い違う。STEP03 の分母も A7・B14・C5・D15・E6・F5・G6・H12 とばらつき、
           同じ商品でも開くたびに変わる（ペルソナ E：分類が変わって 15→6）。
     原因：STEP03 の数（V100FLOW.step3）は、国ごとに「書類の判断の表」で当たる手続きを数える（sepReq）。sepReq は答えを控え（SEPC）に入れて使い回すが、
           控えの鍵に「当たる決まりの数（V85DOC_D.rules）」と「商品の印（v85docFlagsAuto：ペットフード・抗菌のうたい文句 など）」が入っていない。
           22.01 の層（v101 buyer）が決まり（ペットフードの香港・台湾・米国の手続き など）と印を、読み込みの途中で足す。読み込みの途中で現在地バーを
           描くと、決まりと印が足される前の答え（当たる手続き 0件）が控えに入り、そのページを開いている間ずっと使われる。読み込みの速さで、
           同じ商品でも STEP03 の分母が変わった（実測：猫用爪とぎベッドの米国が 2項目のときと 3項目のときがある・画面に出る「条件つき USDA」が数に入らない）。
     直し：STEP03 の数え方（sepReq・国ごとの項目・STEP03・国の要約）を、控えの鍵に決まりの数・商品の印・商品の分野（V98REG.doms）を入れた同じ手順で数え直し、
           V100FLOW.step3／ctyState／sepReq／ctyLevel をそれに差し替える（現在地バー・規制の画面の箱・タブ・帯・書類の画面・バイヤー画面の準備点が、
           V100FLOW.step3 か V103STEP03 を読むので、全部同じ数になる）。準備点（v71obReady）の規制の段も、同じ数え方で直す。
           分母が商品ごとに違うのは正しい（国と商品で当たる手続き・書類の数が違う）ので、なぜその数かを1行で出す（V104PROG.brk：国ごと・種類ごとの内訳）。
           分母が変わったときは、前の数・いまの数・変わった理由（商材の分類・HS・医療機器かどうか・確定した国・当たる手続き）を控えて出す（V104PROG.chg）。
   No.636・675（未解消）販売先を確定したのに STEP02 が 50%（1/2）のまま・販売先国の画面に「まだ分析していません」（G・H）
     原因：販売先国の画面の「商品の登録で選んだ進出希望国」の欄（21.54 の v54rCtyGo）から、AI の分析をせずに国を確定できる。STEP02 の項目
           「AIが候補の国を分析する」は分析の記録（ctySel.rec）だけを見ていて、確定しても ✓ にならなかった。
     直し：国を確定したら STEP02 は 2/2（「販売先国を自分で選んで確定した」）。AI の分析は任意（確定した国を4つの観点で比べるボタンを出す・rd）。
   No.620（未解消）B で「7/22項目＝32%」と「7/21項目＝33%」をアプリ自身が並べて出す（営業資料の画面の説明）
     原因：現在地バーの STEP04 は「納品レベルチェック 21項目＋営業資料を作った」の 22項目。21.99 の層（v99 ship）はバーを描くときだけ 21項目に直し、
           RDX.jnyNow（ほかの画面が数を読む）と、バーを描き直す前の RDX._jny は 22項目のままだった。22.03 doc の説明はその差を数字で並べていた。
     直し：STEP04 は、どこで読んでも営業資料の画面の「完成度」（納品レベルチェック 21項目）と同じ数（V104PROG.gate）。「営業資料を作った」は数に入れない（rd）。
   No.649（未解消）バイヤー画面の「規制調査 8/8点」と STEP03 の 7/7
     原因：準備点の規制の段は 8点満点の点（8/8点）で、項目の数ではない。22.03 は「STEP 03 の確かめ 7/7項目」と「準備点 8点（配点8点）」を同じ札に並べた
           （分母が2つ並ぶ）。準備点の規制の段は、古い控えの数え方（sepReq の控え）でも決まっていた。
     直し：札は STEP03 と同じ項目の数だけ（「規制調査 7/7項目」）。準備点の内訳（規制 8点 など）は札の説明（title）へ。準備点の規制の段も同じ数え方で。
   No.655（未解消）A の香港で、1件目だけ根拠のダイアログが出て、ほかは1クリックで「済み」になる
     原因：「対応済みにする」が2か所にある。規制の表の行のボタンは、21.90 の層（v90 reg）が描いたあとに根拠のダイアログへ付け替えるが、
           付け替えの前に押すと1クリックで済みになる。STEP 03 の進みの箱（22.00 flow）のボタンは、ダイアログを通らずに済みにしていた。
     直し：「対応済みにする」（必要な手続き・書類の判断の表の必須）と、未調査・要確認の国の「確かめました」は、どこで押しても同じ根拠のダイアログ
           （根拠を付ける／根拠なしで済みにする〔自己申告〕／やめる）を通す。済みにした行には根拠（または自己申告）と「根拠を付ける」を出す（rd）。
           「表で確かめる」（表を見た記録）と「該当する／対象外」（当たるかの選択）は今まで通り1クリック。取り消しも今まで通り1クリック。 */
(function () {
  "use strict";
  const W = window;
  if (W.V104PROG && W.V104PROG.__logic) return;
  const V = (W.V104PROG = W.V104PROG || {});
  V.__logic = 1;
  V.v = "22.04";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  // 切り替え（0 で直す前の動き）：s3（STEP03 の数え直し）・brk（内訳）・chg（分母の変わり）・s2（STEP02）・s4（STEP04）・r649（準備点の札）・ev655（根拠のダイアログ）・cmp（確定した国を比べる）
  V.sw = Object.assign({ s3: 1, brk: 1, chg: 1, s2: 1, s4: 1, r649: 1, ev655: 1, cmp: 1 }, V.sw || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k) => { V.n[k] = (V.n[k] || 0) + 1; };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  const F = (s, o) => String(s).replace(/\{(\w+)\}/g, (m, k) => (o && o[k] != null ? String(o[k]) : m));
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  V.M = M; V.F = F; V.E = E; V.lang = lang; V.cnt = cnt;
  const fn = (n) => { try { return typeof W[n] === "function" ? W[n] : null; } catch (e) { return null; } };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  V.ten = ten;

  /* ══════════════ No.615・631 STEP03 の数え方（控えの鍵を直して数え直す） ══════════════ */
  const FL = W.V100FLOW;
  // 22.00 flow（logic_v2200flow.js）の sepReq と同じ表・同じ手順。控えの鍵だけを直す
  const GENERIC = new Set(["CI", "PL", "SI", "SHIP_MARK", "BL", "AWB", "EXP_DEC", "INS", "ISF_DATA", "CO_GEN", "CO_EPA_3P", "CO_EPA_AE", "CO_EPA_SELF", "ORIGIN_EVID", "BENE_CERT", "DRAFT", "SIGN_CERT", "INV_LEGAL", "E_ATTEST", "FUMI", "EXP_LICENSE", "INSP_CERT", "SPEC_EN"]);
  const DUP = { FDA_FFR: /FDA食品施設登録/, FDA_PN: /事前通知|Prior Notice/i, SG_SFA: /SFA/, TH_FDA: /タイFDA/, CIFER: /GACC/, HALAL: /ハラル/, RAD_TEST: /放射性物質/, FDA_MOCRA: /MoCRA|製品リスティング/, EU_RP: /EU域内責任者/, EU_CPSR: /CPSR/, EU_CPNP: /CPNP/,
    UK_SCPN: /SCPN/, NMPA: /NMPA/, ID_BPOM: /BPOM/, FDA_DEVICE: /FDA 施設登録|510\(k\)/, AU_BICON: /BICON/, TW_TFDA: /TFDA|査験/, COA: /成分分析表|全成分表|成分表（INCI）/, GAIHI: /該非判定書/, IN_IMPORT: /FSSAI|CDSCO|BIS/, FSC_MD: /自由販売証明/, KR_MFDS: /食品等の輸入申告/,
    FCM_DOC: /食品接触|食品器具|GB 4806|溶出試験|器具・容器包装/, SAKE_CERT: /製造地証明/, ORIGIN_PREF: /産地証明書/, LABEL: /ラベル|表示|表記/, AE_REG: /ESMA/, CONFORMITY: /UKCA|CE|RoHS/ };
  const LVO = { ban: 4, required: 3, conditional: 2, check: 1 };
  const RE_MEDHS = /^(9018|9019|9020|9021|9022|902511|3005|3006|9402)/;
  const NOTPL = /ひな形は、アプリにまだありません|ひな形が、アプリにまだありません/;
  const nm1 = (s) => String(s || "").replace(/[（(].*$/, "").replace(/\s/g, "");
  const SC = { v: {}, n: 0 };
  function rulesN() { try { return (typeof V85DOC_D !== "undefined" && V85DOC_D && Array.isArray(V85DOC_D.rules)) ? V85DOC_D.rules.length : 0; } catch (e) { return 0; } } // eslint-disable-line no-undef
  function domsSig(t) { try { const R = W.V98REG; if (R && typeof R.doms === "function") return R.doms(t).join(","); } catch (e) { /* 下へ */ } return ""; }
  function confName(cc, hs) { try { if (FL && typeof FL.confName === "function") return FL.confName(cc, hs); } catch (e) { /* 下へ */ } return { ja: "適合宣言・製品認証（この国の制度名は要確認）", en: "Declaration of Conformity / product certification (scheme to be confirmed)" }; }
  function sepReq(c) {
    const out = [];
    try {
      const d = dd() || {}, t = ten() || {};
      const r = d.regs ? d.regs[c] : null;
      if (typeof V85DOC_D === "undefined" || !V85DOC_D || !Array.isArray(V85DOC_D.rules) || !fn("v85docRuleHit") || !fn("v85docCC")) return out; // eslint-disable-line no-undef
      const cc = W.v85docCC(c); if (!cc) return out;
      const hsRaw = d.hs || t.hs || "";
      const hs0 = fn("v85docHsDigits") ? W.v85docHsDigits(hsRaw) : String(hsRaw).replace(/\D/g, "").slice(0, 10);
      if (!hs0) return out;
      // 商品の印（読み込みの途中で層が足す）を先に決めてから、控えの鍵に入れる
      let fa = {}; try { fa = fn("v85docFlagsAuto") ? (W.v85docFlagsAuto(d, hs0) || {}) : {}; } catch (e) { fa = {}; }
      const flags = {}; Object.keys(fa).forEach((k) => { flags[k] = true; });
      let pref = ""; try { if (fn("v85docPref")) pref = W.v85docPref(d.origin || t.origin || "") || W.v85docPref(d.city || t.city || "") || W.v85docPref((t.corp && t.corp.addr) || ""); } catch (e) { pref = ""; }
      let kind = ""; try { const K = fn("v92opsKind") ? W.v92opsKind() : null; kind = K && K.meddev ? "md" : ""; } catch (e) { kind = ""; }
      const sig = [t.uid || t.item, c, hs0, d.cat, d.catKey, (r && r.docs || []).join("/"), JSON.stringify(d.compRows || []).length, String(d.item || ""), lang(),
        rulesN(), Object.keys(flags).sort().join(","), pref, domsSig(t), kind].join("|");
      if (SC.v[sig]) return SC.v[sig].map((x) => Object.assign({}, x));
      const tplDocs = (r && Array.isArray(r.docs)) ? r.docs.map((x) => String(x)) : [];
      const tplHasReg = tplDocs.some((x) => /登録|届出|備案|公示|ライセンス|許可/.test(x));
      const rows = {};
      const run = (hs, prov) => {
        const Fx = { hs, hsProv: null, item: d.item || "", itemEn: d.itemEn || "", dest: cc, mode: "sea", inc: "", lc: false, pref, flags, epa: false };
        V85DOC_D.rules.forEach((R) => { // eslint-disable-line no-undef
          try {
            const keys = (R.k || []).filter((k) => !GENERIC.has(k));
            if (!keys.length) return;
            const w = R.w || {};
            if ((w.h || []).indexOf("*") >= 0 && (w.d || []).indexOf("*") >= 0 && !w.f) return;
            if (prov && !(w.h || []).some((x) => RE_MEDHS.test(String(x)))) return;
            const h = W.v85docRuleHit(R, Fx);
            if (!h) return;
            const pend = h.pend || [];
            if (pend.indexOf("hs") >= 0 || pend.indexOf("dest") >= 0 || pend.indexOf("pref") >= 0) return;
            const prefN = pend.indexOf("prefn") >= 0;
            keys.forEach((k) => {
              if (k === "IMPORT_BAN") return;
              if (DUP[k] && tplDocs.some((x) => DUP[k].test(x))) return;
              if (k === "DEST_REG" && tplHasReg) return;
              const di = ((V85DOC_D.docs || {})[k]) || [k, "", "", "", 0]; // eslint-disable-line no-undef
              const row = rows[k] || (rows[k] = { k, ja: di[0], en: di[1], lv: "check" });
              const lv = prefN ? "check" : R.lv;
              if (LVO[lv] > LVO[row.lv]) row.lv = lv;
            });
          } catch (e) { /* 1行の失敗は飛ばす */ }
        });
      };
      run(hs0, false);
      try { if (kind === "md" && !RE_MEDHS.test(hs0)) run("9018", true); } catch (e) { /* そのまま */ }
      Object.keys(rows).forEach((k) => {
        const x = rows[k];
        if (x.lv !== "required" && x.lv !== "conditional") return;
        try { if (fn("v98regAllowed") && !W.v98regAllowed(t, x.ja)) return; } catch (e) { /* 出す */ }
        if (k === "CONFORMITY") { const nm = confName(cc, hs0); x.ja = nm.ja; x.en = nm.en; x.src = nm.src || ""; }
        out.push(x);
      });
      SC.v[sig] = out.map((x) => Object.assign({}, x));
      if (++SC.n > 80) { SC.v = {}; SC.n = 0; }
    } catch (e) { err("sepReq", e); }
    return out;
  }
  V.sepReq = sepReq;
  const recOf = (c) => { try { return FL && typeof FL.rec === "function" ? FL.rec(c) : {}; } catch (e) { return {}; } };
  function ctyState(c) {
    const d = dd() || {};
    const r = d.regs ? d.regs[c] : null;
    const R = recOf(c);
    const it = [];
    const go = (find) => ({ k: "ops:reg", cty: c, find });
    if (!r) {
      it.push({ k: "tbl", t: M(c + "：規制の表を出す（「規制を調べる」で国を選ぶ）", c + ": open the regulation table (choose the country in “Check regulations”)", c + "：打开法规表（在“查法规”中选择国家）", c + ": abrir la tabla de normas (elija el país en «Revisar normas»)"), ok: false, go: go(["送り先ごとの決まりごと", "送り先の国"]) });
      it.forEach((x) => { x.lb = String(x.t).replace(c + "：", "").replace(c + ": ", ""); });
      return { c, it, n: 0, m: 1, kind: "none", left: it.slice() };
    }
    let st = null; try { st = fn("v54rStatus") ? W.v54rStatus(c) : null; } catch (e) { st = null; }
    const tblLbl = M("表で確かめる（" + c + "）", "Review the table (" + c + ")", "查看法规表（" + c + "）", "Revisar la tabla (" + c + ")");
    it.push({ k: "tbl", t: M(c + "：規制の表を確かめる（「" + tblLbl + "」を押す）", c + ": review the regulation table (press “" + tblLbl + "”)", c + "：确认法规表（点击“" + tblLbl + "”）", c + ": revise la tabla (pulse «" + tblLbl + "»)"), ok: !!R.tbl, at: R.tbl || "", go: go(["表で確かめる（" + c, "表で確かめる", "Review the table"]) });
    const req = (st && Array.isArray(st.req)) ? st.req : [];
    const done = (st && Array.isArray(st.done)) ? st.done : [];
    req.forEach((x) => it.push({ k: "req", nm: String(x), t: c + "：" + x + M("（必要な手続き）", " (required procedure)", "（所需手续）", " (trámite obligatorio)"), ok: done.indexOf(x) >= 0, go: go([String(x), "対応済みにする", "未対応"]) }));
    const reqN = req.map(nm1);
    const cond = (st && Array.isArray(st.cond)) ? st.cond : [];
    cond.forEach((x) => {
      if (x.v === "y" && !x.doc) return;
      it.push({ k: "cond", nm: String(x.nm), t: c + "：" + x.nm + M("（必要なときだけ：当たるかを確かめる）", " (only when it applies: check whether it applies)", "（仅在适用时：确认是否适用）", " (solo si aplica: verifique)"), ok: x.v === "y" || x.v === "n", at: x.v === "n" ? M("対象外", "Not applicable") : x.v === "y" ? M("該当する", "Applies") : "", go: go([String(x.nm), "該当するか未確認"]) });
    });
    sepReq(c).forEach((x) => {
      if (reqN.some((q) => q && (q === nm1(x.ja) || q.indexOf(nm1(x.ja)) >= 0 || nm1(x.ja).indexOf(q) >= 0))) return;
      if (cond.some((q) => nm1(q.nm) === nm1(x.ja))) return;
      const at = (R.x && R.x[x.k]) || "";
      const reqd = x.lv === "required";
      it.push({ k: "x", key: x.k, nm: x.ja, lv: x.lv, t: c + "：" + (lang() === "ja" ? x.ja : (x.en || x.ja)) + (reqd ? M("（必須・書類の判断の表）", " (required — document decision table)", "（必需・文件判断表）", " (obligatorio — tabla de documentos)") : M("（条件つき・書類の判断の表：当たるかを確かめる）", " (conditional — document decision table: check whether it applies)", "（有条件・文件判断表：确认是否适用）", " (condicional — tabla de documentos: verifique)")), ok: !!at, at, go: go([x.ja, "この商品と送り先で確かめる点"]) });
    });
    try {
      if (fn("v56regCheck") && fn("v56regCtxD")) {
        const K = W.v56regCheck(c, r, W.v56regCtxD());
        if (K && K.sanc) {
          if (K.sanc.lv === "all") it.push({ k: "ban", t: c + "：" + M("日本からの輸出が禁止されている国（輸出できない）", "exports from Japan are banned"), ok: false, go: go(["輸出の禁止", "外為法"]) });
          else it.push({ k: "x", key: "sanc", nm: "sanc", t: c + "：" + M("日本の輸出の規制（制裁など）に当たらないかを確かめる", "check Japan's export restrictions (sanctions, etc.)"), ok: !!(R.x && R.x.sanc), at: (R.x && R.x.sanc) || "", go: go(["輸出の禁止の措置", "外為法"]) });
        }
        ((K && K.ban) || []).concat((K && K.stop) || []).forEach((o) => it.push({ k: "ban", t: c + "：" + String(o.h || "").replace(/^[⛔⚠️\s]+/, ""), ok: false, go: go([String(o.h || "").slice(0, 12)]) }));
        ((K && K.doc) || []).forEach((o) => { const key = "od:" + (o.id || String(o.h || "").slice(0, 20)); it.push({ k: "x", key, nm: String(o.h || ""), t: c + "：" + String(o.h || "").replace(/^[⛔⚠️\s]+/, ""), ok: !!(R.x && R.x[key]), at: (R.x && R.x[key]) || "", go: go([String(o.h || "").slice(0, 12)]) }); });
      }
    } catch (e) { err("regCheck", e); }
    const noTpl = NOTPL.test(String(r.warn || ""));
    const warnReg = !!(st && !req.length && (st.warnReg || st.medEU));
    const kind = noTpl ? "notpl" : warnReg ? "warn" : "ok";
    if (kind !== "ok") {
      it.push({ k: "self", t: kind === "notpl"
        ? M(c + "：未調査（アプリに規制のひな形がありません）。必要な手続きを確かめる", c + ": not yet researched (no template in the app). Check the required procedures", c + "：未调查（应用中没有法规模板）。确认所需手续", c + ": sin investigar (no hay plantilla). Verifique los trámites")
        : M(c + "：必須の手続きがあるかは要確認。確かめる", c + ": whether mandatory procedures apply is unconfirmed. Check it", c + "：是否需要必需手续待确认。请确认", c + ": falta confirmar si hay trámites obligatorios. Verifíquelo"), ok: !!R.self, at: R.self || "", go: go(["確かめました", "未調査", "要確認"]) });
    }
    if (st && st.ban && st.ban.ban && st.ban.ban.length) it.push({ k: "ban", t: M(c + "：配合が禁止されている成分がある（このままでは販売不可）", c + ": contains a banned ingredient (cannot be sold as is)", c + "：含有禁用成分（无法照此销售）", c + ": contiene un ingrediente prohibido (no se puede vender así)"), ok: false, go: go(["販売不可", "禁止"]) });
    it.forEach((x) => { x.lb = String(x.t).replace(c + "：", "").replace(c + ": ", ""); if (x.go && Array.isArray(x.go.find)) x.go.find.unshift(x.lb); });
    const n = it.filter((x) => x.ok).length;
    return { c, it, n, m: it.length, kind, left: it.filter((x) => !x.ok), ban: it.some((x) => x.k === "ban") };
  }
  V.ctyState = ctyState;
  function chosenOf(t) { try { if (FL && typeof FL.chosenOf === "function") return FL.chosenOf(t); } catch (e) { err("chosenOf", e); } const cs = (t || ten() || {}).ctySel || {}; const ch = Array.isArray(cs.chosen) ? cs.chosen.filter(Boolean) : []; return { chosen: ch, conf: !!(ch.length && cs.chosenAt) }; }
  function step3() {
    const t = ten() || {}, d = dd() || t;
    const C = chosenOf(t);
    const it = [], per = {};
    if (!C.conf) it.push({ k: "conf", t: M("先に販売先国を確定する（STEP 02）", "Confirm the target countries first (STEP 02)", "请先确定销售国（STEP 02）", "Confirme primero los países (STEP 02)"), ok: false, go: { k: "cty", find: ["確定", "おすすめ"] } });
    else {
      try {
        if (fn("v56regXc") && fn("v56regCtxD")) {
          const ctx = W.v56regCtxD();
          const need = C.chosen.some((c) => d && d.regs && d.regs[c] && W.v56regXc(c, d.regs[c], ctx));
          if (need) {
            const R0 = recOf("_all");
            const tx = M("輸出管理（該非判定）：該非判定をして該非判定書を用意する（リスト規制に当たれば、どの国に送るときも経済産業大臣の輸出許可が要る）", "Export control: classify the product and prepare the classification sheet (an export licence is needed for any country if it is a listed item)", "出口管制（是否符合判定）：进行判定并准备判定书（如属清单管制，出口到任何国家都需要许可）", "Control de exportaciones: clasifique el producto (si está en la lista, necesita licencia para cualquier país)");
            it.push({ k: "xc", cty: "", t: tx, lb: tx, ok: !!R0.xc, at: R0.xc || "", go: { k: "ops:reg", cty: C.chosen[0], find: [tx, "輸出管理（該非判定）"] } });
          }
        }
      } catch (e) { err("xc", e); }
      C.chosen.forEach((c) => { const s = ctyState(c); per[c] = s; s.it.forEach((x) => it.push(Object.assign({ cty: c }, x))); });
    }
    const n = it.filter((x) => x.ok).length;
    const core = !!(C.conf && C.chosen.length && C.chosen.every((c) => d && d.regs && d.regs[c]));
    const S = {
      no: 3, nm: "規制を確かめる", sh: "規制", ic: "shield", it, n, m: it.length, pct: it.length ? Math.round((n / it.length) * 100) : 0, core, unit: "項目", per, chosen: C.chosen, v100: 1, v104: 1,
      note: M("確定した国ごとに、①規制の表を「表で確かめる（国名）」で確かめる ②表の必須の手続きを「対応済みにする」 ③書類の判断の表の必須（SDS など）を「対応済みにする」 ④未調査・要確認の国は確かめて「確かめました」。全部そろった国だけを「済み」に数えます（表があるだけ・未調査・要確認は数えません）",
        "For each confirmed country: (1) review the table, (2) mark the table’s required procedures done, (3) mark required documents from the decision table (e.g. SDS) done, (4) for not-yet-researched / unconfirmed countries, check and press “Checked”. Only countries with everything done count as done.",
        "每个已确定的国家：①确认法规表 ②将必需手续标记为已处理 ③将文件判断表的必需项（如 SDS）标记为已处理 ④未调查・待确认的国家确认后点击“已确认”。全部完成的国家才算完成。",
        "Para cada país: (1) revise la tabla, (2) marque los trámites obligatorios, (3) marque los documentos obligatorios (p. ej. SDS), (4) en países sin investigar o por confirmar, verifique y pulse «Verificado». Solo cuentan los países completos."),
    };
    // 該非判定は結果（非該当・該当）があるときだけ済み（deal の No.633 の決め）。内の呼び出し（ctyLevel・内訳・帯）も V100FLOW.step3 と同じ数にする
    try { const D4 = W.V104DEAL; if (D4 && typeof D4.fixStep3 === "function" && (!D4.opt || D4.opt.xcAtomic !== false)) D4.fixStep3(S); } catch (e) { err("xcfix", e); }
    try { track(S, t, d); } catch (e) { err("track", e); }
    return S;
  }
  V.step3 = step3;
  function ctyLevel(c) {
    try { const s = ctyState(c); if (!s.m || s.kind === "none") return { lv: "nores", s }; const xc = step3().it.find((x) => x.k === "xc"); if (s.n >= s.m && !s.ban && !(xc && !xc.ok)) return { lv: "done", s }; const tb = s.it.find((x) => x.k === "tbl"); return { lv: tb && tb.ok ? "part" : "none", s }; } catch (e) { err("ctyLevel", e); return { lv: "none", s: null }; }
  }
  V.ctyLevel = ctyLevel;
  if (FL && V.sw.s3 && !(FL.step3 && FL.step3.__v104)) {
    try {
      V.orig = { step3: FL.step3, ctyState: FL.ctyState, sepReq: FL.sepReq, ctyLevel: FL.ctyLevel };
      const s3 = function () { return V.sw.s3 ? step3() : V.orig.step3.apply(this, arguments); }; s3.__v104 = 1;
      const cs = function (c) { return V.sw.s3 ? ctyState(c) : V.orig.ctyState.apply(this, arguments); }; cs.__v104 = 1;
      const sr = function (c) { return V.sw.s3 ? sepReq(c) : V.orig.sepReq.apply(this, arguments); }; sr.__v104 = 1;
      const cl = function (c) { return V.sw.s3 ? ctyLevel(c) : V.orig.ctyLevel.apply(this, arguments); }; cl.__v104 = 1;
      FL.step3 = s3; FL.ctyState = cs; FL.sepReq = sr; FL.ctyLevel = cl;
      cnt("s3wrap");
    } catch (e) { err("s3wrap", e); }
  }

  /* ── STEP03 の内訳（なぜその数か）── */
  const KIND = {
    tbl: () => M("表の確かめ", "table review", "法规表确认", "revisión de tabla"),
    req: () => M("必要な手続き", "required procedures", "所需手续", "trámites obligatorios"),
    cond: () => M("条件つきの手続き", "conditional procedures", "有条件的手续", "trámites condicionales"),
    x: () => M("書類の判断の表", "document decision table", "文件判断表", "tabla de documentos"),
    self: () => M("未調査・要確認の確かめ", "check of unresearched items", "未调查・待确认的确认", "verificación pendiente"),
    ban: () => M("販売できない理由", "blocking issues", "无法销售的原因", "bloqueos"),
    xc: () => M("輸出管理（該非判定・商品に1つ）", "export control (one per product)", "出口管制（每个商品1项）", "control de exportación (uno por producto)"),
    conf: () => M("販売先国の確定", "confirm countries", "确定销售国", "confirmar países"),
  };
  V.KIND = KIND;
  function brk(S) {
    try {
      S = S || step3();
      if (!S || !Array.isArray(S.it)) return null;
      const per = {}, order = [];
      let common = null;
      S.it.forEach((x) => {
        if (x.k === "xc") { common = common || { n: 0, m: 0 }; common.m++; if (x.ok) common.n++; return; }
        if (x.k === "conf") return;
        const c = x.cty || "";
        if (!per[c]) { per[c] = { c, n: 0, m: 0, kinds: {} }; order.push(c); }
        const p = per[c]; p.m++; if (x.ok) p.n++;
        p.kinds[x.k] = (p.kinds[x.k] || 0) + 1;
      });
      const kindTxt = (p) => Object.keys(p.kinds).map((k) => (KIND[k] ? KIND[k]() : k) + " " + p.kinds[k]).join("・");
      const parts = order.map((c) => c + " " + per[c].m);
      if (common) parts.unshift(F(M("輸出管理 {m}", "export control {m}", "出口管制 {m}", "control de exportación {m}"), { m: common.m }));
      const line = S.it.length && S.it[0].k === "conf" ? "" : F(M("{m}項目の内訳：{p}", "{m} items: {p}", "{m}项的明细：{p}", "{m} elementos: {p}"), { m: S.m, p: parts.join(M("・", ", ", "・", ", ")) });
      const why = M("項目の数は、確定した国と、商品（HS コード・商材の分類）に当たる手続き・書類の数で決まります（商品ごとに違います）。", "The number depends on the confirmed countries and the procedures/documents that apply to this product (HS code and category), so it differs by product.", "项目数取决于已确定的国家，以及适用于本商品（HS 编码・商品分类）的手续和文件数量（因商品而异）。", "El número depende de los países y de los trámites/documentos que aplican a este producto (HS y categoría).");
      const detail = order.map((c) => c + "：" + per[c].m + M("項目（", " (", "项（", " (") + kindTxt(per[c]) + M("）", ")", "）", ")")).concat(common ? [KIND.xc() + "：" + common.m] : []).join(M("／", " / ", "／", " / "));
      return { line, why, detail, per, common, m: S.m, n: S.n };
    } catch (e) { err("brk", e); return null; }
  }
  V.brk = brk;

  /* ── 分母が変わったときの控え（この端末・商品ごと） ── */
  const LSK = "bc20_v104s3";
  const lsGet = () => { try { const o = JSON.parse(localStorage.getItem(LSK) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
  const lsPut = (o) => { try { const ks = Object.keys(o); if (ks.length > 60) ks.sort((a, b) => (+(o[a] && o[a].at) || 0) - (+(o[b] && o[b].at) || 0)).slice(0, ks.length - 60).forEach((k) => delete o[k]); localStorage.setItem(LSK, JSON.stringify(o)); } catch (e) { /* 保存できない端末 */ } };
  let ready = false;
  try { const go = () => setTimeout(() => { ready = true; }, 4000); if (document.readyState === "complete") go(); else W.addEventListener("load", go); } catch (e) { ready = true; }
  V.isReady = () => ready;
  function clsOf(t, d) {
    let md = ""; try { md = W.V98REG && typeof W.V98REG.md === "function" ? String((W.V98REG.md(t) || {}).v || "") : ""; } catch (e) { md = ""; }
    return { cat: String(t.cat || d.cat || ""), ck: String(t.catKey || d.catKey || ""), hs: String(t.hs || d.hs || "").replace(/\D/g, "").slice(0, 6), md, doms: domsSig(t) };
  }
  const hsF = (h) => { h = String(h || ""); return !h ? "—" : h.length > 4 ? h.slice(0, 4) + "." + h.slice(4) : h; };
  const itKey = (x) => (x.cty || "") + "|" + x.k + "|" + (x.key || x.nm || x.lb || x.t || "");
  const PEND = {}, MEM = {};
  function track(S, t, d) {
    if (!V.sw.chg || !ready || !t || !t.item || document.hidden) return;
    if (d && d !== t && d.item && t.item && String(d.item) !== String(t.item)) return; // 商品を切り替えた直後（画面の控えが前の商品）は数えない
    if (S.it.length && S.it[0].k === "conf") return; // 国が未確定
    const uid = String(t.uid || t.item);
    const keys = S.it.map(itKey);
    const ch = (S.chosen || []).slice().sort().join("・");
    const sigNow = S.m + "|" + ch + "|" + keys.join(",");
    if (MEM[uid] === sigNow) return; // 前に見た数と同じ（控えを読み直さない）
    const cls = clsOf(t, d || t);
    const all = lsGet();
    const last = all[uid];
    const lbOf = (x) => (x.cty ? x.cty + "：" : "") + String(x.lb || x.t || "").replace(/（[^）]*）$/, "").slice(0, 60);
    const lbs = {}; S.it.forEach((x) => { lbs[itKey(x)] = lbOf(x); });
    if (!last) { all[uid] = { m: S.m, keys, lbs, cls, ch, at: Date.now() }; lsPut(all); MEM[uid] = sigNow; return; }
    if (last.m === S.m && last.ch === ch && JSON.stringify(last.keys) === JSON.stringify(keys)) { delete PEND[uid]; MEM[uid] = sigNow; if (!last.lbs) { last.lbs = lbs; lsPut(all); } return; }
    // 同じ新しい数を、1.2 秒以上あけて2回見たときだけ「変わった」とする（読み込みの途中の数を拾わない）
    const p = PEND[uid];
    if (!p || p.sig !== sigNow) { PEND[uid] = { sig: sigNow, at: Date.now() }; return; }
    if (Date.now() - p.at < 1200) return;
    delete PEND[uid];
    const why = [];
    const c0 = last.cls || {};
    if (c0.cat !== cls.cat && (c0.cat || cls.cat)) why.push(F(M("商材の分類「{a}」→「{b}」", "category “{a}” → “{b}”", "商品分类“{a}”→“{b}”", "categoría «{a}» → «{b}»"), { a: c0.cat || "—", b: cls.cat || "—" }));
    if (c0.hs !== cls.hs && (c0.hs || cls.hs)) why.push(F(M("HS コード {a} → {b}", "HS code {a} → {b}", "HS 编码 {a} → {b}", "HS {a} → {b}"), { a: hsF(c0.hs), b: hsF(cls.hs) }));
    if (c0.md !== cls.md && c0.md && cls.md) { const L = { yes: M("医療機器", "medical device"), no: M("医療機器ではない", "not a medical device"), unk: M("医療機器かは要確認", "medical device: unconfirmed") }; why.push(F(M("医療機器かどうか（{a} → {b}）", "medical device status ({a} → {b})"), { a: L[c0.md] || c0.md, b: L[cls.md] || cls.md })); }
    if (c0.doms !== cls.doms && !why.length) why.push(M("商品の分野（食品・化粧品・医療機器 など）の判定", "product domain (food, cosmetics, medical devices…)", "商品领域（食品・化妆品・医疗器械等）的判定", "dominio del producto"));
    if (last.ch !== ch) why.push(F(M("確定した国 {a} → {b}", "confirmed countries {a} → {b}", "已确定的国家 {a} → {b}", "países {a} → {b}"), { a: last.ch || "—", b: ch || "—" }));
    const k0 = new Set(last.keys || []), k1 = new Set(keys);
    const lbl = (k) => { const x = S.it.find((y) => itKey(y) === k); if (x) return lbOf(x); if (last.lbs && last.lbs[k]) return last.lbs[k]; const s = String(k).split("|"); return (s[0] ? s[0] + "：" : "") + String(s[2] || s[1] || "").replace(/（[^）]*）$/, ""); };
    const add = keys.filter((k) => !k0.has(k)).map(lbl).slice(0, 6);
    const rem = (last.keys || []).filter((k) => !k1.has(k)).map(lbl).slice(0, 6);
    if (!why.length) why.push(M("当たる手続き・書類（規制の表・書類の判断の表）", "the procedures/documents that apply (regulation and document tables)", "适用的手续・文件（法规表・文件判断表）", "los trámites/documentos aplicables"));
    const chg = { from: last.m, to: S.m, at: Date.now(), why, add, rem, nAdd: keys.filter((k) => !k0.has(k)).length, nRem: (last.keys || []).filter((k) => !k1.has(k)).length };
    all[uid] = { m: S.m, keys, lbs, cls, ch, at: Date.now(), chg: last.m !== S.m ? chg : (last.chg || null) };
    lsPut(all);
    MEM[uid] = sigNow;
    cnt("chg");
  }
  V.track = track;
  // 分母の変わりの控え（7日以内のもの）
  V.chg = function (t) {
    try { t = t || ten(); if (!t) return null; const o = lsGet()[String(t.uid || t.item)]; const c = o && o.chg; if (!c || Date.now() - (+c.at || 0) > 7 * 864e5) return null; return c; } catch (e) { return null; }
  };
  V.chgLine = function (c) {
    if (!c) return "";
    const d = new Date(+c.at); const md = (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    let s = F(M("{at} に STEP 03 の項目が {a} → {b} に変わりました（変わったこと：{w}）。", "On {at} the STEP 03 items changed from {a} to {b} (because of: {w}).", "{at} STEP 03 的项目从 {a} 变为 {b}（原因：{w}）。", "El {at} los elementos del PASO 03 pasaron de {a} a {b} (por: {w})."), { at: md, a: c.from, b: c.to, w: (c.why || []).join(M("・", ", ")) });
    if (c.nRem) s += F(M("外れた項目 {n}：{x}{more}。", "Removed {n}: {x}{more}. ", "移除 {n} 项：{x}{more}。", "Quitados {n}: {x}{more}. "), { n: c.nRem, x: (c.rem || []).join("／"), more: c.nRem > (c.rem || []).length ? M(" ほか", " and more") : "" });
    if (c.nAdd) s += F(M("増えた項目 {n}：{x}{more}。", "Added {n}: {x}{more}. ", "新增 {n} 项：{x}{more}。", "Añadidos {n}: {x}{more}. "), { n: c.nAdd, x: (c.add || []).join("／"), more: c.nAdd > (c.add || []).length ? M(" ほか", " and more") : "" });
    return s;
  };
  // 22.03 step の取り決め（window.V103STEP03）に内訳を足す（同じ数）
  try {
    if (typeof W.V103STEP03 === "function" && !W.V103STEP03.__v104) {
      const o3 = W.V103STEP03;
      const g3 = function () { const R = o3.apply(this, arguments); try { if (R && V.sw.brk) { const B = brk(); if (B) R.brk = B; } } catch (e) { err("v103s3", e); } return R; };
      g3.__v104 = 1; W.V103STEP03 = g3;
      if (W.V103STEP) W.V103STEP.step3 = g3;
    }
  } catch (e) { err("wrap103s3", e); }

  /* ══════════════ No.649 準備点の規制の段：同じ数え方で ══════════════ */
  const REG_PTS = { done: 8, part: 4, none: 0, nores: 0 };
  if (fn("v71obReady") && !W.v71obReady.__v104) {
    try {
      const oR = W.v71obReady;
      const gR = function (cty) {
        const R = oR.apply(this, arguments);
        try {
          if (!V.sw.s3 || !R || typeof R !== "object" || !R.v100 || !cty) return R;
          const lv = ctyLevel(cty).lv;
          if (lv === R.v100.reg) return R;
          const rpt = REG_PTS[lv] || 0;
          R.pts = Math.max(0, (+R.pts || 0) - (+R.v100.regPts || 0) + rpt);
          R.v100.reg = lv; R.v100.regPts = rpt; R.reg = lv === "done";
          const miss = (Array.isArray(R.miss) ? R.miss : []).filter((m) => !(m && /^規制調査/.test(String(m[0]))));
          if (lv !== "done") miss.unshift([lv === "part" ? "規制調査（国の確かめの残り）" : "規制調査（国ごとに表で確かめる）", "ops"]);
          R.miss = miss;
          cnt("ready649");
        } catch (e) { err("ready649", e); }
        return R;
      };
      gR.__v104 = 1;
      W.v71obReady = gR;
    } catch (e) { err("wrapReady", e); }
  }
  // 札：STEP03 と同じ項目の数だけ。準備点の内訳は説明（title）へ
  V.regChip = function (cty, pts) {
    const S = step3();
    if (!S || !S.m || (S.it[0] && S.it[0].k === "conf")) return null;
    const p = cty && S.per && S.per[cty] ? S.per[cty] : null;
    const done = S.n >= S.m, part = !done && S.n > 0;
    const one = p ? F(M("（うち{c} {n}/{m}）", " ({c}: {n}/{m})", "（其中{c} {n}/{m}）", " ({c}: {n}/{m})"), { c: cty, n: p.n, m: p.m }) : "";
    const st = done ? M("済み", "done", "已完成", "hecho") : part ? M("途中", "in progress", "进行中", "en curso") : M("未確認", "not checked", "未确认", "sin revisar");
    const txt = F(M("規制調査 {n}/{m}項目{one}・{st}", "Regulations {n}/{m}{one} — {st}", "法规调查 {n}/{m}项{one}・{st}", "Normativa {n}/{m}{one} — {st}"), { n: S.n, m: S.m, one, st });
    const B = brk(S);
    let tip = M("規制調査の数は、現在地バーの STEP 03・規制を調べる画面の「STEP 03 規制を確かめる」と同じ項目の数です。", "The count is the same as STEP 03 in the journey bar and on the regulation screen.", "项目数与进度条 STEP 03、法规画面相同。", "El número coincide con el PASO 03.");
    if (B && B.detail) tip += " " + B.detail + M("。", ".");
    if (pts) tip += " " + F(M("貴社の準備（25点満点）のうち規制の点：{a}点（最大{b}点。国の確かめが全部済むと{b}点、表を確かめて残りがあると4点）。", "Regulation share of the 25-point readiness: {a} of {b} pts.", "25分准备度中法规得分：{a}分（满分{b}分）。", "Parte de normativa de los 25 puntos: {a} de {b}."), { a: pts.a, b: pts.b });
    return { done, part, txt, tip, n: S.n, m: S.m };
  };
  if (fn("v71obReadyHtml") && !W.v71obReadyHtml.__v104) {
    try {
      const oH = W.v71obReadyHtml;
      const gH = function (run) {
        let h = oH.apply(this, arguments);
        try {
          if (!V.sw.r649) return h;
          let R = null; try { R = run && run.cty && fn("v71obReady") ? W.v71obReady(run.cty) : null; } catch (e) { R = null; }
          const C = V.regChip(run && run.cty, R && R.v100 ? { a: R.v100.regPts, b: 8 } : null);
          if (!C) return h;
          const span = `<span class="v71rd${C.done ? " ok" : ""}${C.part ? " v100f-part" : ""} v103s-reg v104p-reg" data-v104p-reg="${C.n}/${C.m}" title="${E(C.tip)}">${C.done ? "✓" : C.part ? "△" : "✕"} ${E(C.txt)}</span>`;
          const re = /<span class="v71rd[^"]*"[^>]*>(?:(?!<\/span>)[^])*?(?:規制調査|Regulation|法规|Normativa|Regula)(?:(?!<\/span>)[^])*?(?:<small>[^<]*<\/small>)?(?:(?!<\/span>)[^])*?<\/span>/;
          if (re.test(String(h))) { h = String(h).replace(re, span); cnt("chip649"); }
        } catch (e) { err("chip649", e); }
        return h;
      };
      gH.__v104 = 1;
      W.v71obReadyHtml = gH;
    } catch (e) { err("wrapReadyHtml", e); }
  }

  /* ══════════════ No.636・675 STEP02 ══════════════ */
  V.s2 = function (t) {
    t = t || ten() || {};
    const cs = t.ctySel || {};
    const anal = !!((Array.isArray(cs.rec) && cs.rec.length) || (Array.isArray(cs.top) && cs.top.length));
    const C = chosenOf(t);
    return { anal, conf: !!C.conf, chosen: C.chosen, self: !!C.conf && !anal, via: String(cs.v68via || ""), at: String(cs.chosenAt || "") };
  };

  /* ══════════════ No.620 STEP04＝営業資料の画面の完成度 ══════════════ */
  V.gate = function () {
    try {
      const G = fn("dk3Gate") ? W.dk3Gate() : null;
      if (!Array.isArray(G) || !G.length) return null;
      const rows = G.filter((g) => g && typeof g === "object");
      const n = rows.filter((g) => (Array.isArray(g) ? g[5] : g.ok)).length;
      return { n, m: rows.length, pct: rows.length ? Math.round((n / rows.length) * 100) : 0 };
    } catch (e) { err("gate", e); return null; }
  };

  /* ══════════════ No.655 根拠のダイアログ（書類の判断の表・未調査の確かめにも） ══════════════ */
  // 名前：「v104:x:<書類の記号>」「v104:self」。v90 の根拠の控え（商品ごと）に同じ形で入れる
  V.evName = (k, key) => (k === "x" ? "v104:x:" + key : k === "self" ? "v104:self" : String(key || ""));
  V.evOf = function (c, nm) { try { return fn("v90regEvOf") ? W.v90regEvOf(c, nm) : null; } catch (e) { return null; } };
  V.evSet = function (c, nm, ev) { try { if (fn("v90regEvSet")) W.v90regEvSet(c, nm, ev); } catch (e) { err("evSet", e); } };
  function pend() { try { return typeof __v90regPend !== "undefined" ? __v90regPend : null; } catch (e) { return null; } } // eslint-disable-line no-undef
  V.pend = pend;
  V.applyEv = function (c, nm) {
    try {
      if (!FL) return;
      const m = String(nm).match(/^v104:x:(.+)$/);
      if (m) FL.setRec(c, "x", true, m[1]);
      else if (nm === "v104:self") FL.setRec(c, "self", true);
    } catch (e) { err("applyEv", e); }
  };
  if (fn("v90regEvFinish") && !W.v90regEvFinish.__v104) {
    try {
      const oF = W.v90regEvFinish;
      const gF = function (self) {
        const P = pend();
        if (!V.sw.ev655 || !P || P.already || !/^v104:/.test(String(P.nm || ""))) return oF.apply(this, arguments);
        // 土台は「根拠だけ残す」形（already）で通し、済みの記録はこの層で付ける（v54rToggle には渡さない）
        P.already = true; P.v104 = 1;
        let r;
        try { r = oF.apply(this, arguments); } catch (e) { err("evFinish", e); }
        if (pend() === P) { P.already = false; return r; } // 入力の確かめで止まった（窓はそのまま）
        V.applyEv(P.c, P.nm);
        cnt("ev655");
        try { if (fn("toast")) W.toast(M("済みにしました（根拠は行の「根拠を付ける」から直せます・取り消せます）", "Marked as done (you can edit the evidence or undo)", "已标记完成（可修改依据或撤销）", "Marcado como hecho")); } catch (e) { /* 無視 */ }
        return r;
      };
      gF.__v104 = 1;
      W.v90regEvFinish = gF;
    } catch (e) { err("wrapEvFinish", e); }
  }
  V.clearEv = function (c, nm) { V.evSet(c, nm, null); };
})();
