/* 22.04 item（2026-11-29 第17回 UAT〔22.03.2〕の直し）：STEP 01「商品を整える」＝商品情報・AI ヒアリング。見せ方は rd_v104item.css／rd_v104item.js
   土台・前の層（〜22.03）は書き換えず、前の関数を控えてから包む（何度通っても同じ結果・__v104item の印）。最後のエラーは window.V104ITEM.err。
   No.674（高）／618 の残り：H（犬用おやつ）のヒアリングの例文が、別の商品（猫用の爪とぎベッド）のもの
     原因：21.92 の業種の例文の表（v92 の TX.pet）は、ペット用品の見本（猫用 爪とぎベッド 段ボール製）だけから作られていて、
           ペット用品なら何にでも「Cat Scratcher Bed」「本体：強化段ボール」「両面使えて長持ち」「FSC 認証（紙）」を出していた
           （22.01 hear は ④ の欄の例だけを犬用・フードに替えていた。ヒアリングの問いの例文〔v68hearTxOf〕は替えていなかった）。
     直し：ペット用品を「フード・おやつ／用品」と「犬／猫」で分け、例文を表示中の商品から作る（英文商品名は品名から組み立てる）。
           そのうえで、どの問いでも、例文に表示中の商品に無い見本の商品の言葉（爪とぎ・段ボール・タンブラー など）があれば出さない（型の例に替える）。
           B（除菌スプレーなど）の日用雑貨も、タンブラーの例文をスプレーの例文に。
   No.657（ヒアリングの部分）：ヒアリングの問い・例文が実行ごとに変わる
     直し：例文は上の決まった作り方（表示中の商品から・毎回同じ）。AI の追加ヒアリングの問いは、事柄の順（決まった順）に並べ替え、
           同じ趣旨の問いは1つに。問いの文の中の「例：…」「（…など）」に表示中の商品に無い見本の商品の言葉があれば、その例を外す。
   No.612：F で3問すべて「分からない」と答えても「未解決1件・「不明」と回答2件」（実行ごとにばらつく）
     原因：AI の気づき（aiNotes）と追加ヒアリングの答え（extraQA）を、問いの言葉の似かたでだけ結んでいた（21.73・22.01）。
           AI の問いの言い方しだいで、似ていない問いの「不明」が、どの気づきにも結ばれず「未解決」のまま残った。
     直し：①追加ヒアリングの問いを AI から受け取ったとき、問いごとに気づきを1つ決める（似ている気づき→無ければ、まだ結んでいない気づきを順に）。
             答えを記録するとき、その気づきの印（nk）を付ける（21.73・22.01 の数え方は nk を最優先にする）。
           ②前に記録した答え（nk なし）も、どの気づきにも結ばれなかった「不明」の答えは、まだ聞いていない気づきに順に結ぶ（数え方を1つに）。
   No.613：強みの重複登録（A 7件・F 5件・G 5件・H「無添加」）
     原因：22.01 hear の重なりの判定は「同じ文字」か「4文字以上で差が2文字まで」だけ。「木桶で天然醸造／木桶天然醸造」「ブナ材を使用／ブナ材使用」
           「無添加／無添加で安心」は別の強みとして残った（資料の強みと、ヒアリング・AI の強みが足されるたびに増える）。
     直し：助詞（で・の・を…）と記号を除いて比べ、同じ・ほぼ同じ（含む・2文字の並びの重なり 8割）なら1つにまとめる（説明の多いほうの文を残す）。
           登録・保存・表示の前に毎回まとめる（今までに登録した商品も）。
   No.614・619・653：AI が答えを誤った項目に登録する（材質表）
     G：材質表が1行（項目が空欄・内容「対象年齢3歳以上。24ピース。」）、ブナ材・水性塗料が材質表に無い／H：内容量 200g が材質表へ／F：セット内容が材質表へ
     原因：玩具の問い（v95）は「材質と対象年齢」を1問で聞く。答えの振り分け（AI・土台）が、年齢・ピース数・内容量・セット内容を材質表の行にし、
           項目の無い行のまま登録した。材質の語（ブナ材・水性塗料）は振り分けで落ちることがあった。
     直し：材質表を保存する前に毎回整える：①項目の無い行は、文の区切りで分けて「部位は材質」「部位：材質」を読み、材質の行にする
           ②材質でないもの（対象年齢・ピース数・セット内容・内容量）は、④ 業種ごとの項目（対象年齢・セット内容・内容量）へ移す（材質表に残さない）
           ③本人がこの問いに答えた文（控え）にある材質の語（〜材・塗料・樹脂…）が表に無ければ、材質の行として足す ④項目も内容も空の行は作らない。
   No.543 の残り：A のアレルゲンは別の行になったが、原材料名の行が重なって3行
     直し：材質・成分の表で、同じ項目（原材料名・原材料・原料 は同じ）で同じ・含む内容の行は1つに。
   No.617：C（軸受）で単品の寸法が φ47×14mm だけ登録され、内径 20mm が消える（E も同様）
     原因：寸法の答えの読み取り（v54upldDims）は、数字が「×」でつながった所しか寸法として読まない。「内径20mm×外径47mm×幅14mm」は
           「外径」の文字で切れ、括弧の中の 47×14 だけが残った。2つ目の大きさ（箱の寸法など）も1つ目だけを使って残りを捨てた。
     直し：単品の文の「内径・外径・幅・厚さ・高さ・長さ・直径」を読み、外径と幅があれば「φ外径×幅（内径20）」にする（体積の計算は外径×幅のまま）。
           ほかに読めた寸法（箱の寸法など）は「寸法の補足」の列に答えのまま残す（消さない）。
   No.635：商品写真がプレースホルダー（色の背景＋文字だけ）でも「使える写真」として確認済みになる（A・D・G・H）
     原因：写真の確かめは AI の見立て（dkImgAudit）と大きさ・形だけ。AI は「迷ったら使える」にする決め（v99）で、仮の画像も通った。
     直し：この端末で画像の色を数え、色がほとんど1〜2色だけ（背景の単色＋文字）の画像は「仮の画像（単色の背景と文字だけ）の可能性」とし、
           「このまま使う」を選ぶまで使える写真に数えない（理由の言葉と選び方は今までの「図・文字が中心」と同じ所に出す）。 */
(function () {
  "use strict";
  const W = window;
  if (W.V104ITEM && W.V104ITEM.__logic) return;
  const V = (W.V104ITEM = W.V104ITEM || {});
  V.__logic = 1;
  V.v = "22.04";
  V.err = V.err || null;
  V.errs = V.errs || [];
  V.n = V.n || {};
  V.log = V.log || [];
  // 切り替え（false で直す前に戻る）
  V.on = Object.assign({ ex: true, xq: true, notes: true, str: true, comp: true, dims: true, photo: true }, V.on || {});
  const err = (k, e) => { try { const s = k + ": " + String((e && (e.stack || e.message)) || e).slice(0, 400); V.err = s; V.errs.push(s); if (V.errs.length > 40) V.errs.shift(); } catch (x) { /* 記録だけ */ } };
  V.e = err;
  const cnt = (k, d) => { V.n[k] = (V.n[k] || 0) + (d || 1); };
  const lg = (o) => { try { o.at = Date.now(); V.log.push(o); if (V.log.length > 120) V.log.shift(); } catch (e) { /* 記録だけ */ } };
  const lang = () => { try { const el = document.getElementById("lang"); const v = String((el && el.value) || (W.I18N && W.I18N.lang) || document.documentElement.lang || "ja"); return /^en/.test(v) ? "en" : /^zh/.test(v) ? "zh" : /^es/.test(v) ? "es" : "ja"; } catch (e) { return "ja"; } };
  const M = (ja, en, zh, es) => { const l = lang(); return l === "en" ? (en || ja) : l === "zh" ? (zh || en || ja) : l === "es" ? (es || en || ja) : ja; };
  V.M = M; V.lang = lang;
  const NF = (s) => { let x = String(s == null ? "" : s); try { x = x.normalize("NFKC"); } catch (e) { /* そのまま */ } return x; };
  const ten = () => { try { return typeof TEN !== "undefined" ? TEN : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const fillO = () => { try { return typeof FILL !== "undefined" && FILL ? FILL : null; } catch (e) { return null; } }; // eslint-disable-line no-undef
  const isUnk = (v) => { try { if (typeof W.v101isUnk === "function") return !!W.v101isUnk(v); } catch (e) { /* 下へ */ } return /^(?:不明|わからない|分からない|わかりません|分かりません|未定)$/.test(NF(v).trim()); };
  function wrap(name, mk) {
    try {
      const o = W[name];
      if (typeof o !== "function" || o.__v104item) return false;
      const f = mk(o);
      f.__v104item = 1;
      W[name] = f;
      try { if (typeof globalThis[name] === "function" && globalThis[name] !== f) globalThis[name] = f; } catch (e) { /* 無視 */ }
      (V.wrapped = V.wrapped || []).push(name);
      return true;
    } catch (e) { err("wrap:" + name, e); return false; }
  }
  V.wrap = wrap;
  const nameOf = (t) => NF([t && t.item, t && t.itemEn, t && t.tagline].filter(Boolean).join(" "));

  /* ═══════════════════ No.674・618・657 ヒアリングの例文を、表示中の商品から ═══════════════════ */
  const PET_FOOD = /おやつ|フード|ジャーキー|ガム|ビスケット|クッキー|ささみ|トリーツ|ふりかけ|缶詰|ウェット|ドライ|カリカリ|餌|えさ|エサ|ミルク|サプリ|treats?|food|snacks?|chews?|jerky|biscuits?|kibble/i;
  const PET_SCR = /爪とぎ|爪研ぎ|つめとぎ|スクラッチャー|段ボール|ダンボール|scratch/i;
  const DOG = /犬|ドッグ|わんちゃん|ワンちゃん|愛犬|子犬|\bdogs?\b|puppy|canine/i;
  const CAT = /猫|ねこ|ネコ|キャット|愛猫|子猫|\bcats?\b|kitten|feline/i;
  const SPRAY = /スプレー|ミスト|噴霧|エアゾール|除菌剤|消臭剤|芳香剤|洗剤|洗浄剤|spray|mist|aerosol/i;
  function petSub(t) {
    const s = nameOf(t);
    if (PET_FOOD.test(s)) return "food";
    if (PET_SCR.test(s)) return "scr";
    return "goods";
  }
  function isPet(t) { try { if (typeof W.v92upKindOf === "function" && W.v92upKindOf(t) === "pet") return true; } catch (e) { /* 下へ */ } return !!t && String(t.cat || "").trim() === "ペット用品"; }
  function isSpray(t) { return !!t && /日用雑貨|生活用品|生活雑貨|その他/.test(String(t.cat || "")) && SPRAY.test(nameOf(t)); }
  V.petSub = petSub; V.isSpray = isSpray; V.isPet = isPet;
  // 品名 → 英文商品名の例（表示中の商品の言葉だけで作る。作れないときは null）
  const EN_ADJ = [[/有機|オーガニック/, "Organic"], [/無添加/, "Additive-free"], [/木製/, "Wooden"], [/国産/, "Japanese"], [/除菌/, "Antibacterial"], [/消臭/, "Deodorizing"], [/不織布/, "Non-woven"], [/フロント/, "Front"], [/リア/, "Rear"], [/低刺激/, "Gentle"], [/天然/, "Natural"]];
  const EN_NOUN = [[/深溝玉軸受/, "Deep Groove Ball Bearing"], [/玉軸受/, "Ball Bearing"], [/軸受|ベアリング/, "Bearing"], [/ブレーキパッド/, "Brake Pads"], [/ブレーキ/, "Brake"], [/美容液/, "Serum"], [/化粧水/, "Lotion"], [/マスク/, "Masks"],
    [/味噌|みそ/, "Miso"], [/醤油|しょうゆ/, "Soy Sauce"], [/抹茶/, "Matcha"], [/緑茶|煎茶/, "Green Tea"], [/はちみつ|蜂蜜/, "Honey"], [/ジグソーパズル/, "Jigsaw Puzzle"], [/パズル/, "Puzzle"], [/積み木|つみき/, "Building Blocks"],
    [/鶏ささみ|ささみ/, "Chicken Breast"], [/鶏/, "Chicken"], [/牛/, "Beef"], [/鹿/, "Venison"], [/まぐろ|マグロ/, "Tuna"], [/かつお|カツオ/, "Bonito"], [/さつまいも/, "Sweet Potato"],
    [/ジャーキー/, "Jerky"], [/ガム/, "Chews"], [/ビスケット|クッキー/, "Biscuits"], [/スプレー/, "Spray"], [/ミスト/, "Mist"], [/タオル/, "Towel"], [/セット/, "Set"], [/動物/, "Animals"]];
  const EN_QTY = /(\d+(?:\.\d+)?)\s*(kg|g|ml|mL|l|L|ピース|pcs|個入り?|枚入り?|本入り?|袋|粒|錠|枚|個)(?![a-z])/i;
  function deriveEn(t) {
    try {
      const s = NF(t && t.item);
      if (!s) return null;
      const adj = [], noun = [];
      EN_ADJ.forEach(([re, w]) => { if (re.test(s) && adj.indexOf(w) < 0) adj.push(w); });
      let rest = s;
      EN_NOUN.forEach(([re, w]) => { const m = rest.match(re); if (m) { noun.push({ w, i: s.indexOf(m[0]) }); rest = rest.replace(re, " "); } });
      noun.sort((a, b) => a.i - b.i);
      let q = "";
      const m = s.match(EN_QTY);
      if (m) { const u = m[2]; q = m[1] + (/ピース|pcs|個|枚|本|粒|錠|袋/.test(u) ? " pcs" : u.replace(/^l$/i, "L").replace(/^ml$/i, "ml")); }
      if (isPet(t)) {
        const sp = DOG.test(s) ? "Dog" : CAT.test(s) ? "Cat" : "Pet";
        const food = petSub(t) === "food";
        const body = [adj.join(" "), noun.map((x) => x.w).join(" ")].filter(Boolean).join(" ");
        if (!food && !noun.length) return null;
        return sp + " " + (food ? "Treats" : "Supplies") + (body ? " – " + body : "") + (q ? " " + q : "");
      }
      if (!noun.length) return null;
      const main = noun.map((x) => x.w);
      const head = adj.concat(main.slice(0, 2)).join(" ");
      const tail = main.slice(2).concat(q ? [q] : []);
      return head + (tail.length ? " (" + tail.join(", ") + ")" : "");
    } catch (e) { err("deriveEn", e); return null; }
  }
  V.deriveEn = deriveEn;
  const unitOf = (t) => { const s = NF([t && t.moq, t && t.item].join(" ")); const m = s.match(/\d\s*(袋|個|本|缶|箱|セット|枚|台)/); return m ? m[1] : "個"; };
  const ingrOf = (t) => { const s = NF(t && t.item); const m = s.match(/鶏ささみ|ささみ|鶏|牛|豚|鹿|馬|まぐろ|マグロ|かつお|カツオ|鮭|さけ|さつまいも|かぼちゃ/); return m ? m[0] : ""; };
  // 型の例（ja, en）。キー＝ヒアリングの問いのキー
  function petTx(t) {
    const sub = petSub(t), s = nameOf(t), dog = DOG.test(s), cat = CAT.test(s) && !dog, u = unitOf(t);
    const en = deriveEn(t);
    const sp = dog ? "犬" : cat ? "猫" : "犬・猫";
    if (sub === "scr") return null; // 爪とぎ・段ボールの商品は、今までの例文（見本と同じ種類）のまま
    if (sub === "food") {
      const ing = ingrOf(t) || "鶏肉";
      return {
        itemEn: { ex: [en ? "例：" + en : "例：Dog Treats – Chicken Jerky 200g", "e.g. " + (en || "Dog Treats – Chicken Jerky 200g")] },
        hs: { ex: ["例：2309.10（犬・猫用の飼料・小売用）。分からなければ「不明」", "e.g. 2309.10 (dog or cat food, for retail sale). If unsure, type “unknown”"] },
        priceRows: { ex: [`例：〜999${u} US$4.50／1,000${u}〜 US$4.00`, "e.g. up to 999 units US$4.50 / 1,000+ US$4.00"] },
        moq: { ex: [`例：300${u}`, "e.g. 300 units"] },
        dimRows: { ex: [`例：単品（${u}）150×220×40mm・220g／外装 400×300×250mm・6.2kg・24${u}入`, "e.g. Unit (bag) 150×220×40 mm, 220 g / Carton 400×300×250 mm, 6.2 kg, 24 units"] },
        compRows: {
          n: ["原材料・成分表", "Ingredients / analysis"],
          q: [`原材料（多い順）と成分（粗たんぱく質・粗脂肪・水分など）、添加物の有無を教えてください。<b>ペットフード・おやつは、相手国の動物検疫・輸入の届出が要ることがあります（国ごとに要確認）。</b>内容量（1${u}の重さ）は ④ 業種ごとの項目に入ります。`,
            "Please tell me the ingredients (in order), the analysis (crude protein, fat, moisture, etc.) and whether there are additives. <b>Pet food and treats may need animal-quarantine checks or import notification in the destination (check each country).</b>"],
          ex: [`例：原材料：${ing}（国産）／成分：粗たんぱく質 30%以上・粗脂肪 3%以上・水分 25%以下／添加物：なし`, "e.g. Ingredients: chicken (Japan) / Analysis: crude protein 30%+, fat 3%+, moisture 25% max / Additives: none"]
        },
        strengths: { ex: ["例：国産の原料だけを使用／保存料・着色料を使わない（事実のときだけ）／小分けで与えやすい", "e.g. Japanese ingredients only / No preservatives or colourings (only if true) / Small portions, easy to feed"] },
        cert: { ex: ["例：ペットフード安全法の届出／製造工場の HACCP・ISO 22000／成分の分析表", "e.g. Japan Pet Food Safety Act notification / HACCP or ISO 22000 at the plant / Analysis report"] },
        shelf: { n: ["賞味期限", "Best before"], q: ["賞味期限（製造から何か月か・開封後の目安）を教えてください。", "What is the best-before period (months from manufacture, and after opening)?"], ex: ["例：製造から12か月（未開封）／開封後は1か月以内", "e.g. 12 months from manufacture (unopened) / within 1 month after opening"] }
      };
    }
    return {
      itemEn: { ex: [en ? "例：" + en : `例：${dog ? "Dog" : cat ? "Cat" : "Pet"} Bed (Washable, M)`, "e.g. " + (en || "Pet Bed (Washable, M)")] },
      hs: { ex: ["例：6桁の番号（分からなければ「不明」）", "e.g. a 6-digit code (if unsure, type “unknown”)"] },
      priceRows: { ex: [`例：〜499${u} US$12.00／500${u}〜 US$10.80`, "e.g. up to 499 units US$12.00 / 500+ US$10.80"] },
      moq: { ex: [`例：200${u}`, "e.g. 200 units"] },
      dimRows: { ex: [`例：単品 300×200×100mm・450g／外装 620×420×320mm・9.5kg・20${u}入`, "e.g. Unit 300×200×100 mm, 450 g / Carton 620×420×320 mm, 9.5 kg, 20 units"] },
      compRows: { ex: [`例：本体：ポリエステル／中綿：ポリエステル綿／金具：ステンレス（${sp}が噛む・舐める所は成分も）`, "e.g. Body: polyester / Filling: polyester fibre / Metal parts: stainless steel (ingredients too for parts the pet may chew or lick)"] },
      strengths: { ex: ["例：丈夫で長持ち（耐久の試験の数字）／洗える素材／国内EC のレビュー評価 4.5", "e.g. Durable (test figures) / Washable / 4.5-star reviews in Japan"] },
      cert: { ex: ["例：材質の試験成績書／相手国の安全の規格（要確認）", "e.g. Material test report / Destination safety standards (to be confirmed)"] }
    };
  }
  function sprayTx(t) {
    const en = deriveEn(t), u = unitOf(t) === "個" ? "本" : unitOf(t);
    return {
      itemEn: { ex: [en ? "例：" + en : "例：Antibacterial Spray 300ml", "e.g. " + (en || "Antibacterial Spray 300ml")] },
      hs: { ex: ["例：3808.94（除菌剤）・3307.49（消臭剤）など。分からなければ「不明」", "e.g. 3808.94 (disinfectants) or 3307.49 (deodorizers). If unsure, type “unknown”"] },
      priceRows: { ex: [`例：〜1,199${u} US$2.20／1,200${u}〜 US$1.95`, "e.g. up to 1,199 units US$2.20 / 1,200+ US$1.95"] },
      moq: { ex: [`例：1,000${u}`, "e.g. 1,000 units"] },
      dimRows: { ex: [`例：単品 φ60×220mm・350g／外装 400×260×240mm・8.6kg・24${u}入`, "e.g. Unit φ60×220 mm, 350 g / Carton 400×260×240 mm, 8.6 kg, 24 units"] },
      compRows: {
        q: ["中身の成分（濃度）と、容器・噴射の部品の材質を教えてください。<b>ガス入り（エアゾール）やアルコールの多いものは、輸送で危険物の扱いになることがあります（要確認）。</b>", "Please tell me the contents (with concentrations) and the materials of the container and sprayer. <b>Aerosols and high-alcohol products may be dangerous goods in transport (to be confirmed).</b>"],
        ex: ["例：中身：水・エタノール 30%・除菌成分 0.1%／容器：PET／トリガー：PP／エアゾール：なし", "e.g. Contents: water, ethanol 30%, active 0.1% / Bottle: PET / Trigger: PP / Aerosol: no"]
      },
      strengths: { ex: ["例：除菌率 99.9%（試験機関で確認）／アルコール不使用／詰め替え用あり", "e.g. 99.9% antibacterial (lab-tested) / Alcohol-free / Refills available"] },
      cert: { ex: ["例：試験機関の除菌試験の成績書／SDS（安全データシート）", "e.g. Antibacterial test report / SDS (safety data sheet)"] }
    };
  }
  V.petTx = petTx; V.sprayTx = sprayTx;
  // 見本の商品にだけある言葉（表示中の商品に無ければ、その例文は出さない）
  const FOREIGN = [/爪とぎ|scratcher/i, /段ボール|cardboard/i, /でんぷん糊|starch glue/i, /古紙|recycled paper/i, /またたび|silver vine/i, /FSC 認証（紙）|FSC \(paper\)/i, /タンブラー|tumbler/i, /魔法瓶|vacuum/i, /保温|保冷/, /SUS304/i, /抹茶|matcha/i, /粒径\s*\d/, /有機液体肥料|fertili[sz]er/i, /書道|calligraph/i, /油圧ショベル|excavator/i, /乳酸菌|lactic/i];
  const NEUTRAL = {
    item: ["例：商品の名前（種類・内容量・サイズも）", "e.g. the product name (with type, size or contents)"],
    itemEn: ["例：品名を英語で（種類・内容量・サイズも）", "e.g. the product name in English (with type, size or contents)"],
    strengths: ["例：数字で言える性能／作り方・素材のこだわり／国内での実績", "e.g. Performance in figures / How it is made or materials / Track record in Japan"],
    compRows: ["例：部位（または原材料）：材質（または割合）", "e.g. Part (or ingredient): material (or percentage)"],
    strFood: ["例：製法・原料のこだわり（数字で）／取得している認証（有機JAS など）／国内での販売実績（数字）", "e.g. How it is made or sourced (in figures) / Certifications (e.g. organic JAS) / Sales track record in Japan (figures)"],
    compFood: ["例：原材料 ○○（国産）・○○・食塩／アレルゲン ○○（無ければ「なし」）", "e.g. Ingredients: ○○ (Japan), ○○, salt / Allergens: ○○ (or “none”)"],
    dimRows: ["例：単品 ○×○×○mm・○g／外装 ○×○×○mm・○kg・○個入", "e.g. Unit ○×○×○ mm, ○ g / Carton ○×○×○ mm, ○ kg, ○ units"],
    cert: ["例：取得している認証・試験の名前", "e.g. names of certifications or tests"],
    hs: ["例：6桁の番号（分からなければ「不明」）", "e.g. a 6-digit code (if unsure, type “unknown”)"]
  };
  function foreignIn(s, t) {
    const x = NF(s), me = nameOf(t) + " " + NF(t && t.cat) + " " + NF(JSON.stringify((t && t.compRows) || []));
    return FOREIGN.some((re) => re.test(x) && !re.test(me));
  }
  V.foreignIn = foreignIn;
  function txFor(t) { if (!t) return null; if (isPet(t)) return petTx(t); if (isSpray(t)) return sprayTx(t); return null; }
  wrap("v68hearTxOf", (o) => function (k, p) {
    const base = o.apply(this, arguments);
    if (!V.on.ex) return base;
    try {
      const t = p === undefined ? ten() : p;
      const X = txFor(t), x = X && X[k];
      if (!x) return base;
      const i = lang() === "ja" ? 0 : 1, r = Object.assign({}, base || {});
      Object.keys(x).forEach((f) => { r[f] = x[f][i]; });
      cnt("tx:" + k);
      return r;
    } catch (e) { err("txOf", e); return base; }
  });
  // どの経路で作った問いでも、最後に：見本の商品の言葉が入った例文は出さない・英文商品名の例は表示中の商品から
  wrap("v68hearNeed", (o) => function (nx, p) {
    const r = o.apply(this, arguments);
    if (!V.on.ex) return r;
    try {
      const x = r || nx;
      if (!x || !x.k) return r;
      const t = p || ten();
      if (!t) return r;
      const y = Object.assign({}, x);
      let ch = false;
      if (y.k === "itemEn" && y.ex && foreignIn(y.ex, t)) { const en = deriveEn(t); y.ex = en ? M("例：", "e.g. ") + en : M(NEUTRAL.itemEn[0], NEUTRAL.itemEn[1]); ch = true; }
      else if (y.ex && foreignIn(y.ex, t)) { const nn = (y.k === "compRows" && foodish(t) && NEUTRAL.compFood) || (y.k === "strengths" && foodish(t) && NEUTRAL.strFood) || NEUTRAL[y.k]; y.ex = nn ? M(nn[0], nn[1]) : ""; ch = true; }
      if (y.q && foreignIn(String(y.q).replace(/<[^>]+>/g, ""), t)) {
        // 問いの文の中の「（またたび など）」のような見本の言葉の括弧だけを外す
        const q2 = String(y.q).replace(/[（(][^）)]*[）)]/g, (m0) => (foreignIn(m0, t) ? "" : m0));
        if (q2 !== y.q) { y.q = q2; ch = true; }
      }
      if (ch) { cnt("needFix:" + y.k); lg({ k: "needFix", f: y.k }); return y; }
      return r;
    } catch (e) { err("need", e); return r; }
  });
  // 材質・成分の表の題（ペットのフード・おやつは「原材料・成分表」）
  wrap("v68indCompTitle", (o) => function (p) {
    const r = o.apply(this, arguments);
    try { const t = p === undefined ? ten() : p; if (V.on.ex && t && isPet(t) && petSub(t) === "food") return M("原材料・成分表", "Ingredients / analysis", "原材料・成分表", "Ingredientes / análisis"); } catch (e) { err("compTitle", e); }
    return r;
  });

  /* ═══════════════════ ④ 業種ごとの項目：材質表から移す先（対象年齢はある・セット内容と内容量を足す） ═══════════════════ */
  function addField(g, k, ja, en, ex, w) {
    try {
      if (typeof V68P_G === "undefined" || !V68P_G || !V68P_G[g] || !Array.isArray(V68P_G[g].f)) return false; // eslint-disable-line no-undef
      const G = V68P_G[g]; // eslint-disable-line no-undef
      if (G.f.some((f) => f && f.k === k)) return true;
      const f = { k, ja, ex, g, v104: 1 };
      if (w) { f.w = w; f.re = new RegExp("^(?:" + w + ")$", "i"); f.loose = new RegExp(w, "i"); }
      G.f.push(f);
      try { if (typeof V68P_FL !== "undefined" && V68P_FL) V68P_FL[k] = [ja, en, ja, en]; } catch (e) { /* 無視 */ } // eslint-disable-line no-undef
      return true;
    } catch (e) { err("addField", e); return false; }
  }
  function fieldsBoot() {
    addField("v92culture", "cuSet", "セット内容・ピース数", "Set contents / number of pieces", "例：24ピース・台紙1枚・巾着袋", "セット内容|ピース数|内容物|同梱品?");
    addField("v92pet", "ptNet", "内容量（1つあたり）", "Net contents (per unit)", "例：200g（1袋）", "内容量|正味量|容量");
    addField("industrial", "setInc", "セット内容（同梱の部品と数）", "Set contents (parts included)", "例：パッド4枚・シム4枚・グリス1袋", "セット内容|同梱品?|内容物|付属品");
  }
  try { fieldsBoot(); } catch (e) { err("fields", e); }
  V.fieldsBoot = fieldsBoot;
  function groupsOf(t) { try { return typeof W.v68pGroups === "function" ? (W.v68pGroups(t) || []) : []; } catch (e) { return []; } }
  function setAttr(t, k, v) {
    if (!t || !k || !v) return false;
    if (!t.v68attrs || typeof t.v68attrs !== "object") t.v68attrs = {};
    const cur = String(t.v68attrs[k] || "").trim();
    const nv = NF(v).trim().replace(/[。．]+$/, "");
    if (!nv) return false;
    if (cur && NF(cur).replace(/\s/g, "").indexOf(nv.replace(/\s/g, "")) >= 0) return false;
    t.v68attrs[k] = cur && !isUnk(cur) ? cur + "・" + nv : nv;
    return true;
  }

  /* ═══════════════════ No.613 強み：同じ・ほぼ同じを1つに ═══════════════════ */
  const SKEY = (s) => NF(s).toLowerCase()
    .replace(/[\s　、,，。．.・･:：;；!！?？「」『』【】\[\]()（）"'“”‘’\-‐－—～〜/／|｜%％]/g, "")
    .replace(/(?:です|でした|ます|である|しています|している|いたします|します)$/g, "")
    .replace(/(?<=[一-龥ァ-ヶa-z0-9])(?:で|の|を|に|が|は|と|も|へ|や)(?=[一-龥ァ-ヶa-z0-9])/g, "");
  function bigr(s) { const a = []; for (let i = 0; i < s.length - 1; i++) a.push(s.slice(i, i + 2)); return a; }
  function dice(a, b) {
    if (a === b) return 1;
    const A = bigr(a), B = bigr(b);
    if (!A.length || !B.length) return 0;
    const m = new Map(); A.forEach((x) => m.set(x, (m.get(x) || 0) + 1));
    let hit = 0; B.forEach((x) => { const c = m.get(x) || 0; if (c > 0) { hit++; m.set(x, c - 1); } });
    return (2 * hit) / (A.length + B.length);
  }
  function sameStr(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    const s = a.length <= b.length ? a : b, l = a.length <= b.length ? b : a;
    if (s.length >= 3 && l.indexOf(s) >= 0 && s.length / l.length >= 0.5) return true;
    return s.length >= 4 && dice(a, b) >= 0.8;
  }
  V.SKEY = SKEY; V.sameStr = sameStr; V.dice = dice;
  function strMerge(t) {
    if (!V.on.str || !t || !Array.isArray(t.strengths) || t.strengths.length < 2) return false;
    const before = JSON.stringify(t.strengths);
    const keep = [];
    t.strengths.forEach((x) => {
      const txt = String((Array.isArray(x) ? x[0] : x) || "").trim();
      const src = Array.isArray(x) ? String(x[1] || "") : "";
      if (!txt) return;
      const k = SKEY(txt);
      if (!k) return;
      const y = keep.find((z) => sameStr(z.k, k));
      if (y) {
        // 説明の多いほう（長いほう）の文を残す。出どころは空でないほう
        if (txt.length > y.txt.length) { y.txt = txt; y.k = k; }
        if (!y.src && src) y.src = src;
        return;
      }
      keep.push({ txt, src, k, x });
    });
    const out = keep.map((y) => (Array.isArray(y.x) ? [y.txt, y.src].concat(y.x.slice(2)) : [y.txt, y.src]));
    if (JSON.stringify(out) === before) return false;
    t.strengths = out;
    cnt("strMerge"); lg({ k: "str", n0: JSON.parse(before).length, n1: out.length });
    return true;
  }
  V.strMerge = strMerge;

  /* ═══════════════════ No.614・619・653・543 材質・成分の表を整える ═══════════════════ */
  const MAT_W = /[一-龥ァ-ヶー]{0,6}(?:材|木|塗料|ニス|樹脂|プラスチック|ポリ[ァ-ヶー]+|ナイロン|ウレタン|アクリル|シリコ[ー]?ン|ゴム|綿|麻|絹|羊毛|ウール|紙|段ボール|ステンレス|鋼|鉄|アルミ(?:ニウム)?|銅|真鍮|ガラス|陶器|磁器|皮革|革|不織布|布|竹|籐|セラミック|金属|フェルト|コルク)(?:[（(][^）)]{0,20}[）)])?|\b(?:PP|PE|PET|ABS|PVC|PS|EVA|TPE|TPR|POM|PC|SUS\d{3}|SUJ\d)\b/;
  const AGE_RE = /対象年齢|適応年齢|(\d+)\s*(?:歳|才|か月|ヶ月|カ月)\s*(?:以上|から|〜|～|以下|未満|\+)|\bages?\s*\d+\s*\+?|\b\d+\s*\+?\s*years?\b/i;
  const PCS_RE = /(\d+)\s*(?:ピース|pcs|pieces)|ピース数|セット内容|内容物|同梱(?:品)?|付属品|(\d+)\s*(?:点セット|点入り?)/i;
  const NET_V = /^\d+(?:\.\d+)?\s*(?:g|kg|ml|mL|l|L|グラム|キロ)(?:\s*[（(][^）)]*[）)])?$/;
  const ING_LAB = /^(?:原材料名?|原料|材料名?|全成分|成分)$/;
  // 日本の表示の決まりのアレルゲン（特定原材料 8品目・それに準ずるもの 20品目）
  const ALG = /^(?:えび|海老|かに|蟹|くるみ|胡桃|小麦|そば|蕎麦|卵|鶏卵|乳|乳成分|牛乳|落花生|ピーナッツ|アーモンド|あわび|いか|いくら|オレンジ|カシューナッツ|キウイ(?:フルーツ)?|牛肉|ごま|胡麻|さけ|鮭|さば|鯖|大豆|鶏肉|バナナ|豚肉|まつたけ|もも|やまいも|山芋|りんご|ゼラチン|マカダミアナッツ)$/;
  const labKey = (s) => { const x = NF(s).trim().replace(/[：:]$/, ""); return ING_LAB.test(x) ? "原材料" : x; };
  const foodish = (t) => { const ck = String((t && t.catKey) || ""); return /food|cosme|liquor|pharma|supple/.test(ck) || /食品|化粧|酒|医薬|サプリ|健康食品/.test(String((t && t.cat) || "")) || (isPet(t) && petSub(t) === "food"); };
  // 文を区切る（括弧の中は区切らない）
  function segs(s) {
    const x = NF(s), out = []; let cur = "", d = 0;
    for (let i = 0; i < x.length; i++) {
      const ch = x[i];
      if ("（([【「『".includes(ch)) d++;
      else if ("）)]】」』".includes(ch)) d = Math.max(0, d - 1);
      if (d === 0 && (ch === "。" || ch === "／" || ch === "/" || ch === "\n" || ch === "；" || ch === ";" || ((ch === "、" || ch === ",") && /[はが：:]/.test(cur)))) { if (cur.trim()) out.push(cur.trim()); cur = ""; continue; }
      cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out.map((p) => p.replace(/(?:です|でした|を使用しています|を使用|を使っています|使用)$/, "").replace(/^[・\-\s]+|[\s。．]+$/g, "")).filter(Boolean);
  }
  // 「本体はブナ材」「塗装：水性塗料」→ [部位, 材質]
  function partMat(seg) {
    const x = NF(seg).trim();
    if (AGE_RE.test(x) || PCS_RE.test(x)) return null;
    const m = x.match(/^(.{1,12}?)\s*(?:は|：|:|＝|=)\s*(.+)$/);
    if (m && MAT_W.test(m[2])) return [m[1].trim(), m[2].trim()];
    if (MAT_W.test(x) && x.length <= 30) return ["", x];
    return null;
  }
  V.segs = segs; V.partMat = partMat;
  // 材質でないもの → ④ 業種ごとの項目へ（移した先のキーを返す）。移す先が無い業種は [項目名, 値] を返す（表に項目名つきで残す）。
  // 材質でないものでなければ undefined。人の食品・化粧品の「内容量」は表に残してよい（一括表示）→ null
  function moveOut(t, seg, lab) {
    const G = groupsOf(t), s = NF(seg).trim().replace(/[。．]+$/, ""), L = NF(lab || "").trim();
    if (AGE_RE.test(L + " " + s)) {
      const v = (s.match(/(\d+)\s*(?:歳|才|か月|ヶ月|カ月)\s*(?:以上|から|〜|～|以下|未満|\+)?/) || [])[0] || s.replace(/^対象年齢\s*[:：は]?\s*/, "");
      if (G.indexOf("v92culture") >= 0) { setAttr(t, "cuAge", v); return "cuAge"; }
      return ["対象年齢", v];
    }
    if (PCS_RE.test(L + " " + s)) {
      const v = s.replace(/^(?:セット内容|内容物|同梱品?|付属品|ピース数)\s*[:：は]?\s*/, "");
      if (G.indexOf("v92culture") >= 0) { setAttr(t, "cuSet", v); return "cuSet"; }
      if (G.indexOf("industrial") >= 0) { setAttr(t, "setInc", v); return "setInc"; }
      return ["セット内容", v];
    }
    if (/^(?:内容量|正味量|容量)$/.test(L) || /^(?:内容量|正味量)\s*[:：は]?\s*\d/.test(s)) {
      const v = s.replace(/^(?:内容量|正味量|容量)\s*[:：は]?\s*/, "");
      if (foodish(t) && !isPet(t)) return null;
      if (G.indexOf("v92pet") >= 0) { setAttr(t, "ptNet", v); return "ptNet"; }
      return ["内容量", v];
    }
    return undefined;
  }
  function rowTxt(r) { return Array.isArray(r) ? r.map((x) => NF(x == null ? "" : x).trim()) : [NF(r).trim()]; }
  function compSan(t) {
    if (!V.on.comp || !t || !Array.isArray(t.compRows)) return false;
    const before = JSON.stringify([t.compRows, t.v68attrs || null, t.compTitle || ""]);
    const w = Math.max(2, Array.isArray(t.compCols) && t.compCols.length ? t.compCols.length : ((t.compRows.find((r) => Array.isArray(r)) || []).length || 3));
    const mk = (a, b, c) => { const r = new Array(w).fill(""); r[0] = a || ""; r[1] = b || ""; if (w > 2 && c) r[2] = c; return r; };
    const food = foodish(t), pet = isPet(t);
    const out = [];
    const push = (mv, c2) => { if (Array.isArray(mv)) out.push(mk(mv[0], mv[1], c2)); };
    t.compRows.forEach((r0) => {
      const c = rowTxt(r0);
      const lab = c[0] || "", val = c.slice(1, 2).concat(w > 2 ? [] : c.slice(2)).filter(Boolean).join(" ");
      if (!lab && !c.slice(1).some(Boolean)) return; // 項目も内容も空の行は作らない
      // 材質でないもの（項目名で決まる）
      if (lab && (!food || pet) && (AGE_RE.test(lab) || /^(?:セット内容|内容物|同梱品?|付属品|ピース数|内容量|正味量|容量)$/.test(lab))) {
        const mv = moveOut(t, val || lab, lab);
        if (mv === undefined || mv === null) out.push(Array.isArray(r0) ? r0 : mk(lab, val)); else { push(mv, c[2]); cnt("compMove"); }
        return;
      }
      // 項目の無い行・項目が「材質」だけで文が並んだ行：分けて読む
      if (!lab || (/^(?:材質|素材|内容|仕様)$/.test(lab) && segs(val).length >= 2)) {
        const P = segs(val || lab);
        P.forEach((p) => {
          const pm = partMat(p);
          if (pm) { out.push(mk(pm[0] || lab || M("材質", "Material"), pm[1])); return; }
          if (!food || pet) {
            const mv = moveOut(t, p, "");
            if (mv !== undefined && mv !== null) { push(mv); cnt("compMove"); return; }
          }
          out.push(mk(lab || (food ? M("原材料", "Ingredients") : M("その他", "Other")), p));
        });
        cnt("compSplit");
        return;
      }
      // 項目つきの行：文ごとに見て、材質でないもの（年齢・ピース数・内容量・セット内容）だけを移す。残りは同じ項目に（部位：材質の形なら部位ごとの行に）
      if ((!food || pet) && val) {
        const P = segs(val), keepP = [];
        let moved = false;
        P.forEach((p) => {
          if (!partMat(p)) { const mv = moveOut(t, p, P.length === 1 ? lab : ""); if (mv !== undefined && mv !== null) { push(mv, c[2]); moved = true; return; } }
          keepP.push(p);
        });
        if (moved) {
          cnt("compMove");
          const pms = keepP.map(partMat);
          if (keepP.length >= 2 && pms.every((x) => x && x[0]) && /^(?:材質|素材|成分|内容|仕様|材質・[^\s]+|成分・[^\s]+)$/.test(lab)) pms.forEach((x) => out.push(mk(x[0], x[1])));
          else if (keepP.length) out.push(mk(lab, keepP.join("。"), c[2]));
          return;
        }
      }
      out.push(Array.isArray(r0) ? r0 : mk(lab, val));
    });
    // ③ 本人がこの問いに答えた文（控え）にある材質の語が表に無ければ足す（振り分けで落ちた形）。年齢・ピース数も同じ
    try {
      const raw = t.v104compRaw && t.v104compRaw.v;
      if (raw && (!food || pet)) {
        const hay = () => NF(JSON.stringify(out) + JSON.stringify(t.v68attrs || {})).replace(/\s/g, "");
        segs(raw).forEach((p) => {
          const pm = partMat(p);
          if (pm) { if (hay().indexOf(NF(pm[1]).replace(/\s/g, "")) < 0) { out.push(mk(pm[0] || M("材質", "Material"), pm[1])); cnt("compRecover"); } return; }
          if (AGE_RE.test(p) || PCS_RE.test(p)) { const before2 = hay(); const mv = moveOut(t, p, ""); if (Array.isArray(mv) && before2.indexOf(NF(mv[1]).replace(/\s/g, "")) < 0) push(mv); }
        });
      }
    } catch (e) { err("compRaw", e); }
    // No.543：アレルゲンの行は、アレルゲンの名前だけに（「大豆・米（国産・食塩」＝答えの次の項目の原材料まで読んだ形）
    out.forEach((r, i) => {
      if (!Array.isArray(r) || !/^(?:アレルゲン|アレルギー物質|特定原材料)$/.test(NF(r[0]).trim())) return;
      const v = NF(r[1]).trim();
      if (!v || /なし|不使用|無し|none/i.test(v)) return;
      const toks = v.split(/[・、,，／/\s（）()]+/).map((x) => x.trim()).filter(Boolean);
      const al = toks.filter((x) => ALG.test(x));
      if (al.length && al.length < toks.length) { const a2 = r.slice(); a2[1] = al.filter((x, j, A) => A.indexOf(x) === j).join("・"); out[i] = a2; cnt("algFix"); }
    });
    // No.543：同じ項目で同じ・含む内容の行は1つに（原材料名・原材料・原料は同じ項目）
    const ded = [];
    out.forEach((r) => {
      const c = rowTxt(r), k = labKey(c[0]), v = SKEY(c.slice(1, 2).join(" "));
      if (!v && !k) return;
      const y = ded.find((z) => z.k === k && (z.v === v || (v && z.v && (z.v.indexOf(v) >= 0 || v.indexOf(z.v) >= 0))));
      if (y) { if (v.length > y.v.length) { y.r = r; y.v = v; } cnt("compDedupe"); return; }
      ded.push({ k, v, r });
    });
    const rows = ded.map((z) => z.r);
    // ペットのフード・おやつ：「成分・材質」「材質」の項目名は「原材料」に（材質の表ではない）
    if (pet && petSub(t) === "food") rows.forEach((r, i) => { if (Array.isArray(r) && /^(?:成分・材質|材質・成分|材質|素材)$/.test(NF(r[0]).trim())) { const a2 = r.slice(); a2[0] = "原材料"; rows[i] = a2; } });
    let title = t.compTitle || "";
    try { if (pet && petSub(t) === "food" && (!String(title).trim() || /^材質/.test(String(title)))) title = "原材料・成分表"; } catch (e) { /* 無視 */ }
    if (JSON.stringify([rows, t.v68attrs || null, title]) === before) return false;
    t.compRows = rows;
    if (title) t.compTitle = title;
    if ((!Array.isArray(t.compCols) || t.compCols.length < 2) && rows.length) t.compCols = w >= 3 ? ["項目", "内容", "備考"] : ["項目", "内容"];
    lg({ k: "comp", n: rows.length });
    return true;
  }
  V.compSan = compSan;

  /* ═══════════════════ No.617 寸法：内径などのラベルつきの値・2つ目の大きさを消さない ═══════════════════ */
  const toMm = (v, u) => { let x = parseFloat(v); if (!isFinite(x)) return ""; if (/cm|センチ/.test(String(u || ""))) x *= 10; else if (/^m$|メートル/.test(String(u || ""))) x *= 1000; return String(Math.round(x * 10) / 10); };
  function unitText(raw) {
    const s = NF(raw).replace(/[✕＊*xX]/g, "×");
    const m = s.match(/(?:外装|外箱|外寸|カートン|ケース|段ボール|ダンボール|梱包|carton|case|outer|ctn)/i);
    return m ? s.slice(0, m.index) : s;
  }
  function dimsFix(r, raw) {
    try {
      if (!V.on.dims || !r || !Array.isArray(r.rows) || !Array.isArray(r.rows[0])) return r;
      const row = r.rows[0].slice(), u = unitText(raw);
      const L = {}; const DL = /(内径|外径|直径|幅|厚さ|厚み|高さ|長さ|全長|奥行き?)\s*[:：]?\s*(\d+(?:\.\d+)?)\s*(mm|cm|ミリ|センチ)?/g; let m;
      while ((m = DL.exec(u))) { const k = m[1].replace(/厚み/, "厚さ").replace(/奥行き?/, "奥行"); if (!L[k]) L[k] = toMm(m[2], m[3]); }
      const od = L["外径"] || L["直径"], wd = L["幅"] || L["厚さ"] || L["高さ"], id = L["内径"];
      let ud = String(row[1] || "");
      const extra = [];
      if (od && wd && (!/^φ/.test(ud) || (ud.match(/\d+(?:\.\d+)?/g) || []).indexOf(od) < 0)) { ud = "φ" + od + "×" + wd; cnt("dimPhi"); }
      if (id && ud.indexOf("内径") < 0 && (ud.match(/\d+(?:\.\d+)?/g) || []).indexOf(id) < 0) {
        // φ の形・3辺そろった形なら、括弧で同じ欄に（体積は最初の2つ・3つの数で計算される）。そうでなければ補足の列へ
        if (/^φ/.test(ud) || ud.split("×").length >= 3) ud = ud + "（内径" + id + "）"; else extra.push("内径 " + id + "mm");
        cnt("dimId");
      }
      row[1] = ud;
      // 2つ目以降の大きさ（単品の文の中の箱の寸法など）：その区切りの文のまま補足に
      const used = (String(row[1]).match(/\d+(?:\.\d+)?/g) || []);
      u.split(/[／/\n、,]/).forEach((part) => {
        const re = /(φ)?\s*(\d+(?:\.\d+)?)\s*(mm|cm|センチ|ミリ)?\s*×\s*(\d+(?:\.\d+)?)\s*(mm|cm|センチ|ミリ)?(?:\s*×\s*(\d+(?:\.\d+)?)\s*(mm|cm|センチ|ミリ)?)?/g;
        let k2;
        while ((k2 = re.exec(part))) {
          const un = k2[7] || k2[5] || k2[3] || "";
          const ns = [k2[2], k2[4], k2[6]].filter(Boolean).map((x) => toMm(x, un));
          if (!ns.every((x) => used.indexOf(x) >= 0)) extra.push(part.trim().replace(/^[・\s]+|[・\s]+$/g, ""));
        }
      });
      const ex = extra.filter((x, i, a) => x && a.indexOf(x) === i);
      const out = Object.assign({}, r, { rows: [row] });
      if (ex.length) {
        const cols = (r.cols || []).slice();
        if (cols.indexOf("寸法の補足") < 0) cols.push("寸法の補足");
        const ci = cols.indexOf("寸法の補足");
        while (row.length < cols.length) row.push("");
        row[ci] = ex.join("／");
        out.cols = cols; out.rows = [row];
        cnt("dimExtra");
      }
      if (row[1] !== r.rows[0][1] || ex.length) {
        lg({ k: "dims", from: r.rows[0][1], to: row[1], ex });
        // 知らせの文と「足りない項目」を、直した寸法で言い直す（φ外径×幅 はそろった寸法）
        const udS = String(row[1] || ""), idm = udS.match(/（内径(\d+(?:\.\d+)?)）$/), core = udS.replace(/（内径\d+(?:\.\d+)?）$/, "");
        const full = /^φ/.test(core) ? core.split("×").length >= 2 : core.split("×").length >= 3;
        if (Array.isArray(out.miss)) out.miss = out.miss.filter((x) => !(full && /^単品の寸法/.test(String(x))));
        const U = [core ? core + "mm" + (idm ? "（内径" + idm[1] + "mm）" : "") : "", row[2]].filter(Boolean).join("・");
        const O = [row[4] ? row[4] + "mm" : "", row[5], row[3]].filter(Boolean).join("・");
        out.say = [U ? "単品 " + U : "", O ? "外装 " + O : ""].filter(Boolean).join("／") + (ex.length ? "（寸法の補足：" + ex.join("／") + "）" : "");
      }
      return out;
    } catch (e) { err("dims", e); return r; }
  }
  V.dimsFix = dimsFix;
  wrap("v54upldDims", (o) => function (raw) {
    const r = o.apply(this, arguments);
    return r ? dimsFix(r, raw) : r;
  });

  /* ═══════════════════ No.612・657 AI の追加ヒアリング：問いの並び・気づきとの結び付け ═══════════════════ */
  const TOPIC = [
    /原材料|成分|配合|材質|素材|原料|ingredient|material/i, /原産|製造国|生産国|産地|made\s*in/i, /対象年齢|年齢|小さな部品|誤えん|誤飲/,
    /車種|年式|型式|互換|適合|fitment|compatib/i, /温度|冷蔵|冷凍|常温|保存方法|保管/, /賞味期限|消費期限|使用期限|有効期限|shelf/i,
    /認証|規格|試験|検査|ISO|JIS|ASTM|\bCE\b|GMP|HACCP/i, /危険物|電池|エアゾール|引火|アルコール|SDS/i, /表示|ラベル|パッケージ|言語|翻訳/,
    /届出|登録|許可|承認|輸入規制|検疫/, /商標|ブランド|名称/, /生産能力|月産|供給|ロット|capacity/i, /OEM|ODM|プライベートブランド/i
  ];
  const topicOf = (q) => { const s = NF(q); for (let i = 0; i < TOPIC.length; i++) if (TOPIC[i].test(s)) return i; return TOPIC.length; };
  V.topicOf = topicOf;
  function noteKey(n) { try { return typeof W.v68pNoteKey === "function" ? W.v68pNoteKey(n) : String(n).slice(0, 40); } catch (e) { return String(n).slice(0, 40); } }
  // 気づきと問いの似かた：21.73 の比べ方（語の重なり）→ 0 のときは 2文字の並びの重なり（弱い似かた・0.15 以上）
  function simNote(n, q) {
    let s = 0;
    try { if (typeof W.v73prodSame === "function") s = +W.v73prodSame(n, { q: q, a: "" }) || 0; } catch (e) { s = 0; }
    if (s > 0) return 1 + s;
    const d = dice(SKEY(n), SKEY(q));
    return d >= 0.15 ? d : 0;
  }
  function fixQs(res) {
    try {
      if (!res || !Array.isArray(res.questions)) return res;
      const t = ten();
      let qs = res.questions.filter((x) => x && String(x.q || "").trim());
      // 問いの中の「例：…」「（…など）」に表示中の商品に無い見本の言葉があれば外す
      if (t) qs = qs.map((x) => { let q = String(x.q); q = q.replace(/[（(][^）)]*[）)]/g, (m0) => (foreignIn(m0, t) ? "" : m0)).replace(/例[：:][^。]*。?/g, (m0) => (foreignIn(m0, t) ? "" : m0)); return q !== x.q ? Object.assign({}, x, { q, v104ex: 1 }) : x; });
      // 同じ趣旨の問いは1つ
      const ded = [];
      qs.forEach((x) => { const k = SKEY(x.q); if (!ded.some((y) => sameStr(SKEY(y.q), k))) ded.push(Object.assign({}, x)); });
      // 決まった順（事柄の順 → 文字の順）
      ded.sort((a, b) => (topicOf(a.q) - topicOf(b.q)) || (String(a.q) < String(b.q) ? -1 : String(a.q) > String(b.q) ? 1 : 0));
      // 問いごとに気づきを1つ（似ている気づき → 無ければまだ結んでいない気づきを順に）。決まった質問（AI が使えないとき）は結ばない
      const notes = (Array.isArray(res.insights) ? res.insights : []).map(String).filter(Boolean);
      if (V.on.notes && notes.length && !res.v100local) {
        const usedN = new Set();
        const best = ded.map((x) => { let bi = -1, bs = 0; notes.forEach((n, i) => { const s = simNote(n, x.q); if (s > bs) { bs = s; bi = i; } }); return { bi, bs }; });
        ded.forEach((x, i) => { const b = best[i]; if (b.bi >= 0 && !usedN.has(b.bi)) { usedN.add(b.bi); x.nk = noteKey(notes[b.bi]); } });
        let ni = 0;
        ded.forEach((x) => { if (x.nk) return; while (ni < notes.length && usedN.has(ni)) ni++; if (ni < notes.length) { usedN.add(ni); x.nk = noteKey(notes[ni]); x.v104nk = "order"; } });
      }
      const r = Object.assign({}, res, { questions: ded });
      cnt("xq"); lg({ k: "xq", n0: res.questions.length, n1: ded.length });
      return r;
    } catch (e) { err("fixQs", e); return res; }
  }
  V.fixQs = fixQs;
  wrap("llmGapAnalyze", (o) => async function () {
    const r = await o.apply(this, arguments);
    return V.on.xq ? fixQs(r) : r;
  });
  // 答えを記録するとき、その問いの気づきの印（nk）を付ける
  wrap("llmExtraRecord", (o) => function (q) {
    const r = o.apply(this, arguments);
    try {
      const F = fillO(), t = ten();
      if (V.on.notes && F && t && Array.isArray(t.extraQA) && Array.isArray(F.xq)) {
        const x = F.xq.find((y) => y && String(y.q) === String(q)) || F.xq[F.xi || 0];
        const last = t.extraQA[t.extraQA.length - 1];
        if (x && x.nk && last && String(last.q) === String(q) && !last.nk) { last.nk = x.nk; cnt("nk"); try { if (typeof saveTen === "function") saveTen(); } catch (e) { /* 無視 */ } } // eslint-disable-line no-undef
      }
    } catch (e) { err("rec", e); }
    return r;
  });
  // 前に記録した答え（nk なし）：どの気づきにも結ばれなかった「不明」は、まだ聞いていない気づきに順に結ぶ
  const unkA = (a) => { try { if (typeof W.v73prodUnk === "function") return !!W.v73prodUnk(a); } catch (e) { /* 下へ */ } return isUnk(a); };
  wrap("v68pNotes", (o) => function (t) {
    const L = o.apply(this, arguments);
    if (!V.on.notes) return L;
    try {
      const tt = t || (typeof W.v68pTen === "function" ? W.v68pTen() : ten());
      if (!Array.isArray(L) || !tt || !L.length) return L;
      const man = tt.v68noteSt || {};
      const by = (typeof v73prodBy !== "undefined" ? v73prodBy : "担当者の意向・補足"); // eslint-disable-line no-undef
      const QA = (Array.isArray(tt.extraQA) ? tt.extraQA : []).filter((x) => x && x.q !== by && String(x.a == null ? "" : x.a).trim());
      const usedQ = new Set(L.map((x) => x && x.qa).filter(Boolean));
      const leftU = QA.filter((q) => !usedQ.has(q) && unkA(q.a) && !(q.nk && L.some((x) => x.k === q.nk)));
      if (!leftU.length) return L;
      L.forEach((x) => {
        if (!leftU.length || !x || x.done || x.st === "unk" || man[x.k]) return;
        const q = leftU.shift();
        x.st = "unk"; x.unk = true; x.qa = q; x.asked = true; cnt("noteUnk");
      });
    } catch (e) { err("notes", e); }
    return L;
  });

  /* ═══════════════════ ヒアリングの答えの控え（材質表の振り分けで落ちた語を戻すため） ═══════════════════ */
  wrap("fillAnswer", (o) => function (v) {
    let k = "";
    try { const F = fillO(); k = F && F.cur ? String(F.cur.k || "") : ""; } catch (e) { /* 無視 */ }
    const r = o.apply(this, arguments);
    try {
      const t = ten();
      if (t && k === "compRows" && v != null && String(v).trim() && !isUnk(v)) { t.v104compRaw = { v: String(v).slice(0, 600), at: Date.now() }; compSan(t); }
      else if (t && k === "strengths") strMerge(t);
    } catch (e) { err("fa", e); }
    return r;
  });
  wrap("applyAnswer", (o) => function (t, k) {
    const r = o.apply(this, arguments);
    try { if (t && k === "compRows") compSan(t); if (t && k === "strengths") strMerge(t); } catch (e) { err("aa", e); }
    return r;
  });
  function cleanT(t) { let ch = false; try { if (t && typeof t === "object") { ch = strMerge(t) || ch; ch = compSan(t) || ch; } } catch (e) { err("clean", e); } return ch; }
  V.cleanT = cleanT;
  wrap("saveTen", (o) => function () { try { cleanT(ten()); } catch (e) { err("save", e); } return o.apply(this, arguments); });
  wrap("tenantToD", (o) => function (t) { try { cleanT(t); } catch (e) { /* 無視 */ } return o.apply(this, arguments); });
  wrap("render", (o) => function () { try { cleanT(ten()); } catch (e) { err("render", e); } return o.apply(this, arguments); });

  /* ═══════════════════ No.635 仮の画像（単色の背景と文字だけ）を見分ける ═══════════════════ */
  const PH = (V.ph = V.ph || { cache: new Map() });
  const fpOf = (o) => { const b = String((o && o.b64) || ""); return b.length + ":" + b.slice(-48) + ":" + b.slice(64, 112); };
  function analyze(o) {
    return new Promise((res) => {
      try {
        const b = String(o.b64 || "");
        const src = /^data:/.test(b) ? b : "data:" + (o.mime || o.type || "image/png") + ";base64," + b;
        const img = new Image();
        img.onload = () => {
          try {
            const S = 64, cv = document.createElement("canvas");
            cv.width = S; cv.height = S;
            const cx = cv.getContext("2d", { willReadFrequently: true });
            cx.drawImage(img, 0, 0, S, S);
            const d = cx.getImageData(0, 0, S, S).data, H = new Map();
            let n = 0;
            for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 16) continue; const k = (d[i] >> 4) * 256 + (d[i + 1] >> 4) * 16 + (d[i + 2] >> 4); H.set(k, (H.get(k) || 0) + 1); n++; }
            const top = Array.from(H.values()).sort((a, b) => b - a);
            const t1 = n ? top[0] / n : 0, t2 = n ? (top[0] + (top[1] || 0)) / n : 0;
            const sig = top.filter((c) => c / Math.max(1, n) >= 0.004).length; // 0.4% 以上を占める色の数
            // 単色の背景が大半・色の種類がごく少ない＝背景と文字だけの仮の画像
            const ph = (t1 >= 0.6 && sig <= 10) || (t2 >= 0.9 && sig <= 14);
            res({ ph, t1: Math.round(t1 * 100) / 100, t2: Math.round(t2 * 100) / 100, sig });
          } catch (e) { res({ ph: false, e: String((e && e.message) || e) }); }
        };
        img.onerror = () => res({ ph: false, e: "load" });
        img.src = src;
      } catch (e) { res({ ph: false, e: String((e && e.message) || e) }); }
    });
  }
  V.analyze = analyze;
  let rerT = 0;
  const rer = () => { clearTimeout(rerT); rerT = setTimeout(() => { try { if (typeof W.render === "function") W.render(); } catch (e) { err("phRender", e); } }, 400); };
  function phOf(o) {
    if (!V.on.photo || !o || !o.b64 || o.other) return null;
    const fp = fpOf(o);
    if (PH.cache.has(fp)) { const r = PH.cache.get(fp); return r && !r.pend ? r : null; }
    PH.cache.set(fp, { pend: 1 });
    analyze(o).then((r) => { PH.cache.set(fp, r); cnt(r.ph ? "phYes" : "phNo"); lg({ k: "ph", ph: r.ph, t1: r.t1, sig: r.sig }); if (r.ph) rer(); });
    return null;
  }
  V.phOf = phOf;
  wrap("v97dkWhyKeys", (o) => function (ph) {
    const r = o.apply(this, arguments);
    try {
      const x = phOf(ph);
      if (x && x.ph && Array.isArray(r) && r.indexOf("info") < 0) { r.push("info"); cnt("phKey"); }
    } catch (e) { err("whyKeys", e); }
    return r;
  });
  try { if (W.V97DK && typeof W.v97dkWhyKeys === "function") W.V97DK.whyKeys = W.v97dkWhyKeys; } catch (e) { /* 無視 */ }
  const PH_TX = () => M("仮の画像（単色の背景と文字だけ）の可能性。商品が写った写真に替えてください（このままでよければ「このまま使う」）", "possibly a placeholder (plain background with text only). Please use a photo of the product (or choose “Use as is”)", "可能是占位图片（纯色背景加文字）。请换成商品照片（或选择“直接使用”）", "posiblemente una imagen provisional (fondo liso con texto). Use una foto del producto (o elija «Usar tal cual»)");
  V.PH_TX = PH_TX;
  wrap("v97dkWhyTx", (o) => function (ph, k) {
    try { if (k === "info") { const x = phOf(ph); if (x && x.ph) return PH_TX(); } } catch (e) { err("whyTx", e); }
    return o.apply(this, arguments);
  });
  wrap("v97dkWhyJa", (o) => function (ph, k) {
    try { if (k === "info") { const x = phOf(ph); if (x && x.ph) return "仮の画像（単色の背景と文字だけ）の可能性"; } } catch (e) { err("whyJa", e); }
    return o.apply(this, arguments);
  });
  // 使える写真の数（v98 の stateOf・資料に入れる判定）：仮の画像は「このまま使う」を選ぶまで数えない・資料に入れない
  const decOf = (o) => { try { return typeof W.v96dkDec === "function" ? String(W.v96dkDec(o) || "") : ""; } catch (e) { return ""; } };
  wrap("dkPhGood", (o) => function (ph) {
    try { const x = phOf(ph); if (x && x.ph && decOf(ph) !== "use") { cnt("phNotGood"); return false; } } catch (e) { err("phGood", e); }
    return o.apply(this, arguments);
  });
  // 起動時：今の商品の写真を先に確かめておく
  function phWarm() {
    try {
      const A = typeof W.dkAssets === "function" ? W.dkAssets() : null;
      (A && Array.isArray(A.ph) ? A.ph : []).slice(0, 10).forEach((o) => phOf(o));
    } catch (e) { err("phWarm", e); }
  }
  V.phWarm = phWarm;
  setTimeout(phWarm, 1500);

  // 起動時に今の商品を一度整える（保存は次の保存で）
  try { cleanT(ten()); } catch (e) { err("boot", e); }
  V.ready = 1;
})();
