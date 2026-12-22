'use strict';
/* Латынь, темы 1–3. Формат банков описан в kurs-hi2.js, глава для чтения в kurs-la.js (E.read). */
if (window.KURSLA) (() => {
const K = window.KURSLA, { rule, w, tab, cloze, sort, dlg, free, d, read, qs, culture } = K._.E;

/* ---------- 1. Произношение и ударение. Именительный падеж ---------- */
const R1 = read('Caput I. Venusia', `
  [Venusia|Венузия] est oppidum in [Āpūliā|в Апулии]. Oppidum nōn magnum est, sed [antīquum|древний].
  In [oppidō|в городке] est vīlla parva. In [vīllā|в усадьбе] est hortus, et in [hortō|в саду] est capella.
  Quis est in hortō? Quīntus in hortō est. Quīntus est puer Rōmānus. Puer parvus est, sed nōn [timidus|робкий].
  Ubi est pater? Pater nōn est in hortō; pater in oppidō est. Pater est [Flaccus|Флакк]. Flaccus nōn est Rōmānus [nōbilis|знатный]; Flaccus est lībertīnus.
  Ecce [Pullia|Пуллия]! Pullia est nūtrīx. Pullia in [culīnā|на кухне] est.
  Et ubi est [Dāvus|Дав]? Dāvus est servus. Dāvus nōn est in culīnā. Dāvus in hortō est, [sub arbore|под деревом]. Dāvus est servus, sed nōn servus bonus: Dāvus semper fessus est!
  ---
  Венузия — городок в Апулии. Городок невелик, но древний.
  В городке есть небольшая усадьба. В усадьбе есть сад, а в саду — коза.
  Кто в саду? В саду Квинт. Квинт — римский мальчик. Мальчик маленький, но не робкий.
  Где отец? Отца в саду нет: отец в городке. Отца зовут Флакк. Флакк не знатный римлянин, Флакк — вольноотпущенник.
  Вот Пуллия! Пуллия — кормилица. Пуллия на кухне.
  А где Дав? Дав — раб. На кухне Дава нет. Дав в саду, под деревом. Дав раб, но раб не очень хороший: Дав всегда устал!`);

const R1b = read('Caput I. Venusia (pars altera)', `
  Hodiē pater in oppidō labōrat. Pullia in culīnā labōrat; [cēnam parat|готовит ужин]. Quīntus in hortō sedet et cantat. Dāvus nōn labōrat: Dāvus sub arbore dormit.
  Subitō capella clāmat. Capella [per hortum|через сад] currit et — ecce! — [in culīnam|в кухню] intrat.
  Pullia clāmat: «[Dāve|Дав! (обращение)]! Ubi [es|ты (есть)]?» Dāvus nōn [respondet|отвечает]; Dāvus dormit.
  Quīntus rīdet et in culīnam currit. Capella [ē culīnā|из кухни] currit. Pullia nōn rīdet; Pullia [īrāta|сердитая] est.
  Mox pater venit. Dāvus [iam|уже] nōn dormit: Dāvus in hortō labōrat. Pater [Dāvum videt|видит Дава] et rīdet. Dāvus semper labōrat — [ubi pater adest|когда отец рядом].
  ---
  Сегодня отец работает в городке. Пуллия работает на кухне: готовит ужин. Квинт сидит в саду и поёт. Дав не работает: Дав спит под деревом.
  Вдруг коза кричит. Коза бежит через сад и — вот так раз! — входит в кухню.
  Пуллия кричит: «Дав! Где ты?» Дав не отвечает: Дав спит.
  Квинт смеётся и бежит в кухню. Коза выбегает из кухни. Пуллия не смеётся: Пуллия сердита.
  Скоро приходит отец. Дав уже не спит: Дав работает в саду. Отец видит Дава и смеётся. Дав всегда работает — когда отец рядом.`);

K.put({
  id: 'c01', t: 'Произношение и ударение. Именительный падеж', d: 'Caput I. Venusia', can: 'Прочитаете латинский текст вслух по правилам классического произношения, поставите ударение в любом слове, скажете, кто где находится и что делает.',
  hint: 'Связка est (sunt во множественном числе) в латыни не опускается.',
  banks: {
    snd: { R: ['Как это читается в классической латыни?', `
      c в слове Cicerō => всегда [к]: «Кикеро» | [ц] перед e и i: «Цицеро» | [ч] перед e и i: «Чичеро»
      v в слове vīlla => как английское w | как русское в | как русское ф
      ae в слове Caesar => дифтонг [ай]: «Кайсар» | долгое [э]: «Цэзар» | два слога: «Ка-эсар»
      g в слове gemma => всегда [г] | [дж] перед e | [ж] перед e
      qu в слове quis => [кв] одним слогом | [к], u не читается | [ку] двумя слогами
      s в слове rosa => всегда глухое [с] | звонкое [з] между гласными | [ш]
      ll в слове puella => долгое, удвоенное [лл] | одно [л] | мягкое [ль]
      i в слове iam => согласный [й] перед гласным | гласный [и]: «и-ам» | [ж]: «жам»
      ti в слове nātiō => всегда [ти] | [ци] перед гласным | [си] перед гласным
      oe в слове poena => дифтонг [ой] | долгое [ё] | [э]
      ph в слове philosophus => [п] с придыханием | [ф] | [пф]
      au в слове aurum => дифтонг [ау] одним слогом | [о] | [а-у] двумя слогами`] },
    st: { hint: 'Долгий предпоследний слог берёт ударение на себя; краткий отдаёт его третьему от конца. Последний слог ударным не бывает.', R: ['Где ударение?', `
      puella => pu-EL-la | PU-el-la | pu-el-LA
      culīna => cu-LĪ-na | CU-li-na | cu-li-NA
      oppidum => OP-pi-dum | op-PI-dum | op-pi-DUM
      Rōmānus => Rō-MĀ-nus | RŌ-ma-nus | Rō-ma-NUS
      capella => ca-PEL-la | CA-pel-la | ca-pel-LA
      Venusia => Ve-NU-si-a | Ve-nu-SI-a | VE-nu-si-a
      lībertīnus => lī-ber-TĪ-nus | lī-BER-ti-nus | LĪ-ber-ti-nus
      dominus => DO-mi-nus | do-MI-nus | do-mi-NUS
      fenestra => fe-NES-tra | FE-nes-tra | fe-nes-TRA
      Italia => i-TA-li-a | i-ta-LI-a | I-ta-li-a
      labōrat => la-BŌ-rat | LA-bo-rat | la-bo-RAT
      pater => PA-ter | pa-TER
      Horātius => Ho-RĀ-ti-us | HO-ra-ti-us | Ho-ra-TI-us
      fēmina => FĒ-mi-na | fē-MI-na | fē-mi-NA
      magister => ma-GIS-ter | MA-gis-ter | ma-gis-TER`] },
    sy: { hint: 'Слог долог по природе (долгий гласный или дифтонг) или по положению (за гласным стоят два согласных или x).', R: ['Предпоследний слог в этом слове…', `
      culīna => долгий по природе: ī | долгий по положению | краткий
      puella => долгий по положению: ll | долгий по природе | краткий
      oppidum => краткий | долгий по природе | долгий по положению
      Rōmānus => долгий по природе: ā | долгий по положению | краткий
      fenestra => долгий по положению: st | долгий по природе | краткий
      Venusia => краткий | долгий по положению | долгий по природе
      amīcus => долгий по природе: ī | краткий | долгий по положению
      dominus => краткий | долгий по природе | долгий по положению`] },
    es: { nh: 'Короткие фразы: переведите на латынь', hint: 'est при одном подлежащем, sunt при двух и больше.', S: `
      Quīntus {est|sunt|nōn} puer. = Квинт — мальчик.
      Pullia nūtrīx {est|sunt|et}. = Пуллия — кормилица.
      Pater et fīlius in hortō {sunt|est|nōn}. = Отец и сын в саду.
      Dāvus {nōn|et|sed} est in culīnā. = Дава нет на кухне. // Dāvus in culīnā nōn est.
      {Ubi|Quis|Et} est capella? = Где коза?
      {Quis|Ubi|Sed} est in vīllā? = Кто в усадьбе?
      Vīlla parva est, {sed|et|nōn} bona. = Усадьба маленькая, но хорошая.
      Ecce puer {et|sed|ubi} puella! = Вот мальчик и девочка!
      Pullia et Dāvus in vīllā {sunt|est|ubi}. = Пуллия и Дав в усадьбе.
      Servus {semper|nōn|ubi} fessus est. = Раб всегда устал.
      Flaccus {lībertīnus|lībertīnī|vīlla} est. = Флакк — вольноотпущенник.
      Fīlia in hortō {est|sunt|ecce}. = Дочь в саду.
      Aqua in culīnā {est|sunt|ubi}. = Вода на кухне.
      Ubi est aqua? Aqua {ibi|ubi|quis} est. = Где вода? Вода там.
      Via {nōn|et|ita} magna est. = Дорога не большая.
      Vīta {bona|bonus|bonum} est. = Жизнь хороша.
      Vīlla {magna|magnus|magnum} nōn est, sed hortus {magnus|magna|magnum} est. = Усадьба не большая, но сад большой.
      Pater et māter in oppidō {sunt|est|ibi}. = Отец и мать в городке.` },
    v: { nh: 'Короткие фразы: переведите на латынь', hint: 'Глагол в 3-м лице кончается на -t и обычно стоит в конце предложения.', S: `
      Dāvus in hortō {dormit|cantat|labōrat}. = Дав спит в саду.
      Pullia in culīnā {labōrat|dormit|rīdet}. = Пуллия работает на кухне.
      Quīntus in hortō {cantat|clāmat|currit}. = Квинт поёт в саду.
      Capella subitō {clāmat|cantat|sedet}. = Коза вдруг кричит.
      Puer {rīdet|dormit|labōrat}. = Мальчик смеётся.
      Pater mox {venit|currit|sedet}. = Отец скоро придёт.
      Capella in hortō {currit|sedet|dormit}. = Коза бегает по саду.
      Hodiē pater in oppidō {labōrat|ambulat|cantat}. = Сегодня отец работает в городке.
      Puella in vīllā {sedet|venit|clāmat}. = Девочка сидит в усадьбе.
      Servus {iterum|subitō|mox} dormit. = Раб снова спит.
      Nūtrīx {nōn|et|sed} rīdet. = Кормилица не смеётся.
      Fīlius in oppidō {ambulat|dormit|cēnat}. = Сын гуляет по городку.
      Mercātor {vendit|emit|dormit}. = Торговец продаёт.
      Pullia in forō {emit|vendit|cantat}. = Пуллия делает покупки на рынке.
      Dāvus in viā {currit|sedet|cēnat}. = Дав бежит по дороге.
      Pater hodiē in forō {labōrat|dormit|rīdet}. = Отец сегодня работает на рынке.` },
    m1: { hint: 'Смотрите на каждое слово: est или sunt, где стоит nōn, кто и где.', R: ['Что это значит?', `
      Pullia et Dāvus in vīllā sunt. => Пуллия и Дав в усадьбе. | Пуллия и Дав в саду. | Пуллия в усадьбе, а Дав нет. | Пуллии и Дава нет в усадьбе.
      Dāvus nōn est in culīnā. => Дава нет на кухне. | Дав на кухне. | На кухне не Дав, а Пуллия. | Дава нет в саду.
      Ubi est capella? => Где коза? | Кто в саду? | Вот коза! | Коза в саду.
      Quis est in hortō? => Кто в саду? | Где сад? | Кто на кухне? | Квинт в саду.
      Pater nōn est in hortō; pater in oppidō est. => Отца нет в саду, он в городке. | Отец в саду, а не в городке. | Отца нет ни в саду, ни в городке. | Отец в саду и в городке.
      Vīlla parva est, sed bona. => Усадьба маленькая, но хорошая. | Усадьба большая и хорошая. | Усадьба хорошая, но не маленькая. | Городок маленький, но хороший.
      Ecce Pullia! Pullia est nūtrīx. => Вот Пуллия! Пуллия — кормилица. | Где Пуллия? Пуллия — кормилица. | Вот Пуллия! Пуллия — служанка. | Вот кормилица! Кормилица — не Пуллия.
      Flaccus nōn est servus; Flaccus est lībertīnus. => Флакк не раб, он вольноотпущенник. | Флакк раб, а не вольноотпущенник. | Флакк не вольноотпущенник, он раб. | Флакк не раб и не вольноотпущенник.
      Dāvus semper fessus est. => Дав всегда устаёт. | Дав никогда не устаёт. | Дав сегодня устал. | Дав всегда хороший.
      Puer parvus est, sed nōn fessus. => Мальчик маленький, но не устал. | Мальчик маленький и усталый. | Мальчик не маленький, но устал. | Девочка маленькая, но не устала.`] },
    m2: { hint: 'Различайте глаголы по значению: sedet сидит, dormit спит, currit бежит, venit приходит.', R: ['Что это значит?', `
      Dāvus in hortō dormit. => Дав спит в саду. | Дав сидит в саду. | Дав работает в саду. | Дав спит на кухне.
      Pullia in culīnā labōrat. => Пуллия работает на кухне. | Пуллия ужинает на кухне. | Пуллия поёт на кухне. | Пуллия работает в саду.
      Quīntus in hortō sedet et cantat. => Квинт сидит в саду и поёт. | Квинт бегает по саду и поёт. | Квинт сидит в саду и смеётся. | Квинт сидит в саду, но не поёт.
      Subitō capella clāmat. => Вдруг коза кричит. | Снова коза кричит. | Скоро коза закричит. | Вдруг коза бежит.
      Mox pater venit. => Скоро придёт отец. | Вдруг приходит отец. | Отец снова приходит. | Скоро отец уйдёт.
      Puella nōn rīdet. => Девочка не смеётся. | Девочка смеётся. | Не девочка смеётся. | Девочка не кричит.
      Hodiē pater in oppidō labōrat. => Сегодня отец работает в городке. | Отец всегда работает в городке. | Сегодня отец гуляет по городку. | Сегодня отец работает в саду.
      Servus iterum dormit. => Раб снова спит. | Раб скоро уснёт. | Раб вдруг уснул. | Раб снова сидит.
      Fīlius in oppidō ambulat. => Сын гуляет по городку. | Сын работает в городке. | Дочь гуляет по городку. | Сын бежит в городок.`] },
    acc: { hint: 'Последний слог ударным не бывает; долгий предпоследний берёт ударение, краткий отдаёт его третьему от конца.', T: ['Напишите ударный слог', `
      amīcus => mī
      fēmina => fē
      ambulat => am
      labōrat => bō
      hortus => hor
      Italia => ta
      Venusia => nu
      lībertīnus => tī
      tabula => ta
      persōna => sō
      senātor => nā
      iterum => i
      subitō => su
      candēla => dē
      fenestra => nes
      magister => gis
      Cicerō => Ci
      Vergilius => gi
      Horātius => rā
      Ovidius => vi
      Augustus => gus
      Catullus => tul
      Minerva => ner
      Neptūnus => tū
      Rōmulus => Rō
      Maecēnās => cē
      Athēnae => thē
      Brundisium => di
      Philippī => lip
      Lūcrētius => crē`] },
    big1: { nh: 'Длинные фразы: переведите на латынь', S: `
      Quīntus est puer Rōmānus parvus, sed nōn fessus. = Квинт — маленький римский мальчик, но не усталый.
      Pater nōn est in hortō et nōn est in culīnā: pater in oppidō est. = Отца нет ни в саду, ни на кухне: отец в городке.
      Ubi sunt māter et fīlia? Māter et fīlia in vīllā sunt. = Где мать и дочь? Мать и дочь в усадьбе.
      Ecce servus Dāvus: bonus est, sed semper fessus est. = Вот раб Дав: он хороший, но всегда усталый.
      Quis est in hortō? Fīlius et servus. = Кто в саду? Сын и раб. // Quis in hortō est? Fīlius et servus.
      Vīlla parva est, sed hortus magnus est. = Усадьба маленькая, но сад большой.
      Flaccus nōn est servus: Flaccus est lībertīnus, sed Dāvus est servus. = Флакк не раб: Флакк вольноотпущенник, а Дав раб. // Flaccus nōn est servus: Flaccus est lībertīnus, et Dāvus est servus.
      Ubi est via? Via ibi est, sed nōn magna est. = Где дорога? Дорога там, но она не большая.
      Salvē, Pullia! Quid agis? Bene! = Здравствуй, Пуллия! Как дела? Хорошо!
      In vīllā est aqua, et in hortō est capella. = В усадьбе есть вода, а в саду коза. // In vīllā est aqua, sed in hortō est capella.
      Fīlius et fīlia in hortō sunt, sed nūtrīx in culīnā est. = Сын и дочь в саду, а кормилица на кухне.
      Vīta in oppidō bona est, sed vīta in vīllā semper bona est. = Жизнь в городке хорошая, но жизнь в усадьбе всегда хорошая.` },
    big2: { nh: 'Длинные фразы: переведите на латынь', S: `
      Hodiē pater in oppidō labōrat, sed Quīntus in hortō cantat. = Сегодня отец работает в городке, а Квинт поёт в саду. // Hodiē pater in oppidō labōrat, et Quīntus in hortō cantat.
      Dāvus iterum dormit, et Pullia clāmat. = Дав снова спит, и Пуллия кричит.
      Subitō capella clāmat et currit. = Вдруг коза кричит и бежит.
      Mox pater venit, et Dāvus iterum labōrat. = Скоро придёт отец, и Дав снова работает.
      Puella in culīnā sedet et rīdet. = Девочка сидит на кухне и смеётся.
      Ubi est pater? Pater in oppidō ambulat. = Где отец? Отец гуляет по городку.
      Puer nōn dormit: puer cēnat. = Мальчик не спит: мальчик ужинает.
      Mercātor in forō clāmat, sed Pullia nōn rīdet. = Торговец кричит на рынке, но Пуллия не смеётся.
      Hodiē Pullia in forō emit, et mercātor vendit. = Сегодня Пуллия делает покупки на рынке, а торговец продаёт.
      Pānis vīlis est, sed vīnum cārum est. = Хлеб дешёвый, а вино дорогое.
      Quīntus in tabernā sedet, sed nōn cēnat. = Квинт сидит в лавке, но не ужинает.
      Subitō Dāvus venit et iterum in tabernā dormit. = Вдруг приходит Дав и снова спит в лавке.` },
    sp: { hint: 'Звук [к] пишется c (перед любой гласной), [w] пишется v, [кw] пишется qu, [й] в начале слова пишется i, [ай] пишется ae, [ой] пишется oe.', T: ['В скобках латинское слово, записанное русскими буквами так, как оно звучит. Напишите его латиницей. Долготы можно не ставить', `
      [кви́нтус] => Quīntus
      [ки́керо:] => Cicerō
      [ка́йсар] => Caesar
      [wи́:лла] => vīlla
      [пуэ́лла] => puella
      [ге́мма] => gemma
      [кwис] => quis
      [йам] => iam
      [по́йна] => poena
      [а́урум] => aurum
      [ку́ли:на] => culīna
      [wену́сиа] => Venusia
      [ка́пелла] => capella
      [ро́са] => rosa
      [на́:тио:] => nātiō
      [кэ́нат] => cēnat
      [ма́гистер] => magister
      [са́лwе:] => salvē
      [йу́:лиус] => Iūlius
      [кwид а́гис] => quid agis`] },
    w1a: { hint: 'Долготы можно не ставить. Сочетания с in пишите целиком, как в карточке.', T: ['Как это по-латыни?', `
      мальчик => puer
      девочка => puella
      отец => pater
      мать => māter
      сын => fīlius
      дочь => fīlia
      раб => servus
      женщина => fēmina
      усадьба => vīlla
      сад => hortus
      кухня => culīna
      городок => oppidum
      коза => capella
      кормилица => nūtrīx
      дорога => via
      вода => aqua
      земля => terra
      жизнь => vīta
      где => ubi
      кто => quis
      там => ibi
      вот => ecce
      но => sed
      всегда => semper
      большой => magnus
      маленький => parvus
      хороший => bonus
      усталый => fessus
      вольноотпущенник => lībertīnus
      здравствуй => salvē
      прощай => valē
      хорошо => bene
      как дела? => quid agis
      нет, вовсе нет => minimē
      да => ita
      в саду => in hortō
      на кухне => in culīnā
      в усадьбе => in vīllā`] },
    w1b: { hint: 'Пишите по-русски одним словом или как в карточке.', T: ['Что это значит? Напишите по-русски', `
      puer => мальчик // ребёнок
      puella => девочка // девушка
      pater => отец
      māter => мать
      fīlius => сын
      fīlia => дочь
      servus => раб // слуга
      fēmina => женщина
      vīlla => усадьба // загородный дом // вилла
      hortus => сад
      culīna => кухня
      oppidum => городок // город
      capella => коза // козочка
      nūtrīx => кормилица // няня
      via => дорога // путь
      aqua => вода
      terra => земля
      vīta => жизнь
      ubi => где
      quis => кто
      ibi => там
      ecce => вот
      sed => но // а
      semper => всегда
      magnus => большой // великий
      parvus => маленький // небольшой
      bonus => хороший // добрый
      fessus => усталый // уставший
      Rōmānus => римский // римлянин
      lībertīnus => вольноотпущенник
      valē => прощай // до свидания // будь здоров
      bene => хорошо
      minimē => нет // вовсе нет
      ita => да // так`] },
    w1f: { hint: 'Французское слово выросло из латинского: ищите общий корень.', T: ['Какое латинское слово живёт во французском слове? Напишите его', `
      père => pater
      mère => māter
      fils => fīlius
      fille => fīlia
      femme => fēmina
      cuisine => culīna
      nourrice => nūtrīx
      ville => vīlla
      horticulture => hortus
      bon => bonus
      magnifique => magnus
      serf => servus
      romain => Rōmānus
      puéril => puer
      terre => terra
      voie => via
      vie => vīta
      aquarelle => aqua
      salut => salvē
      où => ubi`] },
    au1: { nh: 'Подлинная латынь: переведите, слова в скобках подсказаны', hint: 'Подлинная латынь: слова в скобках подсказаны. Порядок слов можно взять обычный.', S: `
      Īra furor brevis est. = Гнев — краткое безумие (гнев īra, безумие furor, краткий brevis). Гораций, «Послания» I, 2, 62
      Est modus in rēbus. = Есть мера в вещах (мера modus, в вещах in rēbus). Гораций, «Сатиры» I, 1, 106
      Ibi victōria, ubi concordia. = Там победа, где согласие (победа victōria, согласие concordia). Римская пословица
      Ubi bene, ibi patria. = Где хорошо, там и родина (родина patria). Пословица по Цицерону, «Тускуланские беседы» V, 108
      Fortūna caeca est. = Судьба слепа (судьба fortūna, слепая caeca). Цицерон, «О дружбе» 54
      Nōmen est ōmen. = Имя — знак судьбы (имя nōmen, знак судьбы ōmen). Пословица по Плавту, «Перс» 625
      Lupus in fābulā. = Лёгок на помине, буквально «волк в сказке» (волк lupus, в сказке in fābulā). Теренций, «Братья» 537
      Mēns sāna in corpore sānō. = Здоровый дух в здоровом теле (дух mēns, здоровый sāna, в здоровом теле in corpore sānō). Ювенал, «Сатиры» X, 356
      Salvē, lucrum! = Здравствуй, прибыль! (прибыль lucrum). Надпись на пороге дома в Помпеях
      Errāre hūmānum est. = Ошибаться свойственно человеку (ошибаться errāre, человеческое hūmānum). Пословица по Сенеке` },
    au1t: { T: ['Впишите пропущенное слово в подлинной латинской фразе', `
      Īra furor brevis … . => est = Гнев — краткое безумие. Гораций
      … modus in rēbus. => Est = Есть мера в вещах. Гораций
      Ibi victōria, … concordia. => ubi = Там победа, где согласие. Пословица
      Ubi bene, … patria. => ibi = Где хорошо, там и родина. Пословица
      Fortūna caeca … . => est = Судьба слепа. Цицерон
      Lupus … fābulā. => in = Волк в сказке, то есть лёгок на помине. Теренций
      … , lucrum! => Salvē = Здравствуй, прибыль! Надпись в Помпеях
      Mēns sāna … corpore sānō. => in = Здоровый дух в здоровом теле. Ювенал`] },
    pk1: { hint: 'Ответ можно дать коротко (In hortō) или полной фразой (Capella in hortō est).', T: ['Посмотрите на картинку и ответьте по-латыни', `
      Ubi est capella? => Capella in hortō est // In hortō est // In hortō = Где коза?
      Ubi est Pullia? => Pullia in culīnā est // In culīnā est // In culīnā = Где Пуллия?
      Ubi est Quīntus? => Quīntus in hortō est // In hortō est // In hortō = Где Квинт?
      Ubi est Dāvus? => Dāvus in hortō est // In hortō est // In hortō = Где Дав?
      Quis est in culīnā? => Pullia in culīnā est // Pullia est in culīnā // Pullia = Кто на кухне?
      Quis est fessus? => Dāvus fessus est // Dāvus est fessus // Dāvus = Кто устал?
      Ubi est pater? => Pater in oppidō est // In oppidō est // In oppidō = Где отец? Его на картинке нет: вспомните главу.`] },
    pk1f: { hint: 'Исправьте одно слово или напишите фразу заново.', T: ['Неверно! Исправьте по картинке', `
      Pullia in hortō est. => Pullia in culīnā est // Pullia nōn est in hortō, sed in culīnā = Пуллия в саду.
      Capella in culīnā est. => Capella in hortō est // Capella nōn est in culīnā, sed in hortō = Коза на кухне.
      Dāvus in culīnā est. => Dāvus in hortō est // Dāvus nōn est in culīnā, sed in hortō = Дав на кухне.
      Quīntus magnus est. => Quīntus parvus est // Quīntus nōn magnus est // Quīntus puer parvus est = Квинт большой.
      Pater in hortō est. => Pater nōn est in hortō // Pater in hortō nōn est // Pater in oppidō est = Отец в саду.
      Dāvus fessus nōn est. => Dāvus fessus est // Dāvus semper fessus est = Дав не устал.
      Quīntus et Dāvus in culīnā sunt. => Quīntus et Dāvus in hortō sunt // Quīntus et Dāvus nōn sunt in culīnā = Квинт и Дав на кухне.`] },
    pk2: { hint: 'Ответ можно дать коротко (Pater) или полной фразой (Pater venit).', T: ['Посмотрите на картинку и ответьте по-латыни', `
      Quis venit? => Pater venit // Flaccus venit // Pater // Flaccus = Кто приходит?
      Quis labōrat? => Dāvus labōrat // Dāvus = Кто работает?
      Ubi labōrat Dāvus? => Dāvus in hortō labōrat // In hortō labōrat // In hortō = Где работает Дав?
      Ubi est capella? => Capella in hortō est // In hortō est // In hortō = Где коза?
      Ubi sunt Pullia et Quīntus? => Pullia et Quīntus in hortō sunt // In hortō sunt // In hortō = Где Пуллия и Квинт?
      Quis rīdet? => Quīntus rīdet // Quīntus // Pater rīdet // Pullia rīdet // Pater // Pullia = Кто смеётся?`] },
    pk2f: { hint: 'Подставьте глагол, который видно на картинке.', T: ['Неверно! Исправьте по картинке', `
      Dāvus dormit. => Dāvus labōrat // Dāvus nōn dormit, sed labōrat // Dāvus nōn dormit = Дав спит.
      Pater in oppidō est. => Pater in vīllā est // Pater in hortō est // Pater venit // Pater nōn est in oppidō = Отец в городке.
      Pater currit. => Pater ambulat // Pater venit // Pater nōn currit = Отец бежит.
      Pullia clāmat. => Pullia rīdet // Pullia nōn clāmat = Пуллия кричит.
      Capella in culīnā est. => Capella in hortō est // Capella nōn est in culīnā = Коза на кухне.
      Quīntus cantat. => Quīntus rīdet // Quīntus nōn cantat = Квинт поёт.
      Dāvus sedet. => Dāvus labōrat // Dāvus nōn sedet = Дав сидит.`] },
    w2a: { hint: 'Долготы можно не ставить.', T: ['Как это по-латыни?', `
      работает => labōrat
      спит => dormit
      сидит => sedet
      поёт => cantat
      кричит => clāmat
      смеётся => rīdet
      бежит => currit
      приходит => venit
      гуляет => ambulat
      ужинает => cēnat
      покупает => emit
      продаёт => vendit
      сегодня => hodiē
      скоро => mox
      вдруг => subitō
      снова => iterum
      площадь, рынок => forum
      лавка => taberna
      торговец => mercātor
      хлеб => pānis
      вино => vīnum
      рыба => piscis
      яблоко, плод => pōmum
      цена => pretium
      дорогой => cārus
      дешёвый => vīlis
      сколько стоит? => quantī cōnstat`] },
    w2b: { hint: 'Пишите по-русски так, как в карточке.', T: ['Что это значит? Напишите по-русски', `
      labōrat => работает // трудится
      dormit => спит
      sedet => сидит
      cantat => поёт
      clāmat => кричит
      rīdet => смеётся
      currit => бежит // бегает
      venit => приходит // приходит
      ambulat => гуляет // ходит
      cēnat => ужинает
      emit => покупает
      vendit => продаёт
      hodiē => сегодня
      mox => скоро
      subitō => вдруг // внезапно
      iterum => снова // опять
      taberna => лавка // таверна // магазин
      mercātor => торговец // купец
      pānis => хлеб
      vīnum => вино
      piscis => рыба
      pōmum => яблоко // плод // фрукт
      pretium => цена
      cārus => дорогой
      vīlis => дешёвый`] },
    w2f: { hint: 'Французское слово выросло из латинского: ищите общий корень.', T: ['Какое латинское слово живёт во французском слове? Напишите его', `
      dormir => dormit
      chanter => cantat
      courir => currit
      venir => venit
      rire => rīdet
      labourer => labōrat
      réclamer => clāmat
      ambulance => ambulat
      subit => subitō
      vendre => vendit
      pomme => pōmum
      poisson => piscis
      pain => pānis
      vin => vīnum
      prix => pretium
      cher => cārus
      vil => vīlis
      taverne => taberna
      mercantile => mercātor
      bien => bene`] },
    fo: { nh: 'На рынке: переведите на латынь', hint: 'Связка est не опускается; прилагательное согласуется с существительным: pānis bonus, vīnum bonum, taberna parva.', S: `
      Pānis {bonus|bona|bonum} est. = Хлеб хороший.
      Vīnum {bonum|bonus|bona} est. = Вино хорошее.
      Taberna {parva|parvus|parvum} est. = Лавка маленькая.
      Piscis {magnus|magna|magnum} est. = Рыба большая.
      Pretium {parvum|parvus|parva} est. = Цена маленькая.
      Mercātor in forō {clāmat|cēnat|dormit}. = Торговец кричит на рынке.
      Mercātor {vendit|emit|venit}, Pullia {emit|vendit|venit}. = Торговец продаёт, Пуллия покупает.
      Pānis {nōn|ubi|quis} cārus est. = Хлеб не дорогой.
      Pōmum nōn cārum est, {sed|ubi|quis} piscis cārus est. = Яблоко не дорогое, а рыба дорогая.
      {Quantī|Quis|Ubi} cōnstat vīnum? = Сколько стоит вино?
      Ubi est taberna? Taberna in {forō|hortō|culīnā} est. = Где лавка? Лавка на рынке.
      Hodiē Pullia in forō {emit|vendit|sedet}. = Сегодня Пуллия делает покупки на рынке. // Hodiē Pullia in forō emit.` },
    au2: { nh: 'Подлинная латынь: переведите, слова в скобках подсказаны', hint: 'Подлинная латынь: слова в скобках подсказаны. Порядок слов можно взять обычный.', S: `
      Tempus fugit. = Время бежит (время tempus, бежит, убегает fugit). По Вергилию, «Георгики» III, 284
      Hīc habitat fēlīcitās. = Здесь живёт счастье (здесь hīc, живёт habitat, счастье fēlīcitās). Надпись в Помпеях
      Quandōque bonus dormītat Homērus. = Иногда дремлет и славный Гомер (иногда quandōque, дремлет dormītat, Гомер Homērus). Гораций, «Наука поэзии» 359
      Cantat vacuus cōram latrōne viātor. = Путник с пустым кошельком поёт и перед разбойником (пустой vacuus, перед разбойником cōram latrōne, путник viātor). Ювенал, «Сатиры» X, 22
      Haud semper errat fāma. = Молва не всегда ошибается (не haud, ошибается errat, молва fāma). Тацит, «Агрикола» 9
      In vīnō vēritās. = Истина в вине (в вине in vīnō, истина vēritās). Пословица, ср. Плиний Старший, «Естественная история» XIV, 141
      Pecūnia nōn olet. = Деньги не пахнут (деньги pecūnia, пахнет olet). По Светонию, «Веспасиан» 23
      Venit summa diēs. = Пришёл последний день (последний summa, день diēs). Вергилий, «Энеида» II, 324
      Labor omnia vincit. = Труд побеждает всё (труд labor, всё omnia, побеждает vincit). По Вергилию, «Георгики» I, 145` },
    au2t: { T: ['Впишите пропущенное слово в подлинной латинской фразе', `
      Haud … errat fāma. => semper = Молва не всегда ошибается. Тацит
      In … vēritās. => vīnō = Истина в вине. Пословица
      Pecūnia … olet. => nōn = Деньги не пахнут. Светоний
      … summa diēs. => Venit = Пришёл последний день. Вергилий
      … vacuus cōram latrōne viātor. => Cantat = Путник с пустым кошельком поёт и перед разбойником. Ювенал
      Quandōque … dormītat Homērus. => bonus = Иногда дремлет и славный Гомер. Гораций`] },
    nt1: { T: ['Переведите на русский', `
      Ubi est Pullia? Pullia in culīnā est, sed Dāvus in hortō est. => Где Пуллия? Пуллия на кухне, а Дав в саду.
      Vīlla parva est, sed hortus magnus et bonus est. => Усадьба маленькая, но сад большой и хороший.
      Quis est in viā? Fēmina et puella in viā sunt. => Кто на дороге? На дороге женщина и девочка.
      Flaccus nōn est servus Rōmānus: Flaccus lībertīnus est. => Флакк не римский раб: Флакк вольноотпущенник.
      Aqua in culīnā nōn est: aqua ibi est, in hortō. => На кухне воды нет: вода там, в саду.
      Salvē, Pullia! Quid agis? — Bene! Vīta in vīllā bona est. => Здравствуй, Пуллия! Как дела? — Хорошо! Жизнь в усадьбе хорошая.
      Ecce pater et māter! Fīlius et fīlia in oppidō nōn sunt. => Вот отец и мать! Сына и дочери в городке нет.
      Capella in hortō est: capella nōn parva, sed magna est. => Коза в саду: коза не маленькая, а большая.`] },
    nt2: { T: ['Переведите на русский', `
      Hodiē pater in forō labōrat, et Quīntus in viā currit. => Сегодня отец работает на рынке, а Квинт бежит по дороге.
      Mercātor clāmat: «Piscis magnus! Pānis bonus!» => Торговец кричит: «Рыба большая! Хлеб хороший!»
      Pullia emit, sed nōn rīdet: pretium magnum est. => Пуллия делает покупки, но не смеётся: цена большая.
      Subitō capella venit et in forō currit. => Вдруг приходит коза и бегает по рынку.
      Dāvus iterum dormit, sed mox pater venit. => Дав снова спит, но скоро придёт отец.
      Vīnum cārum est, sed pānis vīlis est. => Вино дорогое, а хлеб дешёвый.
      Quantī cōnstat piscis? Piscis nōn cārus est. => Сколько стоит рыба? Рыба не дорогая.
      Puella in hortō sedet et cantat, et puer rīdet. => Девочка сидит в саду и поёт, а мальчик смеётся.`] },
    p: { P: ['Соедините глагол и перевод', `
      labōrat = работает
      dormit = спит
      sedet = сидит
      cantat = поёт
      clāmat = кричит
      rīdet = смеётся
      currit = бежит
      venit = приходит
      ambulat = гуляет
      cēnat = ужинает`] },
  },
  les: [
    { t: 'Как читать латынь', s: [
      rule('Классическое произношение', `
        Мы читаем латынь так, как её произносили образованные римляне I века до н. э., во времена Цицерона и Горация. Это произношение восстановлено по описаниям римских грамматиков, по стихотворному размеру, по ошибкам в надписях и по передаче латинских слов в греческом. Русская школьная традиция читает иначе («Цицерон», «Цезарь»): она пришла через средневековое церковное произношение, в котором *c* перед *e* и *i* уже стало [ц]. Традиционное чтение вы встретите в словарях и цитатах, но в курсе мы держимся классического.
        # Согласные
        | Буква | Звук | Пример
        | c | всегда [к] | *Cicerō* [ки́керо:]
        | g | всегда [г] | *gemma* [ге́мма]
        | v | [w], как англ. w | *vīlla* [wи́:лла]
        | i перед гласным | [й] | *iam* [йам]
        | qu | [кw] одним звуком | *quis* [кwис]
        | s | всегда глухое [с] | *rosa* [ро́са]
        | ti | всегда [ти] | *nātiō* [на́:тио:]
        | h | лёгкий выдох, как в англ. hat | *hortus*
        | ph, th, ch | [п], [т], [к] с придыханием (греческие слова) | *philosophus*
        | x | [кс] | *saxum*
        Удвоенные согласные произносятся долго, с паузой на смычке, как в русском «ванна»: *puel-la*, *op-pidum*.
        # Гласные и дифтонги
        Гласные бывают краткие и долгие, и это различает слова: *mālum* «яблоко» и *malum* «зло», *pōpulus* «тополь» и *populus* «народ». Долгий гласный длится примерно вдвое дольше и в учебных текстах помечается чертой сверху, макроном: *ā ē ī ō ū*. Римляне макронов не писали; в курсе они стоят везде, а при вводе ответа их можно не набирать.
        Дифтонги произносятся одним слогом: *ae* [ай], *oe* [ой], *au* [ау]: *Caesar* [ка́йсар], *poena* [по́йна], *aurum* [а́урум]. Буква *y* в греческих словах звучит как немецкое ü или французское u.
        ! Справка: откуда «Цезарь»
        ! В III–V веках н. э. *c* перед передними гласными смягчилась и перешла в [ц], а дифтонг *ae* стянулся в [э]. Отсюда немецкое «Kaiser», заимствованное раньше, с [к], и русское «цезарь» или французское «César», пришедшие позже. Французский сохранил оба слоя: *cent* [sɑ̃] из *centum* [ке́нтум], но *car* [kaʁ] из *quārē*.`),
      d('Как это читается и пишется', 16, 'snd sp'),
      rule('Долгота слога и ударение', `
        Латинское ударение не свободное, как в русском, а вычисляется по одному правилу. Чтобы им пользоваться, нужно различать долготу гласного и долготу слога.
        # Долгота слога
        Слог долог по природе, если в нём долгий гласный или дифтонг: *cu-lī-na*, *Rō-mā-nus*, *Cae-sar*. Слог долог по положению, если за его кратким гласным стоят два согласных или *x*: *pu-el-la*, *fe-nes-tra*, *sa-xum*. Все остальные слоги кратки: *op-pi-dum*, *do-mi-nus*.
        При делении на слоги одиночный согласный между гласными отходит к следующему слогу (*do-mi-nus*), из двух согласных первый остаётся в предыдущем слоге (*op-pi-dum*, *pu-el-la*, *ma-gis-ter*).
        Исключение: сочетание взрывного согласного с плавным (*b, p, d, t, g, c* + *l, r*, так называемое *muta cum liquida*) слог по положению не удлиняет, поэтому *te-ne-brae* читается с ударением на первом слоге.
        # Закон предпоследнего слога
        - Последний слог ударения не несёт (кроме односложных слов).
        - Двусложные слова ударны на первом слоге: *PA-ter*, *HOR-tus*.
        - В многосложных всё решает предпоследний слог: если он долгий, ударение на нём; если краткий, ударение отходит на третий от конца.
        > pu-EL-la = долгий по положению
        > cu-LĪ-na = долгий по природе
        > OP-pi-dum = предпоследний краткий, ударение на третьем от конца
        > Ve-NU-si-a = то же
        Дальше третьего слога от конца ударение не отходит никогда, поэтому длинные слова латыни всегда звучат с ударением в конце: *lī-ber-TĪ-nus*.
        ! Справка: почему во французском ударение на последнем слоге
        ! Французский унаследовал латинское ударение, но в народной речи Галлии безударные слоги после ударного ослабли и отпали. Ударный слог стал последним: *TA-bu-la* → table, *cī-vi-TĀ-tem* → cité, *can-TĀ-re* → chanter. Поэтому по французскому слову часто можно угадать, где стояло латинское ударение.`),
      tab('Слоги и ударение', 'Разделите слово на слоги через дефис и выпишите ударный слог. Долготы можно не ставить.', ['Слово', 'По слогам', 'Ударный слог'], [
        ['puella', '?pu-el-la', '?el'], ['culīna', '?cu-lī-na', '?lī'], ['oppidum', '?op-pi-dum', '?op'], ['fenestra', '?fe-nes-tra', '?nes'],
        ['Rōmānus', '?Rō-mā-nus', '?mā'], ['dominus', '?do-mi-nus', '?do'], ['capella', '?ca-pel-la', '?pel'], ['magister', '?ma-gis-ter', '?gis'],
        ['lībertīnus', '?lī-ber-tī-nus', '?tī'], ['Venusia', '?Ve-nu-si-a', '?nu'], ['ambulat', '?am-bu-lat', '?am'], ['Horātius', '?Ho-rā-ti-us', '?rā'],
        ['senātor', '?se-nā-tor', '?nā'], ['tabula', '?ta-bu-la', '?ta']]),
      sort('Куда падает ударение', 'Разложите слова по тому, на какой слог падает ударение.', ['на предпоследний', 'на третий от конца'], [
        'puella, culīna, Rōmānus, capella, fenestra, amīcus, labōrat, senātor, Horātius, Augustus, Catullus, Minerva, Neptūnus, Maecēnās', 'oppidum, dominus, Venusia, fēmina, Italia, ambulat, iterum, tabula, Cicerō, Vergilius, Ovidius, Rōmulus, Brundisium, subitō']),
      d('Ударный слог', 18, 'acc'),
      d('Долгота и ударение', 10, 'sy st'),
      rule('Прочитайте вслух: крылатые слова', `
        Читайте каждую строку вслух несколько раз. Значение слов пока не важно: следите за тем, чтобы *c* звучало как [к], *v* как [w], *ae* как [ай], а ударение стояло по закону предпоследнего слога. *Carpe* и *Caesar* звучат «карпе» и «кайсар».
        > Vēnī, vīdī, vīcī. = Пришёл, увидел, победил. Так Юлий Цезарь сообщил в Рим о победе при Зеле, 47 год до н. э. (Светоний)
        > Ālea iacta est. = Жребий брошен. Слова Цезаря при переходе Рубикона, 49 год до н. э. (Светоний)
        > Ō tempora! Ō mōrēs! = О времена! О нравы! Цицерон, первая речь против Катилины
        > Carpe diem. = Лови день. Гораций, «Оды» I, 11
        > Senātus populusque Rōmānus. = Сенат и народ римский: SPQR на знамёнах, монетах и до сих пор на крышках люков Рима
        > Avē, imperātor, moritūrī tē salūtant. = Здравствуй, император, идущие на смерть приветствуют тебя. Светоний, «Божественный Клавдий» 21
        > Gutta cavat lapidem. = Капля долбит камень. Овидий, «Письма с Понта» IV, 10, 5
        > Per aspera ad astra. = Через тернии к звёздам. Пословица, восходит к Сенеке
        > Exēgī monumentum aere perennius. = Я воздвиг памятник прочнее меди. Гораций, «Оды» III, 30: этим стихотворением кончается наш курс`),
    ] },
    { t: 'Кто где', note: 'es:tr 10, big1:tr 8, au1:tr 4, nt1 8', s: [
      w(`puer = Мальчик ;  ; мужской род; фр. puéril «ребяческий»
        puella = Девочка ;  ; женский род
        pater = Отец ;  ; мужской род; фр. père
        māter = Мать ;  ; женский род; фр. mère
        fīlius = Сын ;  ; мужской род; фр. fils
        fīlia = Дочь ;  ; женский род; фр. fille
        servus = Раб ;  ; мужской род; фр. serf «крепостной», servir «служить»
        fēmina = Женщина ;  ; женский род; фр. femme`, 'Слова карточками: семья и дом'),
      w(`vīlla = Усадьба, загородный дом ;  ; женский род; фр. ville «город»: усадьбы со временем разрослись в деревни и города
        hortus = Сад ;  ; мужской род; фр. horticulture «садоводство»
        culīna = Кухня ;  ; женский род; фр. cuisine
        oppidum = Городок ;  ; средний род
        capella = Коза ;  ; женский род; уменьшительное от capra «коза», отсюда фр. chèvre
        nūtrīx = Кормилица, няня ;  ; женский род; фр. nourrice
        est = Есть, является; находится ;  ; фр. est
        sunt = Есть, находятся (их много) ;  ; фр. sont
        in = В, на (где?) ; in hortō, in culīnā ; фр. en
        nōn = Не ;  ; фр. non
        et = И ;  ; фр. et
        sed = Но
        ubi = Где ;  ; фр. où
        quis = Кто ;  ; фр. qui
        ecce = Вот
        ibi = Там ; Ibi est capella.
        salvē = Здравствуй ;  ; фр. salut
        valē = Прощай, до свидания ;  ; буквально «будь здоров»
        quid agis = Как дела? ; Salvē! Quid agis? ; фраза целиком, буквально «что делаешь?»
        bene = Хорошо ;  ; фр. bien
        ita = Да; так
        minimē = Нет, вовсе нет`, 'Слова карточками: где и кто'),
      w(`magnus = Большой ;  ; фр. magnifique «великолепный»
        parvus = Маленький
        bonus = Хороший ;  ; фр. bon
        fessus = Усталый
        Rōmānus = Римский; римлянин ;  ; фр. romain
        lībertīnus = Вольноотпущенник ;  ; бывший раб
        semper = Всегда
        via = Дорога, путь ;  ; женский род; фр. voie, voyage «путешествие»
        aqua = Вода ;  ; женский род; фр. eau, aquarelle «акварель»
        terra = Земля ;  ; женский род; фр. terre
        vīta = Жизнь ;  ; женский род; фр. vie, vital «жизненный»`, 'Слова карточками: какой, дорога, вода, жизнь'),
      rule('Именительный падеж. Связка esse', `
        Латынь — язык флективный: отношения слов в предложении выражаются окончаниями, а не порядком слов и не предлогами. Как и в русском, у имени три рода (мужской, женский, средний), два числа и шесть падежей: *nominātīvus* (именительный), *genetīvus* (родительный), *datīvus* (дательный), *accūsātīvus* (винительный), *ablātīvus* (отложительный, вбирающий значения русского творительного и предложного) и *vocātīvus* (звательный).
        # Nominativus
        Именительный падеж называет подлежащее и именную часть сказуемого:
        > Quīntus est puer. = Квинт — мальчик.
        > Pullia est nūtrīx. = Пуллия — кормилица.
        По окончанию именительного падежа слово уже подсказывает свой род: *-a* обычно у слов женского рода (*puella*, *culīna*), *-us* у мужского (*hortus*, *servus*), *-um* у среднего (*oppidum*). Прилагательное согласуется с существительным в роде: *puer parvus*, *vīlla parva*, *oppidum parvum*; подробно об этом тема 4. Есть и исключения, и слова на другие окончания (*puer*, *pater*, *nūtrīx*): их род запоминается вместе со словом, поэтому он указан на карточке.
        # Артикля нет
        Латынь обходится без артикля: *puella* значит и «девочка», и «эта девочка», как в русском. Французский артикль вырос из латинского указательного местоимения *ille* «тот»: *illa puella* → la fille. В латыни Горация до этого ещё далеко.
        # Связка est, sunt
        Глагол *esse* «быть» в настоящем времени, в отличие от русского, не опускается: *Quīntus est puer*, а не *Quīntus puer*. Он же значит «находиться» и «существовать»: *In hortō est capella* «В саду (есть) коза». При двух и более подлежащих стоит форма множественного числа *sunt*: *Pater et fīlius in hortō sunt*.
        Отрицание *nōn* ставится перед тем словом, которое отрицается, чаще всего перед глаголом: *Dāvus nōn est in culīnā*. Вопрос со словами *quis* «кто» и *ubi* «где» строится без всякой перестановки: *Ubi est Dāvus?*
        Сочетания *in vīllā* «в усадьбе», *in hortō* «в саду» пока запоминайте целиком: это не именительный падеж, а аблатив места, о нём тема 5.
        ! Французский
        ! *est* и *sunt* живут во французском почти без изменений: est, sont. Даже орфография *est* сохранила латинское *s*, которое не произносится с XIII века.`),
      d('Есть, где, кто', 16, 'es:gap,fix,tr,ord,ear'),
      sort('Какого рода', 'Разложите слова по родам. Род у слов на -a и -us подсказывает окончание, у остальных его надо помнить.', ['мужской', 'женский', 'средний'], [
        'puer, pater, fīlius, servus, hortus, lībertīnus', 'puella, māter, fīlia, fēmina, vīlla, culīna, capella, nūtrīx, via, aqua, terra, vīta', 'oppidum']),
      tab('Кто где', 'Напишите по-латыни, кто где находится.', ['Кто', 'Где', 'По-латыни'], [
        ['Квинт', 'в саду', '?Quīntus in hortō est'], ['Пуллия', 'на кухне', '?Pullia in culīnā est'], ['отец', 'в городке', '?Pater in oppidō est'],
        ['Пуллия и Дав', 'в усадьбе', '?Pullia et Dāvus in vīllā sunt'], ['коза', 'не на кухне', '?Capella nōn est in culīnā'], ['сын и дочь', 'в саду', '?Fīlius et fīlia in hortō sunt'],
        ['вода', 'на кухне', '?Aqua in culīnā est'], ['мать и дочь', 'не в городке', '?Māter et fīlia nōn sunt in oppidō'], ['дорога', 'там', '?Via ibi est'], ['кормилица', 'в усадьбе', '?Nūtrīx in vīllā est']]),
      d('Слова в деле', 22, 'w1a w1b w1f m1'),
      cloze('Кто где в усадьбе', 'Вечер, вся семья дома, кроме отца. Впишите пропущенные слова: в скобках подсказка.', `
        Pater in oppidō {est:есть}. Quīntus et Pullia in vīllā {sunt:есть}. Dāvus {nōn:не} est in culīnā. {Ubi:где} est Dāvus? Dāvus in hortō est, {sed:но} fessus est. {Quis:кто} est in culīnā? Pullia in culīnā est. Vīlla parva est, sed {bona:хорошая}. {Ecce:вот} capella {et:и} puer!
        Ubi est {aqua:вода}? Aqua {ibi:там} est, in culīnā. {Via:дорога} nōn magna est, sed bona. Vīlla nōn est in {oppidō:в городке}, et {terra:земля} bona est. Fēmina in hortō {est:есть}: {nūtrīx:кормилица} est.
        Ecce pater in vīllā! «Salvē, Pullia! {Quid agis:как дела}?» — «{Bene:хорошо}!» — «Et ubi est Dāvus?» — «Dāvus {semper:всегда} fessus est!» — «{Valē:прощай}, vīta {bona:хорошая}!»`),
      dlg('Диалог: отец вернулся из городка', `
        Flaccus: Salvē, Pullia! Ubi est Quīntus?
        —: Здравствуй! Квинт в саду. = Salvē! Quīntus in hortō est
        Flaccus: Et ubi est Dāvus? In hortō?
        —: Нет, Дава нет в саду. Дав на кухне. = Minimē, Dāvus nōn est in hortō. Dāvus in culīnā est // Minimē, Dāvus in hortō nōn est. Dāvus in culīnā est
        Flaccus: In culīnā? Dāvus fessus est?
        —: Да, Дав всегда устал. = Ita, Dāvus semper fessus est // Ita, semper fessus est
        Flaccus: Et capella? Ubi est capella?
        —: Вот коза! Коза в саду. = Ecce capella! Capella in hortō est
        Flaccus: Bona capella! Et aqua? Aqua in culīnā est?
        —: Нет, воды на кухне нет: вода там, в саду. = Minimē, aqua nōn est in culīnā: aqua ibi est, in hortō // Minimē, aqua in culīnā nōn est: aqua ibi est, in hortō
        Flaccus: Quis est in viā? Fīlius?
        —: Да, это сын. Квинт не устал: Квинт всегда хороший мальчик. = Ita, fīlius est. Quīntus nōn est fessus: Quīntus semper puer bonus est // Ita, fīlius. Quīntus fessus nōn est: Quīntus semper bonus puer est
        Flaccus: Bene! Quid agis, Pullia?
        —: Хорошо! Жизнь в усадьбе хорошая. = Bene! Vīta in vīllā bona est
        Flaccus: Valē, Pullia!
        —: Прощай! = Valē!`),
      d('По картинке: кто где', 12, 'pk1 pk1f'),
      d('Длинные фразы', 10, 'big1:tr'),
      R1,
      qs('Вопросы к главе', R1, `
        Где находится Венузия? => в Апулии | в Риме | на Сицилии
        Что есть в саду, кроме Квинта? => коза | кухня | кормилица
        Кто отец Квинта по положению? => вольноотпущенник, бывший раб | знатный римлянин | раб
        Ubi est Venusia? Ответьте по-латыни. => in Āpūliā // Venusia in Āpūliā est
        Quis est nūtrīx? Ответьте по-латыни. => Pullia // Pullia est nūtrīx // Pullia nūtrīx est
        Ubi est pater? Ответьте по-латыни. => in oppidō // pater in oppidō est
        Ubi est Dāvus? Ответьте по-латыни. => in hortō // Dāvus in hortō est // sub arbore // Dāvus in hortō est, sub arbore
        Каким рабом выглядит Дав? => ленивым: он всегда устал | строгим | очень хорошим`),
      d('Латынь римлян', 12, 'au1:tr au1t'),
      culture('Венузия', `
        Квинт Гораций Флакк родился 8 декабря 65 года до н. э. в Венузии, на границе Апулии и Лукании, в той части Италии, которую на карте видно как подъём «сапога». Город был римской колонией: в 291 году до н. э., после войн с самнитами, сюда вывели около двадцати тысяч поселенцев, чтобы держать в руках горную область. Через Венузию прошла *Via Appia*, главная дорога из Рима на юг, к портам Брундизия и к Греции.
        Сам Гораций шутил, что не знает, апулиец он или луканец: колонисты Венузии пахали землю по обе стороны границы.
        > Lūcānus an Āppulus anceps = луканец или апулиец, не разберёшь (Сатиры II, 1, 34)
        Сегодня это город Веноза в Базиликате. Там показывают «дом Горация», хотя на деле это остатки римских терм, и стоит памятник поэту. Имена Флакка, Пуллии и Дава в нашем рассказе взяты из жизни и стихов Горация; подробности домашней жизни мы додумали, но так, чтобы они не спорили с тем, что о нём известно.`),
    ] },
    { t: 'Кто что делает', note: 'v:tr 7, fo:tr 5, big2:tr 8, au2:tr 4, nt2 6', s: [
      w(`labōrat = Работает ;  ; фр. labourer «пахать»
        dormit = Спит ;  ; фр. dormir
        sedet = Сидит
        cantat = Поёт ;  ; фр. chanter
        clāmat = Кричит ;  ; фр. réclamer «требовать», proclamer «провозглашать»
        rīdet = Смеётся ;  ; фр. rire
        currit = Бежит ;  ; фр. courir
        venit = Приходит ;  ; фр. venir
        ambulat = Гуляет, ходит ;  ; фр. ambulance «скорая помощь»: когда-то передвижной госпиталь, шедший за армией
        cēnat = Ужинает
        hodiē = Сегодня ;  ; фр. aujourd'hui
        mox = Скоро
        subitō = Вдруг ;  ; фр. subit «внезапный»
        iterum = Снова
        emit = Покупает
        vendit = Продаёт ;  ; фр. vendre
        forum = Площадь, рынок ; in forō ; средний род; центр каждого римского города
        taberna = Лавка ; in tabernā ; женский род; фр. taverne «трактир»
        mercātor = Торговец ;  ; мужской род; фр. mercantile «торгашеский»
        pānis = Хлеб ;  ; мужской род; фр. pain
        vīnum = Вино ;  ; средний род; фр. vin
        piscis = Рыба ;  ; мужской род; фр. poisson
        pōmum = Плод, яблоко ;  ; средний род; фр. pomme
        pretium = Цена ;  ; средний род; фр. prix
        cārus = Дорогой ;  ; фр. cher
        vīlis = Дешёвый ;  ; фр. vil «низкий, подлый»: дешёвое стало презренным
        quantī cōnstat = Сколько стоит? ; Quantī cōnstat piscis? ; фраза целиком`, 'Слова карточками: что делают и на рынке'),
      rule('Глагол: третье лицо настоящего времени', `
        Латинская глагольная форма собирается из основы и личного окончания. Окончание *-t* обозначает третье лицо единственного числа: «он, она, оно». Отдельное местоимение-подлежащее не нужно, лицо уже выражено окончанием: *labōrat* «(он, она) работает».
        > Pullia labōrat. = Пуллия работает.
        > Dormit. = Он спит. Она спит.
        # Основы
        Перед окончанием стоит основа, и по её последнему звуку глаголы делятся на четыре спряжения: *labōra-t* (основа на *-ā-*), *sede-t* (на *-ē-*), *curr-i-t* (на согласный с соединительным гласным), *dormi-t* (на *-ī-*). Пока читайте эти формы как готовые слова; систему спряжений разберём в теме 3.
        # Время и вид
        Латинский презенс обозначает и действие вообще, и действие, которое происходит сейчас: *Pullia labōrat* «Пуллия работает» и «Пуллия сейчас работает». Различать «работает» и «is working», как в английском, латынь не умеет и не нуждается.
        # Порядок слов
        Обычный порядок латинской прозы: подлежащее в начале, глагол в конце, всё остальное между ними: *Dāvus sub arbore dormit*. Но порядок свободен, потому что смысл держится на окончаниях: перестановка меняет только то, что выделено. *Dormit Dāvus* скорее «Спит-то Дав». В переводах на латынь курс принимает любой порядок верных слов.
        ! Французский
        ! В современном французском латинское *-t* третьего лица выпало из произношения и местами из письма: *cantat* → il chante. Но в *est-il*, *dit-il*, *fait-il* (из *est*, *dīcit*, *facit*) оно слышно до сих пор. По их образцу -t- стали вставлять и туда, где оно давно исчезло: *a-t-il*, *chante-t-il*.`),
      d('Что делают', 18, 'v:gap,fix,tr,ord,ear fo:gap,tr,fix'),
      tab('Кто что делает', 'Составьте фразу по-латыни.', ['Кто', 'Где', 'Что делает', 'По-латыни'], [
        ['Пуллия', 'на кухне', 'работает', '?Pullia in culīnā labōrat'], ['Дав', 'в саду', 'спит', '?Dāvus in hortō dormit'], ['отец', 'в городке', 'гуляет', '?Pater in oppidō ambulat'],
        ['дочь', 'в усадьбе', 'поёт', '?Fīlia in vīllā cantat'], ['коза', 'в саду', 'бегает', '?Capella in hortō currit'], ['мальчик', 'на кухне', 'ужинает', '?Puer in culīnā cēnat'],
        ['торговец', 'на рынке', 'продаёт', '?Mercātor in forō vendit'], ['Пуллия', 'в лавке', 'делает покупки', '?Pullia in tabernā emit'], ['Квинт', 'на дороге', 'бежит', '?Quīntus in viā currit'], ['торговец', 'в лавке', 'спит', '?Mercātor in tabernā dormit']]),
      cloze('Вечер в усадьбе', 'Впишите глаголы в нужной форме: в скобках перевод.', `
        Pater in oppidō {ambulat:гуляет}. Fīlia in hortō {sedet:сидит} et {cantat:поёт}. Māter in culīnā {cēnat:ужинает}. Subitō capella {currit:бежит} et {clāmat:кричит}. Servus nōn {labōrat:работает}; servus {iterum:снова} {dormit:спит}. Puer {rīdet:смеётся}.
        {Hodiē:сегодня} Pullia et Quīntus in {forō:на рынке} sunt. Forum magnum est, et {mercātor:торговец} clāmat: «Pānis bonus! {Piscis:рыба} magnus!» Pullia {emit:покупает}, mercātor {vendit:продаёт}.
        «{Quantī cōnstat:сколько стоит} vīnum?» — «Vīnum {cārum:дорогое} est, sed {pānis:хлеб} vīlis est.» Quīntus in {tabernā:в лавке} sedet et {rīdet:смеётся}: {pōmum:яблоко} bonum est. {Mox:скоро} Pullia et Quīntus in vīllā sunt.`),
      d('Слова в деле', 22, 'w2a w2b w2f m2 p'),
      dlg('Диалог: как прошёл день', `
        Flaccus: Salvē, Pullia! Ubi est Quīntus?
        —: Квинт в саду: сидит и поёт. = Quīntus in hortō est: sedet et cantat // Quīntus in hortō sedet et cantat
        Flaccus: Et Dāvus? Dāvus hodiē labōrat?
        —: Нет, Дав не работает: Дав снова спит. = Minimē, Dāvus nōn labōrat: Dāvus iterum dormit // Minimē, Dāvus hodiē nōn labōrat: iterum dormit
        Flaccus: Iterum! Et capella?
        —: Коза бегает по саду и кричит. = Capella in hortō currit et clāmat
        Flaccus: Capella clāmat, Dāvus dormit… ecce vīlla Rōmāna!`),
      dlg('Диалог: на рынке в Венузии. Вы — Пуллия, торговец расхваливает рыбу', `
        Mercātor: Salvē, fēmina! Ecce pānis bonus! Ecce piscis magnus!
        —: Здравствуй! Сколько стоит рыба? = Salvē! Quantī cōnstat piscis? // Salvē! Piscis quantī cōnstat?
        Mercātor: Piscis? Pretium parvum est!
        —: Цена не маленькая: рыба дорогая! = Pretium nōn parvum est: piscis cārus est // Pretium parvum nōn est: piscis cārus est
        Mercātor: Minimē! Piscis bonus est, et nōn cārus.
        —: А хлеб? Хлеб хороший? = Et pānis? Pānis bonus est? // Et pānis? Bonus est pānis?
        Mercātor: Ita! Pānis bonus et vīlis est.
        —: Хорошо! А где Квинт? = Bene! Et ubi est Quīntus? // Bene! Ubi est Quīntus?
        Mercātor: Puer? Ecce puer: in tabernā sedet!
        —: Квинт! Сын не работает, а сидит в лавке! = Quīntus! Fīlius nōn labōrat, sed in tabernā sedet // Quīntus! Fīlius nōn labōrat: in tabernā sedet
        Mercātor: Puer bonus est. Valē, fēmina!
        —: Прощай, торговец! = Valē, mercātor! // Valē!`),
      d('По картинке: отец пришёл', 12, 'pk2 pk2f'),
      d('Длинные фразы', 10, 'big2:tr'),
      R1b,
      qs('Вопросы к главе', R1b, `
        Кто работает в городке? => отец | Дав | Пуллия
        Что делает Пуллия на кухне? => готовит ужин | спит | поёт
        Куда вбегает коза? => в кухню | в городок | под дерево
        Почему Пуллия не отвечает на смех Квинта? => она сердита | она спит | её нет дома
        Ubi labōrat pater? Ответьте по-латыни. => in oppidō // pater in oppidō labōrat
        Quis in hortō cantat? Ответьте по-латыни. => Quīntus // Quīntus cantat // Quīntus in hortō cantat
        Quis sub arbore dormit? Ответьте по-латыни. => Dāvus // Dāvus dormit // Dāvus sub arbore dormit
        Почему отец смеётся? => Дав делает вид, что всегда работает | коза поёт | Квинт упал`),
      d('Латынь римлян', 12, 'au2:tr au2t'),
      { ...free('Опишите картинку', 'Посмотрите на картинку и опишите по-латыни, что происходит: кто где и что делает. Пять-шесть коротких фраз, глагол в конце.', 'Pullia in culīnā est. Pullia nōn rīdet: Pullia clāmat. Capella in culīnā est; capella currit. Quīntus nōn in culīnā est: Quīntus rīdet. Dāvus in hortō dormit; Dāvus nōn labōrat.'), fk: 'freePic' },
      free('Мой дом', 'Опишите по-латыни свой дом и семью: кто где и что делает. Пять-шесть фраз из знакомых слов.', 'Ecce vīlla parva, sed bona. Pater in oppidō labōrat. Māter in culīnā est et cantat. Fīlius in hortō currit et rīdet. Fīlia nōn dormit: fīlia sedet. Servus nōn est in vīllā. Hodiē māter in forō emit: pānis vīlis est, sed vīnum cārum est.'),
      culture('Сын вольноотпущенника', `
        Отец Горация родился рабом. Как он попал в рабство, неизвестно: возможно, в Союзническую войну 91–88 годов до н. э., когда Рим подавлял восставших италиков и брал в плен целые общины. Получив свободу, он стал *lībertīnus*, вольноотпущенником, и взял имя бывшего господина или общины: отсюда родовое имя *Horātius*.
        Вольноотпущенник был римским гражданином, но не полноправным: на высшие должности путь был закрыт, а происхождение помнили. Сын такого отца рождался уже свободным, однако за ним ещё долго тянулось прозвище. Гораций сам пишет о себе в Сатирах: *libertīnō patre nātum* «рождённого от отца-вольноотпущенника» — и повторяет эти слова трижды, с вызовом.
        Флакк служил *coāctor*, сборщиком платежей на аукционах: брал небольшой процент с покупателей и продавцов. Денег хватило на усадьбу и, позднее, на лучшую школу Рима для сына. Гораций никогда не стыдился отца и писал, что, будь у него выбор, другого бы не взял.
        # Форум римского городка
        Работа Флакка шла на форуме: так называлась главная площадь каждого римского города. Вокруг форума стояли храмы, базилика для суда и сделок и ряды *tabernae*, лавок: тесное помещение с широким проёмом на улицу, где днём торговали, а ночью запирали товар деревянными ставнями. Каждый восьмой день, *nūndinae*, крестьяне со всей округи свозили на форум свой товар, и в такой день шли и торги, на которых служил Флакк.
        За мерами и весами следили выборные чиновники, эдилы. В Помпеях на форуме сохранился каменный стол с выемками разного объёма, эталонами мер для зерна и масла: покупатель мог проверить, не обманывает ли торговец.
        Мелкой монетой был медный асс; сестерций стоил четыре асса, серебряный денарий — шестнадцать. На стене помпейской таверны хозяйка Гедона написала прейскурант: за асс вино, за два асса вино получше, за четыре фалернское.
        > Assibus hīc bibitur; dipundium sī dederis, meliōra bibēs; quartum sī dederis, vīna Falerna bibēs = Здесь пьют за асс; дашь два — выпьешь лучшего; дашь четыре — будешь пить фалернское (Помпеи, CIL IV 1679)`),
    ] },
  ],
  test: 'acc sp snd es:fix,tr w1a w1f m1 au1t v:fix,tr fo:tr,fix w2a w2f m2 au2t big1:tr big2:tr',
});

/* картинки: сцена над шагом (по названию шага) и картинки к словам (имя файла = слово без долгот) */
{ const P = { 'Именительный падеж. Связка esse': 'c01-characters', 'Венузия': 'c01-venusia', 'Caput I. Venusia': 'c01-garden', 'Вопросы к главе': null, 'По картинке: кто где': 'c01-garden',
    'Caput I. Venusia (pars altera)': 'c01-goat-kitchen', 'Опишите картинку': 'c01-goat-kitchen', 'По картинке: отец пришёл': 'c01-father-arrives',
    'Диалог: на рынке в Венузии. Вы — Пуллия, торговец расхваливает рыбу': 'c01-market', 'Сын вольноотпущенника': 'c01-auction', 'Прочитайте вслух: крылатые слова': 'c01-roman-voices' };
  K.themes.c01.les.forEach(L => L.s.forEach(st => { if (P[st.t]) st.img = 'assets/la/' + P[st.t] + '.webp'; }));
  K.pics = 'ambulat aqua cantat capella carus cenat clamat culina currit dormit emit femina filia filius forum hortus laborat mater mercator nutrix oppidum panis pater piscis pomum pretium puella puer ridet sedet servus taberna terra vendit venit via vilis villa vinum'.split(' '); }
K.pool = Object.values(K.themes).flatMap(T => T.words.map(x => x[0]));
})();
