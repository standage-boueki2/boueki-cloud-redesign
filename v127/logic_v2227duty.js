/* 22.27 duty（reg・2026-12-22 大森さん⑤「規制調査に誤りがあると一気に信頼をなくす」の先行分：reg-01〜04 と FC_LIST127.md の「内蔵の表・A」）
   この層だけで 22.25 の上でも 22.26 の上でも動く（ほかの 22.26・22.27 の層に頼らない）。前の層・土台は書き換えない（関数を控えて包む・読み込み時に表の中身を直す＝V.undo() で戻る）。
   reg-01 関税：出どころのある表 V.ROWS だけから数を出す。無い国・HS は「要確認」。土台 RD・RD2・見本（PRODUCTS）の率は使わない
   reg-02 DDP_TAX（国ごとに1つだけの参考値。インドの酒 10% など）を使わない。関税か付加価値税が未確認の国は、DDP の価格を出さない。EPA で下がらない品に「下がることがある」と言わない
   reg-03 付加価値税は、国の標準の率（公的な頁）と HS で決まる率（茶の軽減など）だけ。酒税などは注記と「別にかかる」
   reg-04 手続きの名前・注意の文：根拠の無い費用・期間・日数を外し、役所の名前と要否を直す。FC_LIST127 の重さAの手続きを、書類の判断の表（V85DOC_D）に出どころつきで足す
   表のもと：tmp\qa127\reg\duty\data.mjs（build.mjs がこのファイルに入れる）。原文の引用と確かめた日は reg\DUTY_TABLE127.md
   切り替え：window.V127DUTY = { sw:false }（読み込み前）で直す前と同じ。部分は V.opt.duty／tax／ddp／proc／warn／lead／car／saved／ai／smp を false */
(function () {
  "use strict";
  const W = window;
  const pre = W.V127DUTY && typeof W.V127DUTY === "object" ? W.V127DUTY : {};
  if (pre.__v127duty) return;
  const V = (W.V127DUTY = pre);
  V.__v127duty = 1; V.ver = "22.27-duty"; V.CHK = "2026-12-22";
  if (V.sw === undefined) V.sw = true;
  V.opt = Object.assign({ duty: true, tax: true, ddp: true, proc: true, warn: true, lead: true, car: true, saved: true, ai: true, smp: true }, V.opt || {});
  V.err = V.err || null; V.errs = V.errs || []; V.n = V.n || {};
  const err = (k, e) => { try { const m = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 300); V.err = m; V.errs.push(m); if (V.errs.length > 30) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V._err = err;
  const cnt = (k) => { V.n[k] = (V.n[k] | 0) + 1; };
  const on = (k) => V.sw !== false && (!k || V.opt[k] !== false);
  V.on = on;
  const lang = () => { try { const l = String((typeof I18N !== "undefined" && I18N && I18N.lang) || (document.getElementById("lang") || {}).value || "ja"); return /^en/.test(l) ? 1 : /^zh/.test(l) ? 2 : /^es/.test(l) ? 3 : 0; } catch (e) { return 0; } }; // eslint-disable-line no-undef
  const L4 = (a) => (Array.isArray(a) ? (a[lang()] || a[1] || a[0]) : String(a == null ? "" : a));
  V.L4 = L4; V.lang = lang;
  const digits = (s) => String(s == null ? "" : s).replace(/[^\d]/g, "");
  const dd = () => { try { return typeof D !== "undefined" && D ? D : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const ten = () => { try { return typeof TEN !== "undefined" && TEN ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  function hide(o, k, v) { try { Object.defineProperty(o, k, { value: v, writable: true, configurable: true, enumerable: false }); } catch (e) { /* 凍った物 */ } }

  /* ══════════ 表 ══════════ */
  const ROWS = [["EU","090210",{"g":3.2,"e":0,"ag":"日EU・EPA","s":"xi","code":"0902100000"}],["EU","090220",{"g":0,"s":"xi","code":"0902200000","at":"2026-12-23"}],["EU","330499",{"g":0,"s":"xi","code":"3304990000"}],["EU","848210",{"g":8,"e":0,"ag":"日EU・EPA","s":"xi","code":"8482109000"}],["EU","620342",{"g":12,"e":0,"ag":"日EU・EPA","s":"xi","code":"6203423100"}],["EU","961700",{"g":6.7,"e":0,"ag":"日EU・EPA","s":"xi","code":"9617000000"}],["EU","940169",{"g":0,"s":"xi","code":"9401690000"}],["EU","300590",{"g":0,"s":"xi","code":"3005903100","at":"2026-12-23"}],["EU","220600",{"t":["0%（日EU・EPAの証明あり。無いと100Lあたり€7.70）","0% (with Japan–EU EPA proof; otherwise €7.70 per 100 L)","0%（有日欧EPA证明。否则每100升 €7.70）","0% (con prueba del AAE Japón-UE; si no, €7.70 por 100 L)"],"n":0,"ep":1,"x":"ex","s":"xi","code":"2206005900","sk":1}],["EU","220890",{"g":0,"x":"ex","s":"xi","code":"2208905600"}],["EU","870340",{"g":10,"e":0,"ag":"日EU・EPA","x":"euhv","s":"xi","code":"8703409090","at":"2026-12-23"}],["イギリス","090210",{"t":["0%（2028年末まで。元の率は2%）","0% (until the end of 2028; normally 2%)","0%（至2028年末，原税率2%）","0% (hasta fines de 2028; normalmente 2%)"],"n":0,"until":"2028-12-31","s":"uk","code":"0902100000"}],["イギリス","090220",{"g":0,"s":"uk","code":"0902200000","at":"2026-12-23"}],["イギリス","330499",{"g":0,"s":"uk","code":"3304990000"}],["イギリス","848210",{"g":8,"e":0,"ag":"日英EPA","s":"uk","code":"8482109000","at":"2026-12-23"}],["イギリス","620342",{"g":12,"e":0,"ag":"日英EPA","s":"uk","code":"6203423100"}],["イギリス","961700",{"g":0,"s":"uk","code":"9617000000"}],["イギリス","940169",{"g":0,"s":"uk","code":"9401690000"}],["イギリス","300590",{"g":0,"s":"uk","code":"3005903100","at":"2026-12-23"}],["イギリス","220600",{"t":["0%（日英EPAの証明あり。無いと100Lあたり£6.40）","0% (with Japan–UK EPA proof; otherwise £6.40 per 100 L)","0%（有日英EPA证明。否则每100升 £6.40）","0% (con prueba del AAE Japón-Reino Unido; si no, £6.40 por 100 L)"],"n":0,"ep":1,"x":"gb","s":"uk","code":"2206005900","sk":1}],["イギリス","220890",{"g":0,"x":"ex","s":"uk","code":"2208905600"}],["イギリス","220830",{"g":0,"x":"ex","s":"uk","code":"2208303000"}],["イギリス","870340",{"g":10,"e":0,"ag":"日英EPA","s":"uk","code":"8703409090","at":"2026-12-23"}],["EU","220830",{"g":0,"x":"ex","s":"xi","code":"2208303000"}],["EU","380894",{"g":6,"e":0,"ag":"日EU・EPA","s":"xi","code":"3808949000","at":"2026-12-23"}],["EU","610910",{"g":12,"e":0,"ag":"日EU・EPA","s":"xi","code":"6109100010","at":"2026-12-23"}],["EU","620343",{"g":12,"e":0,"ag":"日EU・EPA","s":"xi","code":"6203431900","at":"2026-12-23"}],["EU","620520",{"g":12,"e":0,"ag":"日EU・EPA","s":"xi","code":"6205200000","at":"2026-12-23"}],["EU","330510",{"g":0,"s":"xi","code":"3305100000","at":"2026-12-23"}],["EU","340130",{"g":4,"e":0,"ag":"日EU・EPA","s":"xi","code":"3401300000","at":"2026-12-23"}],["EU","392410",{"g":6.5,"e":0,"ag":"日EU・EPA","s":"xi","code":"3924100000","at":"2026-12-23"}],["EU","420231",{"g":3,"e":0,"ag":"日EU・EPA","s":"xi","code":"4202310000","at":"2026-12-23"}],["EU","691110",{"g":12,"e":0,"ag":"日EU・EPA","s":"xi","code":"6911100000","at":"2026-12-23"}],["EU","732393",{"g":3.2,"e":0,"ag":"日EU・EPA","s":"xi","code":"7323930000","at":"2026-12-23"}],["EU","848220",{"g":8,"e":0,"ag":"日EU・EPA","s":"xi","code":"8482200000","at":"2026-12-23"}],["EU","870322",{"g":10,"e":0,"ag":"日EU・EPA","s":"xi","code":"8703229090","at":"2026-12-23"}],["EU","940161",{"g":0,"s":"xi","code":"9401610000","at":"2026-12-23"}],["EU","940360",{"g":0,"s":"xi","code":"9403601000","at":"2026-12-23"}],["イギリス","330510",{"g":0,"s":"uk","code":"3305100000","at":"2026-12-23"}],["イギリス","392410",{"g":6,"e":0,"ag":"日英EPA","s":"uk","code":"3924100000","at":"2026-12-23"}],["イギリス","420231",{"g":2,"e":0,"ag":"日英EPA","s":"uk","code":"4202310000","at":"2026-12-23"}],["イギリス","610910",{"g":12,"e":0,"ag":"日英EPA","s":"uk","code":"6109100010","at":"2026-12-23"}],["イギリス","620343",{"g":12,"e":0,"ag":"日英EPA","s":"uk","code":"6203431900","at":"2026-12-23"}],["イギリス","620520",{"g":12,"e":0,"ag":"日英EPA","s":"uk","code":"6205200000","at":"2026-12-23"}],["イギリス","691110",{"g":12,"e":0,"ag":"日英EPA","s":"uk","code":"6911100000","at":"2026-12-23"}],["イギリス","848220",{"g":8,"e":0,"ag":"日英EPA","s":"uk","code":"8482200000","at":"2026-12-23"}],["イギリス","940161",{"g":0,"s":"uk","code":"9401610000","at":"2026-12-23"}],["イギリス","940360",{"g":0,"s":"uk","code":"9403601000","at":"2026-12-23"}],["イギリス","870322",{"g":10,"e":0,"ag":"日英EPA","s":"uk","code":"8703229090","at":"2026-12-23"}],["カナダ","090210",{"g":0,"s":"ca","code":"ch09-2026-3-eng.pdf","at":"2026-12-23"}],["カナダ","330499",{"g":6.5,"e":0,"ag":"CPTPP","s":"ca","code":"ch33-2026-3-eng.pdf","at":"2026-12-23"}],["カナダ","620342",{"g":17,"e":0,"ag":"CPTPP","s":"ca","code":"ch62-2026-3-eng.pdf","at":"2026-12-23"}],["カナダ","848210",{"g":0,"s":"ca","code":"ch84-2026-3-eng.pdf","at":"2026-12-23"}],["カナダ","961700",{"g":7.5,"e":0,"ag":"CPTPP","s":"ca","code":"ch96-2026-3-eng.pdf","at":"2026-12-23"}],["カナダ","940169",{"t":["0%（CPTPPの証明あり。無いと家庭用 9.5%・ほかは 0%）","0% (with CPTPP proof; otherwise 9.5% for household use, 0% for other use)","0%（有CPTPP证明。否则家用9.5%・其他0%）","0% (con prueba CPTPP; si no, 9.5% para uso doméstico y 0% para otros)"],"n":0,"ep":1,"s":"ca","code":"ch94-2026-3-eng.pdf","at":"2026-12-23"}],["カナダ","300590",{"g":0,"s":"ca","code":"ch30-2026-3-eng.pdf","at":"2026-12-23"}],["カナダ","220600",{"t":["0%（CPTPPの証明あり。無いと1Lあたり2.82〜12.95セント）","0% (with CPTPP proof; otherwise 2.82–12.95¢ per 1 L)","0%（有CPTPP证明。否则每1升2.82〜12.95分）","0% (con prueba CPTPP; si no, 2.82–12.95¢ por 1 L)"],"n":0,"ep":1,"x":"ex","s":"ca","code":"ch22-2026-3-eng.pdf","sk":1}],["オーストラリア","090210",{"g":0,"s":"au","code":"section-ii/chapter-9"}],["オーストラリア","330499",{"g":5,"e":0,"ag":"日豪EPA","s":"au","code":"section-vi/chapter-33","at":"2026-12-23"}],["オーストラリア","848210",{"g":5,"e":0,"ag":"日豪EPA","s":"au","code":"section-xvi/chapter-84","at":"2026-12-23"}],["オーストラリア","620342",{"g":5,"e":0,"ag":"日豪EPA","s":"au","code":"section-xi/chapter-62"}],["オーストラリア","300590",{"g":5,"e":0,"ag":"日豪EPA","s":"au","code":"section-vi/chapter-30","at":"2026-12-23"}],["オーストラリア","940169",{"g":5,"e":0,"ag":"日豪EPA","s":"au","code":"section-xx/chapter-94"}],["オーストラリア","961700",{"g":0,"s":"au","code":"section-xx/chapter-96"}],["オーストラリア","220600",{"g":0,"x":"au","s":"au","code":"section-iv/chapter-22","sk":1}],["オーストラリア","870340",{"g":5,"e":0,"ag":"日豪EPA","s":"au","code":"section-xvii/chapter-87","at":"2026-12-23"}],["韓国","090210",{"t":["513.6%（輸入枠の中は40%）","513.6% (40% within the import quota)","513.6%（配额内40%）","513.6% (40% dentro del cupo)"],"n":513.6,"s":"maff"}],["韓国","330499",{"g":6.5,"s":"kr","code":"3304991000"}],["韓国","848210",{"t":["13%（内径100mm以下）","13% (bore up to 100 mm)","13%（内径100mm以下）","13% (diámetro interior hasta 100 mm)"],"n":13,"s":"kr","code":"8482102000"}],["韓国","620342",{"g":13,"s":"kr","code":"6203421000","at":"2026-12-23"}],["韓国","300590",{"g":0,"s":"kr","code":"3005902000","at":"2026-12-23"}],["韓国","961700",{"g":8,"e":4,"ag":"RCEP","until":"2026-12-31","s":"kr","code":"9617001000","at":"2026-12-23"}],["台湾","090210",{"g":17,"s":"jtw"}],["台湾","220600",{"g":20,"x":"tw","s":"jtwl","sk":1}],["台湾","330499",{"g":0,"s":"twl","code":"0000373578"}],["台湾","848210",{"t":["内径35mm未満は 9%・35mm以上は 5%（紡織機専用は 3%）","9% for bore under 35 mm; 5% for 35 mm or more (3% for textile machines)","内径35mm未满9%・35mm以上5%（纺织机专用3%）","9% con diámetro interior menor de 35 mm; 5% desde 35 mm (3% para máquinas textiles)"],"n":null,"s":"tw14","code":"0000140255","at":"2026-12-23"}],["台湾","220890",{"t":["40%（焼酎・米の蒸留酒など）","40% (shochu, rice spirits, etc.)","40%（烧酒・米酒等）","40% (shochu, licor de arroz, etc.)"],"n":40,"x":"ex","s":"tw14","code":"0000140253","at":"2026-12-23"}],["台湾","870340",{"g":17.5,"x":"twcar","s":"jtwc","at":"2026-12-23"}],["タイ","090210",{"t":["90%（輸入枠の中は30%・日タイEPAの枠の中は0%）","90% (30% in quota; 0% in the Japan–Thailand EPA quota)","90%（配额内30%・日泰EPA配额内0%）","90% (30% en cupo; 0% en el cupo del AAE Japón-Tailandia)"],"n":90,"s":"maff"}],["タイ","220600",{"g":60,"e":0,"ag":"日タイEPA","x":"ex","s":"maff","sk":1}],["タイ","220830",{"g":60,"e":0,"ag":"日タイEPA","x":"ex","s":"thj","at":"2026-12-23"}],["タイ","220890",{"g":60,"e":0,"ag":"日タイEPA","x":"ex","s":"thj","at":"2026-12-23"}],["タイ","848210",{"until":"2027-01-22","t":["0%（2022-01-01 の表）","0% (table as of 2022-01-01)","0%（2022-01-01的税表）","0% (tabla del 2022-01-01)"],"n":0,"s":"the","at":"2026-12-23"}],["タイ","330499",{"g":30,"e":0,"ag":"日タイEPA","s":"jth"}],["ベトナム","220600",{"g":55,"e":0,"ag":"日ベトナムEPA","x":"vn","until":"2028-03-31","s":"vn","sk":1,"sp":1}],["ベトナム","220830",{"g":45,"e":0,"ag":"日ベトナムEPA","x":"vn","until":"2028-03-31","s":"vn"}],["ベトナム","220890",{"g":45,"e":0,"ag":"日ベトナムEPA","x":"vn","until":"2028-03-31","s":"vn","at":"2026-12-23"}],["マレーシア","090210",{"g":0,"s":"myk","at":"2026-12-23"}],["マレーシア","090220",{"g":0,"s":"myk","at":"2026-12-23"}],["マレーシア","090230",{"g":5,"s":"myk","at":"2026-12-23"}],["マレーシア","090240",{"g":5,"s":"myk","at":"2026-12-23"}],["マレーシア","330499",{"g":0,"s":"jmy"}],["マレーシア","220600",{"t":["純アルコール1LあたりRM25.5（CPTPPの証明でRM11.15）","RM25.5 per 1 L of alcohol (RM11.15 with CPTPP proof)","每1升纯酒精RM25.5（有CPTPP证明RM11.15）","RM25.5 por 1 L de alcohol (RM11.15 con prueba CPTPP)"],"until":"2026-12-31","n":null,"ep":1,"x":"ex","s":"maff","sk":1,"sp":1}],["インドネシア","090210",{"g":5,"e":0,"ag":"日インドネシアEPA","s":"idn","at":"2026-12-23"}],["インドネシア","090220",{"g":5,"e":0,"ag":"日インドネシアEPA","s":"idn","at":"2026-12-23"}],["インドネシア","090230",{"g":20,"e":0,"ag":"日インドネシアEPA","s":"idn","at":"2026-12-23"}],["インドネシア","090240",{"g":20,"e":0,"ag":"日インドネシアEPA","s":"idn","at":"2026-12-23"}],["インドネシア","220600",{"g":90,"x":"ex","s":"idn","sk":1,"sp":1}],["インドネシア","2208",{"g":150,"x":"ex","s":"idn","at":"2026-12-23"}],["インドネシア","330499",{"g":15,"e":0,"ag":"日インドネシアEPA","s":"idn"}],["フィリピン","090210",{"g":3,"e":0,"ag":"日フィリピンEPA","s":"phk","at":"2026-12-23"}],["フィリピン","090220",{"g":3,"e":0,"ag":"日フィリピンEPA","s":"phk","at":"2026-12-23"}],["フィリピン","090230",{"t":["3%（EPAの率は要確認）","3% (EPA rate to be confirmed)","3%（EPA税率待确认）","3% (tasa EPA por confirmar)"],"n":3,"s":"phk","at":"2026-12-23"}],["フィリピン","090240",{"t":["3%（EPAの率は要確認）","3% (EPA rate to be confirmed)","3%（EPA税率待确认）","3% (tasa EPA por confirmar)"],"n":3,"s":"phk","at":"2026-12-23"}],["フィリピン","220600",{"g":5,"e":0,"ag":"日フィリピンEPA","x":"ex","s":"maff","sk":1,"sp":1}],["フィリピン","220830",{"g":15,"e":0,"ag":"日フィリピンEPA","x":"ex","s":"phk","at":"2026-12-23"}],["フィリピン","220890",{"g":15,"e":0,"ag":"日フィリピンEPA","x":"ex","s":"phk","at":"2026-12-23"}],["フィリピン","220820",{"t":["10%（EPAの率は要確認）","10% (EPA rate to be confirmed)","10%（EPA税率待确认）","10% (tasa EPA por confirmar)"],"n":10,"x":"ex","s":"phk","at":"2026-12-23"}],["フィリピン","220840",{"t":["15%（EPAの率は要確認）","15% (EPA rate to be confirmed)","15%（EPA税率待确认）","15% (tasa EPA por confirmar)"],"n":15,"x":"ex","s":"phk","at":"2026-12-23"}],["フィリピン","220850",{"t":["15%（EPAの率は要確認）","15% (EPA rate to be confirmed)","15%（EPA税率待确认）","15% (tasa EPA por confirmar)"],"n":15,"x":"ex","s":"phk","at":"2026-12-23"}],["フィリピン","220860",{"t":["10%（EPAの率は要確認）","10% (EPA rate to be confirmed)","10%（EPA税率待确认）","10% (tasa EPA por confirmar)"],"n":10,"x":"ex","s":"phk","at":"2026-12-23"}],["フィリピン","220870",{"t":["10%（EPAの率は要確認）","10% (EPA rate to be confirmed)","10%（EPA税率待确认）","10% (tasa EPA por confirmar)"],"n":10,"x":"ex","s":"phk","at":"2026-12-23"}],["インド","2206",{"g":150,"x":"in","s":"cbic"}],["インド","2208",{"g":150,"x":"in","s":"cbic"}],["中国","090210",{"g":15,"e":8.2,"ag":"RCEP","until":"2026-12-31","s":"cnt"}],["中国","220600",{"g":40,"e":30.5,"ag":"RCEP","x":"cn","until":"2026-12-31","s":"cnt","sk":1,"sp":1}],["中国","220830",{"g":5,"x":"ex","s":"cnw"}],["中国","220890",{"g":10,"e":7.6,"ag":"RCEP","x":"ex","until":"2026-12-31","s":"cnt"}],["中国","330499",{"g":1,"x":"cncos","s":"cnt"}],["UAE","090210",{"g":0,"s":"jaet"}],["UAE","2206",{"g":50,"x":"ae","s":"jae"}],["UAE","2208",{"g":50,"x":"ae","s":"jae"}],["UAE","330499",{"g":5,"s":"jae"}],["ケニア","8703",{"g":35,"s":"kra"}],["モンゴル","220600",{"g":20,"e":0,"ag":"日モンゴルEPA","x":"ex","s":"maff","sk":1,"at":"2026-12-23"}],["ニュージーランド","0902",{"g":0,"s":"nz2","at":"2026-12-23"}],["スイス","090210",{"g":0,"s":"maff","at":"2026-12-23"}],["スイス","090220",{"g":0,"s":"maff","at":"2026-12-23"}],["スイス","220600",{"t":["0%（日スイスEPAの証明あり。無いと100kgあたりCHF28）","0% (with Japan–Switzerland EPA proof; otherwise CHF28 per 100 kg)","0%（有日瑞EPA证明。否则每100公斤 CHF28）","0% (con prueba del AAE Japón-Suiza; si no, CHF28 por 100 kg)"],"n":0,"ep":1,"x":"ex","s":"maff","sk":1,"at":"2026-12-23"}],["メキシコ","090210",{"g":20,"e":0,"ag":"CPTPP","s":"mx","at":"2026-12-23"}],["メキシコ","090220",{"g":20,"e":0,"ag":"CPTPP","s":"mx","at":"2026-12-23"}],["メキシコ","220600",{"g":20,"e":0,"ag":"CPTPP","x":"ex","s":"mx","sk":1,"at":"2026-12-23"}],["チリ","090210",{"g":6,"e":0,"ag":"日チリEPA","s":"cl","at":"2026-12-23"}],["チリ","090220",{"g":6,"e":0,"ag":"日チリEPA","s":"cl","at":"2026-12-23"}],["チリ","220600",{"g":6,"e":0,"ag":"日チリEPA","x":"ex","s":"cl","sk":1,"sp":1,"at":"2026-12-23"}],["ペルー","090210",{"g":6,"e":0,"ag":"日ペルーEPA","s":"pe","at":"2026-12-23"}],["ペルー","090220",{"g":6,"e":0,"ag":"日ペルーEPA","s":"pe","at":"2026-12-23"}],["ペルー","220600",{"g":6,"e":0,"ag":"日ペルーEPA","x":"ex","s":"pe","sk":1,"at":"2026-12-23"}],["韓国","220600",{"g":15,"e":10,"ag":"RCEP","x":"ex","until":"2026-12-31","s":"kr","code":"2206002010","sk":1,"sp":1}],["韓国","220830",{"g":20,"e":13.3,"ag":"RCEP","x":"ex","until":"2026-12-31","s":"kr","code":"2208301000"}],["韓国","220890",{"g":30,"e":22.5,"ag":"RCEP","x":"ex","until":"2026-12-31","s":"kr","code":"2208904000"}],["インドネシア","220830",{"g":150,"x":"ex","s":"idn"}],["ベトナム","330499",{"g":18,"e":0,"ag":"日ベトナムEPA","until":"2028-03-31","s":"vn"}],["ベトナム","848210",{"g":3,"e":0,"ag":"日ベトナムEPA","until":"2028-03-31","s":"vn"}],["ベトナム","090210",{"g":40,"e":0,"ag":"日ベトナムEPA","until":"2028-03-31","s":"vn"}],["台湾","220830",{"g":0,"x":"ex","s":"twl","code":"0000373578"}],["台湾","940169",{"g":0,"s":"twl","code":"0000373578"}],["台湾","961700",{"g":5,"s":"twl","code":"0000344303"}],["台湾","620342",{"g":10.5,"s":"twl","code":"0000397330"}],["中国","848210",{"t":["8%→6.1%（RCEPの証明あり。調心玉軸受は4.4%）","8% → 6.1% (with RCEP proof; self-aligning type 4.4%)","8%→6.1%（有RCEP证明。调心球轴承4.4%）","8% → 6.1% (con prueba del RCEP; autoalineables 4.4%)"],"n":8,"ep":1,"until":"2026-12-31","s":"cnt"}],["中国","961700",{"t":["8%（ステンレスの物）","8% (stainless steel)","8%（不锈钢制）","8% (acero inoxidable)"],"n":8,"s":"cnt"}],["中国","940169",{"g":0,"s":"cnt"}],["中国","620342",{"g":6,"s":"cnt"}],["ニュージーランド","870323",{"g":0,"s":"nz"}],["インド","090210",{"t":["110%（基本100%＋付加税10%。25g以下と1kg超3kg以下の包装だけ、日印CEPAの証明で0%）","110% (100% plus 10% surcharge; 0% with CEPA proof only for packs up to 25 g, or over 1 kg up to 3 kg)","110%（基本100%＋附加费10%。仅25克以下及1公斤以上3公斤以下包装，凭日印CEPA证明为0%）","110% (100% más recargo del 10%; 0% con prueba CEPA solo en envases de hasta 25 g o de 1 a 3 kg)"],"n":110,"s":"incepa"}],["インド","330499",{"until":"2027-01-22","t":["22%（基本20%＋付加税10%・2022-04-01 の表）","22% (20% basic plus 10% surcharge; table as of 2022-04-01)","22%（基本20%＋附加费10%・2022-04-01的税表）","22% (20% base más 10% de recargo; tabla del 2022-04-01)"],"n":22,"s":"inx","at":"2026-12-23"}],["インド","848210",{"until":"2027-01-22","t":["8.25%（基本7.5%＋付加税10%・2022-04-01 の表）","8.25% (7.5% basic plus 10% surcharge; table as of 2022-04-01)","8.25%（基本7.5%＋附加费10%・2022-04-01的税表）","8.25% (7.5% base más 10% de recargo; tabla del 2022-04-01)"],"n":8.25,"s":"inx","at":"2026-12-23"}]];
  const SRC = {"inx":{"p":["インド商務省 物品の譲許表（2022-04-01 時点の率）","India Dept. of Commerce, goods schedule (rates as of 1 Apr 2022)","印度商务部 货物减让表（2022-04-01时点税率）","India, Dep. de Comercio, lista de bienes (tasas al 1-4-2022)"],"u":"https://www.commerce.gov.in/files/2025-12/17062025_Final-Updated_2A-India-Goods-Schedule-Cleanv2-uploaded.pdf","d":"2022-04-01"},"the":{"p":["タイの譲許表（EFTA・2022-01-01 時点の率）","Thailand tariff schedule (EFTA; rates as of 1 Jan 2022)","泰国减让表（EFTA・2022-01-01时点税率）","Lista arancelaria de Tailandia (AELC; tasas al 1-1-2022)"],"u":"https://www.efta.int/sites/default/files/uploads/2025-01/EFTA-TH_-_Annex_II_-_Appendix_3_-_Tariff_Schedule_TH_to_CH.pdf","d":"2022-01-01"},"thj":{"p":["ジェトロ（タイ・酒）","JETRO (Thailand, alcohol)","JETRO（泰国・酒类）","JETRO (Tailandia, alcohol)"],"u":"https://www.jetro.go.jp/world/asia/th/foods/exportguide/alcohol.html","d":"2025-11"},"tw14":{"p":["台湾 海關進口稅則（2014年の改正）","Taiwan Customs Import Tariff (2014 amendment)","台湾 海关进口税则（2014年修正）","Taiwán, arancel de importación (enmienda de 2014)"],"u":"https://law.moj.gov.tw/LawClass/LawGetFile.ashx?lan=C&FileId=","d":"2014-01-22"},"myk":{"p":["マレーシア関税局 関税令 2025","Malaysian Customs Duties Order 2025","马来西亚海关 2025年关税令","Malasia, Orden de aranceles 2025"],"u":"https://www.customs.gov.my/images/06-prosedur/perintah-kastam/perintah/PUA_384.pdf","d":"2025-10-31"},"phk":{"p":["フィリピン関税委員会 税表","Philippine Tariff Commission tariff book","菲律宾关税委员会税则","Comisión Arancelaria de Filipinas"],"u":"https://tariffcommission.gov.ph/tariff-book-2022","d":"2024〜2028"},"nz2":{"p":["ニュージーランド税関 税表 第2部","New Zealand Customs, Tariff Section II","新西兰海关 税则第2部","Aduanas de Nueva Zelanda, Sección II"],"u":"https://www.customs.govt.nz/media/cfch3obt/section-ii-effective-20-october-2026.pdf","d":"2026-10-20"},"mx":{"p":["メキシコ経済省 税表（統合版）","Mexico Economy Ministry tariff (consolidated)","墨西哥经济部税则（合并版）","México, Secretaría de Economía (LIGIE unificada)"],"u":"https://www.snice.gob.mx/~oracle/SNICE_DOCS/LIGIEUnificada_30-06-22-LIGIE_20220630-20220630.pdf","d":"2022-06-30"},"cl":{"p":["チリ税関（一律 6%）","Chile Customs (flat 6%)","智利海关（统一6%）","Aduanas de Chile (6% general)"],"u":"https://www.aduana.cl/arancel-de-las-importaciones/aduana/2019-04-26/115654.html","d":"2019〜"},"pe":{"p":["ペルー 大統領令 404-2021-EF","Peru Supreme Decree 404-2021-EF","秘鲁 第404-2021-EF号最高法令","Perú, D.S. 404-2021-EF"],"u":"https://cdn.www.gob.pe/uploads/document/file/2676619/DS404_2021EF.pdf.pdf","d":"2021-12-31"},"idn":{"p":["インドネシア財務省 PMK 26/2022・PMK 60/2026","Indonesia Ministry of Finance, PMK 26/2022 and PMK 60/2026","印度尼西亚财政部 PMK 26/2022・PMK 60/2026","Indonesia, Min. de Finanzas, PMK 26/2022 y PMK 60/2026"],"u":"https://jdih.kemenkeu.go.id/dok/pmk-60-tahun-2026","d":"2026-08-01"},"vn":{"p":["ベトナム政府 政令 26/2023・124/2022（日ベトナムEPA）","Vietnam Decrees 26/2023 and 124/2022 (VJEPA)","越南政府 第26/2023・124/2022号议定（日越EPA）","Vietnam, Decretos 26/2023 y 124/2022 (AAE)"],"u":"https://vanban.chinhphu.vn/?pageid=27160&docid=208020","d":"2023-05-31"},"twl":{"p":["台湾 海關進口稅則（改正の付表）","Taiwan Customs Import Tariff (amended schedule)","台湾 海关进口税则（修正附表）","Taiwán, arancel de importación (anexo)"],"u":"https://law.moj.gov.tw/LawClass/LawGetFile.ashx?lan=C&FileId=","d":"2023〜2025"},"cnt":{"p":["中国 進出口税則（2026）","China Import and Export Tariff (2026)","中国 进出口税则（2026）","China, Arancel de importación (2026)"],"u":"https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/P020251231607833453633.pdf","d":"2025-12-31"},"nz":{"p":["ニュージーランド税関 税表 第17部","New Zealand Customs, Tariff Section XVII","新西兰海关 税则第17部","Aduanas de Nueva Zelanda, Sección XVII"],"u":"https://www.customs.govt.nz/media/3mih1ait/section-xvii-effective-20-october-2026.pdf","d":"2026-10-20"},"incepa":{"p":["インド商務省 日印CEPA 譲許表（139頁）","India Dept. of Commerce, Japan–India CEPA schedule (p. 139)","印度商务部 日印CEPA减让表（139页）","India, Dep. de Comercio, lista CEPA (p. 139)"],"u":"https://www.commerce.gov.in/files/2025-06/India%20-%20Japan%20CEPA.pdf","d":"2011"},"maff":{"p":["農林水産省「EPA関税率早見表」","MAFF Japan, EPA tariff table","日本农林水产省《EPA关税率一览》","MAFF Japón, tabla arancelaria EPA"],"u":"https://www.maff.go.jp/j/kokusai/renkei/fta_kanren/attach/xls/epa_n-38.xlsx","d":"2026-04-01"},"xi":{"p":["EU の税率（英国政府 Trade Tariff の EU 欄）","EU tariff (UK Trade Tariff, EU section)","欧盟税率（英国政府 Trade Tariff 欧盟栏）","Arancel UE (UK Trade Tariff, sección UE)"],"u":"https://www.trade-tariff.service.gov.uk/xi/commodities/","d":"2026-12-22"},"uk":{"p":["英国政府 Trade Tariff","UK Trade Tariff (GOV.UK)","英国政府 Trade Tariff","UK Trade Tariff (GOV.UK)"],"u":"https://www.trade-tariff.service.gov.uk/commodities/","d":"2026-12-22"},"ca":{"p":["カナダ国境サービス庁 税表 2026-3","CBSA Customs Tariff 2026-3","加拿大边境服务局 税则 2026-3","CBSA, Arancel 2026-3"],"u":"https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/01-99/","d":"2026-12-01"},"au":{"p":["豪州国境警備隊 税表（Schedule 3・11）","Australian Border Force tariff (Sch. 3, 11)","澳大利亚边境执法局 税则（附表3・11）","Australian Border Force (Anexos 3 y 11)"],"u":"https://www.abf.gov.au/importing-exporting-and-manufacturing/tariff-classification/current-tariff/schedule-3/","d":"2026-12-22"},"kr":{"p":["韓国関税庁 UNI-PASS 税率表（2026年）","Korea Customs UNI-PASS (2026)","韩国关税厅 UNI-PASS（2026年）","Aduanas de Corea UNI-PASS (2026)"],"u":"https://unipass.customs.go.kr/clip/hsinfosrch/openULS0201007Q.do?cntyCd=KR&searchVal=","d":"2026"},"cbic":{"p":["インド CBIC 告示 45/2025（基本 50%）・CBIC 旅客の案内（AIDC 100%）","India CBIC Notification 45/2025 (BCD 50%) and passenger guide (AIDC 100%)","印度 CBIC 通告45/2025（基本50%）及旅客指南（AIDC 100%）","India CBIC Notif. 45/2025 (BCD 50%) y guía (AIDC 100%)"],"u":"https://www.cbic.gov.in/resources/htdocs-cbec/cst_45_2025_3.pdf","d":"2025-10-24"},"tw":{"p":["台湾 財政部関務署「海關進口稅則資料」（2026-11-30 確認）","Taiwan Customs import tariff data (checked 2026-11-30)","台湾 财政部关务署《海关进口税则资料》（2026-11-30 确认）","Aduanas de Taiwán, arancel (verificado 2026-11-30)"],"u":"https://data.gov.tw/dataset/80871","d":"2026-01-28"},"cnw":{"p":["中国 国務院関税税則委員会 公告 2026年第1号（ウイスキー）","China Tariff Commission Notice 2026 No. 1 (whisky)","中国 国务院关税税则委员会公告2026年第1号（威士忌酒）","China, Comisión Arancelaria, Aviso 2026 n.º 1 (whisky)"],"u":"https://gss.mof.gov.cn/gzdt/zhengcefabu/202601/t20260130_3982984.htm","d":"2026-01-30"},"cn":{"p":["中国 国務院税則委員会 公告〔2018〕4号の表","China Tariff Commission Notice [2018] No. 4","中国 国务院关税税则委员会公告〔2018〕4号","China, Comisión Arancelaria, Aviso [2018] n.º 4"],"u":"https://www.gov.cn/zhengce/zhengceku/2018-12/31/5439486/files/644501c6ffe749148b6ff018c304570c.pdf","d":"2018-07-01"},"jtw":{"p":["ジェトロ（台湾・緑茶）","JETRO (Taiwan, green tea)","JETRO（台湾・绿茶）","JETRO (Taiwán, té verde)"],"u":"https://www.jetro.go.jp/world/asia/tw/foods/exportguide/greentea.html","d":""},"jtwl":{"p":["ジェトロ（台湾・酒）","JETRO (Taiwan, alcohol)","JETRO（台湾・酒类）","JETRO (Taiwán, alcohol)"],"u":"https://www.jetro.go.jp/world/asia/tw/foods/exportguide/alcohol.html","d":""},"jth":{"p":["ジェトロ（タイ・化粧品）・タイ税関の日タイEPA告示","JETRO (Thailand, cosmetics) and Thai Customs JTEPA notice","JETRO（泰国・化妆品）及泰国海关日泰EPA公告","JETRO (Tailandia, cosméticos) y aviso JTEPA de la Aduana tailandesa"],"u":"https://www.jetro.go.jp/world/qa/04A-030130.html","d":"2026-01"},"jid":{"p":["ジェトロ（インドネシア・化粧品）","JETRO (Indonesia, cosmetics)","JETRO（印度尼西亚・化妆品）","JETRO (Indonesia, cosméticos)"],"u":"https://www.jetro.go.jp/world/qa/04A-030106.html","d":"2025-08"},"jmy":{"p":["ジェトロ（マレーシア・化粧品）","JETRO (Malaysia, cosmetics)","JETRO（马来西亚・化妆品）","JETRO (Malasia, cosméticos)"],"u":"https://www.jetro.go.jp/world/qa/04A-000967.html","d":""},"jae":{"p":["ジェトロ（UAE・関税制度）","JETRO (UAE, customs duties)","JETRO（阿联酋・关税制度）","JETRO (EAU, aranceles)"],"u":"https://www.jetro.go.jp/world/middle_east/ae/trade_03.html","d":"2026-09-01"},"jaet":{"p":["ジェトロ（UAE・緑茶）","JETRO (UAE, green tea)","JETRO（阿联酋・绿茶）","JETRO (EAU, té verde)"],"u":"https://www.jetro.go.jp/world/middle_east/ae/foods/exportguide/greentea.html","d":""},"kra":{"p":["ケニア歳入庁（KRA）2025-06-06 の発表","Kenya Revenue Authority, 6 Jun 2025","肯尼亚税务局（KRA）2025-06-06 公告","Kenya Revenue Authority, 6 jun 2025"],"u":"https://www.kra.go.ke/news-center/press-release/2224-clarification-on-implementation-of-revised-current-retail-selling-price-crsp-list-for-used-motor-vehicles","d":"2025-06-06"},"jtwc":{"p":["ジェトロ（台湾・中古車）","JETRO (Taiwan, used cars)","JETRO（台湾・二手车）","JETRO (Taiwán, coches usados)"],"u":"https://www.jetro.go.jp/world/qa/04A-090913.html","d":"2025-07"},"mn":{"p":["モンゴル税関（自動車の税）","Mongolian Customs (vehicle taxes)","蒙古海关（汽车税）","Aduanas de Mongolia (vehículos)"],"u":"https://customs.gov.mn/%D0%B0%D0%B2%D1%82%D0%BE-%D0%BC%D0%B0%D1%88%D0%B8%D0%BD%D1%8B-%D0%BE%D0%BD%D1%86%D0%B3%D0%BE%D0%B9-%D0%B0%D0%BB%D0%B1%D0%B0%D0%BD-%D1%82%D0%B0%D1%82%D0%B2%D0%B0%D1%80/","d":""}};
  const XT = {"euhv":["新車のハイブリッド車は、2026-12-01 から輸入の数量枠の中だけ（最長200日・欧州委員会 2026-11-24）","New hybrid cars: imports only within quota from 2026-12-01 (up to 200 days; European Commission, 2026-11-24)","新车混合动力车自2026-12-01起仅限配额内进口（最长200天・欧盟委员会 2026-11-24）","Coches híbridos nuevos: solo dentro del cupo desde 2026-12-01 (hasta 200 días; Comisión Europea, 2026-11-24)"],"euhv2":["新車のハイブリッド車は、輸入の数量枠がいまもあるかを確かめてください","New hybrid cars: check whether the import quota still applies","新车混合动力车请确认进口配额是否仍然有效","Coches híbridos nuevos: compruebe si sigue vigente el cupo de importación"],"gb":["英国の酒税：8.5〜22%の酒は純アルコール1Lあたり £30.62（2026-02-01から）","UK alcohol duty: £30.62 per litre of pure alcohol for 8.5–22% ABV (from 1 Feb 2026)","英国酒税：8.5〜22%的酒每升纯酒精 £30.62（2026-02-01起）","Impuesto británico: £30,62 por litro de alcohol puro, 8,5–22% (desde 1 feb 2026)"],"vn":["特別消費税が別にかかる（2027年1月に変わります。確かめ直します）","Special consumption tax also applies (changes in January 2027; we will re-check)","另征特别消费税（2027年1月变更，届时重新确认）","Además, impuesto especial (cambia en enero de 2027; lo revisaremos)"],"de27":["酒税が別にかかる（2027年1月に変わります。確かめ直します）","Liquor tax also applies (changes in January 2027; we will re-check)","另征酒税（2027年1月变更，届时重新确认）","También se aplica impuesto al alcohol (cambia en enero de 2027; lo revisaremos)"],"cncos":["値段の高い化粧品には、消費税も別にかかる（要確認）","High-priced cosmetics also face consumption tax (to be confirmed)","高档化妆品另征消费税（待确认）","Los cosméticos de precio alto pagan además impuesto al consumo (por confirmar)"],"tw":["台湾の酒税：清酒は 1L・1度ごとに NT$7","Taiwan alcohol tax: sake NT$7 per litre per degree","台湾酒税：清酒每升每度 NT$7","Impuesto de Taiwán: sake NT$7 por litro y grado"],"au":["ワイン税（WET）29% が別にかかる（日本酒）","Wine equalisation tax (WET) of 29% also applies to sake","清酒另征葡萄酒税（WET）29%","Además, impuesto WET del 29% para el sake"],"ex":["酒税が別にかかる（金額は要確認）","Liquor tax also applies (amount to be confirmed)","另征酒税（金额待确认）","También se aplica impuesto al alcohol (por confirmar)"],"ae":["ドバイは酒税 30% が別にかかる","Dubai also charges a 30% alcohol tax","迪拜另征30%酒税","Dubái cobra además un 30% de impuesto al alcohol"],"cn":["消費税 10% が別にかかる（日本酒）","Consumption tax of 10% also applies (sake)","清酒另征消费税10%","Además, impuesto al consumo del 10% (sake)"],"in":["GST の対象外。州の税が別にかかる","Outside GST; state taxes also apply","不适用GST，另征各邦税","Fuera del GST; se aplican impuestos estatales"],"mncar":["自動車の物品税が別にかかる（排気量と年数で決まる・要確認）","Vehicle excise also applies (by engine size and age; to be confirmed)","另征汽车消费税（按排量和车龄・待确认）","Además, impuesto especial por cilindrada y antigüedad (por confirmar)"],"twcar":["貨物税 25〜30% が別にかかる","Commodity tax of 25–30% also applies","另征货物税25〜30%","Además, impuesto a mercancías del 25–30%"]};
  const VAT = {"シンガポール":[9,"https://www.jetro.go.jp/world/asia/sg/trade_03.html"],"台湾":[5,"https://www.jetro.go.jp/world/asia/tw/trade_03.html"],"韓国":[10,"https://www.jetro.go.jp/world/asia/kr/trade_03.html"],"タイ":[7,"https://www.jetro.go.jp/world/asia/th/trade_03.html"],"インドネシア":[11,"https://www.jetro.go.jp/world/asia/idn/trade_03.html"],"フィリピン":[12,"https://www.jetro.go.jp/world/asia/ph/trade_03.html"],"中国":[13,"https://www.jetro.go.jp/world/asia/cn/trade_03.html"],"UAE":[5,"https://www.jetro.go.jp/world/middle_east/ae/trade_03.html"],"カナダ":[5,"https://www.jetro.go.jp/world/n_america/ca/trade_03.html"],"イギリス":[20,"https://www.jetro.go.jp/world/europe/uk/trade_03.html"],"ドイツ":[19,"https://europa.eu/youreurope/business/taxation/vat/vat-rules-rates/index_en.htm"],"フランス":[20,"https://europa.eu/youreurope/business/taxation/vat/vat-rules-rates/index_en.htm"],"オーストラリア":[10,"https://www.jetro.go.jp/world/oceania/au/trade_03.html"],"ニュージーランド":[15,"https://www.jetro.go.jp/world/oceania/nz/trade_03.html"],"ケニア":[16,"https://www.jetro.go.jp/world/africa/ke/trade_03.html"]};
  const HSV = {"ベトナム":{"2206":[10,"https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45374/57334-1-2025895-896174-2025-nd-cp.pdf"],"2208":[10,"https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45374/57334-1-2025895-896174-2025-nd-cp.pdf"],"330499":[8,"https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45374/57334-1-2025895-896174-2025-nd-cp.pdf","2026-12-31"],"090210":[8,"https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45374/57334-1-2025895-896174-2025-nd-cp.pdf","2026-12-31"]},"ドイツ":{"090210":[7,"https://www.gesetze-im-internet.de/ustg_1980/anlage_2.html"]},"フランス":{"090210":[5.5,"https://www.jetro.go.jp/world/europe/eu/foods/exportguide/greentea.html"]},"イギリス":{"090210":[0,"https://www.trade-tariff.service.gov.uk/commodities/0902100000"]},"オーストラリア":{"090210":[0,"https://www.ato.gov.au/law/view/document?DocID=GII%2FGSTIIFL1%2FNAT%2FATO%2F00001"]},"インド":{"330499":[18,"https://courier.cbic.gov.in/ECCS/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20(RATE)%20-1759486719.pdf"],"848210":[18,"https://courier.cbic.gov.in/ECCS/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20(RATE)%20-1759486719.pdf"],"090210":[5,"https://courier.cbic.gov.in/ECCS/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20(RATE)%20-1759486719.pdf"]},"シンガポール":{"090210":[9,"https://www.jetro.go.jp/world/asia/sg/trade_03.html"]},"台湾":{"090210":[5,"https://www.jetro.go.jp/world/asia/tw/trade_03.html"]},"UAE":{"090210":[5,"https://www.jetro.go.jp/world/middle_east/ae/trade_03.html"]},"マレーシア":{"220600":[10,"https://www.jetro.go.jp/world/asia/my/foods/exportguide/alcohol.html"],"330499":[5,"https://mysst.customs.gov.my/wp-content/uploads/2025/07/1-PUA-170_2025.pdf"]}};
  const NOVAT = {"香港":1,"アメリカ":1};
  V.ROWS = ROWS; V.SRC = SRC; V.VAT = VAT; V.HSV = HSV; V.XT = XT;
  const EU27 = ["ドイツ", "フランス", "イタリア", "スペイン", "オランダ", "ベルギー", "ポルトガル", "アイルランド", "オーストリア", "ポーランド", "チェコ", "ハンガリー", "スウェーデン", "デンマーク", "フィンランド", "ギリシャ", "ルーマニア", "ブルガリア", "クロアチア", "スロバキア", "スロベニア", "エストニア", "ラトビア", "リトアニア", "ルクセンブルク", "マルタ", "キプロス"];
  const ALIAS = { 米国: "アメリカ", アメリカ合衆国: "アメリカ", USA: "アメリカ", US: "アメリカ", "United States": "アメリカ", 英国: "イギリス", UK: "イギリス", GB: "イギリス", "United Kingdom": "イギリス", アラブ首長国連邦: "UAE", ドバイ: "UAE", AE: "UAE", 豪州: "オーストラリア", Australia: "オーストラリア", 大韓民国: "韓国", 中華人民共和国: "中国", 台灣: "台湾", "Hong Kong": "香港", Singapore: "シンガポール", Taiwan: "台湾", Germany: "ドイツ", France: "フランス", EU: "EU", ヨーロッパ: "EU", 欧州: "EU" };
  const canon = (c) => { const s = String(c == null ? "" : c).trim(); return ALIAS[s] || s; };
  V.canon = canon;
  const isUS = (c) => canon(c) === "アメリカ";
  const AG = { "日EU・EPA": ["日EU・EPA", "Japan–EU EPA", "日欧EPA", "AAE Japón-UE"], 日英EPA: ["日英EPA", "Japan–UK EPA", "日英EPA", "AAE Japón-Reino Unido"], CPTPP: ["CPTPP", "CPTPP", "CPTPP", "CPTPP"], RCEP: ["RCEP", "RCEP", "RCEP", "RCEP"],
    日豪EPA: ["日豪EPA", "Japan–Australia EPA", "日澳EPA", "AAE Japón-Australia"], 日タイEPA: ["日タイEPA", "Japan–Thailand EPA", "日泰EPA", "AAE Japón-Tailandia"], 日ベトナムEPA: ["日ベトナムEPA", "Japan–Vietnam EPA", "日越EPA", "AAE Japón-Vietnam"], 日インドネシアEPA: ["日インドネシアEPA", "Japan–Indonesia EPA", "日印尼EPA", "AAE Japón-Indonesia"],
    日フィリピンEPA: ["日フィリピンEPA", "Japan–Philippines EPA", "日菲EPA", "AAE Japón-Filipinas"], 日モンゴルEPA: ["日モンゴルEPA", "Japan–Mongolia EPA", "日蒙EPA", "AAE Japón-Mongolia"], 日アセアンEPA: ["日アセアンEPA", "ASEAN–Japan EPA", "日本—东盟EPA", "AAE ASEAN-Japón"], 日チリEPA: ["日チリEPA", "Japan–Chile EPA", "日智EPA", "AAE Japón-Chile"], 日ペルーEPA: ["日ペルーEPA", "Japan–Peru EPA", "日秘EPA", "AAE Japón-Perú"] };
  const pc = (n) => String(n) + "%";
  // お客様に出す関税の書き方（4言語）。EPA で下がる時は「一般→EPA」。土台の読み取り（v56priceDutyParse）は「A%→B%」を「通常 A・EPA B」と読む
  function txt4(o) {
    if (o.t) return o.t;
    if (o.e != null && o.ag) { const a = AG[o.ag] || [o.ag, o.ag, o.ag, o.ag]; return [pc(o.g, 0) + "→" + pc(o.e, 0) + "（" + a[0] + "の証明あり）", pc(o.g, 1) + "→" + pc(o.e, 1) + " (with " + a[1] + " proof)", pc(o.g, 2) + "→" + pc(o.e, 2) + "（有" + a[2] + "证明）", pc(o.g, 3) + "→" + pc(o.e, 3) + " (con prueba del " + a[3] + ")"]; }
    return [pc(o.g, 0), pc(o.g, 1), pc(o.g, 2), pc(o.g, 3)];
  }
  const IDX = {};
  ROWS.forEach((r) => { const o = r[2]; (IDX[r[0]] = IDX[r[0]] || []).push({ h: r[1], o, t: txt4(o), n: o.n !== undefined ? o.n : o.g, low: !!(o.ep || (o.e != null && o.e < o.g)) }); });
  function srcOf(o) { const s = SRC[o.s] || {}; let u = s.u || ""; if (o.code && /^(xi|uk|ca|au|kr|twl|tw14)$/.test(o.s)) u += o.code; return { p: s.p || ["", "", "", ""], u, d: s.d || "" }; }
  // 端末の今日（期限のある率は、日付が来たら自動で「要確認」）
  V.today = function () { const d = V.now ? new Date(V.now) : new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const past = (u) => !!u && V.today() > u;
  V.N27 = ["2027年1月に変わります（確かめ直します）", "Changes in January 2027 (we will re-check)", "2027年1月变更（届时重新确认）", "Cambia en enero de 2027 (lo revisaremos)"];
  // 中古の乗用車：輸入が禁止の国は、率ではなく「輸入できません」
  const CARBAN = { タイ: "https://www.jetro.go.jp/world/asia/th/trade_02.html", フィリピン: "https://www.jetro.go.jp/world/asia/ph/trade_02.html" };
  const T_BAN = ["輸入できません（中古の乗用車）", "Import not allowed (used passenger cars)", "不能进口（二手乘用车）", "No se puede importar (turismos usados)"];
  // 別にかかる税の書き方：日付のある物は、過ぎたら金額を出さない
  function xtOf(k, x) {
    if (!x || !XT[x]) return null;
    if (x === "gb" && past("2027-01-31")) return XT.ex;
    if (k === "ドイツ" && x === "ex") return past("2026-12-31") ? XT.ex : XT.de27;
    if (x === "vn" && past("2026-12-31")) return XT.ex;
    if (x === "euhv" && past("2027-06-18")) return XT.euhv2; // 2026-12-01 から最長200日
    return XT[x];
  }
  V.xt = (c, x) => xtOf(canon(c), x);
  /* HS 2206.00 には、清酒のほかに、りんご酒・はちみつ酒・果実酒などが入る。確かめたのは清酒の率だけなので、清酒と分かる時だけ出す。
     返り値："still"＝清酒／"spark"＝発泡の清酒／""＝分からない（迷う言葉が1つでもあれば ""＝要確認。間違って清酒としない側） */
  const SK_POS = /清酒|日本酒|純米|吟醸|本醸造|貴醸酒|にごり酒|nihonshu|junmai|gin(?:jo|jyo)|honjozo|\bsak[eé](?![a-z])/i;
  const SK_NG = /合成清酒|synthetic|[りリ][んン][ごゴ]|林檎|アップル|\bapple|シードル|cider|\bperry\b|ペリー|はちみつ|ハチミツ|蜂蜜|ミード|\bmead\b|honey|どぶろく|濁酒|doburoku|マッコリ|マッカリ|ma[kc]k?g?[ge]*ol+i|フルーツ|果実|果汁|\bfruits?\b|ワイン|wine|梅酒|梅(?:入|風味|果)|plum|umeshu|ビール|\bbeer|\bale\b|発泡酒|(?:発酵|醸造|アルコール)飲料|beverage|\bdrinks?\b|リキュール|liqueur|焼酎|shochu|泡盛|ウイスキー|whisk|風(?:味|の?(?:飲料|お?酒|ドリンク|アルコール))|テイスト|taste|style|flavou?r|ゆず|柚子|yuzu|桃(?:酒|果|風味|味)|ピーチ|peach|いちご|苺|みかん|レモン|lemon|グレープ|ぶどう|葡萄|grape|カクテル|cocktail|ハイボール|サワー|チューハイ|甘酒|amazake|料理酒|みりん|mirin|cooking|調味|ノンアル|non-?alcohol|alcohol-?free|ベース|\bbase|ミックス|\bmix|酒粕|lees|\bfree\b/i;
  const SK_NG2 = /果汁|りんご(?!酸)|リンゴ(?!酸)|はちみつ|蜂蜜|麦芽|ホップ|ぶどう|葡萄|香料|梅(?:果|エキス|酒)|malt|\bhops?\b|honey|juice/i;
  const SK_SP = /スパークリング|発泡|微発泡|活性|瓶内二次|二次発酵|泡酒|あわ酒|炭酸|ガス|シュワ|sparkling|carbonat|fizz|\bawa\b/i;
  function sakeOf(p) {
    try {
      if (!p) return ""; const nz = (x) => String(x == null ? "" : x).normalize("NFKC"), R = (Array.isArray(p.compRows) ? p.compRows : []).filter(Array.isArray);
      const nm = (nz(p.item) + " " + nz(p.itemEn)).replace(/rice\s+wine|ライスワイン/gi, " "), cat = nz(p.cat).trim(), cr = R.map((x) => x.map(nz).join(" ")).join("\n");
      if (SK_NG.test(nm) || SK_NG.test(cat) || SK_NG2.test(cr)) return "";
      const kind = R.some((x) => /種類|特定名称|品目|区分|分類|type|class|grade/i.test(nz(x[0])) && SK_POS.test(nz(x[1])) && !SK_NG.test(nz(x[1])));
      if (!SK_POS.test(nm) && !/^(?:清酒|日本酒|sake)$/i.test(cat) && !kind) return "";
      return SK_SP.test(nm + " " + cat + "\n" + cr) ? "spark" : "still";
    } catch (e) { err("sake", e); return ""; }
  }
  V.sakeOf = (p) => sakeOf(p || prodNow());
  // 香港・シンガポール：税関の頁の決まり（課税されるのは決まった4種だけ）。その4種に当たりうる HS は出さない
  const FREE_NG = { 香港: /^(22|24|27|2905|2106|3302|3814|3820|3824|3826)/, シンガポール: /^(22|24|27|87|2106|3302|3826)/ };
  const FREE_P = {
    香港: { p: ["香港税関『Cargo Clearance』（関税なし・物品税は4種だけ）", "Hong Kong Customs, Cargo Clearance (no customs tariff; excise on 4 goods only)", "香港海关《货物清关》（无关税，仅4类商品征消费税）", "Aduana de Hong Kong, Cargo Clearance (sin arancel; impuestos solo en 4 productos)"], u: "https://www.customs.gov.hk/en/cargo_clearance/index.html" },
    シンガポール: { p: ["シンガポール税関『Duties and Dutiable Goods』（課税は4種だけ）", "Singapore Customs, Duties and Dutiable Goods (4 dutiable goods only)", "新加坡海关《关税及应税商品》（仅4类应税）", "Aduana de Singapur, Duties and Dutiable Goods (solo 4 productos gravados)"], u: "https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/duties-and-dutiable-goods/duties-and-dutiable-goods-overview/" },
  };
  // その国・その HS の、確かめた関税。無ければ null（推し量らない）
  V.of = function (c, hs, p) {
    try {
      const k = canon(c), h = digits(hs); if (!k || h.length < 4) return null;
      if (FREE_NG[k]) return FREE_NG[k].test(h) ? null : { c: k, h: h.slice(0, 6), t: ["0%", "0%", "0%", "0%"], n: 0, low: false, x: "", p: FREE_P[k].p, u: FREE_P[k].u, d: "" };
      if (CARBAN[k] && /^8703/.test(h) && isUsed(p || prodNow())) return { c: k, h: "8703", t: T_BAN, n: null, low: false, ban: 1, x: "", p: ["ジェトロ（貿易管理制度）", "JETRO (import controls)", "JETRO（贸易管理制度）", "JETRO (control de importaciones)"], u: CARBAN[k], d: "2026" };
      const L = IDX[EU27.indexOf(k) >= 0 ? "EU" : k]; if (!L) return null;
      let b = null; L.forEach((x) => { if (h.indexOf(x.h) === 0 && (!b || x.h.length > b.h.length)) b = x; });
      if (!b || past(b.o.until)) return null;
      if (b.o.sk) { const q = sakeOf(p || prodNow()); if (!q || (q === "spark" && !b.o.sp)) { cnt("sakeNo"); return null; } }
      const s = srcOf(b.o);
      return { c: k, h: b.h, t: b.t, n: b.n, low: b.low, x: b.o.x === "euhv" && isUsed(p || prodNow()) ? "" : b.o.x || "", p: s.p, u: s.u, d: s.d, at: b.o.at || V.CHK, until: b.o.until || "", soon: b.o.until === "2026-12-31" };
    } catch (e) { err("of", e); return null; }
  };
  // 香港・シンガポールの酒は、前の層が確かめた物だけ
  let progDuty0 = null;
  function freeOf(k, h, r, p) {
    try {
      if (h.length >= 4 && !FREE_NG[k].test(h)) return "0%";
      if (h.length >= 6 && progDuty0) { const x = progDuty0(k, h); if (x && /^0%/.test(String(x.r))) return "0%"; }
      const was = String((r && (r.__v127was != null ? r.__v127was : r.duty)) || "");
      if (k === "香港" && r && r.v70mktHk && !/^要確認/.test(was)) return was;
      if (k === "シンガポール" && /^2206/.test(h)) return /S\$88/.test(was) && sakeOf(p || prodNow()) ? was : null; // りんご酒は S$60
      if (k === "シンガポール" && /^2204/.test(h) && /S\$88/.test(was)) return was;
      if (k === "シンガポール" && /^220830/.test(h)) return "0%＋酒税S$88/L（純アルコール）"; // 税関の表 2026-02-12（ウイスキー）
    } catch (e) { err("free", e); }
    return null;
  }
  function prodNow() { try { const R = W.V98REG; if (R && typeof R.prod === "function") { const p = R.prod(); if (p) return p; } } catch (e) { /* 次へ */ } return dd() || ten(); }
  const catOf = (p) => { try { let k = String((p && (p.catKey || p.key)) || ""); if (!k || k === "custom") k = typeof W.catKeyOf === "function" ? String(W.catKeyOf(p && p.cat) || "") : ""; return k; } catch (e) { return ""; } };
  function isUsed(p) { return /中古|used|second-?hand|二手|usad[oa]/i.test(String((p && (p.item || "")) + " " + ((p && p.cat) || "") + " " + ((p && p.itemEn) || ""))); }
  const txtOf = (p) => { try { return [p && p.item, p && p.itemEn, p && p.cat, JSON.stringify((p && p.compRows) || ""), JSON.stringify((p && p.strengths) || "")].join(" "); } catch (e) { return ""; } };

  /* ══════════ 注意の文（根拠の無い費用・期間・率を外す） ══════════ */
  const HALAL = "ハラル認証は、肉・肉の加工品では必須です。そのほかの食品は、ハラルの表示をするときや、輸入者・売り先が求めるときに要ります（品目と売り先によるため要確認）。";
  const N0 = ["", "", "", ""];
  const REP = [ // [探す文（部分一致）, 直した文〔日,英,中,西〕, 当てる条件]
    ["ハラル認証が求められる場合があります。取得まで約4〜6ヶ月・費用60〜120万円が目安。", ["ハラル認証は任意です。ハラルの表示をするときや、輸入者・売り先が求めるときに要ります。", "Halal certification is voluntary. You need it to label the product halal, or when the buyer asks.", "清真认证为自愿。标示清真，或进口商、买方要求时需要。", "La certificación halal es voluntaria. Hace falta para etiquetar como halal o si el comprador la pide."]],
    ["ハラル認証が未取得です。取得まで約4〜6ヶ月・費用60〜120万円が目安。", [HALAL, "", "", ""]],
    ["ハラル認証が必須です。取得まで約4〜6ヶ月・費用60〜120万円が目安。", [HALAL, "", "", ""]],
    ["GACC登録が必須です。取得に3〜6ヶ月かかります。", ["製造所を中国の税関総署（GACC）に登録する必要があります。", "The manufacturing site must be registered with China Customs (GACC).", "生产企业须在中国海关总署（GACC）注册。", "La planta debe registrarse ante la Aduana de China (GACC)."]],
    ["BPOM登録とハラル認証が必要です。合わせて6〜9ヶ月が目安。", ["BPOM の登録が必要です。輸入食品のハラルの義務は 2028年10月18日からです。", "BPOM registration is required. The halal duty for imported food starts on 18 October 2028.", "需要BPOM注册。进口食品的清真义务自2028年10月18日起。", "Se exige registro BPOM. La obligación halal para alimentos importados empieza el 18 de octubre de 2028."]],
    ["関税30%。価格競争力を確保できるか事前に検討してください。", N0],
    ["MoCRAの施設登録と製品リスティングが必要です。1〜2ヶ月・20万円程度が目安。", ["MoCRA の施設登録と製品リスティングが必要です。FDA の手数料は無料です。米国の代理人を決めます。", "MoCRA facility registration and product listing are required. FDA charges no fee. Appoint a US agent.", "需要MoCRA设施注册和产品列名。FDA不收费。需指定美国代理人。", "Se exige registro de instalación y listado MoCRA. La FDA no cobra. Designe un agente en EE. UU."]],
    ["MoCRAの施設登録と製品リスティングが未対応です。1〜2ヶ月・20万円程度で対応できます。", ["MoCRA の施設登録と製品リスティングが未対応です。FDA の手数料は無料です。米国の代理人を決めます。", "MoCRA facility registration and product listing are not done. FDA charges no fee. Appoint a US agent.", "MoCRA设施注册和产品列名尚未办理。FDA不收费。需指定美国代理人。", "Faltan el registro de instalación y el listado MoCRA. La FDA no cobra. Designe un agente en EE. UU."]],
    ["ESMA登録が必要です。2〜3ヶ月・30万円程度。", ["ドバイで売るには、輸入者がドバイ市の製品登録（Montaji）をします。", "To sell in Dubai, the importer registers the product with Dubai Municipality (Montaji).", "在迪拜销售时，由进口商办理迪拜市政府产品注册（Montaji）。", "Para vender en Dubái, el importador registra el producto en la Municipalidad (Montaji)."]],
    ["CPNP届出とCPSRが必要です。3〜4ヶ月・80〜150万円が目安。", ["CPNP の届出・安全性報告書（CPSR）・製品情報ファイル（PIF）が必要です。", "CPNP notification, a safety report (CPSR) and a product information file (PIF) are required.", "需要CPNP通报、安全报告（CPSR）和产品信息文件（PIF）。", "Se exigen notificación CPNP, informe de seguridad (CPSR) y expediente (PIF)."]],
    ["CPNP届出とCPSRが未対応です。準備に3〜4ヶ月・費用80〜150万円が目安。", ["CPNP の届出・安全性報告書（CPSR）・製品情報ファイル（PIF）が未対応です。", "CPNP notification, the safety report (CPSR) and the product information file (PIF) are not done.", "CPNP通报、安全报告（CPSR）和产品信息文件（PIF）尚未办理。", "Faltan la notificación CPNP, el informe de seguridad (CPSR) y el expediente (PIF)."]],
    ["NMPA備案が必要です。4〜6ヶ月・100〜200万円が目安。", ["NMPA の届出（備案）が必要です。美白・日焼け止め・染毛・パーマ・脱毛予防は「特殊化粧品」で、登録（注册）が済むまで輸入できません。", "NMPA filing is required. Whitening, sunscreen, hair dye, perm and anti-hair-loss products are “special cosmetics” and cannot be imported until registered.", "需要NMPA备案。祛斑美白、防晒、染发、烫发、防脱发属于“特殊化妆品”，注册完成前不能进口。", "Se exige notificación NMPA. Blanqueadores, protectores solares, tintes, permanentes y anticaída son «cosméticos especiales» y no se importan sin registro."]],
    ["NMPA備案が未対応です。4〜6ヶ月・100〜200万円が目安。", ["NMPA の届出（備案）が未対応です。美白・日焼け止め・染毛・パーマ・脱毛予防は「特殊化粧品」で、登録（注册）が済むまで輸入できません。", "NMPA filing is not done. Whitening, sunscreen, hair dye, perm and anti-hair-loss products are “special cosmetics” and cannot be imported until registered.", "NMPA备案尚未办理。祛斑美白、防晒、染发、烫发、防脱发属于“特殊化妆品”，注册完成前不能进口。", "Falta la notificación NMPA. Blanqueadores, protectores solares, tintes, permanentes y anticaída son «cosméticos especiales» y no se importan sin registro."]],
    ["関税9.0%。日米貿易協定の対象外品目のため軽減はありません。見積に織り込んでください。", N0],
    ["日タイEPAの特定原産地証明書で関税0%になります。原産地規則の充足を確認してください。", ["日タイEPA を使うと関税が下がることがあります（率は要確認）。", "The Japan–Thailand EPA may lower the duty (rate to be confirmed).", "使用日泰EPA可能降低关税（税率待确认）。", "El AAE Japón-Tailandia puede reducir el arancel (tasa por confirmar)."]],
    ["日ベトナムEPAの特定原産地証明書で関税0%になります。", ["日ベトナムEPA を使うと関税が下がることがあります（率は要確認）。", "The Japan–Vietnam EPA may lower the duty (rate to be confirmed).", "使用日越EPA可能降低关税（税率待确认）。", "El AAE Japón-Vietnam puede reducir el arancel (tasa por confirmar)."]],
    ["BIS認証の対象品目の場合、取得に6〜9ヶ月・150万円程度かかります。", ["BIS 認証の対象かを、輸入者と確かめてください。", "Confirm with the importer whether BIS certification applies.", "请与进口商确认是否需要BIS认证。", "Confirme con el importador si se exige certificación BIS."]],
    ["BIS認証の要否を確認中です。該当する場合は取得に6〜9ヶ月・150万円程度かかります。", ["BIS 認証の対象かを、輸入者と確かめてください。", "Confirm with the importer whether BIS certification applies.", "请与进口商确认是否需要BIS认证。", "Confirme con el importador si se exige certificación BIS."]],
    ["連邦のCOLA（ラベル承認）取得に1〜2ヶ月。州ごとに流通規制（スリーティア制）があります。", ["連邦の COLA（ラベル承認）の前に、TTB の製法の承認とラボ分析が要ります。州ごとに流通の決まり（スリーティア制）があります。", "Before the federal COLA (label approval), TTB formula approval and lab analysis are required. Each state has its own three-tier rules.", "申请联邦COLA（标签批准）前，需要TTB配方批准和实验室分析。各州有三级分销制度。", "Antes del COLA federal se exige aprobación de fórmula y análisis de laboratorio del TTB. Cada estado tiene su sistema de tres niveles."]],
    ["茶葉・加工食品は関税17%。小売価格に転嫁できるか事前に確認してください。", N0, (k, h) => !/^0902/.test(h)],
    ["茶葉は関税17%。小売価格に転嫁できるか事前に確認してください。", N0, (k, h) => !/^0902/.test(h)],
    ["茶葉・加工食品は関税17%。", ["茶葉は関税17%。", "", "", ""]],
    ["綿ジーンズの関税は16.6%と高め。FOB価格の設定に織り込んでください。", N0, (k, h) => !/^620342/.test(h)],
  ];
  const DICT = [
    ["EU域内責任者の選任も必要です。", "An EU Responsible Person must also be appointed.", "还需指定欧盟境内责任人。", "También debe designarse una persona responsable en la UE."],
    ["動物実験の免除にはGMP証明書が必要です。", "A GMP certificate is needed for the animal-testing exemption.", "免除动物试验需要GMP证书。", "La exención de ensayos con animales exige certificado GMP."],
    ["茶葉は関税17%。小売価格に転嫁できるか事前に確認してください。", "Tea carries a 17% duty. Check in advance whether the retail price can absorb it.", "茶叶关税17%。请事先确认能否转嫁到零售价。", "El té paga un 17% de arancel. Compruebe si el precio de venta puede absorberlo."],
  ];
  REP.forEach((x) => { if (x[1][1]) DICT.push(x[1]); });
  const NEWTXT = { lead: ["通関 要確認", "Customs clearance: to be confirmed", "通关天数待确认", "Despacho: por confirmar"], unk: ["要確認", "To be confirmed", "待确认", "Por confirmar"] };
  // つなげた文の訳：部品の訳がそろっていれば、全文の訳を辞書へ（画面の訳は1つの文字のかたまりごとに引くため）
  function dictJoin(s) {
    try {
      if (typeof I18N === "undefined" || !I18N || !I18N.dict || !s) return; // eslint-disable-line no-undef
      const parts = String(s).split(/(?<=。)\s*/).filter(Boolean); if (parts.length < 2) return;
      ["en", "zh", "es"].forEach((l) => { const D0 = I18N.dict[l]; if (!D0 || D0[s] != null) return; // eslint-disable-line no-undef
        const out = []; let i = 0; while (i < parts.length) { let j = parts.length, hit = ""; for (; j > i; j--) { const q = parts.slice(i, j).join(""); if (D0[q] != null) { hit = D0[q]; break; } } if (!hit) return; out.push(hit); i = j; }
        D0[s] = out.join(l === "zh" ? "" : " "); });
    } catch (e) { err("join", e); }
  }
  function fixRep(w, k, h) { // 決まった文だけを置き換える（AI・お客様の文は消さない）
    let s = String(w || ""); if (!s) return s;
    REP.forEach((x) => { if (s.indexOf(x[0]) >= 0 && (!x[2] || x[2](k, h))) { s = s.split(x[0]).join(x[1][0]); cnt("warn"); } });
    return s.trim();
  }
  function fixWarn(w, k, h) { // 内蔵の表の注意の文だけに使う
    let s = fixRep(w, k, h); if (!s) return s;
    // 期間・費用の目安が残っていれば外す（公的な根拠を確かめていない数）
    if (/\d+\s*〜\s*\d+\s*(?:ヶ月|か月|万円)|\d+\s*万円/.test(s)) s = s.replace(/[^。]*(?:\d+\s*〜\s*\d+\s*(?:ヶ月|か月|万円)|\d+\s*万円)[^。]*。?/g, "").trim();
    if (s !== w) dictJoin(s);
    return s;
  }
  V.fixWarn = fixWarn;

  /* ══════════ 手続き・書類の名前 ══════════ */
  const SPECIAL = /美白|ホワイトニング|ブライトニング|シミ|しみ|日焼け止め|サンスクリーン|\bSPF|染毛|ヘアカラー|パーマ|脱毛|抜け毛|育毛|whiten|brighten|sunscreen|hair\s*dye|hair\s*loss/i;
  V.isSpecialCN = (p) => { try { return SPECIAL.test(txtOf(p)); } catch (e) { return false; } };
  const FRESHSG = /^(02|03|0401|0407|0408|07|08|1006|0504)/; // SFA の輸入ライセンスが要る物（肉・魚・卵・青果・米）。ほかの加工食品は登録
  const NM = { // 新しい名前（4言語）
    sfaReg: ["SFA への輸入者の登録（加工食品）", "Importer registration with SFA (processed food)", "进口商在SFA登记（加工食品）", "Registro del importador en la SFA (alimentos procesados)"],
    montaji: ["ドバイ市の製品登録（Montaji）", "Dubai Municipality product registration (Montaji)", "迪拜市政府产品注册（Montaji）", "Registro de producto en Dubái (Montaji)"],
    uaeFood: ["UAE の食品の登録とラベル審査（輸入者）", "UAE food registration and label assessment (importer)", "阿联酋食品注册及标签审查（进口商）", "Registro de alimentos y revisión de etiqueta en EAU (importador)"],
    cnNormal: ["NMPA 普通化粧品の届出（備案）", "NMPA filing (ordinary cosmetics)", "NMPA普通化妆品备案", "Notificación NMPA (cosmético ordinario)"],
    cnSpecial: ["NMPA 特殊化粧品の登録（注册）", "NMPA registration (special cosmetics)", "NMPA特殊化妆品注册", "Registro NMPA (cosmético especial)"],
    pif: ["製品情報ファイル（PIF）", "Product information file (PIF)", "产品信息文件（PIF）", "Expediente de información del producto (PIF)"],
    cpsrUk: ["安全性報告書（CPSR・英国）", "Safety report (CPSR, UK)", "安全报告（CPSR・英国）", "Informe de seguridad (CPSR, Reino Unido)"], pifUk: ["製品情報ファイル（英語・10年保管）", "Product information file (English, kept 10 years)", "产品信息文件（英文・保存10年）", "Expediente del producto (en inglés, 10 años)"],
    idLabel: ["インドネシア語の表示（効能・使い方・注意）", "Indonesian-language labelling (claims, use, warnings)", "印尼语标示（功效・用法・注意）", "Etiquetado en indonesio (uso, advertencias)"],
    caLabel: ["英語とフランス語の表示", "Labelling in English and French", "英语和法语标示", "Etiquetado en inglés y francés"],
    euSelf: ["原産地の申告文（日EU・EPA の自己申告）", "Origin statement (Japan–EU EPA self-certification)", "原产地声明（日欧EPA自我声明）", "Declaración de origen (AAE Japón-UE)"], ukSelf: ["原産地の申告文（日英EPA の自己申告）", "Origin statement (Japan–UK EPA self-certification)", "原产地声明（日英EPA自我声明）", "Declaración de origen (AAE Japón-Reino Unido)"],
    reach: ["REACH の確認書（求められた時）", "REACH statement (when requested)", "REACH声明（应要求）", "Declaración REACH (si se solicita)"],
    ttb: ["TTB の製法の承認とラボ分析", "TTB formula approval and lab analysis", "TTB配方批准及实验室分析", "Aprobación de fórmula y análisis TTB"],
    usCare: ["繊維製品表示（組成・原産国・製造者名か RN 番号）", "Textile label (fibre content, origin, maker or RN)", "纺织品标签（成分・原产国・制造商或RN编号）", "Etiqueta textil (composición, origen, fabricante o RN)"],
    psi: ["輸出国での検査（相手国が決めた検査機関）", "Pre-export inspection (body named by the destination)", "出口国检验（目的国指定机构）", "Inspección previa (organismo del país de destino)"],
  };
  Object.keys(NM).forEach((k) => DICT.push(NM[k]));
  function fixDocs(docs, k, ck, h, p) {
    const out = []; let ch = false;
    const eu = EU27.indexOf(k) >= 0;
    (docs || []).forEach((d0) => {
      let d = String(d0);
      if (/^SFA輸入ライセンス$/.test(d) && h && !FRESHSG.test(h)) d = NM.sfaReg[0];
      else if (/^ESMA登録$/.test(d)) d = ck === "cosme" ? NM.montaji[0] : NM.uaeFood[0];
      else if (/非特殊用途化粧品備案/.test(d)) d = V.isSpecialCN(p) ? NM.cnSpecial[0] : NM.cnNormal[0];
      else if (/^特定原産地証明書（RCEP）$/.test(d) && k === "韓国" && /^8482/.test(h)) d = "";
      else if (/^UKCA適合$/.test(d) && !/^(85|90|9503)/.test(h)) d = "";
      else if (/^RoHS\/REACH宣誓書$/.test(d) && !/^85/.test(h)) d = NM.reach[0];
      else if (/^CPSC燃焼性基準の確認$/.test(d)) d = "";
      else if (/^繊維製品表示（組成・原産国）$/.test(d)) d = NM.usCare[0];
      else if (/^第三者検査証明書（JEVIC等）$/.test(d)) d = NM.psi[0];
      else if (/^原産地証明書$/.test(d) && eu) d = NM.euSelf[0];
      else if (/^原産地証明書$/.test(d) && k === "イギリス") d = NM.ukSelf[0];
      else if (/^栄養成分表示$/.test(d) && isUS(k) && /^0902/.test(h)) d = "";
      else if (/^放射性物質検査証明書$/.test(d) && k === "香港" && h && !/^(02|03|04|07|08|16)/.test(h)) d = "";
      else if (/栄養表示$/.test(d) && k === "香港" && /^0902/.test(h)) d = d.replace("・栄養表示", "");
      else if (/^英語ラベル/.test(d) && ck === "cosme" && k === "インドネシア") d = NM.idLabel[0];
      else if (/^英語ラベル/.test(d) && ck === "cosme" && k === "カナダ") d = NM.caLabel[0];
      if (d !== String(d0)) ch = true;
      if (d && out.indexOf(d) < 0) out.push(d); else if (d) ch = true;
    });
    const add = (nm) => { if (out.indexOf(nm) < 0) { out.push(nm); ch = true; } };
    if (ck === "cosme" && k === "台湾") add(NM.pif[0]);
    if (ck === "cosme" && k === "イギリス") { add(NM.cpsrUk[0]); add(NM.pifUk[0]); }
    if (ck === "cosme" && eu) add(NM.pif[0]);
    if (isUS(k) && /^2206/.test(h) && out.some((d) => /TTB COLA/.test(d))) add(NM.ttb[0]);
    // 同じ物を2行に書かない：原産地の申告文と、土台の「日EU・EPA自己申告（関税0%化）」「日英EPA原産地申告」
    if (out.indexOf(NM.euSelf[0]) >= 0 || out.indexOf(NM.ukSelf[0]) >= 0) { const n0 = out.length; for (let i = out.length - 1; i >= 0; i--) if (/^(日EU・EPA自己申告|日英EPA原産地申告)/.test(out[i])) out.splice(i, 1); if (out.length !== n0) ch = true; }
    if (ch) cnt("docs");
    return ch ? out : docs;
  }
  V.fixDocs = fixDocs;

  const D_BRG = { "12.5": ["12.5%（乗用車の部品は15%・外径により34%）", "12.5% (15% for car parts; 34% for some diameters)", "12.5%（乘用车零件15%・部分外径34%）", "12.5% (15% piezas de turismos; 34% según diámetro)"], 15: ["15%（汎用・工業用は12.5%・外径により34%）", "15% (12.5% for general use; 34% for some diameters)", "15%（通用・工业用12.5%・部分外径34%）", "15% (12.5% uso general; 34% según diámetro)"], 34: ["34%（乗用車の部品は15%）", "34% (15% for car parts)", "34%（乘用车零件15%）", "34% (15% piezas de turismos)"] };
  // 前の層が確かめた書き方（シンガポールの日本酒・香港の酒）も、資料では決まった訳で
  const D_OLD = [["0%＋酒税S$88/L（純アルコール）", "0% + liquor duty S$88/L (pure alcohol)", "0%＋酒税S$88/L（纯酒精）", "0% + impuesto S$88/L (alcohol puro)"], ["0%（アルコール度数30%以下の酒類）", "0% (liquor up to 30% ABV)", "0%（酒精度30%以下的酒类）", "0% (bebidas de hasta 30% vol.)"]];
  Object.keys(D_BRG).forEach((q) => DICT.push(D_BRG[q])); DICT.push(T_BAN); D_OLD.forEach((q) => DICT.push(q));
  /* ══════════ 規制の表の1行（regs[国]）を直す ══════════ */
  const LASTDOCS = {}; // 国ごとの、いちばん新しい □ の一覧
  function hsFor(p, cat) { const ck = catOf(p); if (cat && ck && String(cat) !== ck && cat !== "supp" && ck !== "supp") return ""; return digits(p && p.hs); }
  V.fixReg = function (c, r, cat, p) {
    if (!r || typeof r !== "object" || V.sw === false) return r;
    try {
      p = p || prodNow();
      const k = canon(c), h = hsFor(p, cat), ck = catOf(p) || String(cat || "");
      if (on("duty") && !isUS(k)) {
        if (r.__v127was == null || r.duty !== r.__v127set) hide(r, "__v127was", r.duty); // 作り直された行・新しい行
        const x = V.of(k, h, p); let nd = "要確認";
        if (x) nd = x.t[0];
        else if (FREE_NG[k]) nd = freeOf(k, h, r, p) || "要確認";
        if (r.duty !== nd) { r.duty = nd; cnt(nd === "要確認" ? "unk" : "set"); }
        hide(r, "__v127set", nd); hide(r, "__v127x", x);
      }
      if (on("duty") && brgUS(c, p) && h) {
        const m = /^(12\.5|15|34)%$/.exec(String(r.duty || "").trim()); if (m) { hide(r, "__v127was", r.duty); r.duty = D_BRG[m[1]][0]; }
        if (r.dutyNote && r.dutyNote !== T_BRG[0]) r.dutyNote = T_BRG[0];
      }
      if (on("lead") && r.lead && !/要確認/.test(String(r.lead))) { hide(r, "__v127lead", r.lead); r.lead = NEWTXT.lead[0]; }
      if (on("warn") && r.warn) { const w = fixWarn(r.warn, k, h); if (w !== r.warn) { hide(r, "__v127warn", r.warn); r.warn = w; } }
      if (on("proc") && Array.isArray(r.docs)) { const d = fixDocs(r.docs, k, ck, h, p); if (d !== r.docs) { hide(r, "__v127docs", r.docs); r.docs = d; } LASTDOCS[k] = r.docs; }
    } catch (e) { err("fixReg", e); }
    return r;
  };
  V.fixD = function () { try { const d = dd(); if (!d || !d.regs || V.sw === false) return; if (V.smpNow) V.smpNow(d); Object.keys(d.regs).forEach((c) => V.fixReg(c, d.regs[c], "", d)); } catch (e) { err("fixD", e); } };

  /* ══════════ 付加価値税 ══════════ */
  // {n:率, u}・n:0＝かからない・null＝要確認。食品（01〜21類）・薬と衛生材料（30類）は軽減・非課税が多いので、HS の表に無ければ要確認
  V.vat = function (c, hs) {
    try {
      const k = canon(c), h = digits(hs);
      if (NOVAT[k]) return { n: 0, none: 1 };
      const H = HSV[k]; if (H && h) { let b = ""; Object.keys(H).forEach((q) => { if (h.indexOf(q) === 0 && q.length > b.length) b = q; }); if (b) return past(H[b][2]) ? null : { n: H[b][0], u: H[b][1], hs: b, soon: H[b][2] === "2026-12-31" }; }
      if (k === "インド" || k === "マレーシア") return null;
      if (!h || /^(0[1-9]|1\d|2[01]|30)/.test(h)) return null;
      const x = VAT[k]; return x ? { n: x[0], u: x[1] } : null;
    } catch (e) { err("vat", e); return null; }
  };

  /* ══════════ 包む ══════════ */
  function wrap(n, mk, again) { // again：同じ関数を、見せ方の層がもう一度包む時
    try {
      const f = W[n]; if (typeof f !== "function" || (f.__v127duty && !again)) return false;
      const g = mk(f); Object.keys(f).forEach((k) => { try { g[k] = f[k]; } catch (e) { /* 印だけ */ } });
      g.__v127duty = 1; g.__orig127 = f; W[n] = g; return true;
    } catch (e) { err("wrap " + n, e); return false; }
  }
  V.wrap = wrap;
  wrap("regsFor", (f) => function (cat) {
    const out = f.apply(this, arguments);
    try { if (V.sw !== false && out) { const p = prodNow(); Object.keys(out).forEach((c) => V.fixReg(c, out[c], cat, p)); } } catch (e) { err("regsFor", e); }
    return out;
  });
  wrap("tenantToD", (f) => function () {
    const d = f.apply(this, arguments);
    try { if (V.sw !== false && d && d.regs) Object.keys(d.regs).forEach((c) => V.fixReg(c, d.regs[c], "", d)); } catch (e) { err("toD", e); }
    return d;
  });
  ["render", "brain", "llmSysPrompt", "rReg", "benchRows", "ansReg", "v68regFactTxt", "v5322RegOf"].forEach((n) => wrap(n, (f) => function () { V.fixD(); return f.apply(this, arguments); }));

  // 規制の画面・まとめ表の「この商品の関税率」と出どころ（V105PROG.duty）：この表を1つの出どころにする
  (function () {
    const P = W.V105PROG; if (!P || typeof P.duty !== "function" || P.duty.__v127duty) return;
    const f = P.duty; progDuty0 = f;
    const g = function (c, hs) {
      try {
        if (on("duty") && !isUS(c) && !FREE_NG[canon(c)]) {
          const x = V.of(c, hs);
          if (x) return { r: L4(x.t), code: "", note: [x.x && XT[x.x] ? L4(xtOf(canon(c), x.x)) : "", x.soon ? L4(V.N27) : ""].filter(Boolean).join(L4(["。", ". ", "。", ". "])), src: L4(x.p) + L4(["（", " (", "（", " ("]) + (x.d ? x.d + L4(["・", "; ", "・", "; "]) : "") + L4(["確かめた日 ", "checked ", "确认日 ", "verificado "]) + (x.at || V.CHK) + L4(["）", ")", "）", ")"]), u: x.u, c, v127: 1 };
          return null;
        }
        if (on("duty") && isUS(c) && /^848210/.test(digits(hs))) { const y = f.apply(this, arguments); return y ? Object.assign({}, y, { r: L4(D_BRG[(/^(12\.5|15|34)%/.exec(String(y.r)) || [])[1] || "12.5"]), note: L4(T_BRG) }) : y; }
      } catch (e) { err("prog", e); }
      return f.apply(this, arguments);
    };
    g.__v127duty = 1; P.duty = g;
  })();

  /* 価格の画面：国ごとに1つだけの参考値（DDP_TAX）は使わない */
  let DT0 = null;
  function blankTax() { try { if (typeof DDP_TAX === "undefined" || !DDP_TAX || DT0) return; DT0 = {}; Object.keys(DDP_TAX).forEach((c) => { DT0[c] = DDP_TAX[c].slice(); DDP_TAX[c][0] = ""; DDP_TAX[c][1] = ""; }); } catch (e) { err("ddptax", e); } } // eslint-disable-line no-undef
  let XSON = 0;
  wrap("v56priceDuty", (f) => function (c) {
    V.fixD();
    const o = f.apply(this, arguments);
    try {
      if (!on("ddp") || !o) return o;
      if (o.src === "ref" || brgUS(c, dd())) { o.n = null; o.v127unk = 1; }
      o.ref = null; o.diff = false;
      if (XSON && !isUS(c)) { const d = dd(); const x = V.of(c, d && d.hs); if (!x || !x.low) o.n = null; }
    } catch (e) { err("priceDuty", e); }
    return o;
  });
  const T_NODUTY = ["この国の関税率はまだ確かめていません。税率を入れるか、CIF・DAP で計算してください。", "The duty rate for this country is not confirmed yet. Enter a rate, or calculate CIF or DAP.", "该国关税率尚未确认。请输入税率，或按CIF・DAP计算。", "El arancel de este país aún no está confirmado. Introduzca una tasa o calcule CIF o DAP."];
  DICT.push(T_NODUTY); V.T_NODUTY = T_NODUTY;
  wrap("v56priceDutyHint", (f) => function (c, info, manual) {
    try { if (on("ddp") && info && info.n == null && !manual) return brgUS(c, dd()) ? T_BRG[0] : T_NODUTY[0]; } catch (e) { err("hint", e); }
    return f.apply(this, arguments);
  });
  wrap("v56priceTaxFill", (f) => function () {
    const r = f.apply(this, arguments);
    try {
      if (!on("ddp")) return r;
      const cty = W.ddpParseCity ? W.ddpParseCity() : null; const el = document.getElementById("ddpVat"), du = document.getElementById("ddpDuty"); const d = dd();
      if (cty && cty.cty && el && el.dataset.manual !== "1") { const v = V.vat(cty.cty, d && d.hs); el.value = v ? String(v.n) : ""; el.dataset.auto = "1"; }
      if (cty && cty.cty && du && du.dataset.manual !== "1") { const i = W.v56priceDuty(cty.cty); du.value = i && i.n != null ? String(i.n) : ""; du.dataset.auto = "1"; }
    } catch (e) { err("taxFill", e); }
    return r;
  });
  wrap("ddpRun", (f) => async function () {
    try {
      if (on("ddp")) {
        const g = (id) => document.getElementById(id); const imp = (g("ddpImp") || {}).value || "DDP"; const du = g("ddpDuty"), va = g("ddpVat");
        if (typeof W.v56priceTaxFill === "function") W.v56priceTaxFill();
        if (imp === "DDP" && ((du && du.value === "") || (va && va.value === ""))) { cnt("ddpStop"); V.lastStop = { duty: !!(du && du.value === ""), vat: !!(va && va.value === "") }; if (typeof V.ddpStop === "function") V.ddpStop(V.lastStop); return undefined; }
      }
    } catch (e) { err("ddpRun", e); }
    return f.apply(this, arguments);
  });

  /* 前に確定した DDP の価格のうち、見直す前の税率で計算した物：消さずに印。資料（営業資料）と試算の材料には使わない */
  V.pxOld = function (r) {
    try { if (!on("saved") || !r || r.term !== "DDP" || !r.in || !(String(r.at || "") < V.CHK) || isUS(r.cty)) return false; const o = W.v56priceDuty(r.cty); return !o || o.n == null || Math.abs(+r.in.duty - o.n) > 1e-6; } catch (e) { return false; }
  };
  const PXNOTE = "税率を見直したため要確認";
  let PXHIDE = 0;
  wrap("ddpPxList", (f) => function () {
    const L = f.apply(this, arguments);
    try { if (!Array.isArray(L) || !on("saved")) return L; const X = L.map((r) => (V.pxOld(r) ? (PXHIDE ? null : Object.assign({}, r, { city: String(r.city || "") + "・" + PXNOTE })) : r)); return X.filter(Boolean); } catch (e) { err("pxList", e); return L; }
  });
  ["ddpDeckData", "ddpCtx"].forEach((n) => wrap(n, (f) => function () { PXHIDE++; try { return f.apply(this, arguments); } finally { PXHIDE--; } }));
  wrap("ddpDocRow", (f) => function () {
    const h = f.apply(this, arguments);
    try { const d = dd(), c = d && d.ship && d.ship.country, P = typeof W.ddpPx === "function" ? W.ddpPx() : {}; if (h && c && V.pxOld(P[c])) return String(h).replace("確定）", "確定・" + PXNOTE + "）"); } catch (e) { err("docRow", e); }
    return h;
  });

  /* 輸入時の税の計算（規制の画面・まとめ表・AI の材料） */
  // 米国の玉軸受：使い道と外径で 12.5%・15%・34% に分かれる。1つの数にしない（計算に使わない）
  const T_BRG = ["米国の玉軸受は、汎用・工業用が12.5%、乗用車の部品が15%、外径9mm未満か52mm超が34%です。どれになるかは通関業者と確かめてください。", "US ball bearings: 12.5% for general or industrial use, 15% as passenger-car parts, 34% for outer diameters under 9 mm or over 52 mm. Confirm with your customs broker.", "美国球轴承：通用・工业用12.5%，乘用车零件15%，外径小于9mm或大于52mm为34%。请与报关行确认。", "Rodamientos en EE. UU.: 12,5% uso general o industrial, 15% como piezas de turismos, 34% con diámetro exterior menor de 9 mm o mayor de 52 mm. Confírmelo con su agente."];
  DICT.push(T_BRG);
  const brgUS = (c, p) => isUS(c) && /^848210/.test(digits(p && p.hs));
  const NMV = () => { try { return V56TARIFF_N; } catch (e) { return { duty: "関税", exc: "物品税", vat: "VAT（付加価値税）", vatRef: "VAT（付加価値税など・参考値）" }; } }; // eslint-disable-line no-undef
  const NM_WET = ["ワイン税（WET）", "Wine tax (WET)", "葡萄酒税（WET）", "Impuesto al vino (WET)"], NM_LIQ = ["酒税", "Liquor tax", "酒税", "Impuesto al alcohol"], NM_CAR = ["自動車の物品税", "Vehicle excise", "汽车消费税", "Impuesto a vehículos"];
  [NM_WET, NM_LIQ, NM_CAR].forEach((a) => DICT.push(a)); Object.keys(XT).forEach((k) => DICT.push(XT[k]));
  wrap("v56tariffTaxOf", (f) => function (c, r) {
    if (on("tax") && brgUS(c, dd())) { const B = f.apply(this, arguments); try { const N0 = NMV(); if (B && Array.isArray(B.items)) { const q = B.items.findIndex((z) => z && z.k === "duty"); if (q >= 0) B.items.splice(q, 1); if (B.unk.indexOf(N0.duty) < 0) B.unk.push(N0.duty); if (Array.isArray(B.notes) && B.notes.indexOf(L4(T_BRG)) < 0) B.notes.push(L4(T_BRG)); } } catch (e) { err("brg", e); } return B; }
    if (!on("tax") || isUS(c)) return f.apply(this, arguments);
    if (r) V.fixReg(c, r, "", dd());
    const k = canon(c), d = dd(), h = digits(d && d.hs), v = V.vat(k, h);
    let row = null, sv = ""; try { row = DDP_TAX[c] || null; if (row) { sv = row[1]; row[1] = v && v.n > 0 ? v.n : null; } } catch (e) { row = null; } // eslint-disable-line no-undef
    let T; try { T = f.apply(this, arguments); } finally { if (row) row[1] = sv; }
    try {
      if (!T || !Array.isArray(T.items)) return T;
      const N = NMV();
      const x = V.of(k, h);
      // 関税
      const i = T.items.findIndex((q) => q && q.k === "duty");
      if (x && x.n != null) { if (i >= 0) T.items[i].rate = x.n; else { T.items.unshift({ k: "duty", nm: N.duty, rate: x.n, on: "cv" }); T.unk = T.unk.filter((q) => q !== N.duty); } }
      else if (i >= 0 && !(FREE_NG[k] && r && /^0%/.test(String(r.duty)))) { T.items.splice(i, 1); if (T.unk.indexOf(N.duty) < 0) T.unk.push(N.duty); }
      // 付加価値税
      const j = T.items.findIndex((q) => q && q.k === "vat");
      if (v && v.n > 0) { if (j >= 0) T.items[j].rate = v.n; else T.items.push({ k: "vat", nm: N.vatRef, rate: v.n, on: "cvde", ref: 1 }); T.unk = T.unk.filter((q) => q !== N.vat); }
      else { if (j >= 0) T.items.splice(j, 1); if (!v) { if (T.unk.indexOf(N.vat) < 0) T.unk.push(N.vat); } else T.unk = T.unk.filter((q) => q !== N.vat); }
      // 別にかかる税
      const e = x && x.x;
      if (e && XT[e]) {
        if (e === "cncos" || e === "euhv") { /* 注記だけ */ }
        else if (e === "au" && /純米/.test(txtOf(d))) { if (!T.items.some((q) => q && q.v127)) T.items.push({ k: "exc", nm: L4(NM_WET), rate: 29, on: "cvd", v127: 1 }); }
        else { const nm = L4(e === "mncar" || e === "twcar" ? NM_CAR : NM_LIQ); if (T.unk.indexOf(nm) < 0) T.unk.push(nm); }
        const xn = L4(xtOf(k, e)); if (Array.isArray(T.notes) && T.notes.indexOf(xn) < 0) T.notes.push(xn);
      }
      if ((x && x.soon || v && v.soon) && Array.isArray(T.notes) && T.notes.indexOf(L4(V.N27)) < 0) T.notes.push(L4(V.N27));
      cnt("tax");
    } catch (e) { err("taxOf", e); }
    return T;
  });

  /* STANDAGE のサービスの提案「原産地を証明できれば、この関税が下がる」：EPA で下がる品だけ */
  (function () { try { const X = W.XS; if (!X || typeof X.rank !== "function" || X.rank.__v127duty) return; const f = X.rank; const g = function () { XSON++; try { return f.apply(this, arguments); } finally { XSON--; } }; Object.keys(f).forEach((k) => { g[k] = f[k]; }); g.__v127duty = 1; X.rank = g; } catch (e) { err("xs", e); } })();

  /* ══════════ 書類の判断の表（V85DOC_D）に、重さAの手続きを足す・外す ══════════ */
  const LIQ = ["2203", "2204", "2205", "2206", "2207", "2208"], FISH_LIQ = ["03", "1504", "1603", "1604", "1605", "121221", "230120"].concat(LIQ);
  const FOODALL = ["02", "04", "07", "08", "09", "10", "11", "12", "13", "15", "16", "17", "18", "19", "20", "21", "22", "0504", "0410", "2309"];
  const KR13 = ["宮城県", "山形県", "福島県", "茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県", "新潟県", "長野県", "静岡県"];
  const NEWDOC = {
    JP_LIQ_LIC: ["輸出酒類卸売業免許（蔵でない会社が輸出する時）", "Liquor export wholesale licence (non-brewers)", "maker", "external", 60],
    TH_EXCISE: ["物品税局の許可（酒の輸入・販売・ラベル）", "Thai Excise Department licences (import, sale, label)", "importer", "external", 30],
    TW_LIQ: ["財政部の酒の輸入査験", "Taiwan MOF import inspection of alcohol", "importer", "external", 14],
    MY_LIQ: ["酒類の輸入ライセンス（関税局）", "Malaysia liquor import licence (Customs)", "importer", "external", 30],
    ID_LIQ: ["酒の特定輸入業者の認定・輸入承認", "Indonesia special liquor importer status and approval", "importer", "external", 30],
    AE_LIQ: ["酒の輸入の特別の許可", "UAE special permit for alcohol", "importer", "external", 30],
    FR_PREG: ["妊婦への警告の表示（酒）", "France pregnancy warning on alcohol", "self", "draft_template", 7],
    FR_TEABAG: ["ティーバッグの袋の素材の確認", "Tea bag material check (France)", "self", "external", 7],
    IN_TEA: ["茶業局（Tea Board）の輸入の許可", "Tea Board of India import licence", "importer", "external", 30],
    US_UFLPA: ["綿の産地の証明（ウイグル強制労働防止法）", "Cotton origin evidence (UFLPA)", "self", "external", 14],
    AE_ECAS: ["食品に触れる物の適合証明（MoIAT）", "UAE conformity certificate for food-contact goods (MoIAT)", "importer", "external", 30],
    SG_SFA_REG: ["SFA への輸入者の登録（加工食品）", "Singapore SFA importer registration (processed food)", "importer", "external", 1],
  };
  V.NEWDOC = NEWDOC;
  const OK = "確認済み 2026-12-22", MAFFKR = "https://www.maff.go.jp/j/export/e_info/pdf/Korea_kisei.pdf";
  const NEWRULE = [
    { id: "r127a", k: ["RAD_TEST"], w: { h: FOODALL, d: ["KR"], op: KR13, nh: FISH_LIQ }, lv: "required", c: "13都県（宮城・山形・福島・茨城・栃木・群馬・埼玉・千葉・東京・神奈川・新潟・長野・静岡）で作った食品は、すべて政府の放射性物質検査証明書が要る", is: "農林水産省", ld: 10, n: "栃木・群馬・茨城・千葉・神奈川の茶のように、輸入そのものが止まっている品もある", s: "農林水産省『韓国の輸入規制措置の概要』", u: MAFFKR, ok: OK },
    { id: "r127b", k: ["ORIGIN_PREF"], w: { h: FOODALL, d: ["KR"], nop: KR13, nh: FISH_LIQ }, lv: "required", c: "13都県より外で作った食品は、すべて政府の産地証明書が要る", is: "農林水産省", ld: 10, n: "どの産地の食品にも、産地の証明か放射性物質の証明のどちらかが要る", s: "農林水産省『韓国の輸入規制措置の概要』", u: MAFFKR, ok: OK },
    { id: "r127c", k: ["SG_SFA_REG"], w: { h: ["04", "09", "10", "11", "12", "13", "15", "16", "17", "18", "19", "20", "21", "22", "0410"], d: ["SG"], nh: ["0401", "0407", "0408", "1006"] }, lv: "required", c: "シンガポール向けの加工食品・酒（輸入者が SFA に登録する。無料・1営業日）。出荷のたびに税関の電子申請で輸入の許可を取る", is: "シンガポールの輸入者", ld: 1, n: "肉・魚・卵・青果・米は、登録でなく輸入ライセンス", s: "シンガポール食品庁（SFA）『Application process and fees』", u: "https://www.sfa.gov.sg/food-import-export/licence-permit-registration/application-process-fees-for-licence-permit-registration-for-import-export", ok: OK },
    { id: "r127d", k: ["JP_LIQ_LIC"], w: { h: LIQ, d: ["*"] }, lv: "conditional", c: "自分で造っていない酒を輸出する会社（商社・小売など）。蔵が自分の酒を輸出する時は要らない", is: "税務署", ld: 60, n: "無免許で売ると罰則がある", s: "国税庁『酒類卸売業免許申請の手引』", u: "https://www.nta.go.jp/taxes/sake/menkyo/tebiki/oroshiuri/pdf/01.pdf", ok: OK },
    { id: "r127e", k: ["TH_EXCISE"], w: { h: LIQ, d: ["TH"] }, lv: "required", c: "タイ向けの酒（輸入者が物品税局で、物品税の登録・販売の許可・輸入の許可・ラベルの承認・品質分析をする）。タイ FDA の登録と GMP の証明は、酒には要らない", is: "タイの輸入者", ld: 30, n: "製造者の指名書（アポイントメントレター）を渡す", s: "ジェトロ『タイ 輸出ガイド・酒』／ジェトロ『タイの食品輸入の手引き』2026-03", u: "https://www.jetro.go.jp/world/asia/th/foods/exportguide/alcohol.html", ok: OK },
    { id: "r127f", k: ["TW_LIQ"], w: { h: LIQ, d: ["TW"] }, lv: "required", c: "台湾向けの酒（輸入者が財政部に酒の輸入査験を申請する。食品の査験〔TFDA〕ではない）", is: "台湾の輸入者", ld: 14, n: "申請書・輸入申告書の写し・輸入酒の資料表・原産地証明書など", s: "台湾『進口酒類査験管理弁法』", u: "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0330024", ok: OK },
    { id: "r127g", k: ["MY_LIQ"], w: { h: LIQ, d: ["MY"] }, lv: "required", c: "マレーシア向けの酒（輸入者が自治体の販売ライセンスと、関税局の酒類輸入ライセンスを取り、FoSIM に商品を登録する）", is: "マレーシアの輸入者", ld: 30, n: "製造者の指名書の写しを渡す", s: "ジェトロ『マレーシア 輸出ガイド・酒』", u: "https://www.jetro.go.jp/world/asia/my/foods/exportguide/alcohol.html", ok: OK },
    { id: "r127h", k: ["ID_LIQ"], w: { h: LIQ, d: ["ID"] }, lv: "required", c: "インドネシア向けの酒（輸入できるのは酒の特定輸入業者だけ。輸入承認と物品税の登録番号が要り、陸揚げの港も決まっている）", is: "インドネシアの輸入者", ld: 30, n: "着いた時に、賞味期限の3分の2以上が残っていること", s: "ジェトロ『インドネシア 輸出ガイド・酒』", u: "https://www.jetro.go.jp/world/asia/idn/foods/exportguide/alcohol.html", ok: OK },
    { id: "r127i", k: ["AE_LIQ"], w: { h: LIQ, d: ["AE"] }, lv: "required", c: "UAE 向けの酒（特別の許可が要る。ドバイで酒を輸入できる卸は、実質2社だけ）", is: "UAE の輸入者", ld: 30, n: "先に、許可のある卸に扱えるかを聞く", s: "ジェトロ ビジネス短信 2024-12", u: "https://www.jetro.go.jp/biznews/2024/12/2589cd8f4c002460.html", ok: OK },
    { id: "r127j", k: ["FR_PREG"], w: { h: LIQ, d: ["FR"] }, lv: "required", c: "フランスで売る酒は、すべての容器に、妊婦の飲酒を戒める警告（絵か文）を付ける", is: "自社", ld: 7, n: "ラベルを刷る前に、輸入者と見本を確かめる", s: "フランス 省令 2006-10-02／ジェトロ『EU 輸出ガイド・酒』", u: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000422967/", ok: OK },
    { id: "r127k", k: ["FR_TEABAG"], w: { h: ["0902", "2101"], d: ["FR"], t: "ティーバッグ|tea\\s*bag" }, lv: "required", c: "フランスでは、生分解しないプラスチックのティーバッグを売れない（2022-01-01から）。袋の素材を確かめる", is: "自社", ld: 7, n: "素材の証明を、袋のメーカーからもらう", s: "フランス 環境法典 L541-15-10", u: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051561876", ok: OK },
    { id: "r127l", k: ["IN_TEA"], w: { h: ["0902"], d: ["IN"] }, lv: "required", c: "インド向けの茶（輸入者は FSSAI のほかに、茶業局の許可が要る。輸入のたびに茶業局の証明も出る）", is: "インドの輸入者", ld: 30, n: "", s: "インド茶業局 指令 02/2026", u: "https://www.teaboard.gov.in/pdf/Directive%2002_2026.pdf", ok: OK },
    { id: "r127m", k: ["US_UFLPA"], w: { h: ["52", "61", "62", "63"], d: ["US"], t: "綿|コットン|デニム|cotton|denim" }, lv: "conditional", c: "米国向けの綿の製品。新疆の綿を使った物は、どの国で作っても輸入できない。綿の産地を示す書類を用意する", is: "自社", ld: 14, n: "税関に止められた時に、綿から製品までの記録を求められる", s: "米国税関（CBP）『UFLPA 輸入者向けの手引き』2022-06-13", u: "https://www.cbp.gov/sites/default/files/assets/documents/2022-Jun/CBP_Guidance_for_Importers_for_UFLPA_13_June_2022.pdf", ok: OK },
    { id: "r127n", k: ["AE_ECAS"], w: { h: ["9617", "3923", "3924", "6911", "6912", "7013", "7323", "7615", "4419", "4823"], d: ["AE"] }, lv: "check", c: "UAE 向けの、食品に触れる物（産業先端技術省 MoIAT の適合証明が要る。素材ごとの細かい決まりは、輸入者と確かめる）", is: "UAE の輸入者", ld: 30, n: "", s: "UAE 内閣決議 2015年第20号", u: "https://uaelegislation.gov.ae/en/legislations/2931/download", ok: OK + "（素材ごとの細目は要確認）" },
  ];
  V.NEWRULE = NEWRULE;
  const isBrewer = () => { const a = dd() || {}, b = ten() || {}; return /酒造|醸造|酒蔵|蔵元|蒸[留溜]|ブルワリー|ワイナリー|brew|distill|winery/i.test([a.co, a.coEn, b.co, b.coEn].join(" ")); };
  let RD0 = null;
  // 役所の名前：UAE の ESMA は、いまは産業先端技術省（MoIAT）。化粧品と食品の登録は自治体（ドバイ市）
  try { if (V.sw !== false && on("proc") && typeof CTY_AUTH !== "undefined" && CTY_AUTH && CTY_AUTH.UAE) { const A = CTY_AUTH.UAE; Object.keys(A).forEach((q) => { A[q] = String(A[q]).replace(/^ESMA／Dubai Municipality/, "Dubai Municipality").replace(/ESMA/g, "MoIAT"); }); } if (V.sw !== false && on("proc") && typeof GL !== "undefined" && GL && GL.ESMA) GL.ESMA = "UAEの規格・計量当局。いまは産業先端技術省（MoIAT）に入っています。化粧品や食品の登録は、自治体（ドバイ市など）です。"; } catch (e) { err("auth", e); } // eslint-disable-line no-undef
  function patchRules() {
    try {
      if (!on("proc") || typeof V85DOC_D === "undefined" || !V85DOC_D || !Array.isArray(V85DOC_D.rules) || RD0) return; // eslint-disable-line no-undef
      const X = V85DOC_D; RD0 = { rules: X.rules.slice(), w: {} }; // eslint-disable-line no-undef
      const setW = (id, ch) => { const r = X.rules.find((q) => q && q.id === id); if (!r) return; RD0.w[id] = r.w; r.w = Object.assign({}, r.w, ch); };
      setW("r100", { nh: LIQ }); setW("r099", { nh: LIQ }); // タイ FDA・台湾 TFDA は、酒に当てない
      setW("r058", { h: ["22"] }); // 水産物より外の食品は、下の r127a・b で産地ごとに
      setW("r105", { h: ["02", "03", "0401", "0407", "0408", "07", "08", "1006", "0504"] }); // SFA のライセンスは、肉・魚・卵・青果・米だけ
      Object.keys(NEWDOC).forEach((k) => { if (!X.docs[k]) X.docs[k] = NEWDOC[k]; });
      NEWRULE.forEach((r) => { if (!X.rules.some((q) => q && q.id === r.id)) X.rules.push(r); });
    } catch (e) { err("rules", e); }
  }
  if (V.sw !== false) patchRules();
  let JUDGE = 0;
  const SAME = { r127c: /^SFA への輸入者の登録/, r115: /Montaji|^UAE の食品の登録/ };
  wrap("v85docJudge", (f) => function () { JUDGE++; try { return f.apply(this, arguments); } finally { JUDGE--; } });
  wrap("v85docRuleHit", (f) => function (r, F) {
    try { if (!JUDGE && on("proc") && r && SAME[r.id] && (LASTDOCS[r.id === "r115" ? "UAE" : "シンガポール"] || []).some((q) => SAME[r.id].test(q))) return null; } catch (e) { err("same", e); }
    try { if (on("proc") && r && r.id === "r127d" && isBrewer()) return null; } catch (e) { err("brewer", e); } // 蔵が自分の酒を輸出する時は、免許は要らない
    try { if (r && r.w && r.w.t) { const s = String((F && F.item) || "") + " " + String((F && F.itemEn) || "") + " " + txtOf(dd()); if (!new RegExp(r.w.t, "i").test(s)) return null; } } catch (e) { err("hit", e); }
    return f.apply(this, arguments);
  });

  /* ══════════ 中古車：国ごとの入れられる・入れられない（公的な頁） ══════════ */
  const CAR = {
    中国: ["ng", ["中国は、中古車の輸入を禁止しています（ジェトロ）。", "China bans imports of used cars (JETRO).", "中国禁止进口二手车（JETRO）。", "China prohíbe importar coches usados (JETRO)."], "j1"],
    タイ: ["ng", ["タイは、中古の乗用車の輸入を禁止しています（ジェトロ）。", "Thailand bans imports of used passenger cars (JETRO).", "泰国禁止进口二手乘用车（JETRO）。", "Tailandia prohíbe importar turismos usados (JETRO)."], "j1"],
    インドネシア: ["ng", ["インドネシアは、中古の乗用車の輸入を認めていません。例外は鉱山会社のトラックなどだけです（ジェトロ）。", "Indonesia does not allow used passenger cars. The only exceptions are trucks and similar for mining companies (JETRO).", "印度尼西亚不允许进口二手乘用车，仅矿业公司的卡车等例外（JETRO）。", "Indonesia no admite turismos usados. Solo hay excepciones para camiones de empresas mineras (JETRO)."], "j1"],
    ベトナム: ["rhd", ["ベトナムは、右ハンドル車の輸入を禁止しています。年数の制限もあります（ジェトロ）。", "Vietnam bans right-hand-drive cars and also has an age limit (JETRO).", "越南禁止进口右舵车，并有车龄限制（JETRO）。", "Vietnam prohíbe los coches con volante a la derecha y limita la antigüedad (JETRO)."], "j1"],
    台湾: ["rhd", ["台湾で登録できるのは、原則として左ハンドル車だけです（ジェトロ）。", "Only left-hand-drive cars can, in principle, be registered in Taiwan (JETRO).", "台湾原则上只能登记左舵车（JETRO）。", "En Taiwán, en principio, solo se matriculan coches con volante a la izquierda (JETRO)."], "jtw"],
    シンガポール: ["age3", ["シンガポールに入れられる中古車は、3年未満の車だけです（陸上交通庁 LTA）。", "Singapore only admits used cars less than 3 years old (LTA).", "新加坡只允许进口车龄未满3年的二手车（LTA）。", "Singapur solo admite coches usados de menos de 3 años (LTA)."], "lta"],
    インド: ["age3", ["インドに入れられる中古車は、製造から3年以内・右ハンドル・ムンバイ港だけです（ジェトロ）。", "India only admits used cars up to 3 years old, right-hand drive, via Mumbai port (JETRO).", "印度只允许制造3年以内、右舵、经孟买港的二手车（JETRO）。", "India solo admite coches de hasta 3 años, volante a la derecha y por el puerto de Bombay (JETRO)."], "jin"],
    アメリカ: ["age25", ["製造から25年未満の車は、米国の安全基準に合わせる改造と保証金が無いと輸入できません（米国税関 CBP）。", "Cars under 25 years old cannot be imported without modification to US safety standards and a bond (CBP).", "制造未满25年的车辆，未按美国安全标准改装并缴纳保证金不得进口（CBP）。", "Los coches de menos de 25 años no se importan sin adaptarlos a las normas de EE. UU. y una fianza (CBP)."], "cbp27"],
    オーストラリア: ["warn", ["オーストラリアは、国の輸入承認が無いと車を入れられません。中古車は、25年を超える車などに限られます（豪州政府）。", "Australia requires a government import approval. Used cars are limited to those over 25 years old and a few other cases (Australian Government).", "澳大利亚须取得政府进口批准。二手车限于超过25年等情形（澳大利亚政府）。", "Australia exige aprobación de importación. Los usados se limitan a los de más de 25 años y pocos casos más (Gobierno de Australia)."], "au27"],
    UAE: ["add", ["2027年1月1日から、UAE では右ハンドル車を公道用に登録できません（内務省）。", "From 1 January 2027, right-hand-drive cars cannot be registered for road use in the UAE (Ministry of Interior).", "自2027年1月1日起，阿联酋不再允许右舵车登记上路（内政部）。", "Desde el 1 de enero de 2027, en EAU no se matriculan coches con volante a la derecha (Ministerio del Interior)."], "moi"],
    フィリピン: ["ng", ["フィリピンは、中古の乗用車と右ハンドル車の輸入を禁止しています（ジェトロ）。", "The Philippines bans imports of used passenger cars and right-hand-drive cars (JETRO).", "菲律宾禁止进口二手乘用车和右舵车（JETRO）。", "Filipinas prohíbe importar turismos usados y coches con volante a la derecha (JETRO)."], "jph"],
    ケニア: ["add", ["製造から初度登録までが1年未満であることも条件です（ジェトロ）。製造年月を確かめてください。", "The car must also have been first registered within one year of manufacture (JETRO). Check the build date.", "从制造到首次登记须不满1年（JETRO）。请确认制造年月。", "Además, debe haberse matriculado antes de un año desde su fabricación (JETRO). Compruebe la fecha."], "jke"],
  };
  V.CAR = CAR;
  const CSRC = { j1: ["ジェトロ『中古車の輸出』（2025-10）", "https://www.jetro.go.jp/world/qa/04J-101001.html"], jtw: ["ジェトロ『台湾 中古車』（2025-07）", "https://www.jetro.go.jp/world/qa/04A-090913.html"], lta: ["シンガポール陸上交通庁（LTA）", "https://www.onemotoring.lta.gov.sg/content/onemotoring/home/buying/upfront-vehicle-costs/import-a-vehicle.html"], jin: ["ジェトロ『インド 輸入規制』（2025-10-01）", "https://www.jetro.go.jp/world/asia/in/trade_02.html"], cbp27: ["米国税関（CBP）『Importing a Car』", "https://www.cbp.gov/trade/basic-import-export/importing-car"], au27: ["豪州政府『Importing a road vehicle』", "https://www.infrastructure.gov.au/infrastructure-transport-vehicles/vehicles/importing-road-vehicle-australia"], moi: ["UAE 内務省（2026-11-04）", "https://moi.gov.ae/en/media-center/news/110926n01"], jph: ["ジェトロ『フィリピン 貿易管理制度』", "https://www.jetro.go.jp/world/asia/ph/trade_02.html"], jke: ["ジェトロ『ケニア 中古車』（2025-10）", "https://www.jetro.go.jp/world/qa/04A-001252.html"] };
  Object.keys(CAR).forEach((k) => DICT.push(CAR[k][1]));
  try { if (typeof V56TARIFF_SRC !== "undefined" && V56TARIFF_SRC) Object.keys(CSRC).forEach((k) => { if (!V56TARIFF_SRC["v127" + k]) V56TARIFF_SRC["v127" + k] = CSRC[k]; }); } catch (e) { err("csrc", e); } // eslint-disable-line no-undef
  wrap("v56tariffCond", (f) => function (c, sp) {
    const cd = f.apply(this, arguments);
    try {
      if (!on("car") || !cd || !Array.isArray(cd.items)) return cd;
      const k = canon(c), x = CAR[k]; if (!x || cd.items.some((q) => q && q.v127)) return cd;
      sp = sp || {}; const age = sp.year ? new Date().getFullYear() - sp.year : null;
      if (k === "UAE" && sp.rhd === false) return cd;
      const lvl = x[0] === "ng" ? "ng" : x[0] === "rhd" ? (sp.rhd === true ? "ng" : sp.rhd === false ? "chk" : "warn") : x[0] === "age3" ? (age == null ? "warn" : age >= 3 ? "ng" : "chk") : x[0] === "age25" ? (age == null ? "warn" : age < 25 ? "ng" : "chk") : "warn";
      if (x[0] !== "add") { let o = ""; try { o = V56TARIFF_T.OTHER; } catch (e) { o = ""; } cd.items = cd.items.filter((q) => !(q && q.txt === o)); } // eslint-disable-line no-undef
      cd.items.push({ lvl, txt: x[1][0], src: "v127" + x[2], v127: 1 });
      cd.lvl = cd.items.some((q) => q.lvl === "ng") ? "ng" : cd.items.some((q) => q.lvl === "warn") ? "warn" : cd.items.some((q) => q.lvl === "chk") ? "chk" : "ok";
      cd.src = Array.from(new Set(cd.items.map((q) => q.src).filter(Boolean))); cnt("car");
    } catch (e) { err("cond", e); }
    return cd;
  });

  /* ══════════ 前に保存した販売先国の分析：消さずに、いまの率と「見直した」印 ══════════ */
  const REV = "税率を見直しました";
  const numIn = (s) => (String(s || "").match(/\d+(?:\.\d+)?(?=\s*%)/g) || []).map(Number);
  function reText(s, cur) { // 「関税0%」の数が、いまの率に無ければ、後ろに印を付ける
    const ok = numIn(cur);
    return String(s).replace(/((?:関税|輸入関税)(?:率)?(?:は|が|の|：|:)?\s*(?:約)?\s*)(\d+(?:\.\d+)?)(?:〜(\d+(?:\.\d+)?))?\s*%(?!〔)/g, (m, a, n) => (ok.indexOf(+n) >= 0 ? m : m + "〔" + REV + "：" + (cur || "要確認") + "〕"));
  }
  V.reText = reText;
  const seen = new WeakSet();
  V.savedOld = 0;
  function fixRec(s) {
    if (!s || typeof s !== "object" || !Array.isArray(s.rec)) return;
    s.rec.forEach((r) => {
      if (!r || typeof r !== "object" || seen.has(r)) return; seen.add(r);
      try {
        const f = r.facts; if (!f || !r.c) return;
        const cat = typeof W.ctyCatKey === "function" ? W.ctyCatKey() : ""; const o = W.regsFor(cat, [r.c]); const cur = o && o[r.c]; if (!cur) return;
        const nd = String(cur.duty || "要確認"), was = f.v127was != null ? f.v127was : f.duty;
        if (String(f.duty) !== nd) { f.v127was = was; f.duty = nd; f.dutyN = typeof W.ctyDuty === "function" ? W.ctyDuty(nd) : null; f.known = !/^要確認/.test(nd); }
        if (f.v127was != null) V.savedOld++;
        f.lead = cur.lead; f.docs = (cur.docs || []).slice(); f.warn = cur.warn || "";
        Object.keys(r).forEach((k) => { if (typeof r[k] === "string" && k !== "c") r[k] = reAll(r[k], nd, canon(r.c), digits((dd() || {}).hs)); });
        ["ai", "txt"].forEach((k) => { const q = r[k]; if (q && typeof q === "object") Object.keys(q).forEach((j) => { if (typeof q[j] === "string") q[j] = reAll(q[j], nd, canon(r.c), digits((dd() || {}).hs)); }); });
      } catch (e) { err("rec", e); }
    });
  }
  // 前の分析の文：率に印・根拠の無い日数と費用・「関税が未確認」を、いまの表に合わせる
  function reAll(t, nd, k, h) {
    let x = reText(fixRep(t, k, h), nd).replace(/通関\s*\d+\s*[〜~～]\s*\d+\s*営業日/g, NEWTXT.lead[0]);
    if (!/^要確認/.test(nd)) x = x.replace(/規制・関税が未確認/g, "規制が未確認");
    return x;
  }
  let REC = 0;
  wrap("ctyStore", (f) => function () {
    const s = f.apply(this, arguments);
    if (!on("saved") || REC) return s;
    REC = 1; try { fixRec(s); } catch (e) { err("store", e); } finally { REC = 0; }
    return s;
  });

  // 国別の詳しい資料（TEN.ctyDeep）も同じ：文の中の率に印・根拠の無い通関の日数は要確認
  const seenD = new WeakSet();
  function fixDeep(S) {
    if (!S || typeof S !== "object") return;
    Object.keys(S).forEach((c) => {
      const o = S[c]; if (!o || typeof o !== "object" || seenD.has(o)) return; seenD.add(o);
      try {
        const cat = typeof W.ctyCatKey === "function" ? W.ctyCatKey() : "", a = W.regsFor(cat, [c]), cur = a && a[c]; if (!cur) return; const nd = String(cur.duty || "要確認"), k = canon(c), h = digits((dd() || {}).hs), okN = numIn(nd);
        const go = (x, n) => { if (!x || typeof x !== "object" || n > 7) return; Object.keys(x).forEach((q) => { const v = x[q]; if (typeof v === "string") { let y = v; if (/関税|営業日|登録|認証|届出/.test(v)) y = reAll(v, nd, k, h); if (q === "duty" && !/〔/.test(y)) { const m = numIn(y); if (m.length && m.some((z) => okN.indexOf(z) < 0)) y += "〔" + REV + "：" + nd + "〕"; } if (y !== v) { x[q] = y; cnt("deep"); } } else if (v && typeof v === "object") go(v, n + 1); }); };
        go(o, 0);
      } catch (e) { err("deep", e); }
    });
  }
  wrap("ctyDeepStore", (f) => function () { const S = f.apply(this, arguments); if (!on("saved") || REC) return S; REC = 1; try { fixDeep(S); } catch (e) { err("deepS", e); } finally { REC = 0; } return S; });

  /* ══════════ 営業資料の「市場別の輸入要件」：確かめた率は、その言語の決まった書き方で（AI の訳に任せない） ══════════ */
  const DLI = (l) => (/^ja/.test(l) ? 0 : /^zh/.test(l) ? 2 : /^es/.test(l) ? 3 : 1);
  wrap("dk3Model", (f) => function (l, plan, data, ph, deck, src, T) {
    const M = f.apply(this, arguments);
    try {
      const T1 = T || dd() || ten(), it = (M && M.markets && M.markets.items) || []; if (!on("duty") || !T1 || T1.hsGuess) return M;
      const s0 = src || (typeof W.dk3DataSrc === "function" ? W.dk3DataSrc(T1) : null);
      it.forEach((x, i) => { const c = x && (x.c0 || (s0 && s0.markets && s0.markets[i] && s0.markets[i].c)); if (!c) return; const o = V.of(c, T1.hs); if (o) x.duty = o.t[DLI(String(l || "en"))]; else { const b = Object.keys(D_BRG).map((q) => D_BRG[q]).concat(D_OLD).find((q) => q.indexOf(String(x.duty)) >= 0); if (b) x.duty = b[DLI(String(l || "en"))]; } });
    } catch (e) { err("dk3Model", e); }
    return M;
  });

  /* ══════════ AI への材料：税率の決まり・古い記録の扱い ══════════ */
  const H_RULE = "## 関税・税の決まり（";
  V.aiRule = function () {
    try {
      const d = dd(); if (!d) return ""; const h = digits(d.hs); V.fixD();
      const L = Object.keys(d.regs || {}).map((c) => { const r = d.regs[c]; if (!r) return ""; const x = V.of(c, h); const v = V.vat(c, h); return "- " + c + "：関税 " + String(r.duty || "要確認") + (x ? "（出どころ：" + x.p[0] + " " + x.u + "・確かめた日 " + V.CHK + "）" : "") + "／付加価値税など " + (v ? (v.n ? v.n + "%" : "なし") : "要確認") + (x && x.x && XT[x.x] ? "／" + xtOf(canon(c), x.x)[0] : "") + (x && x.soon || v && v.soon ? "／" + V.N27[0] : "") + (brgUS(c, d) ? "／" + T_BRG[0] : ""); }).filter(Boolean);
      return "\n" + H_RULE + V.CHK + " に公的な頁で見直した。ほかの節・前の会話・保存した分析や調査に違う率があれば、この節が正しい）\n" + L.join("\n") + "\n- この節に無い国・品目の税率と「要確認」の税率は、数を書かずに「要確認」と書く。「A%→B%」は、一般の率が A%、EPA の原産地の証明がある時だけ B%\n- 通関の日数、登録の費用と期間は、公的な根拠が無いので数を書かない\n- 「" + PXNOTE + "」と付いた確定価格は、見直す前の税率で計算した物。金額を案内せず、もう一度の試算をすすめる\n";
    } catch (e) { err("aiRule", e); return ""; }
  };
  const DAYS = /通関\s*\d+\s*[〜~～]\s*\d+\s*営業日/g;
  wrap("ppContext", (f) => function () { V.fixD(); let s = f.apply(this, arguments); try { if (on("ai")) s = String(s).replace(DAYS, NEWTXT.lead[0]); if (on("ai") && String(s).indexOf(H_RULE) < 0) { const a = V.aiRule(); if (a) s = String(s) + a; } } catch (e) { err("ctx", e); } return s; });
  // 前の調査（12/22 より前）は、税率を根拠にしない印を付けて渡す
  wrap("regKbCtx", (f) => function () { let s = f.apply(this, arguments); try { if (on("ai") && s) s = String(s).replace(/^### .+?（(?:反映 )?(20\d\d-\d\d-\d\d)/gm, (m, dt) => (dt < V.CHK ? "（次の調査は " + dt + " の物。中の税率・費用・日数は使わない）\n" + m : m)); } catch (e) { err("kbctx", e); } return s; });

  /* ══════════ 見本のデータ（PRODUCTS・SAMPLES2）：確かめていない率の言い切りを外す ══════════ */
  const SMP = [["日越EPAで関税0%になる点を評価", "日越EPAで関税が下がる点を評価"], ["EPAの特定原産地証明書が関税0%の鍵です", "EPAの特定原産地証明書が鍵です"], ["日ベトナムEPA様式。これで関税が0%になります", "日ベトナムEPA様式。関税を下げるときに使います"], ["日ベトナムEPA 様式／受付番号 JPVN-2026-0811／関税 0%適用", "日ベトナムEPA 様式／受付番号 JPVN-2026-0811"], ["日ベトナムEPAで関税0%", "日ベトナムEPAが使える"], ["日タイEPAで関税0%", "日タイEPAが使える"], ["EPAが使えるかどうかで関税が7.5〜9%変わります", "EPAが使えるかどうかで関税が大きく変わります"],
    // 米国の軸受 9%（いまは追加関税と合わせて 12.5%）・根拠の無い費用と期間
    ["アメリカは関税9.0%で軽減措置がありません", "アメリカは関税の軽減措置がありません"], ["EPA適用の有無で7.5〜9%の差が出ます", "EPA適用の有無で関税に差が出ます"], ["（関税9%対策）", "（関税対策）"], ["米国の関税9%への対策", "米国の関税への対策"], ["関税9%", "関税"],
    ["ハラル認証の取得（4〜6ヶ月・60〜120万円）", "ハラル認証の取得"], ["登録に2〜3ヶ月。中国・EUより", "製品登録に手間がかかる。中国・EUより"], ["ESMA登録未対応", "製品登録（Montaji）未対応"], ["ESMA登録が未対応", "製品登録（Montaji）が未対応"], ["ESMA登録／", "製品登録（Montaji）／"],
    ["<b>1〜2ヶ月・20万円</b>で済むのに、", "<b>FDA の手数料が無料</b>なのに、"], ["<b>中国とEUは時間とお金がかかります。</b>中国のNMPA備案は4〜6ヶ月・100〜200万円、", "<b>中国とEUは手続きが多めです。</b>中国はNMPA備案、"], ["EUのCPNP＋CPSRは3〜4ヶ月・80〜150万円。", "EUはCPNPの届出とCPSRが要ります（費用と期間は見積で確かめてください）。"],
    ["（フランス）── 3〜4ヶ月・80〜150万円", "（フランス）"], ["（中国）── 4〜6ヶ月・100〜200万円／年間", "（中国）── 年間"], ["── <b>1〜2ヶ月・20万円</b>／いちばん安く早い", "── <b>FDA の手数料は無料</b>／いちばん始めやすい"], ["（UAE）── 2〜3ヶ月・30万円", "（UAE）"], ["まずMoCRAに対応すれば、20万円で失注", "まずMoCRAに対応すれば、失注"], ["規制調査 7か国の所要期間・費用／", "規制調査 7か国／"],
    ["米国MoCRA（1〜2ヶ月・20万円）", "米国MoCRA（FDA の手数料は無料）"], ["は1〜2ヶ月・20万円</b>と最も軽く、", "は FDA の手数料が無料</b>で最も軽く、"], ["MoCRA対応の判断（1〜2ヶ月・20万円で米国市場が開きます。）", "MoCRA対応の判断（FDA の手数料は無料で、米国市場が開きます。）"], ["1〜2ヶ月・20万円で米国市場が開きます。", "FDA の手数料は無料で、米国市場が開きます。"], ["対応は1〜2ヶ月と短いため、", "FDA の手数料は無料のため、"],
    ["取得に6〜9ヶ月・150万円。", ""], ["軸受はインドの強制認証対象です。6〜9ヶ月・150万円。", "軸受はインドの強制認証対象です。"],
    ["取得には現地検査を含め6〜9ヶ月かかるのが実情で、参入前の投資判断が必要。", "対象かどうかは品目ごとに輸入者と確かめる。"], ["多くの品目が関税0%になる。", "関税が下がる品目がある。"], ["取得には4〜6ヶ月が目安。", "義務の対象は国と品目で違うので、輸入者と確かめる。"],
    ["{通関}も1〜2営業日。", ""]];
  V.SMP = SMP;
  function walk(o, n, sn) {
    if (!o || typeof o !== "object" || n > 9 || sn.has(o)) return; sn.add(o);
    Object.keys(o).forEach((k) => { let v; try { v = o[k]; } catch (e) { return; } if (typeof v === "string") { if (/関税|EPA|MoCRA|NMPA|CPNP|ESMA|BIS|ハラル|登録に|ヶ月/.test(v)) { let s = v; SMP.forEach((x) => { if (s.indexOf(x[0]) >= 0) s = s.split(x[0]).join(x[1]); }); if (s !== v) { try { o[k] = s; cnt("smp"); } catch (e) { /* 凍った物 */ } } } } else if (v && typeof v === "object") walk(v, n + 1, sn); });
  }
  function fixSamples() {
    try {
      if (!on("smp")) return; const sn = new WeakSet();
      try { if (typeof WEBDB !== "undefined" && WEBDB) walk(WEBDB, 0, sn); } catch (e) { err("webdb", e); } // eslint-disable-line no-undef
      [() => PRODUCTS, () => SAMPLES2].forEach((g) => { // eslint-disable-line no-undef
        let P = null; try { P = g(); } catch (e) { P = null; } if (!P) return;
        Object.keys(P).forEach((k) => { const p = P[k]; if (!p || typeof p !== "object") return; if (p.regs) Object.keys(p.regs).forEach((c) => V.fixReg(c, p.regs[c], "", p)); walk(p, 0, sn); });
      });
    } catch (e) { err("smp", e); }
  }
  // ログインの時に見本が控えから戻るので、開いている見本は、開くたびに1回だけ直す
  V.smpNow = function (d) {
    try { if (!on("smp") || !d) return; let P = null; try { P = PRODUCTS; } catch (e) { P = null; } if (!P || !Object.keys(P).some((k) => P[k] === d)) return;
      Object.keys(d).forEach((k) => { if (typeof d[k] === "string" && d[k].length > 20) { let s = d[k]; SMP.forEach((x) => { if (s.indexOf(x[0]) >= 0) s = s.split(x[0]).join(x[1]); }); if (s !== d[k]) { d[k] = s; cnt("smpTop"); } } }); // 1段目の文は、前の層が控えから戻すので毎回見る
      if (d.__v127smp === d.aiq && d.__v127smp2 === d.today) return; hide(d, "__v127smp", d.aiq); hide(d, "__v127smp2", d.today); walk(d, 0, new WeakSet()); cnt("smpNow"); } catch (e) { err("smpNow", e); } // eslint-disable-line no-undef
  };
  wrap("tenantFromSample", (f) => function (x) { try { if (on("smp") && x && Object.keys(PRODUCTS).some((k) => PRODUCTS[k] === x)) walk(x, 0, new WeakSet()); } catch (e) { err("tfs", e); } return f.apply(this, arguments); }); // eslint-disable-line no-undef
  V.fixSamples = fixSamples; V.walk = (o) => walk(o, 0, new WeakSet());

  /* 辞書（英中西） */
  function addDict() {
    try {
      if (typeof I18N === "undefined" || !I18N || !I18N.dict) return; // eslint-disable-line no-undef
      const D0 = I18N.dict; // eslint-disable-line no-undef
      const put = (a) => { if (!a || !a[0]) return; ["en", "zh", "es"].forEach((l, i) => { if (!D0[l]) D0[l] = {}; if (a[i + 1] && D0[l][a[0]] == null) D0[l][a[0]] = a[i + 1]; }); };
      DICT.forEach(put); Object.keys(NEWTXT).forEach((k) => put(NEWTXT[k])); put(V.N27);
      Object.keys(IDX).forEach((c) => IDX[c].forEach((x) => put(x.t)));
      Object.keys(NEWDOC).forEach((k) => put([NEWDOC[k][0], NEWDOC[k][1], NEWDOC[k][1], NEWDOC[k][1]]));
    } catch (e) { err("dict", e); }
  }

  V.undo = function () { try { if (DT0) Object.keys(DT0).forEach((c) => { DDP_TAX[c] = DT0[c]; }); if (RD0) { V85DOC_D.rules = RD0.rules; Object.keys(RD0.w).forEach((id) => { const r = V85DOC_D.rules.find((q) => q && q.id === id); if (r) r.w = RD0.w[id]; }); } DT0 = null; RD0 = null; V.sw = false; } catch (e) { err("undo", e); } }; // eslint-disable-line no-undef
  if (V.sw !== false) { addDict(); if (on("ddp")) blankTax(); fixSamples(); V.fixD(); }
})();
