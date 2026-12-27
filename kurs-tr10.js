'use strict';
/* Турецкий: отработка правил и добор лексики (26.12.2026). Hanna: «мало лексики, еще меньше упражнений на отработку правила
   (4 задания в упражнении недостаточно, даже в дуолинго больше)». Грузится после kurs-tr9.js и завершает сборку курса.
   R10 — на каждое правило три шага по 15 заданий: формы, в предложении, скажите сами. a формы, e реплика и ответ, b предложения с пропуском,
   c перевод с русского, d переделка фразы. W10 — новые слова занятия и фразы с ними. Прежние короткие упражнения на то же правило вливаются в эти шаги. */
if (window.KURS) (() => {
const K = window.KURS, E = K._.E, B = K._.BANK, TH = K.themes, { norm, at, md8 } = K._t8, NQ = 15;
const R10 = {
  t01: [{e: [[`Ответьте так, как принято по-турецки. Что сказать, подсказано в скобках`, `
    Günaydın, hoş geldiniz! (тоже пожелайте доброго утра и ответьте как гостья) => Günaydın, hoş bulduk! = Доброе утро, рада быть у вас! // Merhaba, hoş bulduk! // Hoş bulduk, günaydın!
    Hoş geldin, Murat! Çay? (ответьте за Мурата как гость и скажите «да, пожалуйста») => Hoş bulduk! Evet, lütfen. = Рад быть у вас! Да, пожалуйста. // Hoş bulduk! Evet, çay, lütfen. // Hoş bulduk! Çay, lütfen. // Hoş bulduk! Evet, teşekkürler. // Hoş bulduk! Lütfen.
    Kahve? (скажите «нет, спасибо» и попросите чай) => Hayır, teşekkürler. Çay, lütfen. = Нет, спасибо. Чай, пожалуйста. // Teşekkürler, hayır. Çay, lütfen. // Hayır, sağ ol. Çay, lütfen. // Hayır, sağ olun. Çay, lütfen.
    Teşekkür ederim! (вы подали гостю чай: «не за что» и «приятного аппетита») => Rica ederim, afiyet olsun! = Не за что, приятного аппетита! // Önemli değil, afiyet olsun!
    Çok yaşa! (вы чихнули, ответьте на «ты») => Sen de gör! = И тебе того же!
    Pardon, çok geç oldu… (гость пришёл ночью: «ничего страшного, прошу») => Önemli değil, buyurun! = Ничего страшного, прошу!
    Hoşça kal! Görüşürüz! (вы остаётесь дома, ответьте на обе реплики) => Güle güle! Görüşürüz! = Пока! Увидимся! // Güle güle! Görüşmek üzere!
    İyi geceler, dede! (ответьте за дедушку, внука зовут Али) => İyi geceler, Ali! = Спокойной ночи, Али!
    Affedersiniz! (прохожий задел вас сумкой: успокойте его, ничего страшного) => Önemli değil. = Ничего страшного.
    Buyurun, kahve. Afiyet olsun! (поблагодарите) => Teşekkür ederim! = Спасибо! // Teşekkürler! // Sağ ol! // Sağ olun!
    Günaydın! Çay, kahve? (тоже пожелайте доброго утра и попросите кофе) => Günaydın! Kahve, lütfen. = Доброе утро! Кофе, пожалуйста. // Merhaba! Kahve, lütfen.
    Tebrikler, Elif! (ответьте за Элиф: поблагодарите Мурата, с ним она на «ты») => Sağ ol, Murat! = Спасибо, Мурат! // Teşekkürler, Murat! // Teşekkür ederim, Murat!
    Selam! (друг пришёл к вам в гости: поздоровайтесь и скажите «добро пожаловать») => Selam! Hoş geldin! = Привет! Добро пожаловать!
    İyi yolculuklar! (вы уезжаете: поблагодарите и скажите «пока») => Teşekkürler, hoşça kal! = Спасибо, пока! // Teşekkürler, hoşça kalın! // Sağ ol, hoşça kal! // Sağ olun, hoşça kalın! // Teşekkürler, görüşürüz! // Teşekkürler, görüşmek üzere!
    Görüşmek üzere! (ответьте одним словом: «увидимся») => Görüşürüz! = Увидимся!
    Pardon! (сосед пролил ваш кофе: скажите, что ничего страшного, и предложите чай) => Önemli değil. Çay? = Ничего страшного. Чаю? // Önemli değil. Buyurun, çay.
    Hadi, yatağa! (дедушка отправляет вас спать, попрощайтесь с ним на ночь) => İyi geceler, dede! = Спокойной ночи, дедушка! // İyi geceler!
    Martı Pansiyon, buyurun! (вы звоните в пансион вечером, поздоровайтесь) => İyi akşamlar! = Добрый вечер! // Merhaba!`], [`Что вы скажете в этом случае?`, `
    Днём вы купили хлеб и выходите из магазина. Попрощайтесь: пожелайте продавцу хорошего дня. => İyi günler! = Хорошего дня!
    Подруга идёт на важный экзамен. Пожелайте ей удачи. => Bol şanslar! = Удачи! // Bol şans! // İyi şanslar! // Başarılar!
    Коллега уезжает в отпуск, такси уже у двери. Пожелайте хорошей дороги. => İyi yolculuklar! = Счастливого пути!
    Соседский мальчик с рюкзаком бежит в школу. Что ему желают перед уроками? => İyi dersler! = Удачных занятий!
    Подруга выиграла дело в суде. Поздравьте её. => Tebrikler! = Поздравляю! // Tebrik ederim!
    Ребёнок рядом с вами чихнул. => Çok yaşa! = Будь здоров!
    Администратор отеля говорит по телефону, а у вас срочный вопрос. Привлеките его внимание. => Affedersiniz! = Извините! // Pardon!
    Гости сели за стол и берутся за ложки. Что вы им пожелаете? => Afiyet olsun! = Приятного аппетита!
    Ночь, вы только сейчас приехали в пансион. Извинитесь и скажите, что уже очень поздно. => Pardon, çok geç oldu. = Извините, уже очень поздно. // Affedersiniz, çok geç oldu. // Üzgünüm, çok geç oldu.
    Половина двенадцатого ночи. Вы забираете ключ и поднимаетесь в номер. Попрощайтесь с хозяйкой. => İyi geceler! = Спокойной ночи!
    Знакомый рассказал вам плохую новость. Скажите, что вам жаль. => Üzgünüm. = Мне жаль. // Çok üzgünüm.
    Время десять вечера, а внук всё ещё играет. Отправьте его спать. => Hadi, yatağa! = Ну-ка, в кровать!
    Вы ставите перед гостем чашку кофе и говорите ему «прошу». => Buyurun! = Прошу! // Buyurun, kahve! // Buyurun, kahveniz!
    Вы уходите из гостей, хозяйка остаётся. Попрощайтесь и скажите «увидимся». => Hoşça kal, görüşürüz! = Пока, увидимся! // Görüşürüz, hoşça kal! // Hoşça kalın, görüşürüz! // Görüşürüz, hoşça kalın! // Hoşça kal, görüşmek üzere! // Hoşça kalın, görüşmek üzere!`]],
    b: [[``, `
    {Günaydın|İyi geceler|Güle güle:утро}, hoş geldiniz! Buyurun, kahve. = Доброе утро, добро пожаловать! Прошу, кофе. (на «вы»)
    {İyi akşamlar|İyi geceler|Günaydın:вечер, вы входите}! Pardon, çok geç oldu. = Добрый вечер! Извините, уже очень поздно.
    Hoş {bulduk|geldiniz|kal:вы гость}! İyi günler! = Рады быть у вас! Добрый день!
    Hoş {geldiniz|bulduk|geldin:вы хозяйка, гостей двое}! Buyurun, çay! = Добро пожаловать! Прошу, чай! (гостей двое)
    Selam, Elif! Hoş {geldin|bulduk|geldiniz:вы хозяйка, на «ты»}! = Привет, Элиф! Добро пожаловать! (на «ты»)
    {Hoşça kal|Güle güle|Hoş geldin:вы уходите}, Ayşe! Görüşürüz! = Пока, Айше! Увидимся! (вы уходите)
    {Güle güle|Hoşça kal|Hoş bulduk:вы остаётесь}, Ali! İyi dersler! = Пока, Али! Удачных занятий! (вы остаётесь)
    Murat: Teşekkürler! Nermin: {Rica ederim|Hoş bulduk|İyi geceler:ответ на «спасибо»}! = Мурат: Спасибо! Нермин: Не за что!
    Ali: {Çok yaşa|Afiyet olsun|Rica ederim:Мурат чихнул}! Murat: Sen de gör! = Али: Будь здоров! Мурат: И тебе того же!
    Sağ ol, sen de {gör|ol|kal:ответ чихнувшего}! = Спасибо, и тебе того же! // Teşekkürler, sen de gör!
    {İyi yolculuklar|İyi dersler|İyi geceler:друг уезжает}, Murat! Görüşmek üzere! = Счастливого пути, Мурат! До встречи!
    Buyurun, çay. {Afiyet olsun|Rica ederim|Bol şanslar:вы угощаете}! = Прошу, чай. Приятного аппетита!
    {Affedersiniz|Rica ederim|Tebrikler:вы зовёте официанта}, çay, lütfen! = Извините, чай, пожалуйста!
    Çay? {Hayır|Evet|Buyurun:вы отказываетесь}, teşekkürler. Kahve, lütfen. = Чай? Нет, спасибо. Кофе, пожалуйста. // Çay? Hayır, sağ ol. Kahve, lütfen. // Çay? Hayır, sağ olun. Kahve, lütfen.
    Pardon! {Önemli değil|Hoş bulduk|Tebrikler:ответ на извинение}, buyurun. = Извините! Ничего страшного, прошу.
    {Tebrikler|Üzgünüm|Pardon:у Айше радость}, Ayşe! Kahve? = Поздравляю, Айше! Кофе?
    İyi {akşamlar|günler|dersler:вечер, звонок в пансион}, Martı Pansiyon, buyurun! = Добрый вечер, пансион «Martı», слушаю вас! (дословно «прошу»)
    İyi {günler|geceler|yolculuklar:день, вы выходите из магазина}, teşekkürler! = Хорошего дня, спасибо! // İyi günler, sağ ol! // İyi günler, sağ olun!
    Hoş bulduk, teşekkür {ederim|olsun|gör:благодарю}! = Рада быть у вас, благодарю!
    Sağ {ol|kal|gör:спасибо на «ты»}, dede! İyi geceler! = Спасибо, дедушка! Спокойной ночи! // Teşekkürler, dede! İyi geceler!
    Çay, {lütfen|sağ ol|buyurun:вы заказываете}. Teşekkürler! = Чай, пожалуйста. Спасибо! // Çay, lütfen. Sağ ol! // Çay, lütfen. Sağ olun!
    {Görüşürüz|Hoş bulduk|Hoş geldin:прощаетесь до завтра}, Elif! İyi akşamlar! = Увидимся, Элиф! Хорошего вечера!
    Affedersiniz, çok geç {oldu|olsun|ol:уже поздно}! = Простите, уже очень поздно!`]],
    c: [[``, `
    Günaydın, dede! Kahve? = Доброе утро, дедушка! Кофе?
    Hoş geldin, Murat! Kahve? = Добро пожаловать, Мурат! Кофе? (на «ты»)
    Tebrikler, dede! Bol şanslar! = Поздравляю, дедушка! Удачи!
    İyi günler! Çay, lütfen. = Добрый день! Чай, пожалуйста.
    Hayır, teşekkürler. İyi günler! = Нет, спасибо. Хорошего дня! // Hayır, sağ ol. İyi günler! // Hayır, sağ olun. İyi günler!
    Merhaba, hoş geldiniz! Buyurun! = Здравствуйте, добро пожаловать! Прошу! (на «вы»)
    Hoş bulduk! Evet, çay, lütfen. = Рада быть у вас! Да, чай, пожалуйста.
    İyi akşamlar, buyurun! Çay, kahve? = Добрый вечер, прошу! Чай, кофе?
    Çok yaşa, Ali! Çay? = Будь здоров, Али! Чаю?
    Teşekkürler, Murat! İyi yolculuklar! = Спасибо, Мурат! Счастливого пути! // Sağ ol, Murat! İyi yolculuklar!
    Pardon, iyi akşamlar! Martı Pansiyon? = Извините, добрый вечер! Пансион «Martı»? // Pardon, iyi akşamlar! Martı Pansiyonu? // Pardon, iyi akşamlar! Pansiyon Martı?
    Bol şanslar, Elif! Görüşürüz! = Удачи, Элиф! Увидимся! // Bol şans, Elif! Görüşürüz!
    Önemli değil! Buyurun, çay! = Ничего страшного! Прошу, чай!
    Günaydın! Evet, kahve, lütfen. = Доброе утро! Да, кофе, пожалуйста.
    Selam, Ayşe! Hoş bulduk! = Привет, Айше! Рада быть у вас!
    Üzgünüm, Ayşe. İyi geceler. = Мне жаль, Айше. Спокойной ночи.
    Güle güle, Murat! İyi yolculuklar! = Пока, Мурат! Счастливого пути! (вы остаётесь)
    Hoşça kal, dede! Görüşmek üzere! = Пока, дедушка! До встречи! (вы уходите)
    Ali, çok geç oldu! Hadi, yatağa! = Али, уже очень поздно! Ну-ка, в кровать!
    Hoş bulduk! Pardon, çok geç oldu. = Рада быть у вас! Извините, уже очень поздно. // Hoş bulduk! Üzgünüm, çok geç oldu.
    Teşekkür ederim, görüşmek üzere, iyi akşamlar! = Благодарю, до встречи, хорошего вечера!
    Hayır, çay, lütfen. Teşekkür ederim. = Нет, чай, пожалуйста. Благодарю.`]],
    d: [[`Перестройте реплику, подсказка в скобках`, `
    İyi akşamlar, Ali! Çay? (теперь утро) => Günaydın, Ali! Çay? = Доброе утро, Али! Чаю?
    İyi günler! Çay, lütfen. (теперь вечер) => İyi akşamlar! Çay, lütfen. = Добрый вечер! Чай, пожалуйста.
    Günaydın, hoş bulduk! (теперь вечер) => İyi akşamlar, hoş bulduk! = Добрый вечер, рады быть у вас!
    İyi akşamlar, Ayşe! (вы идёте спать) => İyi geceler, Ayşe! = Спокойной ночи, Айше!
    Günaydın, hoş geldiniz! (теперь день) => İyi günler, hoş geldiniz! = Добрый день, добро пожаловать!
    Hoşça kal, Elif! Bol şanslar! (теперь уходит Элиф) => Güle güle, Elif! Bol şanslar! = Пока, Элиф! Удачи!
    Görüşürüz, dede! Hoşça kal! (теперь уходит дедушка) => Görüşürüz, dede! Güle güle! = Увидимся, дедушка! Пока!
    Güle güle, Murat! Görüşmek üzere! (теперь уходите вы) => Hoşça kal, Murat! Görüşmek üzere! = Пока, Мурат! До встречи!
    Güle güle, teşekkür ederim! (теперь уходите вы) => Hoşça kal, teşekkür ederim! = Пока, благодарю!
    Selam! Hoş geldin! (гостей двое) => Selam! Hoş geldiniz! = Привет! Добро пожаловать! // Merhaba! Hoş geldiniz!
    Hoş geldiniz! Çay, kahve? (гость один, друг, на «ты») => Hoş geldin! Çay, kahve? = Добро пожаловать! Чай, кофе?
    İyi günler, hoş geldiniz! (теперь гостья вы) => İyi günler, hoş bulduk! = Добрый день, рада быть у вас!
    Hoş bulduk, dede! (теперь дедушка пришёл к вам, вы с ним на «ты») => Hoş geldin, dede! = Добро пожаловать, дедушка!
    Evet, lütfen. (откажитесь и поблагодарите) => Hayır, teşekkürler. = Нет, спасибо. // Hayır, sağ ol. // Hayır, sağ olun. // Teşekkürler, hayır.
    Buyurun, çay. (теперь вы просите чай) => Çay, lütfen. = Чай, пожалуйста. // Lütfen, çay.
    Teşekkür ederim! (то же другу на «ты», двумя короткими словами) => Sağ ol! = Спасибо!`]]}, {a: [[`Имя, фамилия или «родом из»: поставьте слово в форму нужного лица`, `
    ad, ben => adım = моё имя // benim adım
    ad, sen => adın = твоё имя // senin adın
    ad, siz => adınız = ваше имя // sizin adınız
    ad, o => adı = его имя, её имя // onun adı
    soyadı, ben => soyadım = моя фамилия // benim soyadım
    soyadı, sen => soyadın = твоя фамилия // senin soyadın
    soyadı, siz => soyadınız = ваша фамилия // sizin soyadınız
    İstanbul, ben => İstanbulluyum = я из Стамбула
    İstanbul, sen => İstanbullusun = ты из Стамбула
    Ankara, ben => Ankaralıyım = я из Анкары
    Ankara, siz => Ankaralısınız = вы из Анкары
    Ankara, o => Ankaralı // o Ankaralı = он из Анкары, она из Анкары
    İzmir, ben => İzmirliyim = я из Измира
    İzmir, sen => İzmirlisin = ты из Измира
    Minsk, o => Minskli // o Minskli = он из Минска, она из Минска
    Minsk, siz => Minsklisiniz = вы из Минска
    Antalya, sen => Antalyalısın = ты из Антальи
    Antalya, o => Antalyalı // o Antalyalı = он из Антальи, она из Антальи
    Belarus, siz => Belaruslusunuz = вы из Беларуси
    Belarus, sen => Belaruslusun = ты из Беларуси
    Türkiye, ben => Türkiyeliyim = я из Турции
    Türkiye, siz => Türkiyelisiniz = вы из Турции`]],
    b: [[``, `
    Günaydın! Benim {adım|adın|adı:ad} Olga. = Доброе утро! Меня зовут Ольга.
    Merhaba, abi! Senin {adın|adım|adınız:ad} ne? = Здравствуй, аби! Как тебя зовут?
    Affedersiniz, sizin {adınız|adın|adım:ad} ne? = Извините, как вас зовут?
    Onun {adı|adım|adınız:ad} Derya, o İzmirli. = Её зовут Дерья, она из Измира. // Adı Derya, o İzmirli. // Adı Derya, İzmirli. // Onun adı Derya, İzmirli.
    Ben Murat, benim {soyadım|soyadın|soyadınız:soyadı} Yıldız. = Я Мурат, моя фамилия — Йылдыз.
    Elif Hanım, sizin {soyadınız|soyadın|soyadım:soyadı} ne? = Элиф-ханым, как ваша фамилия?
    Ben Olga, {Minskliyim|Minsklisin|Minsklisiniz:Minsk}. Memnun oldum. = Я Ольга, я из Минска. Приятно познакомиться.
    Seda Hanım, siz {Ankaralısınız|Ankaralıyım|Ankaralısın:Ankara}, ben Minskliyim. = Седа-ханым, вы из Анкары, а я из Минска.
    Sen {nerelisin|nerelisiniz|nereliyim:nereli}, abla? Ben Belarusluyum. = Ты откуда родом, абла? Я из Беларуси. // Abla, sen nerelisin? Ben Belarusluyum.
    İyi akşamlar, Orhan Bey, siz {nerelisiniz|nerelisin|nereliyim:nereli}? = Добрый вечер, Орхан-бей, откуда вы родом?
    Yeni misafir {Antalyalı|Antalyalıyım|Antalyalısın:Antalya}, adı Zeynep. = Новая гостья из Антальи, её зовут Зейнеп. // Yeni misafir Antalyalı, onun adı Zeynep.
    O {kim|ne|var:вопрос о человеке}? O yeni misafir, Murat Bey. = Кто он? Он новый гость, Мурат-бей. // Kim o? O yeni misafir, Murat Bey. // O kim? Yeni misafir, Murat Bey.
    Senin adın {ne|kim|var:вопрос об имени}? Adım Zeynep. = Как тебя зовут? Меня зовут Зейнеп.
    Hoş geldiniz, Elif {Hanım|Bey|abi:вежливо к женщине}! = Добро пожаловать, Элиф-ханым!
    Günaydın, Hasan {Bey|Hanım|abla:вежливо к мужчине}, nerelisiniz? = Доброе утро, Хасан-бей, откуда вы родом?
    Memnun {oldum|olsun|ederim:при знакомстве}, ben Kemal. = Приятно познакомиться, я Кемаль.
    Ben {de|da|ya:тоже} memnun oldum, Ayşe Hanım. = Мне тоже приятно, Айше-ханым.
    Olga {Belaruslu|Belarusluyum|Belaruslusunuz:Belarus}, Murat İzmirli. = Ольга из Беларуси, а Мурат из Измира.
    Abi, sen {İzmirlisin|İzmirliyim|İzmirlisiniz:İzmir}, ben İstanbulluyum. = Аби, ты из Измира, а я из Стамбула.
    Merhaba, ben Emre, {İstanbulluyum|İstanbullusun|İstanbullusunuz:İstanbul}. Ya siz? = Здравствуйте, я Эмре, я из Стамбула. А вы? // Merhaba, benim adım Emre, İstanbulluyum. Ya siz? // Merhaba, adım Emre, İstanbulluyum. Ya siz?
    Kaptan, {soyadınız|soyadım|soyadın:soyadı, на «вы»}? Aksoy, Hasan Aksoy. = Капитан, ваша фамилия? Аксой, Хасан Аксой. // Kaptan, soyadınız ne? Aksoy, Hasan Aksoy.
    Kahve var, çay {yok|hayır|değil:нет}. Üzgünüm. = Кофе есть, чая нет. Мне жаль. // Kahve var ama çay yok. Üzgünüm.`]],
    c: [[``, `
    Günaydın! Adın ne? = Доброе утро! Как тебя зовут? // Günaydın! Senin adın ne?
    Ben Anna, Minskliyim. = Я Анна, я из Минска.
    Ben de Belarusluyum! = Я тоже из Беларуси!
    Merhaba! Soyadınız ne? = Здравствуйте! Как ваша фамилия? // Merhaba! Soyadınız?
    Günaydın, kaptan! Nerelisiniz? = Доброе утро, капитан! Откуда вы родом?
    Adım Olga, soyadım Novak. = Меня зовут Ольга, моя фамилия — Новак.
    Kaptan kim? Adı ne? = Кто капитан? Как его зовут? // Kim kaptan? Adı ne? // Kaptan kim? Onun adı ne?
    O Antalyalı, ben Minskliyim. = Она из Антальи, а я из Минска.
    Selin Hanım yeni misafir, o Ankaralı. = Селин-ханым — новая гостья, она из Анкары. // Selin Hanım yeni misafir, Ankaralı. // Yeni misafir Selin Hanım, o Ankaralı.
    Günaydın, abla! Sen nerelisin? = Доброе утро, абла! Ты откуда родом?
    Adı Derya, soyadı Demir. = Её зовут Дерья, фамилия — Демир. // Onun adı Derya, soyadı Demir.
    Hoş geldiniz, Zeynep Hanım! Ben Ayşe. = Добро пожаловать, Зейнеп-ханым! Я Айше.
    Türkiyeliyim, İzmirliyim. Ya siz? = Я из Турции, из Измира. А вы? // Ben Türkiyeliyim, İzmirli. Ya siz?
    Benim adım Elif, senin adın ne? = Меня зовут Элиф, а тебя как зовут? // Adım Elif, adın ne? // Adım Elif, ya senin adın ne?
    Üzgünüm, kahve yok. Çay var. = Мне жаль, кофе нет. Есть чай. // Üzgünüm, kahve yok, çay var.
    Abi, o kim? Yeni misafir? = Аби, кто он? Новый гость? // Abi, o kim? Yeni misafir mi? // Abi, kim o? Yeni misafir mi? // Abi, bu kim? Yeni misafir?
    Seda Hanım, siz nerelisiniz? Ben Belarusluyum. = Седа-ханым, вы откуда родом? Я из Беларуси.
    Sen İstanbullusun, Murat İzmirli. = Ты из Стамбула, а Мурат из Измира.
    Rica ederim, Murat Bey! Memnun oldum. = Не за что, Мурат-бей! Приятно познакомиться.
    Olga Hanım, siz Minsklisiniz, ben de Minskliyim! = Ольга-ханым, вы из Минска, и я тоже из Минска!
    Merhaba, öğretmenim! Ben Anna, yeni misafir. = Здравствуйте, учитель! Я Анна, новая гостья.`]],
    d: [[`Перестройте фразу, подсказка в скобках`, `
    Senin soyadın ne? (незнакомому, на «вы») => Sizin soyadınız ne? = Как ваша фамилия?
    Sen nerelisin? (на «вы») => Siz nerelisiniz? = Откуда вы родом?
    Adın ne, nerelisin? (на «вы») => Adınız ne, nerelisiniz? = Как вас зовут, откуда вы?
    Sen Ankaralısın, hoş geldin! (на «вы») => Siz Ankaralısınız, hoş geldiniz! = Вы из Анкары, добро пожаловать!
    Merhaba! Ben Elif. Sizin adınız ne? (ребёнку, на «ты») => Merhaba! Ben Elif. Senin adın ne? = Здравствуй! Я Элиф. Как тебя зовут?
    Anna Minskli. (скажите это о себе) => Ben Minskliyim. = Я из Минска.
    Onun adı Cem, o İstanbullu. (скажите это о себе) => Benim adım Cem, ben İstanbulluyum. = Меня зовут Джем, я из Стамбула.
    Adı Derya, soyadı Demir. (скажите это о себе) => Adım Derya, soyadım Demir. = Меня зовут Дерья, моя фамилия — Демир.
    Ben İzmirliyim. (то же о собеседнике, на «ты») => Sen İzmirlisin. = Ты из Измира.
    Ben Belarusluyum. (то же о гостье, на «вы») => Siz Belaruslusunuz. = Вы из Беларуси.
    Sen Antalyalısın. («я тоже») => Ben de Antalyalıyım. = Я тоже из Антальи.
    Adım Tuncay. (задайте вопрос к ответу, на «вы») => Adınız ne? = Как вас зовут? // Sizin adınız ne?
    Soyadım Aksoy. (задайте вопрос к ответу, на «ты») => Soyadın ne? = Как твоя фамилия? // Senin soyadın ne?
    Ankaralıyım. (задайте вопрос к ответу, на «вы») => Nerelisiniz? = Откуда вы родом? // Siz nerelisiniz?
    O yeni misafir. (спросите, кто он) => O kim? = Кто он? // Kim o?
    Onun adı Pamuk. (спросите, как её зовут) => Onun adı ne? = Как её зовут? // Adı ne?`]]}, {a: [[`Поставьте слово в форму нужного лица или добавьте к нему «тоже»`, `
    nasıl, sen => nasılsın = как ты
    nasıl, siz => nasılsınız = как вы
    iyi, ben => iyiyim = у меня всё хорошо
    iyi, sen => iyisin = у тебя всё хорошо
    iyi, siz => iyisiniz = у вас всё хорошо
    yorgun, ben => yorgunum = я устала
    yorgun, sen => yorgunsun = ты устал, ты устала
    yorgun, siz => yorgunsunuz = вы устали
    Murat, тоже => Murat da = Мурат тоже
    Ayşe, тоже => Ayşe de = Айше тоже
    kaptan, тоже => kaptan da = капитан тоже
    komşu, тоже => komşu da = сосед тоже
    misafir, тоже => misafir de = гость тоже
    abla, тоже => abla da = абла тоже
    sen, тоже => sen de = ты тоже
    o, тоже => o da = он тоже
    siz, тоже => siz de = вы тоже
    onlar, тоже => onlar da = они тоже
    börek, тоже => börek de = бёрек тоже
    bakkal, тоже => bakkal da = бакалейщик тоже
    ev, тоже => ev de = дом тоже
    çay, тоже => çay da = чай тоже`]],
    b: [[``, `
    Günaydın! Sen {nasılsın|nasılsınız|nasılım:nasıl}, Ali? = Доброе утро! Ты как, Али?
    Mehmet Bey, siz {nasılsınız|nasılsın|nasılım:nasıl}? = Мехмет-бей, вы как поживаете?
    Ben çok {iyiyim|iyisin|iyisiniz:iyi}, teşekkür ederim. = У меня всё очень хорошо, спасибо.
    Bu aralar ben biraz {yorgunum|yorgunsun|yorgunsunuz:yorgun}. = В последнее время я немного устаю.
    Murat {da|de|ya:тоже} yorgun, çok geç oldu. = Мурат тоже устал, уже очень поздно.
    Ayşe {de|da|ya:тоже} iyi, teşekkürler. = У Айше тоже всё хорошо, спасибо. // Ayşe de iyi, sağ ol. // Ayşe de iyi, sağ olun.
    Annen {nasıl|nasılsın|nasılsınız:как она}, Ali? İyi, sağ ol. = Как твоя мама, Али? Хорошо, спасибо. // Ali, annen nasıl? İyi, sağ ol. // Annen nasıl, Ali? İyi, teşekkürler.
    Kolay {gelsin|olsun|geldin:сосед чинит дверь}, komşu! = Бог в помощь, сосед!
    Belim ağrıyor. Geçmiş {olsun|gelsin|oldu:человеку больно}, abla! = У меня болит поясница. Пусть скорее пройдёт, абла!
    Börek çok iyi, elinize {sağlık|olsun|gelsin:вас угостили}! = Бёрек очень хороший, спасибо за угощение! // Börek çok güzel, elinize sağlık!
    Pardon, abla, tuvalet {nerede|nasıl|ne kadar:где}? = Извините, абла, где туалет?
    Bakkal ne {demek|kadar|yok:вы не знаете слово}? Bilmiyorum. = Что значит bakkal? Я не знаю.
    {Anlamıyorum|İyiyim|Olur:вы не поняли}, daha yavaş, lütfen. = Не понимаю, помедленнее, пожалуйста.
    Affedersiniz, tekrar eder {misiniz|musunuz|mısınız:вопрос на «вы»}? = Извините, повторите, пожалуйста.
    Elif Hanım, İngilizce biliyor {musunuz|misiniz|müsünüz:вопрос на «вы»}? = Элиф-ханым, вы говорите по-английски?
    Börek? {Olur|Bilmiyorum|Ne kadar:«можно, идёт»}, teşekkürler! = Бёрек? Можно, спасибо! // Börek? Olur, sağ ol! // Börek? Evet, teşekkürler!
    Mutlu {yıllar|geceler|sağlık:день рождения}, komşu! = С днём рождения, сосед!
    Özür {dilerim|ederim|olsun:вы виноваты}, çok geç oldu. = Прошу прощения, уже очень поздно.
    {İstemiyorum|Anlamıyorum|Olur:вам не нужно}, teşekkürler, abi. = Не хочу, спасибо, аби. // İstemiyorum, sağ ol, abi.
    Eh işte, {biraz|bir|ya:немного} yorgunum. = Так себе, я немного устала.
    Ne var ne {yok|kadar|çok:«что нового»}, kaptan? = Что нового, капитан? // Ne haber, kaptan?
    Ben Minskliyim, komşu {da|de|ya:тоже} Minskli. = Я из Минска, и сосед тоже из Минска.`]],
    c: [[``, `
    Selam, komşu! Ne haber? = Привет, сосед! Что нового? // Selam, komşu! Ne var ne yok?
    Ben de biraz yorgunum. = Я тоже немного устала.
    Kolay gelsin, abi! Kahve? = Бог в помощь, аби! Кофе?
    Fena değil, teşekkürler. Ya siz? = Неплохо, спасибо. А вы? // Fena değil, sağ olun. Ya siz?
    Elif iyi, Murat da iyi. = У Элиф всё хорошо, у Мурата тоже.
    Hasan Bey, bakkal nerede? = Хасан-бей, где бакалейная лавка? // Bakkal nerede, Hasan Bey?
    Affedersiniz, börek ne kadar? = Извините, сколько стоит бёрек?
    Bilmiyorum, özür dilerim. = Не знаю, прошу прощения. // Özür dilerim, bilmiyorum.
    İyilik sağlık! Senden ne haber? = Всё хорошо, живы-здоровы! А у тебя что нового?
    Belim ağrıyor, çok yorgunum. = У меня болит поясница, я очень устала.
    Hesap ne demek? Anlamıyorum. = Что значит hesap? Я не понимаю.
    Geçmiş olsun! Annen nasıl? = Пусть скорее пройдёт! Как твоя мама?
    Yardım edin, lütfen! Belim ağrıyor. = Помогите, пожалуйста! У меня болит поясница.
    Ev iyi, komşu da iyi. = Дом хороший, и сосед тоже хороший.
    Mutlu yıllar, Elif! Bol şanslar! = С днём рождения, Элиф! Удачи!
    Elinize sağlık, abla! İyi akşamlar! = Спасибо за угощение, абла! Хорошего вечера!
    Bu aralar nasılsınız, kaptan? = Как вы в последнее время, капитан? // Kaptan, bu aralar nasılsınız? // Nasılsınız bu aralar, kaptan?
    İstemiyorum, teşekkürler. Hesap, lütfen. = Не хочу, спасибо. Счёт, пожалуйста. // İstemiyorum, sağ ol. Hesap, lütfen. // İstemiyorum, sağ olun. Hesap, lütfen.
    İngilizce biliyor musunuz? Türkçe bilmiyorum. = Вы говорите по-английски? Я не знаю турецкий.
    Affedersiniz, anlamıyorum. Daha yavaş, lütfen. = Извините, я не понимаю. Помедленнее, пожалуйста. // Özür dilerim, anlamıyorum. Daha yavaş, lütfen. // Affedersiniz, anlamıyorum. Yavaş, lütfen.
    Biraz Türkçe biliyorum. Tekrar eder misiniz? = Я немного знаю турецкий. Повторите, пожалуйста. // Biraz Türkçe biliyorum. Tekrar eder misiniz, lütfen?`]],
    d: [[`Перестройте реплику, подсказка в скобках`, `
    Nasılsın, komşu? (на «вы») => Nasılsınız, komşu? = Как у вас дела, сосед?
    Bu aralar nasılsınız? (другу, на «ты») => Bu aralar nasılsın? = Как ты в последнее время?
    Biraz yorgunsun. (скажите это о себе) => Biraz yorgunum. = Я немного устала.
    Bu aralar iyiyim. (то же собеседнику, на «ты») => Bu aralar iyisin. = В последнее время у тебя всё хорошо.
    Siz çok yorgunsunuz. (на «ты») => Sen çok yorgunsun. = Ты очень устал.
    Nasılsın, nerelisin? (на «вы») => Nasılsınız, nerelisiniz? = Как поживаете, откуда вы?
    Teşekkürler, iyiyim, ya siz? (на «ты») => Teşekkürler, iyiyim, ya sen? = Спасибо, хорошо, а ты?
    Elif iyi. (она тоже) => Elif de iyi. = У Элиф тоже всё хорошо.
    Kaptan yorgun. (он тоже) => Kaptan da yorgun. = Капитан тоже устал.
    Ben İzmirliyim. (я тоже) => Ben de İzmirliyim. = Я тоже из Измира.
    Komşu İstanbullu. (он тоже) => Komşu da İstanbullu. = Сосед тоже из Стамбула.
    Murat yorgun. (скажите это о себе) => Ben yorgunum. = Я устала.
    Ben yorgunum. (скажите это об Айше) => Ayşe yorgun. = Айше устала.
    Siz nasılsınız? (спросите об Элиф) => Elif nasıl? = Как Элиф?
    Annen iyi. (спросите, как она) => Annen nasıl? = Как твоя мама?`]]}],
  t02: [{a: [[`Слово записано русскими буквами так, как звучит. Напишите его по-турецки`, `
    [джам], стекло => cam = стекло
    [чоджук], ребёнок => çocuk = ребёнок
    [ышык], свет => ışık = свет
    [кыз], девочка => kız = девочка
    [йылдыз], звезда => yıldız = звезда
    [аач], дерево => ağaç = дерево
    [даа], гора => dağ = гора
    [шекер], сахар => şeker = сахар
    [гёз], глаз => göz = глаз
    [гюль], роза => gül = роза
    [кёпек], собака => köpek = собака
    [сют], молоко => süt = молоко
    [йол], дорога => yol = дорога
    [куш], птица => kuş = птица
    [чай] => çay = чай
    [экмек], хлеб => ekmek = хлеб
    [ресим], картина => resim = рисунок, картина
    [тахта], доска => tahta = доска
    [бёрек] => börek = бёрек
    [комшу], сосед => komşu = сосед, соседка
    [гюнайдын], доброе утро => günaydın = доброе утро
    [хайыр], нет => hayır = нет
    [колай], лёгкий => kolay = лёгкий, легко
    [тешеккюрлер], спасибо => teşekkürler = спасибо`]],
    b: [[``, `
    {Işık|İşık|Isık:свет} yok, kaptan! = Света нет, капитан!
    Ali, {çocuk|cocuk|çoçuk:ребёнок} nerede? = Али, где ребёнок?
    Kahve, {şeker|seker|çeker:сахар}, lütfen. = Кофе, сахар, пожалуйста.
    {Dağ|Dag|Day:гора} var, yol yok! Yardım edin! = Гора есть, а дороги нет! Помогите! // Dağ var ama yol yok! Yardım edin!
    Ev var, {ağaç|agaç|ağac:дерево} yok. = Дом есть, а дерева нет. // Ev var ama ağaç yok.
    {Süt|Sut|Şüt:молоко} var, kahve yok. = Молоко есть, а кофе нет. // Süt var ama kahve yok.
    {Çay|Cay|Şay:чай} ne kadar, abla? = Сколько стоит чай, абла?
    Su, {ekmek|ekmeg|ekmak:хлеб}, börek, lütfen. = Воду, хлеб и бёрек, пожалуйста.
    Son kelime ne? {Yıldız|Yildiz|Yıldiz:звезда}. = Какое последнее слово? Звезда.
    {Hayır|Hayir|Hayyır:нет}, börek yok. = Нет, бёрека нет.
    Dikte {kolay|kalay|golay:лёгкий}, Ali! = Диктант лёгкий, Али!
    Benim {adım|adim|addım:ad} Selin. = Меня зовут Селин.
    {İyi|Iyi|Iyı:хороший} geceler, anneanne! = Спокойной ночи, бабушка!
    {Komşu|Komsu|Kömşü:сосед} Ankaralı, adı Cem. = Сосед из Анкары, его зовут Джем. // Komşu Ankaralı, onun adı Cem.
    Çok {geç|gec|geş:поздно} oldu, hoşça kal! = Уже очень поздно, пока! (вы уходите) // Çok geç oldu, hoşça kalın!
    {Hoşça|Hosça|Hoşca:вы уходите} kal, anneanne! İyi günler! = Пока, бабушка! Хорошего дня! (вы уходите)
    {Günaydın|Gunaydın|Günaydin:утро}, kaptan! Kolay gelsin! = Доброе утро, капитан! Бог в помощь!
    {Resim|Resım|Risim:рисунок} nerede, Ali? = Где рисунок, Али?
    {Kız|Kiz|Kıs:девочка} İzmirli, adı Derya. = Девочка из Измира, её зовут Дерья. // Kız İzmirli, onun adı Derya.
    Affedersiniz, {su|sü|zu:вода}, lütfen! = Извините, воды, пожалуйста!
    Kahve yok, {tatlı|tatli|tadlı:десерт} var. = Кофе нет, есть десерт. // Kahve yok ama tatlı var.`]],
    c: [[``, `
    Abi, yol nerede? = Аби, где дорога? // Yol nerede, abi?
    Süt var, şeker yok. = Молоко есть, сахара нет. // Süt var ama şeker yok.
    Ekmek, süt, su, lütfen. = Хлеб, молоко, воду, пожалуйста.
    Affedersiniz, gül ne kadar? = Извините, сколько стоит роза?
    Hazır mısın, Ali? Dikte! = Ты готов, Али? Диктант! // Ali, hazır mısın? Dikte!
    Aferin! Son kelime: köpek. = Молодец! Последнее слово: собака.
    Hayır, dikte yok! Çok yorgunum. = Нет, никакого диктанта! Я очень устала. // Dikte yok, hayır! Çok yorgunum.
    Işık yok, radyo da yok. = Света нет, радио тоже нет.
    Su var, çay da var. = Вода есть, чай тоже есть.
    Anneanne, mola! Çay, lütfen! = Бабушка, перерыв! Чай, пожалуйста!
    Tamam, bilmiyorum. Yardım edin! = Ладно, не знаю. Помогите!
    Yumuşak g nerede, Ali? = Где мягкое g, Али? // Ali, yumuşak g nerede?
    Çocuk iyi, anneanne de iyi. = У ребёнка всё хорошо, у бабушки тоже.
    Köpek nerede? Köpek yok! = Где собака? Собаки нет! // Köpek nerede? Yok!
    Bebek yorgun, çok geç oldu. = Малыш устал, уже очень поздно.
    Resim çok iyi, aferin! = Рисунок очень хороший, молодец! // Resim çok güzel, aferin!
    Tamam, abla! Hesap, lütfen! = Хорошо, абла! Счёт, пожалуйста! // Tamam, hesap, lütfen, abla!
    İyi akşamlar! Su, ekmek, çay, lütfen. = Добрый вечер! Воду, хлеб, чай, пожалуйста.
    Mola! Kahve, şeker, süt? = Перерыв! Кофе, сахар, молоко?
    Türkçe kolay, teşekkürler, öğretmenim! = Турецкий лёгкий, спасибо, учитель! // Türkçe kolay, sağ olun, öğretmenim!
    Annen nasıl, Ali? Köpek nasıl? = Как твоя мама, Али? Как собака? // Ali, annen nasıl? Köpek nasıl?
    Aferin, Ali! Kuyruklu ç! = Молодец, Али! Ç с хвостиком!`]],
    d: [[`Скажите то же самое о слове в скобках и добавьте «тоже»`, `
    Süt var. (şeker) => Şeker de var. = Сахар тоже есть.
    Çay yok. (su) => Su da yok. = Воды тоже нет.
    Köpek var. (kuş) => Kuş da var. = Птица тоже есть.
    Ağaç yok. (gül) => Gül de yok. = Розы тоже нет.
    Radyo yok. (ışık) => Işık da yok. = Света тоже нет.
    Kız iyi. (bebek) => Bebek de iyi. = У малыша тоже всё хорошо.
    Misafir iyi. (komşu) => Komşu da iyi. = У соседа тоже всё хорошо.
    Dikte kolay. (Türkçe) => Türkçe de kolay. = Турецкий тоже лёгкий.
    Kaptan yorgun. (çocuk) => Çocuk da yorgun. = Ребёнок тоже устал.
    Börek var. (tatlı) => Tatlı da var. = Десерт тоже есть.
    Ekmek yok. (süt) => Süt de yok. = Молока тоже нет.
    Abla İzmirli. (abi) => Abi de İzmirli. = Аби тоже из Измира.
    Dağ var. (yol) => Yol da var. = Дорога тоже есть.
    Cam yok. (tahta) => Tahta da yok. = Доски тоже нет.
    Ev çok iyi. (resim) => Resim de çok iyi. = Рисунок тоже очень хороший.
    Bakkal Ankaralı. (kız) => Kız da Ankaralı. = Девочка тоже из Анкары.`]]}, {a: [[`Поставьте слово во множественное число`, `
    cam => camlar = стёкла
    ışık => ışıklar = огни
    dağ => dağlar = горы
    yıldız => yıldızlar = звёзды
    radyo => radyolar = радиоприёмники
    resim => resimler = рисунки, картины
    bebek => bebekler = малыши
    gül => güller = розы
    sözlük => sözlükler = словари
    koltuk => koltuklar = кресла
    teyze => teyzeler = тёти
    komşu => komşular = соседи
    misafir => misafirler = гости
    pansiyon => pansiyonlar = пансионы
    kaptan => kaptanlar = капитаны
    abla => ablalar = старшие сёстры
    börek => börekler = бёреки
    kelime => kelimeler = слова
    bakkal => bakkallar = бакалейщики
    hesap => hesaplar = счета
    dede => dedeler = дедушки
    dil => diller = языки
    tuvalet => tuvaletler = туалеты
    kalem => kalemler = ручки
    göz => gözler = глаза
    saat (часы, слово-исключение) => saatler = часы`]],
    b: [[``, `
    {Çocuklar|Çocukler|Çocuklur:çocuk} nerede? Ev çok büyük! = Где дети? Дом очень большой!
    Kolay gelsin, {arkadaşlar|arkadaşler|arkadaşlır:arkadaş}! = Бог в помощь, друзья!
    Çok {defter|defterler|defterlar:тетрадь} var, masa küçük. = Тетрадей много, а стол маленький. // Çok defter var ama masa küçük. // Defterler çok, masa küçük. // Defter çok, masa küçük.
    Bu aralar çok {misafir|misafirler|misafirlar:гость} var. = В последнее время много гостей. // Bu aralar misafir çok.
    {Evler|Evlar|Evlir:ev} eski ama büyük. = Дома старые, но большие.
    {Arabalar|Arabaler|Arabalır:araba} yeni ama küçük. = Машины новые, но маленькие.
    İyi {günler|günlar|günlür:gün}, teyze! = Добрый день, тётя!
    {Köpekler|Köpeklar|Köpeklör:köpek} büyük ama çok iyi. = Собаки большие, но очень хорошие.
    {Koltuklar|Koltukler|Koltuklur:koltuk} eski, masa yeni. = Кресла старые, а стол новый.
    {Sözlükler|Sözlüklar|Sözlüklür:sözlük} ne kadar? = Сколько стоят словари?
    {Elmalar|Elmaler|Elmalır:elma} küçük ama tatlı. = Яблоки маленькие, но сладкие.
    Bu ne? {Güller|Güllar|Güllür:gül}! Çok teşekkürler! = Что это? Розы! Большое спасибо! // Bu ne? Güller! Çok teşekkür ederim! // Bu ne? Güller! Çok sağ ol!
    {Komşular|Komşuler|Komşulur:komşu} nasıl? İyi, teşekkürler. = Как соседи? Хорошо, спасибо. // Komşular nasıl? İyi, sağ ol. // Komşular nasıl? İyi, sağ olun.
    Kedi var, {kuşlar|kuşler|kuşlur:kuş} yok! = Кошка есть, а птиц нет! // Kedi var ama kuşlar yok! // Kedi var, kuş yok!
    Işık yok ama {yıldızlar|yıldızler|yıldızlır:yıldız} var. = Света нет, зато есть звёзды.
    {Kalemler|Kalemlar|Kalemlir:kalem} ve defterler nerede? = Где ручки и тетради?
    Bir dakika, anneanne! Çok {araba|arabalar|arabaler:машина} var. = Минутку, бабушка! Машин много.
    {Börekler|Böreklar|Böreklör:börek} çok iyi, elinize sağlık! = Бёреки очень хорошие, спасибо за угощение! // Börekler çok güzel, elinize sağlık! // Börekler çok lezzetli, elinize sağlık!
    {Misafirler|Misafirlar|Misafirlır:misafir} yorgun, çok geç oldu. = Гости устали, уже очень поздно.
    Bir dakika! {Resimler|Resimlar|Resimlır:resim} nerede? = Минутку! Где рисунки?
    Bu ne? Çok eski {kitaplar|kitapler|kitaplır:kitap}. = Что это? Очень старые книги.
    {Yollar|Yoller|Yollur:yol} eski, arabalar yeni. = Дороги старые, а машины новые.`]],
    c: [[``, `
    Teyze, çocuklar nerede? = Тётя, где дети? // Çocuklar nerede, teyze?
    Merhaba, komşular! Nasılsınız? = Здравствуйте, соседи! Как у вас дела?
    Çok kalem var, defter yok. = Ручек много, а тетради нет. // Kalem çok, defter yok. // Çok kalem var ama defter yok.
    Misafirler İzmirli, ben Minskliyim. = Гости из Измира, а я из Минска.
    Eski masalar küçük ama iyi. = Старые столы маленькие, но хорошие.
    Elmalar ne kadar, abi? = Сколько стоят яблоки, аби? // Abi, elmalar ne kadar? // Elma ne kadar, abi?
    Ağaçlar büyük ve eski. = Деревья большие и старые.
    Bir dakika, arkadaşlar! Mola! = Минутку, друзья! Перерыв!
    İyi geceler, çocuklar! Çok geç oldu. = Спокойной ночи, дети! Уже очень поздно.
    Kedi küçük ama köpek çok büyük. = Кошка маленькая, а собака очень большая. // Kedi küçük, köpek çok büyük.
    Sözlük eski ama çok iyi. = Словарь старый, но очень хороший.
    Kızlar ve köpek çok yorgun. = Девочки и собака очень устали. // Kızlar ve köpek çok yorgunlar.
    Ev küçük ama çok kitap var. = Дом маленький, но книг много. // Ev küçük ama kitap çok. // Ev küçük ama kitaplar çok.
    Arkadaşlar Ankaralı, komşular İstanbullu. = Друзья из Анкары, а соседи из Стамбула.
    Çok misafir var ama börek yok. = Гостей много, а бёрека нет. // Misafir çok ama börek yok. // Çok misafir var, börek yok.
    Dağlar büyük, evler küçük. = Горы большие, а дома маленькие. // Dağlar büyük ama evler küçük.
    Büyük arabalar ve küçük evler. = Большие машины и маленькие дома.
    Bu ne? Defterler ve sözlük. = Что это? Тетради и словарь. // Bu ne? Defterler ve bir sözlük.
    Çocuklar, kitaplar ve kalemler nerede? = Дети, где книги и ручки?
    Yeni misafirler ve eski arkadaşlar. = Новые гости и старые друзья.
    Eski resimler nerede, bilmiyorum. = Где старые картины, я не знаю. // Bilmiyorum, eski resimler nerede?
    Çok kelime var ama dikte kolay. = Слов много, но диктант лёгкий. // Kelime çok ama dikte kolay.`]],
    d: [[`Перестройте фразу, подсказка в скобках`, `
    Ev eski ama iyi. (о нескольких) => Evler eski ama iyi. = Дома старые, но хорошие.
    Kız nerede? (о нескольких) => Kızlar nerede? = Где девочки?
    Kedi ve köpek yorgun. (о нескольких) => Kediler ve köpekler yorgun. = Кошки и собаки устали. // Kediler ve köpekler yorgunlar.
    Radyo ne kadar? (о нескольких) => Radyolar ne kadar? = Сколько стоят радиоприёмники?
    Misafir Minskli. (о нескольких) => Misafirler Minskli. = Гости из Минска.
    Büyük ağaç, küçük gül. (о нескольких) => Büyük ağaçlar, küçük güller. = Большие деревья, маленькие розы.
    Çocuk yorgun, teyze de yorgun. (о нескольких) => Çocuklar yorgun, teyzeler de yorgun. = Дети устали, и тёти тоже устали.
    Kalemler nerede? (об одной) => Kalem nerede? = Где ручка?
    Koltuklar eski ve küçük. (об одном) => Koltuk eski ve küçük. = Кресло старое и маленькое.
    Sözlükler var. (их много, начните с çok) => Çok sözlük var. = Словарей много.
    Yıldızlar var. (их много, начните с çok) => Çok yıldız var. = Звёзд много.
    Arkadaşlar var. (их много, начните с çok) => Çok arkadaş var. = Друзей много.
    Çok masa var. (просто «столы», без «много») => Masalar var. = Есть столы.
    Çok kuş var. (просто «птицы», без «много») => Kuşlar var. = Есть птицы.
    Hoş geldin, komşu! (всем соседям) => Hoş geldiniz, komşular! = Добро пожаловать, соседи!
    Nasılsın, kardeşim? (всем друзьям) => Nasılsınız, arkadaşlar? = Как дела, друзья?`]]}, {a: [[`Скажите «с чем-то», «без чего-то» или задайте вопрос с частицей`, `
    bal, с => ballı = с мёдом
    zeytin, с => zeytinli = с оливками
    havuç, с => havuçlu = с морковью
    üzüm, с => üzümlü = с виноградом
    patates, с => patatesli = с картошкой
    portakal, с => portakallı = с апельсином
    et, с => etli = с мясом
    yıldız, с => yıldızlı = со звёздами
    süt, без => sütsüz = без молока
    limon, без => limonsuz = без лимона
    tuz, без => tuzsuz = без соли, несолёный
    et, без => etsiz = без мяса
    yumurta, без => yumurtasız = без яиц
    peynir, без => peynirsiz = без сыра
    ışık, без => ışıksız = без света
    üzüm, без => üzümsüz = без винограда
    kahve, вопрос => kahve mi? = кофе?
    çay, вопрос => çay mı? = чай?
    süt, вопрос => süt mü? = молоко?
    tuz, вопрос => tuz mu? = соль?
    tatlı, вопрос => tatlı mı? = сладкий?
    yorgun, вопрос => yorgun mu? = устал?
    büyük, вопрос => büyük mü? = большой?
    eski, вопрос => eski mi? = старый?
    yok, вопрос => yok mu? = нет?`]],
    b: [[``, `
    Günaydın! Bir {sütlü|sütlu|sütli:süt} kahve, bir börek, lütfen. = Доброе утро! Кофе с молоком и бёрек, пожалуйста. // Günaydın! Bir sütlü kahve ve bir börek, lütfen. // Günaydın! Sütlü kahve ve börek, lütfen. // Günaydın! Sütlü bir kahve ve bir börek, lütfen.
    {Etli|Etlı|Etlü:et} çorba var, ekmek yok. = Суп с мясом есть, хлеба нет. // Etli çorba var ama ekmek yok.
    Çay {limonlu|limonli|limonlı:limon} ama şekersiz. = Чай с лимоном, но без сахара.
    {Ballı|Balli|Ballu:bal} süt çok lezzetli! = Молоко с мёдом очень вкусное!
    Çorba {tuzsuz|tuzsız|tuzsüz:tuz}, biraz tuz, lütfen! = Суп несолёный, немного соли, пожалуйста!
    Kahve {şekersiz|şekersız|şekersüz:şeker} mi? Evet, şeker yok. = Кофе без сахара? Да, сахара нет. // Şekersiz kahve mi? Evet, şeker yok.
    Kahve var {mı|mi|mu:вопрос}, abla? = Кофе есть, абла?
    Abi, süt yok {mu|mı|mü:вопрос}? = Аби, молока нет?
    Börek peynirli {mi|mı|mü:вопрос}? Çok lezzetli! = Бёрек с сыром? Очень вкусно!
    Dondurma {sütsüz|sütsuz|sütsiz:süt} mü? Olmaz! = Мороженое без молока? Так не пойдёт! // Sütsüz dondurma mı? Olmaz!
    {Patatesli|Patateslı|Patateslu:patates} börek var mı? = Бёрек с картошкой есть?
    Çorba {havuçlu|havuçlı|havuçlü:havuç}, etsiz. = Суп с морковью, без мяса.
    {Üzümlü|Üzümlu|Üzümli:üzüm} ekmek yok, peynirli ekmek var. = Хлеба с изюмом нет, есть хлеб с сыром. // Üzümlü ekmek yok ama peynirli ekmek var.
    {Portakallı|Portakallu|Portakalli:portakal} tatlı daha iyi. = Десерт с апельсином лучше.
    Misafirler yorgun {mu|mı|mü:вопрос}? Çay var. = Гости устали? Есть чай.
    Kahvaltı {yumurtasız|yumurtasiz|yumurtasuz:yumurta} olmaz! = Завтрак без яиц не завтрак! // Yumurtasız kahvaltı olmaz!
    Peynir tuzlu {mu|mü|mı:вопрос}? Evet, biraz tuzlu. = Сыр солёный? Да, немного солёный.
    Bir {zeytinli|zeytinlı|zeytinlu:zeytin} börek ve bir çay, lütfen. = Бёрек с оливками и чай, пожалуйста. // Zeytinli börek ve çay, lütfen. // Bir zeytinli börek, bir çay, lütfen.
    {Etsiz|Etsız|Etsüz:et} çorba var mı? = Суп без мяса есть?
    Türkçe kolay {mı|mi|mu:вопрос}, Olga? = Турецкий лёгкий, Ольга?
    {Yıldızlı|Yıldızli|Yıldızlu:yıldız} resim çok güzel! = Картина со звёздами очень красивая!
    Ev büyük {mü|mu|mi:вопрос}? Evet, büyük ama eski. = Дом большой? Да, большой, но старый.`]],
    c: [[``, `
    Bir sütsüz kahve, lütfen. = Кофе без молока, пожалуйста. // Sütsüz kahve, lütfen. // Sütsüz bir kahve, lütfen.
    Çorba çok tuzlu, su, lütfen! = Суп очень солёный, воды, пожалуйста!
    Zeytinli ekmek var mı? = Хлеб с оливками есть?
    Süt var mı? Evet, var. = Молоко есть? Да, есть.
    Çay şekerli mi? Hayır, şekersiz. = Чай с сахаром? Нет, без сахара. // Şekerli çay mı? Hayır, şekersiz.
    Havuçlu tatlı var mı? = Десерт с морковью есть?
    Çocuklar yorgun mu, teyze? = Дети устали, тётя? // Teyze, çocuklar yorgun mu?
    Bal var ama peynir yok. = Мёд есть, но сыра нет. // Bal var, peynir yok.
    Etli börek çok lezzetli! = Бёрек с мясом очень вкусный!
    Biraz bal ve ekmek, lütfen. = Немного мёда и хлеб, пожалуйста. // Biraz bal ve bir ekmek, lütfen.
    Kahvaltı çok lezzetli, elinize sağlık! = Завтрак очень вкусный, спасибо за угощение!
    Kahve mi? Hayır, limonlu çay, lütfen. = Кофе? Нет, чай с лимоном, пожалуйста. // Kahve mi? Hayır, bir limonlu çay, lütfen. // Kahve? Hayır, limonlu çay, lütfen.
    Üzüm tatlı mı? Evet, çok tatlı. = Виноград сладкий? Да, очень сладкий.
    Ev büyük mü? Hayır, küçük. = Дом большой? Нет, маленький.
    Şekersiz dondurma mı? Olmaz! = Мороженое без сахара? Так не пойдёт! // Dondurma şekersiz mi? Olmaz!
    Çorba patatesli ama tuzsuz. = Суп с картошкой, но без соли. // Çorba patatesli ama tuz yok.
    Portakal var mı? Hayır, üzüm var. = Апельсины есть? Нет, есть виноград. // Portakal var mı? Yok, üzüm var.
    Kitap eski mi? Evet, ama iyi. = Книга старая? Да, но хорошая.
    Misafirler Belaruslu mu? = Гости из Беларуси?
    Ballı ekmek var ama çay yok mu? = Хлеб с мёдом есть, а чая нет? // Ballı ekmek var, çay yok mu?
    Bir şekersiz kahve ve bir ballı süt, lütfen. = Кофе без сахара и молоко с мёдом, пожалуйста. // Şekersiz kahve ve ballı süt, lütfen. // Şekersiz bir kahve ve ballı bir süt, lütfen. // Bir şekersiz kahve, bir ballı süt, lütfen.`]],
    d: [[`Перестройте фразу, подсказка в скобках`, `
    Çorba tuzlu. (вопрос) => Çorba tuzlu mu? = Суп солёный?
    Kahvaltı güzel. (вопрос) => Kahvaltı güzel mi? = Завтрак хороший?
    Börek etli. (вопрос) => Börek etli mi? = Бёрек с мясом?
    Kahve sütlü. (вопрос) => Kahve sütlü mü? = Кофе с молоком?
    Dondurma yok. (вопрос) => Dondurma yok mu? = Мороженого нет?
    Limonlu çay daha iyi. (без лимона) => Limonsuz çay daha iyi. = Чай без лимона лучше.
    Peynirli börek var mı? (без сыра) => Peynirsiz börek var mı? = Бёрек без сыра есть?
    Etsiz çorba, lütfen. (с мясом) => Etli çorba, lütfen. = Суп с мясом, пожалуйста.
    Kahve sütsüz ve şekersiz. (с тем и с другим) => Kahve sütlü ve şekerli. = Кофе с молоком и с сахаром.
    Ekmek ve bal, lütfen. (хлеб сразу с мёдом) => Ballı ekmek, lütfen. = Хлеб с мёдом, пожалуйста. // Bir ballı ekmek, lütfen.
    Dondurma ve portakal, lütfen. (мороженое с апельсином) => Portakallı dondurma, lütfen. = Мороженое с апельсином, пожалуйста. // Bir portakallı dondurma, lütfen.
    Çorba ve patates var. (суп с картошкой) => Patatesli çorba var. = Есть суп с картошкой.
    Evet, Türkçe kolay. (задайте вопрос к ответу) => Türkçe kolay mı? = Турецкий лёгкий?
    Evet, misafirler yorgun. (задайте вопрос к ответу) => Misafirler yorgun mu? = Гости устали?
    Hayır, yumurta yok. (спросите, есть ли) => Yumurta var mı? = Яйца есть? // Yumurta yok mu?
    Evet, kız İzmirli. (задайте вопрос к ответу) => Kız İzmirli mi? = Девочка из Измира?`]]}],
  t03: [{a: [[`Поставьте слово в книжную форму «это есть…», как на вывеске или в учебнике, либо во множественное число`, `
    çanta, в учебнике => çantadır = это сумка
    telefon, в учебнике => telefondur = это телефон
    anahtar, в учебнике => anahtardır = это ключ
    doktor, в учебнике => doktordur = это врач
    öğretmen, в учебнике => öğretmendir = это учитель
    postacı, в учебнике => postacıdır = это почтальон
    banka, на вывеске => bankadır = это банк
    müze, на вывеске => müzedir = это музей
    kitap, в учебнике => kitaptır = это книга
    ekmek, в учебнике => ekmektir = это хлеб
    süt, в учебнике => süttür = это молоко
    ağaç, в учебнике => ağaçtır = это дерево
    kuş, в учебнике => kuştur = это птица
    koltuk, в учебнике => koltuktur = это кресло
    sözlük, в учебнике => sözlüktür = это словарь
    gül, в учебнике => güldür = это роза
    üzüm, в учебнике => üzümdür = это виноград
    ev, в учебнике => evdir = это дом
    bebek, в учебнике => bebektir = это младенец
    bu, о нескольких => bunlar = это, эти
    şu, о нескольких => şunlar = вон те
    o, о нескольких => onlar = те, они`]],
    b: [[``, `
    Bu {kim|ne|neresi:вопрос о человеке}? Bu postacı, adı Cem. = Кто это? Это почтальон, его зовут Джем. // Bu kim? Bu postacı, onun adı Cem.
    Şu {ne|kim|neresi:вопрос о вещи}, baba? Şu bir vapur. = Что это вон там, папа? Это паром. // Baba, şu ne? Şu bir vapur. // Şu ne, baba? Şu vapur.
    Burası {neresi|nereli|kim:вопрос о месте}? Burası banka. = Что это за место? Это банк.
    {Burası|Burada|Neresi:это место} müze, çok büyük. = Здесь музей, очень большой.
    {Bunlar|Bular|Bunler:bu, о нескольких} kitap, şunlar defter. = Это книги, а вон то тетради.
    {Onlar|Olar|Onler:o, о нескольких} öğrenci, şu kadın öğretmen. = Они студенты, а та женщина — учительница. // Onlar öğrenci, o kadın öğretmen.
    {Şunlar|Şular|Şunler:şu, о нескольких} kim? Yeni misafirler mi? = Кто это вон там? Новые гости?
    Burası {bankadır|bankadir|bankatır:banka}, orası müzedir. = Здесь банк, а там музей. (как в путеводителе)
    Martı bir {pansiyondur|pansiyondır|pansiyontur:pansiyon}. = «Martı» — это пансион. (как в справочнике)
    Bu {kitaptır|kitapdır|kitaptir:kitap}, bu da defterdir. = Это книга, а это тетрадь. (в учебнике)
    Bu {süttür|sütdür|süttir:süt}, şu da limonlu çaydır. = Это молоко, а то чай с лимоном. (в учебнике)
    İstanbul çok {büyüktür|büyükdür|büyüktir:büyük}. = Стамбул очень большой. (в учебнике)
    {Kim|Ne|Neresi:вопрос о человеке} garson? Şu kadın. = Кто официант? Вон та женщина. // Garson kim? Şu kadın.
    Affedersiniz, {ne|kim|neresi:вопрос о вещи} bu? Dedemin radyosu. = Извините, что это? Радио моего дедушки. // Affedersiniz, bu ne? Dedemin radyosu.
    {İşte|Neresi|Kim:вот} banka, orası da müze. = Вот банк, а там музей. // İşte banka, orası müze.
    Kim o? {Benim|Burası|Neresi:это я}, postacı! = Кто там? Это я, почтальон!
    Şu kadın {kim|ne|neresi:вопрос о человеке}, doktor mu? = Кто та женщина, врач?
    {Orası|Onlar|Kim:то место} neresi, müze mi? = А там что, музей?
    Bak, {şu|bunlar|burası:дальше, вы показываете} vapur çok büyük! = Смотри, вон тот паром очень большой! // Bak, o vapur çok büyük!
    {Bu|Burası|Bunlar:рядом} çanta çok küçük, anahtar nerede? = Эта сумка совсем маленькая, где же ключ?
    {O|Orası|Onlar:о ней уже говорили} kitap çok eski. = Та книга очень старая. // Şu kitap çok eski.
    İşte babam, {o|orası|burası:он} makinist. = Вот мой папа, он механик. // İşte babam, makinist.`]],
    c: [[``, `
    Bu kim? Bu babam. = Кто это? Это мой папа. // Bu kim? Babam. // O kim? O babam.
    Bak, burası müze! = Смотри, здесь музей! // Bak, burası bir müze!
    Bunlar çanta mı? Çok küçük! = Это сумки? Очень маленькие!
    Bu bilgisayar ne kadar? = Сколько стоит этот компьютер?
    Şu çocuklar kim? = Кто вон те дети? // O çocuklar kim? // Kim şu çocuklar?
    İşte anahtar, buyurun! İmza, lütfen. = Вот ключ, прошу! Распишитесь, пожалуйста.
    Affedersiniz, burası banka mı? = Извините, здесь банк? // Affedersiniz, bu banka mı?
    Şu garson yeni mi? = Вон тот официант новый? // O garson yeni mi?
    Telefon ve bilgisayar nerede? = Где телефон и компьютер? // Bilgisayar ve telefon nerede?
    Baba, bak, yine o kedi! = Папа, смотри, опять та кошка! // Bak, baba, yine o kedi!
    Garson nerede? Hesap, lütfen! = Где официант? Счёт, пожалуйста! // Nerede garson? Hesap, lütfen!
    O ev çok eski. = Тот дом очень старый. // Şu ev çok eski.
    Bu kim? Annen mi? = Кто это? Твоя мама? // O kim? Annen mi?
    Onlar öğrenci mi? Evet, Minskli. = Они студенты? Да, из Минска. // Onlar öğrenci mi? Evet, Minskliler. // Onlar öğrenciler mi? Evet, Minskliler.
    Burası çok iyi. Ya orası? = Здесь очень хорошо. А там? // Burası çok güzel. Ya orası?
    Yine dikte mi? Ben yorgunum! = Опять диктант? Я устала!
    Bu öğrenci Ankaralı, o İzmirli. = Этот студент из Анкары, а тот из Измира. // Bu öğrenci Ankaralı, o öğrenci İzmirli. // Bu öğrenci Ankaralı, şu İzmirli.
    Dede öğretmen, anne doktor. = Дедушка — учитель, а мама — врач. // Dedem öğretmen, annem doktor.
    Şu büyük çanta ne kadar? = Сколько стоит вон та большая сумка? // O büyük çanta ne kadar?
    Burası neresi, pansiyon mu? = Что это за место, пансион?
    Babam gemide, o makinist. = Мой папа на корабле, он механик. // Babam gemide, makinist.
    Bu çocuk kim? Adı ne? = Кто этот ребёнок? Как его зовут? // Kim bu çocuk? Adı ne?`]],
    d: [[`Перестройте фразу, подсказка в скобках`, `
    Bu çanta. (о нескольких) => Bunlar çanta. = Это сумки.
    Şu telefon. (о нескольких) => Şunlar telefon. = Вон то телефоны.
    O öğrenci. (о нескольких) => Onlar öğrenci. = Они студенты. // Onlar öğrenciler.
    Bunlar kitap. (об одной) => Bu kitap. = Это книга. // Bu bir kitap.
    Bu müze. (скажите о месте рядом) => Burası müze. = Здесь музей. // Burası bir müze.
    O banka. (скажите о месте вдали) => Orası banka. = Там банк.
    Burası İstanbul. (спросите, что это за место) => Burası neresi? = Что это за место?
    Bu kadın öğretmen. (спросите, кто она) => Bu kadın kim? = Кто эта женщина? // Kim bu kadın?
    Şu dedemin radyosu. (спросите, что это) => Şu ne? = Что это вон там? // O ne? // Ne şu?
    Garson Emre. (спросите, кто официант) => Garson kim? = Кто официант? // Kim garson?
    Bu kadın doktor. (вопрос «да или нет») => Bu kadın doktor mu? = Эта женщина — врач?
    Şunlar anahtar. (вопрос «да или нет») => Şunlar anahtar mı? = Вон то ключи?
    Bu bilgisayar. (как в учебнике) => Bu bilgisayardır. = Это компьютер.
    Derya öğrenci. (как в документе) => Derya öğrencidir. = Дерья — студентка.
    Bu sözlüktür. (как в разговоре) => Bu sözlük. = Это словарь.
    Çanta eski. (эта, рядом с вами) => Bu çanta eski. = Эта сумка старая.
    Kadın Ankaralı. (вон та, вы показываете) => Şu kadın Ankaralı. = Вон та женщина из Анкары.`]]}, {a: [[`Добавьте к слову вопрос, отрицание или соедините два слова вопросом «это или то»`, `
    pencere, вопрос => pencere mi? = окно?
    lamba, вопрос => lamba mı? = лампа?
    fotoğraf, вопрос => fotoğraf mı? = фотография?
    avukat, вопрос => avukat mı? = адвокат?
    üniversite, вопрос => üniversite mi? = университет?
    vapur, вопрос => vapur mu? = паром?
    doğru, вопрос => doğru mu? = верно?
    yanlış, вопрос => yanlış mı? = неверно?
    gül, вопрос => gül mü? = роза?
    sözlük, вопрос => sözlük mü? = словарь?
    enişte, вопрос => enişte mi? = муж сестры?
    postacı, вопрос => postacı mı? = почтальон?
    yeni, отрицание => yeni değil = не новый
    iyi, отрицание => iyi değil = не хороший
    doktor, отрицание => doktor değil = не врач
    turist, «не так ли» => turist, değil mi? = турист, не так ли?
    eski, «не так ли» => eski, değil mi? = старый, правда?
    süt, su => süt mü, su mu? = молоко или вода? // süt mü yoksa su mu?
    kapı, pencere => kapı mı, pencere mi? = дверь или окно? // kapı mı yoksa pencere mi?
    doktor, avukat => doktor mu, avukat mı? = врач или адвокат? // doktor mu yoksa avukat mı?
    müze, banka => müze mi, banka mı? = музей или банк? // müze mi yoksa banka mı?
    büyük, küçük => büyük mü, küçük mü? = большой или маленький? // büyük mü yoksa küçük mü?`]],
    b: [[``, `
    Bu fotoğraf {değil|yok|hayır:отрицание}, resim. = Это не фотография, а картина.
    Hayır, annem doktor {değil|yok|mu:отрицание}, avukat. = Нет, моя мама не врач, а юрист.
    Şu kadın turist {mi|mı|mü:вопрос}? = Вон та женщина — туристка? // O kadın turist mi?
    Kapı büyük {mü|mu|mi:вопрос}, küçük mü? = Дверь большая или маленькая? // Kapı büyük mü yoksa küçük mü?
    Burası üniversite {mi|mı|mu:вопрос}? Evet, doğru. = Здесь университет? Да, верно.
    Kaptan, çay mı, kahve {mi|mı|mu:вопрос}? = Капитан, чай или кофе? // Kaptan, çay mı yoksa kahve mi?
    Bu Ali'nin babası, {değil mi|yok mu|değil mı:не так ли}? = Это папа Али, правда?
    Pansiyon eski {değil|yok|mi:отрицание}, yeni. = Пансион не старый, а новый.
    O postacı {mı|mi|mu:вопрос}, garson mu? = Он почтальон или официант? // O postacı mı yoksa garson mu?
    Şeker {yok|değil|hayır:его нет в доме}, çay şekersiz. = Сахара нет, чай без сахара.
    Bu doğru {değil|yok|mu:отрицание}, yanlış! = Это неверно, это ошибка!
    Ali {mi|mı|mu:вопрос} öğrenci, Murat mı? = Кто ученик: Али или Мурат? // Kim öğrenci, Ali mi, Murat mı? // Öğrenci Ali mi, Murat mı? // Ali mi öğrenci yoksa Murat mı?
    Şunlar pencere {mi|mı|mu:вопрос}, kapı mı? = Вон то окна или двери? // Şunlar pencere mi yoksa kapı mı?
    Bu gül {mü|mu|mi:вопрос}? Çok güzel! = Это роза? Очень красиво!
    Çorba tuzlu {değil|yok|hayır:отрицание} ama çok lezzetli. = Суп несолёный, но очень вкусный. // Çorba tuzsuz ama çok lezzetli.
    Pansiyon büyük {değil|yok|mü:отрицание} ama iyi. = Пансион небольшой, но хороший.
    Doğru {mu|mü|mı:вопрос}, öğretmenim? Hayır, yanlış. = Верно, учитель? Нет, неверно.
    O zaman kahve yok {mu|mı|mü:вопрос}? = Тогда, значит, кофе нет?
    {Hayır|Değil|Kim:нет}, turist değil, öğrenci. = Нет, не турист, а студент.
    Affedersiniz, burası bakkal {mı|mi|mu:вопрос}? = Извините, это бакалейная лавка?
    Kız İzmirli {değil|yok|mi:отрицание}, Ankaralı. = Девочка не из Измира, а из Анкары.
    Baba, şu vapur {mu|mı|mü:вопрос}? Evet, vapur. = Папа, вон то паром? Да, паром. // Baba, o vapur mu? Evet, vapur.`]],
    c: [[``, `
    Bu babam değil, eniştem. = Это не мой папа, а муж моей сестры.
    Hayır, annem öğretmen değil. = Нет, моя мама не учительница.
    Annen avukat mı, doktor mu? = Твоя мама — адвокат или врач? // Annen avukat mı yoksa doktor mu?
    Kapı eski ama pencere eski değil. = Дверь старая, а окно не старое. // Kapı eski, pencere eski değil. // Kapı eski ama pencere değil.
    Bu doğru mu, yanlış mı? = Это верно или неверно? // Bu doğru mu yoksa yanlış mı?
    Lamba yeni mi? Hayır, eski. = Лампа новая? Нет, старая.
    Sen Minsklisin, değil mi? = Ты из Минска, правда?
    O zaman avukat kim? = Тогда кто адвокат? // O zaman kim avukat?
    Burası üniversite değil mi? = Разве это не университет? (вы удивлены) // Bu üniversite değil mi?
    Bu eşya yeni değil. = Эта вещь не новая.
    Şu kadın garson değil, doktor. = Вон та женщина не официантка, а врач. // O kadın garson değil, doktor.
    Kahve şekersiz, değil mi? = Кофе без сахара, верно?
    Çorba tuzlu değil, tuz var mı? = Суп несолёный, соль есть? // Çorba tuzsuz, tuz var mı?
    Bu süt mü, su mu? = Это молоко или вода? // Bu süt mü yoksa su mu?
    Fotoğraf eski ama iyi, değil mi? = Фотография старая, но хорошая, правда?
    Turist Ankaralı mı? Hayır, İzmirli. = Турист из Анкары? Нет, из Измира. // Turist Ankaralı mı? Hayır, Ankaralı değil, İzmirli.
    Yanlış, bilgisayar yeni değil. = Неверно, компьютер не новый.
    Kaptan Hasan mı, Kerem mi? = Кто капитан: Хасан или Керем? // Hasan mı kaptan, Kerem mi? // Kaptan Hasan mı yoksa Kerem mi? // Kim kaptan, Hasan mı, Kerem mi? // Kaptan kim, Hasan mı, Kerem mi?
    Murat avukat değil, Elif avukat. = Мурат не адвокат, адвокат — Элиф. // Avukat Murat değil, Elif.
    Orası banka değil, üniversite. = Там не банк, а университет.
    Misafir turist mi, öğrenci mi? = Гость — турист или студент? // Misafir turist mi yoksa öğrenci mi?`]],
    d: [[`Перестройте или ответьте, подсказка в скобках`, `
    Bu pencere büyük. (отрицание) => Bu pencere büyük değil. = Это окно небольшое.
    Eniştem makinist. (отрицание) => Eniştem makinist değil. = Муж моей сестры не механик.
    Şu kedi. (вопрос) => Şu kedi mi? = Вон то кошка?
    Bu eşyalar yeni. (вопрос) => Bu eşyalar yeni mi? = Эти вещи новые?
    Fotoğraf çok eski. («не так ли?») => Fotoğraf çok eski, değil mi? = Фотография очень старая, правда?
    Murat doktor değil. (удивитесь: «разве?») => Murat doktor değil mi? = Разве Мурат не врач?
    Burası banka mı? (или müze?) => Burası banka mı, müze mi? = Здесь банк или музей? // Burası banka mı yoksa müze mi?
    Kadın turist mi? (или öğrenci?) => Kadın turist mi, öğrenci mi? = Эта женщина — туристка или студентка? // Kadın turist mi yoksa öğrenci mi?
    Burası üniversite. (не это, а müze) => Burası üniversite değil, müze. = Это не университет, а музей.
    Bu süt mü? (ответьте «нет», это su) => Hayır, süt değil, su. = Нет, не молоко, а вода. // Hayır, bu süt değil, su.
    Kapı yeni mi? (ответьте «нет», она eski) => Hayır, yeni değil, eski. = Нет, не новая, а старая. // Hayır, kapı yeni değil, eski.
    Annen avukat mı? (ответьте «нет», она doktor) => Hayır, annem avukat değil, doktor. = Нет, моя мама не адвокат, а врач. // Hayır, avukat değil, doktor.
    Çorba tuzsuz. (то же, но со словом tuzlu) => Çorba tuzlu değil. = Суп несолёный.
    Bu yanlış. (то же, но со словом «верно») => Bu doğru değil. = Это неверно.
    Ev küçük. (то же, но со словом «большой») => Ev büyük değil. = Дом небольшой.
    Ali öğrenci. (спросите, именно ли он) => Ali mi öğrenci? = Ученик — это Али? // Öğrenci Ali mi?`]]}, {a: [[`Соберите словосочетание. Если не сказано «этот» или «много», речь о каком-то одном предмете`, `
    koltuk, rahat => rahat bir koltuk = удобное кресло
    yol, dar => dar bir yol = узкая дорога
    kadın, yaşlı => yaşlı bir kadın = пожилая женщина
    şarkı, eski => eski bir şarkı = старая песня
    pansiyon, ucuz => ucuz bir pansiyon = дешёвый пансион
    avukat, iyi => iyi bir avukat = хороший адвокат
    köpek, tehlikeli => tehlikeli bir köpek = опасная собака
    müze, ünlü => ünlü bir müze = известный музей
    araba, pahalı => pahalı bir araba = дорогая машина
    masa, geniş => geniş bir masa = широкий стол
    gün, güzel => güzel bir gün = прекрасный день
    fotoğraf, önemli => önemli bir fotoğraf = важная фотография
    şarkı, çok güzel => çok güzel bir şarkı = очень красивая песня
    telefon, yeni, этот => bu yeni telefon = этот новый телефон
    ev, küçük, этот => bu küçük ev = этот маленький дом
    vapur, eski, вон тот => şu eski vapur = вон тот старый паром
    kitap, önemli, эти => bu önemli kitaplar = эти важные книги
    ev, eski, много => eski evler = старые дома
    yol, dar, много => dar yollar = узкие дороги
    misafir, ünlü, много => ünlü misafirler = знаменитые гости
    kahve, sütlü, одна порция => bir sütlü kahve = один кофе с молоком`]],
    b: [[``, `
    {Hangi|Nasıl|Kim:вопрос о выборе} çanta ucuz, bu mu, şu mu? = Какая сумка дешёвая, эта или та? // Hangi çanta ucuz, bu mu, o mu? // Hangi çanta ucuz, bu mu yoksa şu mu?
    Ev {nasıl|hangi|kim:вопрос о качестве}? Büyük ve rahat. = Какой дом? Большой и удобный. // Nasıl bir ev? Büyük ve rahat.
    Elif iyi {bir|bu|ve:некий, один} avukat, çok ünlü. = Элиф — хороший адвокат, очень известный.
    Şu {yaşlı|eski|geniş:старый, о человеке} kadın kim? = Кто та пожилая женщина?
    Vapur {eski|yaşlı|eskiler:старый, о вещи} ama çok güzel. = Паром старый, но очень красивый.
    Bu {dar|darlar|darlı:узкий} yollar çok tehlikeli. = Эти узкие дороги очень опасные.
    {Bunlar|Bular|Bunler:bu, о нескольких} çok pahalı, şunlar ucuz. = Эти очень дорогие, а те дешёвые.
    Güzel {bir|bu|ve:некий, один} gün, değil mi? = Прекрасный день, правда?
    Bu koltuk rahat {değil|yok|hayır:отрицание}, çok dar. = Это кресло неудобное, очень узкое. // Bu koltuk rahatsız, çok dar.
    Kapı dar {mı|mi|mu:вопрос}, geniş mi? = Дверь узкая или широкая? // Kapı dar mı yoksa geniş mi?
    Telefon yeni mi, {yoksa|ama|ve:или, в вопросе} eski mi? = Телефон новый или старый? // Telefon yeni mi, eski mi?
    Çay {ya da|ama|mı:или, без вопроса} kahve, lütfen. = Чай или кофе, пожалуйста. // Çay veya kahve, lütfen.
    Lamba güzel {ama|ya da|yoksa:но} çok pahalı. = Лампа красивая, но очень дорогая.
    Martı {küçük|küçükler|küçüklü:маленький} ama rahat bir pansiyon. = «Martı» — маленький, но удобный пансион.
    Nasıl {bir|bu|çok:перед словом «дом»} ev? Küçük ama güzel. = Что за дом? Маленький, но красивый.
    Bu eski {bir|bu|çok:некий, один} radyo ama çalışıyor. = Это старое радио, но оно работает.
    Fotoğraf önemli {değil|yok|hayır:отрицание}, imza önemli. = Фотография не важна, важна подпись.
    {Hangi|Nasıl|Ne:вопрос о выборе} öğrenci Ankaralı, bu mu? = Который студент из Анкары, этот?
    Bu {güzel|güzeller|güzelli:красивый} evler çok eski. = Эти красивые дома очень старые.
    Kitap {nasıl|hangi|kim:вопрос о качестве}? Çok önemli bir kitap. = Как книга? Очень важная книга. // Nasıl bir kitap? Çok önemli bir kitap.
    Burası çok {pis|pisler|pisli:грязный}, orası daha iyi. = Здесь очень грязно, там лучше.
    Bu köpek tehlikeli, {değil mi|yok mu|değil mı:не так ли}? = Эта собака опасная, правда?`]],
    c: [[``, `
    Bu rahat bir çanta ama pahalı. = Это удобная сумка, но дорогая.
    Hangi şarkı güzel, bu mu, şu mu? = Какая песня красивая, эта или та? // Hangi şarkı güzel, bu mu, o mu? // Hangi şarkı güzel, bu mu yoksa şu mu?
    Yol dar ve tehlikeli. = Дорога узкая и опасная. // Yol tehlikeli ve dar.
    Burası ünlü bir müze mi? = Это известный музей? // Bu ünlü bir müze mi?
    Kerem iyi bir makinist. = Керем — хороший механик.
    Bu kitaplar ucuz ama çok önemli. = Эти книги дешёвые, но очень важные.
    Hangi pencere pis? = Какое из окон грязное?
    Masa geniş değil, dar. = Стол не широкий, а узкий.
    Şu yaşlı doktor çok iyi. = Вон тот пожилой врач очень хороший. // O yaşlı doktor çok iyi.
    Bu koltuk rahat mı, rahatsız mı? = Это кресло удобное или неудобное? // Bu koltuk rahat mı yoksa rahatsız mı?
    Pansiyon nasıl? Eski ama çok rahat. = Как пансион? Старый, но очень удобный. // Nasıl bir pansiyon? Eski ama çok rahat.
    Eski eşyalar ucuz değil. = Старые вещи недешёвые.
    Çok güzel bir şarkı, değil mi? = Очень красивая песня, правда?
    Vapur büyük ama dolu. = Паром большой, но полный.
    Bu yeni bir ev değil ama çok rahat. = Это не новый дом, но очень удобный. // Bu ev yeni değil ama çok rahat.
    Çay ya da kahve, önemli değil. = Чай или кофе, неважно. // Çay veya kahve, önemli değil. // Çay mı kahve mi, önemli değil.
    Şu evler çok eski ve güzel. = Вон те дома очень старые и красивые. // O evler çok eski ve güzel.
    Eski lamba kalıyor, yeni lamba pahalı. = Старая лампа остаётся, новая лампа дорогая.
    Ucuz ama pis bir pansiyon. = Дешёвый, но грязный пансион.
    Bu pahalı koltuk rahat değil! = Это дорогое кресло неудобное! // Bu pahalı koltuk rahatsız!
    Bu önemli bir fotoğraf mı? = Это важная фотография?
    Nasıl bir araba? Eski ve ucuz. = Что за машина? Старая и дешёвая. // Nasıl araba? Eski ve ucuz.`]],
    d: [[`Перестройте фразу, подсказка в скобках`, `
    Bu yol dar. («это … дорога») => Bu dar bir yol. = Это узкая дорога.
    Bu şarkı ünlü. («это … песня») => Bu ünlü bir şarkı. = Это известная песня.
    Bu rahat bir koltuk. («это кресло …») => Bu koltuk rahat. = Это кресло удобное.
    Bu tehlikeli bir köpek. («эта собака …») => Bu köpek tehlikeli. = Эта собака опасная.
    Vapur büyük. Vapur eski. (одной фразой, «и») => Vapur büyük ve eski. = Паром большой и старый. // Vapur eski ve büyük.
    Koltuk eski. Koltuk rahat. (одной фразой, «но») => Koltuk eski ama rahat. = Кресло старое, но удобное.
    Yeni bir araba. (во множественном числе) => Yeni arabalar. = Новые машины.
    Önemli bir misafir. (во множественном числе) => Önemli misafirler. = Важные гости.
    Şu ev güzel. (о нескольких домах) => Şu evler güzel. = Вон те дома красивые.
    Masa dar. (наоборот) => Masa geniş. = Стол широкий.
    Pansiyon ucuz ve rahat. (всё наоборот) => Pansiyon pahalı ve rahatsız. = Пансион дорогой и неудобный.
    Bu kitap pahalı, şu kitap ucuz. (спросите, какая книга дешёвая) => Hangi kitap ucuz? = Какая книга дешёвая?
    Müze büyük ve güzel. (спросите, какой он) => Müze nasıl? = Какой там музей? // Müze nasıl bir müze?
    Telefon yeni mi? (или eski?) => Telefon yeni mi, eski mi? = Телефон новый или старый? // Telefon yeni mi yoksa eski mi?
    Bu ünlü bir avukat. (отрицание) => Bu ünlü bir avukat değil. = Это не знаменитый адвокат.
    Çanta büyük. Çanta ne kadar? (одной фразой: «эта …») => Bu büyük çanta ne kadar? = Сколько стоит эта большая сумка?`]]}],
  t4: [{a: [[`Ответьте на вопрос «где?»: поставьте слово в местный падеж`, `
    raf => rafta = на полке
    duvar => duvarda = на стене
    sandalye => sandalyede = на стуле
    salon => salonda = в гостиной
    kütüphane => kütüphanede = в библиотеке
    koridor => koridorda = в коридоре
    otel => otelde = в отеле
    hastane => hastanede = в больнице
    eczane => eczanede = в аптеке
    market => markette = в супермаркете
    lokanta => lokantada = в ресторане
    kafe => kafede = в кафе
    köy => köyde = в деревне
    durak => durakta = на остановке
    otobüs => otobüste = в автобусе
    tramvay => tramvayda = в трамвае
    tren => trende = в поезде
    uçak => uçakta = в самолёте
    bavul => bavulda = в чемодане
    kutu => kutuda = в коробке
    dosya => dosyada = в папке
    dolap => dolapta = в шкафу
    ağaç => ağaçta = на дереве
    Minsk => Minsk'te = в Минске
    İzmir => İzmir'de = в Измире
    İstanbul => İstanbul'da = в Стамбуле
    bu => bunda = в этом, на этом
    şu => şunda = вон в том, вон на том`]],
    b: [[``, `
    Şemsiye {otobüste|otobüsde|otobüsta:otobüs}, Elif! = Зонт в автобусе, Элиф!
    Murat {uçakta|uçakda|uçakte:uçak}. Bavul nerede? = Мурат в самолёте. А где чемодан?
    Çocuklar {köyde|köyda|köyte:köy}, büyük bir evde. = Дети в деревне, в большом доме.
    Doktor öğleden sonra {hastanede|hastaneda|hastanete:hastane}. = После обеда врач в больнице. // Öğleden sonra doktor hastanede.
    Süt {markette|marketta|marketde:market} ucuz, bakkalda pahalı. = В супермаркете молоко дешёвое, а в лавке дорогое. // Markette süt ucuz, bakkalda pahalı.
    Bavul {trende|trenda|trente:tren}, bilgisayar da bavulda. = Чемодан в поезде, а компьютер в чемодане. // Bavul trende, bilgisayar bavulda.
    Gözlük {dolapta|dolapda|dolapte:dolap}, gazete masada. = Очки в шкафу, а газета на столе.
    Para {bavulda|bavulde|bavulta:bavul}. Bavul nerede? = Деньги в чемодане. А где чемодан?
    Babam küçük bir {lokantada|lokantade|lokantata:lokanta} garson. = Мой папа — официант в маленьком ресторане. // Babam küçük lokantada garson.
    Eczane hangi {sokakta|sokakda|sokakte:sokak}? = На какой улице аптека?
    Anahtar {kutuda|kutude|kututa:kutu}, kutu rafta. = Ключ в коробке, а коробка на полке.
    Annem {Minsk'te|Minsk'de|Minsk'ta:Minsk}, babam gemide. = Моя мама в Минске, а папа на корабле.
    Tramvay {durakta|durakda|durakte:durak}, hadi! = Трамвай на остановке, давай скорее! // Hadi, tramvay durakta!
    Kahve {salonda|salonde|salonta:salon}, çay mutfakta. = Кофе в гостиной, а чай на кухне.
    Eski fotoğraflar {duvarda|duvarde|duvarta:duvar}, yeni fotoğraflar telefonda. = Старые фотографии на стене, а новые в телефоне.
    Kedi yine {sandalyede|sandalyeda|sandalyete:sandalye}! = Кошка опять на стуле!
    Öğretmen sınıfta, öğrenciler {kütüphanede|kütüphaneda|kütüphanete:kütüphane}. = Учитель в классе, а студенты в библиотеке.
    {Burası|Burada|Nerede:это место} eczane mi, market mi? = Здесь аптека или супермаркет?
    Tuvalet {nerede|nereli|kim:в каком месте}? Koridorda. = Где туалет? В коридоре.
    Üniversite {İzmir'de|İzmir'da|İzmir'te:İzmir}, ev İstanbul'da. = Университет в Измире, а дом в Стамбуле.
    Postacı {kapıda|kapıde|kapıta:kapı}. İmza, lütfen! = Почтальон у двери. Распишитесь, пожалуйста!
    Rezervasyon {dosyada|dosyade|dosyata:dosya}, dosya ofiste. = Бронь в папке, а папка в офисе.`]],
    c: [[``, `
    Abi, durak nerede? = Аби, где остановка? // Durak nerede, abi?
    Bavul koridorda, kapıda. = Чемодан в коридоре, у двери.
    Annem eczanede, babam markette. = Моя мама в аптеке, а папа в супермаркете.
    Burası neresi? Hastane mi? = Что это за место? Больница?
    Anahtar kapıda, para masada. Görüşürüz! = Ключ в двери, деньги на столе. Увидимся! // Anahtar kapıda, para masada. Görüşmek üzere!
    Otel küçük bir köyde. = Отель в маленькой деревне. // Otel küçük köyde.
    Kafe dar bir sokakta. = Кафе на узкой улице. // Kafe dar sokakta.
    Şemsiye nerede? Öğleden sonra yağmur var. = Где зонт? После обеда дождь.
    Çocuklar bahçede, kedi ağaçta. = Дети в саду, а кошка на дереве.
    Para çantada, çanta sandalyede. = Деньги в сумке, а сумка на стуле.
    Ayşe tramvayda, Elif otobüste. = Айше в трамвае, а Элиф в автобусе.
    Turistler müzede, otobüs durakta. = Туристы в музее, а автобус на остановке.
    Kahve kafede pahalı, evde ucuz. = Кофе в кафе дорогой, а дома дешёвый. // Kafede kahve pahalı, evde ucuz. // Kahve kafede pahalı ama evde ucuz.
    Rezervasyon dosyası nerede? Ofiste, rafta. = Где папка с бронями? В офисе, на полке.
    Bilgisayar odada, küçük masada. = Компьютер в комнате, на маленьком столе. // Bilgisayar odada, küçük bir masada.
    Babam Antalya'da, büyük bir otelde. = Мой папа в Анталье, в большом отеле. // Babam Antalya'da, büyük otelde.
    Eski fotoğraf hangi kitapta? = В какой книге старая фотография?
    Kalk! Kahvaltı masada. = Вставай! Завтрак на столе.
    Affedersiniz, dikte hangi sınıfta? = Извините, в каком классе диктант?
    Tren Ankara'da, uçak İzmir'de. = Поезд в Анкаре, а самолёт в Измире.
    Öğretmen okulda, kütüphanede. = Учитель в школе, в библиотеке.
    Orası çok güzel! Neresi, köy mü? = Там очень красиво! Что это за место, деревня? // Orası çok güzel! Orası neresi, köy mü?`]],
    d: [[`Ответьте или перестройте фразу, подсказка в скобках`, `
    Anahtar nerede? (kutu) => Anahtar kutuda. = Ключ в коробке. // Kutuda.
    Turistler nerede? (otobüs) => Turistler otobüste. = Туристы в автобусе. // Otobüste. // Onlar otobüste.
    Annen nerede? (hastane) => Annem hastanede. = Моя мама в больнице. // Hastanede. // O hastanede.
    Doktor nerede? (uçak) => Doktor uçakta. = Врач в самолёте. // Uçakta. // O uçakta.
    Kahvaltı nerede? (salon, büyük masa) => Kahvaltı salonda, büyük masada. = Завтрак в гостиной, на большом столе. // Salonda, büyük masada.
    Eski gazeteler nerede? (raf) => Eski gazeteler rafta. = Старые газеты на полке. // Rafta.
    Postacı evde. (уже не там, а на durak) => Postacı durakta. = Почтальон на остановке. // Postacı evde değil, durakta.
    Gözlük masada. (уже не там, а в bavul) => Gözlük bavulda. = Очки в чемодане. // Gözlük masada değil, bavulda.
    Bavullar otelde. (спросите, где они) => Bavullar nerede? = Где чемоданы?
    Ofis Ankara'da. (спросите, где он) => Ofis nerede? = Где офис?
    Burası lokanta. (спросите, что это за место) => Burası neresi? = Что это за место?
    Otel sokakta. Sokak dar. (одной фразой) => Otel dar bir sokakta. = Отель на узкой улице. // Otel dar sokakta.
    Kafe köyde. Köy güzel. (одной фразой) => Kafe güzel bir köyde. = Кафе в красивой деревне. // Kafe güzel köyde.
    Dosya dolapta. Dolap eski. (одной фразой) => Dosya eski dolapta. = Папка в старом шкафу. // Dosya eski bir dolapta.
    Lokanta otelde. Otel İzmir'de. (одной фразой: «в отеле в Измире») => Lokanta İzmir'de bir otelde. = Ресторан в отеле в Измире. // Lokanta İzmir'de, otelde. // Lokanta İzmir'de, bir otelde.
    Rezervasyon bu dosyada. (спросите, в какой папке) => Rezervasyon hangi dosyada? = В какой папке бронь?`]]}, {a: [[`Соберите фразу: место, предмет и «есть» или «нет». Где стоит вопрос, задайте вопрос`, `
    banyo, havlu, есть => banyoda havlu var = в ванной есть полотенце
    koridor, ayna, нет => koridorda ayna yok = в коридоре нет зеркала
    otel, lokanta, есть? => otelde lokanta var mı? = в отеле есть ресторан?
    sınıf, harita, нет? => sınıfta harita yok mu? = в классе нет карты?
    yatak, iki yastık, есть => yatakta iki yastık var = на кровати две подушки
    raf, bardak, нет => rafta bardak yok = на полке нет стаканов
    balkon, çiçek, есть => balkonda çiçek var = на балконе есть цветы
    uçak, televizyon, есть? => uçakta televizyon var mı? = в самолёте есть телевизор?
    alt kat, tuvalet, есть => alt katta tuvalet var = на нижнем этаже есть туалет
    üst kat, klima, нет => üst katta klima yok = на верхнем этаже нет кондиционера
    köy, eczane, нет => köyde eczane yok = в деревне нет аптеки
    otobüs, Wi-Fi, есть? => otobüste Wi-Fi var mı? // otobüste wifi var mı? = в автобусе есть вай-фай?
    mutfak, tabak, нет? => mutfakta tabak yok mu? = на кухне нет тарелок?
    salon, kanepe, есть => salonda kanepe var = в гостиной есть диван
    her oda, perde, есть => her odada perde var = в каждой комнате есть шторы
    kutu, para, нет => kutuda para yok = в коробке нет денег
    bavul, gözlük, есть? => bavulda gözlük var mı? = в чемодане есть очки?
    tren, yer, нет => trende yer yok = в поезде нет мест
    pansiyon, balkon, нет? => pansiyonda balkon yok mu? = в пансионе нет балкона?
    duvar, saat, есть => duvarda saat var = на стене есть часы
    hastane, kafe, есть? => hastanede kafe var mı? = в больнице есть кафе?`]],
    b: [[``, `
    Maalesef odada klima {yok|değil|hayır:этого нет} ama balkon var. = К сожалению, в номере нет кондиционера, зато есть балкон. // Odada maalesef klima yok ama balkon var.
    Banyoda havlu var {mı|mi|mu:вопрос}? = В ванной есть полотенце?
    Bu televizyon {değil|yok|hayır:отрицание}, bilgisayar. = Это не телевизор, а компьютер.
    Anne, dolapta bardak yok {mu|mı|mü:вопрос}? = Мама, в шкафу нет стаканов?
    Üst katta iki {banyo|banyolar|banyoler:ванная} var. = На верхнем этаже две ванные.
    Balkonda çok {çiçek|çiçekler|çiçeklar:цветок} var, çok güzel! = На балконе много цветов, очень красиво!
    {Duvarda|Duvarde|Duvarta:duvar} büyük bir harita var. = На стене большая карта.
    Wi-Fi var ama şifre {yok|değil|hayır:этого нет}! = Вай-фай есть, а пароля нет!
    Burada eczane {yok|değil|hayır:этого нет}, eczane büyük sokakta. = Здесь нет аптеки, аптека на большой улице.
    {Burada|Burası|Bu:в этом месте} tuvalet var mı, abi? = Здесь есть туалет, аби? // Abi, burada tuvalet var mı?
    Perdeler eski {değil|yok|hayır:отрицание}, yeni. = Шторы не старые, а новые.
    Her {odada|odalarda|odade:oda} ayna ve saat var. = В каждой комнате есть зеркало и часы.
    Otobüste yer {var|değil|burada:это есть} mı? = В автобусе есть места?
    Baba, dolapta {ne|hangi|nasıl:вопрос о вещи} var? = Папа, что в шкафу? // Dolapta ne var, baba?
    Kafede süt yok, {markette|marketta|marketde:market} var. = В кафе молока нет, есть в супермаркете. // Süt kafede yok, markette var.
    Yatakta yastık {yok|değil|hayır:этого нет}, yastıklar kanepede. = На кровати нет подушек, подушки на диване.
    Havlu mu? Evet, {var|değil|hayır:это есть}, buyurun! = Полотенце? Да, есть, прошу!
    Burada müze var mı? Hayır, {yok|değil|hayır:этого нет}. = Здесь есть музей? Нет, музея нет. // Burada müze var mı? Yok. // Burada müze var mı? Hayır.
    Salonda perde var {mı|mi|mu:вопрос}, yok mu? = В гостиной есть шторы или нет? // Salonda perde var mı yoksa yok mu?
    Alt {katta|katda|katte:kat} ne var? Lokanta ve salon. = Что на нижнем этаже? Ресторан и гостиная.
    {Sokakta|Sokakda|Sokakte:sokak} çok araba var, çocuklar bahçede. = На улице много машин, дети в саду.
    Kahvaltı {var|değil|nasıl:это есть} ama çay yok, maalesef. = Завтрак есть, а чая, к сожалению, нет. // Kahvaltı var ama maalesef çay yok. // Kahvaltı var ama çay maalesef yok.`]],
    c: [[``, `
    Odada saat yok mu? = В номере нет часов?
    Burada Wi-Fi var mı? Şifre ne? = Здесь есть вай-фай? Какой пароль? // Burada wifi var mı? Şifre ne?
    Mutfakta bardak yok, bardaklar salonda. = На кухне нет стаканов, стаканы в гостиной.
    Maalesef balkon yok ama manzara güzel. = К сожалению, балкона нет, но вид красивый. // Maalesef balkon yok ama manzara çok güzel.
    Banyoda ayna var ama havlu yok. = В ванной есть зеркало, но нет полотенца.
    Köyde hastane var mı? = В деревне есть больница?
    Bakın, bahçede çok çiçek var! = Посмотрите, в саду много цветов!
    Üst katta iki oda ve bir banyo var. = На верхнем этаже две комнаты и ванная. // Üst katta iki oda ve banyo var.
    Bavulda ne var? Kitaplar ve gözlük. = Что в чемодане? Книги и очки. // Bavulda ne var? Kitap ve gözlük.
    Saat duvarda, harita masada. = Часы на стене, а карта на столе.
    Otobüste klima var mı? = В автобусе есть кондиционер?
    Her odada balkon var mı? = В каждом номере есть балкон?
    Çay yok ama sütlü kahve var. = Чая нет, зато есть кофе с молоком.
    Bu yatak değil, eski bir kanepe. = Это не кровать, а старый диван.
    Kanepede bir kedi ve iki yastık var. = На диване кошка и две подушки. // Kanepede iki yastık ve bir kedi var. // Kanepede kedi ve iki yastık var.
    Burada durak yok, durak şu sokakta. = Здесь нет остановки, остановка на той улице. // Burada durak yok, durak o sokakta.
    Sınıfta çok öğrenci var ama öğretmen yok. = В классе много учеников, но нет учителя. // Sınıfta öğrenci çok ama öğretmen yok.
    Otelde lokanta var mı? Evet, alt katta. = В отеле есть ресторан? Да, на нижнем этаже.
    Ayna var, saat yok, perde de yok. = Зеркало есть, часов нет, штор тоже нет.
    Balkonda masa var ama sandalye yok. = На балконе есть стол, но нет стульев.
    Affedersiniz, odada ışık yok. = Извините, в номере нет света.
    Dolapta havlu var mı? Bakın, burada! = В шкафу есть полотенце? Посмотрите, вот здесь! // Dolapta havlu var mı? Bakın, işte burada!`]],
    d: [[`Перестройте или ответьте, подсказка в скобках`, `
    Salonda televizyon var. (вопрос) => Salonda televizyon var mı? = В гостиной есть телевизор?
    Odada havlu yok. (удивитесь: «разве нет?») => Odada havlu yok mu? = В номере нет полотенца?
    Bahçede kedi var. (а сегодня её там нет) => Bahçede kedi yok. = В саду нет кошки. // Kedi bahçede yok.
    Burada durak var. (вы ошиблись, остановки нет) => Burada durak yok. = Здесь нет остановки.
    Balkonda çiçekler var. (их два) => Balkonda iki çiçek var. = На балконе два цветка.
    Kütüphanede kitaplar var. (их много) => Kütüphanede çok kitap var. = В библиотеке много книг. // Kütüphanede birçok kitap var.
    Yastık dolapta. (начните с места) => Dolapta yastık var. = В шкафу есть подушка. // Dolapta bir yastık var.
    Harita bavulda. (начните с места) => Bavulda harita var. = В чемодане есть карта. // Bavulda bir harita var.
    Banyoda ayna var. (начните с предмета) => Ayna banyoda. = Зеркало в ванной.
    Otelde klima var mı? (ответьте «да» целой фразой) => Evet, otelde klima var. = Да, в отеле есть кондиционер. // Evet, var.
    Köyde eczane var mı? (ответьте «нет» целой фразой) => Hayır, köyde eczane yok. = Нет, в деревне нет аптеки. // Hayır, yok.
    Odada televizyon yok. Odada radyo var. (одной фразой, «но») => Odada televizyon yok ama radyo var. = В номере нет телевизора, но есть радио.
    Rafta tabak var. Rafta bardak var. (одной фразой, «и») => Rafta tabak ve bardak var. = На полке есть тарелки и стаканы. // Rafta bardak ve tabak var.
    Evet, trende lokanta var. (задайте вопрос к ответу) => Trende lokanta var mı? = В поезде есть ресторан?
    Çantada kitap ve para var. (спросите, что там) => Çantada ne var? = Что в сумке?
    Bu ayna. (скажите, что это не так) => Bu ayna değil. = Это не зеркало.`]]}, {a: [[`Скажите, у кого вещь или где она. Если сказано, задайте вопрос «там ли?» или ответьте «не там»`, `
    Ayşe => Ayşe'de = у Айше
    Murat => Murat'ta = у Мурата
    Elif => Elif'te = у Элиф
    Hasan => Hasan'da = у Хасана
    Mehmet Bey => Mehmet Bey'de = у Мехмет-бея
    Nermin Hanım => Nermin Hanım'da = у Нермин-ханым
    annem => annemde = у моей мамы
    babam => babamda = у моего папы
    garson => garsonda = у официанта
    komşu => komşuda = у соседа
    çocuk => çocukta = у ребёнка
    avukat => avukatta = у адвоката
    ben => bende = у меня
    siz => sizde = у вас
    o => onda = у него, у неё
    onlar => onlarda = у них
    kim => kimde = у кого
    banka, там ли? => bankada mı? = в банке?
    kantin, там ли? => kantinde mi? = в столовой?
    cep, там ли? => cepte mi? = в кармане?
    araba, там ли? => arabada mı? = в машине?
    tuvalet, не там => tuvalette değil = не в туалете
    bina, не там => binada değil = не в здании
    cüzdan, не там => cüzdanda değil = не в кошельке`]],
    b: [[``, `
    Cüzdan {bende|benda|bente:ben} değil, çantada. = Кошелёк не у меня, а в сумке.
    Biletler {kimde|kimda|kimte:kim}, Ayşe'de mi? = У кого билеты, у Айше?
    Yedek anahtar {komşuda|komşude|komşuta:komşu}. = Запасной ключ у соседа.
    Elif ofiste {değil|hayır|mı:отрицание места}, şimdi bankada. = Элиф не в офисе, она сейчас в банке. // Elif ofiste yok, şimdi bankada.
    Şemsiye {sende|senda|sente:sen} mi? Yağmur var! = Зонт у тебя? Идёт дождь!
    Kahve {sizde|sizda|sizte:siz} ne kadar? = Сколько у вас стоит кофе? // Sizde kahve ne kadar?
    Para {onda|oda|onde:o} değil, bizde. = Деньги не у него, а у нас.
    Amca evde {mi|mı|mü:вопрос}, bahçede mi? = Дядя дома или в саду? // Amca evde mi yoksa bahçede mi?
    Affedersiniz, tuvalet alt katta {mı|mi|mu:вопрос}? = Извините, туалет на нижнем этаже?
    {Bizde|Bizda|Bizte:biz} yedek anahtar yok, maalesef. = У нас нет запасного ключа, к сожалению. // Maalesef bizde yedek anahtar yok. // Bizde maalesef yedek anahtar yok.
    Kantin bu {binada|binade|binata:bina} mı? = Столовая в этом здании?
    Dosya {Murat'ta|Murat'da|Murat'te:Murat}, o da kütüphanede. = Папка у Мурата, а он в библиотеке.
    Sende para var {mı|mi|mu:вопрос}? Bende yok. = У тебя есть деньги? У меня нет.
    Fotoğraflar {onlarda|onlarde|onlarta:onlar} değil, Selin'de. = Фотографии не у них, а у Селин.
    Bavul arabada {değil|hayır|mi:отрицание места}, otobüste. = Чемодан не в машине, а в автобусе.
    Yiyecek {çantada|çantade|çantata:çanta}, su da bende. = Еда в сумке, а вода у меня. // Yiyecek çantada, su bende.
    Bende {sadece|değil|yok:только} iki bilet var. = У меня только два билета.
    Kedi {orada|orası|orata:в том месте} değil, burada! = Кошка не там, а здесь!
    {Cepte|Cepde|Cepta:cep} sadece telefon var. = В кармане только телефон. // Cepte sadece bir telefon var.
    {Kimde|Kimda|Kimte:kim} kalem var? İmza, lütfen. = У кого есть ручка? Распишитесь, пожалуйста. // Kalem kimde var? İmza, lütfen.
    Sözlük {Elif'te|Elif'de|Elif'ta:Elif} yok, bende var. = У Элиф словаря нет, у меня есть. // Elif'te sözlük yok, bende var.
    Para yok, çünkü cüzdan {evde|evda|evte:ev}. = Денег нет, потому что кошелёк дома.`]],
    c: [[``, `
    Yağmur var! Şemsiye kimde? = Дождь идёт! У кого зонт?
    Dosya ofiste değil. = Папка не в офисе.
    Sizde harita var mı? = У вас есть карта?
    Telefon sende değil mi? Nerede? = Разве телефон не у тебя? Где он? // Telefon sende değil mi? O nerede?
    Mehmet amca bakkalda mı? = Дядя Мехмет в лавке?
    Biletler bizde, para onlarda. = Билеты у нас, а деньги у них. // Bilet bizde, para onlarda.
    Cüzdan cepte mi, çantada mı? = Кошелёк в кармане или в сумке? // Cüzdan cepte mi yoksa çantada mı?
    Dondurma sadece kafede var. = Мороженое есть только в кафе. // Sadece kafede dondurma var.
    Yedek anahtar bende değil, Ayşe'de. = Запасной ключ не у меня, а у Айше.
    Tuvalet burada değil, üst katta. = Туалет не здесь, а на верхнем этаже.
    Annem şimdi evde değil, hastanede. = Моя мама сейчас не дома, она в больнице. // Annem evde değil, şimdi hastanede. // Şimdi annem evde değil, hastanede. // Annem şimdi evde yok, hastanede.
    O şimdi bankada, çünkü para yok. = Он сейчас в банке, потому что нет денег. // Şimdi o bankada, çünkü para yok. // Şimdi bankada, çünkü para yok.
    Bu binada banka var mı? = В этом здании есть банк? // Bu binada bir banka var mı?
    Orada iyi bir lokanta var mı? = Там есть хороший ресторан? // Orada iyi lokanta var mı?
    Bavul kimde, Murat'ta mı? = У кого чемодан, у Мурата?
    Kantinde çorba yok mu? = В столовой нет супа?
    Her şey bavulda, sadece şemsiye bende. = Всё в чемодане, только зонт у меня.
    Çocuklar bahçede değil, orada, sokakta. = Дети не в саду, они там, на улице.
    Evde yiyecek var mı? = Дома есть еда?
    Bilgisayar tamirde, telefon Selin'de. = Компьютер в ремонте, а телефон у Селин.
    Onda bilet yok, bizde beş bilet var. = У него нет билета, а у нас пять билетов. // Onda bilet yok ama bizde beş bilet var.`]],
    d: [[`Перестройте или ответьте, подсказка в скобках`, `
    Biletler çantada. (спросите, там ли они) => Biletler çantada mı? = Билеты в сумке?
    Cüzdan sende. (спросите, у него ли он) => Cüzdan onda mı? = Кошелёк у него?
    Anne mutfakta. (не там, а на balkon) => Anne mutfakta değil, balkonda. = Мама не на кухне, а на балконе.
    Tuvalet burada. (не здесь, а «там») => Tuvalet burada değil, orada. = Туалет не здесь, а там.
    Gazete bende. (спросите, у кого она) => Gazete kimde? = У кого газета? // Kimde gazete?
    Bende harita var. (скажите о нас) => Bizde harita var. = У нас есть карта.
    Onda bilet var. (скажите, что у них билетов нет) => Onlarda bilet yok. = У них нет билетов.
    Hesap kimde? (garson) => Hesap garsonda. = Счёт у официанта. // Garsonda.
    Doktor hastanede mi? (нет, eczane) => Hayır, hastanede değil, eczanede. = Нет, не в больнице, а в аптеке. // Hayır, doktor hastanede değil, eczanede.
    Para sende mi? (нет, annem) => Hayır, bende değil, annemde. = Нет, не у меня, а у мамы. // Hayır, para bende değil, annemde.
    Kantin alt katta mı? (нет, üst kat) => Hayır, alt katta değil, üst katta. = Нет, не на нижнем этаже, а на верхнем. // Hayır, kantin alt katta değil, üst katta.
    Elif bankada mı? (или ofis?) => Elif bankada mı, ofiste mi? = Элиф в банке или в офисе? // Elif bankada mı yoksa ofiste mi?
    Sizde Wi-Fi var mı? (ответьте «да» целой фразой) => Evet, bizde Wi-Fi var. = Да, у нас есть вай-фай. // Evet, bizde wifi var. // Evet, var.
    Sende kalem var mı? (ответьте «нет» целой фразой) => Hayır, bende kalem yok. = Нет, у меня нет ручки. // Hayır, bende yok. // Hayır, yok.
    Dosya Ayşe'de. (не у неё, а у Murat) => Dosya Ayşe'de değil, Murat'ta. = Папка не у Айше, а у Мурата.
    Amca bahçede. (спросите, где он) => Amca nerede? = Где дядя?`]]}],
  t05: [{a: [[`Скажите, сколько: напишите число словом и поставьте предмет`, `
    4, misafir => dört misafir = четыре гостя
    7, gün => yedi gün = семь дней
    9, kişi => dokuz kişi = девять человек
    12, sandalye => on iki sandalye = двенадцать стульев
    11, öğrenci => on bir öğrenci = одиннадцать студентов
    13, elma => on üç elma = тринадцать яблок
    8, durak => sekiz durak = восемь остановок
    6, yastık => altı yastık = шесть подушек
    10, dakika => on dakika = десять минут
    5, bilet => beş bilet = пять билетов
    2, bardak, çay => iki bardak çay = два стакана чая
    1, tabak, çorba => bir tabak çorba = тарелка супа
    3, tane, yumurta => üç tane yumurta = три яйца
    8, tane, simit => sekiz tane simit = восемь симитов
    сколько?, oda => kaç oda = сколько комнат
    сколько?, gün => kaç gün = сколько дней
    несколько, fotoğraf => birkaç fotoğraf = несколько фотографий
    много, otel => çok otel // birçok otel = много отелей
    эти, 2, büyük, bavul => bu iki büyük bavul = эти два больших чемодана
    те, 3, eski, ev => şu üç eski ev // o üç eski ev = те три старых дома
    0, bilet => sıfır bilet = ноль билетов`]],
    b: [[``, `
    Masada altı {tabak|tabaklar|tabakler:тарелка} var. = На столе шесть тарелок.
    Arabada {kaç|kim|ne:сколько} kişi var? = Сколько человек в машине?
    Dokuz {kişi|kişiler|kişilar:человек} var, masa küçük. = Народу девять человек, а стол маленький.
    Bu iki {bavul|bavullar|bavuller:чемодан} çok eski. = Эти два чемодана очень старые.
    İki {bardak|bardaklar|bardakta:стакан} çay, bir kahve, lütfen. = Два стакана чая и кофе, пожалуйста.
    Bir {tabak|tabaklar|tabakta:тарелка} çorba ve ekmek, lütfen. = Тарелку супа и хлеб, пожалуйста.
    On {bir|birler|birkaç:11} öğrenci var, öğretmen yok. = Студентов одиннадцать, а учителя нет. // On bir öğrenci var ama öğretmen yok.
    Dolapta {birkaç|kaç|hangi:несколько} yumurta var. = В шкафу есть несколько яиц. // Dolapta birkaç tane yumurta var.
    İki çay ve birer {simit|simitler|simitlar:симит}, lütfen. = Два чая и каждому по симиту, пожалуйста. // İki çay, birer simit, lütfen. // İki çay ve birer tane simit, lütfen.
    Dört artı beş {dokuz|sekiz|on:9}. = Четыре плюс пять — девять.
    Pansiyonda yedi oda var ama sekiz {misafir|misafirler|misafirlar:гость} var! = В пансионе семь комнат, а гостей восемь! // Pansiyonda yedi oda, sekiz misafir var! // Pansiyonda yedi oda var, sekiz misafir var!
    Kutuda kaç {bardak|bardaklar|bardakler:стакан} var? On tane. = Сколько стаканов в коробке? Десять. // Kutuda kaç tane bardak var? On tane. // Kutuda kaç bardak var? On.
    Evde birçok eski {kitap|kitaplar|kitapler:книга} var. = Дома много старых книг. // Evde çok eski kitap var.
    Bu {üç|üçü|birer:3} eski fotoğraf annemde. = Эти три старые фотографии у моей мамы.
    Üç kişi var ama sadece iki {bilet|biletler|biletlar:билет} var. = Людей трое, а билетов только два.
    Bahçede çok {ağaç|ağaçlar|ağaçler:дерево} yok, sadece iki tane. = В саду не так много деревьев, только два.
    İstanbul'da kaç {gün|günler|günlar:день}? Beş gün. = Сколько дней в Стамбуле? Пять дней.
    Sınıfta {on üç|üç on|on ve üç:13} sandalye var. = В классе тринадцать стульев.
    Bir tabak fazla, {altı|altılar|altısı:6} kişi var. = Одна тарелка лишняя, людей шесть.
    Odada {kaç|kaçlar|kim:сколько} yatak var? = Сколько в номере кроватей? // Odada kaç tane yatak var?
    Dolapta {ne kadar|kaç|kim:сколько, не поштучно} bal var? Sadece biraz. = Сколько мёда в шкафу? Только немного.
    Eyvah, dört {kişi|kişiler|kişide:человек} var, sandalye iki tane! = Ой, человек четверо, а стула два! // Eyvah, dört kişi var, iki sandalye var! // Eyvah, dört kişi var ama iki sandalye var!`]],
    c: [[``, `
    Balkonda dört sandalye var. = На балконе четыре стула. // Balkonda dört tane sandalye var.
    Otobüste kaç bavul var? = Сколько чемоданов в автобусе? // Otobüste kaç tane bavul var?
    Bir bardak su, lütfen. = Стакан воды, пожалуйста.
    Üç kahve ve bir çay, lütfen. = Три кофе и один чай, пожалуйста. // Üç kahve, bir çay, lütfen.
    Pansiyonda dokuz oda var. = В пансионе девять комнат.
    Yedi artı beş on iki. = Семь плюс пять — двенадцать.
    On eksi on sıfır. = Десять минус десять — ноль.
    Bende iki bilet var. = У меня два билета. // Bende iki tane bilet var.
    İki çocuk bahçede, bir çocuk evde. = Два ребёнка в саду, один ребёнок дома.
    Üç anahtar kimde? = У кого три ключа? // Kimde üç anahtar var?
    Bu iki telefon çok eski. = Эти два телефона очень старые.
    Bahçede beş büyük ağaç var. = В саду пять больших деревьев.
    Bu evde altı kişi var. = В этом доме шесть человек.
    Eyvah, bir yastık fazla! = Ой, одна подушка лишняя!
    Sınıfta on üç öğrenci ve bir öğretmen var. = В классе тринадцать студентов и один учитель.
    Kutuda kaç simit var? Sekiz tane. = Сколько симитов в коробке? Восемь штук. // Kutuda kaç tane simit var? Sekiz tane.
    Masada çok kitap ve birkaç kalem var. = На столе много книг и несколько ручек. // Masada birçok kitap ve birkaç kalem var.
    On bir misafir var ama on tabak var. = Гостей одиннадцать, а тарелок десять. // On bir misafir var, on tabak var. // On bir misafir ve on tabak var.
    Burada birkaç kafe ve bir lokanta var. = Здесь несколько кафе и один ресторан.
    Herkes salonda, sadece iki misafir odada. = Все в гостиной, только два гостя в номере.
    Durakta yedi kişi var ama otobüs yok. = На остановке семь человек, а автобуса нет. // Durakta yedi kişi var, otobüs yok.`]],
    d: [[`Перестройте или ответьте, подсказка в скобках. Числа пишите словами`, `
    Odada yataklar var. (их 3) => Odada üç yatak var. = В номере три кровати. // Odada üç tane yatak var.
    Burada turistler var. (их 8) => Burada sekiz turist var. = Здесь восемь туристов. // Burada sekiz tane turist var.
    Masada tabaklar var. (их 12) => Masada on iki tabak var. = На столе двенадцать тарелок. // Masada on iki tane tabak var.
    Salonda misafirler var. (спросите, сколько) => Salonda kaç misafir var? = Сколько гостей в гостиной?
    Dolapta bardaklar var. (их несколько) => Dolapta birkaç bardak var. = В шкафу несколько стаканов.
    Sokakta arabalar var. (их много) => Sokakta çok araba var. = На улице много машин. // Sokakta birçok araba var.
    Bahçede iki çocuk var. (просто «дети», без числа) => Bahçede çocuklar var. = В саду дети.
    Çantada dört kitap var. (спросите, сколько) => Çantada kaç kitap var? = Сколько книг в сумке? // Çantada kaç tane kitap var?
    Evde kaç kişi var? (5) => Evde beş kişi var. = Дома пять человек. // Beş kişi var. // Beş kişi.
    Durakta kaç otobüs var? (2) => Durakta iki otobüs var. = На остановке два автобуса. // İki otobüs var. // İki otobüs. // İki tane.
    Sende kaç bilet var? (1) => Bende bir bilet var. = У меня один билет. // Bir bilet var. // Bende bir tane bilet var. // Bende bir tane var. // Bir tane.
    Bu bavul eski. (эти, их 2) => Bu iki bavul eski. = Эти два чемодана старые.
    Şu fotoğraf çok güzel. (те, их 3) => Şu üç fotoğraf çok güzel. = Те три фотографии очень красивые.
    Altı elma var. (скажите то же с «штук») => Altı tane elma var. = Есть шесть яблок.
    Bir çay, lütfen. (4 стакана) => Dört bardak çay, lütfen. = Четыре стакана чая, пожалуйста.
    Sekiz artı üç kaç? (посчитайте) => Sekiz artı üç on bir. = Восемь плюс три — одиннадцать. // On bir.`]]}, {a: [[`Напишите число, цену или количество словами`, `
    34 => otuz dört
    59 => elli dokuz
    62 => altmış iki
    77 => yetmiş yedi
    85 => seksen beş
    91 => doksan bir
    18 => on sekiz
    101 => yüz bir
    120 => yüz yirmi
    365 => üç yüz altmış beş
    480 => dört yüz seksen
    999 => dokuz yüz doksan dokuz
    1100 => bin yüz
    2400 => iki bin dört yüz
    10 500 => on bin beş yüz
    45 000 => kırk beş bin
    600 000 => altı yüz bin
    3 000 000 => üç milyon
    43 lira => kırk üç lira = сорок три лиры
    750 lira => yedi yüz elli lira = семьсот пятьдесят лир
    0,5 kilo, et => yarım kilo et = полкило мяса
    1,5 kilo, portakal => bir buçuk kilo portakal = полтора кило апельсинов
    3,5 litre, süt => üç buçuk litre süt = три с половиной литра молока
    2, şişe, su => iki şişe su = две бутылки воды
    4, paket, çay => dört paket çay = четыре пачки чая`]],
    b: [[``, `
    Bu eski lamba sadece {yüz|bir yüz|yüzler:100} lira! = Эта старая лампа стоит всего сто лир!
    Otel {bin|bir bin|binler:1000} lira, pansiyon altı yüz lira. = Отель стоит тысячу лир, а пансион шестьсот.
    {Yarım|Buçuk|Bir yarım:0,5} kilo zeytin, lütfen. = Полкило маслин, пожалуйста.
    İki {buçuk|buçuklar|ve yarım:0,5} kilo domates, lütfen. = Два с половиной кило помидоров, пожалуйста.
    Taze simit on beş {lira|liralar|liraler:лира, цена}. = Свежий симит стоит пятнадцать лир.
    Üç {şişe|şişeler|şişede:бутылка} süt var, hepsi ne kadar? = Вот три бутылки молока, сколько всё вместе?
    Bu beyaz peynir {kaç|hangi|nasıl:сколько} lira, taze mi? = Сколько лир стоит этот белый сыр, он свежий? // Bu beyaz peynir ne kadar, taze mi?
    Kilosu ne {kadar|kaç|tane:вопрос о цене}, abi? = Почём килограмм, аби? // Kilosu kaç lira, abi?
    Toplam yüz {kırk|kırkı|kırklar:40} lira, indirim yok. = Всего сто сорок лир, скидки нет.
    Elma {yetmiş beş|beş yetmiş|yetmiş ve beş:75} lira, üzüm doksan. = Яблоки по семьдесят пять лир, виноград по девяносто.
    Telefon {on iki bin|iki on bin|on iki binler:12 000} lira, pahalı mı? = Телефон стоит двенадцать тысяч лир, это дорого?
    Bir {litre|litreler|litrede:литр} süt, bir paket çay, lütfen. = Литр молока и пачку чая, пожалуйста.
    Bende bozuk para {yok|değil|hayır:этого нет}, sadece iki yüz lira var. = У меня нет мелочи, есть только двести лир.
    İndirim var {mı|mi|mu:вопрос}? Seksen lira, tamam mı? = Скидка есть? Восемьдесят лир, хорошо?
    Bu fiyat çok {fazla|buçuk|kaç:слишком большой}, altı yüz lira olmaz! = Эта цена слишком большая, шестьсот лир не пойдёт!
    Bir {buçuk|ve yarım|buçuklar:0,5} litre su kırk lira. = Полтора литра воды стоят сорок лир.
    Pazarda domates {otuz|otuzlar|otuzda:30} lira, markette elli. = На рынке помидоры стоят тридцать лир, а в супермаркете пятьдесят. // Domates pazarda otuz lira, markette elli.
    Müze kaç {lira|liralar|lirada:лира}, sizde bilet var mı? = Сколько лир стоит музей, у вас есть билеты? // Müze ne kadar, sizde bilet var mı?
    Kira on sekiz {bin|binler|bir bin:1000} lira, çok pahalı! = Аренда — восемнадцать тысяч лир, очень дорого!
    Dört kahve, {toplam|tane|buçuk:всего} iki yüz seksen lira. = Четыре кофе, всего двести восемьдесят лир. // Dört kahve, hepsi iki yüz seksen lira.
    {Dört yüz|Yüz dört|Dört yüzler:400} lira çok, üç yüz elli olur mu? = Четыреста лир много, а за триста пятьдесят можно?
    İki paket {şeker|şekerler|şekeri:сахар} ne kadar? = Сколько стоят две пачки сахара?`]],
    c: [[``, `
    Bu güzel masa kaç lira? = Сколько лир стоит этот красивый стол? // Bu güzel masa ne kadar?
    Bir buçuk kilo portakal, lütfen. = Полтора кило апельсинов, пожалуйста.
    Bir şişe su yirmi lira. = Бутылка воды стоит двадцать лир.
    Bu şemsiye iki yüz elli lira, pahalı! = Этот зонт стоит двести пятьдесят лир, дорого!
    Bilet altmış beş lira. = Билет стоит шестьдесят пять лир.
    Domates taze mi? Kilosu ne kadar? = Помидоры свежие? Сколько стоит килограмм? // Domates taze mi? Kilosu kaç lira? // Domatesler taze mi? Kilosu ne kadar?
    Yarım kilo peynir yüz yirmi lira. = Полкило сыра стоит сто двадцать лир.
    Bu fiyat iyi ama indirim yok. = Эта цена хорошая, но скидки нет.
    Sizde bozuk para var mı? = У вас есть мелочь?
    Bir litre süt ve beş yumurta, lütfen. = Литр молока и пять яиц, пожалуйста. // Bir litre süt ve beş tane yumurta, lütfen. // Bir litre süt, beş yumurta, lütfen.
    Pansiyonda kahvaltı ne kadar? = Сколько стоит завтрак в пансионе? // Pansiyonda kahvaltı kaç lira? // Kahvaltı pansiyonda ne kadar?
    Otelde bir oda üç bin lira. = Номер в отеле стоит три тысячи лир. // Otelde oda üç bin lira.
    Kira yirmi iki bin lira, pahalı mı? = Аренда — двадцать две тысячи лир, это дорого?
    İki paket çay ve üç ekmek, lütfen. = Две пачки чая и три хлеба, пожалуйста. // İki paket çay, üç ekmek, lütfen.
    Simit on lira mı? Çok ucuz! = Симит стоит десять лир? Очень дёшево!
    Pazarda zeytin yüz altmış lira. = На рынке маслины стоят сто шестьдесят лир. // Zeytin pazarda yüz altmış lira.
    Markette indirim var, kahve doksan beş lira. = В супермаркете скидка, кофе стоит девяносто пять лир.
    Hepsi bin iki yüz lira. = Всё вместе — тысяча двести лир. // Toplam bin iki yüz lira.
    Tadına bakın, çok taze! Kilosu yetmiş lira. = Попробуйте, очень свежее! Килограмм — семьдесят лир.
    Bir kilo üzüm seksen lira, yarım kilo kırk. = Килограмм винограда — восемьдесят лир, полкило — сорок. // Bir kilo üzüm seksen lira, yarım kilo kırk lira. // Üzümün kilosu seksen lira, yarım kilo kırk.
    Toplam ne kadar? Dört yüz otuz lira. = Сколько всего? Четыреста тридцать лир. // Toplam kaç lira? Dört yüz otuz lira.`]],
    d: [[`Посчитайте или перестройте фразу, подсказка в скобках. Числа пишите словами`, `
    Bu saat ne kadar? (800 лир) => Bu saat sekiz yüz lira. = Эти часы стоят восемьсот лир. // Sekiz yüz lira.
    Müze kaç lira? (290) => Müze iki yüz doksan lira. = Музей стоит двести девяносто лир. // İki yüz doksan lira.
    Peynir yüz doksan lira. (спросите цену) => Peynir ne kadar? = Сколько стоит сыр? // Peynir kaç lira?
    Bir kilo domates kırk lira. (а полкило?) => Yarım kilo domates yirmi lira. = Полкило помидоров стоит двадцать лир. // Yirmi lira. // Yarım kilo yirmi lira.
    Bir şişe süt otuz beş lira. (а две бутылки?) => İki şişe süt yetmiş lira. = Две бутылки молока стоят семьдесят лир. // Yetmiş lira. // İki şişe yetmiş lira.
    Bir simit on beş lira. (а четыре?) => Dört simit altmış lira. = Четыре симита стоят шестьдесят лир. // Dört tane simit altmış lira. // Dört tane altmış lira. // Altmış lira.
    Üç paket çay doksan lira. (а одна пачка?) => Bir paket çay otuz lira. = Пачка чая стоит тридцать лир. // Otuz lira. // Bir paket otuz lira.
    Bir kilo elma elli lira. (а полтора кило?) => Bir buçuk kilo elma yetmiş beş lira. = Полтора кило яблок стоят семьдесят пять лир. // Yetmiş beş lira. // Bir buçuk kilo yetmiş beş lira.
    Bir litre süt kırk lira. (а два с половиной литра?) => İki buçuk litre süt yüz lira. = Два с половиной литра молока стоят сто лир. // Yüz lira. // İki buçuk litre yüz lira.
    Bu çanta dokuz yüz lira. İndirim yüz lira. (новая цена) => Bu çanta sekiz yüz lira. = Эта сумка стоит восемьсот лир. // Sekiz yüz lira.
    Kahve seksen, çay otuz lira. (сколько всего?) => Toplam yüz on lira. = Всего сто десять лир. // Hepsi yüz on lira.
    Bir oda iki bin lira. (а три комнаты?) => Üç oda altı bin lira. = Три комнаты стоят шесть тысяч лир. // Altı bin lira.
    Burada odalar pahalı. (спросите, так ли это) => Burada odalar pahalı mı? = Здесь дорогие номера?
    Bende yüz lira var. (спросите, есть ли у собеседника, на «ты») => Sende yüz lira var mı? = У тебя есть сто лир?
    Üzüm taze. Üzüm doksan lira. (одной фразой, «но») => Üzüm taze ama doksan lira. = Виноград свежий, но стоит девяносто лир.`]]}, {a: [[`Сделайте из числа порядковое. Если дано слово, поставьте его рядом`, `
    yirmi => yirminci = двадцатый
    otuz => otuzuncu = тридцатый
    kırk => kırkıncı = сороковой
    elli => ellinci = пятидесятый
    altmış => altmışıncı = шестидесятый
    yetmiş => yetmişinci = семидесятый
    seksen => sekseninci = восьмидесятый
    doksan => doksanıncı = девяностый
    yüz => yüzüncü = сотый
    bin => bininci = тысячный
    on bir => on birinci = одиннадцатый
    on dört => on dördüncü = четырнадцатый
    yirmi üç => yirmi üçüncü = двадцать третий
    kırk altı => kırk altıncı = сорок шестой
    on dokuz => on dokuzuncu = девятнадцатый
    otuz yedi => otuz yedinci = тридцать седьмой
    elli iki => elli ikinci = пятьдесят второй
    on sekiz => on sekizinci = восемнадцатый
    12, oda => on ikinci oda = двенадцатая комната
    15, gün => on beşinci gün = пятнадцатый день
    8, daire => sekizinci daire = восьмая квартира
    3, basamak => üçüncü basamak = третья ступенька
    kat, 5, где? => beşinci katta = на пятом этаже
    sıra, 10, где? => onuncu sırada = в десятом ряду
    kaç => kaçıncı = который по счёту`]],
    b: [[``, `
    Oda {dördüncü|dörtüncü|dörtinci:dört} katta, efendim. = Комната на четвёртом этаже, сударыня.
    Burası {yedinci|yediinci|yedincı:yedi} durak, müze sekizinci durakta. = Это седьмая остановка, а музей на восьмой.
    Doktor {dokuzuncu|dokuzıncı|dokuzinci:dokuz} odada. = Врач в девятой комнате.
    Teras {altıncı|altıncu|altıinci:altı} katta, manzara çok güzel. = Терраса на шестом этаже, вид очень красивый.
    Otuz {ikinci|ikiinci|ikincı:iki} sayfada bir harita var. = На тридцать второй странице есть карта. // Harita otuz ikinci sayfada.
    Bina on katlı, daire {onuncu|onıncı|onüncü:on} katta. = Дом десятиэтажный, квартира на десятом.
    Lokanta {kaçıncı|kaç|ne kadar:который по счёту} katta, efendim? = На каком этаже ресторан, сударь?
    Evde sadece {iki|ikinci|ikiler:2} kat var, ev küçük. = В доме только два этажа, он маленький. // Ev sadece iki katlı, küçük.
    Eczane ikinci {sokakta|sokakda|sokakte:sokak}. = Аптека на второй улице.
    Bu {üçüncü|üçinci|üçuncu:üç} kahve, çok fazla! = Это уже третий кофе, слишком много!
    {İlk|Birer|Kaçıncı:самый первый} gün herkes yorgun. = В первый день все уставшие. // Birinci gün herkes yorgun.
    {Son|Fazla|Birer:последний} otobüs durakta, hadi! = Последний автобус на остановке, давай скорее!
    Murat {beşinci|beşıncı|beşüncü:beş} sırada, Ayşe de orada. = Мурат в пятом ряду, Айше тоже там.
    Yirmi {birinci|birincı|biruncu:bir} daire boş mu? = Двадцать первая квартира свободна?
    Bu ev {bahçeli|bahçelı|bahçelu:bahçe} ve iki katlı. = Этот дом с садом, двухэтажный.
    Zemin {katta|katda|katte:kat} boş oda yok. = На нижнем этаже, у входа, нет свободных комнат. // Alt katta boş oda yok.
    {Kırkıncı|Kırkinci|Kırkuncu:kırk} sayfa nerede? Kitap çok eski. = Где сороковая страница? Книга очень старая.
    Asansörde {dört|dörtler|dördü:4} kişi var, yer yok. = В лифте четыре человека, места нет. // Asansörde dört kişi var ama yer yok.
    On {dördüncü|dörtüncü|dörtinci:dört} ders kolay mı? = Четырнадцатый урок лёгкий?
    Yüz elli {üçüncü|üçinci|üçuncü:üç} sayfa çok önemli. = Сто пятьдесят третья страница очень важная.
    Doksan {dokuzuncu|dokuzunci|dokuzıncı:dokuz} basamak! Teras nerede? = Девяносто девятая ступенька! Где же терраса?
    Tuvalet {birinci|birincı|birnci:bir} katta değil, zemin katta. = Туалет не на первом этаже, а внизу, у входа.`]],
    c: [[``, `
    Teras kaçıncı katta? = На каком этаже терраса?
    Lokanta ikinci katta mı? = Ресторан на втором этаже?
    Bu son boş oda. = Это последняя свободная комната.
    Daire beşinci katta, asansör var. = Квартира на пятом этаже, лифт есть.
    Bu on birinci sayfa mı? = Это одиннадцатая страница?
    İlk ders çok kolay. = Первый урок очень лёгкий. // Birinci ders çok kolay.
    On ikinci oda boş mu? = Двенадцатая комната свободна?
    Bu evde kaç kat var? = Сколько этажей в этом доме? // Bu ev kaç katlı? // Bu binada kaç kat var?
    Bu kaçıncı gün? Onuncu gün. = Который это день? Десятый день. // Bu kaçıncı gün? Onuncu.
    Binada sekiz kat var, ofis yedinci katta. = В здании восемь этажей, а офис на седьмом. // Binada sekiz kat var, ofis yedincide. // Bina sekiz katlı, ofis yedinci katta.
    Otel dördüncü sokakta, bahçeli. = Отель на четвёртой улице, с садом.
    Bu üçüncü bavul, dördüncü bavul nerede? = Это третий чемодан, а где четвёртый? // Bu üçüncü bavul, dördüncü nerede?
    Çatıda teras var, manzara çok güzel. = На крыше есть терраса, вид очень красивый. // Çatıda bir teras var, manzara çok güzel.
    Asansör zemin katta, kapıda. = Лифт внизу, на уровне улицы, у двери. // Asansör alt katta, kapıda.
    Bu eski bina üç katlı mı? = Это старое здание трёхэтажное?
    Son durak küçük bir köyde. = Последняя остановка в маленькой деревне. // Son durak küçük köyde.
    Sekizinci odada iki yatak var. = В восьмой комнате две кровати.
    Dokuzuncu kat boş, onuncu kat dolu. = Девятый этаж свободен, а десятый занят. // Dokuzuncu kat boş, onuncu dolu.
    Yirminci sayfada bir resim var. = На двадцатой странице есть картинка. // Yirminci sayfada resim var.
    Kırkıncı basamak! Ben çok yorgunum! = Сороковая ступенька! Я очень устала!
    Efendim, altıncı sırada iki boş yer var. = Сударыня, в шестом ряду два свободных места.`]],
    d: [[`Ответьте или перестройте фразу, подсказка в скобках. Числа пишите словами`, `
    Oda kaçıncı katta? (7) => Oda yedinci katta. = Комната на седьмом этаже. // Yedinci katta.
    Müze kaçıncı durakta? (3) => Müze üçüncü durakta. = Музей на третьей остановке. // Üçüncü durakta.
    Bu kaçıncı sayfa? (50) => Bu ellinci sayfa. = Это пятидесятая страница. // Ellinci sayfa.
    Murat kaçıncı sırada? (13) => Murat on üçüncü sırada. = Мурат в тринадцатом ряду. // On üçüncü sırada.
    Teras ikinci katta mı? (нет, на 8) => Hayır, sekizinci katta. = Нет, на восьмом этаже. // Hayır, ikinci katta değil, sekizinci katta. // Hayır, teras sekizinci katta.
    Ofis sekizinci katta. (спросите, на каком) => Ofis kaçıncı katta? = На каком этаже офис?
    Bu altıncı ders. (спросите, который) => Bu kaçıncı ders? = Который это урок?
    Binada dokuz kat var. (спросите, сколько) => Binada kaç kat var? = Сколько этажей в здании?
    Bu birinci gün. (наступил следующий день) => Bu ikinci gün. = Это второй день.
    Daire dördüncü katta. (нет, этажом выше) => Daire beşinci katta. = Квартира на пятом этаже.
    Eczane onuncu sokakta. (нет, на предыдущей улице) => Eczane dokuzuncu sokakta. = Аптека на девятой улице.
    Kitapta otuz sayfa var. (вы открыли последнюю: какая она по счёту?) => Bu otuzuncu sayfa. = Это тридцатая страница. // Otuzuncu sayfa. // Otuzuncu.
    Evde üç kat var. (какой это дом?) => Bu ev üç katlı. = Этот дом трёхэтажный. // Ev üç katlı. // Bu üç katlı bir ev. // Üç katlı bir ev.
    Otelde bahçe var. (какой это отель?) => Bu otel bahçeli. = Этот отель с садом. // Otel bahçeli. // Bu bahçeli bir otel. // Bahçeli bir otel.
    Bu ilk sayfa. (наоборот) => Bu son sayfa. = Это последняя страница.
    Asansör dolu. (наоборот) => Asansör boş. = Лифт пустой.`]]}],
  t06: [{a: [[`Скажите, кто этот человек: добавьте к слову личный аффикс для указанного лица`, `
    mühendis, ben => mühendisim = я инженер
    doktor, sen => doktorsun = ты врач
    hemşire, ben => hemşireyim = я медсестра
    aşçı, biz => aşçıyız = мы повара
    şoför, sen => şoförsün = ты водитель
    müdür, ben => müdürüm = я директор
    memur, siz => memursunuz = вы служащий
    gazeteci, siz => gazetecisiniz = вы журналист
    avukat, biz => avukatız = мы адвокаты
    rehber, sen => rehbersin = ты гид
    kuaför, siz => kuaförsünüz = вы парикмахер
    pilot, ben => pilotum = я пилот
    garson, sen => garsonsun = ты официант
    mimar, siz => mimarsınız = вы архитектор
    emekli, biz => emekliyiz = мы на пенсии
    eczacı, sen => eczacısın = ты фармацевт
    işçi, sen => işçisin = ты рабочий
    yazar, ben => yazarım = я писатель
    çocuk, biz => çocuğuz = мы дети
    turist, biz => turistiz = мы туристы
    patron, siz => patronsunuz = вы хозяин
    komşu, biz => komşuyuz = мы соседи
    postacı, ben => postacıyım = я почтальон
    İstanbullu, siz => İstanbullusunuz = вы из Стамбула
    ünlü, siz => ünlüsünüz = вы знаменитость
    müdür, siz => müdürsünüz = вы директор
    iş adamı, siz => iş adamısınız = вы бизнесмен
    ev hanımı, ben => ev hanımıyım = я домохозяйка`]],
    b: [[``, `
    Merhaba, ben yeni {öğrenciyim|öğrencim|öğrenciyiz:öğrenci}. = Здравствуйте, я новая студентка.
    Biz bu otelde {garsonuz|garsonız|garsonsunuz:garson}. = Мы официанты в этом отеле.
    Sen çok iyi bir {aşçısın|aşçısin|aşçıyım:aşçı}! = Ты очень хороший повар!
    Siz yeni {rehbersiniz|rehbersin|rehberiz:rehber}, değil mi? = Вы новый гид, правда? // Yeni rehber sizsiniz, değil mi?
    Ben avukat değil, {mimarım|mimarim|mimarsın:mimar}. = Я не адвокат, а архитектор. // Ben avukat değilim, mimarım.
    Biz iki kişi değil, üç {kişiyiz|kişiyim|kişisiniz:kişi}. = Нас не двое, а трое. // Biz iki kişi değiliz, üç kişiyiz.
    Annem doktor, ben de {hemşireyim|hemşireim|hemşiresin:hemşire}. = Мама — врач, а я медсестра. // Annem doktor, ben hemşireyim.
    Siz çok ünlü bir {yazarsınız|yazarsiniz|yazarız:yazar}! = Вы очень известный писатель!
    Biz hâlâ {öğrenciyiz|öğrenciyim|öğrencisiniz:öğrenci}. = Мы всё ещё студенты.
    Ben bu şirkette {müdürüm|müdürim|müdürsün:müdür}. = Я директор в этой компании. // Bu şirkette ben müdürüm.
    Sen {şoförsün|şoförsin|şoförüm:şoför}, anahtar sende. = Ты водитель, ключ у тебя.
    Ben bir hastanede {eczacıyım|eczacıyim|eczacısın:eczacı}. = Я фармацевт в больнице.
    Biz burada sadece {turistiz|turistız|turistsiniz:turist}. = Мы здесь просто туристы.
    Ali, sen hâlâ {çocuksun|çocuksın|çocuksunuz:çocuk}! = Али, ты ещё ребёнок!
    Ben {kasiyerim|kasiyerım|kasiyersin:kasiyer}, para bende. = Я кассир, деньги у меня.
    Adım Olga, {Minskliyim|Minsklim|Minsklisin:Minskli}. = Меня зовут Ольга, я из Минска.
    Siz bu evde {misafirsiniz|misafirsınız|misafirsin:misafir}, buyurun! = Вы в этом доме гость, проходите!
    Kerem bir gemide {makinist|makinistsin|makinistiz:механик}. = Керем — механик на корабле.
    Biz Ankaralı değil, {İzmirliyiz|İzmirliyız|İzmirlisiniz:İzmirli}. = Мы не из Анкары, а из Измира. // Biz Ankaralı değiliz, İzmirliyiz.
    Kemal müdür, ben sadece {memurum|memurım|memursun:memur}. = Кемаль — директор, а я просто служащая. // Kemal müdür, ben de sadece memurum.
    Ben iyi bir {muhasebeciyim|muhasebecim|muhasebecisin:muhasebeci}, toplam doğru! = Я хороший бухгалтер, сумма верная!
    Nermin Hanım, siz {emeklisiniz|emeklisinız|emekliyiz:emekli}, değil mi? = Нермин-ханым, вы на пенсии, правда?`]],
    c: [[``, `
    Biz dört arkadaşız. = Мы четыре подруги.
    Siz kimsiniz? Ben yeni müdürüm. = Вы кто? Я новый директор.
    Ben burada sekreterim, siz kimsiniz? = Я здесь секретарь, а вы кто? // Burada ben sekreterim, siz kimsiniz? // Ben burada sekreterim, ya siz kimsiniz?
    Sen iyi bir doktorsun. = Ты хороший врач.
    Siz ünlü bir gazetecisiniz! = Вы известный журналист!
    Ben büyük bir otelde şoförüm. = Я водитель в большом отеле.
    Ben pilot değil, rehberim. = Я не пилот, а гид. // Pilot değilim, rehberim.
    Siz müdür değil, patronsunuz. = Вы не директор, а хозяин. // Siz müdür değilsiniz, patronsunuz.
    Biz altı kişiyiz, masa küçük. = Нас шестеро, стол маленький. // Biz altı kişiyiz ama masa küçük.
    Elif ve ben komşuyuz. = Мы с Элиф соседки. // Ben ve Elif komşuyuz. // Biz Elif'le komşuyuz.
    Babam emekli bir kaptan. = Мой папа — капитан на пенсии. // Babam emekli kaptan.
    Adım Derya, bu otelde resepsiyonistim. = Меня зовут Дерья, я администратор в этом отеле. // Adım Derya, ben bu otelde resepsiyonistim.
    Adım Anna, Belarusluyum, öğretmenim. = Меня зовут Анна, я из Беларуси, я учительница. // Adım Anna. Belarusluyum ve öğretmenim.
    Mesleğiniz ne? Ben mimarım. = Кто вы по профессии? Я архитектор.
    Biz öğretmeniz, siz öğrencisiniz. = Мы учителя, а вы студенты. // Biz öğretmeniz, siz de öğrencisiniz.
    Elif avukat, ben de muhasebeciyim. = Элиф — адвокат, а я бухгалтер. // Elif avukat, ben muhasebeciyim.
    Ev hanımıyım ama evde çok iş var. = Я домохозяйка, но дома много работы. // Ev hanımıyım ama evde iş çok.
    Biz yeni değil, eski komşuyuz. = Мы не новые, а старые соседи.
    Burada ben garsonum, siz misafirsiniz. = Здесь я официант, а вы гость. // Ben burada garsonum, siz misafirsiniz. // Burada ben garsonum, siz de misafirsiniz.
    Şirkette üç avukat var, ben dördüncüyüm. = В компании три адвоката, я четвёртая. // Şirkette üç avukat var, ben de dördüncüyüm.
    Siz İzmirlisiniz, biz de Ankaralıyız. = Вы из Измира, а мы из Анкары. // Siz İzmirlisiniz, biz Ankaralıyız.
    Annem hemşire, babam postacı, ben de pilotum. = Мама — медсестра, папа — почтальон, а я пилот. // Annem hemşire, babam postacı, ben pilotum.`]],
    d: [[`Вас приняли за другого. Ответьте «Нет, я…» и назовите профессию из скобок`, `
    Siz müdürsünüz. (sekreter) => Hayır, ben sekreterim. = Нет, я секретарь. // Hayır, müdür değil, sekreterim. // Hayır, müdür değilim, sekreterim.
    Siz doktorsunuz. (hemşire) => Hayır, ben hemşireyim. = Нет, я медсестра. // Hayır, doktor değil, hemşireyim. // Hayır, doktor değilim, hemşireyim.
    Siz turistsiniz. (rehber) => Hayır, ben rehberim. = Нет, я гид. // Hayır, turist değil, rehberim. // Hayır, turist değilim, rehberim.
    Siz garsonsunuz. (aşçı) => Hayır, ben aşçıyım. = Нет, я повар. // Hayır, garson değil, aşçıyım. // Hayır, garson değilim, aşçıyım.
    Siz öğrencisiniz. (memur) => Hayır, ben memurum. = Нет, я служащая. // Hayır, öğrenci değil, memurum. // Hayır, öğrenci değilim, memurum.
    Siz kasiyersiniz. (muhasebeci) => Hayır, ben muhasebeciyim. = Нет, я бухгалтер. // Hayır, kasiyer değil, muhasebeciyim. // Hayır, kasiyer değilim, muhasebeciyim.`], [`Вы не одна. Скажите то же самое о себе и подруге: «мы»`, `
    Ben Minskliyim. => Biz Minskliyiz. = Мы из Минска.
    Ben burada misafirim. => Biz burada misafiriz. = Мы здесь гости.
    Ben bu okulda öğretmenim. => Biz bu okulda öğretmeniz. = Мы учителя в этой школе.
    Ben Antalya'da kuaförüm. => Biz Antalya'da kuaförüz. = Мы парикмахеры в Анталье.
    Ben hâlâ çocuğum. => Biz hâlâ çocuğuz. = Мы всё ещё дети.`], [`Теперь обратитесь к человеку вежливо, на «вы»`, `
    Sen kimsin? => Siz kimsiniz? = Кто вы?
    Sen İzmir'de mimarsın. => Siz İzmir'de mimarsınız. = Вы архитектор в Измире.
    Sen postacı değil, garsonsun. => Siz postacı değil, garsonsunuz. = Вы не почтальон, а официант. // Siz postacı değilsiniz, garsonsunuz.
    Sen bu ofiste patronsun. => Siz bu ofiste patronsunuz. = В этом офисе вы начальник.
    Sen Ankaralısın, ben de. => Siz Ankaralısınız, ben de. = Вы из Анкары, я тоже.`]]}, {a: [[`Составьте сказуемое с нужным лицом: утверждение, отрицание или вопрос`, `
    mutlu, sen, отрицание => mutlu değilsin = ты не счастлива
    kızgın, ben, отрицание => kızgın değilim = я не сержусь
    emin, biz, отрицание => emin değiliz = мы не уверены
    genç, siz, отрицание => genç değilsiniz = вы не молоды
    turist, biz, отрицание => turist değiliz = мы не туристы
    evde, ben, отрицание => evde değilim = я не дома
    ofiste, sen, отрицание => ofiste değilsin = ты не в офисе
    tok, siz, вопрос => tok musunuz? = вы сыты?
    sinirli, ben, вопрос => sinirli miyim? = я нервная?
    haklı, biz, вопрос => haklı mıyız? = мы правы?
    üzgün, siz, вопрос => üzgün müsünüz? = вам грустно?
    müsait, sen, вопрос => müsait misin? = ты свободна?
    meşgul, siz, вопрос => meşgul müsünüz? = вы заняты?
    şanslı, ben, вопрос => şanslı mıyım? = я везучая?
    yoğun, sen, вопрос => yoğun musun? = ты занята?
    bekâr, siz, вопрос => bekâr mısınız? = вы холосты?
    turist, sen, вопрос => turist misin? = ты туристка?
    burada, siz, вопрос => burada mısınız? = вы здесь?
    otelde, sen, вопрос => otelde misin? = ты в отеле?
    hasta, onlar, вопрос => hasta mı? = они больны? // hastalar mı?
    hazır, siz, вопрос с отрицанием => hazır değil misiniz? = разве вы не готовы?
    yorgun, sen, вопрос с отрицанием => yorgun değil misin? = разве ты не устала?
    şanslı, biz, вопрос с отрицанием => şanslı değil miyiz? = разве мы не везучие?
    kafede, biz, утверждение => kafedeyiz = мы в кафе
    banyoda, ben, утверждение => banyodayım = я в ванной
    lokantada, siz, утверждение => lokantadasınız = вы в ресторане
    genç, biz, утверждение => genciz = мы молодые`]],
    b: [[``, `
    Sen şimdi müsait {misin|mısın|misiniz:mı}? = Ты сейчас свободна?
    Siz yeni komşu {musunuz|mısınız|müsünüz:mı}? = Вы новый сосед? // Yeni komşu siz misiniz?
    Ben doktor {değilim|değilsin|değiliz:değil}, doktor ikinci katta. = Я не врач, врач на втором этаже.
    Siz emin {misiniz|mısınız|misin:mı}? Burası banka değil. = Вы уверены? Это не банк.
    Biz aç {değiliz|değilız|değilim:değil}, teşekkürler. = Мы не голодны, спасибо.
    Müdür bugün ofiste {değil|değilsin|değiliz:не}, hasta. = Директора сегодня нет в офисе, он болеет. // Bugün müdür ofiste değil, hasta.
    Murat avukat {değil|değilsin|değiliz:не}, gazeteci. = Мурат не адвокат, а журналист.
    Sen bugün çok {sinirlisin|sinirlisın|sinirliyim:sinirli}, hasta mısın? = Ты сегодня очень нервная, ты не заболела?
    Biz doğru yerde {miyiz|mıyız|miyim:mı}? = Мы в правильном месте?
    Siz bugün otelde {misiniz|mısınız|misin:mı}? = Вы сегодня в отеле?
    Ben {bekârım|bekârim|bekârsın:bekâr} ama çok mutluyum. = Я не замужем, но я очень счастлива. // Evli değilim ama çok mutluyum.
    Siz gerçekten avukat {mısınız|misiniz|mısın:mı}? = Вы правда адвокат?
    Haklısın, ben bugün biraz {yoğunum|yoğunım|yoğunsun:yoğun}. = Ты права, я сегодня немного занята.
    Siz Murat Bey değil {misiniz|mısınız|misin:mı}? = Разве вы не Мурат-бей?
    Oda hazır ama biz hazır {değiliz|değilsiniz|değilim:değil}. = Номер готов, а мы не готовы. // Oda hazır ama biz değiliz.
    {Neredesiniz|Neredesinız|Neredesiz:nerede}? Ben kapıdayım. = Вы где? Я у двери.
    Biz {kafedeyiz|kafedeyız|kafedesiniz:kafe}, siz neredesiniz? = Мы в кафе, а вы где?
    Çorba çok güzel ama ben {tokum|tokım|toksun:tok}. = Суп очень вкусный, но я сыта.
    Siz hâlâ kızgın {mısınız|misiniz|mısın:mı}? = Вы всё ещё сердитесь?
    Genç değilim ama yaşlı da {değilim|değiliz|değilsin:değil}. = Я не молодая, но и не старая.
    Sen bu saatte hâlâ ofiste {misin|mısın|miyim:mı}? = Ты в такое время всё ещё в офисе?
    Biz bu ofiste {yeniyiz|yeniyız|yenisiniz:yeni}, kantin nerede? = Мы в этом офисе новенькие, где столовая?
    Bu oda hazır {değil|değilsin|değiliz:не}, çok pis! = Этот номер не готов, он очень грязный!`]],
    c: [[``, `
    Siz mutfakta mısınız? = Вы на кухне?
    Bugün biraz üzgünüm. = Сегодня мне немного грустно. // Bugün biraz mutsuzum.
    Siz gerçekten emin misiniz? = Вы правда уверены?
    Elif şimdi ofiste mi? = Элиф сейчас в офисе? // Şimdi Elif ofiste mi? // Elif ofiste mi şimdi?
    Özür dilerim, emin değilim. = Извините, я не уверена. // Affedersiniz, emin değilim. // Pardon, emin değilim. // Üzgünüm, emin değilim.
    Aç değilim, çok yorgunum. = Я не голодна, я очень устала. // Aç değilim ama çok yorgunum.
    Bu saatte okulda mısın? = Ты в такое время в школе?
    Kızgın değilim, sadece üzgünüm. = Я не сержусь, мне просто грустно.
    Haklı mıyım, değil miyim? = Я права или нет? // Haklı mıyım, yoksa değil miyim?
    Sen çok şanslısın, ben değilim. = Ты очень везучая, а я нет. // Sen çok şanslısın ama ben değilim.
    Babam evde değil, hastanede. = Папы нет дома, он в больнице.
    Çocuklar aç mı, tok mu? = Дети голодные или сытые? // Çocuklar aç mı, yoksa tok mu?
    Hasta mısın, yoksa yorgun musun? = Ты болеешь или устала? // Hasta mısın, yorgun musun?
    Şimdi neredesin? Ben otobüsteyim. = Где ты сейчас? Я в автобусе. // Neredesin şimdi? Ben otobüsteyim.
    Bugün müsait değilim, çok yoğunum. = Сегодня я не свободна, очень занята. // Bugün müsait değilim, çok meşgulüm.
    Biz yaşlı değiliz, hâlâ genciz! = Мы не старые, мы ещё молодые!
    Uykum yok ama biraz yorgunum. = Спать я не хочу, но немного устала.
    Burada yeniyiz, İstanbullu değiliz. = Мы здесь новенькие, мы не из Стамбула.
    Müdür bugün çok kızgın, değil mi? = Директор сегодня очень сердитый, правда? // Bugün müdür çok kızgın, değil mi?
    Siz evli misiniz, bekâr mısınız? = Вы женаты или холосты? // Siz evli misiniz, yoksa bekâr mısınız?
    Siz bu otelde misafir değil misiniz? = Разве вы не гость в этом отеле? // Bu otelde misafir değil misiniz?
    Hasta değiliz ama bugün çok sinirliyiz. = Мы не больны, но сегодня очень раздражены.
    Bugün çok mutluyum, çünkü evdeyim. = Сегодня я очень счастлива, потому что я дома.
    Murat mutsuz değil, sadece aç. = Мурат не несчастный, он просто голодный.`]],
    d: [[`Сделайте из сообщения вопрос`, `
    Siz rehbersiniz. => Siz rehber misiniz? = Вы гид?
    Siz bugün çok meşgulsünüz. => Siz bugün çok meşgul müsünüz? = Вы сегодня очень заняты?
    Sen Ankaralısın. => Sen Ankaralı mısın? = Ты из Анкары?
    Bugün yoğunsun. => Bugün yoğun musun? = Ты сегодня занята?
    Biz haklıyız. => Biz haklı mıyız? = Мы правы?
    Müdür bugün üzgün. => Müdür bugün üzgün mü? = Директору сегодня грустно?
    Sen hâlâ öğrencisin. => Sen hâlâ öğrenci misin? = Ты всё ещё студентка?`], [`Скажите обратное: сделайте фразу отрицательной`, `
    Ben şanslıyım. => Ben şanslı değilim. = Я невезучая.
    Biz İstanbulluyuz. => Biz İstanbullu değiliz. = Мы не из Стамбула.
    Ben çocuğum. => Ben çocuk değilim. = Я не ребёнок.
    Siz müsaitsiniz. => Siz müsait değilsiniz. = Вы не свободны.
    Şimdi mutfaktayım. => Şimdi mutfakta değilim. = Сейчас я не на кухне.
    Biz çok genciz. => Biz çok genç değiliz. = Мы не очень молодые.`], [`Вам не верится. Переспросите: «разве … не …?»`, `
    Siz hazır değilsiniz. => Siz hazır değil misiniz? = Разве вы не готовы?
    Emin değilsin. => Emin değil misin? = Разве ты не уверена?
    Elif evde değil. => Elif evde değil mi? = Разве Элиф не дома?
    Biz evli değiliz. => Biz evli değil miyiz? = Разве мы не женаты?
    Sen üzgün değilsin. => Sen üzgün değil misin? = Разве тебе не грустно?`]]}, {a: [[`Образуйте нужную форму: «с чем», «без чего» или слово с личным аффиксом`, `
    süt, без => sütsüz = без молока
    tuz, без => tuzsuz = несолёный, без соли
    klima, с => klimalı = с кондиционером
    balkon, с => balkonlu = с балконом
    manzara, с => manzaralı = с видом
    asansör, без => asansörsüz = без лифта
    gözlük, с => gözlüklü = в очках
    iş, без => işsiz = безработный
    ev, без => evsiz = бездомный
    para, без => parasız = без денег
    teras, с => teraslı = с террасой
    kızıl saç, с => kızıl saçlı = рыжеволосый
    küçük göz, с => küçük gözlü = с маленькими глазами
    kısa saç, с => kısa saçlı = с короткими волосами
    limon, с => limonlu = с лимоном
    şifre, без => şifresiz = без пароля
    pencere, без => penceresiz = без окна
    peynir, с => peynirli = с сыром
    et, без => etsiz = без мяса
    uzun boylu, ben => uzun boyluyum = я высокая
    kısa boylu, siz => kısa boylusunuz = вы невысокий
    çalışkan, siz => çalışkansınız = вы трудолюбивый
    cesur, sen => cesursun = ты смелая
    komik, ben => komiğim = я смешная
    konuşkan, biz => konuşkanız = мы разговорчивые
    güçlü, siz => güçlüsünüz = вы сильный
    dağınık, biz => dağınığız = мы неаккуратные
    tembel biri, ben => tembel biriyim = я ленивый человек`]],
    b: [[``, `
    Elif {uzun saçlı|uzun saçlu|uzun saçta:uzun saç}, sarışın değil. = У Элиф длинные волосы, она не блондинка.
    Şu {gözlüklü|gözlüklı|gözlüksüz:gözlük} kadın yeni müdür. = Вон та женщина в очках — новый директор.
    Bir çay lütfen, {şekersiz|şekersız|şekerli:şeker}. = Один чай, пожалуйста, без сахара. // Şekersiz bir çay, lütfen. // Bir şekersiz çay, lütfen. // Bir çay, şekersiz, lütfen.
    Siz çok dürüst {birisiniz|birisınız|birisin:biri}. = Вы очень честный человек. // Siz çok dürüst bir insansınız.
    Ben hem zayıf hem {güçlüyüm|güçlüyim|güçlüsün:güçlü}. = Я и худая, и сильная. // Ben hem zayıf hem de güçlüyüm. // Ben hem zayıfım hem güçlüyüm. // Ben hem zayıfım hem de güçlüyüm.
    Otel güzel ama {asansörsüz|asansörsuz|asansörlü:asansör}. = Отель хороший, но без лифта. // Otel güzel ama asansör yok. // Otel iyi ama asansörsüz.
    {Manzaralı|Manzarali|Manzarasız:manzara} odalar çok pahalı mı? = Номера с видом очень дорогие? // Manzaralı oda çok pahalı mı?
    Sen küçüksün ama çok {cesursun|cesursın|cesurum:cesur}. = Ты маленький, но очень смелый. // Sen küçük ama çok cesursun.
    Biz hem tembel hem {gevezeyiz|gevezeyız|gevezesiniz:geveze}. = Мы и ленивые, и болтливые. // Biz hem tembel hem de gevezeyiz. // Biz hem tembeliz hem gevezeyiz. // Biz hem tembeliz hem de gevezeyiz.
    Ben evde {dağınığım|dağınıkım|dağınıksın:dağınık} ama ofiste düzenliyim. = Дома я неаккуратная, а в офисе аккуратная. // Ben evde dağınığım, ofiste düzenliyim.
    Bu börek {peynirli|peynirlı|peynirsiz:peynir} mi, etli mi? = Этот бёрек с сыром или с мясом?
    Siz çok {güler yüzlüsünüz|güler yüzlüsiniz|güler yüzlüyüz:güler yüzlü}, teşekkürler! = Вы очень приветливы, спасибо!
    Yeni doktor orta {boylu|boylı|boysuz:boy}, esmer ve ciddi. = Новый врач среднего роста, темноволосый и серьёзный.
    Burada Wi-Fi {şifresiz|şifresız|şifreli:şifre}. = Вай-фай здесь без пароля. // Wi-Fi burada şifresiz.
    {Klimasız|Klimasiz|Klimalı:klima} oda ucuz ama rahat değil. = Номер без кондиционера дешёвый, но неудобный.
    Ben {komiğim|komikim|komiksin:komik}, müdür çok ciddi. = Я смешная, а директор очень серьёзный. // Ben komiğim, müdür de çok ciddi. // Ben komiğim ama müdür çok ciddi.
    {Bahçeli|Bahçelı|Bahçesiz:bahçe} evler burada çok pahalı. = Дома с садом здесь очень дорогие. // Burada bahçeli evler çok pahalı.
    Kızıl {saçlı|saçli|saçsız:saç} kız hemşire değil, doktor. = Рыжая девушка не медсестра, а врач.
    Komşu {işsiz|işsız|işli:iş} ama çok neşeli. = Сосед безработный, но очень весёлый.
    Biz kaba {değiliz|değilsiniz|değilim:değil}, siz çok sinirlisiniz! = Мы не грубые, это вы очень раздражены!
    Anne, ben çirkin {miyim|mıyım|misin:mı}? = Мама, я некрасивая?
    Lütfen bir {sütlü|sütlu|sütsüz:süt} kahve, bir de su. = Пожалуйста, один кофе с молоком и ещё воду. // Lütfen bir sütlü kahve ve bir su. // Bir sütlü kahve ve bir su, lütfen. // Bir sütlü kahve, bir de su, lütfen.`]],
    c: [[``, `
    Yeni rehber nasıl biri? = Что за человек новый гид? // Yeni rehber nasıl bir insan?
    Müdür çok ciddi ve kibar. = Директор очень серьёзный и вежливый.
    Siz güler yüzlü ve konuşkan bir rehbersiniz! = Вы приветливый и разговорчивый гид! // Siz konuşkan ve güler yüzlü bir rehbersiniz!
    Balkonlu bir oda var mı? = Есть номер с балконом? // Balkonlu oda var mı?
    Bu kısa saçlı kadın kim? = Кто эта женщина с короткими волосами? // Kısa saçlı kadın kim? // Kim bu kısa saçlı kadın?
    Ben sarışın değilim, esmerim. = Я не блондинка, я брюнетка. // Ben sarışın değil, esmerim.
    Şişman değilim, sadece kısa boyluyum. = Я не толстая, просто невысокая.
    Çocuk yaramaz ama çok zeki. = Ребёнок шаловливый, но очень сообразительный. // Çocuk yaramaz ama çok akıllı.
    Annem orta boylu ve çok neşeli. = Мама среднего роста и очень весёлая.
    Garson güler yüzlü değil, biraz kaba. = Официант неприветливый, немного грубый.
    Siz hem güzel hem akıllısınız. = Вы и красивая, и умная. // Siz hem güzel hem de akıllısınız. // Siz hem güzelsiniz hem akıllısınız. // Siz hem güzelsiniz hem de akıllısınız.
    Bir limonlu çay, bir şekersiz kahve, lütfen. = Один чай с лимоном и один кофе без сахара, пожалуйста. // Bir limonlu çay ve bir şekersiz kahve, lütfen. // Bir limonlu çay, bir de şekersiz kahve, lütfen. // Limonlu bir çay ve şekersiz bir kahve, lütfen.
    Komşular zengin ama cömert değil. = Соседи богатые, но не щедрые. // Komşular zengin ama cömert değiller.
    Fakir değiliz ama zengin de değiliz. = Мы не бедные, но и не богатые. // Fakir değiliz, zengin de değiliz.
    Bu pansiyon küçük ama teraslı ve bahçeli. = Этот пансион маленький, но с террасой и садом. // Bu pansiyon küçük ama bahçeli ve teraslı.
    Uzun boylu, yakışıklı garson nerede? = Где высокий красивый официант? // Uzun boylu ve yakışıklı garson nerede? // Nerede uzun boylu, yakışıklı garson?
    Konuşkan biriyim ama bugün sessizim. = Я разговорчивый человек, но сегодня я тихая. // Konuşkan bir insanım ama bugün sessizim.
    O hem cesur hem dürüst biri. = Он и смелый, и честный человек. // O hem cesur hem de dürüst biri. // O hem cesur hem dürüst bir insan. // O hem cesur hem de dürüst bir insan.
    Otelde asansör yok ama odalar klimalı. = В отеле нет лифта, но номера с кондиционером. // Otel asansörsüz ama odalar klimalı.
    Ofis dağınık ama muhasebeci çok düzenli. = В офисе беспорядок, но бухгалтер очень аккуратный.
    Başarılı bir avukat ama çok geveze. = Она успешный адвокат, но очень болтливая. // O başarılı bir avukat ama çok geveze.
    Burada herkes çok güler yüzlü ve konuşkan. = Здесь все очень приветливые и разговорчивые. // Herkes burada çok güler yüzlü ve konuşkan.
    Yeni patron genç, uzun boylu ve biraz sinirli. = Новый начальник молодой, высокий и немного нервный.`]],
    d: [[`Соедините две фразы в одну по образцу «и … , и …»`, `
    Ben yorgunum. Ben açım. => Ben hem yorgun hem açım. = Я и устала, и голодна. // Ben hem yorgun hem de açım. // Ben hem yorgunum hem açım. // Ben hem yorgunum hem de açım.
    Komşu sessiz. Komşu kibar. => Komşu hem sessiz hem kibar. = Сосед и тихий, и вежливый. // Komşu hem sessiz hem de kibar.
    Bu ev eski. Bu ev dar. => Bu ev hem eski hem dar. = Этот дом и старый, и тесный. // Bu ev hem eski hem de dar.
    Siz başarılısınız. Siz dürüstsünüz. => Siz hem başarılı hem dürüstsünüz. = Вы и успешный, и честный. // Siz hem başarılı hem de dürüstsünüz. // Siz hem başarılısınız hem dürüstsünüz. // Siz hem başarılısınız hem de dürüstsünüz.
    Sen komiksin. Sen yaramazsın. => Sen hem komik hem yaramazsın. = Ты и смешной, и шаловливый. // Sen hem komik hem de yaramazsın. // Sen hem komiksin hem yaramazsın. // Sen hem komiksin hem de yaramazsın.
    Rehber uzun boylu. Rehber yakışıklı. => Rehber hem uzun boylu hem yakışıklı. = Гид и высокий, и красивый. // Rehber hem uzun boylu hem de yakışıklı.`], [`Скажите короче, без var и yok: «с чем» или «без чего»`, `
    Odada klima var. => Oda klimalı. = Номер с кондиционером.
    Otelde asansör yok. => Otel asansörsüz. = Отель без лифта.
    Evde balkon var. => Ev balkonlu. = Дом с балконом.
    Kahvede şeker yok. => Kahve şekersiz. = Кофе без сахара.
    Çorbada et var. => Çorba etli. = Суп с мясом.
    Pansiyonda bahçe yok. => Pansiyon bahçesiz. = Пансион без сада.`], [`Возразите: ответьте «нет» и назовите противоположное качество`, `
    Sen fakir misin? => Hayır, zenginim. = Нет, я богатая. // Hayır, fakir değilim, zenginim.
    Murat kısa boylu mu? => Hayır, uzun boylu. = Нет, он высокий. // Hayır, Murat uzun boylu. // Hayır, o uzun boylu.
    Ben tembel miyim? => Hayır, çalışkansın. = Нет, ты трудолюбивая. // Hayır, tembel değilsin, çalışkansın. // Hayır, çalışkansınız.
    Sen şişman mısın? => Hayır, zayıfım. = Нет, я худая. // Hayır, şişman değilim, zayıfım.
    Müdür kaba mı? => Hayır, kibar. = Нет, он вежливый. // Hayır, müdür kibar. // Hayır, o kibar.
    Siz düzenli misiniz? => Hayır, dağınığım. = Нет, я неаккуратная. // Hayır, dağınığız. // Hayır, düzenli değilim, dağınığım.`]]}],
  t07: [{a: [[`Поставьте глагол в настоящее время, в форму указанного лица`, `
    çalışmak, siz => çalışıyorsunuz = вы работаете
    okumak, biz => okuyoruz = мы читаем
    yazmak, sen => yazıyorsun = ты пишешь
    içmek, onlar => içiyorlar = они пьют // içiyor
    yemek, siz => yiyorsunuz = вы едите
    dinlemek, biz => dinliyoruz = мы слушаем
    konuşmak, sen => konuşuyorsun = ты говоришь
    görmek, biz => görüyoruz = мы видим
    gelmek, onlar => geliyorlar = они приходят // geliyor
    gitmek, sen => gidiyorsun = ты уходишь
    beklemek, siz => bekliyorsunuz = вы ждёте
    başlamak, o => başlıyor = он начинает, начинается
    başlamak, biz => başlıyoruz = мы начинаем
    uyumak, onlar => uyuyorlar = они спят // uyuyor
    izlemek, ben => izliyorum = я смотрю
    kullanmak, biz => kullanıyoruz = мы пользуемся
    yaşamak, siz => yaşıyorsunuz = вы живёте
    yaşamak, ben => yaşıyorum = я живу
    sohbet etmek, biz => sohbet ediyoruz = мы болтаем
    seyretmek, ben => seyrediyorum = я смотрю
    yemek yemek, onlar => yemek yiyorlar = они едят // yemek yiyor
    yapmak, siz => yapıyorsunuz = вы делаете
    gitmek, onlar => gidiyorlar = они уходят // gidiyor
    uyumak, sen => uyuyorsun = ты спишь
    ders çalışmak, biz => ders çalışıyoruz = мы занимаемся
    yazmak, o => yazıyor = он пишет
    görmek, sen => görüyorsun = ты видишь`]],
    b: [[``, `
    Bak, garson {geliyor|gelıyor|gelüyor:gelmek}! = Смотри, официант идёт!
    Müdür ofiste {bekliyor|bekleyor|beklüyor:beklemek}. = Директор ждёт в офисе.
    Ben bir gazetede {yazıyorum|yaziyorum|yazıyorsun:yazmak}. = Я пишу в одной газете.
    Siz ne {içiyorsunuz|içıyorsunuz|içiyorsun:içmek}, çay mı, kahve mi? = Что вы пьёте, чай или кофе? // Ne içiyorsunuz, çay mı, yoksa kahve mi?
    Kahvaltı {başlıyor|başlayor|başliyor:başlamak}, herkes masada. = Завтрак начинается, все за столом.
    Babam büyük bir gemide {çalışıyor|çalışiyor|çalışıyorsun:çalışmak}. = Папа работает на большом корабле.
    Komşu çok güzel müzik {dinliyor|dinleyor|dinlüyor:dinlemek}. = Сосед слушает очень красивую музыку. // Komşu çok güzel bir müzik dinliyor.
    Bu evde kaç kişi {yaşıyor|yaşayor|yaşiyor:yaşamak}? = Сколько человек живёт в этом доме? // Kaç kişi bu evde yaşıyor?
    Biz salonda televizyon {seyrediyoruz|seyretiyoruz|seyrediyorsunuz:seyretmek}. = Мы смотрим телевизор в гостиной. // Biz salonda televizyon izliyoruz.
    Tamam, biz {gidiyoruz|gitiyoruz|gidiyorsunuz:gitmek}, hoşça kal! = Ладно, мы уходим, пока!
    Saat on bir, sen hâlâ {uyuyorsun|uyıyorsun|uyuyorum:uyumak}! = Одиннадцать часов, а ты всё ещё спишь!
    Çocuk sadece ekmek {yiyor|yeyor|yeyiyor:yemek}. = Ребёнок ест только хлеб.
    Burada bir banka ve bir eczane {görüyorum|göruyorum|görüyorsun:görmek}. = Я вижу здесь банк и аптеку. // Burada banka ve eczane görüyorum.
    Siz çok iyi Türkçe {konuşuyorsunuz|konuşıyorsunuz|konuşuyorsun:konuşmak}! = Вы очень хорошо говорите по-турецки! // Siz Türkçe çok iyi konuşuyorsunuz! // Siz çok güzel Türkçe konuşuyorsunuz!
    Siz yine bahçede sohbet {ediyorsunuz|etiyorsunuz|ediyorsun:etmek}! = Вы опять болтаете в саду!
    Ofiste herkes yeni bilgisayar {kullanıyor|kullaniyor|kullanuyor:kullanmak}. = В офисе все пользуются новыми компьютерами. // Herkes ofiste yeni bilgisayar kullanıyor.
    Aşçı mutfakta ne {yapıyor|yapiyor|yapuyor:yapmak}? = Что повар делает на кухне? // Mutfakta aşçı ne yapıyor?
    Biz bugün Türkçe {çalışıyoruz|çalışiyoruz|çalışıyorsunuz:çalışmak}. = Сегодня мы занимаемся турецким.
    Ben şimdi eski bir roman {okuyorum|okıyorum|okuyoruz:okumak}. = Я сейчас читаю старый роман.
    Otobüs yok, biz hâlâ durakta {bekliyoruz|bekleyoruz|bekliyorsunuz:beklemek}. = Автобуса нет, мы всё ещё ждём на остановке. // Otobüs yok, hâlâ durakta bekliyoruz.
    Sen ne {izliyorsun|izleyorsun|izliyor:izlemek}, yeni bir şey mi? = Что ты смотришь, что-то новое? // Sen ne seyrediyorsun, yeni bir şey mi?
    Biz kantinde yemek {yiyoruz|yeyoruz|yiyorsunuz:yemek}. = Мы едим в столовой.`]],
    c: [[``, `
    Biz çok çalışıyoruz. = Мы много работаем.
    Siz nerede çalışıyorsunuz? = Где вы работаете? // Nerede çalışıyorsunuz siz?
    Kim telefonda konuşuyor? = Кто говорит по телефону? // Telefonda kim konuşuyor?
    Murat hâlâ yazıyor. = Мурат всё ещё пишет.
    Siz burada ne yapıyorsunuz? = Что вы здесь делаете? // Burada ne yapıyorsunuz siz?
    Ben şimdi kahve yapıyorum. = Я сейчас делаю кофе. // Kahve yapıyorum şimdi. // Ben şimdi kahve pişiriyorum.
    Kedi koltukta uyuyor. = Кошка спит в кресле.
    Saat sekiz, herkes yemek yiyor. = Восемь часов, все едят.
    Annem mutfakta yemek yapıyor. = Мама готовит еду на кухне. // Annem mutfakta yemek pişiriyor. // Mutfakta annem yemek yapıyor.
    Otobüs geliyor, ben gidiyorum. = Автобус идёт, я ухожу.
    Burada çok turist görüyorum. = Я вижу здесь много туристов. // Ben çok turist görüyorum burada.
    Bugün evde roman okuyorum. = Сегодня я читаю дома роман. // Bugün evde bir roman okuyorum.
    Öğretmen geliyor, ders başlıyor. = Учитель идёт, урок начинается. // Öğretmen geliyor ve ders başlıyor.
    Ben eski bir telefon kullanıyorum. = Я пользуюсь старым телефоном. // Ben eski telefon kullanıyorum.
    Ofiste şimdi kim çalışıyor? = Кто сейчас работает в офисе? // Şimdi ofiste kim çalışıyor? // Kim şimdi ofiste çalışıyor? // Şimdi kim ofiste çalışıyor?
    Yağmur var, kafede bekliyoruz. = Идёт дождь, мы ждём в кафе. // Yağmur var, biz kafede bekliyoruz.
    Murat Bey, çok güzel yazıyorsunuz! = Мурат-бей, вы очень красиво пишете!
    Elif ve ben kafede sohbet ediyoruz. = Мы с Элиф болтаем в кафе. // Ben ve Elif kafede sohbet ediyoruz. // Elif'le kafede sohbet ediyoruz. // Biz Elif'le kafede sohbet ediyoruz.
    Çocuklar bahçede dondurma yiyor. = Дети едят в саду мороженое. // Çocuklar bahçede dondurma yiyorlar. // Bahçede çocuklar dondurma yiyor.
    Ben Minsk'te yaşıyorum, siz nerede yaşıyorsunuz? = Я живу в Минске, а где живёте вы? // Ben Minsk'te yaşıyorum, ya siz nerede yaşıyorsunuz?
    Misafirler yorgun ama hâlâ sohbet ediyor. = Гости устали, но всё ещё болтают. // Misafirler yorgun ama hâlâ sohbet ediyorlar.
    Babam televizyon izliyor, annem kitap okuyor. = Папа смотрит телевизор, а мама читает книгу. // Babam televizyon izliyor, annem de kitap okuyor. // Babam televizyon seyrediyor, annem kitap okuyor. // Babam televizyon seyrediyor, annem de kitap okuyor.
    Öğrenciler sınıfta müzik dinliyor ve sohbet ediyor. = Студенты слушают в классе музыку и болтают. // Öğrenciler sınıfta müzik dinliyor ve sohbet ediyorlar. // Öğrenciler sınıfta müzik dinliyorlar ve sohbet ediyorlar.`]],
    d: [[`Скажите то же самое о себе`, `
    Elif kapıda bekliyor. => Ben kapıda bekliyorum. = Я жду у двери.
    Murat eski bir evde yaşıyor. => Ben eski bir evde yaşıyorum. = Я живу в старом доме.
    Turistler dondurma yiyor. => Ben dondurma yiyorum. = Я ем мороженое.
    Şoför radyo dinliyor. => Ben radyo dinliyorum. = Я слушаю радио.
    Müdür şimdi gidiyor. => Ben şimdi gidiyorum. = Я сейчас ухожу.
    Siz gazete okuyorsunuz. => Ben gazete okuyorum. = Я читаю газету.
    Kasiyer yeni bir bilgisayar kullanıyor. => Ben yeni bir bilgisayar kullanıyorum. = Я пользуюсь новым компьютером.`], [`Спросите о том, что стоит в скобках`, `
    Kemal mutfakta çalışıyor. (mutfakta) => Kemal nerede çalışıyor? = Где работает Кемаль? // Nerede çalışıyor Kemal?
    Öğrenciler roman okuyor. (roman) => Öğrenciler ne okuyor? = Что читают студенты? // Öğrenciler ne okuyorlar?
    Garson geliyor. (garson) => Kim geliyor? = Кто идёт?
    Burada beş kişi bekliyor. (beş) => Burada kaç kişi bekliyor? = Сколько человек здесь ждёт? // Kaç kişi burada bekliyor?
    Komşular Ankara'da yaşıyor. (Ankara'da) => Komşular nerede yaşıyor? = Где живут соседи? // Komşular nerede yaşıyorlar?
    Murat bahçede uyuyor. (Murat) => Bahçede kim uyuyor? = Кто спит в саду? // Kim bahçede uyuyor?
    Çocuk süt içiyor. (süt) => Çocuk ne içiyor? = Что пьёт ребёнок?`], [`Обратитесь к человеку вежливо, на «вы»`, `
    Sen çok güzel kahve yapıyorsun. => Siz çok güzel kahve yapıyorsunuz. = Вы делаете очень вкусный кофе.
    Sen hangi gazetede yazıyorsun? => Siz hangi gazetede yazıyorsunuz? = В какой газете вы пишете?
    Sen ne okuyorsun, roman mı? => Siz ne okuyorsunuz, roman mı? = Что вы читаете, роман?`]]}, {a: [[`Поставьте глагол в настоящее время: отрицание или вопрос с нужным лицом`, `
    çalışmak, siz, отрицание => çalışmıyorsunuz = вы не работаете
    okumak, sen, отрицание => okumuyorsun = ты не читаешь
    gülmek, ben, отрицание => gülmüyorum = я не смеюсь
    yemek, onlar, отрицание => yemiyorlar = они не едят // yemiyor
    gitmek, ben, отрицание => gitmiyorum = я не ухожу
    beklemek, o, отрицание => beklemiyor = он не ждёт
    başlamak, o, отрицание => başlamıyor = не начинается
    koşmak, sen, отрицание => koşmuyorsun = ты не бегаешь
    görmek, ben, отрицание => görmüyorum = я не вижу
    yaşamak, biz, отрицание => yaşamıyoruz = мы не живём
    sohbet etmek, biz, отрицание => sohbet etmiyoruz = мы не болтаем
    kullanmak, ben, отрицание => kullanmıyorum = я не пользуюсь
    konuşmak, o, отрицание => konuşmuyor = он не разговаривает
    gelmek, biz, вопрос => geliyor muyuz? = мы придём?
    gitmek, siz, вопрос => gidiyor musunuz? = вы уходите?
    izlemek, siz, вопрос => izliyor musunuz? = вы смотрите?
    dinlemek, sen, вопрос => dinliyor musun? = ты слушаешь?
    konuşmak, onlar, вопрос => konuşuyorlar mı? = они разговаривают? // konuşuyor mu?
    görmek, siz, вопрос => görüyor musunuz? = вы видите?
    uyumak, onlar, вопрос => uyuyorlar mı? = они спят? // uyuyor mu?
    dinlenmek, sen, вопрос => dinleniyor musun? = ты отдыхаешь?
    yemek, sen, вопрос => yiyor musun? = ты ешь?
    başlamak, o, вопрос => başlıyor mu? = начинается?
    gelmek, sen, вопрос с отрицанием => gelmiyor musun? = ты не придёшь?
    içmek, siz, вопрос с отрицанием => içmiyor musunuz? = вы не пьёте?
    beklemek, onlar, вопрос с отрицанием => beklemiyorlar mı? = они не ждут? // beklemiyor mu?`]],
    b: [[``, `
    Patron bugün {gelmiyor|geliyor|gelmıyor:gelmek}, çünkü hasta. = Начальник сегодня не придёт, потому что болеет. // Bugün patron gelmiyor, çünkü hasta.
    Siz neden {beklemiyorsunuz|beklemiyorsun|beklimiyorsunuz:beklemek}? = Почему вы не ждёте? // Neden beklemiyorsunuz siz?
    Ben et {yemiyorum|yimiyorum|yemıyorum:yemek}, etsiz çorba var mı? = Я не ем мясо, есть суп без мяса?
    Akşamları kahve {içiyor musun|içiyorsun mu|içiyor mısın:içmek}? = Ты пьёшь кофе по вечерам?
    Affedersiniz, klima {çalışmıyor|çalışmayor|çalışmiyor:çalışmak}. = Извините, кондиционер не работает. // Özür dilerim, klima çalışmıyor.
    Siz {dinliyor musunuz|dinliyorsunuz mu|dinleyor musunuz:dinlemek}? Ders başlıyor. = Вы слушаете? Урок начинается.
    Film komik, Elif neden {gülmüyor|gülmiyor|gülmuyor:gülmek}? = Фильм смешной, почему Элиф не смеётся? // Film komik, neden Elif gülmüyor?
    Biz gece sokakta {dolaşmıyoruz|dolaşmiyoruz|dolaşmıyorsunuz:dolaşmak}. = Мы не гуляем по улицам ночью. // Biz geceleri sokakta dolaşmıyoruz.
    Çok kahve içiyorum, gece {uyumuyorum|uyumıyorum|uyumuyor:uyumak}. = Я пью много кофе и ночью не сплю. // Çok kahve içiyorum ve gece uyumuyorum.
    Siz burada {yaşıyor musunuz|yaşıyorsunuz mu|yaşayor musunuz:yaşamak}? = Вы живёте здесь? // Siz burada mı yaşıyorsunuz?
    Ben hiç televizyon {izlemiyorum|izlimiyorum|izliyorum:izlemek}, zaten evde yok. = Я совсем не смотрю телевизор, его и так дома нет. // Ben hiç televizyon seyretmiyorum, zaten evde yok.
    Bebek hâlâ {uyuyor mu|uyuyor mı|uyuyor musun:uyumak}? = Малыш всё ещё спит?
    Affedersiniz, kahvaltı şimdi {başlıyor mu|başlıyor mı|başlayor mu:başlamak}? = Простите, завтрак сейчас начинается? // Affedersiniz, kahvaltı şimdi mi başlıyor?
    Aslında her sabah {koşmuyorum|koşmıyorum|koşmuyor:koşmak}, çok tembelim. = Вообще-то я бегаю не каждое утро, я очень ленивая.
    Gözlüksüz hiç {görmüyorum|görmiyorum|görmuyorum:görmek}. = Без очков я совсем не вижу.
    Murat, neden {yazmıyorsun|yazmiyorsun|yazmıyor:yazmak}? Roman hâlâ hazır değil! = Мурат, почему ты не пишешь? Роман всё ещё не готов!
    Bu akşam {dinleniyor muyuz|dinleniyoruz mu|dinleniyor musun:dinlenmek}, yoksa çalışıyor muyuz? = Мы сегодня вечером отдыхаем или работаем? // Bu akşam dinleniyor muyuz, çalışıyor muyuz?
    Her gün spor {yapmıyoruz|yapmiyoruz|yapmayoruz:yapmak} ama sık sık koşuyoruz. = Мы занимаемся спортом не каждый день, но часто бегаем.
    Şoför neden {gitmiyor|gidmiyor|gitmıyor:gitmek}? = Почему водитель не едет? // Neden şoför gitmiyor?
    Biz gidiyoruz, sen de {geliyor musun|geliyorsun mu|geliyor musunuz:gelmek}? = Мы уходим, ты тоже идёшь? // Biz gidiyoruz, sen de mi geliyorsun?
    Biz bu otelde kahvaltı {etmiyoruz|edmiyoruz|etmıyoruz:etmek}. = Мы не завтракаем в этом отеле. // Biz bu otelde kahvaltı yapmıyoruz.
    Annem bilgisayar {kullanmıyor|kullanmiyor|kullanmayor:kullanmak}, sadece telefon kullanıyor. = Мама не пользуется компьютером, только телефоном.`]],
    c: [[``, `
    Siz de bekliyor musunuz? = Вы тоже ждёте? // Siz de mi bekliyorsunuz?
    Bugün çalışmıyorum, dinleniyorum. = Сегодня я не работаю, отдыхаю.
    Elif et yiyor mu? = Элиф ест мясо?
    Otobüs neden gelmiyor? = Почему автобус не идёт? // Neden otobüs gelmiyor?
    Asansör çalışmıyor mu? = Лифт не работает?
    Biz akşamları kahve içmiyoruz. = Мы не пьём кофе по вечерам. // Biz akşamları hiç kahve içmiyoruz.
    Affedersiniz, Türkçe konuşmuyorum. = Извините, я не говорю по-турецки. // Özür dilerim, Türkçe konuşmuyorum. // Affedersiniz, Türkçe bilmiyorum. // Özür dilerim, Türkçe bilmiyorum.
    Komşular hiçbir zaman gülmüyor. = Соседи никогда не смеются. // Komşular hiçbir zaman gülmüyorlar. // Komşular hiç gülmüyor.
    Murat gece uyumuyor, yazıyor. = Мурат ночью не спит, а пишет. // Murat geceleri uyumuyor, yazıyor. // Gece Murat uyumuyor, yazıyor.
    Çocuklar neden ders çalışmıyor? = Почему дети не делают уроки? // Çocuklar neden ders çalışmıyorlar? // Neden çocuklar ders çalışmıyor?
    Evde mi çalışıyorsunuz, ofiste mi? = Вы работаете дома или в офисе? // Evde mi, ofiste mi çalışıyorsunuz? // Evde mi çalışıyorsunuz, yoksa ofiste mi? // Evde mi, yoksa ofiste mi çalışıyorsunuz?
    Çay mı içiyorsun, kahve mi? = Ты пьёшь чай или кофе? // Çay mı, kahve mi içiyorsun? // Çay mı içiyorsun, yoksa kahve mi? // Çay mı, yoksa kahve mi içiyorsun?
    Müdür bu akşam gelmiyor mu? = Директор сегодня вечером не придёт? // Bu akşam müdür gelmiyor mu?
    Biz burada yaşamıyoruz, turistiz. = Мы здесь не живём, мы туристы.
    Çok yorgunum ama hâlâ uyumuyorum. = Я очень устала, но всё ещё не сплю.
    Biz beklemiyoruz, zaten gidiyoruz. = Мы не ждём, мы и так уходим.
    Orada bir eczane görüyor musunuz? = Вы видите там аптеку? // Orada eczane görüyor musunuz?
    Neden böyle konuşuyorsun, kızgın mısın? = Почему ты так говоришь, ты сердишься?
    Ben roman okumuyorum, sadece gazete okuyorum. = Я не читаю романы, я читаю только газеты.
    Televizyon izlemiyor musun? Film başlıyor! = Ты не смотришь телевизор? Фильм начинается! // Televizyon seyretmiyor musun? Film başlıyor!
    Her gün burada mı kahvaltı ediyorsunuz? = Вы каждый день здесь завтракаете? // Her gün burada mı kahvaltı yapıyorsunuz? // Her gün burada kahvaltı ediyor musunuz? // Her gün burada kahvaltı yapıyor musunuz?
    Neden yemek yemiyorsunuz, aç değil misiniz? = Почему вы не едите, вы не голодны? // Neden yemiyorsunuz, aç değil misiniz?
    Aslında her gün spor yapmıyorum, arada sırada koşuyorum. = Вообще-то я не каждый день занимаюсь спортом, я бегаю время от времени.`]],
    d: [[`Ответьте «нет» полной фразой`, `
    Elif uyuyor mu? => Hayır, Elif uyumuyor. = Нет, Элиф не спит. // Hayır, uyumuyor. // Hayır, o uyumuyor.
    Şimdi gidiyor musun? => Hayır, şimdi gitmiyorum. = Нет, я сейчас не ухожу. // Hayır, gitmiyorum.
    Müzik dinliyor musun? => Hayır, müzik dinlemiyorum. = Нет, я не слушаю музыку. // Hayır, dinlemiyorum.
    Siz burada mı çalışıyorsunuz? => Hayır, burada çalışmıyorum. = Нет, я здесь не работаю. // Hayır, burada çalışmıyoruz.
    Çocuklar gülüyor mu? => Hayır, çocuklar gülmüyor. = Нет, дети не смеются. // Hayır, gülmüyor. // Hayır, gülmüyorlar. // Hayır, çocuklar gülmüyorlar.
    Sabahları koşuyor musun? => Hayır, sabahları koşmuyorum. = Нет, по утрам я не бегаю. // Hayır, koşmuyorum.`], [`Сделайте из сообщения вопрос`, `
    Sık sık film izliyorsun. => Sık sık film izliyor musun? = Ты часто смотришь фильмы?
    Siz her akşam dolaşıyorsunuz. => Siz her akşam dolaşıyor musunuz? = Вы гуляете каждый вечер? // Siz her akşam mı dolaşıyorsunuz?
    Turistler geliyorlar. => Turistler geliyorlar mı? = Туристы идут? // Turistler geliyor mu?
    Biz burada bekliyoruz. => Biz burada bekliyor muyuz? = Мы ждём здесь? // Biz burada mı bekliyoruz?
    Kemal kahvaltı ediyor. => Kemal kahvaltı ediyor mu? = Кемаль завтракает?`], [`Собеседник говорит о себе. Удивитесь и переспросите его на «ты»`, `
    Süt içmiyorum. => Süt içmiyor musun? = Ты не пьёшь молоко?
    Hiç dinlenmiyorum. => Hiç dinlenmiyor musun? = Ты совсем не отдыхаешь?
    Gece çalışıyorum. => Gece çalışıyor musun? = Ты работаешь ночью? // Gece mi çalışıyorsun?
    Bilgisayar kullanmıyorum. => Bilgisayar kullanmıyor musun? = Ты не пользуешься компьютером?
    Hiç kitap okumuyorum. => Hiç kitap okumuyor musun? = Ты совсем не читаешь книги?`]]}, {a: [[`Присоедините к слову послелог ile слитно или поставьте глагол в настоящее время`, `
    otobüs, на чём => otobüsle = на автобусе
    tren, на чём => trenle = на поезде
    uçak, на чём => uçakla = на самолёте
    vapur, на чём => vapurla = на пароме
    şemsiye, с чем => şemsiyeyle = с зонтом
    bilgisayar, на чём => bilgisayarla = на компьютере
    anahtar, чем => anahtarla = ключом
    bebek, с кем => bebekle = с малышом
    komşu, с кем => komşuyla = с соседом
    müdür, с кем => müdürle = с директором
    annem, с кем => annemle = с мамой
    Ali, с кем => Ali'yle = с Али
    Murat, с кем => Murat'la = с Муратом
    arkadaşlar, с кем => arkadaşlarla = с друзьями
    ben, с кем => benimle = со мной
    sen, с кем => seninle = с тобой
    o, с кем => onunla = с ним
    siz, с кем => sizinle = с вами
    onlar, с кем => onlarla = с ними
    kim, с кем => kiminle = с кем
    kalkmak, sen => kalkıyorsun = ты встаёшь
    yatmak, biz => yatıyoruz = мы ложимся спать
    toplamak, ben => topluyorum = я убираю, собираю
    yürümek, onlar => yürüyorlar = они идут пешком // yürüyor
    düşünmek, siz => düşünüyorsunuz = вы думаете
    yıkamak, o => yıkıyor = он моет
    temizlemek, biz => temizliyoruz = мы убираем
    dans etmek, siz => dans ediyorsunuz = вы танцуете
    pişirmek, ben => pişiriyorum = я готовлю`]],
    b: [[``, `
    Elif her sabah {tramvayla|tramvayyla|tramvayle:tramvay} geliyor. = Элиф каждое утро приезжает на трамвае. // Her sabah Elif tramvayla geliyor.
    Araba bozuk, bugün {otobüsle|otobüsla|otobüste:otobüs} gidiyoruz. = Машина сломана, сегодня мы едем на автобусе. // Araba bozuk, otobüsle gidiyoruz bugün.
    Sen {kiminle|kimde|kimyle:kim} dans ediyorsun? = С кем ты танцуешь? // Kiminle dans ediyorsun sen?
    Müdür bugün {benimle|bende|benyle:ben} konuşmuyor. = Директор сегодня со мной не разговаривает. // Bugün müdür benimle konuşmuyor.
    Ben yemek yapıyorum, sen bulaşık {yıkıyorsun|yıkayorsun|yıkıyor:yıkamak}. = Я готовлю, а ты моешь посуду. // Ben yemek pişiriyorum, sen bulaşık yıkıyorsun. // Ben yemek yapıyorum, sen de bulaşık yıkıyorsun.
    Biz genellikle çok erken {kalkıyoruz|kalkiyoruz|kalkıyorsunuz:kalkmak}. = Обычно мы встаём очень рано.
    Önce çamaşır yıkıyorum, sonra ütü {yapıyorum|alıyorum|yapiyorum:yapmak}. = Сначала я стираю, потом глажу.
    Her akşam {Ali'yle|Ali'la|Ali'de:Ali} ders çalışıyorum. = Каждый вечер я занимаюсь с Али. // Ali'yle her akşam ders çalışıyorum.
    Bu akşam dans {ediyor musunuz|etiyor musunuz|ediyorsunuz mu:etmek}? = Вы сегодня вечером танцуете? // Siz bu akşam dans ediyor musunuz?
    Babam {gözlükle|gözlükla|gözlüğle:gözlük} okuyor. = Папа читает в очках.
    Şimdi duş {alıyorum|ediyorum|aliyorum:almak}, sonra geliyorum. = Сейчас я принимаю душ, потом приду.
    Turistler {haritayla|haritala|haritada:harita} dolaşıyor. = Туристы гуляют с картой. // Turistler haritayla dolaşıyorlar.
    Biz her akşam {onlarla|onunla|onlarda:onlar} yemek yiyoruz. = Мы каждый вечер ужинаем с ними. // Biz onlarla her akşam yemek yiyoruz. // Biz her akşam onlarla akşam yemeği yiyoruz.
    Annem temizlik {yapıyor|alıyor|yapiyor:yapmak}, babam yemek pişiriyor. = Мама убирается, папа готовит еду. // Annem temizlik yapıyor, babam da yemek pişiriyor. // Annem temizlik yapıyor, babam yemek yapıyor.
    Hep {vapurla|vapurle|vapurda:vapur} geliyorum, çünkü manzara çok güzel. = Я всегда езжу сюда на пароме, потому что вид очень красивый. // Her zaman vapurla geliyorum, çünkü manzara çok güzel.
    Elif {müdürle|müdürla|müdürde:müdür} telefonda konuşuyor. = Элиф говорит с директором по телефону. // Elif telefonda müdürle konuşuyor.
    Dedem çok güzel hikâye {anlatıyor|anladıyor|anlatiyor:anlatmak}. = Дедушка очень хорошо рассказывает истории. // Dedem çok güzel hikâyeler anlatıyor. // Dede çok güzel hikâye anlatıyor.
    Çok geç {yatıyorsun|yadıyorsun|yatiyorsun:yatmak}, neden? = Ты очень поздно ложишься, почему?
    Ne {düşünüyorsun|düşünuyorsun|düşüniyorsun:düşünmek}, neden sessizsin? = О чём ты думаешь, почему такая тихая?
    Ben {seninle|sende|senyle:sen} konuşuyorum, neden dinlemiyorsun? = Я с тобой разговариваю, почему ты не слушаешь?
    Ayşe her gün beş oda {temizliyor|temizleyor|temizlüyor:temizlemek}. = Айше каждый день убирает пять номеров. // Her gün Ayşe beş oda temizliyor.
    Misafirler {bizimle|bizde|bizyle:biz} kahvaltı yapıyor. = Гости завтракают с нами. // Misafirler bizimle kahvaltı yapıyorlar. // Misafirler bizimle kahvaltı ediyor.`]],
    c: [[``, `
    Siz kiminle yaşıyorsunuz? = С кем вы живёте? // Kiminle yaşıyorsunuz siz?
    Misafirler uçakla geliyor. = Гости прилетают на самолёте. // Misafirler uçakla geliyorlar.
    Sabahları önce kahve içiyorum. = По утрам я сначала пью кофе. // Ben sabahları ilk önce kahve içiyorum.
    Onlarla neden konuşmuyorsun? = Почему ты с ними не разговариваешь? // Neden onlarla konuşmuyorsun?
    Elif'le alışveriş yapıyoruz. = Мы с Элиф делаем покупки. // Elif ve ben alışveriş yapıyoruz. // Ben Elif'le alışveriş yapıyorum.
    Siz bizimle geliyor musunuz? = Вы идёте с нами? // Siz de bizimle geliyor musunuz? // Siz bizimle mi geliyorsunuz?
    Neden hep onunla dans ediyorsun? = Почему ты всегда танцуешь с ним? // Neden her zaman onunla dans ediyorsun? // Neden onunla hep dans ediyorsun?
    Ben duş almıyorum, banyo yapıyorum. = Я не принимаю душ, я принимаю ванну.
    Yağmur var, şemsiyeyle dolaşıyoruz. = Идёт дождь, мы гуляем с зонтом.
    Otelde her gün çok yoruluyoruz. = В отеле мы каждый день очень устаём. // Her gün otelde çok yoruluyoruz.
    Murat her gün komşularla sohbet ediyor. = Мурат каждый день болтает с соседями. // Her gün Murat komşularla sohbet ediyor. // Murat komşularla her gün sohbet ediyor.
    Bu akşam arkadaşlarla yemek pişiriyoruz. = Сегодня вечером мы с друзьями готовим еду. // Bu akşam arkadaşlarla yemek yapıyoruz.
    Müdür benimle değil, seninle konuşuyor. = Директор говорит не со мной, а с тобой. // Müdür seninle konuşuyor, benimle değil.
    Ben kalemle değil, bilgisayarla yazıyorum. = Я пишу не ручкой, а на компьютере. // Ben kalemle değil, bilgisayarda yazıyorum.
    Çamaşır yıkıyor ve ütü yapıyorum. = Я стираю бельё и глажу. // Çamaşır yıkıyorum ve ütü yapıyorum.
    Önce temizlik yapıyoruz, sonra dinleniyoruz. = Сначала мы убираемся, потом отдыхаем.
    Babam çok erken kalkıyor, ben geç kalkıyorum. = Папа встаёт очень рано, а я встаю поздно. // Babam çok erken kalkıyor, ben de geç kalkıyorum. // Babam çok erken kalkıyor ama ben geç kalkıyorum.
    Herkes hazırlanıyor, sen hâlâ uyuyorsun! = Все собираются, а ты всё ещё спишь! // Herkes hazırlanıyor ama sen hâlâ uyuyorsun!
    Otobüsle mi gidiyorsun, arabayla mı? = Ты едешь на автобусе или на машине? // Otobüsle mi, arabayla mı gidiyorsun? // Otobüsle mi gidiyorsun, yoksa arabayla mı? // Otobüsle mi, yoksa arabayla mı gidiyorsun? // Otobüsle mi geliyorsun, arabayla mı? // Otobüsle mi, arabayla mı geliyorsun? // Otobüsle mi geliyorsun, yoksa arabayla mı? // Otobüsle mi, yoksa arabayla mı geliyorsun?
    Genellikle otobüsle gidiyoruz, bazen yürüyoruz. = Обычно мы ездим на автобусе, иногда ходим пешком. // Biz genellikle otobüsle gidiyoruz ama bazen yürüyoruz.
    Bazen geç yatıyoruz ama hep erken kalkıyoruz. = Иногда мы поздно ложимся, но всегда встаём рано. // Bazen geç yatıyoruz ama her zaman erken kalkıyoruz. // Bazen geç yatıyoruz ama daima erken kalkıyoruz.
    Sabah erken uyanıyor ve kahvaltı hazırlıyorum. = Утром я рано просыпаюсь и готовлю завтрак. // Sabah erken uyanıyorum ve kahvaltı hazırlıyorum. // Sabahları erken uyanıyorum ve kahvaltı hazırlıyorum.`]],
    d: [[`Ответьте на вопрос полной фразой, возьмите слово из скобок`, `
    Kiminle dans ediyorsun? (Ayşe) => Ayşe'yle dans ediyorum. = Я танцую с Айше. // Ayşe'yle.
    Kiminle konuşuyorsun? (postacı) => Postacıyla konuşuyorum. = Я разговариваю с почтальоном. // Postacıyla.
    Kiminle yaşıyorsun? (kardeşim) => Kardeşimle yaşıyorum. = Я живу с сестрой. // Kardeşimle.
    Nasıl geliyorsunuz? (araba) => Arabayla geliyoruz. = Мы едем на машине. // Arabayla geliyorum. // Arabayla.
    Kiminle çalışıyorsunuz? (avukatlar) => Avukatlarla çalışıyorum. = Я работаю с адвокатами. // Avukatlarla çalışıyoruz. // Avukatlarla.
    Elif kiminle sohbet ediyor? (onlar) => Elif onlarla sohbet ediyor. = Элиф болтает с ними. // Onlarla sohbet ediyor. // Onlarla.`], [`Соедините две фразы в одну союзом ve`, `
    Film izliyoruz. Dondurma yiyoruz. => Film izliyor ve dondurma yiyoruz. = Мы смотрим фильм и едим мороженое. // Film izliyoruz ve dondurma yiyoruz.
    Erken kalkıyorum. Spor yapıyorum. => Erken kalkıyor ve spor yapıyorum. = Я рано встаю и занимаюсь спортом. // Erken kalkıyorum ve spor yapıyorum.
    Müzik dinliyorsunuz. Dans ediyorsunuz. => Müzik dinliyor ve dans ediyorsunuz. = Вы слушаете музыку и танцуете. // Müzik dinliyorsunuz ve dans ediyorsunuz.
    Alışveriş yapıyorsun. Yemek pişiriyorsun. => Alışveriş yapıyor ve yemek pişiriyorsun. = Ты делаешь покупки и готовишь еду. // Alışveriş yapıyorsun ve yemek pişiriyorsun.
    Bulaşık yıkıyorum. Radyo dinliyorum. => Bulaşık yıkıyor ve radyo dinliyorum. = Я мою посуду и слушаю радио. // Bulaşık yıkıyorum ve radyo dinliyorum.`], [`Сделайте фразу отрицательной`, `
    Genellikle erken yatıyorum. => Genellikle erken yatmıyorum. = Обычно я не ложусь рано.
    Bu akşam sizinle geliyoruz. => Bu akşam sizinle gelmiyoruz. = Сегодня вечером мы с вами не идём.
    Murat evde ütü yapıyor. => Murat evde ütü yapmıyor. = Мурат не гладит дома.
    Ayşe balkonda çamaşır topluyor. => Ayşe balkonda çamaşır toplamıyor. = Айше не собирает бельё на балконе.`]]}],
  t08: [{a: [[`Поставьте слово в дательный падеж: куда? на что? к кому?`, `
    otel => otele = в отель
    kafe => kafeye = в кафе
    müze => müzeye = в музей
    yatak => yatağa = на кровать
    durak => durağa = на остановку
    koltuk => koltuğa = в кресло
    ekmek => ekmeğe = на хлеб
    kitap => kitaba = в книгу, на книгу
    uçak => uçağa = в самолёт
    park => parka = в парк
    sınıf => sınıfa = в класс
    ofis => ofise = в офис
    lokanta => lokantaya = в ресторан
    kütüphane => kütüphaneye = в библиотеку
    oda => odaya = в комнату
    araba => arabaya = в машину
    kapı => kapıya = к двери
    gemi => gemiye = на корабль
    asansör => asansöre = в лифт
    çatı => çatıya = на крышу
    orman => ormana = в лес
    tramvay => tramvaya = в трамвай
    su => suya = в воду
    o => ona = на него, ему
    bu => buna = на это, этому
    şu => şuna = вон на то
    doktor => doktora = к врачу
    İzmir => İzmir'e = в Измир
    Ankara => Ankara'ya = в Анкару`]],
    b: [[``, `
    Affedersiniz, bu otobüs {müzeye|müzede|müzeya:müze} gidiyor mu? = Извините, этот автобус идёт к музею?
    Yağmur var, biz {kafeye|kafede|kafeya:kafe} giriyoruz. = Идёт дождь, мы заходим в кафе.
    Murat her akşam {terasa|terasta|terase:teras} çıkıyor. = Мурат каждый вечер выходит на террасу. // Her akşam Murat terasa çıkıyor.
    Ali, neden {arabaya|arabada|arabaa:araba} binmiyorsun? = Али, почему ты не садишься в машину?
    Turistler hep {haritaya|haritada|haritaa:harita} bakıyor. = Туристы всё время смотрят на карту. // Turistler hep haritaya bakıyorlar. // Turistler her zaman haritaya bakıyor.
    Yarın {Ankara'ya|Ankara'da|Ankara'a:Ankara} uçakla gidiyoruz. = Завтра мы летим в Анкару на самолёте. // Yarın uçakla Ankara'ya gidiyoruz.
    Misafirler {otele|otelde|otela:otel} çok geç dönüyor. = Гости возвращаются в отель очень поздно. // Misafirler otele çok geç dönüyorlar. // Misafirler çok geç otele dönüyor.
    Anne, ben {sokağa|sokakta|sokaka:sokak} çıkıyorum! = Мама, я выхожу на улицу! // Anne, ben dışarı çıkıyorum!
    Köpek {mutfağa|mutfakta|mutfaka:mutfak} girmiyor. = Собака не заходит на кухню.
    Neden {dolaba|dolapta|dolapa:dolap} bakıyorsun? Orada yemek yok. = Почему ты смотришь в шкаф? Там нет еды.
    Çocuklar {suya|suda|sua:su} giriyor. = Дети заходят в воду. // Çocuklar suya giriyorlar.
    Yeni {eve|evde|eva:ev} alışıyor musunuz? = Вы привыкаете к новому дому? // Siz yeni eve alışıyor musunuz?
    Tren {köye|köyde|köya:köy} gitmiyor, biz arabayla gidiyoruz. = Поезд в деревню не идёт, мы едем на машине. // Köye tren gitmiyor, biz arabayla gidiyoruz.
    {Eczaneye|Eczanede|Eczanea:eczane} nasıl gidiyoruz? = Как нам пройти в аптеку?
    Kedi yine {masaya|masada|masaa:masa} çıkıyor. = Кошка опять залезает на стол. // Yine kedi masaya çıkıyor.
    Otobüs neden {buraya|burada|buraa:burası} gelmiyor? = Почему автобус сюда не приезжает? // Neden otobüs buraya gelmiyor? // Otobüs buraya neden gelmiyor?
    Akşamları {parka|parkta|parke:park} gidiyoruz ve koşuyoruz. = По вечерам мы ходим в парк и бегаем. // Akşamları parka gidiyor ve koşuyoruz.
    Ben {internete|internette|interneta:internet} girmiyorum, şifre yok. = Я не выхожу в интернет, нет пароля. // Ben internete girmiyorum, çünkü şifre yok.
    Uçak {Minsk'e|Minsk'te|Minsk'a:Minsk} dönüyor. = Самолёт возвращается в Минск.
    Öğrenciler {sınıfa|sınıfta|sınıfe:sınıf} giriyor, ders başlıyor. = Студенты заходят в класс, урок начинается. // Öğrenciler sınıfa giriyorlar, ders başlıyor.
    Ben {asansöre|asansörde|asansöra:asansör} binmiyorum, hep yürüyorum. = Я не сажусь в лифт, всегда хожу пешком.
    Murat bugün {evde|eve|evda:ev}, işe gitmiyor. = Мурат сегодня дома, на работу не идёт. // Bugün Murat evde, işe gitmiyor.
    Biz şimdi {bahçede|bahçeye|bahçeda:bahçe} kahvaltı ediyoruz. = Мы сейчас завтракаем в саду. // Biz şimdi bahçede kahvaltı yapıyoruz.
    Siz yarın {nereye|nerede|nereya:neresi} gidiyorsunuz? = Куда вы завтра едете? // Yarın nereye gidiyorsunuz siz?`]],
    c: [[``, `
    Şimdi otele dönüyoruz. = Сейчас мы возвращаемся в отель. // Otele dönüyoruz şimdi.
    Siz nereye bakıyorsunuz? = Куда вы смотрите? // Nereye bakıyorsunuz siz?
    Ben yeni telefona alışıyorum. = Я привыкаю к новому телефону.
    Bu tren İzmir'e gidiyor mu? = Этот поезд идёт в Измир? // Bu tren İzmir'e mi gidiyor?
    Misafirler buraya dönmüyor. = Гости сюда не возвращаются. // Misafirler buraya dönmüyorlar.
    Babam her sabah bahçeye çıkıyor. = Папа каждое утро выходит в сад. // Her sabah babam bahçeye çıkıyor.
    Uçağa biniyoruz, görüşürüz! = Мы садимся в самолёт, увидимся! // Biz uçağa biniyoruz, görüşmek üzere!
    Ali okula değil, parka gidiyor! = Али идёт не в школу, а в парк! // Ali parka gidiyor, okula değil!
    Dışarı çıkmıyoruz, çünkü yağmur var. = Мы не выходим на улицу, потому что идёт дождь. // Sokağa çıkmıyoruz, çünkü yağmur var.
    Biz tramvaya biniyoruz, ya siz? = Мы садимся в трамвай, а вы? // Biz tramvaya biniyoruz, siz?
    Yarın köye arabayla gidiyorum. = Завтра я еду в деревню на машине. // Yarın arabayla köye gidiyorum.
    Murat neden şehre dönmüyor? = Почему Мурат не возвращается в город? // Neden Murat şehre dönmüyor? // Murat şehre neden dönmüyor?
    Yarın evdeyim, işe gitmiyorum. = Завтра я дома, на работу не иду. // Yarın evdeyim, işe gitmiyorum ben.
    Akşam eczaneye gidiyor musun? = Ты вечером идёшь в аптеку? // Bu akşam eczaneye gidiyor musun? // Akşam eczaneye mi gidiyorsun?
    Kahvaltıya gelmiyorum, çok uykum var. = Я не приду на завтрак, я очень хочу спать. // Kahvaltıya gelmiyorum, çünkü çok uykum var.
    Herkes terasta, sen de oraya gidiyor musun? = Все на террасе, ты тоже идёшь туда? // Herkes terasta, sen de oraya mı gidiyorsun? // Herkes terasta, sen de mi oraya gidiyorsun? // Herkes terasta, oraya sen de gidiyor musun?
    Elif mutfağa giriyor ve dolaba bakıyor. = Элиф заходит на кухню и смотрит в шкаф.
    Bavul arabada, ben şimdi odaya çıkıyorum. = Чемодан в машине, я сейчас поднимаюсь в номер. // Bavul arabada, ben odaya çıkıyorum şimdi.
    Kedi suya bakıyor ama girmiyor. = Кошка смотрит на воду, но не заходит.
    Denize mi gidiyorsunuz, ormana mı? = Вы едете на море или в лес? // Denize mi, ormana mı gidiyorsunuz? // Denize mi gidiyorsunuz, yoksa ormana mı? // Denize mi, yoksa ormana mı gidiyorsunuz?
    Büyük şehirde yaşıyorum ama sık sık köye gidiyorum. = Я живу в большом городе, но часто езжу в деревню. // Büyük bir şehirde yaşıyorum ama sık sık köye gidiyorum.
    Çocuklar sahilde, biz de sahile gidiyoruz. = Дети на берегу, мы тоже идём на берег.`]],
    d: [[`Человек уже на месте. Скажите, что он только идёт или едет туда`, `
    Murat kafede. => Murat kafeye gidiyor. = Мурат идёт в кафе.
    Öğrenciler kütüphanede. => Öğrenciler kütüphaneye gidiyor. = Студенты идут в библиотеку. // Öğrenciler kütüphaneye gidiyorlar.
    Biz ormandayız. => Biz ormana gidiyoruz. = Мы идём в лес.
    Elif İzmir'de. => Elif İzmir'e gidiyor. = Элиф едет в Измир.
    Siz mutfaktasınız. => Siz mutfağa gidiyorsunuz. = Вы идёте на кухню.
    Ben duraktayım. => Ben durağa gidiyorum. = Я иду на остановку.
    Sen ofistesin. => Sen ofise gidiyorsun. = Ты едешь в офис.
    Onlar orada. => Onlar oraya gidiyor. = Они идут туда. // Onlar oraya gidiyorlar.`], [`Ответьте полной фразой. Слово из скобок поставьте в падеж, которого требует вопрос`, `
    Nereye gidiyorsunuz? (lokanta) => Lokantaya gidiyoruz. = Мы идём в ресторан. // Lokantaya gidiyorum. // Lokantaya.
    Nerede çalışıyorsun? (banka) => Bankada çalışıyorum. = Я работаю в банке. // Bankada.
    Müdür nereye bakıyor? (pencere) => Müdür pencereye bakıyor. = Директор смотрит на окно. // Pencereye bakıyor. // Pencereye.
    Elif nerede? (bahçe) => Elif bahçede. = Элиф в саду. // Bahçede.
    Kedi nereye çıkıyor? (ağaç) => Kedi ağaca çıkıyor. = Кошка лезет на дерево. // Ağaca çıkıyor. // Ağaca.
    Turistler neye biniyor? (vapur) => Turistler vapura biniyor. = Туристы садятся на паром. // Turistler vapura biniyorlar. // Vapura biniyor. // Vapura biniyorlar. // Vapura.
    Nerede bekliyorsunuz? (kapı) => Kapıda bekliyorum. = Я жду у двери. // Kapıda bekliyoruz. // Kapıda.
    Nereye dönüyorsun? (Minsk) => Minsk'e dönüyorum. = Я возвращаюсь в Минск. // Minsk'e.`]]}, {a: [[`Поставьте слово в исходный падеж: откуда? из чего? от кого?`, `
    banka => bankadan = из банка
    ofis => ofisten = из офиса
    park => parktan = из парка
    müze => müzeden = из музея
    sokak => sokaktan = с улицы
    uçak => uçaktan = из самолёта
    taksi => taksiden = из такси
    gemi => gemiden = с корабля
    tren => trenden = из поезда
    asansör => asansörden = из лифта
    sınıf => sınıftan = из класса
    dolap => dolaptan = из шкафа
    mutfak => mutfaktan = из кухни
    pencere => pencereden = из окна
    köy => köyden = из деревни
    lokanta => lokantadan = из ресторана
    istasyon => istasyondan = с вокзала
    bisiklet => bisikletten = с велосипеда
    ders => dersten = с урока
    kitap => kitaptan = из книги
    su => sudan = из воды
    masa => masadan = со стола
    komşu => komşudan = от соседа
    Bursa => Bursa'dan = из Бурсы
    Minsk => Minsk'ten = из Минска
    Murat => Murat'tan = от Мурата
    arkadaş => arkadaştan = от друга
    otel => otelden = из отеля`]],
    b: [[``, `
    Şimdi {trenden|trende|trendan:tren} iniyorum, sen neredesin? = Я сейчас выхожу из поезда, а ты где?
    Biz {Bursa'dan|Bursa'da|Bursa'den:Bursa} otobüsle dönüyoruz. = Мы возвращаемся из Бурсы на автобусе. // Biz otobüsle Bursa'dan dönüyoruz.
    {Bakkaldan|Bakkala|Bakkalden:bakkal} ekmek ve süt alıyorum. = Я покупаю в бакалее хлеб и молоко. // Bakkaldan süt ve ekmek alıyorum.
    Annem {yağmurdan|yağmurda|yağmurden:yağmur} hiç hoşlanmıyor. = Мама совсем не любит дождь.
    Kedi {sudan|suda|suden:su} nefret ediyor. = Кошка ненавидит воду.
    Otelden {istasyona|istasyondan|istasyonda:istasyon} kadar yürüyoruz. = От отеля до вокзала мы идём пешком.
    {Buradan|Burada|Buraya:burası} havalimanına otobüs var mı? = Отсюда есть автобус до аэропорта?
    Yolcular {gemiye|gemide|gemiden:gemi} biniyor. = Пассажиры садятся на корабль. // Yolcular gemiye biniyorlar.
    Her akşam {işten|işte|işden:iş} metroyla dönüyorum. = Каждый вечер я возвращаюсь с работы на метро. // Her akşam metroyla işten dönüyorum.
    Hangi {durakta|duraktan|durakda:durak} iniyorsunuz? = На какой остановке вы выходите? // Siz hangi durakta iniyorsunuz?
    Neden {pencereden|pencereye|pencerede:pencere} giriyorsun? Kapı var! = Почему ты входишь через окно? Есть же дверь!
    Müdür bugün {ofisten|ofiste|ofisden:ofis} erken çıkıyor. = Директор сегодня рано уходит из офиса. // Bugün müdür ofisten erken çıkıyor.
    Affedersiniz, bu tren {nereden|nerede|nereten:neresi} geliyor? = Извините, откуда идёт этот поезд?
    {Evden|Evde|Evdan:ev} okula kadar bisikletle gidiyorum. = От дома до школы я еду на велосипеде. // Bisikletle evden okula kadar gidiyorum.
    Siz {komşularla|komşulardan|komşulara:komşular} iyi anlaşıyor musunuz? = Вы хорошо ладите с соседями?
    Gemi İzmir'den {Antalya'ya|Antalya'dan|Antalya'da:Antalya} gidiyor. = Корабль идёт из Измира в Анталью.
    Siz {metrodan|metroya|metroda:metro} korkuyor musunuz? = Вы боитесь метро?
    Elif bugün {işe|işte|işa:iş} taksiyle gidiyor. = Элиф сегодня едет на работу на такси. // Elif bugün taksiyle işe gidiyor. // Bugün Elif işe taksiyle gidiyor.
    Yemek yapmıyorum, çorba {lokantadan|lokantada|lokantaden:lokanta} geliyor. = Я не готовлю, суп привозят из ресторана.
    Çocuklar {okuldan|okulda|okulden:okul} çıkıyor ve parka koşuyor. = Дети выходят из школы и бегут в парк. // Çocuklar okuldan çıkıyor ve parka koşuyorlar. // Çocuklar okuldan çıkıyorlar ve parka koşuyorlar.
    Ben hâlâ {metrodayım|metrodanım|metroyayım:metro}, bekle! = Я ещё в метро, подожди!
    Hasan Bey balkondan {denize|denizde|denizden:deniz} bakıyor. = Хасан-бей смотрит с балкона на море. // Hasan Bey denize balkondan bakıyor.`]],
    c: [[``, `
    Neden sudan korkuyorsun? = Почему ты боишься воды? // Sudan neden korkuyorsun?
    Buradan denize kadar yürüyoruz. = Отсюда до моря мы идём пешком.
    Bu otobüs nereden kalkıyor? = Откуда отправляется этот автобус? // Nereden kalkıyor bu otobüs?
    Nereden bilet alıyoruz? = Где мы покупаем билеты? // Bileti nereden alıyoruz? // Biletleri nereden alıyoruz?
    Murat yeni komşuyla tanışıyor. = Мурат знакомится с новым соседом. // Murat yeni bir komşuyla tanışıyor.
    Yarın evden çok erken çıkıyoruz. = Завтра мы очень рано выходим из дома. // Yarın çok erken evden çıkıyoruz.
    İstasyona kadar metroyla gidiyorum. = До вокзала я еду на метро. // Metroyla istasyona kadar gidiyorum.
    Havalimanına nasıl gidiyorsunuz? = Как вы едете в аэропорт? // Siz havalimanına nasıl gidiyorsunuz?
    Elif ofisten değil, evden geliyor. = Элиф едет не из офиса, а из дома. // Elif evden geliyor, ofisten değil.
    Taksiden inmiyorum, çünkü yağmur var. = Я не выхожу из такси, потому что идёт дождь.
    Yeni patrondan hoşlanıyor musunuz? = Вам нравится новый начальник? // Siz yeni müdürden hoşlanıyor musunuz?
    Ben marketten değil, pazardan alıyorum. = Я покупаю не в магазине, а на рынке. // Ben pazardan alıyorum, marketten değil.
    Hastaneden çıkıyorum, şimdi eve dönüyorum. = Я выхожу из больницы, сейчас возвращаюсь домой. // Hastaneden çıkıyorum ve şimdi eve dönüyorum.
    Murat misafirlerle ilgilenmiyor, sadece yazıyor. = Мурат не занимается гостями, он только пишет.
    Bursa'ya trenle mi gidiyorsunuz, otobüsle mi? = Вы едете в Бурсу на поезде или на автобусе? // Bursa'ya trenle mi, otobüsle mi gidiyorsunuz? // Bursa'ya trenle mi gidiyorsunuz, yoksa otobüsle mi? // Bursa'ya trenle mi, yoksa otobüsle mi gidiyorsunuz?
    Bisikletten iniyorum ve parkta yürüyorum. = Я слезаю с велосипеда и иду по парку. // Bisikletten iniyor ve parkta yürüyorum.
    Uçaktan nefret ediyorum, hep trenle gidiyorum. = Я ненавижу самолёты, всегда езжу на поезде. // Uçaklardan nefret ediyorum, hep trenle gidiyorum. // Uçaktan nefret ediyorum, her zaman trenle gidiyorum. // Uçaklardan nefret ediyorum, her zaman trenle gidiyorum.
    İşten çıkıyorum ve markete gidiyorum. = Я ухожу с работы и иду в магазин. // İşten çıkıyor ve markete gidiyorum.
    Yolcular otobüsten iniyor ve otele giriyor. = Пассажиры выходят из автобуса и заходят в отель. // Yolcular otobüsten iniyor ve otele giriyorlar. // Yolcular otobüsten iniyorlar ve otele giriyorlar.
    Kedi ağaçtan inmiyor, çünkü bahçede köpek var. = Кошка не слезает с дерева, потому что в саду собака. // Kedi ağaçtan inmiyor, çünkü bahçede bir köpek var.
    Tren İstanbul'dan Ankara'ya gidiyor, İzmir'e gitmiyor. = Поезд идёт из Стамбула в Анкару, в Измир он не идёт. // Tren İstanbul'dan Ankara'ya gidiyor, İzmir'e değil.
    Otobüse biniyoruz ve üçüncü durakta iniyoruz. = Мы садимся в автобус и выходим на третьей остановке. // Otobüse biniyor ve üçüncü durakta iniyoruz.`]],
    d: [[`Всё наоборот: человек не садится и не входит, а выходит`, `
    Taksiye biniyorum. => Taksiden iniyorum. = Я выхожу из такси.
    Yolcular uçağa biniyor. => Yolcular uçaktan iniyor. = Пассажиры выходят из самолёта. // Yolcular uçaktan iniyorlar.
    Siz metroya biniyorsunuz. => Siz metrodan iniyorsunuz. = Вы выходите из метро. // Siz metrodan çıkıyorsunuz.
    Müdür ofise giriyor. => Müdür ofisten çıkıyor. = Директор выходит из офиса.
    Biz odaya giriyoruz. => Biz odadan çıkıyoruz. = Мы выходим из комнаты.
    Öğrenciler sınıfa giriyor. => Öğrenciler sınıftan çıkıyor. = Студенты выходят из класса. // Öğrenciler sınıftan çıkıyorlar.
    Sen eczaneye giriyorsun. => Sen eczaneden çıkıyorsun. = Ты выходишь из аптеки.`], [`Ответьте полной фразой. Слово из скобок поставьте в форму, которой требует вопрос`, `
    Uçak nereden geliyor? (Ankara) => Uçak Ankara'dan geliyor. = Самолёт прилетает из Анкары. // Ankara'dan geliyor. // Ankara'dan.
    Kimden korkuyorsun? (müdür) => Müdürden korkuyorum. = Я боюсь директора. // Müdürden.
    Şehre nasıl gidiyorsun? (taksi) => Şehre taksiyle gidiyorum. = Я еду в город на такси. // Taksiyle gidiyorum. // Taksiyle.
    Nerede iniyorsun? (ikinci durak) => İkinci durakta iniyorum. = Я выхожу на второй остановке. // İkinci durakta.
    Nereye kadar yürüyorsunuz? (park) => Parka kadar yürüyoruz. = Мы идём пешком до парка. // Parka kadar yürüyorum. // Parka kadar.
    Kiminle geliyorsunuz? (arkadaşlar) => Arkadaşlarla geliyoruz. = Мы придём с друзьями. // Arkadaşlarla geliyorum. // Arkadaşlarla.
    Nereden çıkıyorsun? (banka) => Bankadan çıkıyorum. = Я выхожу из банка. // Bankadan.`], [`Скажите, что идёте пешком от первого места до второго`, `
    otel, müze => Otelden müzeye kadar yürüyorum. = Я иду пешком от отеля до музея.
    durak, ofis => Duraktan ofise kadar yürüyorum. = Я иду пешком от остановки до офиса.
    sahil, köy => Sahilden köye kadar yürüyorum. = Я иду пешком от берега до деревни.
    hastane, eczane => Hastaneden eczaneye kadar yürüyorum. = Я иду пешком от больницы до аптеки.`]]}, {a: [[`Поставьте слово в форму, на которую указывает вопрос`, `
    ben, от кого => benden = от меня
    sen, от кого => senden = от тебя
    o, от кого => ondan = от него
    biz, от кого => bizden = от нас
    siz, от кого => sizden = от вас
    onlar, от кого => onlardan = от них
    kim, от кого => kimden = от кого
    ben, на кого => bana = на меня
    sen, к кому => sana = к тебе
    kim, на кого => kime = на кого
    onlar, у кого => onlarda = у них
    o, у кого => onda = у него
    siz, у кого => sizde = у вас
    ben, с кем => benimle = со мной
    o, с кем => onunla = с ним
    biz, с кем => bizimle = с нами
    bu, от чего => bundan = от этого
    kardeşim, кому => kardeşime = моему брату
    annem, кому => anneme = маме
    babam, от кого => babamdan = от папы
    Murat, кому => Murat'a = Мурату
    Ayşe, кому => Ayşe'ye = Айше
    Kerem, от кого => Kerem'den = от Керема
    misafirler, кому => misafirlere = гостям
    müdür, от кого => müdürden = от директора
    komşu, кому => komşuya = соседу
    çocuk, кому => çocuğa = ребёнку
    arkadaşım, кому => arkadaşıma = моей подруге`]],
    b: [[``, `
    Yarın {sana|sende|sene:sen} telefon ediyorum, tamam mı? = Завтра я тебе позвоню, хорошо? // Sana yarın telefon ediyorum, tamam mı?
    Elif {ondan|onda|odan:o} borç istemiyor. = Элиф не просит у него в долг.
    Bu hediye {size|siz|siza:siz}, buyurun! = Этот подарок вам, прошу!
    Ayşe {bana|bende|bene:ben} her gün mesaj yazıyor. = Айше каждый день пишет мне сообщения. // Ayşe her gün bana mesaj yazıyor. // Her gün Ayşe bana mesaj yazıyor.
    Öğretmen {onlara|onlarda|onlare:onlar} çok kızıyor. = Учитель очень сердится на них.
    Murat yine {telefona|telefonda|telefone:telefon} bakıyor. = Мурат опять смотрит в телефон. // Yine Murat telefona bakıyor.
    Bu mektup {kimden|kime|kimde:kim}? Annemden. = От кого это письмо? От мамы.
    {Kime|Kimden|Kimde:kim} e-posta yazıyorsunuz? = Кому вы пишете электронное письмо?
    Neden {derse|dersten|derste:ders} başlamıyoruz? = Почему мы не начинаем урок? // Biz neden derse başlamıyoruz?
    Ben {babamdan|babamda|babamden:babam} para istemiyorum. = Я не прошу у папы денег.
    Hemşire {hastalara|hastalarda|hastalardan:hastalar} yardım ediyor. = Медсестра помогает больным.
    Kaptan {bize|bizde|bizden:biz} selam veriyor. = Капитан здоровается с нами.
    Siz bu {işten|işe|işte:iş} hoşlanıyor musunuz? = Вам нравится эта работа?
    Annem {benden|bende|bendan:ben} yardım istiyor. = Мама просит меня о помощи.
    Elif bugün {bizimle|bize|bizden:biz} sohbet etmiyor. = Элиф сегодня с нами не болтает. // Bugün Elif bizimle sohbet etmiyor.
    Siz {yeni insanlarla|yeni insanlara|yeni insanlardan:yeni insanlar} tanışıyor musunuz? = Вы знакомитесь с новыми людьми?
    Biz küçük bir {köyde|köye|köyden:köy} oturuyoruz. = Мы живём в маленькой деревне. // Biz küçük bir köyde yaşıyoruz.
    Ben {ona|onda|ondan:o} değil, sana kızıyorum. = Я сержусь не на него, а на тебя. // Ben sana kızıyorum, ona değil.
    Hasan Bey {denizden|denize|denizde:deniz} değil, karadan korkuyor. = Хасан-бей боится не моря, а суши. // Hasan Bey karadan korkuyor, denizden değil.
    Siz {bizden|bize|bizde:biz} neden korkuyorsunuz? = Почему вы нас боитесь? // Siz neden bizden korkuyorsunuz?
    Ben {garsona|garsonda|garsondan:garson} soruyorum: boş masa var mı? = Я спрашиваю официанта: есть свободный столик?
    Bu akşam {onunla|ona|onda:o} dans etmiyorum. = Сегодня вечером я с ним не танцую.`]],
    c: [[``, `
    Sana kim yardım ediyor? = Кто тебе помогает? // Kim sana yardım ediyor?
    Hediye sana değil, bana! = Подарок не тебе, а мне! // Hediye bana, sana değil!
    Merak etme, sana kızmıyorum. = Не волнуйся, я на тебя не сержусь.
    Ali öğretmenden korkuyor mu? = Али боится учителя? // Ali öğretmenden mi korkuyor?
    Yarın size mesaj yazıyorum. = Завтра я напишу вам сообщение. // Size yarın mesaj yazıyorum. // Yarın size bir mesaj yazıyorum.
    Biz onlardan yardım istemiyoruz. = Мы не просим у них помощи.
    Kime soruyorsun, bana mı? = Кого ты спрашиваешь, меня?
    Elif bize her akşam telefon ediyor. = Элиф звонит нам каждый вечер. // Elif her akşam bize telefon ediyor. // Her akşam Elif bize telefon ediyor.
    Bana bir çay, ona bir kahve, lütfen. = Мне чай, а ему кофе, пожалуйста. // Bana çay, ona kahve, lütfen. // Bana bir çay, ona da bir kahve, lütfen. // Bana çay, ona da kahve, lütfen.
    Bana yalan söylüyorsun, değil mi? = Ты мне врёшь, да?
    Neden ona hiç selam vermiyorsun? = Почему ты с ним совсем не здороваешься? // Ona neden hiç selam vermiyorsun?
    Ben size değil, kaptana soruyorum. = Я спрашиваю не вас, а капитана. // Ben kaptana soruyorum, size değil.
    Babam bana büyük bir hediye veriyor. = Папа дарит мне большой подарок. // Babam bana büyük hediye veriyor.
    Rehber turistlere çok güzel hikâyeler anlatıyor. = Гид рассказывает туристам очень красивые истории. // Rehber turistlere çok güzel hikâye anlatıyor.
    Çocuk bizden değil, karanlıktan korkuyor. = Ребёнок боится не нас, а темноты. // Çocuk karanlıktan korkuyor, bizden değil.
    Kaptan iskelede yolculara selam veriyor. = Капитан на пристани здоровается с пассажирами. // İskelede kaptan yolculara selam veriyor. // Kaptan yolculara iskelede selam veriyor.
    Vapurdan iniyoruz ve iskelede oturuyoruz. = Мы сходим с парома и сидим на пристани. // Vapurdan iniyor ve iskelede oturuyoruz.
    Önce kahvaltı ediyoruz, sonra işe başlıyoruz. = Сначала мы завтракаем, потом приступаем к работе. // Önce kahvaltı yapıyoruz, sonra işe başlıyoruz.
    Elif bana soru soruyor ama dinlemiyor. = Элиф задаёт мне вопросы, но не слушает. // Elif bana sorular soruyor ama dinlemiyor.
    Komşuya yardım ediyoruz, çünkü o çok yaşlı. = Мы помогаем соседу, потому что он очень старый. // Komşuya yardım ediyoruz, çünkü çok yaşlı.
    Onunla konuşuyorum ama ona bir şey söylemiyorum. = Я с ним разговариваю, но ничего ему не говорю. // Onunla konuşuyorum ama ona hiçbir şey söylemiyorum. // Onunla konuşuyorum ama bir şey söylemiyorum.
    Yeni müdürle iyi anlaşıyorum ama ondan korkuyorum. = Я хорошо лажу с новым директором, но боюсь его.
    Patron bizden hoşlanmıyor ama bize çok para veriyor. = Начальнику мы не нравимся, но он даёт нам много денег. // Patron bizden hoşlanmıyor ama çok para veriyor.`]],
    d: [[`Замените человека местоимением «он» или «они» в нужной форме`, `
    Murat'a mektup yazıyorum. => Ona mektup yazıyorum. = Я пишу ему письмо.
    Elif'le dans ediyorum. => Onunla dans ediyorum. = Я танцую с ней.
    Patrondan korkuyoruz. => Ondan korkuyoruz. = Мы его боимся.
    Misafirlere çay veriyoruz. => Onlara çay veriyoruz. = Мы даём им чай.
    Komşulardan hoşlanmıyorum. => Onlardan hoşlanmıyorum. = Они мне не нравятся.
    Öğrencilerle sohbet ediyorum. => Onlarla sohbet ediyorum. = Я болтаю с ними.
    Anahtar Hasan Bey'de. => Anahtar onda. = Ключ у него.
    Doktora bir şey soruyorum. => Ona bir şey soruyorum. = Я его кое о чём спрашиваю.`], [`Поменяйте людей местами: было «я тебе», стало «ты мне»`, `
    Ben sana yardım ediyorum. => Sen bana yardım ediyorsun. = Ты мне помогаешь.
    Siz bize telefon ediyorsunuz. => Biz size telefon ediyoruz. = Мы вам звоним.
    Ben senden korkuyorum. => Sen benden korkuyorsun. = Ты меня боишься.
    O bana bakıyor. => Ben ona bakıyorum. = Я смотрю на него.
    Onlar bizimle konuşuyor. => Biz onlarla konuşuyoruz. = Мы разговариваем с ними.
    Sen ona hediye veriyorsun. => O sana hediye veriyor. = Он дарит тебе подарок.
    Biz onlardan hoşlanıyoruz. => Onlar bizden hoşlanıyor. = Мы им нравимся. // Onlar bizden hoşlanıyorlar.
    Ben size kızıyorum. => Siz bana kızıyorsunuz. = Вы на меня сердитесь.`]]}],
  t09: [{a: [[`Скажите, чего человек хочет: действие или предмет и глагол istemek в нужном лице`, `
    yüzmek, ben => yüzmek istiyorum = я хочу плавать
    dinlenmek, biz => dinlenmek istiyoruz = мы хотим отдохнуть
    kalmak, onlar => kalmak istiyorlar = они хотят остаться // kalmak istiyor
    öğrenmek, sen => öğrenmek istiyorsun = ты хочешь выучить
    oynamak, o => oynamak istiyor = он хочет играть
    gezmek, siz => gezmek istiyorsunuz = вы хотите погулять
    kalmak, ben, отрицание => kalmak istemiyorum = я не хочу оставаться
    beklemek, biz, отрицание => beklemek istemiyoruz = мы не хотим ждать
    konuşmak, o, отрицание => konuşmak istemiyor = он не хочет разговаривать
    uyumak, sen, отрицание => uyumak istemiyorsun = ты не хочешь спать
    dans etmek, siz, отрицание => dans etmek istemiyorsunuz = вы не хотите танцевать
    gitmek, onlar, отрицание => gitmek istemiyorlar = они не хотят уходить // gitmek istemiyor
    yemek, siz, вопрос => yemek istiyor musunuz? = вы хотите есть?
    yüzmek, sen, вопрос => yüzmek istiyor musun? = ты хочешь плавать?
    seyahat etmek, onlar, вопрос => seyahat etmek istiyorlar mı? = они хотят путешествовать? // seyahat etmek istiyor mu?
    kalmak, biz, вопрос => kalmak istiyor muyuz? = мы хотим остаться?
    başlamak, o, вопрос => başlamak istiyor mu? = он хочет начать?
    oturmak, siz, вопрос с отрицанием => oturmak istemiyor musunuz? = вы не хотите сесть?
    gelmek, sen, вопрос с отрицанием => gelmek istemiyor musun? = ты не хочешь прийти?
    çay, ben => çay istiyorum = я хочу чай
    tatil, biz => tatil istiyoruz = мы хотим в отпуск
    para, ben, отрицание => para istemiyorum = я не хочу денег
    su, siz, вопрос => su istiyor musunuz? = вы хотите воды?
    yardım, biz, отрицание => yardım istemiyoruz = мы не просим помощи
    dondurma, onlar, вопрос => dondurma istiyorlar mı? = они хотят мороженое? // dondurma istiyor mu?`]],
    b: [[``, `
    Ben tatilde hiç çalışmak {istemiyorum|istimiyorum|istemiyor:istemek}. = В отпуске я совсем не хочу работать. // Ben tatilde çalışmak hiç istemiyorum.
    Siz ne içmek {istiyorsunuz|istiyorsun|isteyorsunuz:istemek}? = Что вы хотите выпить? // Ne içmek istiyorsunuz siz?
    Elif {Kapadokya'ya|Kapadokya'da|Kapadokya'a:Kapadokya} gitmek istemiyor mu? = Элиф не хочет поехать в Каппадокию?
    Biz eski bir {köyde|köye|köyden:köy} kalmak istiyoruz. = Мы хотим пожить в старой деревне.
    Kardeşim gitar çalmak {istiyor|isteyor|istiyorum:istemek} ama gitar yok. = Мой брат хочет играть на гитаре, но гитары нет.
    Ali de futbol oynamak {istiyor mu|istiyor mı|isteyor mu:istemek}? = Али тоже хочет играть в футбол? // Ali de mi futbol oynamak istiyor?
    Bu {otobüse|otobüste|otobüsten:otobüs} binmek istemiyorum, çok dolu. = Я не хочу садиться в этот автобус, он переполнен. // Bu otobüse binmek istemiyorum, çünkü çok dolu.
    Kerem {gemiden|gemide|gemidan:gemi} inmek istiyor. = Керем хочет сойти с корабля.
    Yarın müzeye gitmek istiyor {musun|misin|mısın:mı}? = Ты хочешь завтра пойти в музей? // Yarın müzeye mi gitmek istiyorsun?
    {Müdürden|Müdürde|Müdürdan:müdür} zam istiyoruz. = Мы просим у директора прибавку. // Biz müdürden zam istiyoruz.
    Biz hafta sonu evde oturmak {istemiyoruz|istemeyoruz|istemiyorsunuz:istemek}. = В выходные мы не хотим сидеть дома. // Biz hafta sonu evde kalmak istemiyoruz.
    Murat {bizimle|bize|bizden:biz} yüzmek istemiyor, çünkü sudan korkuyor. = Мурат не хочет плавать с нами, потому что боится воды.
    Siz gerçekten burada kalmak {istiyor musunuz|istiyorsunuz mu|isteyor musunuz:istemek}? = Вы правда хотите остаться здесь? // Siz gerçekten burada mı kalmak istiyorsunuz?
    Affedersiniz, {size|sizde|sizden:siz} bir şey sormak istiyorum. = Извините, я хочу вас кое о чём спросить. // Pardon, size bir şey sormak istiyorum. // Özür dilerim, size bir şey sormak istiyorum.
    Biz İzmir'de üç gün kalmak {istiyoruz|isteyoruz|istiyorlar:istemek}. = Мы хотим остаться в Измире на три дня. // Üç gün İzmir'de kalmak istiyoruz.
    Siz {kiminle|kime|kimden:kim} seyahat etmek istiyorsunuz? = С кем вы хотите путешествовать?
    Ali neden {okula|okulda|okule:okul} gitmek istemiyor? = Почему Али не хочет идти в школу? // Neden Ali okula gitmek istemiyor? // Ali okula neden gitmek istemiyor?
    Yorgunuz, {taksiyle|takside|taksiyi:taksi} dönmek istiyoruz. = Мы устали, хотим вернуться на такси.
    Yeni oyun çok güzel, sen de oynamak {istemiyor musun|istemiyorsun mu|istimiyor musun:istemek}? = Новая игра очень хорошая, ты не хочешь тоже поиграть?
    Turistler {buradan|burada|buraya:burası} gitmek istemiyor. = Туристы не хотят отсюда уезжать. // Turistler buradan gitmek istemiyorlar.
    Arkadaşım İstanbul'da bir {otelde|otele|otelden:otel} çalışmak istiyor. = Моя подруга хочет работать в отеле в Стамбуле. // Arkadaşım İstanbul'da otelde çalışmak istiyor.
    Affedersiniz, biz balkonlu bir oda {istiyoruz|isteyoruz|istiyorsunuz:istemek}. = Извините, мы хотим номер с балконом. // Pardon, balkonlu bir oda istiyoruz. // Özür dilerim, balkonlu bir oda istiyoruz.`]],
    c: [[``, `
    Biraz dinlenmek istiyorum. = Я хочу немного отдохнуть.
    Eve dönmek istemiyoruz. = Мы не хотим возвращаться домой.
    Burada ne almak istiyorsun, hediye mi? = Что ты хочешь здесь купить, подарок? // Burada ne almak istiyorsun, bir hediye mi?
    Burada oturmak istiyor musunuz? = Вы хотите сидеть здесь? // Burada mı oturmak istiyorsunuz?
    Elif neden konuşmak istemiyor? = Почему Элиф не хочет разговаривать? // Neden Elif konuşmak istemiyor?
    Bir bardak su istiyorum, lütfen. = Я хочу стакан воды, пожалуйста. // Lütfen, bir bardak su istiyorum.
    Annem telefon kullanmak istemiyor. = Мама не хочет пользоваться телефоном.
    Tatilde her gün yüzmek istiyorum. = В отпуске я хочу плавать каждый день. // Her gün yüzmek istiyorum tatilde.
    Siz bizimle gelmek istemiyor musunuz? = Вы не хотите пойти с нами? // Siz de bizimle gelmek istemiyor musunuz?
    Otelde değil, pansiyonda kalmak istiyoruz. = Мы хотим жить не в отеле, а в пансионе. // Pansiyonda kalmak istiyoruz, otelde değil.
    Çocuk dondurma istiyor, çorba istemiyor. = Ребёнок хочет мороженое, а суп не хочет. // Çocuk dondurma istiyor ama çorba istemiyor.
    Antalya'ya uçakla gitmek istiyor musun? = Ты хочешь полететь в Анталью на самолёте? // Uçakla Antalya'ya gitmek istiyor musun? // Antalya'ya uçakla mı gitmek istiyorsun?
    Turistler Kapadokya'da ne görmek istiyor? = Что туристы хотят увидеть в Каппадокии? // Turistler Kapadokya'da ne görmek istiyorlar? // Kapadokya'da turistler ne görmek istiyor?
    Ben müdürle değil, patronla konuşmak istiyorum. = Я хочу поговорить не с директором, а с хозяином. // Ben patronla konuşmak istiyorum, müdürle değil.
    Hafta sonu arkadaşlarla tenis oynamak istiyorum. = В выходные я хочу поиграть с друзьями в теннис. // Hafta sonu tenis oynamak istiyorum arkadaşlarla.
    Havalimanına kadar taksiyle gitmek istemiyoruz. = Мы не хотим ехать до аэропорта на такси. // Taksiyle havalimanına kadar gitmek istemiyoruz. // Havalimanına taksiyle gitmek istemiyoruz.
    Ali kitap okumak değil, oyun oynamak istiyor. = Али хочет не книгу читать, а играть. // Ali kitap okumak istemiyor, oyun oynamak istiyor. // Ali kitap okumak değil, oynamak istiyor. // Ali kitap okumak istemiyor, oynamak istiyor.
    Onlar burada mı oturmak istiyor, orada mı? = Они хотят сидеть здесь или там? // Onlar burada mı, orada mı oturmak istiyor? // Onlar burada mı, orada mı oturmak istiyorlar? // Onlar burada mı oturmak istiyorlar, orada mı?
    Senden borç istemiyorum, sadece konuşmak istiyorum. = Я не прошу у тебя в долг, я просто хочу поговорить.
    Bu gece uyumak değil, roman okumak istiyorum. = Этой ночью я хочу не спать, а читать роман. // Bu gece uyumak istemiyorum, roman okumak istiyorum.
    İstanbul'da yaşamak istiyorum ama kira çok pahalı. = Я хочу жить в Стамбуле, но аренда очень дорогая. // İstanbul'da yaşamak istiyorum ama kiralar çok pahalı.
    Çok yorgunum, bu akşam dışarı çıkmak istemiyorum. = Я очень устала, сегодня вечером не хочу выходить на улицу. // Çok yorgunum, bu akşam sokağa çıkmak istemiyorum.`]],
    d: [[`Спросите гостя на «вы», хочет ли он этого`, `
    çay içmek => Çay içmek istiyor musunuz? = Вы хотите выпить чаю?
    biraz dinlenmek => Biraz dinlenmek istiyor musunuz? = Вы хотите немного отдохнуть?
    bizimle yemek yemek => Bizimle yemek yemek istiyor musunuz? = Вы хотите поесть с нами?
    deniz kenarında oturmak => Deniz kenarında oturmak istiyor musunuz? = Вы хотите посидеть у моря?
    son durakta inmek => Son durakta inmek istiyor musunuz? = Вы хотите выйти на последней остановке?
    otele erken dönmek => Otele erken dönmek istiyor musunuz? = Вы хотите вернуться в отель пораньше?
    bisikletle gezmek => Bisikletle gezmek istiyor musunuz? = Вы хотите покататься на велосипеде?`], [`Откажитесь: ответьте «Нет, не хочу…» полной фразой`, `
    Otobüse biniyor musun? => Hayır, otobüse binmek istemiyorum. = Нет, я не хочу садиться в автобус. // Hayır, binmek istemiyorum.
    Eve dönüyor musunuz? => Hayır, eve dönmek istemiyorum. = Нет, я не хочу возвращаться домой. // Hayır, eve dönmek istemiyoruz. // Hayır, dönmek istemiyorum.
    Televizyon izliyor musun? => Hayır, televizyon izlemek istemiyorum. = Нет, я не хочу смотреть телевизор. // Hayır, izlemek istemiyorum.
    Denize giriyor musun? => Hayır, denize girmek istemiyorum. = Нет, я не хочу заходить в море. // Hayır, girmek istemiyorum.
    Onunla konuşuyor musun? => Hayır, onunla konuşmak istemiyorum. = Нет, я не хочу с ним разговаривать. // Hayır, konuşmak istemiyorum.
    Ona borç veriyor musun? => Hayır, ona borç vermek istemiyorum. = Нет, я не хочу давать ему в долг. // Hayır, borç vermek istemiyorum. // Hayır, vermek istemiyorum.
    Burada kalıyor musun? => Hayır, burada kalmak istemiyorum. = Нет, я не хочу здесь оставаться. // Hayır, kalmak istemiyorum.
    Yarın erken kalkıyor musun? => Hayır, yarın erken kalkmak istemiyorum. = Нет, завтра я не хочу рано вставать. // Hayır, erken kalkmak istemiyorum. // Hayır, kalkmak istemiyorum.`]]}, {a: [[`Соберите фразу по условию: кому что нужно, который, другой, ещё один или сравнение`, `
    sen, palto, нужно => sana palto lazım = тебе нужно пальто // sana bir palto lazım
    biz, üç bilet, нужно => bize üç bilet lazım = нам нужны три билета
    siz, küçük beden, нужно => size küçük beden lazım = вам нужен маленький размер
    o, siyah çizme, нужно => ona siyah çizme lazım = ему нужны чёрные сапоги
    onlar, nakit para, нужно => onlara nakit para lazım = им нужны наличные
    Murat, kravat, нужно => Murat'a kravat lazım = Мурату нужен галстук // Murat'a bir kravat lazım
    annem, yeni çanta, нужно => anneme yeni çanta lazım = маме нужна новая сумка // anneme yeni bir çanta lazım
    çocuk, mavi gömlek, нужно => çocuğa mavi gömlek lazım = ребёнку нужна синяя рубашка // çocuğa mavi bir gömlek lazım
    misafirler, iki oda, нужно => misafirlere iki oda lazım = гостям нужны два номера
    kim, para, нужно (вопрос) => kime para lazım? = кому нужны деньги? // para kime lazım?
    ben, kemer, не нужно => bana kemer lazım değil = мне не нужен ремень
    biz, araba, не нужно => bize araba lazım değil = нам не нужна машина
    siz, çanta, нужно ли => size çanta lazım mı? = вам нужна сумка? // size bir çanta lazım mı?
    uzun, более => daha uzun = длиннее
    rahat, более => daha rahat = удобнее
    güzel, более => daha güzel = красивее
    geniş, более => daha geniş = шире
    beden, другой => başka beden = другой размер // başka bir beden
    otel, другой => başka otel = другой отель // başka bir otel
    tişört, ещё один => bir tişört daha = ещё одна футболка
    gün, ещё два => iki gün daha = ещё два дня
    lira, ещё десять => on lira daha = ещё десять лир
    otobüs, который из всех => hangi otobüs = который автобус
    beden, который из всех => hangi beden = какой размер
    mavi mont, какая-нибудь одна => mavi bir mont = какая-нибудь синяя куртка
    kısa etek, какая-нибудь одна => kısa bir etek = какая-нибудь короткая юбка`]],
    b: [[``, `
    {Bize|Biz|Bizde:biz} bir alışveriş listesi lazım. = Нам нужен список покупок. // Bize alışveriş listesi lazım.
    {Hangi|Nasıl|Ne:который} otobüs havalimanına gidiyor? = Какой автобус идёт в аэропорт? // Havalimanına hangi otobüs gidiyor?
    Bu etek {daha|başka|hangi:более} kısa, değil mi? = Эта юбка короче, правда?
    {Başka|Daha|Hangi:другой} beden yok, sadece otuz altı var. = Другого размера нет, есть только тридцать шестой.
    Siz {kaç|nasıl|nerede:сколько} numara ayakkabı giyiyorsunuz? = Какой размер обуви вы носите? // Kaç numara giyiyorsunuz?
    Bir kahve {daha|başka|hangi:ещё}, lütfen! = Ещё один кофе, пожалуйста! // Lütfen, bir kahve daha!
    Bu ayakkabı {bana|ben|bene:ben} küçük, daha büyük numara var mı? = Эта обувь мне мала, есть размер побольше?
    {Müşteriye|Müşteri|Müşteride:müşteri} bir çift siyah ayakkabı lazım. = Покупателю нужна пара чёрных туфель.
    {Çocuğa|Çocuka|Çocukta:çocuk} yeni bir pijama lazım. = Ребёнку нужна новая пижама. // Çocuğa yeni pijama lazım.
    Bize taksi lazım {değil|yok|değiliz:не}, yürüyoruz. = Нам не нужно такси, мы идём пешком.
    {Sana|Sen|Sende:sen} kaç bilet lazım? = Сколько билетов тебе нужно? // Kaç bilet lazım sana?
    Bu takım elbise {Murat'a|Murat|Murat'e:Murat} çok büyük. = Этот костюм Мурату очень велик.
    Bu çanta güzel ama diğer çanta {daha güzel|güzel daha|başka güzel:güzel}. = Эта сумка красивая, но другая красивее. // Bu çanta güzel ama diğeri daha güzel.
    Bugün siyah pantolon ve beyaz gömlek {giyiyorum|giyeyorum|giyıyorum:giymek}. = Сегодня я надеваю чёрные брюки и белую рубашку. // Bugün siyah bir pantolon ve beyaz bir gömlek giyiyorum. // Bugün beyaz gömlek ve siyah pantolon giyiyorum.
    Burada iki gün {daha|başka|hangi:ещё} kalmak istiyoruz. = Мы хотим остаться здесь ещё на два дня. // İki gün daha burada kalmak istiyoruz.
    {Nasıl|Hangi|Kaç:какой} bir palto istiyorsunuz, uzun mu, kısa mı? = Какое пальто вы хотите, длинное или короткое? // Nasıl bir palto istiyorsunuz, uzun mu, yoksa kısa mı?
    Yeşil şapka {anneme|annem|annema:annem} küçük, mavi şapka daha büyük. = Зелёная шляпа маме мала, а синяя больше. // Yeşil şapka anneme küçük, mavi daha büyük.
    Size yardım lazım {mı|mi|mısınız:ли}? = Вам нужна помощь?
    Nakit para {kime|kim|kimde:kim} lazım, sana mı? = Кому нужны наличные, тебе? // Kime nakit para lazım, sana mı?
    Bu palto {sana|sen|sene:sen} çok uzun ama Elif'e kısa. = Это пальто тебе очень длинное, а Элиф короткое. // Bu palto sana çok uzun, Elif'e kısa.
    Bu çarşı çok pahalı, bize {başka|daha|hangi:другой} bir çarşı lazım. = Этот рынок очень дорогой, нам нужен другой. // Bu çarşı çok pahalı, bize başka çarşı lazım.
    Taksi istemiyorum, metro {daha rahat|rahat daha|rahata:rahat}. = Я не хочу такси, метро удобнее.`]],
    c: [[``, `
    Sana şemsiye lazım mı? = Тебе нужен зонт? // Sana bir şemsiye lazım mı? // Şemsiye sana lazım mı?
    Başka ceket istemiyorum. = Я не хочу другой пиджак. // Başka bir ceket istemiyorum.
    Hangi çanta daha ucuz? = Какая сумка дешевле?
    Bu elbise bana çok uzun. = Это платье мне очень длинное. // Bu elbise çok uzun bana.
    Sana ne lazım, para mı? = Что тебе нужно, деньги?
    Murat'a takım elbise lazım değil. = Мурату не нужен костюм. // Takım elbise Murat'a lazım değil.
    Pazarda tişörtler daha ucuz. = На рынке футболки дешевле. // Tişörtler pazarda daha ucuz. // Çarşıda tişörtler daha ucuz.
    Bir bardak çay daha istiyorum. = Я хочу ещё один стакан чая. // Bir çay daha istiyorum.
    Elbise ne renk, mavi mi, mor mu? = Какого цвета платье, синее или фиолетовое? // Elbise hangi renk, mavi mi, mor mu? // Elbise ne renk, mavi mi, yoksa mor mu?
    Çocuğa hangi beden lazım? = Какой размер нужен ребёнку? // Hangi beden çocuğa lazım? // Çocuğa kaç beden lazım?
    Bize daha büyük bir oda lazım. = Нам нужен номер побольше. // Bize daha büyük oda lazım.
    Mont güzel ama daha ucuz yok mu? = Куртка красивая, но нет ли подешевле? // Mont güzel ama daha ucuzu yok mu? // Mont güzel ama daha ucuz var mı?
    Diğer çarşı daha büyük ve daha rahat. = Другой рынок больше и удобнее. // Diğer pazar daha büyük ve daha rahat. // Diğer çarşı daha büyük ve rahat.
    Turistlere harita lazım, rehbere kahve! = Туристам нужна карта, а гиду кофе! // Turistlere harita lazım, rehbere de kahve! // Turistlere bir harita lazım, rehbere bir kahve!
    Okulda kırmızı ceket giymiyoruz. = В школе мы не носим красные пиджаки. // Okulda kırmızı ceketler giymiyoruz.
    Bana kredi kartı değil, nakit para lazım. = Мне нужна не кредитная карта, а наличные. // Bana nakit para lazım, kredi kartı değil. // Bana kredi kartı değil, nakit lazım.
    Bu kemer Kerem'e kısa, daha uzun var mı? = Этот ремень Керему короткий, есть подлиннее? // Bu kemer Kerem'e kısa, daha uzunu var mı?
    Bavul küçük, bize başka bir çanta lazım. = Чемодан маленький, нам нужна другая сумка. // Bavul küçük, bize başka çanta lazım.
    Neden hep siyah giyiyorsun? Sarı daha güzel. = Почему ты всегда носишь чёрное? Жёлтое красивее. // Neden her zaman siyah giyiyorsun? Sarı daha güzel.
    Anneme hediye lazım ama ne almak istiyorsun? = Маме нужен подарок, но что ты хочешь купить? // Anneme bir hediye lazım ama ne almak istiyorsun?
    Kahverengi ayakkabı da güzel ama siyah daha uygun. = Коричневые туфли тоже красивые, но чёрные больше подходят. // Kahverengi ayakkabı da güzel ama siyah ayakkabı daha uygun.
    Satıcıyla pazarlık yapıyorum, çünkü bu palto çok pahalı. = Я торгуюсь с продавцом, потому что это пальто очень дорогое. // Satıcıyla pazarlık yapıyorum, çünkü palto çok pahalı.`]],
    d: [[`Человек это хочет. Скажите, что это ему нужно`, `
    Ben bugün bir bisiklet istiyorum. => Bana bugün bir bisiklet lazım. = Мне сегодня нужен велосипед. // Bugün bana bir bisiklet lazım. // Bana bugün bisiklet lazım.
    Biz iki taksi istiyoruz. => Bize iki taksi lazım. = Нам нужны два такси.
    Elif beyaz bir mont istiyor. => Elif'e beyaz bir mont lazım. = Элиф нужна белая куртка. // Elif'e beyaz mont lazım.
    Siz ne istiyorsunuz? => Size ne lazım? = Что вам нужно?
    Turistler iyi bir rehber istiyor. => Turistlere iyi bir rehber lazım. = Туристам нужен хороший гид. // Turistlere iyi rehber lazım.
    Sen para istemiyorsun. => Sana para lazım değil. = Тебе не нужны деньги.
    Müdür yeni bir sekreter istiyor. => Müdüre yeni bir sekreter lazım. = Директору нужен новый секретарь. // Müdüre yeni sekreter lazım.
    Onlar büyük bir oda istiyor mu? => Onlara büyük bir oda lazım mı? = Им нужен большой номер? // Onlara büyük oda lazım mı?`], [`Вещь не подошла. Спросите, есть ли с противоположным признаком`, `
    Bu palto uzun. => Daha kısa bir palto var mı? = Есть пальто покороче? // Daha kısa var mı? // Daha kısa palto var mı? // Daha kısası var mı?
    Bu ceket küçük. => Daha büyük bir ceket var mı? = Есть пиджак побольше? // Daha büyük var mı? // Daha büyük ceket var mı? // Daha büyüğü var mı?
    Bu kazak eski. => Daha yeni bir kazak var mı? = Есть свитер поновее? // Daha yeni var mı? // Daha yeni kazak var mı? // Daha yenisi var mı?
    Bu gömlek büyük. => Daha küçük bir gömlek var mı? = Есть рубашка поменьше? // Daha küçük var mı? // Daha küçük gömlek var mı? // Daha küçüğü var mı?
    Bu oda dar. => Daha geniş bir oda var mı? = Есть номер попросторнее? // Daha geniş var mı? // Daha geniş oda var mı? // Daha genişi var mı?`], [`Добавьте в фразу «ещё»: ещё один, ещё три, ещё две`, `
    Bir çorba istiyorum. => Bir çorba daha istiyorum. = Я хочу ещё один суп.
    Üç gün kalıyoruz. => Üç gün daha kalıyoruz. = Мы остаёмся ещё на три дня.
    İki şişe su alıyorum. => İki şişe su daha alıyorum. = Я беру ещё две бутылки воды. // İki şişe daha su alıyorum.`]]}, {a: [[`Предложите это: biz «давай сделаем», ben «давай я сделаю»`, `
    gitmek, ben => gideyim = давай я пойду
    etmek, biz => edelim = давай сделаем
    beklemek, ben => bekleyeyim = давай я подожду
    başlamak, biz => başlayalım = давай начнём
    yemek, ben => yiyeyim = давай я поем
    okumak, biz => okuyalım = давай почитаем
    okumak, ben => okuyayım = давай я прочитаю
    sormak, ben => sorayım = давай я спрошу
    vermek, biz => verelim = давай дадим
    kalkmak, biz => kalkalım = давай встанем
    dönmek, biz => dönelim = давай вернёмся
    binmek, biz => binelim = давай сядем (в транспорт)
    inmek, biz => inelim = давай выйдем
    bakmak, ben => bakayım = давай я посмотрю
    söylemek, ben => söyleyeyim = давай я скажу
    uyumak, biz => uyuyalım = давай поспим
    çıkmak, ben => çıkayım = давай я выйду
    temizlemek, ben => temizleyeyim = давай я уберу
    yürümek, ben => yürüyeyim = давай я пройдусь
    toplamak, biz => toplayalım = давай соберём
    yardım etmek, ben => yardım edeyim = давай я помогу
    görmek, biz => görelim = давай посмотрим, увидим
    beklemek, biz, отрицание => beklemeyelim = давай не будем ждать
    konuşmak, biz, отрицание => konuşmayalım = давай не будем говорить
    yapmak, ben, отрицание => yapmayayım = давай я не буду делать
    yemek, biz, отрицание => yemeyelim = давай не будем есть
    binmek, biz, отрицание => binmeyelim = давай не будем садиться
    kalmak, biz, отрицание => kalmayalım = давай не будем оставаться`]],
    b: [[``, `
    Yağmur var, taksiye {binelim|binalım|binelım:binmek}! = Идёт дождь, давай сядем в такси! // Yağmur var, hadi taksiye binelim!
    Siz oturun, ben çay {yapayım|yapeyim|yapayim:yapmak}. = Вы садитесь, а я сделаю чай.
    Film başlıyor, hadi {girelim|giralım|girelım:girmek}! = Фильм начинается, давай зайдём!
    Acaba burada mı {oturalım|oturelim|oturalim:oturmak}, terasta mı? = Интересно, нам сесть здесь или на террасе? // Acaba burada mı, terasta mı oturalım?
    Bu lokanta çok pahalı, burada {yemeyelim|yimeyelim|yemeyalım:yemek}. = Этот ресторан очень дорогой, давай не будем здесь есть.
    Tamam, ben müdüre {sorayım|soreyim|sorayim:sormak}. = Хорошо, давай я спрошу директора.
    Hafta sonu Bursa'ya {gidelim|gitelim|gidalım:gitmek} mi? = Съездим в выходные в Бурсу?
    Çok yorgunsun, bugün ben bulaşık {yıkayayım|yıkayım|yıkayeyim:yıkamak}. = Ты очень устала, давай сегодня я помою посуду.
    Herkes geliyor, biraz daha {bekleyelim|bekliyelim|bekleyalım:beklemek}. = Все уже идут, давай ещё немного подождём. // Herkes geliyor, hadi biraz daha bekleyelim.
    Bu akşam evde {kalalım|kalelim|kalalim:kalmak}, dışarıda yağmur var. = Давай сегодня вечером останемся дома, на улице дождь.
    Nerede {inelim|inalım|inelım:inmek}, bu durakta mı? = Где нам выйти, на этой остановке?
    Bavul çok büyük, ben size yardım {edeyim|eteyim|edayım:etmek}. = Чемодан очень большой, давайте я вам помогу.
    Ona hiçbir şey {söylemeyelim|söylemiyelim|söylemayalım:söylemek}. = Давай ничего ему не скажем. // Ona bir şey söylemeyelim.
    Telefon çalıyor, ben {bakayım|bakeyim|bakayim:bakmak}. = Телефон звонит, давай я посмотрю.
    Önce ders çalışalım, sonra futbol {oynayalım|oynıyalım|oynayelim:oynamak}. = Давай сначала позанимаемся, а потом поиграем в футбол.
    Tatildeyiz, hadi {eğlenelim|eğlenalım|eğlenelım:eğlenmek}! = Мы в отпуске, давай веселиться!
    Bu akşam ne {izleyelim|izliyelim|izleyalım:izlemek}, komedi mi? = Что посмотрим сегодня вечером, комедию?
    Kahve değil, çay {içelim|içalım|içelım:içmek}. = Давай выпьем не кофе, а чай.
    Otobüs yok, istasyona kadar {yürüyelim|yürüyalım|yürelim:yürümek} mi? = Автобуса нет, пройдёмся до вокзала пешком?
    Mektup uzun, ben {okuyayım|okuyeyim|okuyım:okumak} mı? = Письмо длинное, мне прочитать?
    Çok geç oldu, hadi eve {dönelim|dönalım|dönülüm:dönmek}. = Уже очень поздно, давай вернёмся домой.
    Elif uyuyor, burada {konuşmayalım|konuşmeyelim|konuşmıyalım:konuşmak}. = Элиф спит, давай не будем здесь разговаривать.`]],
    c: [[``, `
    Hadi başlayalım! = Давай начнём! // Haydi başlayalım!
    Akşam nerede yemek yiyelim? = Где нам поесть вечером? // Bu akşam nerede yemek yiyelim? // Akşam nerede yiyelim? // Akşam yemeği nerede yiyelim?
    Ona bir hediye alalım mı? = Купим ему подарок? // Ona hediye alalım mı?
    Kapıda biri var, ben bakayım. = Кто-то у двери, давай я посмотрю. // Kapıda biri var, ben bir bakayım.
    Ben çok yorgunum, biraz oturayım. = Я очень устала, посижу немного.
    Garson geliyor, su isteyeyim mi? = Официант идёт, мне попросить воды? // Garson geliyor, ben su isteyeyim mi?
    Metroyla mı gidelim, taksiyle mi? = Поедем на метро или на такси? // Metroyla mı, taksiyle mi gidelim? // Metroyla mı gidelim, yoksa taksiyle mi? // Metroyla mı, yoksa taksiyle mi gidelim?
    Burada beklemeyelim, hadi gidelim. = Давай не будем здесь ждать, пойдём. // Hadi, burada beklemeyelim, gidelim.
    İstersen birlikte alışveriş yapalım. = Если хочешь, давай вместе сделаем покупки. // İstersen beraber alışveriş yapalım. // İstersen birlikte alışverişe çıkalım. // İstersen beraber alışverişe çıkalım.
    Tamam, o zaman başka sefer gidelim. = Хорошо, тогда пойдём в другой раз. // Peki, o zaman başka sefer gidelim. // Tamam, o zaman başka sefere gidelim. // Peki, o zaman başka sefere gidelim.
    Sana bir şey sorayım mı? = Можно я тебя кое о чём спрошу? // Sana bir şey sormak istiyorum, olur mu?
    Çocuklara top mu alalım, oyun mu? = Купим детям мяч или игру? // Çocuklara top mu, oyun mu alalım? // Çocuklara top mu alalım, yoksa oyun mu?
    Hafta sonu denize gidelim ve yüzelim. = Давай в выходные поедем на море и поплаваем. // Hadi, hafta sonu denize gidelim ve yüzelim.
    Hiçbir şey almayalım, sadece bakalım. = Давай ничего не будем покупать, только посмотрим. // Bir şey almayalım, sadece bakalım.
    Maça birlikte gidelim mi, boş musun? = Пойдём на матч вместе, ты свободна? // Maça beraber gidelim mi, boş musun? // Maça birlikte gidelim mi, müsait misin? // Birlikte maça gidelim mi, boş musun?
    Bu çok pahalı, satıcıyla pazarlık yapalım. = Это очень дорого, давай поторгуемся с продавцом. // Çok pahalı, satıcıyla pazarlık yapalım. // Bu çok pahalı, hadi satıcıyla pazarlık yapalım.
    Şimdi ne yapalım, eve mi dönelim? = Что нам теперь делать, вернуться домой?
    Önce yemek yiyelim, sonra tiyatroya gidelim. = Давай сначала поедим, а потом пойдём в театр. // Hadi, önce yemek yiyelim, sonra tiyatroya gidelim. // Önce yemek yiyelim, sonra da tiyatroya gidelim.
    Ben anneme telefon edeyim, sonra çıkalım. = Давай я позвоню маме, а потом выйдем. // Ben önce anneme telefon edeyim, sonra çıkalım.
    Burada inmeyelim, son durakta inelim. = Давай не будем выходить здесь, выйдем на последней остановке. // Hadi, burada inmeyelim, son durakta inelim.
    Bugün yemek yapmayayım, lokantaya gidelim. = Давай я сегодня не буду готовить, сходим в ресторан. // Bugün yemek pişirmeyeyim, lokantaya gidelim. // Ben bugün yemek yapmayayım, hadi lokantaya gidelim.
    Bu akşam dizi izlemeyelim, sohbet edelim. = Давай сегодня вечером не будем смотреть сериал, поболтаем. // Bu akşam dizi seyretmeyelim, sohbet edelim.`]],
    d: [[`Превратите сообщение в предложение: «давай…» или «давай я…»`, `
    Otobüse biniyoruz. => Otobüse binelim. = Давай сядем в автобус. // Hadi otobüse binelim.
    Bahçede kahvaltı ediyoruz. => Bahçede kahvaltı edelim. = Давай позавтракаем в саду. // Hadi bahçede kahvaltı edelim.
    Biraz kitap okuyoruz. => Biraz kitap okuyalım. = Давай немного почитаем. // Hadi biraz kitap okuyalım.
    Ben mesaj yazıyorum. => Ben mesaj yazayım. = Давай я напишу сообщение.
    Kapıda bekliyorum. => Kapıda bekleyeyim. = Давай я подожду у двери.
    Dondurma yiyoruz. => Dondurma yiyelim. = Давай поедим мороженого. // Hadi dondurma yiyelim.
    Ben kahvaltı hazırlıyorum. => Ben kahvaltı hazırlayayım. = Давай я приготовлю завтрак.`], [`Вы передумали. Предложите этого не делать`, `
    Ona telefon edelim. => Ona telefon etmeyelim. = Давай не будем ему звонить.
    Otele dönelim. => Otele dönmeyelim. = Давай не будем возвращаться в отель.
    Pahalı bir hediye alalım. => Pahalı bir hediye almayalım. = Давай не будем покупать дорогой подарок. // Pahalı hediye almayalım.
    Bu akşam et yiyelim. => Bu akşam et yemeyelim. = Давай сегодня вечером не будем есть мясо.
    Akşam geç yatalım. => Akşam geç yatmayalım. = Давай вечером не будем поздно ложиться.`], [`Спросите, сделать ли вам это`, `
    Sana mesaj yazıyorum. => Sana mesaj yazayım mı? = Написать тебе сообщение?
    Yarın geliyorum. => Yarın geleyim mi? = Мне прийти завтра?
    Burada iniyorum. => Burada ineyim mi? = Мне выйти здесь?
    Size çay veriyorum. => Size çay vereyim mi? = Дать вам чаю?`]]}],
  t10: [{a: [[`Скажите, чьё это: добавьте к слову аффикс принадлежности`, `
    çanta, benim => çantam // benim çantam = моя сумка
    telefon, senin => telefonun // senin telefonun = твой телефон
    okul, bizim => okulumuz // bizim okulumuz = наша школа
    otel, sizin => oteliniz // sizin oteliniz = ваш отель
    köy, benim => köyüm // benim köyüm = моя деревня
    oda, onun => odası // onun odası = его комната
    müdür, onun => müdürü // onun müdürü = её начальник
    araba, bizim => arabamız // bizim arabamız = наша машина
    numara, sizin => numaranız // sizin numaranız = ваш номер
    gömlek, onun => gömleği // onun gömleği = его рубашка
    dolap, senin => dolabın // senin dolabın = твой шкаф
    ağaç, bizim => ağacımız // bizim ağacımız = наше дерево
    çocuk, sizin => çocuğunuz // sizin çocuğunuz = ваш ребёнок
    gözlük, benim => gözlüğüm // benim gözlüğüm = мои очки
    bilet, senin => biletin // senin biletin = твой билет
    saç, onun => saçı // onun saçı = её волосы
    resim, benim => resmim // benim resmim = мой рисунок
    şehir, sizin => şehriniz // sizin şehriniz = ваш город
    oğul, onun => oğlu // onun oğlu = его сын
    su, benim => suyum // benim suyum = моя вода
    su, onun => suyu // onun suyu = её вода
    renk, onun => rengi // onun rengi = его цвет
    bahçe, onların => bahçeleri // onların bahçesi // onların bahçeleri = их сад
    arkadaşlar, benim => arkadaşlarım // benim arkadaşlarım = мои друзья
    teyze, senin => teyzen // senin teyzen = твоя тётя, мамина сестра`]],
    b: [[``, `
    Affedersiniz, bu sizin {bavulunuz|bavulun|bavulunız:bavul} mu? = Извините, это ваш чемодан? // Affedersiniz, bu bavul sizin mi?
    Benim {dolabım|dolapım|dolabın:dolap} çok dolu. = Мой шкаф битком набит.
    Bizim {otelimiz|oteliniz|otelimız:otel} çok güzel, her odada klima var. = Наш отель очень хороший, в каждом номере есть кондиционер.
    Senin {köpeğin|köpekin|köpeği:köpek} hâlâ sokakta mı? = Твоя собака всё ещё на улице?
    Onun {annesi|annei|annem:anne} eczacı, hastanede çalışıyor. = Его мама — фармацевт, работает в больнице.
    Kemal Bey, sizin {eşiniz|eşin|eşinız:eş} de doktor mu? = Кемаль-бей, ваша жена тоже врач?
    Benim {ismim|isimim|ismin:isim} Olga, memnun oldum. = Меня зовут Ольга, очень приятно. // Benim adım Olga, memnun oldum.
    Bizim {oğlumuz|oğulumuz|oğlunuz:oğul} üniversitede okuyor. = Наш сын учится в университете.
    Pardon, bu benim {suyum|sum|susum:su} değil. = Простите, это не моя вода. // Pardon, bu su benim değil.
    Onların {evi|evimiz|evsi:ev} köyde ama çok rahat. = Их дом в деревне, но он очень удобный. // Evleri köyde ama çok rahat. // Onların evleri köyde ama çok rahat.
    Senin {saçın|saçı|saçin:saç} bugün çok güzel! = У тебя сегодня очень красивые волосы! // Bugün saçın çok güzel! // Saçların bugün çok güzel! // Bugün saçların çok güzel!
    Bizim {şehrimiz|şehirimiz|şehriniz:şehir} küçük ama sakin. = Наш город маленький, но спокойный.
    Benim {gözlüğüm|gözlüküm|gözlüğün:gözlük} nerede, acaba arabada mı? = Где же мои очки, может, в машине?
    Onun {müdürü|müdüri|müdürsü:müdür} her zaman sinirli. = Её начальник всегда раздражён. // Müdürü her zaman sinirli. // Onun müdürü hep sinirli. // Müdürü hep sinirli.
    Buyurun, sizin {odanız|odayınız|odamız:oda} üçüncü katta. = Пожалуйста, ваша комната на третьем этаже.
    Benim {kocam|kocım|kocan:koca} bu aralar çok yoğun. = Мой муж в последнее время очень занят. // Eşim bu aralar çok yoğun. // Kocam bu aralar çok meşgul. // Eşim bu aralar çok meşgul.
    Onun {arabası|arabaı|arabam:araba} tamirde, işe metroyla gidiyor. = Его машина в ремонте, он ездит на работу на метро. // Arabası tamirde, işe metroyla gidiyor.
    Bizim {misafirlerimiz|misafirimizler|misafirleriniz:misafirler} terasta kahve içiyor. = Наши гости пьют кофе на террасе. // Bizim misafirlerimiz terasta kahve içiyorlar.
    Benim {telefonumda|telefondam|telefonumde:telefon} çok fotoğraf var. = У меня в телефоне много фотографий.
    Sizin {çocuğunuz|çocukunuz|çocuğun:çocuk} kaç yaşında? = Сколько лет вашему ребёнку?
    Onların {balkonu|balkonumuz|balkonsu:balkon} dar ama manzara çok güzel. = Балкон у них узкий, но вид очень красивый. // Balkonları dar ama manzara çok güzel. // Onların balkonu dar ama manzarası çok güzel. // Balkonları dar ama manzarası çok güzel. // Onların balkonları dar ama manzara çok güzel.
    Senin {kız kardeşin|kız kardeşi|kızın kardeşin:kız kardeş} hangi şirkette çalışıyor? = В какой компании работает твоя младшая сестра?
    Ben her akşam {annemle|annele|annemla:anne} telefonda konuşuyorum. = Каждый вечер я разговариваю по телефону с мамой. // Her akşam telefonda annemle konuşuyorum.`]],
    c: [[``, `
    Eşim mimar. = Мой муж — архитектор. // Kocam mimar.
    Biletiniz bende. = Ваш билет у меня. // Sizin biletiniz bende.
    Odan çok rahat. = Твоя комната очень удобная. // Senin odan çok rahat.
    Bu benim bavulum değil. = Это не мой чемодан. // Bu bavul benim değil.
    Babası kaptan. = Её папа — капитан. // Onun babası kaptan.
    Komşularımız çok güler yüzlü. = Наши соседи очень приветливые. // Bizim komşularımız çok güler yüzlü.
    İsminiz çok güzel. = У вас очень красивое имя. // Adınız çok güzel. // Sizin isminiz çok güzel. // Çok güzel bir isminiz var. // Çok güzel bir adınız var.
    Anahtarım çantada mı? = Мой ключ в сумке? // Benim anahtarım çantada mı?
    Oğlunuz kaç yaşında? = Сколько лет вашему сыну? // Sizin oğlunuz kaç yaşında?
    Köpeğimiz balkonda uyuyor. = Наша собака спит на балконе. // Bizim köpeğimiz balkonda uyuyor.
    Eşiniz de avukat mı? = Ваша жена тоже адвокат? // Sizin eşiniz de avukat mı? // Karınız da avukat mı?
    Evleri üç katlı. = Их дом трёхэтажный. // Onların evi üç katlı. // Onların evleri üç katlı.
    Kızım yedi yaşında, çok konuşkan. = Моей дочке семь лет, она очень разговорчивая. // Kızım yedi yaşında ve çok konuşkan.
    Dayın nerede çalışıyor? = Где работает твой дядя, мамин брат? // Senin dayın nerede çalışıyor?
    Telefonum senin çantanda mı? = Мой телефон в твоей сумке? // Telefonum çantanda mı?
    Halam emekli ama hâlâ çalışıyor. = Моя тётя, папина сестра, на пенсии, но всё ещё работает.
    Arkadaşlarım Antalya'da yaşıyor. = Мои друзья живут в Анталье. // Arkadaşlarım Antalya'da oturuyor. // Arkadaşlarım Antalya'da yaşıyorlar. // Arkadaşlarım Antalya'da oturuyorlar.
    Ablam evli, erkek kardeşim bekâr. = Моя старшая сестра замужем, а младший брат холост. // Ablam evli, kardeşim bekâr. // Ablam evli ama erkek kardeşim bekâr. // Ablam evli ama kardeşim bekâr.
    Annem ve babam İzmir'den dönüyor. = Мои мама и папа возвращаются из Измира. // Annem ve babam İzmir'den dönüyorlar. // Annemle babam İzmir'den dönüyor. // Annemle babam İzmir'den dönüyorlar.
    Kız kardeşime sık sık mesaj yazıyorum. = Я часто пишу сообщения своей младшей сестре. // Sık sık kız kardeşime mesaj yazıyorum. // Kardeşime sık sık mesaj yazıyorum. // Sık sık kardeşime mesaj yazıyorum.
    Şehrimizde metro yok ama tramvay var. = В нашем городе нет метро, но есть трамвай. // Bizim şehrimizde metro yok ama tramvay var.
    Müdürümüz bugün ofiste değil, evde çalışıyor. = Наш директор сегодня не в офисе, он работает дома. // Bugün müdürümüz ofiste değil, evde çalışıyor. // Müdürümüz bugün ofiste değil, evden çalışıyor. // Bugün müdürümüz ofiste değil, evden çalışıyor.`]],
    d: [[`Скажите то же о другом человеке (он указан в скобках). Если в скобках вопрос «а у вас?», спросите об этом собеседника`, `
    Odam ikinci katta. (siz) => Odanız ikinci katta. // Sizin odanız ikinci katta. = Ваша комната на втором этаже.
    Babam çok komik. (biz) => Babamız çok komik. // Bizim babamız çok komik. = Наш папа очень смешной.
    İsmim uzun değil. (o) => İsmi uzun değil. // Onun ismi uzun değil. = Имя у него недлинное.
    Arabamız eski. (onlar) => Arabaları eski. // Onların arabası eski. // Onların arabaları eski. = Их машина старая.
    Şirketin nerede? (siz) => Şirketiniz nerede? // Sizin şirketiniz nerede? = Где ваша компания?
    Oğlum çok yaramaz. (siz) => Oğlunuz çok yaramaz. // Sizin oğlunuz çok yaramaz. = Ваш сын большой проказник.
    Patronum cömert. (o) => Patronu cömert. // Onun patronu cömert. = Его начальник щедрый.
    Dolabım boş. (sen) => Dolabın boş. // Senin dolabın boş. = Твой шкаф пустой.
    Köyünüz çok sessiz. (biz) => Köyümüz çok sessiz. // Bizim köyümüz çok sessiz. = Наша деревня очень тихая.
    Suyun masada. (ben) => Suyum masada. // Benim suyum masada. = Моя вода на столе.
    Annem hemşire. (а у вас?) => Anneniz hemşire mi? // Sizin anneniz hemşire mi? // Anneniz de hemşire mi? = Ваша мама — медсестра?
    Evimiz sahilde. (а у вас?) => Eviniz sahilde mi? // Sizin eviniz sahilde mi? // Eviniz de sahilde mi? = Ваш дом на побережье?
    Kahvem şekersiz. (а у вас?) => Kahveniz şekersiz mi? // Sizin kahveniz şekersiz mi? // Kahveniz de şekersiz mi? = Ваш кофе без сахара?
    Kızım Türkçe öğreniyor. (а у вас?) => Kızınız Türkçe öğreniyor mu? // Sizin kızınız Türkçe öğreniyor mu? // Kızınız da Türkçe öğreniyor mu? = Ваша дочь учит турецкий?
    Dedem emekli. (а у вас?) => Dedeniz emekli mi? // Sizin dedeniz emekli mi? // Dedeniz de emekli mi? = Ваш дедушка на пенсии?
    Misafirlerimiz bahçede. (а у вас?) => Misafirleriniz bahçede mi? // Sizin misafirleriniz bahçede mi? // Misafirleriniz de bahçede mi? = Ваши гости в саду?`]]}, {a: [[`Составьте короткую фразу: что у человека есть, чего у него нет или сколько ему лет`, `
    ben, bisiklet, var => bisikletim var // benim bisikletim var = у меня есть велосипед
    sen, vakit, yok => vaktin yok // senin vaktin yok = у тебя нет времени
    o, torun, var => torunu var // onun torunu var = у неё есть внук
    siz, rezervasyon, var => rezervasyonunuz var // sizin rezervasyonunuz var = у вас есть бронь
    biz, köpek, yok => köpeğimiz yok // bizim köpeğimiz yok = у нас нет собаки
    onlar, bahçe, var => bahçeleri var // onların bahçesi var // onların bahçeleri var = у них есть сад
    ben, uyku, yok => uykum yok // benim uykum yok = мне не хочется спать
    siz, şemsiye, var mı => şemsiyeniz var mı // sizin şemsiyeniz var mı = у вас есть зонт?
    sen, oğul, var mı => oğlun var mı // senin oğlun var mı = у тебя есть сын?
    biz, üç kuzen, var => üç kuzenimiz var // bizim üç kuzenimiz var = у нас трое двоюродных братьев
    ben, çok kitap, var => çok kitabım var // benim çok kitabım var = у меня много книг
    o, araba, yok => arabası yok // onun arabası yok = у него нет машины
    onlar, çocuk, yok => çocukları yok // onların çocuğu yok // onların çocukları yok = у них нет детей
    siz, soru, yok => sorunuz yok // sizin sorunuz yok = у вас нет вопросов
    sen, kaç bavul, var => kaç bavulun var // senin kaç bavulun var = сколько у тебя чемоданов?
    o, çok müşteri, var => çok müşterisi var // onun çok müşterisi var = у неё много клиентов
    biz, harita, yok => haritamız yok // bizim haritamız yok = у нас нет карты
    sen, iş, var mı => işin var mı // senin işin var mı = у тебя есть дела?
    ben, 28 лет => yirmi sekiz yaşındayım // ben yirmi sekiz yaşındayım = мне двадцать восемь лет
    siz, сколько лет => kaç yaşındasınız // siz kaç yaşındasınız = сколько вам лет?
    o, 75 лет => yetmiş beş yaşında // o yetmiş beş yaşında = ему семьдесят пять лет
    biz, 40 лет => kırk yaşındayız // biz kırk yaşındayız = нам по сорок лет
    sen, 19 лет => on dokuz yaşındasın // sen on dokuz yaşındasın = тебе девятнадцать лет`]],
    b: [[``, `
    Benim hiç {vaktim|vakitim|vaktin:vakit} yok, çok yoğunum. = У меня совсем нет времени, я очень занята. // Hiç zamanım yok, çok yoğunum. // Hiç vaktim yok, çok meşgulüm.
    Senin {araban|arabanın|arabası:araba} var mı, yoksa metroyla mı gidiyorsun? = У тебя есть машина или ты ездишь на метро?
    Bizim {bahçemiz|bahçeyiz|bahçeniz:bahçe} yok ama güzel bir teras var. = Сада у нас нет, зато есть красивая терраса. // Bahçemiz yok ama güzel bir terasımız var.
    Komşumuz emekli, onun iki {torunu|torunlar|torunsu:torun} var. = Наш сосед на пенсии, у него двое внуков. // Komşumuz emekli, iki torunu var.
    Maalesef boş {odamız|odayız|odamuz:oda} yok, pansiyon dolu. = К сожалению, свободных комнат у нас нет, пансион полон. // Maalesef boş odalarımız yok, pansiyon dolu.
    Benim hiç {kardeşim|kardeşin|kardeşi:kardeş} yok, sadece iki kuzenim var. = У меня нет ни братьев, ни сестёр, только двое двоюродных.
    Murat Bey, sizin {rezervasyonunuz|rezervasyonun|rezervasyonunız:rezervasyon} var mı? = Мурат-бей, у вас есть бронь?
    Bugün {dersimiz|dersiz|dersimız:ders} yok, hadi sinemaya gidelim! = Сегодня у нас нет урока, пойдём в кино!
    Elif'in yeni bir {işi|işsi|işim:iş} var, çok mutlu. = У Элиф новая работа, она очень рада.
    Ayşe'nin Ankara'da bir {teyzesi|teyzei|teyzem:teyze} var. = У Айше в Анкаре есть тётя, мамина сестра. // Ankara'da Ayşe'nin bir teyzesi var.
    Vaktimiz {yok|değil|yokuz:нет}, taksiye binelim. = У нас нет времени, давай сядем в такси. // Zamanımız yok, taksiye binelim.
    Bizim iki arabamız {var|değil|varız:есть}, biri hep tamirde. = У нас две машины, одна вечно в ремонте.
    Siz kaç {yaşındasınız|yaşınız var|yaşsınız:yaş}? = Сколько вам лет?
    Ben otuz beş {yaşındayım|yaşım var|yaşım:yaş}, hâlâ bekârım. = Мне тридцать пять лет, я всё ещё не замужем.
    Dedem seksen iki {yaşında|yaşlı|yaşı var:yaş} ama her gün yürüyor. = Дедушке восемьдесят два года, но он каждый день гуляет.
    Onların iki kızı var ama {oğlu|oğulu|oğlusu:oğul} yok. = У них две дочери, а сына нет. // Onların iki kızı var ama oğulları yok. // İki kızları var ama oğulları yok.
    Sizin kaç {öğrenciniz|öğrencileriniz|öğrencinin:öğrenci} var? = Сколько у вас учеников?
    Benim beyaz {gömleğim|gömlekim|gömleğin:gömlek} yok, hadi çarşıya gidelim. = У меня нет белой рубашки, пойдём на рынок.
    Senin hafta sonu {maçın|maçı|maçsın:maç} var mı? = У тебя в выходные есть матч?
    Dayımın eski bir {radyosu|radyoı|radyom:radyo} var, hâlâ çalışıyor. = У моего дяди, маминого брата, есть старое радио, оно до сих пор работает.
    Bu akşam sana {ihtiyacım|ihtiyaçım|ihtiyacın:ihtiyaç} var, boş musun? = Ты мне нужен сегодня вечером, ты свободен? // Bu akşam sana ihtiyacım var, müsait misin?
    Ben bu şehirde yeniyim, hiç {arkadaşım|arkadaşın|arkadaşı:arkadaş} yok. = Я в этом городе недавно, у меня совсем нет друзей.`]],
    c: [[``, `
    Bir oğlum var. = У меня один сын. // Benim bir oğlum var.
    Şemsiyen var mı? = У тебя есть зонт? // Senin şemsiyen var mı?
    Hiç kardeşim yok. = У меня совсем нет братьев и сестёр. // Benim hiç kardeşim yok.
    Kırk bir yaşındayım. = Мне сорок один год. // Ben kırk bir yaşındayım.
    Bozuk paranız var mı? = У вас есть мелочь? // Sizde bozuk para var mı? // Sizin bozuk paranız var mı?
    Eşiniz kaç yaşında? = Сколько лет вашему мужу? // Kocanız kaç yaşında? // Sizin eşiniz kaç yaşında?
    Bugün boş odamız yok. = Сегодня у нас нет свободных комнат. // Bugün boş odalarımız yok.
    Sorunuz var mı? = У вас есть вопросы? // Sorularınız var mı? // Sizin sorunuz var mı? // Bir sorunuz var mı?
    İki torunumuz var. = У нас двое внуков. // Bizim iki torunumuz var.
    Arabam yok ama bisikletim var. = У меня нет машины, но есть велосипед. // Benim arabam yok ama bisikletim var.
    Kaç bavulunuz var? = Сколько у вас чемоданов? // Sizin kaç bavulunuz var?
    Yardıma ihtiyacınız var mı? = Вам нужна помощь? // Sizin yardıma ihtiyacınız var mı?
    Uykum yok, kitap okuyorum. = Мне не хочется спать, я читаю книгу. // Uyumak istemiyorum, kitap okuyorum.
    Hiç paraları yok. = У них совсем нет денег. // Onların hiç parası yok. // Onların hiç paraları yok.
    Elif'in çok kitabı var. = У Элиф много книг. // Elif'in birçok kitabı var.
    Bu akşam vaktiniz var mı? = У вас есть время сегодня вечером? // Vaktiniz var mı bu akşam?
    Evimiz var ama bahçemiz yok. = У нас есть дом, но нет сада. // Bir evimiz var ama bahçemiz yok.
    Kız kardeşimin üç çocuğu var. = У моей младшей сестры трое детей. // Kardeşimin üç çocuğu var.
    Yeğenim on altı yaşında, gitar çalıyor. = Моему племяннику шестнадцать лет, он играет на гитаре. // Yeğenim on altı yaşında ve gitar çalıyor.
    Boş zamanım yok, çok çalışıyorum. = У меня нет свободного времени, я много работаю. // Boş vaktim yok, çok çalışıyorum.
    İş arkadaşım otuz yaşında ve hâlâ bekâr. = Моему коллеге тридцать лет, и он всё ещё холост. // İş arkadaşım otuz yaşında, hâlâ bekâr.
    En iyi arkadaşımın iki kızı var, oğlu yok. = У моей лучшей подруги две дочери, а сына нет. // En iyi arkadaşımın iki kızı var ama oğlu yok.
    Bugün işim yok, birlikte dolaşalım mı? = Сегодня у меня нет дел, погуляем вместе? // Bugün işim yok, birlikte gezelim mi? // Bugün işim yok, beraber dolaşalım mı? // Bugün işim yok, beraber gezelim mi?`]],
    d: [[`Ответьте на вопрос полной фразой. Слова для ответа даны в скобках`, `
    Kaç çocuğun var? (iki) => İki çocuğum var. // Benim iki çocuğum var. = У меня двое детей.
    Rezervasyonunuz var mı? (hayır) => Hayır, rezervasyonum yok. // Hayır, rezervasyonumuz yok. = Нет, у меня нет брони.
    Kızın kaç yaşında? (dört) => Kızım dört yaşında. // Dört yaşında. = Моей дочке четыре года.
    Siz kaç yaşındasınız? (elli) => Elli yaşındayım. // Ben elli yaşındayım. = Мне пятьдесят лет.
    Neden otobüsle gidiyorsun? (araba yok) => Çünkü arabam yok. // Arabam yok. = Потому что у меня нет машины.
    Vaktiniz var mı? (evet, biraz) => Evet, biraz vaktim var. // Evet, biraz vaktimiz var. = Да, у меня есть немного времени.
    Onun kaç torunu var? (beş) => Beş torunu var. // Onun beş torunu var. = У неё пятеро внуков.
    Neden evdesin? (çok iş var) => Çünkü çok işim var. // Çok işim var. = Потому что у меня много дел.
    Elif'in arabası var mı? (hayır) => Hayır, arabası yok. // Hayır, Elif'in arabası yok. // Hayır, onun arabası yok. = Нет, у неё нет машины.
    Bahçeniz var mı? (evet, küçük) => Evet, küçük bir bahçemiz var. // Evet, küçük bir bahçem var. = Да, у нас есть маленький сад.
    Neden uyumuyorsun? (uyku yok) => Çünkü uykum yok. // Uykum yok. = Потому что мне не хочется спать.
    Ablanın çocuğu var mı? (evet, üç) => Evet, üç çocuğu var. // Evet, ablamın üç çocuğu var. // Evet, onun üç çocuğu var. = Да, у неё трое детей.
    Deden kaç yaşında? (doksan) => Dedem doksan yaşında. // Doksan yaşında. = Моему дедушке девяносто лет.
    Neden yalnız yaşıyorsun? (ev arkadaşı yok) => Çünkü ev arkadaşım yok. // Ev arkadaşım yok. = Потому что у меня нет соседки по квартире.
    Bu akşam dersiniz var mı? (hayır) => Hayır, bu akşam dersimiz yok. // Hayır, dersimiz yok. // Hayır, bu akşam dersim yok. // Hayır, dersim yok. = Нет, сегодня вечером у нас нет урока.
    Kaç kuzeniniz var? (yedi) => Yedi kuzenim var. // Yedi kuzenimiz var. // Benim yedi kuzenim var. = У меня семеро двоюродных братьев и сестёр.`]]}, {a: [[`Соедините слова в одно сочетание. Вопрос рядом подскажет, чья это вещь, какая она или в каком падеже`, `
    Elif, çanta, чья? => Elif'in çantası = сумка Элиф
    komşu, kapı, чья? => komşunun kapısı = дверь соседа
    teyze, kedi, чья? => teyzenin kedisi = кошка тёти
    doktor, telefon, чей? => doktorun telefonu = телефон врача
    müdür, araba, чья? => müdürün arabası = машина директора
    köpek, isim, чьё? => köpeğin ismi = имя собаки
    annem, doğum günü, чей? => annemin doğum günü = день рождения моей мамы
    bebek, oda, чья? => bebeğin odası = комната малыша
    su, renk, чей? => suyun rengi = цвет воды
    kim, şemsiye, чей? => kimin şemsiyesi = чей зонт?
    Murat, baba, araba, чья? => Murat'ın babasının arabası = машина отца Мурата
    otobüs, durak, какая? => otobüs durağı = автобусная остановка
    çay, bardak, какой? => çay bardağı = стакан для чая
    okul, çanta, какая? => okul çantası = школьная сумка
    tren, bilet, какой? => tren bileti = билет на поезд
    mutfak, dolap, какой? => mutfak dolabı = кухонный шкаф
    portakal, su, какой? => portakal suyu = апельсиновый сок
    domates, çorba, какой? => domates çorbası = томатный суп
    kol saati, benim, чьи? => kol saatim // benim kol saatim = мои наручные часы
    yatak odası, bizim, чья? => yatak odamız // bizim yatak odamız = наша спальня
    telefon numarası, sizin, чей? => telefon numaranız // sizin telefon numaranız = ваш номер телефона
    Elif, ev, где? => Elif'in evinde = в доме Элиф
    komşu, oğul, кому? => komşunun oğluna = сыну соседа
    otel, bahçe, откуда? => otelin bahçesinden // otel bahçesinden = из сада отеля
    ablam, eş, с кем? => ablamın eşiyle // ablamın eşi ile = с мужем моей старшей сестры`]],
    b: [[``, `
    Bu {kimin|kim|kime:kim} anahtarı, senin mi? = Чей это ключ, твой?
    {Babamın|Babam|Babama:babam} arabası kahverengi. = Машина моего папы коричневая.
    Otelin {müdürü|müdür|müdürsü:müdür} bugün burada değil. = Директора отеля сегодня здесь нет. // Bugün otelin müdürü burada değil. // Otel müdürü bugün burada değil. // Bugün otel müdürü burada değil.
    {Komşunun|Komşuın|Komşuya:komşu} köpeği gece hiç uyumuyor. = Соседская собака ночью совсем не спит. // Komşunun köpeği geceleri hiç uyumuyor.
    Affedersiniz, {otobüs durağı|otobüs durak|otobüsün durak:otobüs, durak} nerede? = Извините, где автобусная остановка?
    Murat'ın {evinde|evide|evisinde:ev} büyük bir kütüphane var. = В доме Мурата есть большая библиотека.
    Yarın kuzenimin {düğününe|düğünüye|düğünüe:düğün} gidiyoruz. = Завтра мы идём на свадьбу моей двоюродной сестры.
    Bizim {yatak odamız|yatak odasımız|yatağımız oda:yatak odası} çok karanlık. = Наша спальня очень тёмная.
    Senin {kol saatin|kol saatisin|kolun saatin:kol saati} gerçekten çok güzel. = Твои наручные часы действительно очень красивые.
    Elif'in {annesine|annesiye|annesie:anne} bir hediye almak istiyorum. = Я хочу купить подарок маме Элиф. // Elif'in annesine hediye almak istiyorum.
    {Suyun|Sunun|Suın:su} fiyatı ne kadar? = Сколько стоит вода? // Su ne kadar? // Su kaç lira?
    {Ali'nin|Ali'ın|Ali'in:Ali} öğretmeni bugün okulda değil. = Учительницы Али сегодня нет в школе. // Bugün Ali'nin öğretmeni okulda değil.
    Bu {çorbanın|çorbaın|çorbaya:çorba} rengi neden böyle yeşil? = Почему этот суп такой зелёный? // Bu çorba neden böyle yeşil? // Bu çorbanın rengi niçin böyle yeşil?
    Kahvaltıda {portakal suyu|portakal su|portakalın su:portakal, su} içiyorum. = На завтрак я пью апельсиновый сок.
    {Arkadaşımın|Arkadaşım|Arkadaşımdan:arkadaşım} oğlu okulumuzda çalışıyor. = Сын моего друга работает в нашей школе. // Arkadaşımın oğlu bizim okulda çalışıyor.
    Elif, müdürün {odasından|odasıdan|odadan:oda} çok mutlu çıkıyor. = Элиф выходит из кабинета директора очень довольная.
    Kardeşimin {bavulu|bavul|bavulsu:bavul} senin arabanda mı? = Чемодан моего брата в твоей машине?
    Bugün {dayımın|dayım|dayıma:dayım} doğum günü, ona ne alalım? = Сегодня у моего дяди, маминого брата, день рождения, что ему купим?
    Eniştemin {bisikletiyle|bisikletisiyle|bisikletim:bisiklet} sahilde dolaşıyorum. = Я катаюсь по побережью на велосипеде мужа моей сестры.
    Bu {mutfağın|mutfakın|mutfağa:mutfak} penceresi çok küçük. = У этой кухни очень маленькое окно.
    Sizin {telefon numaranız|telefon numarasınız|telefonunuz numara:telefon numarası} bende yok. = У меня нет вашего номера телефона.
    Bu akşam televizyonda {futbol maçı|futbolun maç|futbol maç:futbol, maç} var. = Сегодня вечером по телевизору футбольный матч. // Televizyonda bu akşam futbol maçı var.`]],
    c: [[``, `
    Bu kimin şemsiyesi? = Чей это зонт? // Bu şemsiye kimin?
    Murat'ın bilgisayarı bozuk. = Компьютер Мурата сломан.
    Yatak odamız ikinci katta. = Наша спальня на втором этаже. // Bizim yatak odamız ikinci katta.
    Güneş gözlüğüm arabada. = Мои солнечные очки в машине. // Benim güneş gözlüğüm arabada.
    Kızınızın ismi ne? = Как зовут вашу дочь? // Kızınızın adı ne? // Sizin kızınızın ismi ne? // Sizin kızınızın adı ne?
    Müdürün odası nerede? = Где кабинет директора? // Müdür odası nerede?
    Bu sokağın ismi ne? = Как называется эта улица? // Bu sokağın adı ne?
    Tren biletim sende mi? = Мой билет на поезд у тебя? // Benim tren biletim sende mi?
    Bu otelin lokantası çok pahalı. = Ресторан этого отеля очень дорогой. // Bu otelin restoranı çok pahalı.
    Çamaşır makineniz nerede? = Где ваша стиральная машина? // Sizin çamaşır makineniz nerede?
    Dayımın eşi hemşire. = Жена моего дяди, маминого брата, — медсестра. // Dayımın karısı hemşire.
    Bu odanın manzarası çok güzel. = У этой комнаты очень красивый вид.
    Babaannemin bahçesi çok büyük. = У моей бабушки, папиной мамы, очень большой сад. // Babaannemin çok büyük bir bahçesi var.
    Elif'in doğum gününe gidiyoruz. = Мы идём на день рождения Элиф.
    Arkadaşımın evinde kalıyorum. = Я живу в доме моей подруги. // Arkadaşımın evinde yaşıyorum. // Arkadaşımın evinde oturuyorum.
    Ali'nin okulunda yüz elli öğrenci var. = В школе Али сто пятьдесят учеников.
    Teyzemin kızıyla sinemaya gidiyorum. = Я иду в кино с дочерью моей тёти, маминой сестры. // Sinemaya teyzemin kızıyla gidiyorum.
    Evin anahtarı komşunun kızında. = Ключ от дома у дочери соседа. // Ev anahtarı komşunun kızında.
    Kardeşimin arabasıyla Bursa'ya gidiyoruz. = Мы едем в Бурсу на машине моего брата. // Bursa'ya kardeşimin arabasıyla gidiyoruz. // Erkek kardeşimin arabasıyla Bursa'ya gidiyoruz. // Bursa'ya erkek kardeşimin arabasıyla gidiyoruz.
    Damadın annesi çok heyecanlı. = Мама жениха очень взволнована.
    Şirketin müdürünün sekreteri bugün yok. = Секретаря директора компании сегодня нет. // Şirket müdürünün sekreteri bugün yok. // Bugün şirketin müdürünün sekreteri yok. // Bugün şirket müdürünün sekreteri yok.
    Patronumun oğlunun düğünü hafta sonu. = Свадьба сына моего начальника в выходные. // Hafta sonu patronumun oğlunun düğünü var.`]],
    d: [[`Ответьте на вопрос полной фразой. Слова для ответа даны в скобках`, `
    Bu kimin şapkası? (dayım) => Bu dayımın şapkası. // Dayımın şapkası. // Bu şapka dayımın. // Dayımın. = Это шляпа моего дяди, маминого брата.
    Bu gözlük kimin? (öğretmen) => Bu gözlük öğretmenin. // Öğretmenin. // Bu öğretmenin gözlüğü. // Öğretmenin gözlüğü. = Это очки учителя.
    Bu akşam nereye gidiyorsun? (teyzem, ev) => Bu akşam teyzemin evine gidiyorum. // Teyzemin evine gidiyorum. = Сегодня вечером я иду домой к тёте, маминой сестре.
    Bugün kimin doğum günü? (Ayşe, oğul) => Bugün Ayşe'nin oğlunun doğum günü. // Ayşe'nin oğlunun doğum günü. = Сегодня день рождения сына Айше.
    Hafta sonu nereye gidiyorsunuz? (kuzenim, düğün) => Hafta sonu kuzenimin düğününe gidiyoruz. // Kuzenimin düğününe gidiyoruz. // Kuzenimin düğününe gidiyorum. // Hafta sonu kuzenimin düğününe gidiyorum. = В выходные мы идём на свадьбу моего двоюродного брата.
    Kiminle geliyorsun? (komşu, kız) => Komşunun kızıyla geliyorum. = Я приду с дочерью соседа.
    Kime telefon ediyorsun? (müdür, sekreter) => Müdürün sekreterine telefon ediyorum. = Я звоню секретарю директора.
    Ne içiyorsunuz? (portakal, su) => Portakal suyu içiyorum. // Portakal suyu içiyoruz. = Я пью апельсиновый сок.
    Nereden geliyorsun? (dedem, ev) => Dedemin evinden geliyorum. = Я иду из дома моего дедушки.
    Siz kimsiniz? (Ali, anne) => Ben Ali'nin annesiyim. // Ali'nin annesiyim. = Я мама Али.
    Nerede oturalım? (otel, teras) => Otelin terasında oturalım. // Otel terasında oturalım. = Давай сядем на террасе отеля.
    Kimden mesaj bekliyorsun? (ablam, kız) => Ablamın kızından mesaj bekliyorum. = Я жду сообщения от дочери моей старшей сестры.
    Kimin arabasıyla gidelim? (Hasan Bey) => Hasan Bey'in arabasıyla gidelim. = Давай поедем на машине Хасан-бея.
    Nerede bekliyorsun? (taksi, durak) => Taksi durağında bekliyorum. = Я жду на стоянке такси.
    Anahtar kimde? (abim, arkadaş) => Anahtar abimin arkadaşında. // Abimin arkadaşında. = Ключ у друга моего старшего брата.
    Bu ne? (biz, düğün, fotoğraf) => Bu bizim düğün fotoğrafımız. // Düğün fotoğrafımız. // Bu düğün fotoğrafımız. // Bizim düğün fotoğrafımız. = Это наша свадебная фотография.`]]}],
  t11: [{a: [[`Скажите, откуда человек родом, кто он по национальности или какая это вещь`, `
    ben, İzmir => İzmirliyim // ben İzmirliyim = я родом из Измира
    sen, Bursa => Bursalısın // sen Bursalısın = ты из Бурсы
    siz, Londra => Londralısınız // siz Londralısınız = вы из Лондона
    biz, Ankara => Ankaralıyız // biz Ankaralıyız = мы из Анкары
    o, Moskova, вопрос => Moskovalı mı // o Moskovalı mı = он из Москвы?
    onlar, Berlin => Berlinliler // Berlinli // onlar Berlinli // onlar Berlinliler = они из Берлина
    ben, Paris, değil => Parisli değilim // ben Parisli değilim = я не из Парижа
    sen, İstanbul, вопрос => İstanbullu musun // sen İstanbullu musun = ты из Стамбула?
    siz, Antalya, вопрос => Antalyalı mısınız // siz Antalyalı mısınız = вы из Антальи?
    biz, köy => köylüyüz // biz köylüyüz = мы деревенские
    biz, Belarus, değil => Belaruslu değiliz // biz Belaruslu değiliz = мы не из Беларуси
    ben, Hollanda => Hollandalıyım // ben Hollandalıyım = я из Голландии
    siz, Çin, вопрос => Çinli misiniz // siz Çinli misiniz = вы китайцы?
    ben, Türkiye => Türküm // ben Türküm = я турчанка
    biz, Almanya => Almanız // biz Almanız = мы немцы
    o, Rusya, değil => Rus değil // o Rus değil = он не русский
    onlar, Japonya, вопрос => Japon mu // Japonlar mı // onlar Japon mu = они японцы?
    kahve, süt => sütlü kahve = кофе с молоком
    çay, limon => limonlu çay = чай с лимоном
    börek, peynir => peynirli börek = бёрек с сыром
    oda, balkon => balkonlu oda = номер с балконом
    oda, deniz manzarası => deniz manzaralı oda = номер с видом на море
    kadın, gözlük => gözlüklü kadın = женщина в очках
    ev, iki kat => iki katlı ev = двухэтажный дом`]],
    b: [[``, `
    Ben {İzmirliyim|İzmirlıyım|İzmirliyiz:İzmir} ama şimdi Minsk'te yaşıyorum. = Я родом из Измира, но сейчас живу в Минске. // Ben İzmirliyim ama şimdi Minsk'te oturuyorum.
    Siz {Ankaralı|Ankaralısınız|Ankarali:Ankara} mısınız? = Вы из Анкары?
    Komşumuz {Fransız|Fransızlı|Fransa:Fransa}, eşi Türk. = Наш сосед — француз, а его жена — турчанка. // Komşumuz Fransız, karısı Türk.
    Biz {Moskovalı|Moskovalıyız|Moskovali:Moskova} değiliz, sadece orada çalışıyoruz. = Мы не из Москвы, мы там только работаем. // Biz Moskovalı değiliz, orada sadece çalışıyoruz.
    Biz {balkonlu|balkonlı|balkonla:balkon} bir oda istiyoruz. = Мы хотим номер с балконом. // Balkonlu oda istiyoruz.
    Bu börek {peynirli|peynirlı|peynirlu:peynir} mi, etli mi? = Этот бёрек с сыром или с мясом? // Bu börek peynirli mi, yoksa etli mi?
    Sen {Rus|Rusya|Rusyalar:Rusya} musun, yoksa Belaruslu musun? = Ты русская или белоруска?
    Bu müşterimiz {Japon|Japonya|Japonlu:Japonya}, çok kibar biri. = Этот наш клиент — японец, очень вежливый человек.
    Hans {Berlinli|Berlinlı|Berlinlu:Berlin} ama İstanbul'da çalışıyor. = Ханс родом из Берлина, но работает в Стамбуле.
    Siz {nerelisiniz|neredesiniz|nerelisin:nereli}? Biz Bursalıyız. = Откуда вы родом? Мы из Бурсы.
    Ben {sütlü|sütlu|sütlı:süt} kahve içmiyorum. = Я не пью кофе с молоком.
    Dedem {köylü|köylu|köyli:köy} ama şimdi şehirde yaşıyor. = Дедушка у меня деревенский, но сейчас живёт в городе. // Dedem köylü ama şimdi şehirde oturuyor.
    Babam {Antalyalı|Antalyali|Antalyalıyım:Antalya}, annem İstanbullu. = Папа у меня из Антальи, а мама из Стамбула.
    Biz {Belarusluyuz|Belaruslıyız|Belarusluyum:Belarus}, burada tatildeyiz. = Мы из Беларуси, здесь мы в отпуске.
    Paris {Fransa'nın|Fransa'ya|Fransız'ın:Fransa} başkenti. = Париж — столица Франции. // Fransa'nın başkenti Paris.
    Üç {katlı|katli|kattan:kat} bir evde yaşıyoruz. = Мы живём в трёхэтажном доме. // Üç katlı bir evde oturuyoruz.
    Arkadaşım uzun {boylu|boylı|boydan:boy}, sarışın bir kadın. = Моя подруга — высокая блондинка.
    Bugün {Londra'dan|Londralı|Londra'da:Londra} geliyoruz, çok yorgunuz. = Мы сегодня едем из Лондона, очень устали.
    Siz de {Mısırlı|Mısır|Mısırli:Mısır} mısınız? = Вы тоже из Египта?
    Ben yerli {değilim|yokum|değil:не}, turistim. = Я не местная, я туристка. // Ben buralı değilim, turistim.
    Şu {gözlüklü|gözlüklı|gözlükte:gözlük} kadın kim? = Кто вон та женщина в очках?
    Kaptan {Yunan|Yunanistan|Yunanistan'da:Yunanistan}, makinist Türk. = Капитан — грек, а механик — турок. // Kaptan Yunanlı, makinist Türk.`]],
    c: [[``, `
    Biz Bursalıyız. = Мы родом из Бурсы.
    Eşim İspanyol. = Мой муж — испанец. // Kocam İspanyol.
    Ben İstanbullu değilim. = Я родом не из Стамбула.
    Siz İngiliz misiniz? = Вы англичанин?
    Onlar Ankaralı mı? = Они родом из Анкары? // Onlar Ankaralılar mı?
    Limonlu çay istiyorum. = Я хочу чай с лимоном. // Bir limonlu çay istiyorum. // Limonlu bir çay istiyorum.
    Babam Rus, annem Belaruslu. = Мой папа — русский, а мама — белоруска. // Babam Rus, annem ise Belaruslu.
    Yeni komşular nereli? = Откуда родом новые соседи? // Yeni komşular nereliler?
    Berlin Almanya'nın başkenti. = Берлин — столица Германии. // Almanya'nın başkenti Berlin.
    Balkonlu odanız var mı? = У вас есть номер с балконом? // Balkonlu bir odanız var mı? // Balkonlu oda var mı? // Balkonlu bir oda var mı?
    Ben Çinli değilim, Japonum. = Я не китаянка, я японка.
    Hindistan çok büyük bir ülke. = Индия — очень большая страна.
    Yurt dışında yaşamak istemiyorum. = Я не хочу жить за границей. // Yurt dışında oturmak istemiyorum.
    Deniz manzaralı bir oda istiyorum. = Я хочу номер с видом на море. // Deniz manzaralı oda istiyorum.
    Öğretmenimiz Fransız, Parisli. = Наша учительница — француженка, она из Парижа.
    Garsonumuz İzmirli, çok neşeli biri. = Наш официант из Измира, он очень весёлый человек. // Garsonumuz İzmirli, çok neşeli bir insan. // Garsonumuz İzmirli, çok neşeli.
    Müdürümüz İngiliz ama Londralı değil. = Наш директор — англичанин, но родом не из Лондона.
    Şu uzun boylu kadın Hollandalı mı? = Вон та высокая женщина родом из Голландии?
    Murat'ın annesi İzmirli, babası Ankaralı. = Мама Мурата родом из Измира, а папа из Анкары.
    Almanya'dan geliyorum ama Alman değilim. = Я еду из Германии, но я не немка.
    Kocam Antalyalı ama denizden hoşlanmıyor. = Мой муж родом из Антальи, но море не любит. // Eşim Antalyalı ama denizden hoşlanmıyor.
    Bu yaz gemiyle Yunanistan'a gitmek istiyoruz. = Этим летом мы хотим поехать в Грецию на корабле. // Bu yaz Yunanistan'a gemiyle gitmek istiyoruz.`]],
    d: [[`Ответьте на вопрос полной фразой. Подсказка для ответа в скобках`, `
    Siz Rus musunuz? (hayır, Belarus) => Hayır, Belarusluyum. // Hayır, Belarusluyuz. // Hayır, Rus değilim, Belarusluyum. = Нет, я из Беларуси.
    Eşin nereli? (Bursa) => Eşim Bursalı. // Bursalı. // Kocam Bursalı. = Мой муж родом из Бурсы.
    Yuki Çinli mi? (hayır, Japonya) => Hayır, Japon. // Hayır, Yuki Japon. // Hayır, Çinli değil, Japon. // Hayır, Yuki Çinli değil, Japon. // Hayır, o Japon. = Нет, она японка.
    Nasıl bir oda istiyorsunuz? (büyük, balkon) => Büyük, balkonlu bir oda istiyorum. // Büyük ve balkonlu bir oda istiyorum. // Büyük, balkonlu bir oda istiyoruz. // Balkonlu, büyük bir oda istiyorum. = Я хочу большой номер с балконом.
    Nasıl bir kahve istiyorsun? (süt) => Sütlü bir kahve istiyorum. // Sütlü kahve istiyorum. // Sütlü. = Я хочу кофе с молоком.
    Moskova'dan mı geliyorsun? (hayır, Minsk) => Hayır, Minsk'ten geliyorum. // Hayır, Moskova'dan değil, Minsk'ten geliyorum. = Нет, я еду из Минска.
    Siz İngiliz misiniz? (hayır, Hollanda) => Hayır, Hollandalıyız. // Hayır, Hollandalıyım. // Hayır, İngiliz değiliz, Hollandalıyız. = Нет, мы из Голландии.
    Moskova hangi ülkenin başkenti? (Rusya) => Moskova Rusya'nın başkenti. // Rusya'nın başkenti. // Rusya'nın. = Москва — столица России.
    Sen İzmirli misin? (hayır) => Hayır, İzmirli değilim. // Hayır, ben İzmirli değilim. = Нет, я не из Измира.
    Hangi kadın senin teyzen? (gözlük) => Gözlüklü kadın benim teyzem. // Gözlüklü kadın teyzem. // Gözlüklü kadın. // Teyzem gözlüklü kadın. = Моя тётя, мамина сестра, — женщина в очках.
    Eviniz nasıl? (iki kat, bahçe) => Evimiz iki katlı ve bahçeli. // Evimiz iki katlı, bahçeli. // Evim iki katlı ve bahçeli. // İki katlı ve bahçeli. = Наш дом двухэтажный и с садом.
    Bu börek nasıl? (patates) => Bu börek patatesli. // Patatesli. // Patatesli börek. = Этот бёрек с картошкой.
    Arkadaşların Türk mü? (evet) => Evet, arkadaşlarım Türk. // Evet, Türkler. // Evet, Türk. = Да, мои друзья — турки.
    Bu garson İstanbullu mu? (hayır, Antalya) => Hayır, Antalyalı. // Hayır, İstanbullu değil, Antalyalı. // Hayır, bu garson Antalyalı. // Hayır, o Antalyalı. = Нет, он родом из Антальи.
    Siz turist misiniz? (hayır, yerli) => Hayır, yerliyim. // Hayır, turist değilim, yerliyim. // Hayır, yerliyiz. // Hayır, turist değiliz, yerliyiz. // Hayır, buralıyım. // Hayır, turist değilim, buralıyım. = Нет, я местная.
    Rehberiniz hangi ülkeden? (İtalya) => Rehberimiz İtalyan. // Rehberimiz İtalya'dan. // İtalyan. // İtalya'dan. = Наш гид — итальянец.`]]}, {a: [[`Соберите короткую фразу о языке: на чём говорят, что учат, на каком языке книга. Если рядом «мнение», скажите, чьё оно`, `
    ben, Çin, konuşmak => Çince konuşuyorum // ben Çince konuşuyorum = я говорю по-китайски
    sen, Almanya, bilmek, вопрос => Almanca biliyor musun // sen Almanca biliyor musun = ты знаешь немецкий?
    siz, Fransa, anlamak, вопрос => Fransızca anlıyor musunuz // siz Fransızca anlıyor musunuz = вы понимаете по-французски?
    o, İspanya, öğrenmek => İspanyolca öğreniyor // o İspanyolca öğreniyor = он учит испанский
    biz, İtalya, bilmek, не => İtalyanca bilmiyoruz // biz İtalyanca bilmiyoruz = мы не знаем итальянского
    onlar, İngiltere, konuşmak => İngilizce konuşuyorlar // İngilizce konuşuyor // onlar İngilizce konuşuyor // onlar İngilizce konuşuyorlar = они говорят по-английски
    ben, Rusya, okumak => Rusça okuyorum // ben Rusça okuyorum = я читаю по-русски
    sen, Yunanistan, anlamak, не => Yunanca anlamıyorsun // sen Yunanca anlamıyorsun = ты не понимаешь по-гречески
    o, Hindistan, bilmek => Hintçe biliyor // o Hintçe biliyor = она знает хинди
    biz, İran, öğrenmek => Farsça öğreniyoruz // biz Farsça öğreniyoruz = мы учим персидский
    siz, Japonya, yazmak, вопрос => Japonca yazıyor musunuz // siz Japonca yazıyor musunuz = вы пишете по-японски?
    Arap, şarkı => Arapça şarkı = песня на арабском
    Türkiye, sözlük => Türkçe sözlük = словарь турецкого языка
    Türkiye, kahve => Türk kahvesi = кофе по-турецки
    Almanya, kitap => Almanca kitap = книга на немецком
    İtalya, komşu => İtalyan komşu = сосед-итальянец
    Rusya, ders => Rusça dersi // Rusça ders = урок русского языка
    Arapça, с какого языка? => Arapçadan = с арабского
    ben, мнение => bence = по-моему
    sen, мнение => sence = по-твоему
    siz, мнение => sizce = по-вашему
    biz, мнение => bizce = по-нашему`]],
    b: [[``, `
    Affedersiniz, {Rusça|Rusya|Rusce:Rus} biliyor musunuz? = Извините, вы говорите по-русски? // Affedersiniz, Rusça konuşuyor musunuz?
    Kızım okulda {İspanyolca|İspanyol|İspanya:İspanyol} öğreniyor. = Моя дочь учит в школе испанский.
    Bu {Türkçe|Türk|Türkiye:Türk} kelime ne demek? = Что значит это турецкое слово?
    Her sabah {Türk|Türkçe|Türkiye:Türkiye} kahvesi içiyorum. = Каждое утро я пью турецкий кофе.
    Eşim {Almanca|Almança|Alman:Alman} konuşuyor ama yazmıyor. = Мой муж говорит по-немецки, но не пишет. // Kocam Almanca konuşuyor ama yazmıyor.
    {Sence|Senca|Seninle:sen} bu elbise güzel mi? = По-твоему, это платье красивое? // Sana göre bu elbise güzel mi?
    Siz {Arapça|Arapca|Arap:Arap} anlıyor musunuz? = Вы понимаете по-арабски?
    Kardeşim {Çince|Çinca|Çinli:Çin} öğrenmek istiyor. = Мой брат хочет выучить китайский. // Erkek kardeşim Çince öğrenmek istiyor.
    Bu kitap {Fransızca|Fransızce|Fransa:Fransız}, ben anlamıyorum. = Эта книга на французском, я не понимаю.
    Garson {İngilizce|İngilizca|İngiltere:İngiliz} biliyor, merak etme. = Официант знает английский, не волнуйся.
    {Bence|Benca|Bende:ben} bu otel çok pahalı. = По-моему, этот отель очень дорогой. // Bana göre bu otel çok pahalı.
    Radyoda {Yunanca|Yunance|Yunanistan:Yunan} bir şarkı var. = По радио песня на греческом. // Radyoda Yunanca bir şarkı çalıyor.
    {Türkler|Türkçeler|Türkiyeler:Türk} çok çay içiyor. = Турки пьют много чая. // Türkler çok çay içiyorlar.
    Hangi {dilde|dile|dilden:dil} konuşuyorsunuz? = На каком языке вы разговариваете?
    Olga'nın ana {dili|dil|dilsi:dil} ne? = Какой у Ольги родной язык?
    Rehber {Japonca|Japonça|Japonya:Japon} anlatıyor, turistler dinliyor. = Гид рассказывает по-японски, туристы слушают. // Rehber Japonca anlatıyor, turistler dinliyorlar.
    {İtalyan|İtalyanca|İtalya:İtalya} komşum çok güzel yemek pişiriyor. = Мой сосед-итальянец очень хорошо готовит. // İtalyan komşum çok güzel yemek yapıyor.
    {Sizce|Sizca|Sizden:siz} bu kelime doğru mu? = По-вашему, это слово правильное? // Size göre bu kelime doğru mu?
    Hindistan'da herkes {Hintçe|Hintca|Hindistan:Hindistan} konuşmuyor. = В Индии не все говорят на хинди.
    Ben biraz Türkçe {biliyorum|biliyor|biliyoruz:bilmek}, yavaş konuşun. = Я немного знаю турецкий, говорите медленно.
    Müdürümüz {Türk|Türkçe|Türkiye:Türkiye} ama derste İngilizce konuşuyor. = Наш директор — турок, но на уроке говорит по-английски.
    Bu {İngilizce|İngiliz|İngilizde:İngiliz} mesaj kimden? = От кого это сообщение на английском?`]],
    c: [[``, `
    Fransızca bilmiyorum. = Я не знаю французского.
    İspanyolca anlıyor musunuz? = Вы понимаете по-испански?
    Bence Arapça çok zor. = По-моему, арабский очень трудный. // Bana göre Arapça çok zor.
    Türkçe bir kitap okuyorum. = Я читаю книгу на турецком. // Türkçe kitap okuyorum.
    Kaç dil biliyorsunuz? = Сколько языков вы знаете?
    Kocam biraz Almanca konuşuyor. = Мой муж немного говорит по-немецки. // Eşim biraz Almanca konuşuyor.
    Rusça sözlüğünüz var mı? = У вас есть словарь русского языка? // Rusça bir sözlüğünüz var mı? // Sizde Rusça sözlük var mı?
    Sence bu kelime zor mu? = По-твоему, это слово трудное? // Sana göre bu kelime zor mu?
    Eşimin ana dili Türkçe. = Родной язык моего мужа — турецкий. // Kocamın ana dili Türkçe.
    Yunanca öğrenmek istiyor musun? = Ты хочешь выучить греческий?
    Burada kimse İngilizce bilmiyor. = Здесь никто не знает английского. // Burada hiç kimse İngilizce bilmiyor.
    Murat iki yabancı dil biliyor. = Мурат знает два иностранных языка.
    Hafta sonu Japonca dersim var. = В выходные у меня урок японского. // Japonca dersim hafta sonu.
    Öğretmenimiz derste sadece Türkçe konuşuyor. = Наша учительница на уроке говорит только по-турецки. // Derste öğretmenimiz sadece Türkçe konuşuyor. // Öğretmenimiz derste yalnızca Türkçe konuşuyor.
    Farsça kolay değil ama güzel bir dil. = Персидский — нелёгкий, но красивый язык. // Farsça zor ama güzel bir dil.
    Telefonda Türkçe konuşmak çok zor. = Говорить по телефону по-турецки очень трудно.
    İtalyan müşterilerimiz İngilizce bilmiyor. = Наши итальянские клиенты не знают английского. // İtalyan müşterilerimiz İngilizce bilmiyorlar.
    Teyzem Çince anlıyor ama konuşmuyor. = Моя тётя, мамина сестра, понимает по-китайски, но не говорит.
    Türk çayı çok güzel ama Türkçe zor. = Турецкий чай очень хороший, но турецкий язык трудный. // Türk çayı çok iyi ama Türkçe zor.
    Sizce bu şarkı Arapça mı, Farsça mı? = По-вашему, эта песня на арабском или на персидском? // Sizce bu şarkı Arapça mı, yoksa Farsça mı? // Size göre bu şarkı Arapça mı, Farsça mı?
    Olga Rusça, İngilizce ve biraz Türkçe konuşuyor. = Ольга говорит по-русски, по-английски и немного по-турецки. // Olga Rusça, İngilizce ve biraz da Türkçe konuşuyor.
    Alman arkadaşımla İngilizce konuşuyoruz. = С моей подругой-немкой мы говорим по-английски. // Alman arkadaşımla İngilizce konuşuyorum.`]],
    d: [[`Ответьте на вопрос полной фразой. Подсказка для ответа в скобках`, `
    Kızınız kaç dil biliyor? (üç) => Kızım üç dil biliyor. // Üç dil biliyor. // Kızımız üç dil biliyor. = Моя дочь знает три языка.
    Almanca anlıyor musun? (hayır) => Hayır, Almanca anlamıyorum. // Hayır, anlamıyorum. = Нет, я не понимаю по-немецки.
    Eşinle hangi dilde konuşuyorsun? (İngiltere) => Eşimle İngilizce konuşuyorum. // İngilizce konuşuyorum. // Eşimle İngilizce konuşuyoruz. // İngilizce konuşuyoruz. // Kocamla İngilizce konuşuyorum. // Kocamla İngilizce konuşuyoruz. = С мужем я говорю по-английски.
    Bu film Türkçe mi? (hayır, Fransa) => Hayır, bu film Fransızca. // Hayır, Fransızca. // Hayır, Türkçe değil, Fransızca. = Нет, этот фильм на французском.
    Murat'ın ana dili ne? (Türkiye) => Murat'ın ana dili Türkçe. // Türkçe. // Ana dili Türkçe. = Родной язык Мурата — турецкий.
    Sence İngilizce zor mu? (hayır, kolay) => Hayır, bence İngilizce kolay. // Hayır, bence kolay. // Hayır, bence zor değil, kolay. // Bence kolay. = Нет, по-моему, английский лёгкий.
    Ne okuyorsun? (roman, İspanya) => İspanyolca bir roman okuyorum. // İspanyolca roman okuyorum. = Я читаю роман на испанском.
    Burada kim Çince biliyor? (hiç kimse) => Burada hiç kimse Çince bilmiyor. // Hiç kimse Çince bilmiyor. // Hiç kimse bilmiyor. // Burada kimse Çince bilmiyor. = Здесь никто не знает китайского.
    Siz ne öğreniyorsunuz? (Yunanistan) => Yunanca öğreniyorum. // Yunanca öğreniyoruz. = Я учу греческий.
    Turistler Türkçe anlıyor mu? (hayır, sadece Rusya) => Hayır, sadece Rusça anlıyorlar. // Hayır, sadece Rusça anlıyor. // Hayır, turistler sadece Rusça anlıyor. // Hayır, onlar sadece Rusça anlıyor. // Hayır, onlar sadece Rusça anlıyorlar. = Нет, они понимают только по-русски.
    Ne istiyorsun? (Türkiye, kahve) => Türk kahvesi istiyorum. // Bir Türk kahvesi istiyorum. = Я хочу кофе по-турецки.
    «Kitap» hangi dilden geliyor? (Arap) => Arapçadan geliyor. // «Kitap» Arapçadan geliyor. // Arapçadan. // Bu kelime Arapçadan geliyor. = Это слово пришло из арабского.
    Neden Japonca öğrenmiyorsun? (çok zor) => Çünkü Japonca çok zor. // Çünkü çok zor. // Japonca çok zor. = Потому что японский очень трудный.
    Elif İngilizce biliyor mu? (evet, çok iyi) => Evet, çok iyi İngilizce biliyor. // Evet, Elif çok iyi İngilizce biliyor. // Evet, çok iyi biliyor. // Evet, İngilizceyi çok iyi biliyor. // Evet, o çok iyi İngilizce biliyor. = Да, она очень хорошо знает английский.
    Yabancı dil biliyor musunuz? (evet, Almanya, Fransa) => Evet, Almanca ve Fransızca biliyorum. // Evet, Almanca ve Fransızca biliyoruz. = Да, я знаю немецкий и французский.
    Rehber turistlerle nasıl konuşuyor? (yavaş, İtalya) => Turistlerle yavaş ve İtalyanca konuşuyor. // Rehber turistlerle yavaş ve İtalyanca konuşuyor. // Yavaş ve İtalyanca konuşuyor. // Turistlerle İtalyanca ve yavaş konuşuyor. // O turistlerle yavaş ve İtalyanca konuşuyor. = Он говорит с туристами медленно и по-итальянски.`]]}, {a: [[`Соедините слово с послелогом: поставьте его в нужную форму`, `
    ben, için => benim için = для меня
    sen, için => senin için = для тебя
    o, için => onun için = для него
    biz, için => bizim için = для нас
    siz, için => sizin için = для вас
    Ali, göre => Ali'ye göre = по мнению Али
    bu, için => bunun için = для этого
    ben, göre => bana göre = по-моему
    sen, göre => sana göre = по-твоему
    o, göre => ona göre = по её мнению
    biz, göre => bize göre = по-нашему
    siz, göre => size göre = по-вашему
    onlar, göre => onlara göre = по их мнению
    kim, göre => kime göre = по чьему мнению?
    Elif, göre => Elif'e göre = по мнению Элиф
    eşim, göre => eşime göre = по мнению моего мужа
    müdürümüz, göre => müdürümüze göre = по мнению нашего директора
    ben, hakkında => benim hakkımda // hakkımda = обо мне
    bu, hakkında => bunun hakkında = об этом
    biz, hakkında => bizim hakkımızda // hakkımızda = о нас
    siz, hakkında => sizin hakkınızda // hakkınızda = о вас
    sen, ile => seninle = с тобой
    kim, ile => kiminle = с кем?`]],
    b: [[``, `
    Bu mektup {bizim|biz|bize:biz} için değil. = Это письмо не для нас.
    {Senin|Sen|Sana:sen} için her şey hazır. = Для тебя всё готово. // Her şey senin için hazır.
    Hava kötü, {bu yüzden|çünkü|için:поэтому} denize gitmiyoruz. = Погода плохая, поэтому мы не едем на море. // Hava kötü, bu nedenle denize gitmiyoruz.
    Uyumuyorum, {çünkü|bu yüzden|için:потому что} yarın sınavım var. = Я не сплю, потому что завтра у меня экзамен.
    Yeni bir ev almak {için|çünkü|göre:чтобы} çok çalışıyoruz. = Мы много работаем, чтобы купить новую квартиру. // Yeni ev almak için çok çalışıyoruz. // Yeni bir daire almak için çok çalışıyoruz.
    {Bana|Benim|Ben:ben} göre bu fiyat çok fazla. = По-моему, эта цена слишком высокая. // Bence bu fiyat çok fazla.
    Yeni film {hakkında|göre|çünkü:о} konuşuyoruz. = Мы говорим о новом фильме.
    Bu paketler {onlar|onların|onlara:они} için. = Эти посылки для них.
    {Otobüse|Otobüs|Otobüste:otobüs} binmek için kart lazım. = Чтобы сесть в автобус, нужна карта.
    Hepimiz yarın İzmir'e {gidiyoruz|gidiyor|gidiyorlar:gitmek}. = Завтра мы все едем в Измир. // Yarın hepimiz İzmir'e gidiyoruz.
    Ali sınav {için|göre|çünkü:для} çok ders çalışıyor. = Али много занимается к экзамену. // Ali sınav için çok çalışıyor.
    {Eşime|Eşim|Eşimin:eşim} göre bu kurs çok pahalı. = По мнению моего мужа, эти курсы очень дорогие. // Kocama göre bu kurs çok pahalı.
    Asansör bozuk, {bu nedenle|çünkü|için:по этой причине} ikinci katta bir oda istiyoruz. = Лифт сломан, поэтому мы хотим номер на втором этаже. // Asansör bozuk, bu yüzden ikinci katta bir oda istiyoruz.
    {Neden|Nerede|Nereye:почему} bugün böyle üzgünsün? = Почему ты сегодня такая грустная? // Bugün neden böyle üzgünsün? // Bugün niçin böyle üzgünsün? // Niçin bugün böyle üzgünsün?
    Komşular {onun|o|ona:o} hakkında çok konuşuyor. = Соседи много о нём говорят. // Komşular onun hakkında çok konuşuyorlar.
    Türkiye {hakkında|hakkınız|hakkımda:о} çok kitabım var. = У меня много книг о Турции. // Türkiye hakkında birçok kitabım var.
    Ders çalışmak için {kütüphaneye|kütüphanede|kütüphaneden:kütüphane} gidiyorum. = Чтобы позаниматься, я хожу в библиотеку. // Kütüphaneye ders çalışmak için gidiyorum.
    {Sizinle|Size|Sizden:siz} konuşmak için geliyorum. = Я приеду, чтобы поговорить с вами.
    Türkçe öğreniyorum, {çünkü|bu yüzden|için:потому что} eşim Türk. = Я учу турецкий, потому что мой муж — турок. // Türkçe öğreniyorum, çünkü kocam Türk.
    Turistlerin {çoğu|çok|çoğusu:большинство} vapura biniyor. = Большинство туристов садится на паром.
    {Bunun|Bu|Buna:bu} için vaktim yok. = На это у меня нет времени. // Buna vaktim yok. // Bunun için zamanım yok. // Buna zamanım yok.
    Hepiniz {hazır mısınız|hazır mı|hazır mısın:hazır}? = Вы все готовы?`]],
    c: [[``, `
    Bu çiçekler senin için. = Эти цветы для тебя.
    Neden gülüyorsunuz? = Почему вы смеётесь? // Niçin gülüyorsunuz?
    Hepimiz çok açız. = Мы все очень голодные.
    Bence bu kötü bir fikir. = По-моему, это плохая идея. // Bana göre bu kötü bir fikir.
    Dinlenmek için köye gidiyoruz. = Мы едем в деревню, чтобы отдохнуть. // Köye dinlenmek için gidiyoruz.
    Evdeyiz, çünkü hava çok kötü. = Мы дома, потому что погода очень плохая.
    Çok yorgunum, bu yüzden gelmiyorum. = Я очень устала, поэтому не приду. // Çok yorgunum, bu nedenle gelmiyorum. // Çok yorgunum, bunun için gelmiyorum.
    İş hakkında konuşmak istemiyorum. = Я не хочу говорить о работе.
    Kimin için yemek pişiriyorsun? = Для кого ты готовишь еду? // Kimin için yemek yapıyorsun? // Kimin için yemek hazırlıyorsun? // Kim için yemek pişiriyorsun? // Kim için yemek yapıyorsun? // Kim için yemek hazırlıyorsun?
    Kahve içmek için vaktimiz var mı? = У нас есть время, чтобы выпить кофе?
    Bilet almak için internete giriyorum. = Я выхожу в интернет, чтобы купить билет. // İnternete bilet almak için giriyorum.
    Türkiye hakkında bir film izliyoruz. = Мы смотрим фильм о Турции. // Türkiye hakkında bir film seyrediyoruz.
    Otel dolu, çünkü yarın düğün var. = Отель полон, потому что завтра свадьба. // Otel dolu, çünkü yarın bir düğün var.
    Sizce neden böyle düşünüyor? = По-вашему, почему он так думает? // Sizce niçin böyle düşünüyor? // Sizce neden öyle düşünüyor? // Sizce niçin öyle düşünüyor? // Size göre neden böyle düşünüyor? // Sizce o neden böyle düşünüyor?
    Kocama göre bu otel çok rahat. = По мнению моего мужа, этот отель очень удобный. // Eşime göre bu otel çok rahat.
    Öğrencilerin çoğu yurtta kalıyor. = Большинство студентов живёт в общежитии. // Öğrencilerin çoğu yurtta yaşıyor. // Öğrencilerin çoğu yurtta kalıyorlar.
    Arabam tamirde, bu yüzden taksiye biniyorum. = Моя машина в ремонте, поэтому я сажусь в такси. // Arabam tamirde, bu nedenle taksiye biniyorum. // Arabam tamirde, bu yüzden taksiyle gidiyorum.
    Oğlum için mavi bir şapka almak istiyorum. = Я хочу купить синюю шапку для сына. // Oğlum için mavi bir şapka satın almak istiyorum. // Oğluma mavi bir şapka almak istiyorum.
    Seninle konuşmak istiyor, çünkü çok üzgün. = Он хочет поговорить с тобой, потому что очень расстроен. // O seninle konuşmak istiyor, çünkü çok üzgün.
    Sınavım var, bu yüzden bu akşam ders çalışıyorum. = У меня экзамен, поэтому сегодня вечером я занимаюсь. // Sınavım var, bu nedenle bu akşam ders çalışıyorum.
    Müşterilerimle konuşmak için Türkçe öğreniyorum. = Я учу турецкий, чтобы разговаривать со своими клиентами. // Türkçe öğreniyorum, çünkü müşterilerimle konuşmak istiyorum.
    Almanya'ya çalışmak için değil, tatil için gidiyoruz. = Мы едем в Германию не работать, а в отпуск. // Almanya'ya çalışmak için değil, tatil yapmak için gidiyoruz. // Almanya'ya çalışmaya değil, tatile gidiyoruz.`]],
    d: [[`Скажите одной фразой, используя слово из скобок`, `
    Hastayım. Okula gitmiyorum. (bu yüzden) => Hastayım, bu yüzden okula gitmiyorum. = Я болею, поэтому не хожу в школу.
    Erken yatıyorum. Yarın uçağım var. (çünkü) => Erken yatıyorum, çünkü yarın uçağım var. = Я ложусь рано, потому что завтра у меня самолёт.
    Bankaya gidiyorum. Para çekmek istiyorum. (için) => Para çekmek için bankaya gidiyorum. // Bankaya para çekmek için gidiyorum. = Я иду в банк, чтобы снять деньги.
    Ali çok mutlu. Yarın okul yok. (çünkü) => Ali çok mutlu, çünkü yarın okul yok. = Али очень рад, потому что завтра нет школы.
    Pazara gidiyoruz. Taze domates almak istiyoruz. (için) => Taze domates almak için pazara gidiyoruz. // Pazara taze domates almak için gidiyoruz. = Мы идём на рынок, чтобы купить свежих помидоров.
    Otel çok pahalı. Pansiyonda kalıyoruz. (bu yüzden) => Otel çok pahalı, bu yüzden pansiyonda kalıyoruz. = Отель очень дорогой, поэтому мы живём в пансионе.
    Bisiklete binmiyorum, çünkü korkuyorum. (bu yüzden) => Korkuyorum, bu yüzden bisiklete binmiyorum. = Я боюсь, поэтому не езжу на велосипеде.
    Param yok, bu yüzden tatile gitmiyorum. (çünkü) => Tatile gitmiyorum, çünkü param yok. = Я не еду в отпуск, потому что у меня нет денег.
    Murat spor yapıyor. Dinç kalmak istiyor. (için) => Murat dinç kalmak için spor yapıyor. // Dinç kalmak için Murat spor yapıyor. // Dinç kalmak için spor yapıyor. = Мурат занимается спортом, чтобы оставаться бодрым.
    Kahvaltı etmiyoruz, çünkü aç değiliz. (bu yüzden) => Aç değiliz, bu yüzden kahvaltı etmiyoruz. = Мы не голодны, поэтому не завтракаем.
    Müşteri kızgın. Klima çalışmıyor. (çünkü) => Müşteri kızgın, çünkü klima çalışmıyor. = Клиент сердится, потому что кондиционер не работает.
    Annem bize geliyor. Torunuyla oynamak istiyor. (için) => Annem torunuyla oynamak için bize geliyor. // Annem bize torunuyla oynamak için geliyor. // Torunuyla oynamak için annem bize geliyor. = Моя мама приезжает к нам, чтобы поиграть с внуком.
    Bu şehirde yalnızım, bu yüzden çok sıkılıyorum. (çünkü) => Çok sıkılıyorum, çünkü bu şehirde yalnızım. = Мне очень скучно, потому что в этом городе я одна.
    Elif bugün gelmiyor. Çok işi var. (çünkü) => Elif bugün gelmiyor, çünkü çok işi var. = Элиф сегодня не придёт, потому что у неё много дел.
    Kursa gidiyorum. Fransızca öğrenmek istiyorum. (için) => Fransızca öğrenmek için kursa gidiyorum. // Kursa Fransızca öğrenmek için gidiyorum. = Я хожу на курсы, чтобы выучить французский.
    Bu kafe hep dolu, çünkü yemekler ucuz. (bu yüzden) => Yemekler ucuz, bu yüzden bu kafe hep dolu. = Еда дешёвая, поэтому это кафе всегда полное.`]]}],
  t12: [{a: [[`Поставьте слово в винительный падеж: речь об определённой вещи или человеке`, `
    kutu => kutuyu = коробку
    gömlek => gömleği = рубашку
    bilet => bileti = билет
    otobüs => otobüsü = автобус
    kelime => kelimeyi = слово
    ağaç => ağacı = дерево
    saat => saati = часы
    manzara => manzarayı = вид
    dolap => dolabı = шкаф
    resim => resmi = рисунок
    isim => ismi = имя
    müşteri => müşteriyi = клиента
    televizyon => televizyonu = телевизор
    mektup => mektubu = письмо
    renk => rengi = цвет
    su => suyu = воду
    paket => paketi = посылку
    Ayşe => Ayşe'yi = Айше
    Murat => Murat'ı = Мурата
    Ankara => Ankara'yı = Анкару
    fotoğraflar => fotoğrafları = фотографии
    bu şemsiye => bu şemsiyeyi = этот зонт
    hangi müze => hangi müzeyi = какой музей?
    gözlüğüm => gözlüğümü = мои очки`]],
    b: [[``, `
    {Televizyonu|Televizyona|Televizyonda:televizyon} kapatalım, çok geç oldu. = Давай выключим телевизор, уже очень поздно.
    Bu {filmi|film|filme:film} herkes seviyor. = Этот фильм все любят. // Herkes bu filmi seviyor.
    Pardon, {hesabı|hesapı|hesaba:hesap} istiyoruz. = Извините, мы просим счёт.
    Elif çok {kitap|kitabı|kitaba:книга} okuyor, hiç televizyon izlemiyor. = Элиф читает много книг и совсем не смотрит телевизор. // Elif çok kitap okuyor ve hiç televizyon izlemiyor. // Elif çok kitap okuyor, televizyon hiç izlemiyor.
    {Murat'ı|Murat|Murat'a:Murat} arıyorum, nerede? = Я ищу Мурата, где он? // Murat'ı arıyorum, o nerede?
    Hangi {müzeyi|müze|müzeye:müze} gezmek istiyorsunuz? = Какой музей вы хотите осмотреть?
    Şu {ağacı|ağaçı|ağaç:ağaç} görüyor musun? = Видишь вон то дерево?
    {Şemsiyemi|Şemsiyem|Şemsiyeme:şemsiyem} arıyorum, sende mi? = Я ищу свой зонт, он не у тебя? // Şemsiyemi arıyorum, sende değil mi?
    Bu {köyü|köy|köyi:köy} çok seviyorum, burada herkes güler yüzlü. = Я очень люблю эту деревню, здесь все приветливые.
    {Klimayı|Klimaı|Klimaya:klima} açalım mı? Burası çok sıcak. = Включим кондиционер? Здесь очень жарко.
    Ben yeni {müdürü|müdür|müdüre:müdür} tanımıyorum. = Я не знаю нового директора.
    Merhaba, iki {bilet|biletler|bilete:билет} almak istiyorum. = Здравствуйте, я хочу купить два билета.
    Bu {böreği|böreki|böreğe:börek} çok beğeniyorum. = Мне очень нравится этот бёрек. // Bu böreği çok seviyorum.
    {Kahvaltıyı|Kahvaltı|Kahvaltıya:kahvaltı} terasta yapalım mı? = Может, позавтракаем на террасе? // Terasta kahvaltı yapalım mı? // Terasta kahvaltı edelim mi?
    {Bursa'yı|Bursa|Bursa'ya:Bursa} gezmek istiyoruz, bize yardım edin. = Мы хотим осмотреть Бурсу, помогите нам.
    Bu {kelimeyi|kelime|kelimeye:kelime} bilmiyorum, sözlük var mı? = Я не знаю этого слова, есть словарь?
    Bütün {odaları|odalar|odalara:odalar} ben temizliyorum. = Все комнаты убираю я.
    Bu {pantolonu|pantolonı|pantolona:pantolon} giymek istemiyorum. = Я не хочу надевать эти брюки.
    {Neyi|Neye|Nede:ne} anlamıyorsun? Bu soru çok kolay. = Что тебе непонятно? Этот вопрос очень лёгкий.
    {Suyu|Suu|Susu:su} kapatalım, lütfen. = Давайте закроем воду, пожалуйста.
    Bu {sandalyeyi|sandalyei|sandalye:sandalye} alıyorum, tamam mı? = Я возьму этот стул, хорошо?
    {Ayşe'yi|Ayşe'ı|Ayşe'de:Ayşe} üniversiteden tanıyorum. = Я знаю Айше с университета.`]],
    c: [[``, `
    Bu kafeyi çok seviyorum. = Я очень люблю это кафе.
    Pencereyi açalım mı? = Откроем окно? // Camı açalım mı?
    Ali'yi arıyorum. = Я ищу Али.
    Bu kadını tanımıyorum. = Я не знаю эту женщину.
    Cüzdanımı arıyorum. = Я ищу свой кошелёк.
    Yeni bir telefon arıyorum. = Я ищу новый телефон. (ещё не выбрала)
    Hangi oteli beğeniyorsunuz? = Какой отель вам нравится? // Hangi oteli seviyorsunuz?
    Şu dağı görüyor musun? = Видишь вон ту гору?
    Çayı balkonda içelim. = Чай давай выпьем на балконе.
    Sorunuzu anlamıyorum. = Я не понимаю ваш вопрос. // Sizin sorunuzu anlamıyorum.
    Garson çorbayı getiriyor. = Официант несёт суп. (который мы заказали)
    Elif'i tanıyor musunuz? = Вы знаете Элиф?
    Bütün fotoğrafları görmek istiyorum. = Я хочу увидеть все фотографии. // Fotoğrafların hepsini görmek istiyorum.
    Neden kapıyı kapatmıyorsun? = Почему ты не закрываешь дверь? // Kapıyı neden kapatmıyorsun? // Niçin kapıyı kapatmıyorsun? // Kapıyı niçin kapatmıyorsun?
    Bu gazeteyi her gün okuyorum. = Эту газету я читаю каждый день. // Her gün bu gazeteyi okuyorum.
    Sesi kapatalım, bebek uyuyor. = Давай выключим звук, малыш спит.
    Ankara'yı sevmiyorum, çok büyük. = Я не люблю Анкару, она очень большая.
    Hafta sonu yeni bir film izleyelim. = Давай в выходные посмотрим какой-нибудь новый фильм. // Hafta sonu yeni bir film seyredelim.
    Bu ceketi almak istiyorum ama çok pahalı. = Я хочу купить этот пиджак, но он очень дорогой. // Bu ceketi satın almak istiyorum ama çok pahalı.
    Haritayı açıyorum ama oteli görmüyorum. = Я открываю карту, но отеля не вижу.
    Bu şarkıyı beğenmiyorum, başka bir şey dinleyelim. = Мне не нравится эта песня, давай послушаем что-нибудь другое. // Bu şarkıyı sevmiyorum, başka bir şey dinleyelim.
    Ben evi temizliyorum, kocam arabayı temizliyor. = Я убираю дом, а муж чистит машину. // Ben evi temizliyorum, eşim arabayı temizliyor.`]],
    d: [[`Скажите то же о конкретной вещи или человеке из скобок`, `
    Bir film izliyorum. (bu film) => Bu filmi izliyorum. = Я смотрю этот фильм.
    Bir şey arıyorum. (saatim) => Saatimi arıyorum. = Я ищу свои часы.
    Birini bekliyorum. (Ayşe) => Ayşe'yi bekliyorum. = Я жду Айше.
    Bir elbise almak istiyorum. (şu mavi elbise) => Şu mavi elbiseyi almak istiyorum. = Я хочу купить вон то синее платье.
    Bir şehir geziyoruz. (Ankara) => Ankara'yı geziyoruz. = Мы осматриваем Анкару.
    Çorba istemiyorum. (bu çorba) => Bu çorbayı istemiyorum. = Я не хочу этот суп.
    Taksi bekliyoruz. (taksimiz) => Taksimizi bekliyoruz. = Мы ждём наше такси.
    Bir şarkı dinleyelim. (şu eski şarkı) => Şu eski şarkıyı dinleyelim. = Давай послушаем вон ту старую песню.
    Bir aşçı tanıyor musun? (bu aşçı) => Bu aşçıyı tanıyor musun? = Ты знаешь этого повара?
    Size bir anahtar getiriyorum. (yedek anahtar) => Size yedek anahtarı getiriyorum. // Yedek anahtarı size getiriyorum. = Я несу вам запасной ключ.
    Bir kelime anlamıyorum. (son kelime) => Son kelimeyi anlamıyorum. = Я не понимаю последнее слово.
    Gazete okuyor musunuz? (bu gazete) => Bu gazeteyi okuyor musunuz? = Вы читаете эту газету?
    Bir pencere açalım. (büyük pencere) => Büyük pencereyi açalım. = Давай откроем большое окно.
    Bir mektup okuyorum. (senin mektubun) => Senin mektubunu okuyorum. // Mektubunu okuyorum. = Я читаю твоё письмо.
    Müze geziyoruz. (bütün müzeler) => Bütün müzeleri geziyoruz. = Мы обходим все музеи.
    Bir koltuk istiyoruz. (şu boş koltuk) => Şu boş koltuğu istiyoruz. = Мы хотим вон то свободное кресло.`]]}, {a: [[`Поставьте слово в винительный падеж: кого? что?`, `
    annem => annemi = мою маму
    baban => babanı = твоего папу
    arabası => arabasını = его машину
    kitabım => kitabımı = мою книгу
    eviniz => evinizi = ваш дом
    telefonumuz => telefonumuzu = наш телефон
    kardeşi => kardeşini = его брата
    çocukları => çocuklarını = их детей
    köpeğin => köpeğini = твою собаку
    oğlu => oğlunu = её сына
    eşiniz => eşinizi = вашу жену
    sorusu => sorusunu = его вопрос
    müdürümüz => müdürümüzü = нашего директора
    doğum günüm => doğum günümü = мой день рождения
    yatak odası => yatak odasını = спальню
    telefon numaranız => telefon numaranızı = ваш номер телефона
    Murat'ın babası => Murat'ın babasını = папу Мурата
    kendim => kendimi = себя (я)
    kendin => kendini = себя (ты)
    kendiniz => kendinizi = себя (вы)
    hepsi => hepsini = их всех, всё это
    herkes => herkesi = всех
    kimse => kimseyi = никого
    hangisi => hangisini = которого из них?`]],
    b: [[``, `
    {Beni|Bana|Ben:ben} neden aramıyorsun? = Почему ты мне не звонишь? // Neden beni aramıyorsun? // Bana neden telefon etmiyorsun? // Neden bana telefon etmiyorsun?
    {Sizi|Size|Siz:siz} akşam yemeğine bekliyoruz. = Ждём вас на ужин.
    Murat {annesini|annesi|annesiyi:annesi} her gün arıyor. = Мурат каждый день звонит своей маме. // Murat her gün annesini arıyor. // Murat her gün annesine telefon ediyor. // Murat annesine her gün telefon ediyor.
    {Onu|Ona|Onun:o} tanıyor musun? O benim kuzenim. = Ты его знаешь? Это мой двоюродный брат.
    {Kimi|Kime|Kimin:kim} davet etmek istiyorsunuz? = Кого вы хотите пригласить?
    Bugün babamın {arabasını|arabasıyı|arabasına:arabası} kullanıyorum. = Сегодня я езжу на папиной машине.
    Ben hep {anahtarlarımı|anahtarlarım|anahtarlarıma:anahtarlarım} unutuyorum. = Я вечно забываю ключи. // Anahtarlarımı hep unutuyorum. // Anahtarlarımı her zaman unutuyorum. // Her zaman anahtarlarımı unutuyorum.
    {Kendinize|Kendinizi|Kendiniz:kendiniz} iyi bakın, görüşürüz! = Берегите себя, увидимся!
    Bugün {kendimi|kendime|kendim:kendim} çok yalnız hissediyorum. = Сегодня я чувствую себя очень одинокой.
    Ali {dedesini|dedesiyi|dedesine:dedesi} çok seviyor. = Али очень любит своего дедушку.
    Bizim {köpeğimizi|köpeğimiz|köpeğimize:köpeğimiz} herkes tanıyor. = Нашу собаку все знают. // Herkes köpeğimizi tanıyor.
    Dayım {evini|eviyi|evine:evi} kendisi temizliyor. = Мой дядя, мамин брат, убирает свой дом сам. // Dayım evini kendi temizliyor.
    Sizin {numaranızı|numaranız|numaranıza:numaranız} hatırlamıyorum. = Я не помню ваш номер.
    {Hepsini|Hepsiyi|Hepsine:hepsi} ben topluyorum, kimse yardım etmiyor! = Всё убираю я, никто не помогает! // Her şeyi ben topluyorum, kimse yardım etmiyor! // Hepsini ben topluyorum, hiç kimse yardım etmiyor!
    Murat {bizi|bize|biz:biz} havalimanında bekliyor. = Мурат ждёт нас в аэропорту. // Murat havalimanında bizi bekliyor.
    Hafta sonu {onları|onlara|onlar:onlar} ziyaret etmek istiyorum. = В выходные я хочу их навестить. // Onları hafta sonu ziyaret etmek istiyorum.
    Bu fotoğrafta {kendini|kendine|kendinde:kendin} görüyor musun? = Ты видишь себя на этой фотографии?
    Ayşe {oğlunu|oğulunu|oğluyu:oğlu} okuldan alıyor. = Айше забирает сына из школы.
    Bu sokakta {herkesi|herkes|herkese:herkes} tanıyorum. = На этой улице я знаю всех.
    {Doğum günümü|Doğum günüm|Doğum günüme:doğum günüm} unutma, lütfen! = Не забудь про мой день рождения, пожалуйста!
    Bu şarkıyı dinliyorum ve {seni|sana|sende:sen} düşünüyorum. = Я слушаю эту песню и думаю о тебе. // Bu şarkıyı dinliyorum, seni düşünüyorum.
    {Kimseyi|Kimse|Kimseye:kimse} görmüyorum, herkes nerede? = Я никого не вижу, где все? // Hiç kimseyi görmüyorum, herkes nerede?`]],
    c: [[``, `
    Beni anlıyor musun? = Ты меня понимаешь?
    Kimi özlüyorsun? = По кому ты скучаешь?
    Arabanı beğeniyorum. = Мне нравится твоя машина. // Senin arabanı beğeniyorum. // Arabanı seviyorum.
    Onu her gün arıyorum. = Я звоню ему каждый день. // Her gün onu arıyorum. // Ona her gün telefon ediyorum. // Her gün ona telefon ediyorum.
    Sizi çok iyi anlıyorum. = Я вас очень хорошо понимаю.
    Eşinizi tanımıyorum. = Я не знаю вашу жену. // Sizin eşinizi tanımıyorum. // Karınızı tanımıyorum.
    Annem beni hiç aramıyor. = Мама мне совсем не звонит. // Annem bana hiç telefon etmiyor.
    Bizi hep unutuyorsunuz! = Вы нас всё время забываете! // Bizi her zaman unutuyorsunuz!
    Hangisini beğeniyorsun? = Который из них тебе нравится?
    Onları düğüne davet ediyoruz. = Мы приглашаем их на свадьбу. // Düğüne onları davet ediyoruz.
    Kedisini çok özlüyor. = Она очень скучает по своей кошке. // O kedisini çok özlüyor.
    Elif kız kardeşini bekliyor. = Элиф ждёт свою младшую сестру. // Elif kardeşini bekliyor.
    Telefon numaranı hatırlamıyorum. = Я не помню твой номер телефона. // Senin telefon numaranı hatırlamıyorum.
    Kahvaltıyı kendim hazırlıyorum. = Завтрак я готовлю сама.
    Sizi burada bekleyelim mi? = Нам подождать вас здесь? // Burada sizi bekleyelim mi?
    Hafta sonu babaannemi ziyaret ediyorum. = В выходные я навещаю бабушку, папину маму. // Babaannemi hafta sonu ziyaret ediyorum.
    Babam eski radyosunu çok seviyor. = Мой папа очень любит своё старое радио.
    Ali'nin yeni öğretmenini tanıyor musunuz? = Вы знаете новую учительницу Али?
    Her şeyi kendin yapmak istiyorsun. = Ты хочешь всё делать сама.
    Kızımı okuldan annem alıyor. = Мою дочь забирает из школы моя мама. // Annem kızımı okuldan alıyor.
    Kocam doğum günümü hiç unutmuyor. = Мой муж никогда не забывает мой день рождения. // Eşim doğum günümü hiç unutmuyor. // Kocam doğum günümü hiçbir zaman unutmuyor. // Kocam doğum günümü asla unutmuyor.
    Burada kimseyi tanımıyorum, kendimi yalnız hissediyorum. = Я здесь никого не знаю, я чувствую себя одинокой. // Burada hiç kimseyi tanımıyorum, kendimi yalnız hissediyorum.`]],
    d: [[`Ответьте на вопрос полной фразой. Подсказка для ответа в скобках`, `
    Beni anlıyor musun? (evet) => Evet, seni anlıyorum. // Evet, anlıyorum. = Да, я тебя понимаю.
    Kimi arıyorsun? (annem) => Annemi arıyorum. = Я звоню маме.
    Bizi nerede bekliyorsunuz? (iskele) => Sizi iskelede bekliyoruz. // Sizi iskelede bekliyorum. // İskelede bekliyoruz. // İskelede bekliyorum. = Мы ждём вас на пристани.
    Elif'i nereden tanıyorsun? (üniversite) => Onu üniversiteden tanıyorum. // Elif'i üniversiteden tanıyorum. // Üniversiteden tanıyorum. = Я знаю её с университета.
    Kimi ziyaret ediyorsunuz? (dayımız) => Dayımızı ziyaret ediyoruz. = Мы навещаем нашего дядю, маминого брата.
    Ali en çok kimi özlüyor? (babası) => Ali en çok babasını özlüyor. // En çok babasını özlüyor. // Babasını özlüyor. = Али больше всех скучает по папе.
    Hangi çantayı alıyorsun? (kırmızı) => Kırmızı çantayı alıyorum. // Kırmızıyı alıyorum. = Я беру красную сумку.
    Seni havalimanında kim bekliyor? (eşim) => Beni eşim bekliyor. // Beni havalimanında eşim bekliyor. // Eşim beni bekliyor. // Eşim bekliyor. = Меня ждёт муж.
    Neyi hatırlamıyorsun? (onun ismi) => Onun ismini hatırlamıyorum. // İsmini hatırlamıyorum. = Я не помню его имя.
    Kimi davet ediyorlar? (biz) => Bizi davet ediyorlar. // Bizi davet ediyor. // Onlar bizi davet ediyorlar. // Onlar bizi davet ediyor. = Они приглашают нас.
    Sizi yemeğe kim davet ediyor? (müdürümüz) => Bizi müdürümüz davet ediyor. // Bizi yemeğe müdürümüz davet ediyor. // Müdürümüz bizi yemeğe davet ediyor. // Müdürümüz davet ediyor. = Нас приглашает наш директор.
    Ayşe iskelede kimi bekliyor? (kocası) => Ayşe iskelede kocasını bekliyor. // Ayşe kocasını bekliyor. // Kocasını bekliyor. // İskelede kocasını bekliyor. = Айше ждёт на пристани мужа.
    Neyi arıyorsunuz? (odamızın anahtarı) => Odamızın anahtarını arıyoruz. // Odamızın anahtarını arıyorum. = Мы ищем ключ от нашей комнаты.
    Beni neden aramıyorsun? (çok meşgul) => Seni aramıyorum, çünkü çok meşgulüm. // Çünkü çok meşgulüm. // Çok meşgulüm. = Я тебе не звоню, потому что очень занята.
    Bugün kendini nasıl hissediyorsun? (yalnız) => Bugün kendimi yalnız hissediyorum. // Kendimi yalnız hissediyorum. = Сегодня я чувствую себя одинокой.
    Yemeği kim yapıyor? (ben, kendim) => Yemeği kendim yapıyorum. // Yemeği ben kendim yapıyorum. = Еду я готовлю сама.`]]}, {a: [[`Соедините слово с глаголом: поставьте его в падеж, которого требует глагол`, `
    köpek, korkmak => köpekten korkmak = бояться собаки
    vapur, binmek => vapura binmek = садиться на паром
    tramvay, inmek => tramvaydan inmek = выходить из трамвая
    doktor, sormak => doktora sormak = спрашивать врача
    müzik, hoşlanmak => müzikten hoşlanmak = любить музыку
    siz, özlemek => sizi özlemek = скучать по вас
    ben, bakmak => bana bakmak = смотреть на меня
    onlar, aramak => onları aramak = звонить им
    onlar, telefon etmek => onlara telefon etmek = звонить им
    sen, beklemek => seni beklemek = ждать тебя
    sen, yardım etmek => sana yardım etmek = помогать тебе
    o, nefret etmek => ondan nefret etmek = ненавидеть его
    yeni iş, başlamak => yeni işe başlamak = начинать новую работу
    bu şehir, alışmak => bu şehre alışmak = привыкать к этому городу
    komşu, borç istemek => komşudan borç istemek = просить в долг у соседа
    çocuklar, kızmak => çocuklara kızmak = сердиться на детей
    bu şarkı, dinlemek => bu şarkıyı dinlemek = слушать эту песню
    ev, ayrılmak => evden ayrılmak = уходить из дома
    bu adam, tanımak => bu adamı tanımak = знать этого человека
    arkadaşım, ziyaret etmek => arkadaşımı ziyaret etmek = навещать моего друга
    soğan (этот), doğramak => soğanı doğramak = нарезать лук
    yağ (это), tava, koymak => yağı tavaya koymak // tavaya yağı koymak = класть масло на сковороду
    tuz (эта), çorba, eklemek => tuzu çorbaya eklemek // çorbaya tuzu eklemek = добавлять соль в суп`]],
    b: [[``, `
    Kızım {karanlıktan|karanlığı|karanlığa:karanlık} korkuyor, lambayı kapatmıyor. = Моя дочь боится темноты и не выключает лампу.
    Her akşam {annemi|anneme|annemden:annem} arıyorum. = Каждый вечер я звоню маме. // Her akşam anneme telefon ediyorum.
    Murat {Elif'e|Elif'i|Elif'in:Elif} telefon ediyor ama cevap yok. = Мурат звонит Элиф, но ответа нет. // Murat Elif'i arıyor ama cevap yok.
    Soğanı {tavaya|tavayı|tavadan:tava} koyuyorum. = Я кладу лук на сковороду.
    {Sebzeleri|Sebzeler|Sebzelere:sebzeler} kocam yıkıyor, ben doğruyorum. = Овощи моет муж, а нарезаю я. // Sebzeleri eşim yıkıyor, ben doğruyorum. // Sebzeleri kocam yıkıyor, ben kesiyorum.
    Çorbaya biraz {tuz|tuzu|tuza:соль} ekleyelim. = Давай добавим в суп немного соли. // Çorbaya biraz tuz koyalım.
    Hangi {otobüse|otobüsü|otobüste:otobüs} biniyoruz? = В какой автобус мы садимся?
    Bu {müzikten|müziği|müziğe:müzik} hiç hoşlanmıyorum. = Мне совсем не нравится эта музыка. // Bu müziği hiç sevmiyorum. // Bu müziği hiç beğenmiyorum.
    Çocuklar {rehbere|rehberi|rehberden:rehber} çok soru soruyor. = Дети задают гиду много вопросов. // Çocuklar rehbere çok soru soruyorlar.
    Neden {beni|bana|benden:ben} hiç dinlemiyorsun? = Почему ты меня совсем не слушаешь? // Beni neden hiç dinlemiyorsun? // Niçin beni hiç dinlemiyorsun?
    Pirinci {tencereye|tencereyi|tencereden:tencere} koyuyorum. = Я кладу рис в кастрюлю.
    {Metrodan|Metroyu|Metroya:metro} iniyoruz, sonra yürüyoruz. = Мы выходим из метро, потом идём пешком.
    Yeni {evimize|evimizi|evimizden:evimiz} alışıyoruz. = Мы привыкаем к нашему новому дому.
    Neden bugün {bana|beni|benden:ben} kızıyorsun? = Почему ты сегодня на меня сердишься? // Bugün neden bana kızıyorsun? // Bugün bana neden kızıyorsun?
    {Yumurtaları|Yumurtalara|Yumurtalardan:yumurtalar} tavaya kırıyorum. = Я разбиваю яйца на сковороду.
    Siz genellikle {kimden|kimi|kimde:kim} yardım istiyorsunuz? = У кого вы обычно просите помощи?
    Kahve {yerine|yeri|yerinde:вместо} çay içelim mi? = Может, вместо кофе выпьем чаю?
    Bu {filmi|filme|filmden:film} izlemek istemiyorum. = Я не хочу смотреть этот фильм.
    Herkes {denize|denizi|denizde:deniz} bakıyor, orada bir gemi var. = Все смотрят на море, там корабль.
    Annem {yalandan|yalanı|yalana:yalan} nefret ediyor. = Моя мама ненавидит ложь.
    Anahtarı {resepsiyoniste|resepsiyonisti|resepsiyonistte:resepsiyonist} veriyoruz. = Мы отдаём ключ администратору.
    Sana küçük bir {hediye|hediyeye|hediyeden:подарок} vermek istiyorum. = Я хочу сделать тебе маленький подарок.`]],
    c: [[``, `
    Köpeklerden korkuyor musun? = Ты боишься собак? // Köpekten korkuyor musun?
    Kime bakıyorsunuz? = На кого вы смотрите?
    Domatesleri doğruyorum. = Я нарезаю помидоры. // Domatesleri kesiyorum. // Domates doğruyorum. // Domates kesiyorum.
    Garsona soralım. = Давай спросим официанта.
    Seni arıyorum. = Я тебе звоню. // Sana telefon ediyorum.
    Burada tramvaydan iniyoruz. = Здесь мы выходим из трамвая. // Tramvaydan burada iniyoruz.
    Bana yardım edin, lütfen. = Помогите мне, пожалуйста. // Lütfen bana yardım edin.
    Kahveye süt eklemiyorum. = Я не добавляю молоко в кофе. // Kahveye süt koymuyorum. // Kahveme süt eklemiyorum. // Kahveme süt koymuyorum.
    Taksiye binmek istemiyorum. = Я не хочу садиться в такси.
    Çorbaya limon ekliyor musun? = Ты добавляешь в суп лимон? // Çorbaya limon koyuyor musun?
    Murat Elif'ten hoşlanıyor. = Мурату нравится Элиф. // Murat Elif'i beğeniyor.
    Annemden para istemiyorum. = Я не прошу денег у мамы.
    Bazıları bu yemeği sevmiyor. = Некоторые не любят это блюдо. // Bazıları bu yemekten hoşlanmıyor. // Bazıları bu yemeği beğenmiyor.
    Patates yerine pirinç alalım. = Давай возьмём рис вместо картошки.
    Bavulu şoföre veriyoruz. = Мы отдаём чемодан водителю. // Bavulumuzu şoföre veriyoruz.
    Size bir soru sormak istiyorum. = Я хочу задать вам вопрос. // Size soru sormak istiyorum.
    Çocuklar dedelerini dinliyor. = Дети слушают своего дедушку. // Çocuklar dedelerini dinliyorlar.
    Yeni bir şehre alışmak kolay değil. = Привыкнуть к новому городу нелегко. // Yeni bir şehre alışmak zor.
    Önce sebzeleri yıkıyorum, sonra doğruyorum. = Сначала я мою овощи, потом нарезаю. // Önce sebzeleri yıkıyorum, sonra kesiyorum.
    Bu tencereyi beğeniyorum ama çok küçük. = Мне нравится эта кастрюля, но она очень маленькая.
    Nermin Hanım soğanı ve biberi tavaya koyuyor. = Нермин-ханым кладёт лук и перец на сковороду. // Nermin Hanım tavaya soğan ve biber koyuyor.
    Neden otobüsü bekliyorsun? Taksiye binelim! = Почему ты ждёшь автобус? Давай сядем в такси! // Neden otobüs bekliyorsun? Taksiye binelim!`]],
    d: [[`Замените глагол на тот, что в скобках, и поставьте слово в нужный падеж`, `
    Seni arıyorum. (telefon etmek) => Sana telefon ediyorum. = Я тебе звоню.
    Müziği çok seviyorum. (hoşlanmak) => Müzikten çok hoşlanıyorum. = Мне очень нравится музыка.
    Otobüsü bekliyorum. (binmek) => Otobüse biniyorum. = Я сажусь в автобус.
    Ali bu köpeği seviyor. (korkmak) => Ali bu köpekten korkuyor. = Али боится этой собаки.
    Trene biniyoruz. (inmek) => Trenden iniyoruz. = Мы выходим из поезда.
    Doktoru dinliyorum. (sormak) => Doktora soruyorum. = Я спрашиваю врача.
    Size bakıyorum. (tanımak) => Sizi tanıyorum. = Я вас знаю.
    Kimi bekliyorsun? (kızmak) => Kime kızıyorsun? = На кого ты сердишься?
    Evden çıkıyoruz. (girmek) => Eve giriyoruz. = Мы входим в дом.
    Bana bakıyor. (sevmek) => Beni seviyor. // O beni seviyor. = Он меня любит.
    Komşulara yardım ediyoruz. (davet etmek) => Komşuları davet ediyoruz. = Мы приглашаем соседей.
    Bu işi seviyorum. (nefret etmek) => Bu işten nefret ediyorum. = Я ненавижу эту работу.
    Kime telefon ediyorsunuz? (özlemek) => Kimi özlüyorsunuz? = По кому вы скучаете?
    Ondan korkuyorum. (özlemek) => Onu özlüyorum. = Я по нему скучаю.
    Bu şehri geziyoruz. (alışmak) => Bu şehre alışıyoruz. = Мы привыкаем к этому городу.
    Tuzu alıyorum. (çorbaya eklemek) => Tuzu çorbaya ekliyorum. // Çorbaya tuzu ekliyorum. = Я добавляю соль в суп.`]]}],
  t13: [{a: [[`Скажите, который час`, `
    2.10 => Saat ikiyi on geçiyor // İkiyi on geçiyor = десять минут третьего
    4.05 => Saat dördü beş geçiyor // Dördü beş geçiyor = пять минут пятого
    5.20 => Saat beşi yirmi geçiyor // Beşi yirmi geçiyor = двадцать минут шестого
    6.15 => Saat altıyı çeyrek geçiyor // Altıyı çeyrek geçiyor = четверть седьмого
    8.25 => Saat sekizi yirmi beş geçiyor // Sekizi yirmi beş geçiyor = двадцать пять минут девятого
    11.10 => Saat on biri on geçiyor // On biri on geçiyor = десять минут двенадцатого
    12.05 => Saat on ikiyi beş geçiyor // On ikiyi beş geçiyor = пять минут первого
    10.15 => Saat onu çeyrek geçiyor // Onu çeyrek geçiyor = четверть одиннадцатого
    12.50 => Saat bire on var // Bire on var = без десяти час
    1.45 => Saat ikiye çeyrek var // İkiye çeyrek var = без четверти два
    2.35 => Saat üçe yirmi beş var // Üçe yirmi beş var = без двадцати пяти три
    3.40 => Saat dörde yirmi var // Dörde yirmi var = без двадцати четыре
    4.55 => Saat beşe beş var // Beşe beş var = без пяти пять
    5.45 => Saat altıya çeyrek var // Altıya çeyrek var = без четверти шесть
    6.35 => Saat yediye yirmi beş var // Yediye yirmi beş var = без двадцати пяти семь
    7.40 => Saat sekize yirmi var // Sekize yirmi var = без двадцати восемь
    8.50 => Saat dokuza on var // Dokuza on var = без десяти девять
    9.45 => Saat ona çeyrek var // Ona çeyrek var = без четверти десять
    10.55 => Saat on bire beş var // On bire beş var = без пяти одиннадцать
    11.50 => Saat on ikiye on var // On ikiye on var = без десяти двенадцать
    4.30 => Saat dört buçuk // Dört buçuk = половина пятого
    11.30 => Saat on bir buçuk // On bir buçuk = половина двенадцатого`]],
    b: [[``, `
    Saat {dördü|dörtü|dörde:dört} beş geçiyor, hadi çıkalım. = Пять минут пятого, давай выходить. // Dördü beş geçiyor, hadi çıkalım.
    {Dokuza|Dokuzu|Dokuzda:dokuz} çeyrek var ama kahvaltı hazır değil. = Без четверти девять, а завтрак не готов. // Saat dokuza çeyrek var ama kahvaltı hazır değil. // Dokuza çeyrek var, kahvaltı hazır değil.
    Saat {on ikiyi|on ikiye|on ikide:on iki} yirmi geçiyor, neden uyumuyorsun? = Двадцать минут первого, почему ты не спишь? // On ikiyi yirmi geçiyor, neden uyumuyorsun?
    Saat {yarım|buçuk|yarımı:половина}, çok geç oldu. = Половина первого, уже очень поздно. // Saat on iki buçuk, çok geç oldu.
    Saat üç {buçuk|yarım|buçuğu:половина}, misafirler hâlâ yok. = Половина четвёртого, а гостей всё нет. // Üç buçuk, misafirler hâlâ yok. // Saat üç buçuk ama misafirler hâlâ yok.
    {Bire|Biri|Birde:bir} on var, öğretmen nerede? = Без десяти час, где учительница? // Saat bire on var, öğretmen nerede?
    Saat sekizi çeyrek {geçiyor|var|geçiyorum:geçmek}, otobüs gelmiyor. = Четверть девятого, а автобус не идёт. // Sekizi çeyrek geçiyor, otobüs gelmiyor. // Saat sekizi çeyrek geçiyor ama otobüs gelmiyor. // Sekizi çeyrek geçiyor ama otobüs gelmiyor.
    Saat altıya yirmi {var|geçiyor|yok:есть}, ben hâlâ ofisteyim. = Без двадцати шесть, а я всё ещё в офисе. // Altıya yirmi var, ben hâlâ ofisteyim. // Saat altıya yirmi var ama ben hâlâ ofisteyim. // Altıya yirmi var ama ben hâlâ ofisteyim.
    Saat {onu|ona|onda:on} beş geçiyor, bankada sıra var. = Пять минут одиннадцатого, в банке очередь. // Onu beş geçiyor, bankada sıra var.
    {Yediye|Yedie|Yediyi:yedi} çeyrek var, maç başlıyor! = Без четверти семь, матч начинается! // Saat yediye çeyrek var, maç başlıyor!
    Her gün {iki saat|saat iki|iki saatler:saat} Türkçe çalışıyorum. = Каждый день я занимаюсь турецким два часа.
    Saat {üçü|ücü|üçe:üç} on geçiyor, tren geliyor. = Десять минут четвёртого, поезд подходит. // Üçü on geçiyor, tren geliyor.
    Saat {on bire|on biri|on birde:on bir} beş var, yatalım mı? = Без пяти одиннадцать, ляжем спать? // On bire beş var, yatalım mı?
    {Yarım|Buçuk|Yarımı:половина} saat yürüyorum, sonra kahve içiyorum. = Полчаса я гуляю, потом пью кофе.
    Saat {altıyı|altıı|altıya:altı} çeyrek geçiyor, köpek kapıda bekliyor. = Четверть седьмого, собака ждёт у двери. // Altıyı çeyrek geçiyor, köpek kapıda bekliyor.
    Saat {tam|bütün|tamam:ровно} on, herkes hazır mı? = Ровно десять, все готовы? // Tam on, herkes hazır mı?
    {İkiye|İkiyi|İkie:iki} yirmi beş var, çok vaktimiz var. = Без двадцати пяти два, у нас много времени. // Saat ikiye yirmi beş var, çok vaktimiz var. // İkiye yirmi beş var, çok zamanımız var.
    Bizim saatimiz doğru değil, şimdi {beşi|beşe|beşte:beş} çeyrek geçiyor. = Наши часы идут неправильно, сейчас четверть шестого. // Saatimiz yanlış, şimdi beşi çeyrek geçiyor. // Saatimiz doğru değil, şimdi saat beşi çeyrek geçiyor.
    Bir saatte altmış {dakika|dakikalar|dakikası:минута} var. = В одном часе шестьдесят минут.
    Saat {dokuz buçuk|buçuk dokuz|dokuzu buçuk:dokuz, половина}, kütüphane dolu. = Половина десятого, библиотека полная. // Dokuz buçuk, kütüphane dolu.
    Pardon, saat {kaç|kaçı|nasıl:сколько}, çok geç mi? = Извините, который час, уже очень поздно?
    Saat {dörde|dörte|dördü:dört} on var, Ali okuldan çıkıyor. = Без десяти четыре, Али выходит из школы. // Dörde on var, Ali okuldan çıkıyor.`]],
    c: [[``, `
    Saat tam on iki. = Ровно двенадцать часов. // Tam on iki.
    Saat beş buçuk. = Половина шестого. // Beş buçuk.
    Saat ona beş var. = Без пяти десять. // Ona beş var.
    Saat ikiyi beş geçiyor. = Пять минут третьего. // İkiyi beş geçiyor.
    Saat on biri çeyrek geçiyor. = Четверть двенадцатого. // On biri çeyrek geçiyor.
    Yarım saat dinlenelim. = Давай отдохнём полчаса.
    Saat yarım, yatalım. = Половина первого, давай ложиться спать. // Saat on iki buçuk, yatalım.
    Bire çeyrek var, çok açım. = Без четверти час, я очень голодная. // Saat bire çeyrek var, çok açım.
    Bir dakika altmış saniye. = Минута — это шестьдесят секунд. // Bir dakikada altmış saniye var.
    Saat yediyi yirmi geçiyor, kalk! = Двадцать минут восьмого, вставай! // Yediyi yirmi geçiyor, kalk!
    Şimdi Minsk'te saat kaç? = Который сейчас час в Минске? // Minsk'te şimdi saat kaç? // Minsk'te saat kaç şimdi? // Minsk'te saat kaç?
    Dokuzu beş geçiyor, ders başlıyor. = Пять минут десятого, урок начинается. // Saat dokuzu beş geçiyor, ders başlıyor.
    Saat altıya on var ama otobüs yok. = Без десяти шесть, а автобуса нет. // Altıya on var ama otobüs yok. // Saat altıya on var, otobüs yok. // Altıya on var, otobüs yok.
    Sekize çeyrek var, çocuklar okula gidiyor. = Без четверти восемь, дети идут в школу. // Saat sekize çeyrek var, çocuklar okula gidiyor. // Saat sekize çeyrek var, çocuklar okula gidiyorlar. // Sekize çeyrek var, çocuklar okula gidiyorlar.
    Kütüphanede iki saat oturuyorum. = Я сижу в библиотеке два часа. // İki saat kütüphanede oturuyorum.
    Dördü yirmi beş geçiyor, kahve içelim mi? = Двадцать пять минут пятого, выпьем кофе? // Saat dördü yirmi beş geçiyor, kahve içelim mi?
    Saat sekiz buçuk, neden kahvaltı etmiyorsun? = Половина девятого, почему ты не завтракаешь? // Saat sekiz buçuk, neden kahvaltı yapmıyorsun? // Sekiz buçuk, neden kahvaltı etmiyorsun? // Sekiz buçuk, neden kahvaltı yapmıyorsun?
    Saat üç ama çorba hâlâ hazır değil. = Три часа, а суп всё ещё не готов. // Saat üç, çorba hâlâ hazır değil.
    Saatim bozuk, hep ikiyi on geçiyor. = Мои часы сломаны, на них всегда десять минут третьего. // Saatim bozuk, her zaman ikiyi on geçiyor.
    Akşam saat dokuz, sokakta hiç kimse yok. = Девять часов вечера, на улице никого нет. // Akşam saat dokuz, sokakta kimse yok. // Saat akşam dokuz, sokakta hiç kimse yok. // Saat akşam dokuz, sokakta kimse yok.
    Saat üçe yirmi var, kız kardeşim hâlâ evde. = Без двадцати три, а моя младшая сестра всё ещё дома. // Üçe yirmi var, kız kardeşim hâlâ evde. // Saat üçe yirmi var, kardeşim hâlâ evde. // Üçe yirmi var, kardeşim hâlâ evde.
    Telefonumda saat dört ama bu doğru değil. = На моём телефоне четыре часа, но это неверно. // Telefonumda saat dört ama bu yanlış.`]],
    d: [[`Часы отстают на десять минут. Скажите, который час на самом деле`, `
    Saat beş. => Saat beşi on geçiyor. // Beşi on geçiyor. = Десять минут шестого.
    Saat yediye on var. => Saat yedi. // Yedi. // Saat tam yedi. // Tam yedi. = Семь часов.
    Saat üçe yirmi var. => Saat üçe on var. // Üçe on var. = Без десяти три.
    Saat dört buçuk. => Saat beşe yirmi var. // Beşe yirmi var. = Без двадцати пять.
    Saat sekizi beş geçiyor. => Saat sekizi çeyrek geçiyor. // Sekizi çeyrek geçiyor. = Четверть девятого.
    Saat dokuzu yirmi geçiyor. => Saat dokuz buçuk. // Dokuz buçuk. = Половина десятого.
    Saat on iki buçuk. => Saat bire yirmi var. // Bire yirmi var. = Без двадцати час.
    Saat bire yirmi var. => Saat bire on var. // Bire on var. = Без десяти час.
    Saat on biri on geçiyor. => Saat on biri yirmi geçiyor. // On biri yirmi geçiyor. = Двадцать минут двенадцатого.
    Saat altıya beş var. => Saat altıyı beş geçiyor. // Altıyı beş geçiyor. = Пять минут седьмого.
    Saat on ikiye on var. => Saat on iki. // On iki. // Saat tam on iki. // Tam on iki. = Двенадцать часов.
    Saat onu çeyrek geçiyor. => Saat onu yirmi beş geçiyor. // Onu yirmi beş geçiyor. = Двадцать пять минут одиннадцатого.
    Saat dörde çeyrek var. => Saat dörde beş var. // Dörde beş var. = Без пяти четыре.
    Saat ikiyi yirmi geçiyor. => Saat iki buçuk. // İki buçuk. = Половина третьего.
    Saat ona beş var. => Saat onu beş geçiyor. // Onu beş geçiyor. = Пять минут одиннадцатого.
    Saat yedi buçuk. => Saat sekize yirmi var. // Sekize yirmi var. = Без двадцати восемь.`]]}, {a: [[`Скажите, во сколько`, `
    1.00 => Saat birde // Birde = в час
    2.00 => Saat ikide // İkide = в два часа
    4.00 => Saat dörtte // Dörtte = в четыре часа
    5.00 => Saat beşte // Beşte = в пять часов
    6.00 => Saat altıda // Altıda = в шесть часов
    8.00 => Saat sekizde // Sekizde = в восемь часов
    9.00 => Saat dokuzda // Dokuzda = в девять часов
    10.00 => Saat onda // Onda = в десять часов
    4.30 => Saat dört buçukta // Dört buçukta = в половине пятого
    2.10 => Saat ikiyi on geçe // İkiyi on geçe = в десять минут третьего
    3.05 => Saat üçü beş geçe // Üçü beş geçe = в пять минут четвёртого
    4.15 => Saat dördü çeyrek geçe // Dördü çeyrek geçe = в четверть пятого
    6.20 => Saat altıyı yirmi geçe // Altıyı yirmi geçe = в двадцать минут седьмого
    10.15 => Saat onu çeyrek geçe // Onu çeyrek geçe = в четверть одиннадцатого
    5.45 => Saat altıya çeyrek kala // Altıya çeyrek kala = без четверти шесть
    8.50 => Saat dokuza on kala // Dokuza on kala = без десяти девять
    12.55 => Saat bire beş kala // Bire beş kala = без пяти час
    3.45 => Saat dörde çeyrek kala // Dörde çeyrek kala = без четверти четыре
    11.40 => Saat on ikiye yirmi kala // On ikiye yirmi kala = без двадцати двенадцать
    9.35 => Saat ona yirmi beş kala // Ona yirmi beş kala = без двадцати пяти десять
    7.55 => Saat sekize beş kala // Sekize beş kala = без пяти восемь
    12.30 => Saat yarımda // Yarımda // Saat on iki buçukta // On iki buçukta = в половине первого`]],
    b: [[``, `
    Uçağım saat {dörtte|dörtde|dörde:dört}, taksi bekliyorum. = Мой самолёт в четыре, я жду такси.
    Vapur dokuza on {kala|var|geçe:без} kalkıyor. = Паром отходит без десяти девять. // Vapur saat dokuza on kala kalkıyor.
    Film sekizi yirmi {geçe|geçiyor|kala:geçmek} başlıyor. = Фильм начинается в двадцать минут девятого. // Film saat sekizi yirmi geçe başlıyor.
    Toplantı saat {kaçta|kaç|kaçı:kaç} bitiyor? = Во сколько заканчивается совещание? // Toplantı kaçta bitiyor?
    Müze her gün {onda|on|ondan:on} açılıyor. = Музей открывается каждый день в десять. // Müze her gün saat onda açılıyor.
    Ben pencereyi {açıyorum|açılıyorum|açılıyor:открывать}, burası çok sıcak. = Я открываю окно, здесь очень жарко.
    Bu kapı akşamları {kapanıyor|kapatıyor|kapatıyorum:закрываться}. = Эта дверь по вечерам закрывается.
    Bugün {Elif'le|Elif'i|Elif'e:Elif} saat altıda buluşuyorum. = Сегодня я встречаюсь с Элиф в шесть. // Bugün saat altıda Elif'le buluşuyorum. // Bugün altıda Elif'le buluşuyorum. // Bugün Elif'le altıda buluşuyorum.
    Toplantı saat {yarımda|yarım|buçukta:yarım} başlıyor. = Совещание начинается в половине первого. // Toplantı yarımda başlıyor. // Toplantı on iki buçukta başlıyor. // Toplantı saat on iki buçukta başlıyor.
    Yarın sabah saat {dokuzda|dokuzta|dokuzu:dokuz} toplantım var. = Завтра в девять утра у меня совещание. // Yarın sabah dokuzda toplantım var.
    Otobüs {yediyi|yediye|yedide:yedi} çeyrek geçe geliyor. = Автобус приходит в четверть восьмого. // Otobüs saat yediyi çeyrek geçe geliyor.
    İstasyonda {beşe|beşi|beşte:beş} on kala buluşalım. = Давай встретимся на вокзале без десяти пять. // Beşe on kala istasyonda buluşalım. // Saat beşe on kala istasyonda buluşalım.
    Günde {kaç saat|saat kaç|kaç saatler:сколько часов} uyuyorsun? = Сколько часов в день ты спишь?
    Kahvaltı yedi {buçukta|buçuk|buçuğu:половина} başlıyor. = Завтрак начинается в половине восьмого. // Kahvaltı saat yedi buçukta başlıyor.
    Eczane şimdi {kapalı|kapatıyor|kapanmak:закрытый}, yarın gelelim. = Аптека сейчас закрыта, давай придём завтра.
    Saat ikide doktorla {randevum|randevuyum|randevumu:randevu} var. = В два у меня приём у врача. // İkide doktorla randevum var. // Saat ikide doktor randevum var.
    Ders {on ikiye|on ikiyi|on ikide:on iki} çeyrek kala bitiyor. = Урок заканчивается без четверти двенадцать. // Ders saat on ikiye çeyrek kala bitiyor.
    Biz her gün saat {birde|bir|biri:bir} yemek yiyoruz. = Мы каждый день обедаем в час. // Her gün birde yemek yiyoruz.
    Şu pencere neden {açılmıyor|açmıyor|açmıyorum:открываться}? = Почему вон то окно не открывается? // Şu pencere niçin açılmıyor?
    Tren {dördü|dörtü|dörde:dört} yirmi geçe varıyor. = Поезд прибывает в двадцать минут пятого. // Tren saat dördü yirmi geçe varıyor.
    Öğretmenimiz sınıfa {dokuza beş kala|dokuza beş var|dokuzu beş kala:без пяти девять} giriyor. = Наша учительница входит в класс без пяти девять. // Öğretmenimiz dokuza beş kala sınıfa giriyor.
    Bu akşam saat {on buçukta|buçuk onda|onda buçuk:on, половина} evdeyim. = Сегодня вечером в половине одиннадцатого я дома. // Bu akşam on buçukta evdeyim.`]],
    c: [[``, `
    Saat altıda kalkıyorum. = Я встаю в шесть часов. // Altıda kalkıyorum.
    Konser saat kaçta? = Во сколько концерт? // Konser kaçta?
    Müze saat kaçta kapanıyor? = Во сколько закрывается музей? // Müze kaçta kapanıyor?
    Yarımda buluşalım. = Давай встретимся в половине первого. // Saat yarımda buluşalım. // On iki buçukta buluşalım. // Saat on iki buçukta buluşalım.
    Eczane bugün açık mı? = Аптека сегодня открыта? // Bugün eczane açık mı?
    Günde altı saat uyuyorum. = Я сплю шесть часов в день.
    Bankalar saat beşte kapanıyor. = Банки закрываются в пять. // Bankalar beşte kapanıyor.
    Saat kaçta yatıyorsunuz? = Во сколько вы ложитесь спать? // Kaçta yatıyorsunuz?
    Kapı neden kapanmıyor? = Почему дверь не закрывается? // Neden kapı kapanmıyor? // Kapı niçin kapanmıyor?
    Dokuzu çeyrek geçe geliyorum. = Я приду в четверть десятого. // Saat dokuzu çeyrek geçe geliyorum.
    Uçağımız üçü on geçe kalkıyor. = Наш самолёт вылетает в десять минут четвёртого. // Uçağımız saat üçü on geçe kalkıyor.
    Otobüs ona beş kala geliyor. = Автобус приходит без пяти десять. // Otobüs saat ona beş kala geliyor.
    Akşam yedi buçukta evdeyim. = В половине восьмого вечера я дома. // Akşam saat yedi buçukta evdeyim.
    Film on bire yirmi kala bitiyor. = Фильм заканчивается без двадцати одиннадцать. // Film saat on bire yirmi kala bitiyor.
    Saat onda randevum var ama doktor yok. = В десять у меня приём, но врача нет. // Onda randevum var ama doktor yok.
    İşe sekize çeyrek kala başlıyorum. = Я начинаю работу без четверти восемь. // Sekize çeyrek kala işe başlıyorum. // İşe saat sekize çeyrek kala başlıyorum. // Saat sekize çeyrek kala işe başlıyorum.
    O zaman yarın sabah sekizde görüşürüz. = Тогда увидимся завтра в восемь утра. // O zaman yarın sabah saat sekizde görüşürüz.
    Oğlum okuldan bir buçukta çıkıyor. = Мой сын выходит из школы в половине второго. // Oğlum bir buçukta okuldan çıkıyor. // Oğlum okuldan saat bir buçukta çıkıyor. // Oğlum saat bir buçukta okuldan çıkıyor.
    Saat üçte molamız var, çay içelim. = В три у нас перерыв, давай выпьем чаю. // Üçte molamız var, çay içelim.
    Elif'le altı buçukta sinemada buluşuyoruz. = Мы с Элиф встречаемся в кино в половине седьмого. // Elif'le sinemada altı buçukta buluşuyoruz. // Elif'le saat altı buçukta sinemada buluşuyoruz. // Elif'le sinemada saat altı buçukta buluşuyoruz.
    Kocam işten altıyı yirmi geçe çıkıyor. = Мой муж уходит с работы в двадцать минут седьмого. // Eşim işten altıyı yirmi geçe çıkıyor. // Kocam altıyı yirmi geçe işten çıkıyor. // Eşim altıyı yirmi geçe işten çıkıyor. // Kocam işten saat altıyı yirmi geçe çıkıyor. // Eşim işten saat altıyı yirmi geçe çıkıyor.`]],
    d: [[`Ответьте на вопрос полной фразой. Время для ответа в скобках`, `
    Film saat kaçta başlıyor? (8.15) => Film sekizi çeyrek geçe başlıyor. // Film saat sekizi çeyrek geçe başlıyor. // Sekizi çeyrek geçe başlıyor. // Sekizi çeyrek geçe. = Фильм начинается в четверть девятого.
    Kaçta kalkıyorsun? (6.30) => Altı buçukta kalkıyorum. // Saat altı buçukta kalkıyorum. // Altı buçukta. = Я встаю в половине седьмого.
    Uçağınız kaçta? (3.50) => Uçağımız dörde on kala. // Uçağımız saat dörde on kala. // Uçağım dörde on kala. // Dörde on kala. // Uçağımız dörde on kala kalkıyor. // Uçağımız saat dörde on kala kalkıyor. = Наш самолёт без десяти четыре.
    Müze saat kaçta açılıyor? (10.00) => Müze saat onda açılıyor. // Müze onda açılıyor. // Saat onda açılıyor. // Onda açılıyor. // Onda. = Музей открывается в десять.
    Kafede kaçta buluşalım? (5.00) => Kafede saat beşte buluşalım. // Kafede beşte buluşalım. // Saat beşte buluşalım. // Beşte buluşalım. // Beşte. = Давай встретимся в кафе в пять.
    Kahvaltı kaçta başlıyor? (7.10) => Kahvaltı yediyi on geçe başlıyor. // Kahvaltı saat yediyi on geçe başlıyor. // Yediyi on geçe başlıyor. // Yediyi on geçe. = Завтрак начинается в десять минут восьмого.
    Ders kaçta bitiyor? (12.30) => Ders yarımda bitiyor. // Ders saat yarımda bitiyor. // Ders on iki buçukta bitiyor. // Ders saat on iki buçukta bitiyor. // Yarımda bitiyor. // Yarımda. = Урок заканчивается в половине первого.
    Banka kaçta kapanıyor? (4.45) => Banka beşe çeyrek kala kapanıyor. // Banka saat beşe çeyrek kala kapanıyor. // Beşe çeyrek kala kapanıyor. // Beşe çeyrek kala. = Банк закрывается без четверти пять.
    Doktorla randevun kaçta? (1.00) => Doktorla randevum birde. // Doktorla randevum saat birde. // Randevum saat birde. // Randevum birde. // Saat birde. // Birde. = Приём у врача у меня в час.
    Otobüs kaçta geliyor? (9.25) => Otobüs dokuzu yirmi beş geçe geliyor. // Otobüs saat dokuzu yirmi beş geçe geliyor. // Dokuzu yirmi beş geçe geliyor. // Dokuzu yirmi beş geçe. = Автобус приходит в двадцать пять минут десятого.
    Siz kaçta yatıyorsunuz? (11.00) => On birde yatıyorum. // Saat on birde yatıyorum. // On birde yatıyoruz. // Saat on birde yatıyoruz. // On birde. = Я ложусь в одиннадцать.
    İşten kaçta çıkıyorsun? (6.05) => İşten altıyı beş geçe çıkıyorum. // İşten saat altıyı beş geçe çıkıyorum. // Altıyı beş geçe çıkıyorum. // Altıyı beş geçe. = Я ухожу с работы в пять минут седьмого.
    Tren kaçta varıyor? (1.55) => Tren ikiye beş kala varıyor. // Tren saat ikiye beş kala varıyor. // İkiye beş kala varıyor. // İkiye beş kala. = Поезд прибывает без пяти два.
    Toplantı saat kaçta? (2.30) => Toplantı saat iki buçukta. // Toplantı iki buçukta. // Saat iki buçukta. // İki buçukta. = Совещание в половине третьего.
    Misafirler kaçta geliyor? (7.40) => Misafirler sekize yirmi kala geliyor. // Misafirler saat sekize yirmi kala geliyor. // Misafirler sekize yirmi kala geliyorlar. // Sekize yirmi kala geliyorlar. // Sekize yirmi kala. = Гости придут без двадцати восемь.
    Bu akşam kaçta boşsun? (9.00) => Bu akşam dokuzda boşum. // Bu akşam saat dokuzda boşum. // Saat dokuzda boşum. // Dokuzda boşum. // Dokuzda. = Сегодня вечером я свободна в девять.`]]}, {a: [[`Соедините слова: «перед» и «после» события, «через» и «назад», «от и до», «до какого времени», «за какое время»`, `
    ders, перед => dersten önce = перед уроком
    toplantı, после => toplantıdan sonra = после совещания
    saat üç, после => saat üçten sonra = после трёх часов
    iki saat, через => iki saat sonra = через два часа
    on dakika, назад => on dakika önce = десять минут назад
    kahvaltı, перед => kahvaltıdan önce = перед завтраком
    film, после => filmden sonra = после фильма
    maç, после => maçtan sonra = после матча
    düğün, перед => düğünden önce = перед свадьбой
    öğle molası, после => öğle molasından sonra = после обеденного перерыва
    ben, перед => benden önce = раньше меня
    siz, после => sizden sonra = после вас
    yarım saat, через => yarım saat sonra = через полчаса
    sekiz, beş, от и до => sekizden beşe kadar = с восьми до пяти
    dokuz buçuk, altı, от и до => dokuz buçuktan altıya kadar = с половины десятого до шести
    ev, okul, от и до => evden okula kadar = от дома до школы
    yarın, до какого времени => yarına kadar = до завтра
    saat dört, до какого времени => saat dörde kadar = до четырёх часов
    yedi buçuk, до какого времени => yedi buçuğa kadar = до половины восьмого
    öğle, до какого времени => öğleye kadar = до полудня
    beş dakika, за какое время => beş dakikada = за пять минут
    üç saat, за какое время => üç saatte = за три часа`]],
    b: [[``, `
    {Yemekten|Yemek|Yemeğe:yemek} sonra bulaşık yıkıyorum. = После еды я мою посуду. // Yemekten sonra bulaşıkları yıkıyorum.
    Dokuzdan {beşe|beşte|beşten:beş} kadar ofisteyim. = С девяти до пяти я в офисе.
    Eczane akşam {yediye|yedide|yediyi:yedi} kadar açık. = Аптека открыта до семи вечера. // Eczane akşam saat yediye kadar açık.
    Toplantı bir buçuk {saat|saatler|saati:час} sürüyor. = Совещание длится полтора часа.
    Ben {yarım saatte|yarım saate|yarım saati:yarım saat} eve varıyorum. = Я добираюсь до дома за полчаса. // Eve yarım saatte varıyorum.
    {Benden|Ben|Beni:ben} önce ofise kim geliyor? = Кто приходит в офис раньше меня? // Ofise benden önce kim geliyor? // Kim ofise benden önce geliyor?
    Murat hiçbir zaman işe geç {kalmıyor|kalıyor|etmiyor:kalmak}. = Мурат никогда не опаздывает на работу. // Murat işe hiç geç kalmıyor. // Murat işe hiçbir zaman geç kalmıyor. // Murat işe asla geç kalmıyor.
    {Otobüse|Otobüsü|Otobüsten:otobüs} yetişmek için acele ediyorum. = Я тороплюсь, чтобы успеть на автобус.
    {Önce|Sonra|Kadar:сначала} duş alıyorum, sonra giyiniyorum. = Сначала я принимаю душ, потом одеваюсь.
    Kahvaltı saat {sekizden|sekize|sekizde:sekiz} önce hazır değil. = Раньше восьми завтрак не готов. // Kahvaltı sekizden önce hazır değil. // Saat sekizden önce kahvaltı hazır değil. // Sekizden önce kahvaltı hazır değil.
    {Filmden|Filmde|Filme:film} on dakika önce sinemada buluşalım. = Давай встретимся в кинотеатре за десять минут до фильма. // Sinemada filmden on dakika önce buluşalım.
    Öğle {molasında|molasıda|molasını:mola} parkta yürüyoruz. = В обеденный перерыв мы гуляем в парке.
    Ablam {sabahtan|sabaha|sabahı:sabah} akşama kadar telefonda konuşuyor. = Моя старшая сестра с утра до вечера говорит по телефону.
    Tur {ikiden|ikiyi|ikide:iki} dörde kadar sürüyor. = Экскурсия идёт с двух до четырёх. // Tur ikiden dörde kadar devam ediyor.
    Bekle, on {dakikada|dakikayı|dakikalar:dakika} hazırlanıyorum! = Подожди, я соберусь за десять минут!
    Acele edelim, {trene|treni|trende:tren} geç kalıyoruz! = Давай поторопимся, мы опаздываем на поезд!
    Müze bugün {öğleye|öğlede|öğleyi:öğle} kadar açık. = Музей сегодня открыт до полудня.
    Banka {dokuz buçuktan|dokuz buçuğu|dokuz buçukta:dokuz buçuk} beşe kadar açık. = Банк открыт с половины десятого до пяти.
    {Konserden|Konseri|Konserin:konser} sonra bir şey yiyelim mi? = Поедим что-нибудь после концерта? // Konserden sonra bir şeyler yiyelim mi?
    Evden {havalimanına|havalimanında|havalimanı:havalimanı} kadar taksiyle gidiyoruz. = От дома до аэропорта мы едем на такси. // Evden havalimanına taksiyle gidiyoruz.
    Çabuk, vapur on dakika {sonra|sonradan|kadar:через} kalkıyor! = Быстрее, паром отходит через десять минут!
    Burada {saat farkı|saatin fark|saat fark:saat, fark} var mı, yoksa saat aynı mı? = Здесь есть разница во времени или время то же самое?`]],
    c: [[``, `
    Akşama kadar çalışıyorum. = Я работаю до вечера.
    Bir saat sonra geliyorum. = Я приду через час.
    Kaça kadar buradasınız? = До которого часа вы здесь? // Saat kaça kadar buradasınız?
    Maçtan sonra eve dönüyoruz. = После матча мы возвращаемся домой. // Eve maçtan sonra dönüyoruz.
    Her gün işe geç kalıyor. = Он каждый день опаздывает на работу. // İşe her gün geç kalıyor. // O her gün işe geç kalıyor. // O işe her gün geç kalıyor.
    Film iki buçuk saat sürüyor. = Фильм длится два с половиной часа.
    Beş dakikada giyiniyorum. = Я одеваюсь за пять минут.
    Kahvaltıdan önce duş alıyorum. = Перед завтраком я принимаю душ.
    Toplantıdan önce kahve içelim. = Давай выпьем кофе перед совещанием.
    Saat sekizden sonra hiçbir şey yemiyorum. = После восьми я ничего не ем. // Sekizden sonra hiçbir şey yemiyorum.
    Yemekten sonra tatlı yiyor musunuz? = Вы едите сладкое после еды?
    Üçten beşe kadar toplantıdayım. = С трёх до пяти я на совещании. // Saat üçten beşe kadar toplantıdayım.
    Derse senden önce geliyorum. = Я прихожу на урок раньше тебя. // Senden önce derse geliyorum.
    Çay içmek için mola verelim. = Давайте сделаем перерыв, чтобы выпить чаю.
    Buluşmadan yarım saat önce çıkalım. = Давай выйдем за полчаса до встречи.
    Trene yetişmek için taksiye biniyoruz. = Мы садимся в такси, чтобы успеть на поезд.
    Market sabah sekizden akşam ona kadar açık. = Магазин открыт с восьми утра до десяти вечера.
    Öğleden sonra boşum, sahilde dolaşalım. = После обеда я свободна, давай погуляем по берегу моря. // Öğleden sonra boşum, sahilde yürüyelim. // Öğleden sonra boşum, sahilde gezelim.
    İşten sonra yaklaşık bir saat yürüyorum. = После работы я гуляю примерно час. // İşten sonra yaklaşık bir saat dolaşıyorum.
    Önce alışveriş yapalım, sonra sinemaya gidelim. = Давай сначала сделаем покупки, а потом пойдём в кино.
    Vaktimiz yok, uçağımız bir saat sonra kalkıyor. = У нас нет времени, наш самолёт вылетает через час. // Zamanımız yok, uçağımız bir saat sonra kalkıyor.
    Rehber öğle molasından sonra bizi müzede bekliyor. = Гид ждёт нас в музее после обеденного перерыва. // Öğle molasından sonra rehber bizi müzede bekliyor. // Rehber bizi öğle molasından sonra müzede bekliyor. // Rehber bizi müzede öğle molasından sonra bekliyor.`]],
    d: [[`Скажите то же короче, одной фразой со словом из скобок`, `
    Kütüphane dokuzda açılıyor, altıda kapanıyor. (kadar) => Kütüphane dokuzdan altıya kadar açık. = Библиотека открыта с девяти до шести.
    Ders ikide başlıyor, dörtte bitiyor. (kadar) => Ders ikiden dörde kadar sürüyor. // Ders ikiden dörde kadar. // Ders ikiden dörde kadar devam ediyor. = Урок идёт с двух до четырёх.
    Önce kahvaltı ediyorum, sonra yürüyorum. (sonra) => Kahvaltıdan sonra yürüyorum. = После завтрака я гуляю.
    Önce film izliyoruz, sonra yemek yiyoruz. (önce) => Yemekten önce film izliyoruz. = Перед едой мы смотрим фильм.
    Saat üç, uçağımız saat beşte. (sonra) => Uçağımız iki saat sonra. // İki saat sonra uçağımız var. // Uçağımız iki saat sonra kalkıyor. = Наш самолёт через два часа.
    Sekizde işe başlıyorum, beşte işten çıkıyorum. (çalışmak) => Sekizden beşe kadar çalışıyorum. = Я работаю с восьми до пяти.
    Önce toplantı var, sonra boşum. (sonra) => Toplantıdan sonra boşum. = После совещания я свободна.
    Film saat yedide başlıyor, dokuzda bitiyor. (sürmek) => Film iki saat sürüyor. = Фильм длится два часа.
    Önce Elif geliyor, sonra ben geliyorum. (sonra) => Ben Elif'ten sonra geliyorum. // Elif'ten sonra ben geliyorum. = Я прихожу после Элиф.
    Ders saat onda, ben saat dokuzda uyanıyorum. (önce) => Dersten bir saat önce uyanıyorum. // Ben dersten bir saat önce uyanıyorum. = Я просыпаюсь за час до урока.
    Saat dörde on var, toplantı dörtte. (sonra) => Toplantı on dakika sonra. // On dakika sonra toplantı var. // Toplantı on dakika sonra başlıyor. = Совещание через десять минут.
    Buluşma ikide ama Murat iki buçukta geliyor. (geç kalmak) => Murat buluşmaya yarım saat geç kalıyor. // Murat yarım saat geç kalıyor. = Мурат опаздывает на встречу на полчаса.
    Sabah ofise gidiyorum, akşam eve dönüyorum. (kadar) => Sabahtan akşama kadar ofisteyim. = С утра до вечера я в офисе.
    Önce ofiste çalışıyorum, sonra alışveriş yapıyorum. (iş, sonra) => İşten sonra alışveriş yapıyorum. = После работы я делаю покупки.
    Kafe sabah açılıyor, öğlen kapanıyor. (kadar) => Kafe öğleye kadar açık. // Kafe sabahtan öğleye kadar açık. // Kafe öğlene kadar açık. = Кафе открыто до полудня.
    Maç bir buçukta başlıyor, üçte bitiyor. (sürmek) => Maç bir buçuk saat sürüyor. = Матч длится полтора часа.`]]}],
  t14: [{a: [[`Скажите, когда это или как часто`, `
    cuma, эта => bu cuma // bu cuma günü = в эту пятницу
    salı, akşam => salı akşamı = во вторник вечером
    pazar, sabah => pazar sabahı = в воскресенье утром
    cumartesi, gece => cumartesi gecesi = в субботу ночью
    perşembe, каждый => her perşembe // perşembeleri // her perşembe günü = каждый четверг
    pazartesi, по этим дням => pazartesileri // pazartesi günleri // her pazartesi = по понедельникам
    çarşamba, по этим дням => çarşambaları // çarşamba günleri // her çarşamba = по средам
    hafta sonu, по этим дням => hafta sonları // her hafta sonu = по выходным
    salı, cuma, от и до => salıdan cumaya kadar = со вторника до пятницы
    pazar, çarşamba, от и до => pazardan çarşambaya kadar = с воскресенья до среды
    cumartesi, до какого дня => cumartesiye kadar = до субботы
    perşembe, после => perşembeden sonra = после четверга
    çarşamba, раньше => çarşambadan önce = раньше среды
    hafta, эта => bu hafta = на этой неделе
    hafta, следующая => gelecek hafta // haftaya = на следующей неделе
    cuma, следующая => gelecek cuma // gelecek cuma günü // haftaya cuma = в следующую пятницу
    hafta, 2 gün => haftada iki gün = два дня в неделю
    hafta, 1 kez => haftada bir kez // haftada bir = раз в неделю
    ay, 3 kez => ayda üç kez = три раза в месяц
    gün, 2 kez => günde iki kez = два раза в день
    pazartesi, до какого дня => pazartesiye kadar = до понедельника`]],
    b: [[``, `
    {Salı günü|Salıda|Salı günde:salı} toplantımız var. = Во вторник у нас совещание. // Salı toplantımız var.
    Cuma {akşamı|akşamda|akşamın:akşam} sinemaya gidelim mi? = Сходим в пятницу вечером в кино?
    Ben {cumartesileri|cumartesiler|cumartesilerde:cumartesi} geç kalkıyorum. = По субботам я встаю поздно. // Cumartesi günleri geç kalkıyorum. // Her cumartesi geç kalkıyorum.
    {Pazartesiden|Pazartesiye|Pazartesi:pazartesi} cumaya kadar çalışıyoruz. = Мы работаем с понедельника до пятницы.
    Bugün {günlerden|günler|günlerde:günler} perşembe. = Сегодня четверг. // Bugün perşembe.
    Haftada üç {gün|günler|günde:день} Türkçe dersim var. = Три дня в неделю у меня урок турецкого.
    {Haftada|Haftaları|Haftayı:hafta} iki kez annemi arıyorum. = Два раза в неделю я звоню маме. // Annemi haftada iki kez arıyorum. // Haftada iki kez anneme telefon ediyorum. // Anneme haftada iki kez telefon ediyorum.
    Her {pazar|pazarlar|pazarları:воскресенье} babaanneme gidiyoruz. = Каждое воскресенье мы ездим к моей бабушке, папиной маме. // Pazarları babaanneme gidiyoruz. // Her pazar günü babaanneme gidiyoruz. // Pazar günleri babaanneme gidiyoruz.
    Gelecek {hafta|haftada|haftalar:неделя} yeni işe başlıyorum. = На следующей неделе я начинаю новую работу. // Haftaya yeni işe başlıyorum. // Gelecek hafta yeni işime başlıyorum. // Haftaya yeni işime başlıyorum.
    {Çarşambaya|Çarşambada|Çarşambayı:çarşamba} kadar vaktimiz var. = У нас есть время до среды. // Çarşamba gününe kadar vaktimiz var. // Çarşambaya kadar zamanımız var.
    Siz {ne zaman|nerede|nasıl:когда} geliyorsunuz? Perşembe günü mü? = Когда вы приезжаете? В четверг?
    Pazar {sabahı|sabahta|sabahın:sabah} kahvaltıya bize geliyor musunuz? = Вы придёте к нам в воскресенье утром на завтрак? // Pazar sabahı bize kahvaltıya geliyor musunuz?
    Müze pazartesi {günleri|günler|günlerde:gün} kapalı. = По понедельникам музей закрыт. // Müze pazartesileri kapalı. // Müze her pazartesi kapalı. // Pazartesi günleri müze kapalı. // Pazartesileri müze kapalı.
    Bu {cuma|cumada|cumalar:пятница} boş musun? = Ты свободна в эту пятницу? // Bu cuma günü boş musun? // Bu cuma müsait misin?
    {Cumadan|Cumayı|Cumada:cuma} sonra tatil başlıyor. = После пятницы начинается отпуск.
    Hafta {sonu|sonda|sonuna:son} denizde yüzelim. = Давай в выходные поплаваем в море.
    Elif {hafta içi|haftada içi|haftanın iç:будни} erken yatıyor. = В будни Элиф ложится рано. // Hafta içi Elif erken yatıyor.
    {Perşembeye|Perşembeyi|Perşembede:perşembe} randevu almak istiyorum. = Я хочу записаться на приём на четверг. // Perşembe günü için randevu almak istiyorum. // Perşembe için randevu almak istiyorum.
    Ayda {bir|ilk|birde:один} kez tiyatroya gidiyoruz. = Раз в месяц мы ходим в театр. // Ayda bir tiyatroya gidiyoruz. // Tiyatroya ayda bir kez gidiyoruz.
    Cumartesi {gecesi|gecede|geceyi:gece} otelde bir konser var. = В субботу ночью в отеле концерт. // Cumartesi gecesi otelde konser var.
    Hangi {gün|günü|günün:день} buluşalım? = В какой день встретимся?
    {Akşamları|Akşamlar|Akşamlara:akşam} televizyon izlemiyorum. = По вечерам я не смотрю телевизор.`]],
    c: [[``, `
    Bugün salı mı? = Сегодня вторник?
    Perşembe günü evdeyim. = В четверг я дома. // Perşembe evdeyim.
    Ne zaman boşsun? = Когда ты свободна? // Ne zaman müsaitsin?
    Bu hafta vaktim yok. = На этой неделе у меня нет времени. // Bu hafta hiç vaktim yok.
    Haftada beş gün çalışıyorum. = Я работаю пять дней в неделю.
    Cumaları işten erken çıkıyorum. = По пятницам я рано ухожу с работы. // Cuma günleri işten erken çıkıyorum. // Her cuma işten erken çıkıyorum.
    Gelecek hafta misafirimiz var. = На следующей неделе у нас гости. // Gelecek hafta misafirlerimiz var. // Haftaya misafirimiz var. // Haftaya misafirlerimiz var.
    Pazar sabahı geç kalkalım. = Давай в воскресенье утром встанем поздно.
    Çarşamba akşamı konsere gidelim. = Давай пойдём на концерт в среду вечером. // Konsere çarşamba akşamı gidelim.
    Banka cumartesileri kapalı. = По субботам банк закрыт. // Cumartesileri banka kapalı. // Banka cumartesi günleri kapalı. // Cumartesi günleri banka kapalı. // Banka her cumartesi kapalı.
    Bu cumartesi planın var mı? = У тебя есть планы на эту субботу? // Bu cumartesi bir planın var mı? // Bu cumartesi için planın var mı? // Bu cumartesi planların var mı?
    Hafta sonu ne yapıyorsunuz? = Что вы делаете в выходные?
    Her pazartesi Türkçe dersim var. = Каждый понедельник у меня урок турецкого. // Pazartesileri Türkçe dersim var. // Pazartesi günleri Türkçe dersim var. // Her pazartesi günü Türkçe dersim var.
    Salıya kadar oteldeyiz. = До вторника мы в отеле. // Salı gününe kadar oteldeyiz.
    Haftada bir kez babamı ziyaret ediyorum. = Раз в неделю я навещаю папу. // Haftada bir babamı ziyaret ediyorum. // Babamı haftada bir kez ziyaret ediyorum. // Babamı haftada bir ziyaret ediyorum.
    Pazartesiden çarşambaya kadar Bursa'dayız. = С понедельника до среды мы в Бурсе.
    Perşembeden sonra boşum. = После четверга я свободна. // Perşembe gününden sonra boşum. // Perşembeden sonra müsaitim.
    Bugün pazar, neden çalışıyorsun? = Сегодня воскресенье, почему ты работаешь? // Bugün günlerden pazar, neden çalışıyorsun?
    Hafta içi spor yapmak için vaktim yok. = В будни у меня нет времени заниматься спортом. // Hafta içi spora vaktim yok.
    Kız kardeşim her ay İstanbul'a geliyor. = Моя младшая сестра каждый месяц приезжает в Стамбул. // Kardeşim her ay İstanbul'a geliyor.
    Salı günü ofiste değil, evde çalışıyorum. = Во вторник я работаю не в офисе, а дома. // Salı ofiste değil, evde çalışıyorum.
    Cuma akşamı saat yedide buluşalım mı? = Встретимся в пятницу вечером в семь? // Cuma akşamı yedide buluşalım mı?`]],
    d: [[`Ответьте на вопрос полной фразой. Подсказка для ответа в скобках`, `
    Ne zaman dönüyorsun? (cuma) => Cuma günü dönüyorum. // Cuma dönüyorum. = Я возвращаюсь в пятницу.
    Haftada kaç gün çalışıyorsunuz? (dört) => Haftada dört gün çalışıyorum. // Haftada dört gün çalışıyoruz. // Dört gün çalışıyorum. = Я работаю четыре дня в неделю.
    Bugün günlerden ne? (çarşamba) => Bugün çarşamba. // Bugün günlerden çarşamba. = Сегодня среда.
    Ne zamana kadar buradasınız? (perşembe) => Perşembeye kadar buradayız. // Perşembeye kadar buradayım. // Perşembe gününe kadar buradayız. = Мы здесь до четверга.
    Tatiliniz ne zaman başlıyor? (gelecek salı) => Tatilimiz gelecek salı başlıyor. // Gelecek salı başlıyor. // Tatilim gelecek salı başlıyor. = Наш отпуск начинается в следующий вторник.
    Hangi günler spor yapıyorsun? (salı, cuma) => Salı ve cuma günleri spor yapıyorum. // Salıları ve cumaları spor yapıyorum. = Я занимаюсь спортом по вторникам и пятницам.
    Hangi günler çalışıyorsun? (pazartesi, cuma, от и до) => Pazartesiden cumaya kadar çalışıyorum. = Я работаю с понедельника до пятницы.
    Konser ne zaman? (cumartesi, akşam) => Konser cumartesi akşamı. // Cumartesi akşamı. = Концерт в субботу вечером.
    Babaannene ne zaman gidiyorsun? (pazar, sabah) => Babaanneme pazar sabahı gidiyorum. // Pazar sabahı gidiyorum. // Pazar sabahı babaanneme gidiyorum. = Я еду к бабушке в воскресенье утром.
    Sinemaya sık sık gidiyor musunuz? (hayır, ay, bir kez) => Hayır, ayda bir kez gidiyoruz. // Hayır, ayda bir gidiyoruz. // Hayır, ayda bir kez gidiyorum. // Hayır, sinemaya ayda bir kez gidiyoruz. = Нет, мы ходим раз в месяц.
    Randevun pazartesi mi? (hayır, bir gün sonra) => Hayır, randevum salı günü. // Hayır, salı günü. // Hayır, salı. = Нет, приём у меня во вторник.
    Toplantı perşembe mi? (hayır, bir gün önce) => Hayır, toplantı çarşamba günü. // Hayır, çarşamba günü. // Hayır, çarşamba. = Нет, совещание в среду.
    Misafirler ne zaman gidiyor? (çarşamba, после) => Misafirler çarşambadan sonra gidiyor. // Misafirler çarşambadan sonra gidiyorlar. // Çarşambadan sonra gidiyorlar. = Гости уезжают после среды.
    Eczane pazarları açık mı? (hayır) => Hayır, eczane pazarları kapalı. // Hayır, pazarları kapalı. // Hayır, pazarları açık değil. // Hayır, eczane pazarları açık değil. = Нет, по воскресеньям аптека закрыта.
    Kursunuz hangi gün? (her çarşamba, akşam) => Kursumuz her çarşamba akşamı. // Her çarşamba akşamı. // Kursum her çarşamba akşamı. = Наши курсы каждую среду вечером.`]]}, {a: [[`Скажите, в каком это месяце`, `
    ocak => ocakta // ocak ayında = в январе
    şubat => şubatta // şubat ayında = в феврале
    mart => martta // mart ayında = в марте
    nisan => nisanda // nisan ayında = в апреле
    haziran => haziranda // haziran ayında = в июне
    temmuz => temmuzda // temmuz ayında = в июле
    ağustos => ağustosta // ağustos ayında = в августе
    eylül => eylülde // eylül ayında = в сентябре
    ekim => ekimde // ekim ayında = в октябре
    kasım => kasımda // kasım ayında = в ноябре
    aralık => aralıkta // aralık ayında = в декабре`], [`Скажите, когда это: время года, год, праздник`, `
    yaz => yazın = летом
    kış => kışın = зимой
    ilkbahar => ilkbaharda = весной
    sonbahar => sonbaharda = осенью
    2030 => iki bin otuzda // iki bin otuz yılında = в две тысячи тридцатом году
    1995 => bin dokuz yüz doksan beşte // bin dokuz yüz doksan beş yılında = в тысяча девятьсот девяносто пятом году
    haziran, eylül, от и до => hazirandan eylüle kadar = с июня до сентября
    yılbaşı => yılbaşında = на Новый год`], [`Скажите, какого это числа`, `
    3 Nisan => üç Nisan'da = третьего апреля
    10 Kasım => on Kasım'da = десятого ноября
    21 Mart => yirmi bir Mart'ta = двадцать первого марта
    8 Ağustos => sekiz Ağustos'ta = восьмого августа
    ayın 4 => ayın dördünde = четвёртого числа
    ayın 20 => ayın yirmisinde = двадцатого числа`]],
    b: [[``, `
    Doğum günüm {şubatta|şubatda|şubata:şubat}. = Мой день рождения в феврале. // Doğum günüm şubat ayında.
    Düğünümüz on iki {Haziran'da|Haziran'ta|Haziran'a:Haziran}. = Наша свадьба двенадцатого июня.
    Biz {kışın|kışta|kışı:kış} çok çay içiyoruz. = Зимой мы пьём много чая.
    {Sonbaharda|Sonbaharta|Sonbahara:sonbahar} İstanbul çok güzel. = Осенью Стамбул очень красивый. // İstanbul sonbaharda çok güzel.
    Ayın {kaçında|kaçta|kaçıda:kaç} geliyorsunuz? = Какого числа вы приезжаете?
    Bugün ayın {onu|on|onuncu:on}. = Сегодня десятое число.
    Temmuz {ayında|ayda|ayıda:ay} otel dolu. = В июле отель полон. // Temmuzda otel dolu. // Otel temmuzda dolu. // Otel temmuz ayında dolu.
    Yeni kurs {ekimde|ekimte|ekimi:ekim} başlıyor. = Новые курсы начинаются в октябре.
    Yirmi üç {Nisan'da|Nisan'ta|Nisan'a:Nisan} okullar kapalı. = Двадцать третьего апреля школы закрыты.
    {Martta|Martda|Marta:mart} bahçede çiçekler var. = В марте в саду есть цветы. // Martta bahçede çiçek var. // Mart ayında bahçede çiçekler var.
    {Mayıstan|Mayısa|Mayısta:mayıs} ağustosa kadar burada çok turist var. = С мая до августа здесь много туристов.
    Yeni otel iki bin yirmi {sekizde|sekize|sekizi:sekiz} açılıyor. = Новый отель открывается в две тысячи двадцать восьмом году.
    Biz {yazın|yazda|yazı:yaz} her akşam terasta oturuyoruz. = Летом мы каждый вечер сидим на террасе.
    {Yılbaşında|Yılbaşıda|Yılbaşının:yılbaşı} nereye gidiyorsunuz? = Куда вы едете на Новый год?
    Kurban {Bayramı|Bayramın|Bayram:bayram} dört gün sürüyor. = Курбан-байрам длится четыре дня.
    Tatilim ayın {yirmisinde|yirmide|yirminci:yirmi} başlıyor. = Мой отпуск начинается двадцатого числа.
    Bu {yıl|yılda|yılı:год} dağda dinlenmek istiyoruz. = В этом году мы хотим отдохнуть в горах. // Bu sene dağda dinlenmek istiyoruz.
    {Aralıkta|Aralıkda|Aralığı:aralık} biletler çok ucuz. = В декабре билеты очень дешёвые.
    Bugün {dokuz|dokuzuncu|dokuzda:9} Kasım. = Сегодня девятое ноября.
    Hangi {ayda|ayı|ayın:ay} tatile gidiyorsunuz? = В каком месяце вы едете в отпуск?
    {Ağustosta|Ağustosda|Ağustosu:ağustos} Antalya çok sıcak. = В августе в Анталье очень жарко. // Antalya ağustosta çok sıcak.
    Okul on beş {Eylül'de|Eylül'da|Eylül'ü:Eylül} açılıyor. = Школа открывается пятнадцатого сентября.`]],
    c: [[``, `
    Bugün on Aralık. = Сегодня десятое декабря.
    Kışın dağa gidiyoruz. = Зимой мы ездим в горы. // Kışın dağlara gidiyoruz.
    Doğum günün hangi ayda? = В каком месяце у тебя день рождения?
    Bu kış tatile gitmiyoruz. = Этой зимой мы не едем в отпуск.
    Uçağımız üç Mayıs'ta. = Наш самолёт третьего мая.
    Ayın kaçında dönüyorsun? = Какого числа ты возвращаешься?
    Ekimde boş odamız var. = В октябре у нас есть свободная комната. // Ekim ayında boş odamız var.
    İlkbaharda parkta yürümek çok güzel. = Весной очень приятно гулять в парке. // İlkbaharda parkta dolaşmak çok güzel. // İlkbaharda parkta gezmek çok güzel.
    Kızımın doğum günü yirmi Şubat'ta. = День рождения моей дочери двадцатого февраля. // Kızımın doğum günü yirmi Şubat.
    Ayın beşinde maaş alıyorum. = Пятого числа я получаю зарплату. // Maaşımı ayın beşinde alıyorum. // Ayın beşinde maaşımı alıyorum.
    Temmuzdan eylüle kadar tatildeyim. = С июля до сентября я в отпуске. // Temmuzdan eylüle kadar izindeyim. // Temmuzdan eylüle kadar izinliyim.
    Çocuk Bayramı her yıl yirmi üç Nisan'da. = Детский праздник каждый год двадцать третьего апреля. // Her yıl yirmi üç Nisan'da Çocuk Bayramı var. // Çocuk Bayramı her yıl yirmi üç Nisan.
    Şubatta dağda çok kar var. = В феврале в горах много снега. // Dağda şubatta çok kar var. // Şubat ayında dağda çok kar var. // Şubatta dağlarda çok kar var.
    Bayramda dedemizin elini öpüyoruz. = В праздник мы целуем руку нашему дедушке. // Bayramda dedemin elini öpüyoruz.
    Yılbaşı gecesi arkadaşlarımla dans ediyorum. = В новогоднюю ночь я танцую с друзьями. // Yılbaşı gecesinde arkadaşlarımla dans ediyorum.
    Otelimiz mayısta açılıyor, kasımda kapanıyor. = Наш отель открывается в мае, а закрывается в ноябре. // Otelimiz mayısta açılıyor ve kasımda kapanıyor. // Otelimiz mayıs ayında açılıyor, kasım ayında kapanıyor.
    Kursumuz on beş Ocak'ta bitiyor. = Наши курсы заканчиваются пятнадцатого января. // Kurslarımız on beş Ocak'ta bitiyor.
    Cumhuriyet Bayramı'nda okullar kapalı. = В День Республики школы закрыты. // Okullar Cumhuriyet Bayramı'nda kapalı.
    İki bin otuzda yeni köprü açılıyor. = В две тысячи тридцатом году открывается новый мост. // Yeni köprü iki bin otuzda açılıyor. // İki bin otuz yılında yeni köprü açılıyor.
    Eşimle her yıl haziranda buraya geliyoruz. = Мы с мужем каждый год в июне приезжаем сюда. // Kocamla her yıl haziranda buraya geliyoruz. // Eşimle her haziran buraya geliyoruz. // Eşimle buraya her yıl haziranda geliyoruz.
    Sonbaharı çok seviyorum, çünkü sakin bir mevsim. = Я очень люблю осень, потому что это спокойное время года.
    Yazın İstanbul çok sıcak, bu yüzden köyde kalıyoruz. = Летом в Стамбуле очень жарко, поэтому мы живём в деревне. // İstanbul yazın çok sıcak, bu yüzden köyde kalıyoruz. // Yazın İstanbul çok sıcak, bu yüzden köyde yaşıyoruz. // Yazın İstanbul çok sıcak, bu nedenle köyde kalıyoruz.`]],
    d: [[`Ответьте на вопрос полной фразой. Дата, месяц или время года в скобках, числа пишите словами`, `
    Doğum gününüz ne zaman? (3 Mart) => Doğum günüm üç Mart'ta. // Doğum günüm üç Mart. // Üç Mart'ta. // Üç Mart. = Мой день рождения третьего марта.
    Bugün ayın kaçı? (18) => Bugün ayın on sekizi. // Ayın on sekizi. // On sekizi. = Сегодня восемнадцатое число.
    Okullar ne zaman kapanıyor? (haziran) => Okullar haziranda kapanıyor. // Haziranda kapanıyor. // Okullar haziran ayında kapanıyor. // Haziranda. = Школы закрываются в июне.
    Burada ne zaman çok turist var? (yaz) => Burada yazın çok turist var. // Yazın çok turist var. // Yazın burada çok turist var. // Yazın. = Здесь летом много туристов.
    Ayın kaçında geliyorsun? (7) => Ayın yedisinde geliyorum. // Yedisinde geliyorum. // Ayın yedisinde. = Я приеду седьмого числа.
    Kurs hangi ayda başlıyor? (ekim) => Kurs ekimde başlıyor. // Kurs ekim ayında başlıyor. // Ekimde başlıyor. // Ekimde. = Курсы начинаются в октябре.
    Kardeşinin düğünü ne zaman? (14 Ağustos) => Kardeşimin düğünü on dört Ağustos'ta. // Düğün on dört Ağustos'ta. // Düğünü on dört Ağustos'ta. // On dört Ağustos'ta. = Свадьба моего брата четырнадцатого августа.
    Otel ne zaman dolu? (temmuz, eylül, от и до) => Otel temmuzdan eylüle kadar dolu. // Temmuzdan eylüle kadar dolu. = Отель полон с июля до сентября.
    Dağa ne zaman gidiyorsun? (kış) => Dağa kışın gidiyorum. // Kışın gidiyorum. // Kışın dağa gidiyorum. // Kışın. = Я езжу в горы зимой.
    Tatiliniz ne zaman? (şubat) => Tatilimiz şubatta. // Tatilim şubatta. // Şubatta. // Tatilimiz şubat ayında. = Наш отпуск в феврале.
    Toplantı ayın kaçında? (30) => Toplantı ayın otuzunda. // Ayın otuzunda. = Совещание тридцатого числа.
    Yeni müze hangi yılda açılıyor? (2029) => Yeni müze iki bin yirmi dokuzda açılıyor. // İki bin yirmi dokuzda açılıyor. // Yeni müze iki bin yirmi dokuz yılında açılıyor. // İki bin yirmi dokuzda. = Новый музей открывается в две тысячи двадцать девятом году.
    Uçağınız ne zaman? (1 Eylül) => Uçağımız bir Eylül'de. // Uçağım bir Eylül'de. // Bir Eylül'de. = Наш самолёт первого сентября.
    Bahçede ne zaman çiçek var? (ilkbahar) => Bahçede ilkbaharda çiçek var. // İlkbaharda bahçede çiçek var. // İlkbaharda çiçek var. // İlkbaharda. = В саду цветы весной.
    Çocuk Bayramı hangi ayda? (nisan) => Çocuk Bayramı nisanda. // Çocuk Bayramı nisan ayında. // Nisanda. // Nisan ayında. = Детский праздник в апреле.`]]}, {a: [[`Поставьте глагол в будущее время. «Не» значит отрицание, «вопрос» значит вопрос`, `
    dönmek, ben => döneceğim = я вернусь
    uyumak, ben => uyuyacağım = я буду спать
    içmek, sen => içeceksin = ты будешь пить
    yemek, sen => yiyeceksin = ты будешь есть
    okumak, o => okuyacak = он будет читать
    anlatmak, o => anlatacak = она расскажет
    yürümek, biz => yürüyeceğiz = мы пойдём пешком
    gitmek, biz => gideceğiz = мы поедем
    beklemek, siz => bekleyeceksiniz = вы будете ждать
    taşınmak, siz => taşınacaksınız = вы переедете
    yardım etmek, onlar => yardım edecekler // yardım edecek = они помогут
    almak, ben, не => almayacağım = я не куплю
    yemek, ben, не => yemeyeceğim = я не буду есть
    gelmek, sen, не => gelmeyeceksin = ты не придёшь
    başlamak, o, не => başlamayacak = он не начнётся
    unutmak, biz, не => unutmayacağız = мы не забудем
    sormak, siz, не => sormayacaksınız = вы не спросите
    görmek, onlar, не => görmeyecekler // görmeyecek = они не увидят
    kalmak, sen, вопрос => kalacak mısın = ты останешься?
    olmak, o, вопрос => olacak mı = он будет?
    binmek, biz, вопрос => binecek miyiz = мы сядем?
    evlenmek, siz, вопрос => evlenecek misiniz = вы поженитесь?
    aramak, onlar, вопрос => arayacaklar mı // arayacak mı = они позвонят?
    konuşmak, ben, вопрос => konuşacak mıyım = я буду говорить?`]],
    b: [[``, `
    Ben yarın sabah erken {kalkacağım|kalkacakım|kalkacağız:kalkmak}. = Завтра утром я встану рано.
    Biz gelecek ay İzmir'e {taşınacağız|taşınacakız|taşınacaklar:taşınmak}. = В следующем месяце мы переедем в Измир.
    Sen bu akşam evde {olacak mısın|olacaksın mı|olacak mı:olmak}? = Ты будешь дома сегодня вечером?
    Onlar düğüne {gelmeyecekler|gelmiyecekler|değil gelecekler:gelmek}. = Они не придут на свадьбу. // Onlar düğüne gelmeyecek. // Düğüne gelmeyecekler. // Düğüne gelmeyecek.
    Siz nerede {kalacaksınız|kalacaksın|kalacağınız:kalmak}? = Где вы остановитесь?
    Ben bu akşam hiçbir şey {yemeyeceğim|yemeceğim|yemeyecekim:yemek}. = Сегодня вечером я ничего не буду есть.
    Çocuklar bahçede {oynayacak|oynıyacak|oynacak:oynamak}. = Дети будут играть в саду. // Çocuklar bahçede oynayacaklar.
    Hafta sonu hava {sıcak olacak|sıcakacak|sıcak var:sıcak}. = В выходные будет жарко.
    Cuma günü dersimiz {olmayacak|yok olacak|değil olacak:yok}. = В пятницу у нас не будет урока. // Cuma dersimiz olmayacak.
    Murat seni havalimanında {bekleyecek|beklecek|bekliyecek:beklemek}. = Мурат будет ждать тебя в аэропорту. // Murat havalimanında seni bekleyecek.
    Ben sana {yardım edeceğim|yardım eteceğim|yardım edecekim:yardım etmek}, merak etme. = Я тебе помогу, не волнуйся.
    Biz arabayla değil, trenle {gideceğiz|giteceğiz|gidecekiz:gitmek}. = Мы поедем не на машине, а на поезде.
    Siz yılbaşını nerede {kutlayacaksınız|kutlacaksınız|kutlayacağınız:kutlamak}? = Где вы будете праздновать Новый год?
    Ben o filmi {izlemeyeceğim|izlemiyeceğim|izlemeyecekim:izlemek}, çünkü korkuyorum. = Я не буду смотреть тот фильм, потому что боюсь.
    Siz ne zaman karar {vereceksiniz|verecekiniz|vereceksin:vermek}? = Когда вы примете решение?
    Kuzenlerim bizde {kalacaklar mı|kalacak mılar|kalacaklar mi:kalmak}? = Мои двоюродные братья останутся у нас? // Kuzenlerim bizde kalacak mı?
    Biz bu gece hiç {uyumayacağız|uyumıyacağız|uyumayacakız:uyumak}! = Этой ночью мы совсем не будем спать!
    Bavulunu kim {hazırlayacak|hazırlacak|hazırlayacaksın:hazırlamak}? = Кто соберёт твой чемодан?
    Biz biraz sonra yemek {yiyeceğiz|yeyeceğiz|yeceğiz:yemek}, oturun! = Скоро мы будем есть, садитесь!
    Sen o kitabı bana {verecek misin|vereceksin mi|verecek musun:vermek}? = Ты дашь мне ту книгу? // Bana o kitabı verecek misin?
    Gelecek yıl kızım beş yaşında {olacak|var olacak|olucak:olmak}. = В следующем году моей дочери исполнится пять лет. // Kızım gelecek yıl beş yaşında olacak.
    Biz yarın geç {kalmayacağız|kalmıyacağız|kalmayacakız:kalmak}. = Завтра мы не опоздаем.`]],
    c: [[``, `
    Seni arayacağım. = Я тебе позвоню. // Sana telefon edeceğim.
    Yarın evde olacağım. = Завтра я буду дома.
    Cuma günü döneceğiz. = Мы вернёмся в пятницу. // Cuma döneceğiz.
    Nerede buluşacağız? = Где мы встретимся?
    Bu akşam ne yapacaksınız? = Что вы будете делать сегодня вечером?
    Kahve içecek misiniz? = Вы будете пить кофе?
    Sen gelmeyecek misin? = Ты не придёшь?
    Bu ceketi almayacağım. = Я не буду покупать этот пиджак. // Bu ceketi satın almayacağım.
    Yazın Türkiye'ye gideceğim. = Летом я поеду в Турцию. // Türkiye'ye yazın gideceğim.
    Bavulları kim getirecek? = Кто принесёт чемоданы?
    Toplantı ne zaman bitecek? = Когда закончится совещание? // Toplantı saat kaçta bitecek?
    Gelecek yıl evlenecekler. = Они поженятся в следующем году. // Onlar gelecek yıl evlenecek. // Onlar gelecek yıl evlenecekler.
    Rehber bizi otelde bekleyecek. = Гид будет ждать нас в отеле. // Rehber otelde bizi bekleyecek.
    Sana yalan söylemeyeceğim. = Я не буду тебе врать.
    Arkadaşım için bir pasta yapacağım. = Я испеку торт для подруги. // Arkadaşıma bir pasta yapacağım. // Arkadaşım için pasta yapacağım. // Arkadaşıma pasta yapacağım.
    Öğleden sonra boş olacak mısın? = Ты будешь свободна после обеда? // Öğleden sonra müsait olacak mısın?
    Taksiyle gitmeyeceğiz, yürüyeceğiz. = Мы не поедем на такси, мы пойдём пешком.
    Akşam yemeğinden sonra ne içeceksin? = Что ты будешь пить после ужина?
    On Mayıs'ta yeni işe başlayacağım. = Десятого мая я начну новую работу. // On Mayıs'ta yeni işime başlayacağım. // Yeni işe on Mayıs'ta başlayacağım.
    Yarın sözlüğümü mutlaka getireceğim. = Завтра я обязательно принесу свой словарь. // Yarın mutlaka sözlüğümü getireceğim. // Mutlaka yarın sözlüğümü getireceğim. // Sözlüğümü yarın mutlaka getireceğim.
    Umarım odamız deniz manzaralı olacak. = Надеюсь, наш номер будет с видом на море.
    Kocam bu yıl tatile çıkmayacak, çünkü çok işi var. = Мой муж в этом году не пойдёт в отпуск, потому что у него много работы. // Eşim bu yıl tatile çıkmayacak, çünkü çok işi var. // Bu yıl kocam tatile çıkmayacak, çünkü çok işi var. // Bu yıl eşim tatile çıkmayacak, çünkü çok işi var.`]],
    d: [[`Скажите о том же в будущем времени. Когда это будет, указано в скобках`, `
    Bugün ofisteyiz. (yarın) => Yarın ofiste olacağız. = Завтра мы будем в офисе.
    Şimdi vaktim var. (akşam) => Akşam vaktim olacak. = Вечером у меня будет время.
    Bu hafta sınavımız yok. (gelecek hafta) => Gelecek hafta sınavımız olmayacak. = На следующей неделе у нас не будет экзамена.
    Bugün hava kötü. (yarın) => Yarın hava kötü olacak. = Завтра погода будет плохая.
    Bugün metroya biniyorum. (yarın) => Yarın metroya bineceğim. = Завтра я поеду на метро.
    Şimdi ne yiyorsunuz? (akşam) => Akşam ne yiyeceksiniz? = Что вы будете есть вечером?
    Bugün çalışmıyorum. (pazar günü) => Pazar günü çalışmayacağım. = В воскресенье я не буду работать.
    Şimdi müzik dinliyor musun? (akşam) => Akşam müzik dinleyecek misin? = Ты будешь слушать музыку вечером?
    Bebek şimdi uyuyor. (on dakika sonra) => Bebek on dakika sonra uyuyacak. // On dakika sonra bebek uyuyacak. = Малыш будет спать через десять минут.
    Elif bugün bize geliyor mu? (cumartesi günü) => Elif cumartesi günü bize gelecek mi? // Cumartesi günü Elif bize gelecek mi? = Элиф придёт к нам в субботу?
    Bugün yemek yapmıyoruz. (yarın) => Yarın yemek yapmayacağız. = Завтра мы не будем готовить.
    Şimdi neredesin? (hafta sonu) => Hafta sonu nerede olacaksın? = Где ты будешь в выходные?
    Kocam bugün evi temizliyor. (yarın) => Kocam yarın evi temizleyecek. // Yarın kocam evi temizleyecek. = Завтра мой муж уберёт дом.
    Otobüs şimdi geliyor mu? (beş dakika sonra) => Otobüs beş dakika sonra gelecek mi? // Beş dakika sonra otobüs gelecek mi? = Автобус придёт через пять минут?
    Bu yaz seyahat etmiyorsun. (gelecek yaz) => Gelecek yaz seyahat etmeyeceksin. = Следующим летом ты не будешь путешествовать.
    Onlar bugün bizi aramıyorlar. (yarın) => Onlar yarın bizi aramayacaklar. // Yarın bizi aramayacaklar. // Yarın bizi aramayacak. = Завтра они нам не позвонят.`]]}],
  t15: [{a: [[`Поставьте глагол в прошедшее время в нужном лице`, `
    başlamak, ben => başladım = я начала
    yürümek, biz => yürüdük = мы шли пешком
    kaybetmek, sen => kaybettin = ты потерял
    düşmek, o => düştü = он упал
    satmak, onlar => sattılar // sattı = они продали
    unutmak, ben => unuttum = я забыла
    kazanmak, siz => kazandınız = вы выиграли
    bitirmek, biz => bitirdik = мы закончили
    doğmak, sen => doğdun = ты родился
    ölmek, o => öldü = он умер
    koşmak, ben => koştum = я бежала
    seyretmek, siz => seyrettiniz = вы смотрели
    dönmek, onlar => döndüler // döndü = они вернулись
    binmek, sen => bindin = ты сел (в автобус)
    çıkmak, biz => çıktık = мы вышли
    öpmek, ben => öptüm = я поцеловала
    gitmek, siz => gittiniz = вы ушли
    yemek, onlar => yediler // yedi = они поели
    açmak, sen => açtın = ты открыл
    sormak, ben => sordum = я спросила
    bulmak, siz => buldunuz = вы нашли
    kesmek, o => kesti = он отрезал
    evlenmek, biz => evlendik = мы поженились
    öğrenmek, sen => öğrendin = ты узнал
    tanışmak, onlar => tanıştılar // tanıştı = они познакомились
    yazmak, siz => yazdınız = вы написали`]],
    b: [[``, `
    Biz dün akşam Kadıköy'den vapurla {döndük|döndik|döndüm:dönmek}. = Вчера вечером мы вернулись из Кадыкёя на пароме. // Dün akşam vapurla Kadıköy'den döndük // Dün akşam vapurla Kadıköy'den geldik // Dün akşam Kadıköy'den vapurla geldik
    Ben evin anahtarını ofiste {unuttum|unutdum|unuttuk:unutmak}. = Я забыла ключ от дома в офисе. // Ben ev anahtarını ofiste unuttum. // Ben evimin anahtarını ofiste unuttum. // Ofiste evin anahtarını unuttum.
    Sen bu çantayı nereden {aldın|aldun|aldım:almak}? = Где ты купил эту сумку?
    Murat geçen ay yeni bir işe {başladı|başladu|başlatı:başlamak}. = В прошлом месяце Мурат вышел на новую работу. // Geçen ay Murat yeni bir işe başladı
    Kızım üniversiteyi iki yıl önce {bitirdi|bitirti|bitirdu:bitirmek}. = Моя дочь окончила университет два года назад. // Kızım üniversiteyi iki sene önce bitirdi // Kızım iki yıl önce üniversiteyi bitirdi // Kızım iki sene önce üniversiteyi bitirdi // İki yıl önce kızım üniversiteyi bitirdi
    Siz Ankara'dan buraya kaç saatte {geldiniz|geldik|geldınız:gelmek}? = За сколько часов вы доехали сюда из Анкары? // Buraya Ankara'dan kaç saatte geldiniz
    Çocuk bütün gün bahçede {koştu|koşdu|koştı:koşmak}. = Ребёнок весь день бегал в саду. // Bütün gün çocuk bahçede koştu. // Çocuk bahçede bütün gün koştu.
    Oğlum bisikletten {düştü|düşdü|düşti:düşmek}, ben çok korktum. = Мой сын упал с велосипеда, я очень испугалась.
    Biz geçen cumartesi çarşıda üç saat {dolaştık|dolaşdık|dolaştuk:dolaşmak}. = В прошлую субботу мы три часа бродили по рынку. // Geçen cumartesi çarşıda üç saat gezdik // Geçen cumartesi üç saat çarşıda dolaştık // Geçen cumartesi üç saat çarşıda gezdik // Geçen cumartesi üç saat çarşıyı dolaştık // Geçen cumartesi üç saat çarşıyı gezdik
    Eski evlerini {sattılar|satdılar|sattık:satmak}. = Они продали свой старый дом.
    Elif turistlere İngilizce cevap {verdi|verdı|verti:vermek}. = Элиф ответила туристам по-английски.
    Ben seni kafede yarım saat {bekledim|bekletim|bekledım:beklemek}. = Я ждала тебя в кафе полчаса. // Seni yarım saat kafede bekledim // Kafede seni yarım saat bekledim // Kafede yarım saat seni bekledim // Yarım saat seni kafede bekledim
    Dedem bu evde {doğdu|doğdı|doğtu:doğmak}. = Мой дедушка родился в этом доме.
    Sen dün gece kaç saat {uyudun|uyudum|uyudın:uyumak}? = Сколько часов ты спал прошлой ночью?
    Biz düğünde sabaha kadar dans {ettik|etdik|ettim:etmek}. = На свадьбе мы танцевали до утра. // Sabaha kadar düğünde dans ettik
    Rehber bize eski İstanbul'u {anlattı|anlatdı|anlattu:anlatmak}. = Гид рассказал нам о старом Стамбуле.
    Ben cüzdanımı metroda {kaybettim|kaybetdim|kaybettin:kaybetmek}. = Я потеряла кошелёк в метро. // Metroda cüzdanımı kaybettim
    Kadınlar Günü'nde eşim bana mor çiçekler {getirdi|getirdı|getirti:getirmek}. = На Женский день муж принёс мне фиолетовые цветы. // Kadınlar Günü'nde eşim bana mor çiçek getirdi // Kadınlar Günü'nde kocam bana mor çiçekler getirdi // Kadınlar Günü'nde kocam bana mor çiçek getirdi // Eşim Kadınlar Günü'nde bana mor çiçekler getirdi // Eşim Kadınlar Günü'nde bana mor çiçek getirdi // Kocam Kadınlar Günü'nde bana mor çiçekler getirdi // Kocam Kadınlar Günü'nde bana mor çiçek getirdi
    Futbol maçını kim {kazandı|kazantı|kazandu:kazanmak}? = Кто выиграл футбольный матч?
    Sen bu resmi kaç yaşında {yaptın|yapdın|yaptun:yapmak}? = Во сколько лет ты нарисовал эту картину?
    Paris'te tanıştılar, sonra Antalya'da {evlendiler|evlentiler|evlendilar:evlenmek}. = Они познакомились в Париже, а потом поженились в Анталье. // Paris'te tanıştılar ve sonra Antalya'da evlendiler. // Paris'te tanıştılar, daha sonra Antalya'da evlendiler.
    Biz öğlen küçük bir lokantada mercimek çorbası {içtik|içdik|içtık:içmek}. = Днём мы ели чечевичный суп в маленьком ресторанчике.
    Ben bu kelimeyi derste {öğrendim|öğrentim|öğrendım:öğrenmek}. = Это слово я узнала на уроке.
    Siz bu siyah ayakkabıları kaç liraya {aldınız|aldunuz|altınız:almak}? = За сколько лир вы купили эти чёрные туфли? // Bu siyah ayakkabıları kaça aldınız // Bu siyah ayakkabıyı kaç liraya aldınız // Bu siyah ayakkabıyı kaça aldınız`]],
    c: [[``, `
    Dün geç yattım. = Вчера я легла поздно. // Dün gece geç yattım // Dün akşam geç yattım
    Oğlumuz İzmir'de doğdu. = Наш сын родился в Измире.
    Bu sabah erken kalktık. = Сегодня утром мы рано встали. // Sabah erken kalktık
    Paramı evde unuttum. = Я забыла деньги дома. // Parayı evde unuttum
    Murat bize Türk kahvesi yaptı. = Мурат сварил нам турецкий кофе. // Murat bize Türk kahvesi pişirdi.
    Kahvaltıda simit ve peynir yedik. = На завтрак мы ели симит и сыр.
    Geçen yıl çok para kazandılar. = В прошлом году они заработали много денег. // Geçen sene çok para kazandılar.
    Annem bana güzel bir elbise aldı. = Мама купила мне красивое платье.
    Biletleri internetten aldık. = Билеты мы купили в интернете. // Biletleri internette aldık
    Öğretmen bana zor bir soru sordu. = Учитель задал мне трудный вопрос.
    Elif üniversiteyi haziranda bitirdi. = Элиф окончила университет в июне. // Elif üniversiteyi haziran ayında bitirdi // Elif haziranda üniversiteyi bitirdi
    Otobüse bindim, son durakta indim. = Я села в автобус и вышла на последней остановке. // Otobüse bindim ve son durakta indim
    Üç gün önce Moskova'dan döndüler. = Они вернулись из Москвы три дня назад. // Üç gün önce Moskova'dan geldiler // Moskova'dan üç gün önce döndüler // Moskova'dan üç gün önce geldiler
    Geçen ay bir İtalyan müşteriyle tanıştım. = В прошлом месяце я познакомилась с одним клиентом из Италии. // Geçen ay İtalyan bir müşteriyle tanıştım // Geçen ay İtalyan müşteriyle tanıştım
    Ağabeyim bu evi on yıl önce aldı. = Мой старший брат купил этот дом десять лет назад. // Abim bu evi on yıl önce aldı. // Ağabeyim bu evi on sene önce aldı // Ağabeyim on yıl önce bu evi aldı // Ağabeyim on sene önce bu evi aldı // Abim bu evi on sene önce aldı // Abim on yıl önce bu evi aldı // Abim on sene önce bu evi aldı
    Toplantı bitti, herkes ofisten çıktı. = Собрание закончилось, все вышли из офиса. // Toplantı bitti ve herkes ofisten çıktı
    Konserden sonra parkta yürüdük. = После концерта мы гуляли в парке. // Konserden sonra parkta dolaştık. // Konserden sonra parkta gezdik
    Dün işten sonra anneme telefon ettim. = Вчера после работы я позвонила маме. // Dün işten sonra annemi aradım // Dün anneme işten sonra telefon ettim
    Çok yürüdüm, bu yüzden yoruldum. = Я много ходила, поэтому устала. // Çok yürüdüm, bu nedenle yoruldum
    Öğretmenler Günü'nde öğretmenimize çiçek verdik. = В День учителя мы подарили нашей учительнице цветы. // Öğretmenler Günü'nde öğretmenimize çiçekler verdik. // Öğretmenimize Öğretmenler Günü'nde çiçek verdik // Öğretmenimize Öğretmenler Günü'nde çiçekler verdik // Öğretmenler Günü'nde öğretmenimize çiçek hediye ettik
    Müdür toplantıya yarım saat geç kaldı. = Директор опоздал на собрание на полчаса. // Müdür toplantıya yarım saat geç geldi.
    Evlilik yıl dönümümüzde eşim yemek pişirdi. = На нашу годовщину свадьбы муж приготовил ужин. // Evlilik yıl dönümümüzde eşim yemek yaptı. // Evlilik yıl dönümümüzde eşim yemek hazırladı. // Evlilik yıl dönümümüzde eşim akşam yemeği pişirdi. // Evlilik yıl dönümümüzde eşim akşam yemeği yaptı. // Evlilik yıl dönümümüzde eşim akşam yemeği hazırladı. // Evlilik yıl dönümümüzde eşim yemeği pişirdi. // Evlilik yıl dönümümüzde eşim yemeği yaptı. // Evlilik yıl dönümümüzde kocam yemek pişirdi. // Evlilik yıl dönümümüzde kocam yemek yaptı. // Evlilik yıl dönümümüzde kocam yemek hazırladı. // Evlilik yıl dönümümüzde kocam akşam yemeği pişirdi. // Evlilik yıl dönümümüzde kocam akşam yemeği yaptı. // Evlilik yıl dönümümüzde kocam akşam yemeği hazırladı.
    Balayında bir hafta deniz kenarında kaldılar. = В медовый месяц они неделю жили у моря. // Balayında deniz kenarında bir hafta kaldılar
    Geçen pazar evi temizledim ve arabayı yıkadım. = В прошлое воскресенье я убрала дом и помыла машину. // Geçen pazar evi temizledim, arabayı yıkadım // Geçen pazar evi temizledim ve arabamı yıkadım // Geçen pazar evi temizledim, arabamı yıkadım // Geçen pazar evimi temizledim ve arabamı yıkadım // Geçen pazar evimi temizledim ve arabayı yıkadım
    Kahvaltı ettik, bavulları hazırladık ve havalimanına gittik. = Мы позавтракали, собрали чемоданы и поехали в аэропорт. // Kahvaltı ettik, bavulları topladık ve havalimanına gittik. // Kahvaltı yaptık, bavulları hazırladık ve havalimanına gittik. // Kahvaltı yaptık, bavulları topladık ve havalimanına gittik. // Kahvaltı ettik, bavulları hazırladık ve havaalanına gittik // Kahvaltı ettik, bavulları topladık ve havaalanına gittik // Kahvaltı ettik, bavullarımızı hazırladık ve havalimanına gittik // Kahvaltı ettik, bavullarımızı hazırladık ve havaalanına gittik // Kahvaltı ettik, bavullarımızı topladık ve havalimanına gittik // Kahvaltı ettik, bavullarımızı topladık ve havaalanına gittik // Kahvaltı yaptık, bavulları hazırladık ve havaalanına gittik // Kahvaltı yaptık, bavulları topladık ve havaalanına gittik // Kahvaltı yaptık, bavullarımızı hazırladık ve havalimanına gittik // Kahvaltı yaptık, bavullarımızı hazırladık ve havaalanına gittik // Kahvaltı yaptık, bavullarımızı topladık ve havalimanına gittik // Kahvaltı yaptık, bavullarımızı topladık ve havaalanına gittik`]],
    d: [[`Расскажите об этом как о прошлом; новое время дано в скобках`, `
    Bugün ofiste çalışıyoruz. (dün) => Dün ofiste çalıştık. = Вчера мы работали в офисе.
    Şimdi eski bir film izliyorum. (dün akşam) => Dün akşam eski bir film izledim. = Вчера вечером я смотрела старый фильм.
    Gelecek yıl Londra'ya taşınacaklar. (geçen yıl) => Geçen yıl Londra'ya taşındılar. = В прошлом году они переехали в Лондон. // Londra'ya geçen yıl taşındılar
    Ali her sabah süt içiyor. (bu sabah) => Ali bu sabah süt içti. // Bu sabah Ali süt içti = Сегодня утром Али выпил молока.
    Mektubu yarın yazacağım. (iki gün önce) => Mektubu iki gün önce yazdım. // İki gün önce mektubu yazdım = Письмо я написала два дня назад.
    Cuma günü arabamızı satıyoruz. (geçen cuma) => Geçen cuma arabamızı sattık. // Arabamızı geçen cuma sattık = В прошлую пятницу мы продали машину.
    Her yaz dedenizi ziyaret ediyorsunuz. (geçen yaz) => Geçen yaz dedenizi ziyaret ettiniz. = Прошлым летом вы навестили дедушку. // Dedenizi geçen yaz ziyaret ettiniz
    Şimdi kime telefon ediyorsun? (dün gece) => Dün gece kime telefon ettin? = Кому ты звонил вчера ночью?
    Toplantı bugün üçte bitecek. (dün) => Toplantı dün üçte bitti. // Dün toplantı üçte bitti = Вчера собрание закончилось в три.
    Bu hafta her gün ders çalışıyoruz. (geçen hafta) => Geçen hafta her gün ders çalıştık. = На прошлой неделе мы занимались каждый день.
    Teyzem her salı pazardan taze peynir alıyor. (geçen salı) => Teyzem geçen salı pazardan taze peynir aldı. // Geçen salı teyzem pazardan taze peynir aldı = В прошлый вторник тётя купила на рынке свежий сыр.
    Bu akşam kaçta dönüyorsunuz? (dün gece) => Dün gece kaçta döndünüz? = Во сколько вы вернулись вчера ночью?
    Kardeşim her gün okula bisikletle gidiyor. (dün) => Kardeşim dün okula bisikletle gitti. // Dün kardeşim okula bisikletle gitti = Мой брат вчера поехал в школу на велосипеде.
    Şimdi düğün fotoğraflarına bakıyorlar. (dün akşam) => Dün akşam düğün fotoğraflarına baktılar. = Вчера вечером они смотрели свадебные фотографии.
    Her sabah denizde yüzüyorsun. (bu sabah) => Bu sabah denizde yüzdün. = Сегодня утром ты купался в море.
    Yarın evi temizleyeceksiniz. (dün) => Dün evi temizlediniz. // Evi dün temizlediniz = Вчера вы убрали дом.`]]}, {a: [[`Поставьте глагол в прошедшее время: «не» значит отрицание, «?» вопрос, «не?» вопрос с отрицанием`, `
    almak, ben, не => almadım = я не купила
    görmek, siz, не => görmediniz = вы не видели
    unutmak, biz, не => unutmadık = мы не забыли
    kazanmak, onlar, не => kazanmadılar // kazanmadı = они не выиграли
    beğenmek, o, не => beğenmedi = ему не понравилось
    bulmak, sen, не => bulmadın = ты не нашёл
    yürümek, ben, не => yürümedim = я не ходила пешком
    fotoğraf çekmek, biz, не => fotoğraf çekmedik = мы не фотографировали
    almak, sen, ? => aldın mı? = ты купил?
    okumak, siz, ? => okudunuz mu? = вы прочитали?
    görmek, o, ? => gördü mü? = он видел?
    bitirmek, siz, ? => bitirdiniz mi? = вы закончили?
    dönmek, onlar, ? => döndüler mi? // döndü mü? = они вернулись?
    başlamak, biz, ? => başladık mı? = мы начали?
    unutmak, ben, ? => unuttum mu? = я забыла?
    düşmek, o, ? => düştü mü? = он упал?
    koşmak, sen, ? => koştun mu? = ты бегал?
    kesmek, siz, ? => kestiniz mi? = вы разрезали?
    beklemek, sen, не? => beklemedin mi? = ты не подождал?
    aramak, onlar, не? => aramadılar mı? // aramadı mı? = они не звонили?
    uyumak, siz, не? => uyumadınız mı? = вы не спали?
    anlatmak, ben, не? => anlatmadım mı? = я не рассказала?
    görmek, biz, не? => görmedik mi? = мы не видели?
    sormak, o, не? => sormadı mı? = он не спросил?`]],
    b: [[``, `
    Dün ofise {gitmedim|gitmadım|gitmetim:gitmek}, evde çalıştım. = Вчера я не ездила в офис, работала дома.
    Sen pastayı {kestin mi|kesti misin|kestin mı:kesmek}? = Ты разрезал торт?
    Tren daha istasyondan {çıkmadı|çıkmedi|çıkmatı:çıkmak}. = Поезд ещё не отошёл от станции. // Tren daha istasyondan ayrılmadı // Tren henüz istasyondan çıkmadı // Tren henüz istasyondan ayrılmadı // Tren hâlâ istasyondan çıkmadı // Tren hâlâ istasyondan ayrılmadı // Tren istasyondan daha çıkmadı // Tren istasyondan henüz çıkmadı
    Siz hiç gemiyle seyahat {ettiniz mi|etti misiniz|ettiniz mı:etmek}? = Вы когда-нибудь путешествовали на корабле? // Gemiyle hiç seyahat ettiniz mi
    Biz bu yıl tatile {çıkmadık|çıkmedik|çıkmadım:çıkmak}. = В этом году мы не ездили в отпуск. // Bu yıl tatile gitmedik // Bu sene tatile çıkmadık // Bu sene tatile gitmedik
    Murat mektubu {okudu mu|okudu mı|okudi mi:okumak}? = Мурат прочитал письмо?
    Şifreyi bana {söylemediler|söylemadılar|söylemediniz:söylemek}. = Они не сказали мне пароль. // Bana şifreyi söylemediler.
    Ben o gün seni {görmedim|görmadım|görmedum:görmek}. = В тот день я тебя не видела. // Seni o gün görmedim
    Müşteri bu rengi {beğendi mi|beğendi mı|beğenti mi:beğenmek}? = Клиенту понравился этот цвет?
    Geçen kış hiç kar {yağmadı|yağmedi|yağmatı:yağmak}. = Прошлой зимой совсем не было снега. // Geçen kış kar hiç yağmadı
    Sen bana cevap {yazmadın mı|yazmadı mısın|yazmadın mi:yazmak}? = Ты мне не написал ответ?
    Dün gece kim {aradı|aradı mı|aradu:aramak}? = Кто звонил вчера ночью? // Dün gece kim telefon etti
    Pastayı nereden {aldınız|aldınız mı|aldunuz:almak}? = Где вы купили торт?
    Fotoğrafları sana daha {yollamadım|yollamedim|yollamatım:yollamak}. = Фотографии я тебе ещё не отправила. // Fotoğrafları sana daha göndermedim // Fotoğrafları sana henüz yollamadım // Fotoğrafları sana henüz göndermedim // Sana fotoğrafları daha yollamadım // Sana fotoğrafları daha göndermedim // Sana fotoğrafları henüz yollamadım // Sana fotoğrafları henüz göndermedim // Daha fotoğrafları sana yollamadım // Daha fotoğrafları sana göndermedim // Daha sana fotoğrafları yollamadım // Daha sana fotoğrafları göndermedim // Henüz fotoğrafları sana yollamadım // Henüz fotoğrafları sana göndermedim // Henüz sana fotoğrafları yollamadım // Henüz sana fotoğrafları göndermedim
    Biz yanlış durakta mı {indik|indik mi|indük:inmek}? = Мы вышли не на той остановке?
    Kızınız üniversiteyi bu yıl mı {bitirdi|bitirdi mi|bitirti:bitirmek}? = Ваша дочь окончила университет именно в этом году? // Kızınız üniversiteyi bu sene mi bitirdi // Kızınız bu yıl mı üniversiteyi bitirdi // Kızınız bu sene mi üniversiteyi bitirdi
    Toplantıda kimse soru {sormadı|sordu|sormadu:sormak}. = На собрании никто не задал вопросов. // Toplantıda hiç kimse soru sormadı
    Dün akşam hiçbir şey {yemedik|yedik|yemadık:yemek}. = Вчера вечером мы ничего не ели. // Dün akşam bir şey yemedik
    Siz neden taksiye {binmediniz|binmediniz mi|binmadınız:binmek}? = Почему вы не сели в такси? // Niçin taksiye binmediniz
    Ali dün denizde {yüzdü mü|yüzdü mi|yüzdü mu:yüzmek}? = Али вчера купался в море? // Ali dün denize girdi mi?
    Sen beni {unuttun mu|unuttu musun|unuttun mı:unutmak}? = Ты меня забыл?
    Ben bu kitabı daha {bitirmedim|bitirmadım|bitirmedük:bitirmek}. = Я ещё не закончила эту книгу. // Bu kitabı henüz bitirmedim // Bu kitabı hâlâ bitirmedim // Daha bu kitabı bitirmedim // Henüz bu kitabı bitirmedim
    Biz seni {aramadık mı|aramadı mıyız|aramadık mi:aramak}? = Разве мы тебе не звонили? // Biz sana telefon etmedik mi
    Elif mumları {üfledi mi|üfledi mı|üfleti mi:üflemek}? = Элиф задула свечи?`]],
    c: [[``, `
    Kahvaltı ettin mi? = Ты позавтракал? // Kahvaltı yaptın mı?
    Dün televizyon izlemedik. = Вчера мы не смотрели телевизор. // Dün televizyon seyretmedik.
    Bu fotoğrafı kim çekti? = Кто сделал эту фотографию?
    Bavulunu hazırladın mı? = Ты собрал чемодан? // Bavulunu topladın mı? // Bavulu hazırladın mı? // Bavulu topladın mı?
    Trene yetiştiniz mi? = Вы успели на поезд?
    Yağmur daha başlamadı. = Дождь ещё не начался. // Yağmur henüz başlamadı. // Yağmur hâlâ başlamadı.
    Ona hiçbir şey söylemedim. = Я ему ничего не сказала. // Ona bir şey söylemedim
    Güneş gözlüğümü gördün mü? = Ты видел мои солнечные очки?
    Bu kıyafeti nereden aldınız? = Где вы купили эту одежду? // Bu kıyafetleri nereden aldınız?
    Dün beni neden aramadın? = Почему ты мне вчера не позвонил? // Dün bana neden telefon etmedin? // Dün bana niçin telefon etmedin? // Dün beni niçin aramadın?
    Hiç vapura bindiniz mi? = Вы когда-нибудь катались на пароме? // Hiç vapurla gezdiniz mi? // Vapura hiç bindiniz mi
    Öğretmen sınav hakkında ne söyledi? = Что учитель сказал об экзамене? // Öğretmen sınav hakkında ne dedi? // Sınav hakkında öğretmen ne söyledi // Sınav hakkında öğretmen ne dedi
    Müşteriler daha karar vermedi. = Клиенты ещё не решили. // Müşteriler daha karar vermediler. // Müşteriler henüz karar vermedi. // Müşteriler henüz karar vermediler. // Müşteriler hâlâ karar vermedi. // Müşteriler hâlâ karar vermediler.
    Dün plajda kimse yüzmedi. = Вчера на пляже никто не купался. // Dün plajda hiç kimse yüzmedi. // Dün kimse plajda yüzmedi // Dün hiç kimse plajda yüzmedi // Dün plajda kimse denize girmedi // Dün plajda hiç kimse denize girmedi
    İlk defa böyle bir manzara gördüm. = Я впервые увидела такой вид. // Böyle bir manzarayı ilk defa gördüm
    Geçen yıl tatile çıktınız mı? = Вы ездили в отпуск в прошлом году? // Geçen yıl tatile gittiniz mi? // Geçen sene tatile çıktınız mı? // Geçen sene tatile gittiniz mi?
    Onu tanımadın mı? O benim müdürüm! = Ты его не узнал? Это мой директор! // Onu tanımadın mı? Bu benim müdürüm!
    Bana neden daha önce söylemedin? = Почему ты мне раньше не сказал? // Bana neden önce söylemedin? // Bana niçin önce söylemedin? // Bana niçin daha önce söylemedin? // Neden bana daha önce söylemedin // Niçin bana daha önce söylemedin // Bana daha önce neden söylemedin // Bana daha önce niçin söylemedin // Daha önce bana neden söylemedin // Daha önce bana niçin söylemedin
    Sevgililer Günü'nde sana çiçek gönderdi mi? = Он прислал тебе цветы на День влюблённых? // Sevgililer Günü'nde sana çiçek yolladı mı? // Sana Sevgililer Günü'nde çiçek gönderdi mi // Sana Sevgililer Günü'nde çiçek yolladı mı // Sana Sevgililer Günü'nde çiçekler gönderdi mi // Sana Sevgililer Günü'nde çiçekler yolladı mı // Sevgililer Günü'nde sana çiçekler gönderdi mi
    Geç kalktım, bu yüzden kahvaltı etmedim. = Я поздно встала, поэтому не позавтракала. // Geç kalktım, bu yüzden kahvaltı yapmadım. // Geç kalktım, bu nedenle kahvaltı etmedim // Geç kalktım, bu nedenle kahvaltı yapmadım
    Metroya binmedik, eve taksiyle döndük. = Мы не поехали на метро, а вернулись домой на такси. // Metroya binmedik, taksiyle eve döndük // Metroya binmedik, eve taksiyle geldik
    Toplantı bitti mi, yoksa hâlâ konuşuyorlar mı? = Собрание закончилось или они всё ещё разговаривают? // Toplantı bitti mi yoksa daha konuşuyorlar mı?
    Dört saat yürüdük ama hiç yorulmadık. = Мы ходили четыре часа, но совсем не устали.`]],
    d: [[`Скажите, что этого не было`, `
    Bu sabah duş aldım. => Bu sabah duş almadım. = Сегодня утром я не принимала душ.
    Müşteri hesabı istedi. => Müşteri hesabı istemedi. = Клиент не попросил счёт.
    Dün gece iyi uyuduk. => Dün gece iyi uyumadık. = Вчера ночью мы плохо спали.
    Mumları üfledin. => Mumları üflemedin. = Ты не задул свечи.
    Turistler müzeyi beğendiler. => Turistler müzeyi beğenmediler. // Turistler müzeyi beğenmedi = Туристам не понравился музей.
    Murat kitabını bitirdi. => Murat kitabını bitirmedi. = Мурат не закончил свою книгу.
    Film saat sekizde başladı. => Film saat sekizde başlamadı. = Фильм не начался в восемь.
    Şoför bizi bekledi. => Şoför bizi beklemedi. = Водитель нас не подождал.
    Onlara her şeyi anlattık. => Onlara her şeyi anlatmadık. = Мы рассказали им не всё.
    Siz bana yardım ettiniz. => Siz bana yardım etmediniz. = Вы мне не помогли.
    Rüzgâr pencereyi kırdı. => Rüzgâr pencereyi kırmadı. = Ветер не разбил окно.
    Akşam ütü yaptım. => Akşam ütü yapmadım. = Вечером я не гладила.
    Çocuklar okula yürüdü. => Çocuklar okula yürümedi. // Çocuklar okula yürümediler = Дети не пошли в школу пешком.
    Sana yalan söyledim. => Sana yalan söylemedim. = Я тебе не солгала.
    Arkadaşımdan borç istedim. => Arkadaşımdan borç istemedim. = Я не просила у подруги в долг.`], [`Превратите сообщение в вопрос`, `
    Düğüne bütün akrabalar geldi. => Düğüne bütün akrabalar geldi mi? = На свадьбу приехали все родственники?
    Kahveyi şekersiz içtiniz. => Kahveyi şekersiz içtiniz mi? = Вы пили кофе без сахара?
    Kasiyer para üstünü verdi. => Kasiyer para üstünü verdi mi? = Кассир дал сдачу?
    Klimayı kapattın. => Klimayı kapattın mı? = Ты выключил кондиционер?
    Randevuyu unuttun. => Randevuyu unuttun mu? = Ты забыл о встрече?
    Maçı bizim çocuklar kazandı. => Maçı bizim çocuklar kazandı mı? = Матч выиграли наши ребята?
    Onu hastanede gördünüz. => Onu hastanede gördünüz mü? = Вы видели его в больнице?
    Doğum günü kızı dilek diledi. => Doğum günü kızı dilek diledi mi? = Именинница загадала желание?
    Babam işten döndü. => Babam işten döndü mü? = Папа вернулся с работы?
    Dün çok yoruldun. => Dün çok yoruldun mu? = Ты вчера сильно устал?
    Yılbaşını evde kutladınız. => Yılbaşını evde kutladınız mı? = Вы отмечали Новый год дома?
    Müdür bana kızdı. => Müdür bana kızdı mı? = Директор на меня рассердился?
    Havluyu balkona koydun. => Havluyu balkona koydun mu? = Ты положил полотенце на балкон?
    Şirket yeni bir şoför buldu. => Şirket yeni bir şoför buldu mu? = Фирма нашла нового водителя?`]]}, {a: [[`Скажите это о прошлом; «?» значит вопрос`, `
    mutlu, ben => mutluydum = я была счастлива
    hazır, biz => hazırdık = мы были готовы
    aç, siz => açtınız = вы были голодны
    genç, o => gençti = он был молодой
    üzgün, sen => üzgündün = ты был грустный
    öğrenci, ben => öğrenciydim = я была студенткой
    toplantıda, biz => toplantıdaydık = мы были на собрании
    ofiste, onlar => ofisteydiler // ofisteydi // ofistelerdi = они были в офисе
    kötü, o => kötüydü = он был плохой
    kalabalık, o => kalabalıktı = было многолюдно
    uzun, o => uzundu = он был длинный
    yalnız, sen => yalnızdın = ты был один
    nerede, siz, ? => neredeydiniz? = где вы были?
    bilet var => bilet vardı = билеты были
    vakit yok => vakit yoktu = времени не было
    hazır değil, biz => hazır değildik = мы были не готовы
    mutlu değil, siz => mutlu değildiniz = вы не были счастливы
    aç, sen, ? => aç mıydın? = ты был голоден?
    kolay, o, ? => kolay mıydı? = это было легко?
    ünlü, o, ? => ünlü müydü? = он был знаменитый?
    mutlu, siz, ? => mutlu muydunuz? = вы были счастливы?
    bilet var, ? => bilet var mıydı? = билеты были?`], [`Скажите «до того как» или «после того как» это произошло`, `
    çıkmak, до => çıkmadan önce = перед выходом
    içmek, до => içmeden önce = прежде чем выпить
    uyumak, до => uyumadan önce = перед тем как уснуть
    sormak, до => sormadan önce = прежде чем спросить
    evlenmek, до => evlenmeden önce = до того как пожениться
    karar vermek, до => karar vermeden önce = прежде чем решить
    satmak, до => satmadan önce = прежде чем продать
    siz gelmek, до => siz gelmeden önce = до вашего прихода
    konser başlamak, до => konser başlamadan önce = до начала концерта
    okumak, после => okuduktan sonra = прочитав
    yemek, после => yedikten sonra = поев
    içmek, после => içtikten sonra = выпив
    düşünmek, после => düşündükten sonra = подумав
    uyanmak, после => uyandıktan sonra = проснувшись
    dönmek, после => döndükten sonra = вернувшись
    bulmak, после => bulduktan sonra = найдя
    koşmak, после => koştuktan sonra = побегав
    telefon etmek, после => telefon ettikten sonra = позвонив
    ders bitmek, после => ders bittikten sonra = когда закончится урок
    misafirler gitmek, после => misafirler gittikten sonra = после ухода гостей`]],
    b: [[``, `
    Matematik sınavı çok {zordu|zordı|zortu:zor}. = Экзамен по математике был очень трудный.
    Ben o yıllarda {öğrenciydim|öğrencidim|öğrenciydım:öğrenci}. = В те годы я была студенткой.
    Dün gece deniz çok {sakindi|sakinti|sakindı:sakin}. = Вчера ночью море было очень спокойное. // Deniz dün gece çok sakindi
    Siz dün akşam {neredeydiniz|neredediniz|nerede miydiniz:nerede}? = Где вы были вчера вечером?
    Bankada hiç kimse {yoktu|yokdu|yoktı:yok}. = В банке никого не было. // Bankada kimse yoktu
    Geçen hafta biz çok {yoğunduk|yoğundık|yoğundum:yoğun}. = На прошлой неделе мы были очень заняты. // Geçen hafta çok meşguldük
    Otobüs {boş muydu|boştu mu|boş mudu:boş}? = Автобус был пустой?
    Sen lisede {tembel miydin|tembeldin mi|tembel midin:tembel}? = Ты в лицее был ленивым?
    Bakkalda taze ekmek {var mıydı|vardı mı|var mıdı:var}? = У бакалейщика был свежий хлеб?
    Biz daha {hazır değildik|hazırdık değil|hazır değiliydik:hazır değil}, misafirler geldi. = Мы были ещё не готовы, а гости уже пришли. // Biz daha hazır değildik ama misafirler geldi // Biz henüz hazır değildik, misafirler geldi // Biz henüz hazır değildik ama misafirler geldi
    Kahve {soğuktu|soğukdu|soğuktı:soğuk}, bu yüzden içmedim. = Кофе был холодный, поэтому я не стала его пить. // Kahve soğuktu, bu nedenle içmedim // Kahve soğuktu, bu yüzden onu içmedim
    Dedem {denizciydi|denizcidi|denizciydu:denizci}, bütün dünyayı gördü. = Мой дедушка был моряком, он повидал весь мир. // Dedem denizciydi, bütün dünyayı gezdi
    Uçağa {binmeden|bindikten|binmadan:binmek} önce anneme telefon ettim. = Перед посадкой в самолёт я позвонила маме. // Uçağa binmeden önce annemi aradım
    Kahvaltı {ettikten|etmeden|ettiktan:etmek} sonra plaja indik. = Позавтракав, мы спустились на пляж. // Kahvaltı yaptıktan sonra plaja indik // Kahvaltı ettikten sonra plaja gittik // Kahvaltı yaptıktan sonra plaja gittik
    Kapıyı {kapattıktan|kapatmadan|kapattıkten:kapatmak} sonra anahtarı cebime koydum. = Закрыв дверь, я положила ключ в карман.
    Bir şey {almadan|aldıktan|almeden:almak} önce fiyatını soruyorum. = Прежде чем что-то купить, я спрашиваю цену.
    Toplantı {bittikten|bitmeden|bittiktan:bitmek} sonra herkes kahve içti. = Когда собрание закончилось, все пили кофе.
    Siz {gelmeden|geldikten|gelmadan:gelmek} önce odayı temizledik. = До вашего приезда мы убрали комнату.
    Denizde {yüzdükten|yüzmeden|yüzdüktan:yüzmek} sonra duş aldık. = Искупавшись в море, мы приняли душ.
    Karar {vermeden|verdikten|vermadan:vermek} önce biraz düşünelim. = Прежде чем решать, давай немного подумаем.
    Pastayı {kesmeden|kestikten|kesmadan:kesmek} önce mumları üfledik. = Прежде чем резать торт, мы задули свечи.
    Elektrik {gittikten|gitmeden|gittiktan:gitmek} sonra mum yaktık. = Когда погас свет, мы зажгли свечи. // Elektrik gittikten sonra mumları yaktık // Elektrik gittikten sonra mumlar yaktık // Elektrikler gittikten sonra mum yaktık // Elektrikler gittikten sonra mumları yaktık // Elektrikler gittikten sonra mumlar yaktık
    Ankara'ya {taşınmadan|taşındıktan|taşınmeden:taşınmak} önce küçük bir köyde yaşadık. = До переезда в Анкару мы жили в маленькой деревне. // Ankara'ya taşınmadan önce küçük bir köyde oturduk
    Murat iki saat {yürüdükten|yürümeden|yürüdiktan:yürümek} sonra bir kafede oturdu. = Проходив два часа пешком, Мурат присел в кафе. // Murat iki saat yürüdükten sonra bir kafeye oturdu // İki saat yürüdükten sonra Murat bir kafede oturdu // İki saat yürüdükten sonra Murat bir kafeye oturdu`]],
    c: [[``, `
    Dün gökyüzü çok güzeldi. = Вчера небо было очень красивое.
    Bu sabah neredeydiniz? = Где вы были сегодня утром?
    Dün akşam çok açtım. = Вчера вечером я была очень голодная.
    Sokaklar kalabalık mıydı? = На улицах было многолюдно? // Sokak kalabalık mıydı?
    Odada televizyon yoktu. = В номере не было телевизора.
    Düğün eğlenceli miydi? = Свадьба была весёлая?
    Evde hiç kimse yoktu. = Дома никого не было. // Evde kimse yoktu.
    Lisede çok tembeldim. = В лицее я была очень ленивая.
    Param vardı ama vaktim yoktu. = Деньги у меня были, но не было времени. // Param vardı ama zamanım yoktu
    Dün neden işte değildin? = Почему тебя вчера не было на работе? // Dün neden işte yoktun? // Dün niçin işte değildin? // Dün niçin işte yoktun? // Dün işte neden değildin // Dün işte neden yoktun // Dün işte niçin değildin // Dün işte niçin yoktun
    Odamız küçüktü ama manzara harikaydı. = Комната у нас была маленькая, но вид был чудесный. // Odamız küçüktü ama manzarası harikaydı
    Yirmi yaşındaydım ve çok cesurdum. = Мне было двадцать лет, и я была очень смелая. // Yirmi yaşındaydım, çok cesurdum
    Dün toplantım vardı, bu yüzden seni aramadım. = Вчера у меня было собрание, поэтому я тебе не позвонила. // Dün toplantım vardı, bu yüzden sana telefon etmedim // Dün toplantım vardı, bu nedenle seni aramadım // Dün toplantım vardı, bu nedenle sana telefon etmedim
    Yatmadan önce çay içmiyorum. = Перед сном я не пью чай. // Uyumadan önce çay içmiyorum.
    Filmi izledikten sonra eve döndüm. = Посмотрев фильм, я вернулась домой. // Filmi seyrettikten sonra eve döndüm. // Filmi izledikten sonra eve geldim // Filmi seyrettikten sonra eve geldim // Film izledikten sonra eve döndüm // Film izledikten sonra eve geldim // Film seyrettikten sonra eve döndüm // Film seyrettikten sonra eve geldim
    Siz gelmeden önce pasta yaptım. = До вашего прихода я испекла торт. // Siz gelmeden önce pasta pişirdim.
    Evlenmeden önce Moskova'da yaşadım. = До того как выйти замуж, я жила в Москве. // Evlenmeden önce Moskova'da oturdum
    Kahvaltı ettikten sonra müzeye gittik. = Позавтракав, мы пошли в музей. // Kahvaltı yaptıktan sonra müzeye gittik.
    Telefonu kapattıktan sonra hemen uyudu. = Выключив телефон, он сразу уснул. // Telefonunu kapattıktan sonra hemen uyudu
    Dışarı çıkmadan önce şemsiyemi aldım. = Перед тем как выйти на улицу, я взяла зонт. // Dışarı çıkmadan önce şemsiyeyi aldım // Dışarı çıkmadan önce şemsiye aldım
    Doktorla konuştuktan sonra karar verdik. = Мы приняли решение после того, как поговорили с врачом. // Kararı doktorla konuştuktan sonra verdik
    Arabayı satmadan önce fotoğrafını çektim. = Прежде чем продать машину, я её сфотографировала. // Arabayı satmadan önce fotoğraflarını çektim // Arabayı satmadan önce onun fotoğrafını çektim
    Ateş yaktıktan sonra şarkı söyledik. = Разведя костёр, мы пели песни. // Ateş yaktıktan sonra şarkılar söyledik. // Ateşi yaktıktan sonra şarkı söyledik // Ateşi yaktıktan sonra şarkılar söyledik
    Ders bittikten sonra kütüphaneye gidiyorum. = После того как урок заканчивается, я иду в библиотеку.
    Misafirler gittikten iki saat sonra yattık. = Мы легли спать через два часа после ухода гостей. // Misafirler gittikten iki saat sonra uyuduk`]],
    d: [[`Расскажите об этом как о прошлом`, `
    Dedem çok güçlü. => Dedem çok güçlüydü. = Мой дедушка был очень сильным.
    Market kapalı. => Market kapalıydı. = Супермаркет был закрыт.
    Neden üzgünsün? => Neden üzgündün? = Почему ты был грустный?
    Çocuklar nerede? => Çocuklar neredeydi? // Çocuklar neredeydiler? = Где были дети?
    Evde değiliz. => Evde değildik. = Нас не было дома.
    Köyde eczane yok. => Köyde eczane yoktu. = В деревне не было аптеки.
    Cebimde sadece yirmi lira var. => Cebimde sadece yirmi lira vardı. = В кармане у меня было только двадцать лир.
    Çorba tuzlu mu? => Çorba tuzlu muydu? = Суп был солёный?
    Siz öğretmen misiniz? => Siz öğretmen miydiniz? = Вы были учителем?
    Konser sıkıcı değil. => Konser sıkıcı değildi. = Концерт был не скучный.
    Onlar çok heyecanlı. => Onlar çok heyecanlıydı. // Onlar çok heyecanlıydılar = Они очень волновались. // Onlar çok heyecanlılardı
    Boş vaktin var mı? => Boş vaktin var mıydı? = У тебя было свободное время?
    Kaç yaşındasınız? => Kaç yaşındaydınız? = Сколько вам было лет?
    Elbisen çok şık. => Elbisen çok şıktı. = Твоё платье было очень стильное.
    Fırtına korkunç. => Fırtına korkunçtu. = Буря была страшная.`], [`Сделайте из двух фраз одну: первую превратите в «до того как» или «после того как», как указано в скобках`, `
    Kitabı bitirdim. Murat'a verdim. (после) => Kitabı bitirdikten sonra Murat'a verdim. = Дочитав книгу, я отдала её Мурату.
    Bavulları hazırladık. Havalimanına gittik. (после) => Bavulları hazırladıktan sonra havalimanına gittik. = Собрав чемоданы, мы поехали в аэропорт.
    Soğanı doğradı. Tencereye koydu. (после) => Soğanı doğradıktan sonra tencereye koydu. = Порезав лук, он положил его в кастрюлю.
    Otele döndüler. Hemen yattılar. (после) => Otele döndükten sonra hemen yattılar. = Вернувшись в отель, они сразу легли.
    Güneş çıktı. Plaja gittik. (после) => Güneş çıktıktan sonra plaja gittik. = Когда вышло солнце, мы пошли на пляж.
    Evden çıkıyorum. Pencereleri kapatıyorum. (до) => Evden çıkmadan önce pencereleri kapatıyorum. = Перед выходом из дома я закрываю окна.
    Toplantı başladı. Dosyaları hazırladık. (до) => Toplantı başlamadan önce dosyaları hazırladık. = До начала собрания мы подготовили папки.
    Yemek yedik. Ellerimizi yıkadık. (до) => Yemek yemeden önce ellerimizi yıkadık. = Перед едой мы вымыли руки.
    Bileti aldın. Programa baktın mı? (до) => Bileti almadan önce programa baktın mı? = Перед тем как купить билет, ты посмотрел в программу?
    Cevap verdi. Çok düşündü. (до) => Cevap vermeden önce çok düşündü. = Прежде чем ответить, он долго думал.
    Yağmur başladı. Eve girdik. (до) => Yağmur başlamadan önce eve girdik. = До начала дождя мы зашли в дом.
    Uyudum. Telefonumu kapattım. (до) => Uyumadan önce telefonumu kapattım. = Перед сном я выключила телефон.
    Kız kardeşim evlendi. Bizimle yaşadı. (до) => Kız kardeşim evlenmeden önce bizimle yaşadı. = До замужества сестра жила с нами.
    Müdürle konuştuk. İşe başladık. (после) => Müdürle konuştuktan sonra işe başladık. = Поговорив с директором, мы начали работу.
    Biraz dinlendik. Yeniden yürüdük. (после) => Biraz dinlendikten sonra yeniden yürüdük. = Немного отдохнув, мы снова пошли.`]]}],
  t16: [{a: [[`Скажите, где это, куда или откуда: первому слову дайте родительный падеж, второму принадлежность и нужный падеж`, `
    postane, yan, где => postanenin yanında = рядом с почтой
    cami, ön, где => caminin önünde = перед мечетью
    park, karşı, где => parkın karşısında = напротив парка
    koltuk, arka, где => koltuğun arkasında = за креслом
    kitap, alt, где => kitabın altında = под книгой
    araba, iç, где => arabanın içinde = в машине
    dolap, üst, где => dolabın üstünde = на шкафу
    şehir, orta, где => şehrin ortasında = в центре города
    göl, çevre, где => gölün çevresinde = вокруг озера
    ben, yan, где => yanımda // benim yanımda = рядом со мной
    siz, karşı, где => karşınızda // sizin karşınızda = напротив вас
    biz, ara, где => aramızda // bizim aramızda = между нами
    sen, arka, где => arkanda // senin arkanda = у тебя за спиной
    onlar, yan, где => yanlarında // onların yanında = рядом с ними
    o, ön, где => önünde // onun önünde = перед ним
    yatak, alt, куда => yatağın altına = под кровать
    kapı, ön, куда => kapının önüne = к двери
    çanta, iç, куда => çantanın içine = в сумку
    saray, arka, куда => sarayın arkasına = за дворец
    sen, yan, куда => yanına // senin yanına = к тебе
    müze, ön, откуда => müzenin önünden = мимо музея
    kanepe, arka, откуда => kanepenin arkasından = из-за дивана
    bahçe, iç, откуда => bahçenin içinden = через сад
    kasap ve manav, ara, где => kasapla manavın arasında // kasapla manav arasında // kasap ile manavın arasında // kasap ile manav arasında // kasap ve manavın arasında // kasap ve manav arasında // kasabın ve manavın arasında = между мясной и овощной лавкой`]],
    b: [[``, `
    Otobüs durağı postanenin {önünde|önde|önünden:ön}. = Автобусная остановка перед почтой.
    Gözlüğün {koltuğun|koltuğu|koltuğa:koltuk} altında. = Твои очки под креслом.
    Çocuklar caminin {arkasında|arkada|arkasına:arka} futbol oynuyor. = Дети играют в футбол за мечетью. // Çocuklar caminin arkasında futbol oynuyorlar
    Ali ayakkabılarını yatağın {altına|altında|altından:alt} koydu. = Али поставил ботинки под кровать.
    Uçakta pencerenin {yanında|yanı|yanından:yan} oturuyorum. = В самолёте я сижу у окна. // Uçakta pencere kenarında oturuyorum
    Her sabah bu sarayın {önünden|önüne|önünde:ön} geçiyorum. = Каждое утро я прохожу мимо этого дворца.
    Eczane {kasabın|kasabı|kasaba:kasap} karşısında, pastanenin yanında. = Аптека напротив мясной лавки, рядом с кондитерской.
    Vapurda bizim {karşımızda|karşısımızda|karşınızda:karşı} iki turist oturuyor. = На пароме напротив нас сидят два туриста. // Vapurda karşımızda iki turist var.
    Kitabın {içinde|içide|içte:iç} eski bir fotoğraf var. = В книге лежит старая фотография.
    Meydanın {ortasında|ortada|ortasıda:orta} büyük bir ağaç var. = Посреди площади стоит большое дерево.
    Otopark spor {salonunun|salonun|salonu:salon} arkasında. = Парковка за спортзалом.
    Köpek masanın {altından|altına|altıdan:alt} çıktı. = Собака вылезла из-под стола.
    Akşam dedemin {yanına|yanda|yanısına:yan} gidiyorum. = Вечером я иду к дедушке. // Akşam dedeme gidiyorum
    Kulenin {üstünden|üstten|üstüden:üst} bütün şehri gördük. = С башни мы увидели весь город.
    Marketle fırının {arasında|arada|arasıda:ara} küçük bir kafe var. = Между супермаркетом и пекарней есть маленькое кафе.
    {Evimizin|Evimiz|Evimizi:ev} yakınında üç market var. = Рядом с нашим домом три супермаркета.
    Otelin {çevresinde|çevrede|çevresine:çevre} lokanta var mı? = Вокруг отеля есть рестораны? // Otelin çevresinde restoran var mı // Otelin çevresinde lokantalar var mı // Otelin çevresinde restoranlar var mı
    Senin {arkanda|arkasında|arkandan:arka} kim oturuyor? = Кто сидит позади тебя? // Kim senin arkanda oturuyor?
    Şehrin {dışında|dışta|dışına:dış} küçük bir otelde kaldık. = Мы жили в маленьком отеле за городом. // Şehir dışında küçük bir otelde kaldık.
    Kuyumcu hangi {caminin|camiyi|camide:cami} yanında? = Рядом с какой мечетью ювелир?
    Hafta sonu gölün {kenarında|kenarıda|kenarına:kenar} piknik yaptık. = В выходные мы устроили пикник на берегу озера. // Hafta sonu göl kenarında piknik yaptık
    Postacı kutuyu {kapının|kapıyı|kapıda:kapı} önüne koydu. = Почтальон поставил коробку перед дверью.
    Sultanahmet {Camisi'nin|Camisi'ne|Camisi'ni:Camisi} karşısında ne var? = Что находится напротив Голубой мечети? // Sultanahmet Camii'nin karşısında ne var?`]],
    c: [[``, `
    Müze caminin yanında. = Музей рядом с мечетью.
    Araban okulun arkasında. = Твоя машина за школой.
    Yanımda kim oturacak? = Кто будет сидеть рядом со мной?
    Mektup kitabın içinde. = Письмо внутри книги.
    Cüzdanım masanın üstünde mi? = Мой кошелёк на столе? // Cüzdanım masada mı?
    Evimizin önünde büyük bir ağaç var. = Перед нашим домом большое дерево.
    Kuyumcunun karşısında bir banka var. = Напротив ювелира есть банк.
    Telefonunu yastığın altında buldum. = Я нашла твой телефон под подушкой. // Yastığın altında telefonunu buldum
    Bavulu kapının arkasına koydum. = Я поставила чемодан за дверь.
    Pastane kasapla manavın arasında. = Кондитерская между мясной лавкой и овощной. // Pastane kasapla manav arasında. // Pastane kasap ile manavın arasında. // Pastane kasap ile manav arasında. // Pastane kasap ve manavın arasında. // Pastane kasap ve manav arasında.
    Aramızda sadece bir duvar var. = Между нами только стена. // Aramızda yalnızca bir duvar var
    Otobüs müzenin önünden geçiyor mu? = Автобус проезжает мимо музея?
    Köprünün altında küçük kafeler var. = Под мостом есть маленькие кафе.
    Kapalıçarşı'nın içinde iki saat dolaştık. = Мы два часа бродили по Гранд-базару. // Kapalıçarşı'da iki saat dolaştık // Kapalıçarşı'nın içinde iki saat gezdik // İki saat Kapalıçarşı'nın içinde dolaştık // İki saat Kapalıçarşı'nın içinde gezdik // İki saat Kapalıçarşı'da dolaştık // İki saat Kapalıçarşı'da gezdik // Kapalıçarşı'da iki saat gezdik // Kapalıçarşı'yı iki saat gezdik // Kapalıçarşı'yı iki saat dolaştık
    Toplantıda müdürün yanında oturdum. = На собрании я сидела рядом с директором.
    Bahçenin ortasında masalar ve sandalyeler var. = Посреди сада стоят столы и стулья. // Bahçenin ortasında masa ve sandalyeler var
    Köpek sandalyenin altından çıkmıyor. = Собака не вылезает из-под стула.
    Arkamda bir adam Rusça konuşuyor. = У меня за спиной какой-то мужчина говорит по-русски. // Arkamda biri Rusça konuşuyor
    Sarayın karşısında güzel bir park var mı? = Напротив дворца есть красивый парк?
    Dün akşam senin yanına gelmek istedim. = Вчера вечером я хотела прийти к тебе. // Dün akşam sana gelmek istedim
    Her sabah fırının önünde çok insan var. = Каждое утро перед пекарней много людей. // Her sabah fırının önü çok kalabalık // Fırının önünde her sabah çok insan var // Her sabah fırının önünde çok insan oluyor
    Otelimizin çevresinde hiç market yok. = Вокруг нашего отеля нет ни одного супермаркета. // Otelimizin çevresinde market yok. // Otelimizin çevresinde hiçbir market yok
    Spor salonu evimin karşısında ama hiç gitmiyorum. = Спортзал напротив моего дома, но я туда совсем не хожу. // Spor salonu evimin karşısında ama oraya hiç gitmiyorum
    Şehrin ortasında büyük bir göl var. = Посреди города находится большое озеро. // Şehrin ortasında büyük bir göl bulunuyor.`]],
    d: [[`Скажите о том же, начав со второго предмета или человека`, `
    Manav fırının yanında. => Fırın manavın yanında. = Пекарня рядом с овощной лавкой.
    Ben Murat'ın yanında oturuyorum. => Murat benim yanımda oturuyor. // Murat yanımda oturuyor = Мурат сидит рядом со мной.
    Eczane caminin arkasında. => Cami eczanenin önünde. = Мечеть перед аптекой.
    Banka postanenin karşısında. => Postane bankanın karşısında. = Почта напротив банка.
    Bahçe evin önünde. => Ev bahçenin arkasında. = Дом стоит за садом.
    Kalem defterin üstünde. => Defter kalemin altında. = Тетрадь под ручкой.
    Otopark pazarın arkasında. => Pazar otoparkın önünde. = Рынок перед парковкой.
    Pencere dolabın karşısında. => Dolap pencerenin karşısında. = Шкаф напротив окна.
    Gazete kitabın altında. => Kitap gazetenin üstünde. = Книга лежит на газете.
    Ben senin arkandayım. => Sen benim önümdesin. = Ты передо мной.
    Siz bizim karşımızdasınız. => Biz sizin karşınızdayız. = Мы напротив вас.
    Spor salonu bankanın önünde. => Banka spor salonunun arkasında. = Банк за спортзалом.
    Elif babasının yanında oturuyor. => Babası Elif'in yanında oturuyor. = Её отец сидит рядом с Элиф. // Elif'in babası onun yanında oturuyor
    Köprü kulenin yanında. => Kule köprünün yanında. = Башня рядом с мостом.`], [`Ответьте полной фразой, слова для ответа в скобках`, `
    Kedi nereye girdi? (yatak, alt) => Kedi yatağın altına girdi. = Кошка залезла под кровать.
    Nerede buluşalım? (kule, ön) => Kulenin önünde buluşalım. = Давай встретимся перед башней.
    Taksi nerede bekliyor? (otel, arka) => Taksi otelin arkasında bekliyor. = Такси ждёт за отелем.
    Şemsiyemi nereye koydun? (kapı, arka) => Şemsiyeni kapının arkasına koydum. = Я поставила твой зонт за дверь.
    Nereden geçtiniz? (saray, yan) => Sarayın yanından geçtik. // Sarayın yanından geçtim = Мы прошли мимо дворца.
    Elif nerede oturuyor? (siz, karşı) => Elif sizin karşınızda oturuyor. // Elif karşınızda oturuyor = Элиф сидит напротив вас.
    Bilet nerede? (kitap, iç) => Bilet kitabın içinde. = Билет в книге.
    Top nereye düştü? (araba, alt) => Top arabanın altına düştü. = Мяч упал под машину.
    Fırın nerede? (kasap ve eczane, ara) => Fırın kasapla eczanenin arasında. // Fırın kasapla eczane arasında. // Fırın kasap ile eczanenin arasında. // Fırın kasap ile eczane arasında. // Fırın kasap ve eczanenin arasında. // Fırın kasap ve eczane arasında. = Пекарня между мясной лавкой и аптекой.
    Kardeşin nereye oturdu? (ben, yan) => Kardeşim yanıma oturdu. // Kardeşim benim yanıma oturdu = Мой брат сел рядом со мной.
    Masayı nereye koyalım? (pencere, ön) => Masayı pencerenin önüne koyalım. = Давай поставим стол перед окном.
    Köpek nereden çıktı? (kanepe, arka) => Köpek kanepenin arkasından çıktı. = Собака вылезла из-за дивана.
    Nerede yürüyüş yaptınız? (göl, çevre) => Gölün çevresinde yürüyüş yaptık. // Gölün çevresinde yürüyüş yaptım = Мы гуляли вокруг озера.
    Kütüphane nerede? (meydan, orta) => Kütüphane meydanın ortasında. = Библиотека посреди площади.`]]}, {a: [[`Попросите или запретите: «ты», «вы» или «пусть он»; «не» значит запрет`, `
    almak, вы => alın // alınız = возьмите
    içmek, вы => için // içiniz = пейте
    yemek, вы => yiyin // yiyiniz = ешьте
    yemek, ты => ye = ешь
    yardım etmek, вы => yardım edin // yardım ediniz = помогите
    yardım etmek, ты => yardım et = помоги
    söylemek, вы => söyleyin // söyleyiniz = скажите
    yürümek, вы => yürüyün // yürüyünüz = идите пешком
    dinlemek, вы => dinleyin // dinleyiniz = слушайте
    durmak, вы => durun // durunuz = остановитесь
    geçmek, вы => geçin // geçiniz = проходите
    sormak, вы => sorun // sorunuz = спросите
    kapatmak, вы => kapatın // kapatınız = закройте
    binmek, ты, не => binme = не садись (в автобус)
    korkmak, ты, не => korkma = не бойся
    geç kalmak, ты, не => geç kalma = не опаздывай
    unutmak, вы, не => unutmayın // unutmayınız = не забудьте
    yemek, вы, не => yemeyin // yemeyiniz = не ешьте
    almak, пусть он => alsın = пусть он возьмёт
    beklemek, пусть он => beklesin = пусть он подождёт
    oturmak, пусть он => otursun = пусть он сядет
    dönmek, пусть он => dönsün = пусть он вернётся
    gitmek, пусть он, не => gitmesin = пусть он не уходит`]],
    b: [[``, `
    Köprüden sonra sağa {dönün|dönin|dönüyün:dönmek}. = После моста поверните направо. // Köprüden sonra sağa dönünüz
    Lütfen müzede yüksek sesle {konuşmayın|konuşmeyin|konuşmuyun:konuşmak}. = Пожалуйста, не разговаривайте в музее громко. // Lütfen müzede yüksek sesle konuşmayınız // Müzede yüksek sesle konuşmayın lütfen
    Çocuklar, ellerinizi {yıkayın|yıkain|yıkayun:yıkamak}! = Дети, вымойте руки! // Çocuklar, ellerinizi yıkayınız
    Bu {sokaktan|sokağa|sokağın:sokak} yukarı çıkın, kule solda. = Поднимитесь по этой улице, башня слева. // Bu sokaktan yukarı çıkınız, kule solda
    Eczaneden {sola|solda|solu:sol} dönün, banka köşede. = У аптеки поверните налево, банк на углу. // Eczaneden sola dönünüz, banka köşede
    Acele {edin|etin|edın:etmek}, film on dakika sonra başlıyor! = Поторопитесь, фильм начинается через десять минут! // Acele ediniz, film on dakika sonra başlıyor
    Bu suyu {içmeyin|içmayın|içmiyin:içmek}, çok pis! = Не пейте эту воду, она очень грязная! // Bu suyu içmeyiniz, çok pis
    Murat buraya {gelsin|gelsın|gelsün:gelmek}, ona bir şey söyleyeceğim. = Пусть Мурат подойдёт, я ему кое-что скажу.
    Şoför bizi otelin önünde {beklesin|beklesın|beklesün:beklemek}. = Пусть водитель подождёт нас перед отелем.
    Ali, sandalyeden {in|inin|ini:inmek}, düşeceksin! = Али, слезь со стула, упадёшь!
    Işık kırmızı, {durun|durin|duruyun:durmak}! = Свет красный, остановитесь! // Işık kırmızı, durunuz
    Üçüncü katta asansörden {inin|iniyin|inün:inmek}. = Выйдите из лифта на третьем этаже. // Üçüncü katta asansörden ininiz
    Bu domatesleri {almayın|almeyin|almayin:almak}, taze değil. = Не берите эти помидоры, они несвежие. // Bu domatesleri almayın, taze değiller
    Taksiye binmeyin, {yürüyün|yürüün|yürüyin:yürümek}, çok yakın. = Не садитесь в такси, идите пешком, это совсем близко. // Taksiye binmeyiniz, yürüyünüz, çok yakın
    Kızım, yüksek sesle {oku|okuyun|okuy:okumak}! = Дочка, читай вслух, погромче!
    Böreklerden {yiyin|yeyin|yein:yemek}, çok taze! = Угощайтесь бёреками, они совсем свежие! // Böreklerden yiyiniz, çok taze
    Yalan {söyleme|söylema|söylemi:söylemek}, her şeyi biliyorum! = Не ври, я всё знаю!
    Önce yeşil ışığı {bekleyin|beklein|bekleyün:beklemek}, sonra karşıya geçin. = Сначала дождитесь зелёного, потом переходите. // Önce yeşil ışığı bekleyiniz, sonra karşıya geçiniz
    Yolu şu bakkala {sorun|sorın|soruyun:sormak}, o biliyor. = Спросите дорогу вон у того бакалейщика, он знает. // Yolu şu bakkala sorunuz, o biliyor
    Lütfen duvarlara {yazmayın|yazmeyin|yazmayin:yazmak}. = Пожалуйста, не пишите на стенах. // Lütfen duvarlara yazmayınız // Lütfen duvarlara yazı yazmayın // Duvarlara yazmayın lütfen
    Hadi, {kalk|kalkın|kalksın:kalkmak}, okula geç kalıyorsun! = Давай вставай, ты опаздываешь в школу!
    Anneniz çok yorgun, biraz {uyusun|uyusün|uyusın:uyumak}. = Ваша мама очень устала, пусть немного поспит. // Anneniz çok yorgun, biraz dinlensin
    Lütfen kapıyı {kapatma|kapatme|kapatmı:kapatmak}, oda çok sıcak. = Пожалуйста, не закрывай дверь, в комнате очень жарко. // Kapıyı kapatma lütfen, oda çok sıcak`]],
    c: [[``, `
    Sola dönmeyin. = Не поворачивайте налево. // Sola dönmeyiniz.
    Korkmayın, köpek küçük. = Не бойтесь, собака маленькая. // Korkmayınız, köpek küçük
    Telefonunu unutma! = Не забудь телефон! // Telefonu unutma!
    Lütfen buraya oturun. = Садитесь сюда, пожалуйста. // Lütfen buraya oturunuz. // Buraya oturun, lütfen // Buraya oturunuz, lütfen
    Pencereyi aç, lütfen. = Открой окно, пожалуйста. // Lütfen pencereyi aç
    Bu durakta inmeyin. = Не выходите на этой остановке. // Bu durakta inmeyiniz.
    Bana bir bardak su getirin. = Принесите мне стакан воды. // Bana bir bardak su getiriniz.
    Köprüye kadar düz gidin. = Идите прямо до моста. // Köprüye kadar düz gidiniz. // Köprüye kadar düz yürüyün.
    Çocuklar bahçede oynasın. = Пусть дети поиграют в саду. // Çocuklar bahçede oynasınlar.
    Beni bekleme, geç geleceğim. = Не жди меня, я приду поздно. // Beni bekleme, geç geliyorum
    Yemekten önce ellerinizi yıkayın. = Вымойте руки перед едой. // Yemekten önce ellerinizi yıkayınız. // Yemek yemeden önce ellerinizi yıkayın
    Yağmur yağıyor, şemsiyeni al. = Идёт дождь, возьми зонт. // Yağmur yağıyor, şemsiye al // Yağmur var, şemsiyeni al // Yağmur var, şemsiye al
    Film sekizde başlıyor, geç kalma! = Фильм начинается в восемь, не опаздывай! // Film saat sekizde başlıyor, geç kalma!
    Sağda değil, solda durun. = Остановитесь не справа, а слева. // Sağda değil, solda durunuz.
    Adını ve telefon numaranı yaz. = Напиши своё имя и номер телефона. // İsmini ve telefon numaranı yaz
    Kendinize şık bir ceket alın. = Купите себе стильный пиджак. // Kendinize şık bir ceket alınız.
    Rehber bize Karadeniz'i anlatsın. = Пусть гид расскажет нам о Чёрном море. // Rehber bize Karadeniz hakkında bir şeyler anlatsın. // Rehber Karadeniz'i bize anlatsın.
    Kimseye söyleme, bu bir sürpriz! = Никому не говори, это сюрприз! // Hiç kimseye söyleme, bu bir sürpriz!
    Yavaş yürüyün, yol karlı. = Идите медленно, дорога в снегу. // Yavaş gidin, yol karlı.
    Şu caddeyi geçin, sonra sola dönün. = Перейдите вон тот проспект, потом поверните налево. // Şu caddeyi geçiniz, sonra sola dönünüz
    Bizi merak etmeyin, biz iyiyiz. = Не волнуйтесь за нас, у нас всё хорошо. // Bizi merak etmeyin, her şey iyi
    Bankadan sola dönün ve aşağı inin. = У банка поверните налево и спуститесь вниз. // Bankadan sola dönün, aşağı inin // Bankadan sola dönüp aşağı inin // Bankadan sola dönünüz ve aşağı ininiz
    Çok yoruldun, bugün evde kal ve dinlen. = Ты очень устал, останься сегодня дома и отдохни. // Çok yorgunsun, bugün evde kal ve dinlen // Çok yoruldun, bugün evde kal, dinlen`]],
    d: [[`Вы говорили это другу. Теперь обратитесь на «вы»`, `
    Sabah erken kalk. => Sabah erken kalkın. // Sabah erken kalkınız. = Встаньте утром пораньше.
    Çantanı masaya koyma. => Çantanızı masaya koymayın. // Çantanızı masaya koymayınız. = Не кладите сумку на стол.
    Anneni ara. => Annenizi arayın. // Annenizi arayınız. = Позвоните маме.
    Taksiye bin, metroya binme. => Taksiye binin, metroya binmeyin. // Taksiye bininiz, metroya binmeyiniz = Садитесь в такси, а не в метро.
    Akşamları tatlı yeme. => Akşamları tatlı yemeyin. // Akşamları tatlı yemeyiniz. = Не ешьте по вечерам сладкого.
    Bana yardım et. => Bana yardım edin. // Bana yardım ediniz. = Помогите мне.
    Elini ver, korkma. => Elinizi verin, korkmayın. // Elinizi veriniz, korkmayınız = Дайте руку, не бойтесь.
    Şapkanı unutma, güneş var. => Şapkanızı unutmayın, güneş var. // Şapkanızı unutmayınız, güneş var. = Не забудьте шляпу, солнечно.
    Kahveni iç, sonra gidelim. => Kahvenizi için, sonra gidelim. // Kahvenizi içiniz, sonra gidelim. = Допейте кофе, потом пойдём.
    Kendine yeni bir mont al. => Kendinize yeni bir mont alın. // Kendinize yeni bir mont alınız. = Купите себе новую куртку.
    Işığı kapat ve uyu. => Işığı kapatın ve uyuyun. // Işığı kapatınız ve uyuyunuz = Выключите свет и спите.
    Bu soruyu ona sorma. => Bu soruyu ona sormayın. // Bu soruyu ona sormayınız. = Не задавайте ему этот вопрос.
    Geri git, sağa dön. => Geri gidin, sağa dönün. // Geri gidiniz, sağa dönünüz = Идите назад и поверните направо.
    Burada biraz dinlen. => Burada biraz dinlenin. // Burada biraz dinleniniz. = Отдохните здесь немного.`], [`Запретите это тому же человеку`, `
    Bu kapıdan girin. => Bu kapıdan girmeyin. // Bu kapıdan girmeyiniz. = Не входите через эту дверь.
    Beni gece ara. => Beni gece arama. = Не звони мне ночью.
    Kırmızı ışıkta geçin. => Kırmızı ışıkta geçmeyin. // Kırmızı ışıkta geçmeyiniz. = Не переходите на красный свет.
    Şarkı söyle. => Şarkı söyleme. = Не пой.
    Bavulları buraya koyun. => Bavulları buraya koymayın. // Bavulları buraya koymayınız. = Не ставьте чемоданы сюда.
    Ona şifreyi söyleyin. => Ona şifreyi söylemeyin. // Ona şifreyi söylemeyiniz. = Не говорите ему пароль.
    Derste telefonda konuş. => Derste telefonda konuşma. = Не разговаривай на уроке по телефону.
    Köşede dur. => Köşede durma. = Не стой на углу.
    Çocuk dondurma yesin. => Çocuk dondurma yemesin. = Пусть ребёнок не ест мороженое.
    Misafirler beklesin. => Misafirler beklemesin. // Misafirler beklemesinler. = Пусть гости не ждут.
    Bu gölde yüzün. => Bu gölde yüzmeyin. // Bu gölde yüzmeyiniz. = Не купайтесь в этом озере.
    Çorbaya tuz ekle. => Çorbaya tuz ekleme. = Не добавляй в суп соль.
    Perdeleri açın. => Perdeleri açmayın. // Perdeleri açmayınız. = Не открывайте шторы.
    Ali bu filmi izlesin. => Ali bu filmi izlemesin. = Пусть Али не смотрит этот фильм.`]]}, {a: [[`Поставьте глагол в форму на -ıp: «сделав одно, …»`, `
    inmek => inip = выйдя (из автобуса)
    açmak => açıp = открыв
    oturmak => oturup = сев
    görmek => görüp = увидев
    yıkamak => yıkayıp = помыв
    uyumak => uyuyup = поспав
    söylemek => söyleyip = сказав
    sormak => sorup = спросив
    düşünmek => düşünüp = подумав
    kapatmak => kapatıp = закрыв
    vermek => verip = отдав
    toplamak => toplayıp = собрав
    buluşmak => buluşup = встретившись
    giymek => giyip = надев
    koymak => koyup = положив
    üflemek => üfleyip = задув
    dinlenmek => dinlenip = отдохнув
    kaybetmek => kaybedip = потеряв
    seyretmek => seyredip = посмотрев
    telefon etmek => telefon edip = позвонив
    koşmak => koşup = побежав
    temizlemek => temizleyip = убрав
    aramak => arayıp = поискав
    yemek => yiyip = съев`]],
    b: [[``, `
    Müzeden {çıkıp|çıkip|çıkup:çıkmak} meydana yürüdük. = Выйдя из музея, мы пошли на площадь. // Müzeden çıkıp meydana gittik // Müzeden çıktıktan sonra meydana yürüdük // Müzeden çıktıktan sonra meydana gittik
    Kabataş'ta tramvaya {binip|binıp|bindip:binmek} Sultanahmet'te inin. = В Кабаташе сядьте на трамвай и выйдите в Султанахмете. // Kabataş'ta tramvaya binin ve Sultanahmet'te inin // Kabataş'ta tramvaya binin, Sultanahmet'te inin
    Murat beni {arayıp|araıp|arıyıp:aramak} otelin adını sordu. = Мурат позвонил мне и спросил название отеля. // Murat beni aradı ve otelin adını sordu // Murat bana telefon etti ve otelin adını sordu // Murat bana telefon edip otelin adını sordu
    Şu meydanı {geçip|geçıp|geçüp:geçmek} sola dönün. = Пройдите вон ту площадь и поверните налево. // Şu meydanı geçin ve sola dönün // Şu meydanı geçin, sonra sola dönün
    İskeleye {gidip|gitip|gidıp:gitmek} vapuru bekleyelim. = Пойдём на пристань и подождём паром. // İskeleye gidelim ve vapuru bekleyelim
    Biraz {düşünüp|düşünip|düşünyüp:düşünmek} cevap verdim. = Немного подумав, я ответила. // Biraz düşündükten sonra cevap verdim
    Bir kafede {oturup|oturıp|oturdup:oturmak} haritaya baktık. = Мы сели в кафе и посмотрели карту. // Bir kafede oturduk ve haritaya baktık // Bir kafeye oturup haritaya baktık
    Elif ceketini {giyip|giyıp|giydip:giymek} dışarı çıktı. = Элиф надела пиджак и вышла на улицу. // Elif ceketini giydi ve dışarı çıktı
    Yolu manava {sorup|sorıp|soruyup:sormak} bulduk. = Мы нашли дорогу, спросив у зеленщика. // Manava sorup yolu bulduk
    Yarım saat {yürüyüp|yürüüp|yürüyip:yürümek} limana geldik. = Пройдя полчаса пешком, мы вышли к порту. // Yarım saat yürüdükten sonra limana geldik // Yarım saat yürüdükten sonra limana vardık // Yarım saat yürüyüp limana vardık
    Müşteriye telefon {edip|etip|edıp:etmek} özür diledim. = Я позвонила клиенту и извинилась. // Müşteriyi arayıp özür diledim // Müşteriye telefon ettim ve özür diledim // Müşteriyi aradım ve özür diledim
    Hediyeleri {alıp|alip|alyıp:almak} postaneye gittik. = Мы взяли подарки и пошли на почту. // Hediyeleri aldık ve postaneye gittik
    Otobüsten inip eczaneye {uğradım|uğrayıp|uğradıp:uğramak}. = Выйдя из автобуса, я зашла в аптеку. // Otobüsten indikten sonra eczaneye uğradım
    Tramvayla buraya yirmi {dakikada|dakikaya|dakikadan:dakika} geldik. = На трамвае мы доехали сюда за двадцать минут. // Buraya tramvayla yirmi dakikada geldik
    Affedersiniz, bu vapur {Kadıköy'e|Kadıköy'de|Kadıköy'ü:Kadıköy} gidiyor mu? = Извините, этот паром идёт в Кадыкёй?
    Limandan otele {yürüyerek|yürüyarak|yürürek:yürümek} geldik. = От порта до отеля мы дошли пешком. // Limandan otele yürüyerek gittik // Limandan otele yürüdük // Otele limandan yürüyerek geldik // Otele limandan yürüyerek gittik
    Çocuk dondurmasını {yiyip|yeyip|yeip:yemek} annesinin yanına koştu. = Ребёнок съел мороженое и побежал к маме. // Çocuk dondurmasını yedi ve annesinin yanına koştu // Çocuk dondurmayı yiyip annesinin yanına koştu
    Yanlış durakta {inip|iniyip|indip:inmek} kayboldum. = Я вышла не на той остановке и заблудилась. // Yanlış durakta indim ve kayboldum
    Haritayı {açıp|açip|açyıp:açmak} yolu bulalım. = Давай откроем карту и найдём дорогу. // Haritayı açalım ve yolu bulalım // Haritaya bakıp yolu bulalım
    Kız Kulesi'ni {görüp|görip|gördüp:görmek} Üsküdar'a döndüler. = Посмотрев Девичью башню, они вернулись в Ускюдар. // Kız Kulesi'ni gördükten sonra Üsküdar'a döndüler // Kız Kulesi'ni gezip Üsküdar'a döndüler
    Anahtarı {kaybedip|kaybetip|kaybedüp:kaybetmek} kapıda kaldık. = Мы потеряли ключ и остались за дверью. // Anahtarı kaybedip kapının önünde kaldık. // Anahtarı kaybettik ve kapıda kaldık. // Anahtarı kaybettik ve kapının önünde kaldık.
    Rehberi takip {edip|etip|ediyip:etmek} sarayın içine girdik. = Мы пошли за гидом и вошли во дворец. // Rehberi takip ettik ve sarayın içine girdik // Rehberi takip edip saraya girdik // Rehberi takip ettik ve saraya girdik
    Bulaşıkları {yıkayıp|yıkaıp|yıkayup:yıkamak} yattım. = Я помыла посуду и легла спать. // Bulaşıkları yıkadım ve yattım // Bulaşıkları yıkadıktan sonra yattım`]],
    c: [[``, `
    Kapıyı açıp dışarı çıktım. = Открыв дверь, я вышла на улицу. // Kapıyı açtıktan sonra dışarı çıktım
    Eve gelip hemen yattım. = Придя домой, я сразу легла. // Eve dönüp hemen yattım // Eve geldikten sonra hemen yattım // Eve döndükten sonra hemen yattım
    Affedersiniz, vapur iskelesi nerede? = Извините, где пристань парома? // Affedersiniz, vapur iskelesi nerededir?
    Haritaya bakıp yolu bulduk. = Посмотрев на карту, мы нашли дорогу. // Haritaya baktıktan sonra yolu bulduk
    Kız Kulesi'ne nasıl gidebilirim? = Как мне добраться до Девичьей башни? // Kız Kulesi'ne nasıl gidilir
    Taksiye binip on dakikada geldim. = Сев в такси, я доехала за десять минут. // Taksiye binip on dakikada gittim // Taksiye bindim ve on dakikada geldim // Taksiye bindikten sonra on dakikada geldim
    Telefonu alıp Murat'ı aradı. = Взяв телефон, он позвонил Мурату. // Telefonu alıp Murat'a telefon etti // Telefonu aldı ve Murat'ı aradı // Telefonunu alıp Murat'ı aradı
    Meydana kadar yürüyüp sağa dönün. = Дойдя до площади, поверните направо. // Meydana kadar gidip sağa dönün. // Meydana gidip sağa dönün // Meydana gelip sağa dönün
    Bu vapur Anadolu yakasına gidiyor mu? = Этот паром идёт на анатолийскую сторону?
    Yolu sorup düz gittik. = Спросив дорогу, мы пошли прямо. // Yolu sorup düz yürüdük // Yolu sorduktan sonra düz gittik // Yolu sorduktan sonra düz yürüdük
    Hangi iskelede inmem lazım? = На какой пристани мне нужно выйти? // Hangi iskelede inmem gerek // Hangi iskelede inmem gerekiyor // Hangi iskelede inmeliyim
    Çay içip pastaneden çıktılar. = Выпив чаю, они вышли из кондитерской. // Çay içtikten sonra pastaneden çıktılar
    Toplantıdan çıkıp seni arayacağım. = Выйдя с собрания, я тебе позвоню. // Toplantıdan çıkıp sana telefon edeceğim // Toplantıdan çıktıktan sonra seni arayacağım // Toplantıdan çıktıktan sonra sana telefon edeceğim
    Erken kalkıp denizde yüzdük. = Встав пораньше, мы искупались в море. // Erken kalkıp denize girdik // Erken kalktıktan sonra denizde yüzdük // Erken kalktıktan sonra denize girdik
    Buradan limana yürüyerek gitmek mümkün mü? = Отсюда можно дойти до порта пешком? // Limana buradan yürüyerek gitmek mümkün mü?
    Hasan Bey gazeteyi okuyup bana verdi. = Прочитав газету, Хасан-бей отдал её мне. // Hasan Bey gazeteyi okuyup onu bana verdi // Hasan Bey gazeteyi okuduktan sonra bana verdi
    Kapalıçarşı'da dolaşıp hediye aldık. = Побродив по Гранд-базару, мы купили подарки. // Kapalıçarşı'da dolaşıp hediyeler aldık. // Kapalıçarşı'da gezip hediye aldık. // Kapalıçarşı'da gezip hediyeler aldık. // Kapalıçarşı'da dolaştıktan sonra hediye aldık // Kapalıçarşı'da dolaştıktan sonra hediyeler aldık // Kapalıçarşı'da gezdikten sonra hediye aldık // Kapalıçarşı'da gezdikten sonra hediyeler aldık
    Postaneye uğrayıp mektupları verdim. = Зайдя на почту, я отдала письма. // Postaneye uğradım ve mektupları verdim
    İstasyondan otele kaç dakikada geldiniz? = За сколько минут вы добрались от вокзала до отеля? // İstasyondan otele kaç dakikada gittiniz?
    Köprüye gelmeden önce sola dönün. = Поверните налево, не доходя до моста. // Köprüden önce sola dönün // Köprüye gelmeden sola dönün // Köprüyü geçmeden önce sola dönün // Köprüye varmadan önce sola dönün
    Bileti alıp karşı yakaya geçtim. = Купив билет, я переправилась на другой берег. // Bileti alıp karşıya geçtim. // Bilet alıp karşı yakaya geçtim // Bilet alıp karşıya geçtim // Bileti aldıktan sonra karşı yakaya geçtim // Bileti aldıktan sonra karşıya geçtim // Bilet aldıktan sonra karşı yakaya geçtim // Bilet aldıktan sonra karşıya geçtim
    Eti yıkayıp büyük tencereye koydum. = Помыв мясо, я положила его в большую кастрюлю. // Eti yıkadıktan sonra büyük tencereye koydum
    Dün çarşıda kaybolup otele geç döndük. = Заблудившись вчера на рынке, мы поздно вернулись в отель. // Dün çarşıda kaybolup otele geç geldik // Dün çarşıda kaybolduktan sonra otele geç döndük`]],
    d: [[`Соедините две фразы в одну без союза ve`, `
    Çantamı aldım. Evden çıktım. => Çantamı alıp evden çıktım. = Я взяла сумку и вышла из дома.
    Sağa dönün. Merdivenden inin. => Sağa dönüp merdivenden inin. = Поверните направо и спуститесь по лестнице.
    Otele gidelim. Biraz dinlenelim. => Otele gidip biraz dinlenelim. = Пойдём в отель и немного отдохнём.
    Çocuk koştu. Kapıyı açtı. => Çocuk koşup kapıyı açtı. = Ребёнок побежал и открыл дверь.
    Soğanı doğra. Tavaya koy. => Soğanı doğrayıp tavaya koy. = Порежь лук и положи на сковороду.
    Duş alıyorum. Kahvaltı ediyorum. => Duş alıp kahvaltı ediyorum. = Я принимаю душ и завтракаю.
    Yarın erken kalkacağız. Göle gideceğiz. => Yarın erken kalkıp göle gideceğiz. = Завтра мы рано встанем и поедем на озеро.
    Rehberi dinlediler. Fotoğraf çektiler. => Rehberi dinleyip fotoğraf çektiler. = Они послушали гида и сделали фотографии.
    Kahveni iç. Beni takip et. => Kahveni içip beni takip et. = Допей кофе и иди за мной.
    Yemeği yedik. Hesabı istedik. => Yemeği yiyip hesabı istedik. = Мы поели и попросили счёт.
    Elif bana baktı. Güldü. => Elif bana bakıp güldü. = Элиф посмотрела на меня и засмеялась.
    Vapurdan ineceksiniz. Düz gideceksiniz. => Vapurdan inip düz gideceksiniz. = Вы сойдёте с парома и пойдёте прямо.
    Müdür toplantıyı bitirdi. Ofisine döndü. => Müdür toplantıyı bitirip ofisine döndü. = Директор закончил собрание и вернулся в свой офис.
    Bu akşam bize uğra. Bir çay iç. => Bu akşam bize uğrayıp bir çay iç. = Зайди к нам сегодня вечером и выпей чаю.
    Bankaya girdi. Para çekti. => Bankaya girip para çekti. = Он зашёл в банк и снял деньги.
    Arkadaşlarımla buluştum. Sinemaya gittim. => Arkadaşlarımla buluşup sinemaya gittim. = Я встретилась с друзьями и пошла в кино.`]]}],
  t17: [{a: [[`Скажите, что у кого болит`, `
    burun, sen => burnun ağrıyor = у тебя болит нос
    diş, siz => dişiniz ağrıyor = у вас болит зуб
    karın, o => karnı ağrıyor = у него болит живот
    boğaz, siz => boğazınız ağrıyor = у вас болит горло
    kulak, o => kulağı ağrıyor = у него болит ухо
    omuz, ben => omzum ağrıyor = у меня болит плечо // omuzum ağrıyor
    boyun, sen => boynun ağrıyor = у тебя болит шея
    ayak, siz => ayağınız ağrıyor = у вас болит нога (стопа)
    mide, o => midesi ağrıyor = у него болит желудок
    göğüs, o => göğsü ağrıyor = у него болит грудь
    bacak, sen => bacağın ağrıyor = у тебя болит нога
    bel, siz => beliniz ağrıyor = у вас болит поясница
    parmak, ben => parmağım ağrıyor = у меня болит палец
    ağız, ben => ağzım ağrıyor = у меня болит рот
    baş, biz => başımız ağrıyor = у нас болит голова
    Murat, sırt => Murat'ın sırtı ağrıyor = у Мурата болит спина
    Ayşe, diz => Ayşe'nin dizi ağrıyor = у Айше болит колено
    annem, kol => annemin kolu ağrıyor = у мамы болит рука
    kızınız, kulak => kızınızın kulağı ağrıyor = у вашей дочки болит ухо
    çocuk, karın => çocuğun karnı ağrıyor = у ребёнка болит живот
    kim, diş, ? => kimin dişi ağrıyor? = у кого болит зуб?`], [`Скажите, сколько времени это продолжается: «уже …» или «с …»`, `
    bir hafta, уже => bir haftadır = уже неделю
    üç ay, уже => üç aydır = уже три месяца
    on dakika, уже => on dakikadır = уже десять минут
    beş yıl, уже => beş yıldır = уже пять лет
    iki gün, уже => iki gündür = уже два дня
    yarım saat, уже => yarım saattir = уже полчаса
    dört yüz yıl, уже => dört yüz yıldır = уже четыреста лет
    kaç gün, уже, ? => kaç gündür? = сколько уже дней?
    bir buçuk ay, уже => bir buçuk aydır = уже полтора месяца
    pazartesi, с => pazartesiden beri = с понедельника
    geçen hafta, с => geçen haftadan beri = с прошлой недели
    nisan, с => nisandan beri = с апреля
    saat beş, с => saat beşten beri = с пяти часов
    yılbaşı, с => yılbaşından beri = с Нового года
    akşam, с => akşamdan beri = с вечера
    mart, с => marttan beri = с марта
    bu sabah, с => bu sabahtan beri = с сегодняшнего утра
    toplantı, с => toplantıdan beri = с самого собрания
    düğün, с => düğünden beri = со свадьбы`]],
    b: [[``, `
    Dünden beri {karnım|karınım|karnımı:karın} ağrıyor. = У меня со вчерашнего дня болит живот.
    Senin {burnun|burunun|burnunu:burun} akıyor, hasta mısın? = У тебя течёт из носа, ты болеешь?
    Babamın {beli|belim|belini:bel} ağrıyor, yürümek istemiyor. = У папы болит поясница, он не хочет ходить.
    {Annemin|Annem|Anneme:annem} başı çok ağrıyor. = У мамы сильно болит голова.
    Üç {gündür|gündır|günden:gün} evden çıkmıyorum. = Я уже три дня не выхожу из дома.
    {Cumadan|Cumaya|Cumadır:cuma} beri ateşim var. = С пятницы у меня температура.
    Ben kendimi çok kötü {hissediyorum|hissetiyorum|hissediyor:hissetmek}. = Я чувствую себя очень плохо.
    Murat bugün {kendini|kendimi|kendine:kendi} iyi hissetmiyor. = Мурат сегодня плохо себя чувствует.
    Siz {kendinizi|kendini|kendinize:kendi} yorgun mu hissediyorsunuz? = Вы чувствуете себя усталым? // Kendinizi yorgun hissediyor musunuz
    Oğlum geçen hafta grip {oldu|etti|oldı:olmak}. = Мой сын на прошлой неделе заболел гриппом.
    Siz ne zamandan beri {öksürüyorsunuz|öksürdünüz|öksürüyorsünüz:öksürmek}? = С каких пор вы кашляете? // Ne zamandır öksürüyorsunuz
    Bütün gün oturuyor, bu yüzden {boynu|boyunu|boynunu:boyun} ağrıyor. = Он весь день сидит, поэтому у него болит шея.
    Doktor bey, bu {omzum|omzun|omzumu:omuz} çok ağrıyor. = Доктор, у меня очень болит вот это плечо. // Doktor bey, bu omuzum çok ağrıyor. // Doktor bey, benim bu omzum çok ağrıyor.
    Çocuğun {alnı|alını|alnını:alın} çok sıcak. = У ребёнка очень горячий лоб.
    Altı {aydır|aydan|ayda:ay} bu şirkette çalışıyorum. = Я уже шесть месяцев работаю в этой фирме. // Altı aydır bu firmada çalışıyorum. // Bu şirkette altı aydır çalışıyorum. // Bu firmada altı aydır çalışıyorum.
    Dişin mi ağrıyor, {kulağın|kulakın|kulağını:kulak} mı? = У тебя зуб болит или ухо? // Dişin mi ağrıyor yoksa kulağın mı // Dişin mi kulağın mı ağrıyor
    Hasan Bey, sizin {ateşiniz|ateşin|ateşinız:ateş} var mı? = Хасан-бей, у вас есть температура?
    Geçen {yıldan|yıldır|yılda:yıl} beri spor yapıyorum. = Я занимаюсь спортом с прошлого года. // Geçen seneden beri spor yapıyorum
    Dedemin {kalbi|kalpi|kalbini:kalp} çok güçlü, her gün koşuyor. = У дедушки очень сильное сердце, он бегает каждый день. // Dedemin çok güçlü bir kalbi var, her gün koşuyor
    İki saattir {bekliyoruz|bekledik|bekleyeceğiz:beklemek}, doktor hâlâ gelmedi. = Мы ждём уже два часа, а врач всё ещё не пришёл.
    Çok yürüdüm, {ayaklarım|ayaklarımı|ayaklarımın:ayak} ağrıyor. = Я много ходила, у меня болят ноги.
    Saat {üçten|üçtür|üçe:üç} beri seni arıyorum! = Я звоню тебе с трёх часов! // Saat üçten beri sana telefon ediyorum // Üçten beri seni arıyorum
    Sizin {göğsünüz|göğüsünüz|göğsü:göğüs} ağrıyor mu? = У вас болит грудь?`]],
    c: [[``, `
    Bacaklarım çok ağrıyor. = У меня сильно болят ноги. // Ayaklarım çok ağrıyor.
    Boynun mu ağrıyor? = У тебя болит шея? // Boynun ağrıyor mu?
    Babamın midesi ağrıyor. = У папы болит желудок.
    Kimin başı ağrıyor? = У кого болит голова?
    Geçen ay grip oldum. = В прошлом месяце я заболела гриппом.
    Pazartesiden beri hastayım. = Я болею с понедельника.
    Kendimi çok iyi hissediyorum. = Я чувствую себя очень хорошо.
    Kaç gündür ateşiniz var? = Сколько дней у вас температура?
    Bugün kendinizi nasıl hissediyorsunuz? = Как вы себя сегодня чувствуете?
    Sağ gözüm iyi görmüyor. = У меня плохо видит правый глаз. // Sağ gözüm kötü görüyor
    Beş yıldır Antalya'da yaşıyoruz. = Мы уже пять лет живём в Анталье. // Beş yıldır Antalya'da oturuyoruz. // Beş senedir Antalya'da yaşıyoruz // Beş senedir Antalya'da oturuyoruz
    Hasta değilim, sadece yorgunum. = Я не больна, просто устала. // Hasta değilim, yalnızca yorgunum
    Uçakta kulaklarım ağrıyor. = В самолёте у меня болят уши.
    Doktor kalbimi dinledi. = Врач послушал моё сердце.
    Sabahtan beri hiçbir şey yemedim. = Я с утра ничего не ела. // Sabahtan beri bir şey yemedim
    Parmağını mı kestin? = Ты порезал палец? // Parmağını kestin mi?
    Onun omuzları çok geniş. = У него очень широкие плечи. // Omuzları çok geniş
    İki saattir telefonda konuşuyor. = Он уже два часа говорит по телефону. // Telefonda iki saattir konuşuyor
    Ağzını aç, boğazına bakayım. = Открой рот, я посмотрю твоё горло. // Ağzını aç, boğazına bakacağım.
    Çok oturuyorum, bu yüzden belim ağrıyor. = Я много сижу, поэтому у меня болит поясница. // Çok oturuyorum, bu nedenle belim ağrıyor
    Kızımın kulağı dün geceden beri ağrıyor. = У моей дочки со вчерашней ночи болит ухо. // Dün geceden beri kızımın kulağı ağrıyor
    Denizde çok yüzdüm, şimdi kollarım ağrıyor. = Я много плавала в море, теперь у меня болят руки. // Denizde çok yüzdüm, şimdi ellerim ağrıyor.
    Geçmiş olsun, ne zamandan beri öksürüyorsun? = Выздоравливай! С каких пор ты кашляешь? // Geçmiş olsun, ne zamandır öksürüyorsun?`]],
    d: [[`Ответьте на вопрос полной фразой, слова для ответа в скобках`, `
    Nereniz ağrıyor? (omuz) => Omzum ağrıyor. = У меня болит плечо.
    Ne zamandan beri öksürüyorsun? (çarşamba) => Çarşambadan beri öksürüyorum. = Я кашляю со среды.
    Ne zamandır İstanbul'da yaşıyorsunuz? (on yıl) => On yıldır İstanbul'da yaşıyorum. // On yıldır İstanbul'da yaşıyoruz. = Я живу в Стамбуле уже десять лет.
    Ali'nin neresi ağrıyor? (karın) => Ali'nin karnı ağrıyor. // Karnı ağrıyor = У Али болит живот.
    Kaç gündür ateşin var? (dört gün) => Dört gündür ateşim var. = У меня уже четыре дня температура.
    Kendini nasıl hissediyorsun? (kötü) => Kendimi kötü hissediyorum. = Я плохо себя чувствую.
    Çocuk kaç saattir uyuyor? (dokuz saat) => Çocuk dokuz saattir uyuyor. // Dokuz saattir uyuyor = Ребёнок спит уже девять часов.
    Annenizin neresi ağrıyor? (bacaklar) => Annemin bacakları ağrıyor. // Bacakları ağrıyor = У мамы болят ноги.
    Ne zamandır evlisiniz? (üç ay) => Üç aydır evliyiz. // Üç aydır evliyim = Мы женаты уже три месяца.
    Murat kendini nasıl hissediyor? (çok iyi) => Murat kendini çok iyi hissediyor. // Kendini çok iyi hissediyor = Мурат чувствует себя очень хорошо.
    Ne zamandan beri bekliyorsunuz? (saat iki) => Saat ikiden beri bekliyoruz. // Saat ikiden beri bekliyorum. // İkiden beri bekliyoruz // İkiden beri bekliyorum = Мы ждём с двух часов.
    Kızınızın neresi ağrıyor? (kulak) => Kızımın kulağı ağrıyor. // Kulağı ağrıyor = У дочки болит ухо.
    Ne zamandan beri burnun akıyor? (dün akşam) => Dün akşamdan beri burnum akıyor. = У меня со вчерашнего вечера течёт из носа.
    Müdür ne zamandır hasta? (bir hafta) => Müdür bir haftadır hasta. // Bir haftadır hasta = Директор болеет уже неделю.`], [`Скажите то же самое о другом человеке, он назван в скобках`, `
    Bacağım çok acıyor. (sen) => Bacağın çok acıyor. = У тебя сильно болит нога.
    Kendimi yorgun hissediyorum. (Elif) => Elif kendini yorgun hissediyor. = Элиф чувствует себя усталой.
    Ağzımı açtım. (çocuk) => Çocuk ağzını açtı. = Ребёнок открыл рот.
    Karnın ağrıyor mu? (siz) => Karnınız ağrıyor mu? = У вас болит живот?
    Grip oldum, burnum akıyor. (sen) => Grip oldun, burnun akıyor. = Ты заболел гриппом, у тебя течёт из носа.
    Göğsüm ağrıyor. (dedem) => Dedemin göğsü ağrıyor. = У дедушки болит грудь.
    Kendini iyi hissediyor musun? (siz) => Kendinizi iyi hissediyor musunuz? = Вы хорошо себя чувствуете?
    Parmağım acıyor. (Ali) => Ali'nin parmağı acıyor. = У Али болит палец.
    Kulaklarım iyi duyuyor. (babaannem) => Babaannemin kulakları iyi duyuyor. = У бабушки хороший слух.
    Miden ağrıyor, çünkü çok yedin. (ben) => Midem ağrıyor, çünkü çok yedim. = У меня болит желудок, потому что я много съела.
    Üç gündür ateşim var. (biz) => Üç gündür ateşimiz var. = У нас уже три дня температура.
    Elif'in alnı sıcak. (siz) => Alnınız sıcak. // Sizin alnınız sıcak = У вас горячий лоб.
    Dizim ağrıyor, koşmuyorum. (Murat) => Murat'ın dizi ağrıyor, koşmuyor. = У Мурата болит колено, он не бегает.
    Kalbim iyi çalışıyor. (siz) => Kalbiniz iyi çalışıyor. = Сердце у вас хорошо работает.`]]}, {a: [[`Скажите «надо» аффиксом -malı или -meli; «не» значит «не следует», «?» вопрос`, `
    içmek, biz => içmeliyiz = нам надо пить
    çalışmak, sen => çalışmalısın = тебе надо работать
    dinlenmek, siz => dinlenmelisiniz = вам надо отдохнуть
    uyumak, ben => uyumalıyım = мне надо поспать
    beklemek, onlar => beklemeliler // beklemeli = им надо подождать
    aramak, o => aramalı = ему надо позвонить
    acele etmek, biz => acele etmeliyiz = нам надо поторопиться
    söylemek, sen => söylemelisin = тебе надо сказать
    almak, siz => almalısınız = вам надо взять
    koşmak, sen, не => koşmamalısın = тебе не следует бегать
    unutmak, ben, не => unutmamalıyım = мне нельзя забывать
    yemek, siz, не => yememelisiniz = вам не следует есть
    kalkmak, o, не => kalkmamalı = ему не следует вставать
    geç kalmak, biz, не => geç kalmamalıyız = нам нельзя опаздывать
    kalkmak, biz, ? => kalkmalı mıyız? = нам надо вставать?
    beklemek, ben, ? => beklemeli miyim? = мне надо ждать?
    dönmek, siz, ? => dönmeli misiniz? = вам надо вернуться?
    kalmak, o, ? => kalmalı mı? = ему надо остаться?
    almak, sen, ? => almalı mısın? = тебе надо купить?
    ne yapmak, biz, ? => ne yapmalıyız? = что нам делать?`], [`Скажите «нужно» со словом lazım`, `
    almak, ben => almam lazım = мне нужно купить
    çalışmak, biz => çalışmamız lazım = нам нужно работать
    yürümek, sen => yürümen lazım = тебе нужно ходить пешком
    dinlenmek, siz => dinlenmeniz lazım = вам нужно отдохнуть
    uyumak, o => uyuması lazım = ему нужно поспать
    yemek, o => yemesi lazım = ему нужно поесть
    görmek, onlar => görmeleri lazım = им нужно увидеть
    çıkmak, onlar => çıkmaları lazım = им нужно выйти
    konuşmak, biz => konuşmamız lazım = нам нужно поговорить
    karar vermek, siz => karar vermeniz lazım = вам нужно решить
    öğrenmek, ben => öğrenmem lazım = мне нужно узнать
    Ayşe, uyumak => Ayşe'nin uyuması lazım = Айше нужно поспать
    çocuk, iyileşmek => çocuğun iyileşmesi lazım = ребёнку нужно выздороветь
    annem, dinlenmek => annemin dinlenmesi lazım = маме нужно отдохнуть
    unutmak, sen, нельзя => unutmaman lazım = тебе нельзя забывать
    geç kalmak, biz, нельзя => geç kalmamamız lazım = нам нельзя опаздывать
    beklemek, siz, не обязательно => beklemeniz lazım değil = вам не обязательно ждать
    gelmek, sen, не обязательно => gelmen lazım değil = тебе не обязательно приходить
    acele etmek, без лица => acele etmek lazım = нужно поторопиться`]],
    b: [[``, `
    Başın ağrıyor, biraz {uyumalısın|uyumelisin|uyumalıyız:uyumak, -malı/-meli}. = У тебя болит голова, тебе надо немного поспать. // Başın ağrıyor, biraz uyuman lazım // Başın ağrıyor, biraz uyuman gerek // Başın ağrıyor, biraz uyuman gerekiyor
    Ben bu ilacı her sabah {içmeliyim|içmeliyım|içmelim:içmek, -malı/-meli}. = Мне надо принимать это лекарство каждое утро. // Bu ilacı her sabah içmem lazım // Bu ilacı her sabah içmem gerek // Bu ilacı her sabah içmem gerekiyor // Her sabah bu ilacı içmeliyim
    Siz çok çalışıyorsunuz, {dinlenmelisiniz|dinlenmelisin|dinlenmalısınız:dinlenmek, -malı/-meli}. = Вы много работаете, вам надо отдохнуть. // Çok çalışıyorsunuz, dinlenmeniz lazım // Çok çalışıyorsunuz, dinlenmeniz gerek // Çok çalışıyorsunuz, dinlenmeniz gerekiyor
    Sınavdan önce geç {yatmamalısın|yatmalısın değil|yatmemelisin:yatmak, -malı/-meli}. = Перед экзаменом тебе не следует поздно ложиться. // Sınavdan önce geç yatmaman lazım // Sınavdan önce geç yatmaman gerek // Sınavdan önce geç yatmaman gerekiyor
    Eczaneden öksürük şurubu {almam|almalım|almayım:almak} lazım. = Мне нужно купить в аптеке сироп от кашля. // Eczaneden öksürük şurubu almam gerek // Eczaneden öksürük şurubu almam gerekiyor // Eczaneden öksürük şurubu almalıyım
    Dedemin bugün evde {kalması|kalmam|kalma:kalmak} lazım. = Дедушке сегодня нужно остаться дома. // Dedemin bugün evde kalması gerek // Dedemin bugün evde kalması gerekiyor // Dedem bugün evde kalmalı
    {Elif'in|Elif|Elif'e:Elif} bu hafta çok çalışması lazım. = На этой неделе Элиф нужно много работать. // Elif'in bu hafta çok çalışması gerek // Elif'in bu hafta çok çalışması gerekiyor // Elif bu hafta çok çalışmalı // Bu hafta Elif'in çok çalışması lazım // Bu hafta Elif'in çok çalışması gerek // Bu hafta Elif'in çok çalışması gerekiyor // Bu hafta Elif çok çalışmalı
    Bu hapı aç karnına {içmemelisiniz|içmamalısınız|içmelisiniz değil:içmek, -malı/-meli}. = Эту таблетку нельзя пить натощак. // Bu hapı aç karnına içmemeniz lazım // Bu hapı aç karnına içmemeniz gerek // Bu hapı aç karnına içmemeniz gerekiyor
    Bu şurubu {günde|günden|güne:gün} iki kez içmelisin. = Этот сироп нужно пить два раза в день. // Bu şurubu günde iki defa içmelisin // Bu şurubu günde iki kez içmen lazım // Bu şurubu günde iki kez içmen gerek // Bu şurubu günde iki kez içmen gerekiyor // Bu şurubu günde iki defa içmen lazım // Bu şurubu günde iki defa içmen gerek // Bu şurubu günde iki defa içmen gerekiyor
    Ali saat dokuzda {yatmalı|yatmeli|yatmalıyım:yatmak, -malı/-meli}. = Али надо ложиться в девять. // Ali dokuzda yatmalı. // Ali'nin saat dokuzda yatması lazım. // Ali'nin saat dokuzda yatması gerek. // Ali'nin saat dokuzda yatması gerekiyor. // Ali'nin dokuzda yatması lazım. // Ali'nin dokuzda yatması gerekiyor.
    Doktor bey, ben ne zaman {gelmeliyim|gelmeliyiz|gelmeliyım:gelmek, -malı/-meli}? = Доктор, когда мне прийти? // Doktor bey, ne zaman gelmem lazım // Doktor bey, ne zaman gelmem gerek // Doktor bey, ne zaman gelmem gerekiyor
    Sizin her gün biraz {yürümeniz|yürümen|yürümesi:yürümek} gerekiyor. = Вам нужно каждый день немного ходить. // Her gün biraz yürümeniz lazım // Her gün biraz yürümeniz gerek // Her gün biraz yürümelisiniz
    Biz muayene için {beklemeli|bekleme|beklemeliyiz:beklemek} miyiz? = Нам надо ждать осмотра? // Muayene için beklememiz lazım mı // Muayene için beklememiz gerekiyor mu // Muayene için beklememiz gerek mi
    Bizim taksi {bulmamız|bulmam|bulmalıyız:bulmak} lazım. = Нам нужно найти такси. // Taksi bulmamız gerek // Taksi bulmamız gerekiyor // Taksi bulmalıyız
    Ateşin var, senin bugün işe {gitmemen|gitmemem|gitmemesi:gitmek} lazım. = У тебя температура, тебе сегодня нельзя идти на работу. // Ateşin var, bugün işe gitmemen gerek // Ateşin var, bugün işe gitmemen gerekiyor // Ateşin var, bugün işe gitmemelisin
    Biz merdivende dikkat {etmeliyiz|etmeliyız|etmelik:etmek, -malı/-meli}. = На лестнице нам надо быть осторожнее. // Merdivende dikkat etmemiz lazım // Merdivende dikkat etmemiz gerek // Merdivende dikkat etmemiz gerekiyor // Merdivende dikkatli olmalıyız
    Saat altıda havalimanında {olmaları|olmamız|olmak:olmak} lazım. = Им нужно быть в аэропорту в шесть. // Onların altıda havalimanında olması lazım. // Onların saat altıda havalimanında olması lazım. // Altıda havalimanında olmaları lazım. // Saat altıda havaalanında olmaları lazım. // Saat altıda havalimanında olmaları gerek. // Saat altıda havalimanında olmaları gerekiyor. // Saat altıda havalimanında olmalılar. // Altıda havalimanında olmalılar.
    Reçete almam {gerekiyor|gerekiyorum|gerekiyorsun:gerekmek} mu? = Мне нужно взять рецепт? // Reçete almam lazım mı // Reçete almam gerek mi // Reçete almalı mıyım
    Halsizim, ne {yapmalıyım|yapmalı mıyım|yapmalım:yapmak}? = У меня нет сил, что мне делать? // Halsizim, ne yapmam lazım // Halsizim, ne yapmam gerek // Halsizim, ne yapmam gerekiyor
    {Bana|Benim|Beni:ben} bir ağrı kesici lazım. = Мне нужно обезболивающее. // Bana bir ağrı kesici gerek // Bana bir ağrı kesici gerekiyor // Ağrı kesiciye ihtiyacım var
    {Benim|Bana|Beni:ben} bugün eczaneye uğramam lazım. = Мне сегодня нужно зайти в аптеку. // Bugün eczaneye uğramam gerek // Bugün eczaneye uğramam gerekiyor // Bugün eczaneye uğramalıyım
    Çok yoruldun, senin artık {durman|durmam|durmanı:durmak} lazım. = Ты очень устал, тебе пора остановиться. // Çok yoruldun, artık durman gerek // Çok yoruldun, artık durman gerekiyor // Çok yoruldun, artık durmalısın
    Tansiyonu yüksek, tuzlu şeyler {yememeli|yemamalı|yemeli değil:yemek, -malı/-meli}. = У него высокое давление, ему нельзя есть солёное. // Tansiyonu yüksek, tuzlu şeyler yememesi lazım. // Tansiyonu yüksek, tuzlu şeyler yememesi gerek. // Tansiyonu yüksek, tuzlu şeyler yememesi gerekiyor. // Tansiyonu var, tuzlu şeyler yememeli.`]],
    c: [[``, `
    Bugün erken yatmalısın. = Сегодня тебе надо лечь пораньше. // Bugün erken yatman lazım. // Bugün erken yatman gerek. // Bugün erken yatman gerekiyor.
    Burada beklemek yasak. = Здесь ждать запрещено.
    Ne zaman gelmeliyim? = Когда мне надо прийти? // Ne zaman gelmem lazım? // Ne zaman gelmem gerek? // Ne zaman gelmem gerekiyor?
    Reçete lazım mı? = Рецепт нужен? // Reçete gerek mi? // Reçete gerekiyor mu?
    Dişçiden korkmamalısın. = Тебе не следует бояться стоматолога. // Dişçiden korkmaman lazım. // Dişçiden korkmaman gerek. // Dişçiden korkmaman gerekiyor.
    Bana bir öksürük şurubu lazım. = Мне нужен сироп от кашля. // Bana bir öksürük şurubu gerek // Bana bir öksürük şurubu gerekiyor // Öksürük şurubuna ihtiyacım var
    Bu mektubu bugün yazmam lazım. = Мне нужно написать это письмо сегодня. // Bu mektubu bugün yazmam gerek. // Bu mektubu bugün yazmam gerekiyor. // Bu mektubu bugün yazmalıyım.
    Acele etmen lazım değil. = Тебе не обязательно торопиться. // Acele etmen gerekmiyor. // Acele etmene gerek yok. // Acele etmen gerekmez.
    Ne kadar beklemeliyiz? = Сколько нам надо ждать? // Ne kadar beklememiz lazım? // Ne kadar beklememiz gerek? // Ne kadar beklememiz gerekiyor?
    Çocuk neden ilaç içmek istemiyor? = Почему ребёнок не хочет принимать лекарство? // Çocuk niçin ilaç içmek istemiyor?
    Annenin dinlenmesi lazım. = Твоей маме нужно отдохнуть. // Annenin dinlenmesi gerek. // Annenin dinlenmesi gerekiyor. // Annen dinlenmeli
    Yemekten sonra bu hapı iç. = Прими эту таблетку после еды. // Bu hapı yemeklerden sonra iç // Bu hapı tok karnına iç // Bu hapı yemekten sonra iç
    Toplantıya geç kalmamalıyız. = Нам нельзя опаздывать на собрание. // Toplantıya geç kalmamamız lazım. // Toplantıya geç kalmamamız gerek. // Toplantıya geç kalmamamız gerekiyor.
    Yarın sabah altıda kalkmamız lazım. = Завтра нам нужно встать в шесть утра. // Yarın sabah altıda kalkmamız gerek. // Yarın sabah altıda kalkmamız gerekiyor. // Yarın sabah altıda kalkmalıyız. // Yarın sabah saat altıda kalkmamız lazım // Yarın sabah saat altıda kalkmamız gerekiyor // Yarın sabah saat altıda kalkmalıyız // Yarın sabah saat altıda kalkmamız gerek
    Murat'ın acil servise gitmesi lazım. = Мурату нужно в отделение скорой помощи. // Murat'ın acil servise gitmesi gerek. // Murat'ın acil servise gitmesi gerekiyor. // Murat acil servise gitmeli
    Bir hafta evde kalmanız gerekiyor. = Вам нужно неделю побыть дома. // Bir hafta evde kalmanız lazım. // Bir hafta evde kalmanız gerek. // Bir hafta evde kalmalısınız. // Evde bir hafta kalmanız gerekiyor // Evde bir hafta kalmanız lazım // Evde bir hafta kalmanız gerek // Evde bir hafta kalmalısınız
    Dün iğne oldum, bugün daha iyiyim. = Вчера мне сделали укол, сегодня мне лучше. // Dün iğne oldum, bugün kendimi daha iyi hissediyorum
    Hepimizin bol bol su içmesi lazım. = Нам всем нужно пить много воды. // Hepimizin bol bol su içmesi gerek. // Hepimizin bol bol su içmesi gerekiyor. // Hepimiz bol bol su içmeliyiz // Hepimizin çok su içmesi lazım // Hepimizin çok su içmesi gerek // Hepimizin çok su içmesi gerekiyor // Hepimiz çok su içmeliyiz
    Kırmızı ışıkta geçmemelisiniz. = Вам нельзя переходить на красный свет. // Kırmızı ışıkta geçmemeniz lazım. // Kırmızı ışıkta geçmemeniz gerek. // Kırmızı ışıkta geçmemeniz gerekiyor.
    Halsizsin, doktora gitmen gerek. = У тебя нет сил, тебе нужно к врачу. // Halsizsin, doktora gitmen gerekiyor. // Halsizsin, doktora gitmen lazım. // Halsizsin, doktora gitmelisin.
    Önce sağlığımızı düşünmeliyiz. = Сначала нам надо думать о здоровье. // Önce sağlığımızı düşünmemiz lazım. // Önce sağlığımızı düşünmemiz gerek. // Önce sağlığımızı düşünmemiz gerekiyor.
    Ağrı kesici içmeden önce doktora sormalısın. = Прежде чем принимать обезболивающее, тебе надо спросить врача. // Ağrı kesici içmeden önce doktora sorman lazım. // Ağrı kesici içmeden önce doktora sorman gerekiyor. // Ağrı kesici içmeden önce doktora sorman gerek. // Ağrı kesici almadan önce doktora sormalısın. // Ağrı kesici almadan önce doktora sorman lazım. // Ağrı kesici almadan önce doktora sorman gerekiyor. // Ağrı kesici almadan önce doktora sorman gerek.
    Şimdi çıkmanız lazım, yoksa geç kalacaksınız. = Вам нужно выйти сейчас, иначе вы опоздаете. // Şimdi çıkmanız gerek, yoksa geç kalacaksınız. // Şimdi çıkmanız gerekiyor, yoksa geç kalacaksınız. // Şimdi çıkmalısınız, yoksa geç kalacaksınız. // Şimdi çıkmanız lazım, yoksa geç kalırsınız // Şimdi çıkmanız gerek, yoksa geç kalırsınız // Şimdi çıkmanız gerekiyor, yoksa geç kalırsınız // Şimdi çıkmalısınız, yoksa geç kalırsınız`]],
    d: [[`Скажите то же самое со словом lazım`, `
    Hemen çıkmalıyız. => Hemen çıkmamız lazım. = Нам нужно выйти немедленно.
    Bu şurubu içmelisin. => Bu şurubu içmen lazım. = Тебе нужно пить этот сироп.
    Kendime dikkat etmeliyim. => Kendime dikkat etmem lazım. = Мне нужно следить за собой.
    Murat erken kalkmalı. => Murat'ın erken kalkması lazım. = Мурату нужно рано встать.
    Doktoru beklemelisiniz. => Doktoru beklemeniz lazım. = Вам нужно подождать врача.
    Öğrenciler her gün okumalı. => Öğrencilerin her gün okuması lazım. // Öğrencilerin her gün okumaları lazım. = Ученикам нужно читать каждый день.
    Anahtarı bulmalıyım. => Anahtarı bulmam lazım. = Мне нужно найти ключ.
    Çocuk bu gece iyi uyumalı. => Çocuğun bu gece iyi uyuması lazım. = Ребёнку нужно хорошо выспаться этой ночью.
    Müşterilerle konuşmalıyız. => Müşterilerle konuşmamız lazım. = Нам нужно поговорить с клиентами.
    Ayşe biraz dinlenmeli. => Ayşe'nin biraz dinlenmesi lazım. = Айше нужно немного отдохнуть.
    Bunu unutmamalısın. => Bunu unutmaman lazım. = Тебе нельзя это забывать.
    Geç kalmamalıyım. => Geç kalmamam lazım. = Мне нельзя опаздывать.
    Bizi aramalılar. => Bizi aramaları lazım. = Им нужно нам позвонить.
    Saat beşte istasyonda olmalısınız. => Saat beşte istasyonda olmanız lazım. = В пять часов вам нужно быть на вокзале.
    Nereye gitmeliyiz? => Nereye gitmemiz lazım? = Куда нам нужно пойти?`], [`Дайте другу совет с аффиксом -malı или -meli; «нельзя» значит запрет`, `
    Başım çok ağrıyor. (biraz uyumak) => Biraz uyumalısın. = Тебе надо немного поспать.
    Bugün ateşim var. (evde kalmak) => Evde kalmalısın. = Тебе надо остаться дома.
    Dişim ağrıyor. (dişçiye gitmek) => Dişçiye gitmelisin. = Тебе надо к стоматологу.
    Çok yoruldum. (birkaç gün dinlenmek) => Birkaç gün dinlenmelisin. = Тебе надо отдохнуть несколько дней.
    Gözlerim ağrıyor. (bilgisayar kullanmak, нельзя) => Bilgisayar kullanmamalısın. = Тебе нельзя сидеть за компьютером.
    Yarın sınavım var. (geç yatmak, нельзя) => Geç yatmamalısın. = Тебе нельзя поздно ложиться.
    Uçağım sekizde. (altıda evden çıkmak) => Altıda evden çıkmalısın. = Тебе надо выйти из дома в шесть.
    Belim ağrıyor. (çok oturmak, нельзя) => Çok oturmamalısın. = Тебе нельзя много сидеть.
    İlacım bitti. (eczaneye uğramak) => Eczaneye uğramalısın. = Тебе надо зайти в аптеку.
    Yolu bilmiyorum. (haritaya bakmak) => Haritaya bakmalısın. = Тебе надо посмотреть на карту.
    Anneme kızdım. (ondan özür dilemek) => Ondan özür dilemelisin. = Тебе надо извиниться перед ней.
    Midem ağrıyor. (dondurma yemek, нельзя) => Dondurma yememelisin. = Тебе нельзя есть мороженое.
    Öksürüyorum. (sıcak çay içmek) => Sıcak çay içmelisin. = Тебе надо пить горячий чай.
    Türkçeyi çabuk öğrenmek istiyorum. (her gün konuşmak) => Her gün konuşmalısın. = Тебе надо говорить каждый день.`]]}, {a: [[`Сравните: «больше», «так же» или «самый»`, `
    taksi, metro, pahalı (больше) => taksi metrodan daha pahalı // taksi metrodan pahalı = такси дороже метро
    ben, sen, büyük (больше) => ben senden daha büyüğüm // ben senden büyüğüm // ben senden daha yaşlıyım // ben senden yaşlıyım = я старше тебя
    mont, kazak, ağır (больше) => mont kazaktan daha ağır // mont kazaktan ağır = куртка тяжелее свитера
    köy, şehir, sakin (больше) => köy şehirden daha sakin // köy şehirden sakin = в деревне спокойнее, чем в городе
    bal, şeker, sağlıklı (больше) => bal şekerden daha sağlıklı // bal şekerden sağlıklı = мёд полезнее сахара
    Rusya, Türkiye, büyük (больше) => Rusya Türkiye'den daha büyük // Rusya Türkiye'den büyük = Россия больше Турции
    biz, onlar, hızlı (больше) => biz onlardan daha hızlıyız // biz onlardan hızlıyız = мы быстрее их
    bugün, dün, sıcak (больше) => bugün dünden daha sıcak // bugün dünden sıcak = сегодня жарче, чем вчера
    o, ben, çalışkan (больше) => o benden daha çalışkan // o benden çalışkan = он трудолюбивее меня // benden daha çalışkan
    benimki, seninki, yeni (больше) => benimki seninkinden daha yeni // benimki seninkinden yeni = мой новее твоего
    sen, ben, uzun (так же) => sen benim kadar uzunsun = ты такой же высокий, как я
    Ayşe, Elif, güzel (так же) => Ayşe Elif kadar güzel = Айше такая же красивая, как Элиф
    ben, siz, meşgul (так же) => ben sizin kadar meşgulüm = я занята так же, как вы
    vapur, otobüs, ucuz (так же) => vapur otobüs kadar ucuz = паром такой же дешёвый, как автобус
    dünya, şehir, güzel (самый) => dünyanın en güzel şehri = самый красивый город мира
    sınıf, öğrenci, zeki (самый) => sınıfın en zeki öğrencisi = самый умный ученик в классе
    ev, oda, büyük (самый) => evin en büyük odası = самая большая комната в доме
    sokak, lokanta, iyi (самый) => sokağın en iyi lokantası = лучший ресторанчик на улице
    yıl, ay, soğuk (самый) => yılın en soğuk ayı = самый холодный месяц года
    İstanbul, semt, eski (самый) => İstanbul'un en eski semti = самый старый район Стамбула
    Türkiye, göl, büyük (самый) => Türkiye'nin en büyük gölü = самое большое озеро Турции
    hayatım, gün, mutlu (самый) => hayatımın en mutlu günü = самый счастливый день в моей жизни`]],
    b: [[``, `
    Vapur {tramvaydan|tramvaya|tramvayın:tramvay} daha yavaş ama daha zevkli. = Паром медленнее трамвая, но ехать на нём приятнее.
    Kız kardeşim {benden|bana|benim:ben} üç yaş büyük. = Моя сестра на три года старше меня. // Ablam benden üç yaş büyük
    Burası {şehrin|şehir|şehirden:şehir} en eski camisi. = Это самая старая мечеть города. // Bu, şehrin en eski camisi
    Türkiye'nin en uzun {nehri|nehir|nehirden:nehir} hangisi? = Какая река в Турции самая длинная?
    Bizim otelimiz {sizinki|siz|sizden:siz} kadar büyük değil. = Наш отель не такой большой, как ваш.
    Sen de {benim|ben|benden:ben} kadar yorgunsun. = Ты устал так же, как и я.
    Ben {senin|sen|senden:sen} gibi düşünmüyorum. = Я думаю не так, как ты.
    {Dünden|Dün|Düne:dün} daha iyiyim, teşekkürler. = Мне лучше, чем вчера, спасибо.
    Bu ayakkabı {seninkinden|seninkiden|seninkine:seninki} daha rahat. = Эти туфли удобнее твоих.
    {Bugünkü|Bugünki|Bugünden:bugün} toplantı kaçta? = Во сколько сегодняшнее собрание?
    {Masadaki|Masaki|Masadakı:masa} anahtar kimin? = Ключ на столе чей? // Masadaki kimin anahtarı // Masanın üstündeki anahtar kimin
    Murat {bizden|bize|bizim:biz} daha çok kitap okuyor. = Мурат читает больше книг, чем мы. // Murat bizden daha fazla kitap okuyor
    Bu, {senenin|sene|seneden:sene} en sıcak günü! = Это самый жаркий день в году! // Bu, yılın en sıcak günü
    Bu şehir {Paris'e|Paris'ten|Paris'i:Paris} çok benziyor. = Этот город очень похож на Париж.
    Uçak bileti tren {biletinden|biletiden|biletine:bilet} daha ucuz. = Билет на самолёт дешевле билета на поезд.
    Burası evin en rahat {odası|oda|odasını:oda}. = Это самая удобная комната в доме.
    Bence portakal {limondan|limona|limonun:limon} daha tatlı. = По-моему, апельсин слаще лимона.
    Senin bavulun ağır, {benimki|benki|benimkini:ben} daha hafif. = Твой чемодан тяжёлый, мой легче.
    Bu sokak {caddeden|caddeye|caddenin:cadde} daha sakin. = Эта улица тише проспекта. // Bu sokak caddeden daha sessiz.
    Onlar {bizim|biz|bizden:biz} kadar hızlı yürümüyor. = Они ходят не так быстро, как мы. // Onlar bizim kadar hızlı yürümüyorlar
    Bu, hayatımın en güzel {tatili|tatil|tatilden:tatil}! = Это лучший отпуск в моей жизни! // Bu, hayatımın en iyi tatili
    Ayşe'nin çantası {Elif'inkinden|Elif'inkiden|Elif'inkine:Elif} daha küçük. = Сумка у Айше меньше, чем у Элиф.
    Kasım {ekimden|ekimde|ekimin:ekim} daha soğuk. = Ноябрь холоднее октября.`]],
    c: [[``, `
    Bu çorba daha lezzetli. = Этот суп вкуснее.
    Metro taksiden daha ucuz. = Метро дешевле такси.
    En yakın eczane nerede? = Где ближайшая аптека?
    Daha büyük bir odanız var mı? = У вас есть комната побольше?
    Kocam benden iki yaş büyük. = Мой муж на два года старше меня. // Eşim benden iki yaş büyük.
    Rusça Türkçeden daha zor. = Русский труднее турецкого.
    Benim odam seninkinden daha küçük. = Моя комната меньше твоей. // Benim odam senin odandan daha küçük
    Ben senin kadar cesur değilim. = Я не такая смелая, как ты.
    Çocuk gibi güldük. = Мы смеялись как дети. // Çocuklar gibi güldük.
    Meyve tatlıdan daha sağlıklı. = Фрукты полезнее сладкого. // Meyveler tatlıdan daha sağlıklı.
    Bugünkü yemek çok acıydı. = Сегодняшняя еда была очень острая. // Bugünkü yemekler çok acıydı
    Masadaki çiçekler kimden? = От кого цветы на столе? // Masanın üstündeki çiçekler kimden?
    Telefonum onunki kadar pahalı değil. = Мой телефон не такой дорогой, как у него. // Telefonum onun telefonu kadar pahalı değil.
    Annem herkesten daha erken kalkıyor. = Мама встаёт раньше всех. // Annem herkesten önce kalkıyor // Annem herkesten erken kalkıyor // En erken annem kalkıyor
    İstanbul'un en güzel manzarası burada. = Здесь самый красивый вид в Стамбуле. // İstanbul'daki en güzel manzara burada // Burada İstanbul'un en güzel manzarası var
    Sınıfın en çalışkan öğrencisi kim? = Кто самый прилежный ученик в классе? // Sınıfta en çalışkan öğrenci kim? // Sınıftaki en çalışkan öğrenci kim?
    Yılın en kısa günü aralıkta. = Самый короткий день года в декабре. // Yılın en kısa günü aralık ayında
    Kızım babasına benziyor, oğlum bana. = Дочь похожа на папу, а сын на меня. // Kızım babasına benziyor, oğlum ise bana // Kızım babasına, oğlum bana benziyor
    Bu ay geçen aydan daha az çalıştık. = В этом месяце мы работали меньше, чем в прошлом.
    Hayatımın en uzun günüydü. = Это был самый длинный день в моей жизни. // Bu hayatımın en uzun günüydü // O hayatımın en uzun günüydü
    Hangisi daha sağlıklı, bal mı şeker mi? = Что полезнее, мёд или сахар? // Bal mı daha sağlıklı, şeker mi? // Hangisi daha sağlıklı, bal mı yoksa şeker mi // Ne daha sağlıklı, bal mı şeker mi // Ne daha sağlıklı, bal mı yoksa şeker mi
    Dünkü film bugünkünden daha ilginçti. = Вчерашний фильм был интереснее сегодняшнего. // Dünkü film bugünkünden daha zevkliydi. // Dünkü film bugünkü filmden daha ilginçti
    Bu pansiyon otelden hem daha ucuz hem de daha rahat. = Этот пансион и дешевле, и удобнее отеля. // Bu pansiyon hem daha ucuz hem de otelden daha rahat // Bu pansiyon otelden hem daha ucuz hem daha rahat // Bu pansiyon otelden daha ucuz ve daha rahat`]],
    d: [[`Скажите о том же наоборот: начните со второго и возьмите противоположное слово`, `
    Anneannem dedemden daha genç. => Dedem anneannemden daha yaşlı. // Dedem anneannemden yaşlı. = Дедушка старше бабушки. // Dedem anneannemden daha büyük
    Salon mutfaktan daha büyük. => Mutfak salondan daha küçük. // Mutfak salondan küçük. = Кухня меньше гостиной.
    Bavulum çantamdan daha ağır. => Çantam bavulumdan daha hafif. // Çantam bavulumdan hafif. = Моя сумка легче чемодана.
    Cadde sokaktan daha geniş. => Sokak caddeden daha dar. // Sokak caddeden dar. = Улица уже проспекта.
    Tren uçaktan daha yavaş. => Uçak trenden daha hızlı. // Uçak trenden hızlı. = Самолёт быстрее поезда.
    Ben kardeşimden daha uzunum. => Kardeşim benden daha kısa. // Kardeşim benden kısa. = Мой брат ниже меня.
    Rusça İngilizceden daha zor. => İngilizce Rusçadan daha kolay. // İngilizce Rusçadan kolay. = Английский легче русского.
    Kış sonbahardan daha soğuk. => Sonbahar kıştan daha sıcak. // Sonbahar kıştan sıcak. // Sonbahar kıştan daha ılık. // Sonbahar kıştan ılık. = Осень теплее зимы.
    Zeytin peynirden daha ucuz. => Peynir zeytinden daha pahalı. // Peynir zeytinden pahalı. = Сыр дороже оливок.
    Murat Elif'ten daha dağınık. => Elif Murat'tan daha düzenli. // Elif Murat'tan düzenli. = Элиф аккуратнее Мурата.
    Yeni köprü eski köprüden daha uzun. => Eski köprü yeni köprüden daha kısa. // Eski köprü yeni köprüden kısa. = Старый мост короче нового.
    Sen bizden daha zenginsin. => Biz senden daha fakiriz. // Biz senden fakiriz. = Мы беднее тебя.
    Seninki benimkinden daha yeni. => Benimki seninkinden daha eski. // Benimki seninkinden eski. = Мой старее твоего.
    Onlar sizden daha tembel. => Siz onlardan daha çalışkansınız. // Siz onlardan çalışkansınız. = Вы трудолюбивее их.`], [`Скажите, что это самый-самый; среди кого или чего, указано в скобках`, `
    Elif başarılı bir avukat. (şehir) => Elif şehrin en başarılı avukatı. = Элиф — самый успешный адвокат города.
    Kapalıçarşı büyük bir çarşı. (Türkiye) => Kapalıçarşı Türkiye'nin en büyük çarşısı. = Гранд-базар — самый большой рынок Турции.
    Bu rahat bir koltuk. (ev) => Bu, evin en rahat koltuğu. = Это самое удобное кресло в доме.
    Şubat kısa bir ay. (yıl) => Şubat yılın en kısa ayı. = Февраль — самый короткий месяц года.
    Murat komik bir misafir. (pansiyon) => Murat pansiyonun en komik misafiri. = Мурат — самый смешной гость пансиона.
    Burası kalabalık bir cadde. (Ankara) => Burası Ankara'nın en kalabalık caddesi. = Это самый людный проспект Анкары.
    Mehmet Bey ünlü bir aşçı. (İzmir) => Mehmet Bey İzmir'in en ünlü aşçısı. = Мехмет-бей — самый известный повар Измира.
    Ali yaramaz bir çocuk. (aile) => Ali ailenin en yaramaz çocuğu. = Али — самый шаловливый ребёнок в семье.
    Bu pahalı bir ürün. (market) => Bu, marketin en pahalı ürünü. = Это самый дорогой товар в супермаркете.
    Burası sakin bir köy. (bölge) => Burası bölgenin en sakin köyü. = Это самая тихая деревня в регионе.
    Rusya büyük bir ülke. (dünya) => Rusya dünyanın en büyük ülkesi. = Россия — самая большая страна в мире.
    Bugün önemli bir gün. (hayatım) => Bugün hayatımın en önemli günü. = Сегодня самый важный день в моей жизни.
    Bu zor bir soru. (sınav) => Bu, sınavın en zor sorusu. = Это самый трудный вопрос экзамена.
    Pazartesi yoğun bir gün. (hafta) => Pazartesi haftanın en yoğun günü. = Понедельник — самый загруженный день недели.`]]}],
  t18: [{a: [[`Скажите «могу», «можешь», «может»; «?» значит вопрос или просьбу`, `
    yapmak, ben => yapabilirim = я могу сделать
    almak, sen => alabilirsin = ты можешь взять
    yürümek, biz => yürüyebiliriz = мы можем пойти пешком
    gitmek, siz => gidebilirsiniz = вы можете идти
    yemek, sen => yiyebilirsin = ты можешь съесть
    okumak, o => okuyabilir = он может прочитать
    görmek, onlar => görebilirler // görebilir = они могут увидеть
    kontrol etmek, ben => kontrol edebilirim = я могу проверить
    telefon etmek, sen => telefon edebilirsin = ты можешь позвонить
    başlamak, biz => başlayabiliriz = мы можем начать
    kullanmak, siz => kullanabilirsiniz = вы можете пользоваться
    ödemek, onlar => ödeyebilirler // ödeyebilir = они могут заплатить
    yardım etmek, ben, ? => yardım edebilir miyim? = могу я помочь?
    açmak, siz, ? => açabilir misiniz? = вы можете открыть?
    kapatmak, sen, ? => kapatabilir misin? = ты можешь закрыть?
    geçmek, biz, ? => geçebilir miyiz? = можно нам пройти?
    yüzmek, onlar, ? => yüzebilirler mi? // yüzebilir mi? = им можно плавать?
    söylemek, siz, ? => söyleyebilir misiniz? = вы можете сказать?
    kalmak, o, ? => kalabilir mi? = он может остаться?
    getirmek, sen, ? => getirebilir misin? = ты можешь принести?
    görmek, ben, ? => görebilir miyim? = можно посмотреть?
    fotoğraf çekmek, biz, ? => fotoğraf çekebilir miyiz? = можно нам фотографировать?`]],
    b: [[``, `
    Biz kahvaltıyı odada {yapabilir miyiz|yapabiliriz mi|yapabilir mıyız:yapmak}? = Можно нам позавтракать в номере? // Odada kahvaltı yapabilir miyiz // Odada kahvaltı edebilir miyiz
    Bu adresi haritada {bulabilir misiniz|bulabilirsiniz mi|bulebilir misiniz:bulmak}? = Вы можете найти этот адрес на карте? // Haritada bu adresi bulabilir misiniz? // Bu adresi haritada bulur musunuz?
    Bu odada dört kişi {kalabilir|kalebilir|kalabılır:kalmak}. = В этом номере могут жить четыре человека.
    Havuzda akşam ona kadar {yüzebilirsiniz|yüzabilirsiniz|yüzebiliriniz:yüzmek}. = В бассейне можно плавать до десяти вечера. // Akşam ona kadar havuzda yüzebilirsiniz // Havuzda akşam saat ona kadar yüzebilirsiniz
    Ben bavulları odaya {getirebilirim|getirebiliyim|getirabilirim:getirmek}. = Я могу принести чемоданы в номер. // Bavulları odaya götürebilirim
    Otelden denize {yürüyebilir miyiz|yürüebilir miyiz|yürüyebiliriz mi:yürümek}? = Мы можем дойти от отеля до моря пешком? // Otelden denize kadar yürüyebilir miyiz // Otelden denize yürüyerek gidebilir miyiz
    Bize restoranın adını {söyleyebilir misiniz|söyliyebilir misiniz|söyleyebilirsiniz mi:söylemek}? = Вы можете сказать нам название ресторана? // Restoranın adını bize söyleyebilir misiniz // Bize restoranın adını söyler misiniz // Restoranın adını söyler misiniz
    Ben balkonda sigara {içebilir miyim|içabilir miyim|içebilirim mi:içmek}? = Можно мне курить на балконе?
    Buradan havalimanına metroyla {gidebilirsin|gitebilirsin|gidabilirsin:gitmek}. = Отсюда в аэропорт ты можешь доехать на метро. // Buradan metroyla havalimanına gidebilirsin // Buradan havaalanına metroyla gidebilirsin // Buradan metroyla havaalanına gidebilirsin // Havalimanına buradan metroyla gidebilirsin
    Biz kahvaltıda ne {yiyebiliriz|yeyebiliriz|yiyebiliyiz:yemek}? = Что мы можем поесть на завтрак?
    {İki kişilik|İki kişili|İki kişiden:iki kişi} bir oda kaç lira? = Сколько стоит двухместный номер? // İki kişilik bir oda ne kadar
    Kapadokya'ya üç {günlük|günlik|günlü:gün} bir tur istiyoruz. = Мы хотим трёхдневный тур в Каппадокию. // Üç günlük bir Kapadokya turu istiyoruz
    Kartınızı {alabilir miyim|alabilirim mi|alebilir miyim:almak}? = Можно вашу карту?
    {Pasaportumu|Pasaportuma|Pasaportumdan:pasaport} geri alabilir miyim? = Можно мне забрать мой паспорт?
    Oğlum burada {oynayabilir mi|oynebilir mi|oynayabilir mı:oynamak}? = Моему сыну можно здесь поиграть? // Burada oğlum oynayabilir mi?
    Saat ikiden sonra odanıza {girebilirsiniz|girebilsiniz|girabilirsiniz:girmek}. = После двух часов вы можете войти в свой номер. // İkiden sonra odanıza girebilirsiniz
    Sen bu gömleği {deneyebilirsin|deneebilirsin|deneyabilirsin:denemek}. = Ты можешь примерить эту рубашку.
    Kayıt için telefon numaranızı {yazabilir misiniz|yazabilir musunuz|yazabilirsiniz mi:yazmak}? = Можете написать номер телефона для регистрации? // Kayıt için telefon numaranızı yazar mısınız
    Ben Türkçe {biliyorum|bilebilirim|biliyor:bilmek} ama yavaş konuşuyorum. = Я знаю турецкий, но говорю медленно.
    Çok sıcak, klimayı {açabilir misin|açabilirsin mi|açebilir misin:açmak}? = Очень жарко, можешь включить кондиционер? // Çok sıcak, klimayı açar mısın // Hava çok sıcak, klimayı açabilir misin // Hava çok sıcak, klimayı açar mısın
    Yarın geç {çıkabilirler|çıkabiliriz|çıkebilirler:çıkmak}. = Завтра они могут выехать позже. // Yarın daha geç çıkabilirler.
    Müşteri resepsiyonda {bekleyebilir|bekliyebilir|bekleebilir:beklemek}. = Клиент может подождать у стойки регистрации.
    Bugün siz erken {gidebilirsiniz|gidebilirsin|gidebilirsınız:gitmek}. = Сегодня вы можете уйти пораньше. // Bugün erken çıkabilirsiniz`]],
    c: [[``, `
    Burada bekleyebilir miyim? = Можно мне подождать здесь?
    Size yardım edebilirim. = Я могу вам помочь.
    Pencereyi kapatabilir misin? = Ты можешь закрыть окно? // Pencereyi kapatır mısın
    Odayı görebilir miyim? = Можно мне посмотреть номер? // Odaya bakabilir miyim?
    Bu ceketi deneyebilir miyim? = Можно мне примерить этот пиджак?
    Tek kişilik odanız var mı? = У вас есть одноместный номер? // Tek kişilik bir odanız var mı?
    Bir yastık daha alabilir miyiz? = Можно нам ещё одну подушку?
    Adresi buraya yazabilir misin? = Ты можешь написать адрес сюда? // Buraya adresi yazabilir misin // Adresi buraya yazar mısın
    Nereden bilet alabilirim? = Где я могу купить билет? // Nerede bilet alabilirim? // Bileti nereden alabilirim? // Bileti nerede alabilirim
    Oda numaranızı söyleyebilir misiniz? = Вы можете назвать номер вашей комнаты? // Oda numaranızı söyler misiniz?
    Kahvaltıya kaçta gelebiliriz? = Во сколько мы можем прийти на завтрак? // Kahvaltıya saat kaçta gelebiliriz? // Kahvaltıya kaçta inebiliriz? // Kahvaltıya saat kaçta inebiliriz?
    Burada kartla ödeyebilirsiniz. = Здесь вы можете заплатить картой. // Burada kredi kartıyla ödeyebilirsiniz
    Yarın geç çıkabilir miyiz? = Можно нам завтра выехать попозже? // Yarın daha geç çıkabilir miyiz?
    Mahallenin adını tekrar edebilir misiniz? = Вы можете повторить название района? // Semtin adını tekrar edebilir misiniz? // Semtin adını tekrar söyleyebilir misiniz? // Mahallenin adını tekrar söyleyebilir misiniz? // Mahallenin adını tekrar eder misiniz // Semtin adını tekrar eder misiniz
    Çocuklar açık büfeden yiyebilir mi? = Детям можно есть со шведского стола? // Çocuklar açık büfeden yiyebilirler mi? // Çocuklar açık büfeden yemek yiyebilir mi
    Dört kişilik bir masamız var. = У нас есть столик на четверых. // Dört kişilik masamız var
    Sizinle biraz Türkçe konuşabilir miyim? = Можно мне немного поговорить с вами по-турецки?
    Arabayı otelin önüne koyabilirsin. = Ты можешь поставить машину перед отелем. // Arabayı otelin önüne park edebilirsin // Arabayı otelin önüne bırakabilirsin // Arabanı otelin önüne koyabilirsin // Arabanı otelin önüne park edebilirsin // Arabanı otelin önüne bırakabilirsin
    Şifreyi kontrol edebilir misiniz? İnternet çalışmıyor. = Вы можете проверить пароль? Интернет не работает. // Şifreyi kontrol eder misiniz? İnternet çalışmıyor
    Turistler müzeyi pazartesi günü gezebilir mi? = Туристы могут осмотреть музей в понедельник? // Turistler müzeyi pazartesi günü gezebilirler mi? // Turistler müzeyi pazartesi gezebilir mi? // Turistler müzeyi pazartesi gezebilirler mi?
    Çocuğum hasta, doktor bulabilir misiniz? = Мой ребёнок болен, вы можете найти врача? // Çocuğum hasta, bir doktor bulabilir misiniz?
    Üç günlük bir tur istiyoruz, ne zaman gidebiliriz? = Мы хотим трёхдневный тур, когда мы можем поехать?
    Giriş ikide ama bavulları şimdi verebilirsiniz. = Заселение в два, но чемоданы вы можете отдать сейчас. // Giriş saat ikide ama bavulları şimdi verebilirsiniz`]],
    d: [[`Попросите о том же вежливее, вопросом «можете?» или «можешь?»`, `
    Kapıyı açın. => Kapıyı açabilir misiniz? = Вы можете открыть дверь?
    Bana su ver. => Bana su verebilir misin? = Ты можешь дать мне воды?
    Beni yarın arayın. => Beni yarın arayabilir misiniz? = Вы можете позвонить мне завтра?
    Işığı kapat. => Işığı kapatabilir misin? = Ты можешь выключить свет?
    Biraz bekleyin. => Biraz bekleyebilir misiniz? = Вы можете немного подождать?
    Köşede durun. => Köşede durabilir misiniz? = Вы можете остановиться на углу?
    Fotoğrafımızı çek. => Fotoğrafımızı çekebilir misin? = Ты можешь нас сфотографировать?
    Geliş tarihinizi yazın. => Geliş tarihinizi yazabilir misiniz? = Вы можете написать дату приезда?
    Bana yolu anlat. => Bana yolu anlatabilir misin? = Ты можешь объяснить мне дорогу?
    Bu kelimeyi okuyun. => Bu kelimeyi okuyabilir misiniz? = Вы можете прочитать это слово?
    Bize bir masa hazırlayın. => Bize bir masa hazırlayabilir misiniz? = Вы можете приготовить нам столик?
    Yarın erken gel. => Yarın erken gelebilir misin? = Ты можешь прийти завтра пораньше?
    Rehbere sorun. => Rehbere sorabilir misiniz? = Вы можете спросить у гида?
    Odayı temizleyin. => Odayı temizleyebilir misiniz? = Вы можете убрать номер?`], [`Вы этого хотите. Попросите разрешения`, `
    Bu elbiseyi denemek istiyorum. => Bu elbiseyi deneyebilir miyim? = Можно примерить это платье?
    Balkona çıkmak istiyoruz. => Balkona çıkabilir miyiz? = Можно нам выйти на балкон?
    Telefonunuzu kullanmak istiyorum. => Telefonunuzu kullanabilir miyim? = Можно воспользоваться вашим телефоном?
    Bahçede yemek yemek istiyoruz. => Bahçede yemek yiyebilir miyiz? = Можно нам поесть в саду?
    Size bir soru sormak istiyorum. => Size bir soru sorabilir miyim? = Можно задать вам вопрос?
    Çocuğumla havuza girmek istiyorum. => Çocuğumla havuza girebilir miyim? = Можно мне зайти в бассейн с ребёнком?
    Bir gece daha kalmak istiyoruz. => Bir gece daha kalabilir miyiz? = Можно нам остаться ещё на одну ночь?
    Hesabı görmek istiyorum. => Hesabı görebilir miyim? = Можно посмотреть счёт?
    İki bilet almak istiyorum. => İki bilet alabilir miyim? = Можно мне два билета?
    Pencerenin yanına oturmak istiyoruz. => Pencerenin yanına oturabilir miyiz? = Можно нам сесть у окна?
    Radyo dinlemek istiyorum. => Radyo dinleyebilir miyim? = Можно мне послушать радио?
    Yarın sizinle gitmek istiyorum. => Yarın sizinle gidebilir miyim? = Можно мне завтра пойти с вами?
    Nakit ödemek istiyorum. => Nakit ödeyebilir miyim? = Можно мне заплатить наличными?
    Bu akşam size uğramak istiyorum. => Bu akşam size uğrayabilir miyim? = Можно мне зайти к вам сегодня вечером?`]]}, {a: [[`Поставьте глагол в широкое время; «не» значит отрицание, «?» вопрос`, `
    almak, ben => alırım = я возьму
    bilmek, o => bilir = он знает
    bulmak, biz => buluruz = мы найдём
    durmak, o => durur = он останавливается
    gelmek, biz => geliriz = мы придём
    görmek, sen => görürsün = ты увидишь
    kalmak, siz => kalırsınız = вы остаётесь
    olmak, o => olur = годится, бывает
    varmak, o => varır = он прибывает
    vermek, ben => veririm = я дам
    sanmak, ben => sanırım = я думаю, мне кажется
    ölmek, o => ölür = он умирает
    yapmak, sen => yaparsın = ты делаешь
    içmek, ben => içerim = я пью
    yazmak, o => yazar = он пишет
    gitmek, biz => gideriz = мы ходим
    yemek, sen => yersin = ты ешь
    beklemek, ben => beklerim = я подожду
    okumak, siz => okursunuz = вы читаете
    konuşmak, biz => konuşuruz = мы разговариваем
    düşünmek, o => düşünür = он думает
    yardım etmek, ben => yardım ederim = я помогу
    içmek, sen, не => içmezsin = ты не пьёшь
    almak, ben, не => almam = я не возьму
    gitmek, biz, не => gitmeyiz = мы не ходим
    yemek, onlar, не => yemezler // yemez = они не едят
    unutmak, ben, не => unutmam = я не забуду
    açılmak, o, не => açılmaz = он не открывается
    istemek, siz, ? => ister misiniz? = хотите?
    bilmek, sen, ? => bilir misin? = ты знаешь?
    oturmak, siz, ? => oturur musunuz? = присядете?
    görmek, sen, ? => görür müsün? = ты увидишь?`]],
    b: [[``, `
    Kahvaltıda ne {içersiniz|içirsiniz|içarsınız:içmek, широкое время}, çay mı kahve mi? = Что вы пьёте за завтраком, чай или кофе? // Kahvaltıda ne içiyorsunuz, çay mı kahve mi // Kahvaltıda ne içersiniz, çay mı yoksa kahve mi
    Ben et {yemem|yemezim|yemerim:yemek, широкое время}, bana sebze getirin. = Я не ем мясо, принесите мне овощи. // Ben et yemiyorum, bana sebze getirin // Ben et yemem, bana sebze getirir misiniz
    Biraz daha pilav {alır mısınız|alar mısınız|alırsınız mı:almak, широкое время}? = Возьмёте ещё немного плова? // Biraz daha pilav ister misiniz
    Bu saatte otobüs {gelmez|gelmaz|gelmer:gelmek, широкое время}, taksi bulalım. = В это время автобус не придёт, давай найдём такси. // Bu saatte otobüs gelmeyecek, taksi bulalım // Bu saatte otobüs gelmiyor, taksi bulalım // Otobüs bu saatte gelmez, taksi bulalım // Otobüs bu saatte gelmeyecek, taksi bulalım // Otobüs bu saatte gelmiyor, taksi bulalım
    Merak etmeyin, ben hemen {dönerim|dönürüm|dönarım:dönmek, широкое время}. = Не волнуйтесь, я сразу вернусь. // Merak etmeyin, hemen döneceğim // Merak etmeyin, hemen dönüyorum // Merak etmeyin, hemen gelirim // Merak etmeyin, hemen geleceğim // Merak etmeyin, hemen geliyorum
    Köfteci saat kaçta {açılır|açılar|açıler:açılmak, широкое время}? = Во сколько открывается кёфтечная? // Köfteci saat kaçta açılıyor // Köfteci kaçta açılır // Köfteci kaçta açılıyor
    Biz her yaz bu köyde {kalırız|kalarız|kalırım:kalmak, широкое время}. = Каждое лето мы живём в этой деревне. // Her yaz bu köyde kalıyoruz // Her yaz bu köyde yaşıyoruz // Her yaz bu köyde yaşarız
    Sen beni bir saat {bekler misin|beklersin mi|bekleyer misin:beklemek, широкое время}? = Ты подождёшь меня час? // Beni bir saat bekleyebilir misin // Beni bir saat bekleyecek misin
    Biz balığı limonla {yeriz|yiriz|yeyiz:yemek, широкое время}. = Рыбу мы едим с лимоном. // Balığı limonla yiyoruz
    Murat çorbaya tuz {koymaz|koymez|koymar:koymak, широкое время}. = Мурат не кладёт в суп соль. // Murat çorbaya tuz koymuyor
    Dedem geceleri az {uyur|uyar|uyuyur:uyumak, широкое время}. = Дедушка мало спит по ночам. // Dedem geceleri az uyuyor
    Sen bizimle balık restoranına {gelir misin|geler misin|gelirsin mi:gelmek, широкое время}? = Пойдёшь с нами в рыбный ресторан? // Bizimle balık restoranına gelecek misin // Bizimle balık restoranına geliyor musun
    Tabii, size iyi bir masa {buluruz|bularız|bulurız:bulmak, широкое время}. = Конечно, мы найдём вам хороший столик. // Tabii, size iyi bir masa bulacağız
    Ben kahveyi şekersiz {içerim|içarım|içirim:içmek, широкое время}. = Я пью кофе без сахара. // Kahveyi şekersiz içiyorum // Şekersiz kahve içerim // Şekersiz kahve içiyorum
    Biz garsona her zaman bahşiş {veririz|vereriz|veririm:vermek, широкое время}. = Мы всегда даём официанту чаевые. // Garsona her zaman bahşiş veriyoruz // Her zaman garsona bahşiş veririz // Her zaman garsona bahşiş veriyoruz
    Affedersiniz, bir dakika {bakar mısınız|bakır mısınız|bakarsınız mı:bakmak, широкое время}? = Извините, можно вас на минутку? // Affedersiniz, bakar mısınız
    Bu kasap pazar günleri {çalışmaz|çalışmez|çalışmar:çalışmak, широкое время}. = Этот мясник по воскресеньям не работает. // Bu kasap pazar günleri çalışmıyor
    Biz sizi hiç {unutmayız|unutmazız|unutmam:unutmak, широкое время}. = Мы вас никогда не забудем. // Sizi hiç unutmayacağız // Sizi hiçbir zaman unutmayız // Sizi hiçbir zaman unutmayacağız // Sizi asla unutmayız // Sizi asla unutmayacağız
    Ablam çok güzel köfte {yapar|yapır|yaper:yapmak, широкое время}. = Моя сестра готовит очень вкусные кёфте. // Ablam çok güzel köfte yapıyor // Ablam çok güzel köfte pişirir // Ablam çok güzel köfte pişiriyor // Ablam çok lezzetli köfte yapar // Ablam çok lezzetli köfte yapıyor // Ablam çok lezzetli köfte pişirir // Ablam çok lezzetli köfte pişiriyor // Kız kardeşim çok güzel köfte yapar // Kız kardeşim çok güzel köfte yapıyor // Kız kardeşim çok güzel köfte pişirir // Kız kardeşim çok güzel köfte pişiriyor // Kız kardeşim çok lezzetli köfte yapar // Kız kardeşim çok lezzetli köfte yapıyor // Kız kardeşim çok lezzetli köfte pişirir // Kız kardeşim çok lezzetli köfte pişiriyor
    Biraz bizimle {oturur musunuz|oturursunuz mu|oturar mısınız:oturmak, широкое время}? = Посидите немного с нами? // Bizimle biraz oturur musunuz?
    Bu vapur saat yedide Kadıköy'e {varır|varar|varur:varmak, широкое время}. = Этот паром прибывает в Кадыкёй в семь. // Bu vapur Kadıköy'e saat yedide varır // Bu vapur Kadıköy'e saat yedide varıyor // Bu vapur saat yedide Kadıköy'e varıyor // Bu vapur yedide Kadıköy'e varır // Bu vapur yedide Kadıköy'e varıyor // Bu vapur Kadıköy'e yedide varır // Bu vapur Kadıköy'e yedide varıyor
    Babam kahvaltıda peynir ve zeytin {yer|yir|yiyer:yemek, широкое время}. = Папа на завтрак ест сыр и оливки. // Babam kahvaltıda peynir ve zeytin yiyor.
    Ben yarın sana her şeyi {anlatırım|anlatarım|anlatırız:anlatmak, широкое время}. = Завтра я тебе всё расскажу. // Yarın sana her şeyi anlatacağım
    Siz en çok hangi yemeği {seversiniz|sevirsiniz|seversinız:sevmek, широкое время}? = Какое блюдо вы любите больше всего? // En çok hangi yemeği seviyorsunuz? // Hangi yemeği en çok seversiniz? // Hangi yemeği en çok seviyorsunuz?`]],
    c: [[``, `
    Bir kahve daha ister misin? = Хочешь ещё кофе? // Bir kahve daha istiyor musun? // Bir kahve daha içer misin
    Ben salata alırım. = Я, пожалуй, возьму салат. // Ben salata alayım. // Ben salata alacağım. // Ben salata alıyorum.
    Tamam, yarın sana yazarım. = Хорошо, завтра я тебе напишу. // Tamam, yarın sana yazacağım.
    Bana yardım eder misin? = Поможешь мне? // Bana yardım edebilir misin?
    Biz sigara içmeyiz. = Мы не курим. // Biz sigara içmiyoruz.
    Garsona sorar mısın? = Спросишь у официанта? // Garsona sorabilir misin?
    Hesabı ben öderim. = Счёт оплачу я. // Hesabı ben ödeyeceğim. // Hesabı ben ödeyeyim. // Hesabı ben ödüyorum.
    Elif hiç geç kalmaz. = Элиф никогда не опаздывает. // Elif hiç geç kalmıyor. // Elif hiçbir zaman geç kalmaz. // Elif hiçbir zaman geç kalmıyor. // Elif asla geç kalmaz. // Elif asla geç kalmıyor.
    Bize iki kaşık getirir misiniz? = Принесёте нам две ложки? // Bize iki kaşık getirebilir misiniz?
    Pencereyi açar mısınız? Çok sıcak. = Откроете окно? Очень жарко. // Pencereyi açabilir misiniz? Çok sıcak.
    Sizi otelin önünde bekleriz. = Мы подождём вас перед отелем. // Sizi otelin önünde bekleyeceğiz. // Otelin önünde sizi bekleriz // Otelin önünde sizi bekleyeceğiz // Otelin önünde sizi bekliyoruz // Sizi otelin önünde bekliyoruz
    Balığın yanında ne içersiniz? = Что вы будете пить к рыбе? // Balığın yanında ne içeceksiniz? // Balığın yanında ne alırsınız? // Balığın yanında ne istersiniz? // Balıkla ne içersiniz // Balıkla ne içeceksiniz // Balıkla ne alırsınız // Balıkla ne istersiniz
    Her akşam dizi izlerim. = Каждый вечер я смотрю сериал. // Her akşam dizi izliyorum. // Her akşam dizi seyrederim. // Her akşam dizi seyrediyorum.
    Merak etme, yolu bulurum. = Не волнуйся, я найду дорогу. // Merak etme, yolu bulacağım.
    Annem sütsüz kahve içmez. = Мама не пьёт кофе без молока. // Annem sütsüz kahve içmiyor. // Annem kahveyi sütsüz içmez // Annem kahveyi sütsüz içmiyor
    Yemekten sonra tatlı yer misiniz? = Будете десерт после еды? // Yemekten sonra tatlı alır mısınız? // Yemekten sonra tatlı ister misiniz?
    Siz oturun, çayları ben getiririm. = Вы сидите, чай принесу я. // Siz oturun, çayları ben getireceğim. // Siz oturun, çayları ben getireyim. // Siz oturun, çayı ben getiririm // Siz oturun, çayı ben getireceğim // Siz oturun, çayı ben getireyim
    Belki yarın yağmur yağar. = Может быть, завтра пойдёт дождь. // Belki yarın yağmur yağacak. // Belki yarın yağmur yağabilir.
    Arkadaşlarım bu restoranı çok sever. = Мои друзья очень любят этот ресторан. // Arkadaşlarım bu restoranı çok severler. // Arkadaşlarım bu restoranı çok seviyor. // Arkadaşlarım bu restoranı çok seviyorlar.
    Ben acı yemem, çorba alırım. = Я острое не ем, возьму суп. // Ben acı yemem, çorba alacağım. // Ben acı yemem, çorba alayım. // Ben acı yemiyorum, çorba alırım. // Ben acı yemiyorum, çorba alacağım. // Ben acı yemiyorum, çorba alayım. // Ben acı yemem, çorba alıyorum // Ben acı yemiyorum, çorba alıyorum
    İnşallah bir gün Japonya'ya giderim. = Дай бог, когда-нибудь я поеду в Японию. // İnşallah bir gün Japonya'ya gideceğim.
    Türkler misafire her zaman çay verir. = Турки всегда угощают гостя чаем. // Türkler misafire her zaman çay verirler. // Türkler misafire her zaman çay veriyor. // Türkler misafire her zaman çay veriyorlar. // Türkler her zaman misafire çay verir // Türkler her zaman misafire çay verirler // Türkler her zaman misafire çay veriyor // Türkler her zaman misafire çay veriyorlar // Türkler misafirlere her zaman çay verir // Türkler misafirlere her zaman çay verirler // Türkler misafirlere her zaman çay veriyor // Türkler misafirlere her zaman çay veriyorlar // Türkler her zaman misafirlere çay verir // Türkler her zaman misafirlere çay verirler // Türkler her zaman misafirlere çay veriyor // Türkler her zaman misafirlere çay veriyorlar
    Biz geç kahvaltı ederiz, öğlen bir şey yemeyiz. = Мы поздно завтракаем, а днём ничего не едим. // Biz geç kahvaltı ederiz, öğlen bir şey yemiyoruz. // Biz geç kahvaltı yaparız, öğlen bir şey yemeyiz. // Biz geç kahvaltı yaparız, öğlen bir şey yemiyoruz. // Biz geç kahvaltı ediyoruz, öğlen bir şey yemeyiz. // Biz geç kahvaltı ediyoruz, öğlen bir şey yemiyoruz. // Biz geç kahvaltı yapıyoruz, öğlen bir şey yemeyiz. // Biz geç kahvaltı yapıyoruz, öğlen bir şey yemiyoruz. // Biz geç kahvaltı ederiz, öğlen hiçbir şey yemeyiz // Biz geç kahvaltı ederiz, öğlen hiçbir şey yemiyoruz // Biz geç kahvaltı yaparız, öğlen hiçbir şey yemeyiz // Biz geç kahvaltı yaparız, öğlen hiçbir şey yemiyoruz // Biz geç kahvaltı ediyoruz, öğlen hiçbir şey yemeyiz // Biz geç kahvaltı ediyoruz, öğlen hiçbir şey yemiyoruz // Biz geç kahvaltı yapıyoruz, öğlen hiçbir şey yemeyiz // Biz geç kahvaltı yapıyoruz, öğlen hiçbir şey yemiyoruz`]],
    d: [[`Скажите, что этого не делают или так не бывает`, `
    Akşamları kahve içerim. => Akşamları kahve içmem. = По вечерам я не пью кофе.
    Ablam balık sever. => Ablam balık sevmez. = Моя сестра не любит рыбу.
    Biz taksiye bineriz. => Biz taksiye binmeyiz. = Мы не ездим на такси.
    Bu bakkal kredi kartı alır. => Bu bakkal kredi kartı almaz. = В этом магазинчике не принимают карты.
    Siz et yersiniz. => Siz et yemezsiniz. = Вы не едите мясо.
    Sen geç kalırsın. => Sen geç kalmazsın. = Ты не опаздываешь.
    Ona borç veririm. => Ona borç vermem. = Я не дам ему в долг.
    Otobüs burada durur. => Otobüs burada durmaz. = Автобус здесь не останавливается.
    Müşteriyi akşam ararız. => Müşteriyi akşam aramayız. = Мы не звоним клиенту вечером.
    Yalnız seyahat ederim. => Yalnız seyahat etmem. = Я не путешествую одна.
    Onlar bizi anlar. => Onlar bizi anlamaz. // Onlar bizi anlamazlar. = Они нас не понимают.
    Geceleri çalışırız. => Geceleri çalışmayız. = По ночам мы не работаем.
    Bu pencere açılır. => Bu pencere açılmaz. = Это окно не открывается.
    Dişçiden korkarım. => Dişçiden korkmam. = Я не боюсь стоматолога.
    Sen yalan söylersin. => Sen yalan söylemezsin. = Ты не врёшь.
    Ali çorbayı bitirir. => Ali çorbayı bitirmez. = Али не доедает суп.`], [`Предложите или попросите вежливо: спросите на «вы» в широком времени`, `
    biraz oturmak => Biraz oturur musunuz? = Присядете ненадолго?
    kahveyi sütlü içmek => Kahveyi sütlü içer misiniz? = Вы пьёте кофе с молоком?
    menüye bakmak => Menüye bakar mısınız? = Посмотрите меню?
    bize yardım etmek => Bize yardım eder misiniz? = Поможете нам?
    beş dakika beklemek => Beş dakika bekler misiniz? = Подождёте пять минут?
    mercimek çorbası istemek => Mercimek çorbası ister misiniz? = Хотите чечевичный суп?
    bizimle yemek yemek => Bizimle yemek yer misiniz? = Поедите с нами?
    bir bıçak vermek => Bir bıçak verir misiniz? = Дадите нож?
    yarın tekrar gelmek => Yarın tekrar gelir misiniz? = Придёте завтра ещё раз?
    adınızı yazmak => Adınızı yazar mısınız? = Напишете своё имя?
    bu akşam dans etmek => Bu akşam dans eder misiniz? = Потанцуете сегодня вечером?
    hesabı getirmek => Hesabı getirir misiniz? = Принесёте счёт?
    biraz yavaş konuşmak => Biraz yavaş konuşur musunuz? = Можете говорить чуть медленнее?
    bu köfteyi denemek => Bu köfteyi dener misiniz? = Попробуете эти кёфте?`]]}, {a: [[`Скажите, что это не получается: лицо и время рядом`, `
    bulmak, ben, настоящее => bulamıyorum = не могу найти
    görmek, ben, настоящее => göremiyorum = не вижу, не могу разглядеть
    uyumak, siz, настоящее => uyuyamıyorsunuz = вы не можете уснуть
    ödemek, biz, настоящее => ödeyemiyoruz = мы не можем заплатить
    girmek, onlar, настоящее => giremiyorlar // giremiyor = они не могут войти
    gitmek, ben, прошедшее => gidemedim = я не смогла пойти
    bitirmek, sen, прошедшее => bitiremedin = ты не смог закончить
    karşılamak, onlar, прошедшее => karşılayamadılar // karşılayamadı = они не смогли встретить
    yemek, ben, прошедшее => yiyemedim = я не смогла поесть
    okumak, o, прошедшее => okuyamadı = он не смог прочитать
    bağlanmak, siz, прошедшее => bağlanamadınız = вы не смогли подключиться
    çıkmak, biz, будущее => çıkamayacağız = мы не сможем выйти
    yardım etmek, ben, будущее => yardım edemeyeceğim = я не смогу помочь
    götürmek, o, будущее => götüremeyecek = он не сможет отвезти
    başlamak, siz, будущее => başlayamayacaksınız = вы не сможете начать
    yürümek, sen, будущее => yürüyemeyeceksin = ты не сможешь идти
    söylemek, ben, широкое => söyleyemem = не могу сказать
    yüzmek, o, широкое => yüzemez = он не может плавать
    yapmak, biz, широкое => yapamayız = мы не можем сделать
    anlamak, sen, широкое => anlayamazsın = ты не сможешь понять`], [`Поставьте глагол в указанную форму; «не» значит отрицание, «?» вопрос`, `
    değiştirmek, ben, прошедшее => değiştirdim = я поменяла
    karşılamak, biz, будущее => karşılayacağız = мы встретим
    çağırmak, siz, широкое => çağırırsınız = вы вызываете
    bırakmak, sen, настоящее => bırakıyorsun = ты оставляешь
    gecikmek, o, прошедшее => gecikti = он задержался
    bağlanmak, onlar, настоящее => bağlanıyorlar // bağlanıyor = они подключаются
    götürmek, ben, будущее => götüreceğim = я отвезу
    beklemek, siz, повелительное => bekleyin // bekleyiniz = подождите
    ödemek, sen, долженствование => ödemelisin = тебе надо заплатить
    gitmek, biz, возможность => gidebiliriz = мы можем поехать
    aramak, siz, настоящее, не => aramıyorsunuz = вы не звоните
    gelmek, sen, будущее, не => gelmeyeceksin = ты не придёшь
    bırakmak, sen, повелительное, не => bırakma = не оставляй
    vermek, ben, широкое, не => vermem = я не дам
    gecikmek, biz, прошедшее, не => gecikmedik = мы не опоздали
    çağırmak, siz, прошедшее, ? => çağırdınız mı? = вы вызвали?
    gitmek, sen, будущее, ? => gidecek misin? = ты поедешь?
    istemek, siz, настоящее, ? => istiyor musunuz? = вы хотите?
    değiştirmek, siz, возможность, ? => değiştirebilir misiniz? = вы можете поменять?
    beklemek, ben, долженствование, ? => beklemeli miyim? = мне надо ждать?`]],
    b: [[``, `
    Çok gürültü var, {uyuyamıyorum|uyuamıyorum|uyuyemiyorum:uyumak, настоящее время}. = Очень шумно, я не могу уснуть.
    Anahtarım yok, kapıyı {açamıyorum|açemiyorum|açabilmiyorum:açmak, настоящее время}. = У меня нет ключа, я не могу открыть дверь. // Anahtarım yok, kapıyı açamam
    Uçak gecikti, toplantıya {yetişemedim|yetişamadım|yetişebilmedim:yetişmek}. = Самолёт задержался, я не успела на собрание.
    Şoför dün bizi {karşılayamadı|karşılaamadı|karşılayemedi:karşılamak}. = Водитель не смог нас вчера встретить.
    Biz yarın {gelemeyeceğiz|gelemeceğiz|gelamayacağız:gelmek, будущее время}, özür dileriz. = Завтра мы не сможем прийти, просим прощения. // Yarın gelemiyoruz, özür dileriz // Yarın gelemeyiz, özür dileriz
    Ben bu bavulu {götüremem|götüremezim|götüramam:götürmek, широкое время}, çok ağır. = Я этот чемодан не унесу, он очень тяжёлый. // Bu bavulu götüremiyorum, çok ağır. // Bu bavulu götüremeyeceğim, çok ağır.
    Dün gece çilingir {bulamadık|bulemedik|bulabilmedik:bulmak}. = Вчера ночью мы не смогли найти мастера по замкам.
    Siz internete neden {bağlanamıyorsunuz|bağlanemiyorsunuz|bağlanamıyoruz:bağlanmak, настоящее время}? = Почему вы не можете подключиться к интернету? // Neden internete bağlanamıyorsunuz // İnternete niçin bağlanamıyorsunuz // Niçin internete bağlanamıyorsunuz
    Klima bozuk, odamızı {değiştirebilir misiniz|değiştirebilirsiniz mi|değiştirabilir misiniz:değiştirmek, возможность}? = Кондиционер сломан, вы можете поменять нам номер? // Klima bozuk, odayı değiştirebilir misiniz? // Klima bozuk, odamızı değiştirir misiniz? // Klima çalışmıyor, odamızı değiştirebilir misiniz? // Klima çalışmıyor, odayı değiştirebilir misiniz?
    Siz yarın kaçta {geleceksiniz|geldiniz|geleceksiniz mi:gelmek, будущее время}? = Во сколько вы завтра приедете? // Yarın kaçta geliyorsunuz // Yarın saat kaçta geleceksiniz // Yarın saat kaçta geliyorsunuz
    Geçen yaz Akdeniz'e {gittik|gideceğiz|gideriz:gitmek}. = Прошлым летом мы ездили на Средиземное море.
    Şimdi havaalanında transferi {bekliyoruz|bekledik|bekleyoruz:beklemek}. = Сейчас мы ждём трансфер в аэропорту. // Şimdi havalimanında transferi bekliyoruz // Şimdi transferi havaalanında bekliyoruz // Şimdi transferi havalimanında bekliyoruz
    Çantanız kayıp, polisi {aramalısınız|aramelisiniz|aramalınız:aramak, долженствование}. = У вас пропала сумка, вам надо позвонить в полицию. // Çantanız kayıp, polisi aramanız lazım // Çantanız kayıp, polisi aramanız gerek // Çantanız kayıp, polisi aramanız gerekiyor // Çantanız kayıp, polise telefon etmelisiniz
    Çocuk bu merdivenden yalnız {inemez|inamaz|inebilmez:inmek, широкое время}. = Ребёнок не сможет сам спуститься по этой лестнице. // Çocuk bu merdivenden yalnız inemeyecek // Çocuk bu merdivenden tek başına inemez
    Param yok, hesabı {ödeyemem|ödeyemezim|ödemeyem:ödemek, широкое время}. = У меня нет денег, я не могу оплатить счёт. // Param yok, hesabı ödeyemiyorum // Param yok, hesabı ödeyemeyeceğim
    Murat'ın gözlüğü yoktu, mektubu {okuyamadı|okuyemedi|okuamadı:okumak}. = У Мурата не было очков, он не смог прочитать письмо.
    Hastayım, bu hafta {çalışamam|çalışamazım|çalışemem:çalışmak, широкое время}. = Я болею, на этой неделе работать не смогу. // Hastayım, bu hafta çalışamayacağım // Hastayım, bu hafta çalışamıyorum
    Çok kar var, şoför {gelemiyor|gelamıyor|geleyemiyor:gelmek, настоящее время}. = Очень много снега, водитель не может приехать. // Çok kar var, şoför gelemez
    Sen bu işi bir günde {bitiremezsin|bitiremesin|bitiramazsın:bitirmek, широкое время}. = Ты не сможешь закончить эту работу за один день. // Bu işi bir günde bitiremeyeceksin
    Siz dün neden beni {aramadınız|aramıyorsunuz|aramayacaksınız:aramak}? = Почему вы мне вчера не позвонили? // Dün beni niçin aramadınız // Dün bana neden telefon etmediniz // Dün bana niçin telefon etmediniz // Niçin dün beni aramadınız
    Elif bizi her zaman havaalanında {karşılar|karşılır|karşıler:karşılamak, широкое время}. = Элиф всегда встречает нас в аэропорту. // Elif bizi her zaman havaalanında karşılıyor // Elif bizi her zaman havalimanında karşılar // Elif bizi her zaman havalimanında karşılıyor // Elif her zaman bizi havaalanında karşılar // Elif her zaman bizi havaalanında karşılıyor // Elif her zaman bizi havalimanında karşılar // Elif her zaman bizi havalimanında karşılıyor
    Bu et çok tuzlu, {yiyemiyorum|yeyemiyorum|yiyamıyorum:yemek, настоящее время}. = Это мясо очень солёное, я не могу его есть. // Bu et çok tuzlu, yiyemem
    Uçağınız gecikti, bu akşam {gidemezsiniz|gitemezsiniz|gidemessiniz:gitmek, широкое время}. = Ваш самолёт задержался, сегодня вечером вы улететь не сможете. // Uçağınız gecikti, bu akşam gidemeyeceksiniz // Uçağınız gecikti, bu akşam gidemiyorsunuz // Uçağınız gecikti, bu akşam uçamazsınız // Uçağınız gecikti, bu akşam uçamayacaksınız`]],
    c: [[``, `
    Gözlüğümü bulamıyorum. = Я не могу найти свои очки. // Gözlüklerimi bulamıyorum
    Dün seni arayamadım. = Вчера я не смогла тебе позвонить. // Dün sana telefon edemedim
    Bu akşam sizinle gelemem. = Сегодня вечером я не смогу пойти с вами. // Bu akşam sizinle gelemeyeceğim. // Bu akşam sizinle gelemiyorum. // Bu akşam sizinle gidemem // Bu akşam sizinle gidemeyeceğim // Bu akşam sizinle gidemiyorum
    Bu soruya cevap veremem. = Я не могу ответить на этот вопрос. // Bu soruya cevap veremiyorum.
    Şoför bizi ne zaman karşılayacak? = Когда водитель нас встретит? // Bizi şoför ne zaman karşılayacak
    Havluları değiştirebilir misiniz? = Вы можете поменять полотенца? // Havluları değiştirir misiniz?
    Uçuşumuz iki saat gecikecek mi? = Наш рейс задержится на два часа? // Uçağımız iki saat gecikecek mi
    Bagajını nerede kaybettin? = Где ты потерял свой багаж?
    Kartım çalışmıyor, kapıyı açamıyorum. = Моя карта не работает, я не могу открыть дверь.
    Sizi havaalanına kim götürdü? = Кто отвёз вас в аэропорт? // Sizi havalimanına kim götürdü?
    Bu havada yüzemeyiz. = В такую погоду мы не сможем купаться. // Bu havada yüzemeyeceğiz. // Bu havada denize giremeyiz // Böyle bir havada yüzemeyiz // Böyle bir havada yüzemeyeceğiz // Böyle bir havada denize giremeyiz
    Çilingir çağırmamız lazım. = Нам нужно вызвать мастера по замкам. // Çilingir çağırmamız gerekiyor. // Çilingir çağırmamız gerek. // Çilingir çağırmalıyız.
    Kırık bardağı kim değiştirecek? = Кто заменит разбитый стакан?
    Çok uzak, otele yürüyerek gidemeyiz. = Очень далеко, мы не сможем дойти до отеля пешком. // Çok uzak, otele yürüyerek gidemeyeceğiz.
    Fırtına vardı, vapura binemedik. = Была буря, мы не смогли сесть на паром.
    Bu gürültüde kimse uyuyamaz. = В таком шуме никто не сможет спать. // Bu gürültüde kimse uyuyamayacak. // Bu gürültüde hiç kimse uyuyamaz. // Bu gürültüde hiç kimse uyuyamayacak. // Kimse bu gürültüde uyuyamaz // Hiç kimse bu gürültüde uyuyamaz
    Oda çok havasızdı ama pencereyi açamadık. = В номере было очень душно, но мы не смогли открыть окно.
    Bavulu resepsiyonda bırakıp şehre çıktık. = Оставив чемодан на ресепшене, мы пошли в город. // Bavulu resepsiyonda bırakıp şehre gittik // Bavulu resepsiyonda bıraktıktan sonra şehre çıktık // Bavulu resepsiyonda bıraktıktan sonra şehre gittik // Bavulumuzu resepsiyonda bırakıp şehre çıktık // Bavulumuzu resepsiyonda bırakıp şehre gittik // Bavulumuzu resepsiyonda bıraktıktan sonra şehre çıktık // Bavulumuzu resepsiyonda bıraktıktan sonra şehre gittik // Bavulu resepsiyona bırakıp şehre çıktık
    Seni çok merak ettim, neden arayamadın? = Я очень за тебя волновалась, почему ты не смог позвонить? // Seni çok merak ettim, neden telefon edemedin? // Seni çok merak ettim, niçin arayamadın?
    Bir haftadır balkonda oturamıyoruz, hava soğuk. = Мы уже неделю не можем сидеть на балконе, холодно. // Bir haftadır balkonda oturamıyoruz, çok soğuk // Balkonda bir haftadır oturamıyoruz, hava soğuk
    Polise gitmeden önce oteli arayalım. = Прежде чем идти в полицию, давай позвоним в отель. // Polise gitmeden önce otele telefon edelim
    Bu yolculuğu hiç unutamayacağım. = Я никогда не смогу забыть эту поездку. // Bu yolculuğu hiç unutamam. // Bu yolculuğu hiçbir zaman unutamayacağım // Bu yolculuğu hiçbir zaman unutamam // Bu yolculuğu asla unutamayacağım // Bu yolculuğu asla unutamam
    Sorunu anlatamadım, çünkü Türkçem kötüydü. = Я не смогла объяснить проблему, потому что у меня был плохой турецкий. // Problemi anlatamadım, çünkü Türkçem kötüydü`]],
    d: [[`Скажите, что это не получается или не получилось; время не меняйте`, `
    Sizi iyi duyuyorum. => Sizi iyi duyamıyorum. = Я вас плохо слышу.
    Dün denizde yüzdük. => Dün denizde yüzemedik. = Вчера мы не смогли искупаться в море.
    Yarın erken kalkacağım. => Yarın erken kalkamayacağım. = Завтра я не смогу рано встать.
    Ali bu kutuyu açar. => Ali bu kutuyu açamaz. = Али не сможет открыть эту коробку.
    Sabah gazeteyi okudum. => Sabah gazeteyi okuyamadım. = Утром я не смогла прочитать газету.
    Meydanda taksi bulduk. => Meydanda taksi bulamadık. = На площади мы не смогли найти такси.
    Bu fiyata oda veririz. => Bu fiyata oda veremeyiz. = За такую цену мы не можем дать номер.
    Müşteriler internete bağlanıyor. => Müşteriler internete bağlanamıyor. // Müşteriler internete bağlanamıyorlar = Клиенты не могут подключиться к интернету.
    Kahvaltıya yetiştiniz. => Kahvaltıya yetişemediniz. = Вы не успели на завтрак.
    Akşam sizi karşılayacağız. => Akşam sizi karşılayamayacağız. = Вечером мы не сможем вас встретить.
    Bu kahveyi içerim. => Bu kahveyi içemem. = Я не могу пить этот кофе.
    Dedem merdivenden çıkıyor. => Dedem merdivenden çıkamıyor. = Дедушка не может подняться по лестнице.
    Arabayı otelin önünde bıraktın. => Arabayı otelin önünde bırakamadın. = Ты не смог оставить машину перед отелем.
    Bu fotoğrafta seni görüyorum. => Bu fotoğrafta seni göremiyorum. = На этой фотографии я тебя не вижу.
    Sen bu bavulu götürürsün. => Sen bu bavulu götüremezsin. = Ты не унесёшь этот чемодан.`], [`Перескажите в другом времени, оно указано в скобках`, `
    Uçağımız gecikti. (будущее) => Uçağımız gecikecek. = Наш самолёт задержится.
    Çilingiri bekliyoruz. (прошедшее) => Çilingiri bekledik. = Мы ждали мастера по замкам.
    Odayı değiştireceğim. (настоящее) => Odayı değiştiriyorum. = Я меняю номер.
    Polise gittiniz mi? (будущее) => Polise gidecek misiniz? = Вы пойдёте в полицию?
    Bizi kim karşılayacak? (прошедшее) => Bizi kim karşıladı? = Кто нас встретил?
    Ona yardım ediyoruz. (широкое) => Ona yardım ederiz. = Мы ему поможем.
    Otelin otobüsü burada duruyor. (широкое) => Otelin otobüsü burada durur. = Автобус отеля останавливается здесь.
    Size yeni havlu vereceğiz. (широкое) => Size yeni havlu veririz. = Мы дадим вам новое полотенце.
    Bagajımı bulamadım. (настоящее) => Bagajımı bulamıyorum. = Я не могу найти свой багаж.
    Bu gürültüde uyuyamıyorum. (будущее) => Bu gürültüde uyuyamayacağım. = В таком шуме я не смогу спать.
    Kahvaltıyı odaya getirdiler mi? (широкое) => Kahvaltıyı odaya getirirler mi? = Завтрак приносят в номер?
    Misafiri ben götürürüm. (будущее) => Misafiri ben götüreceğim. = Гостя отвезу я.
    İnternete bağlanmadın. (настоящее) => İnternete bağlanmıyorsun. = Ты не подключаешься к интернету.
    Sorunu müdüre anlatıyorum. (прошедшее) => Sorunu müdüre anlattım. = Я рассказала о проблеме директору.
    Turistler vapura binemedi. (настоящее) => Turistler vapura binemiyor. // Turistler vapura binemiyorlar. = Туристы не могут сесть на паром.`]]}]
};
const W10 = {
  t01: [[`
    Sağ olun = Спасибо (на «вы»)
    Hoşça kalın = До свидания (говорит тот, кто уходит, на «вы»)
    iyi uykular = Сладких снов
    iyi hafta sonları = Хороших выходных
    yeter = Хватит, достаточно ; kahve yeter`, `
    Sağ olun, kahve yeter. = Спасибо, кофе хватит. (на «вы») // Kahve yeter, sağ olun. // Teşekkürler, kahve yeter. // Teşekkür ederim, kahve yeter.
    Teşekkürler, hoşça kalın! = Спасибо, до свидания! (вы уходите) // Sağ olun, hoşça kalın! // Teşekkür ederim, hoşça kalın!
    İyi geceler Ali, iyi uykular! = Спокойной ночи, Али, сладких снов! // Ali, iyi geceler, iyi uykular!
    Hoşça kalın, iyi hafta sonları! = До свидания, хороших выходных! (вы уходите) // İyi hafta sonları, hoşça kalın!
    Yeter lütfen, çok geç oldu! = Хватит, пожалуйста, уже очень поздно! // Lütfen yeter, çok geç oldu!`], [`
    senin = Твой, твоя, твоё ; senin adın
    hocam = Учитель, «мой учитель» (обращение к преподавателю и к тому, кого уважают за знания)`, `
    Murat, senin soyadın ne? = Мурат, а как твоя фамилия? // Senin soyadın ne, Murat?
    Merhaba hocam, benim adım Olga. = Здравствуйте, учитель, меня зовут Ольга. // Merhaba öğretmenim, benim adım Olga. // Merhaba hocam, ben Olga.`], [`
    de = Тоже, и (стоит после слова; второй вид da) ; Elif de iyi
    aynen = Именно так, вот-вот
    herhalde = Наверное
    canım = Дорогая, дорогой; буквально «душа моя» (обращение к близким)
    Sıhhatler olsun = С лёгким паром (после душа, бани, стрижки)`, `
    Ben de iyiyim, Elif de iyi. = У меня тоже всё хорошо, и у Элиф тоже. // Ben de iyiyim, Elif de.
    Aynen, ben de çok yorgunum. = Вот-вот, я тоже очень устала.
    Herhalde yeni misafir de yorgun. = Наверное, новый гость тоже устал. // Yeni misafir de yorgun herhalde. // Yeni misafir de herhalde yorgun.
    Merhaba canım, ne haber? = Привет, дорогая, что нового? // Selam canım, ne haber? // Merhaba canım, ne var ne yok? // Selam canım, ne var ne yok?
    Sıhhatler olsun, Murat Bey! = С лёгким паром, Мурат-бей! // Murat Bey, sıhhatler olsun!`]],
  t02: [[`
    harf = Буква ; son harf
    ses = Звук, голос
    hata = Ошибка
    ödev = Домашнее задание
    örnek = Пример
    cümle = Предложение (в тексте)
    lale = Тюльпан
    çorap = Носки, чулки
    terlik = Тапочки, шлёпанцы
    ütü = Утюг
    düğme = Кнопка; пуговица
    vazo = Ваза`, `
    Son harf noktasız, Ali. = Последняя буква без точки, Али. // Ali, son harf noktasız.
    Radyo var, ses yok. = Радио есть, а звука нет. // Radyo var ama ses yok.
    Hata yok, aferin! = Ошибок нет, молодец! // Aferin, hata yok!
    Ödev çok kolay, teşekkürler! = Домашнее задание очень лёгкое, спасибо! // Ödev çok kolay, teşekkür ederim! // Ödev çok kolay, sağ olun!
    Örnek var, cümle kolay. = Пример есть, предложение лёгкое.
    Gül var, lale yok. = Розы есть, а тюльпанов нет. // Gül var ama lale yok.
    Çorap var, terlik yok. = Носки есть, а тапочек нет. // Çorap var ama terlik yok.
    Elif Hanım, ütü nerede? = Элиф-ханым, где утюг? // Ütü nerede, Elif Hanım?
    Pardon, düğme nerede? = Извините, где кнопка? // Affedersiniz, düğme nerede?
    Teşekkür ederim! Vazo nerede? = Спасибо! А ваза где? // Teşekkürler! Vazo nerede? // Sağ ol! Vazo nerede? // Sağ olun! Vazo nerede?`], [`
    ada = Остров ; ada, adalar
    hayvan = Животное ; hayvanlar
    bulut = Облако, туча ; bulutlar
    dalga = Волна ; büyük dalgalar
    haber = Новость, известие ; haberler
    cevap = Ответ ; cevaplar
    mesaj = Сообщение ; çok mesaj
    video = Видео ; videolar
    oyuncak = Игрушка ; oyuncaklar
    silgi = Ластик
    mobilya = Мебель ; eski mobilyalar
    halı = Ковёр ; halılar
    dükkân = Лавка, небольшой магазин ; küçük bir dükkân
    kilise = Церковь ; eski bir kilise`, `
    Kaptan, adalar nerede? = Капитан, где острова? // Adalar nerede, kaptan?
    Ev küçük ama çok hayvan var. = Дом маленький, но животных много. // Ev küçük ama hayvan çok.
    Bulutlar var, yıldızlar yok. = Облака есть, а звёзд нет. // Bulut var, yıldız yok. // Bulutlar var ama yıldızlar yok. // Bulut var ama yıldız yok.
    Çocuklar, dalgalar çok büyük! = Дети, волны очень большие! // Dalgalar çok büyük, çocuklar!
    Haberler iyi, çok teşekkürler! = Новости хорошие, большое спасибо! // Haberler iyi, çok teşekkür ederim!
    Öğretmenim, cevaplar nerede? = Учитель, где ответы? // Cevaplar nerede, öğretmenim? // Hocam, cevaplar nerede?
    Çok mesaj var, video yok. = Сообщений много, а видео нет. // Çok mesaj var ama video yok. // Mesaj çok, video yok.
    Kitaplar ve oyuncaklar nerede? = Где книги и игрушки? // Oyuncaklar ve kitaplar nerede?
    Kalem var ama silgi yok. = Ручка есть, но ластика нет.
    Ev büyük ama mobilyalar eski. = Дом большой, но мебель старая. // Ev büyük ama mobilya eski.
    Halılar eski ama çok iyi. = Ковры старые, но очень хорошие.
    Dükkân küçük, ev büyük. = Лавка маленькая, а дом большой. // Dükkân küçük ama ev büyük.
    Kilise büyük ve çok eski. = Церковь большая и очень старая.`], [`
    ayran = Айран (напиток из йогурта, воды и соли)
    maden suyu = Минеральная вода с газом
    kola = Кола
    buz = Лёд ; buzlu, buzsuz
    yoğurt = Йогурт (турецкий, без сахара) ; yoğurtlu çorba
    tereyağı = Сливочное масло
    reçel = Варенье
    çikolata = Шоколад ; çikolatalı süt
    fındık = Фундук ; fındıklı
    fıstık = Арахис; фисташки ; fıstıklı
    ceviz = Грецкий орех ; cevizli
    baklava = Баклава ; cevizli baklava
    çilek = Клубника ; çilekli
    muz = Банан ; muzlu süt
    sarımsak = Чеснок ; sarımsaklı, sarımsaksız
    maydanoz = Петрушка ; maydanozlu
    baharat = Специи ; baharatlı, baharatsız
    salatalık = Огурец
    sucuk = Суджук, пряная говяжья колбаса ; sucuklu yumurta
    sosis = Сосиска ; sosisli
    makarna = Макароны ; peynirli makarna`, `
    Ayran tuzlu mu, tuzsuz mu? = Айран солёный или несолёный? // Ayran tuzsuz mu, tuzlu mu?
    Bir limonlu maden suyu, lütfen. = Одну минеральную воду с лимоном, пожалуйста. // Bir maden suyu, limonlu, lütfen. // Limonlu bir maden suyu, lütfen.
    Bir kola, buzsuz, lütfen. = Одну колу, безо льда, пожалуйста. // Bir buzsuz kola, lütfen. // Buzsuz bir kola, lütfen.
    Yoğurt var mı? Ballı, lütfen. = Йогурт есть? С мёдом, пожалуйста.
    Tereyağı ve reçel var mı? = Сливочное масло и варенье есть? // Reçel ve tereyağı var mı?
    Çikolatalı dondurma yok, çilekli var. = Шоколадного мороженого нет, есть клубничное. // Çikolatalı dondurma yok ama çilekli var.
    Fıstıklı baklava çok lezzetli! = Баклава с фисташками очень вкусная!
    Fındıklı mı, cevizli mi? = С фундуком или с грецким орехом? // Cevizli mi, fındıklı mı?
    Muzlu süt çok güzel, teşekkürler! = Банановое молоко очень вкусное, спасибо! // Muzlu süt çok lezzetli, teşekkürler! // Muzlu süt çok güzel, teşekkür ederim! // Muzlu süt çok güzel, sağ olun!
    Çorba sarımsaklı mı, sarımsaksız mı? = Суп с чесноком или без чеснока? // Çorba sarımsaksız mı, sarımsaklı mı?
    Patates maydanozsuz, lütfen. = Картофель без петрушки, пожалуйста. // Maydanozsuz patates, lütfen.
    Baharatsız bir makarna, lütfen. = Макароны без специй, пожалуйста. // Bir baharatsız makarna, lütfen. // Baharatsız makarna, lütfen.
    Peynir, zeytin, salatalık: çok güzel! = Сыр, маслины, огурцы: прекрасно!
    Yumurta sucuklu mu, sosisli mi? = Яйца с суджуком или с сосисками? // Yumurta sosisli mi, sucuklu mu?`]],
  t03: [[`
    turizmci = Работник туризма
    şarkıcı = Певец, певица
    ressam = Художник, художница
    makas = Ножницы
    kulaklık = Наушники
    kimlik = Удостоверение личности
    priz = Розетка
    diş fırçası = Зубная щётка
    diş macunu = Зубная паста
    sabun = Мыло
    şampuan = Шампунь
    otogar = Автовокзал
    hamam = Хаммам, баня`, `
    Seda öğretmen, Olga turizmci. = Седа — учительница, а Ольга работает в туризме. // Olga turizmci, Seda öğretmen.
    Şu kadın kim, şarkıcı mı? = Кто вон та женщина, певица? // O kadın kim, şarkıcı mı?
    Bu resim çok güzel! Ressam kim? = Эта картина очень красивая! Кто художник?
    İşte makas, buyurun. = Вот ножницы, пожалуйста. (подаёте) // Buyurun, işte makas.
    Kulaklık nerede? Bak, işte! = Где наушники? Смотри, вот!
    Kimlik ve telefon, lütfen. = Удостоверение и телефон, пожалуйста. // Telefon ve kimlik, lütfen.
    Burası çok iyi: masa var, priz var. = Здесь очень хорошо: есть стол, есть розетка.
    Diş fırçası var, diş macunu yok. = Зубная щётка есть, а зубной пасты нет. // Diş fırçası var ama diş macunu yok.
    Bu şampuan mı, sabun mu? = Это шампунь или мыло? // Bu sabun mu, şampuan mı?
    Burası neresi? Otogar mı? = Что это за место? Автовокзал?
    Orası hamam, burası müze. = Там хаммам, а здесь музей. // Burası müze, orası hamam.`], [`
    kumanda = Пульт (от телевизора, кондиционера)
    karakol = Отделение полиции
    konsolosluk = Консульство
    iş kadını = Деловая женщина
    futbolcu = Футболист
    sırt çantası = Рюкзак
    mendil = Носовой платок (и бумажный)
    şaka = Шутка
    gerçek = Правда; настоящий ; gerçek deri
    rüya = Сон, сновидение
    altın = Золото, золотой ; altın yüzük
    gümüş = Серебро, серебряный ; gümüş kolye
    deri = Кожа (материал), кожаный ; deri çanta
    ipek = Шёлк, шёлковый ; ipek halı
    yüzük = Кольцо
    küpe = Серьга, серёжки ; küpeler
    kolye = Ожерелье, цепочка (с подвеской)
    heykel = Статуя, скульптура
    kopya = Копия`, `
    Bu telefon değil, kumanda. = Это не телефон, а пульт.
    Burası karakol değil, konsolosluk. = Здесь не отделение полиции, а консульство.
    Olga Hanım doktor değil, iş kadını. = Ольга-ханым не врач, а деловая женщина.
    O futbolcu değil, şarkıcı. = Он не футболист, а певец.
    Sırt çantası büyük değil, küçük. = Рюкзак не большой, а маленький.
    Affedersiniz, mendil var mı? = Извините, бумажные платки есть? // Pardon, mendil var mı?
    Bu şaka değil, gerçek! = Это не шутка, а правда! // Şaka değil, gerçek!
    Bu rüya mı, gerçek mi? = Это сон или правда? // Bu bir rüya mı, gerçek mi? // Bu gerçek mi, rüya mı?
    Bu yüzük altın değil, gümüş. = Это кольцо не золотое, а серебряное.
    Çanta gerçek deri, değil mi? = Сумка из настоящей кожи, не так ли? // Bu çanta gerçek deri, değil mi?
    Şu halı ipek mi? = Вон тот ковёр шёлковый? // O halı ipek mi?
    Küpeler altın, kolye gümüş. = Серёжки золотые, а цепочка серебряная. // Kolye gümüş, küpeler altın.
    Bu heykel gerçek değil, kopya. = Эта статуя не настоящая, это копия.`], [`
    yüksek = Высокий (о доме, горе, цене); громкий ; yüksek dağ
    alçak = Низкий ; alçak kapı
    kalın = Толстый (о вещи) ; kalın kitap
    ince = Тонкий ; ince defter
    derin = Глубокий ; derin su
    sert = Твёрдый, жёсткий ; sert ekmek
    kuru = Сухой
    ıslak = Мокрый
    kirli = Грязный (о вещи, одежде) ; kirli çorap
    kocaman = Огромный ; kocaman bir köpek
    garip = Странный
    basit = Простой, несложный
    normal = Нормальный, обычный
    romantik = Романтичный
    güvenli = Безопасный
    sağlam = Прочный, крепкий
    kaliteli = Качественный
    yuvarlak = Круглый ; yuvarlak masa
    hoş = Приятный, милый`, `
    Dağ yüksek, yol dar ve tehlikeli. = Гора высокая, а дорога узкая и опасная. // Dağ yüksek, yol tehlikeli ve dar.
    Bu ev eski, kapılar alçak. = Этот дом старый, двери низкие.
    Kitap kalın ama dil basit. = Книга толстая, но язык простой.
    Hangi defter? İnce mi, kalın mı? = Какая тетрадь? Тонкая или толстая? // Hangi defter? Kalın mı, ince mi?
    Su derin değil, burası güvenli. = Вода неглубокая, здесь безопасно. // Burası güvenli, su derin değil.
    Bu ekmek çok sert ve kuru. = Этот хлеб очень твёрдый и сухой. // Bu ekmek çok kuru ve sert.
    Pardon, bu koltuk ıslak ve kirli. = Извините, это кресло мокрое и грязное. // Pardon, bu koltuk kirli ve ıslak. // Affedersiniz, bu koltuk ıslak ve kirli.
    Bak, kocaman bir köpek! = Смотри, огромная собака! // Bak, kocaman bir köpek var!
    Bu şarkı biraz garip ama güzel. = Эта песня немного странная, но красивая.
    Biraz pahalı ama normal. = Немного дорого, но нормально.
    Burası çok hoş ve romantik. = Здесь очень мило и романтично. // Burası çok romantik ve hoş.
    Bu çanta kaliteli ve çok sağlam. = Эта сумка качественная и очень прочная.
    Yuvarlak masa dolu mu? = Круглый стол занят?`]],
  t4: [[``, ``], [`
    battaniye = Одеяло, плед
    çarşaf = Простыня
    buzdolabı = Холодильник
    duş = Душ
    sivrisinek = Комар
    tuvalet kâğıdı = Туалетная бумага`, `
    Yatakta çarşaf var ama battaniye yok. = На кровати есть простыня, но нет одеяла. // Yatakta çarşaf var, battaniye yok.
    Buzdolabı burada değil, mutfakta. = Холодильник не здесь, а на кухне. // Buzdolabı mutfakta, burada değil.
    Banyoda duş var ama perde yok. = В ванной есть душ, но нет шторы. // Banyoda duş var, perde yok.
    Odada kocaman bir sivrisinek var! = В комнате огромный комар!
    Banyoda sabun ve tuvalet kâğıdı yok. = В ванной нет мыла и туалетной бумаги. // Banyoda tuvalet kâğıdı ve sabun yok.`], [`
    onlarda = У них ; Anahtar onlarda.
    her yerde = Везде
    şarj = Заряд, зарядка батареи ; Telefonda şarj yok.
    şarj aleti = Зарядное устройство`, `
    Biletler bizde değil, onlarda. = Билеты не у нас, а у них. // Biletler onlarda, bizde değil.
    Burada her yerde Wi-Fi var. = Здесь везде есть вай-фай.
    Telefonda şarj yok, şarj aleti kimde? = В телефоне нет заряда, у кого зарядное устройство? // Telefonda şarj yok, kimde şarj aleti var?`]],
  t05: [[`
    armut = Груша
    şeftali = Персик
    kayısı = Абрикос
    kiraz = Черешня
    karpuz = Арбуз
    kavun = Дыня
    incir = Инжир
    nar = Гранат
    mandalina = Мандарин
    patlıcan = Баклажан
    kabak = Кабачок; тыква
    dilim = Ломтик, кусок (хлеба, арбуза) ; bir dilim ekmek
    poşet = Пакет (пластиковый)`, `
    İki tane armut, üç tane şeftali, lütfen. = Две груши и три персика, пожалуйста. // İki armut, üç şeftali, lütfen. // İki armut ve üç şeftali, lütfen. // İki tane armut ve üç tane şeftali, lütfen.
    Tabakta birkaç kiraz var, kayısı yok. = На тарелке несколько черешен, а абрикосов нет. // Tabakta birkaç kiraz var ama kayısı yok. // Tabakta birkaç tane kiraz var, kayısı yok.
    İki dilim karpuz, bir dilim kavun, lütfen. = Два ломтика арбуза и один ломтик дыни, пожалуйста. // İki dilim karpuz ve bir dilim kavun, lütfen.
    Kutuda on tane incir var. = В коробке десять штук инжира. // Kutuda on incir var.
    Bu nar çok büyük, bir tane yeter. = Этот гранат очень большой, одного хватит. // Bu nar çok büyük, bir tane yeterli.
    On kişi var ama sadece dokuz mandalina var. = Людей десять, а мандаринов только девять. // On kişi var, sadece dokuz mandalina var. // On kişi var ama sadece dokuz tane mandalina var. // On kişi var, sadece dokuz tane mandalina var. // On kişi var ama mandalina sadece dokuz tane.
    Patlıcan kaç tane? Kabak yok mu? = Сколько баклажанов? А кабачков нет? // Kaç patlıcan var? Kabak yok mu? // Kaç tane patlıcan var? Kabak yok mu?
    Bir poşet yeter, sağ olun. = Одного пакета хватит, спасибо. // Bir poşet yeter, teşekkürler. // Bir poşet yeter, teşekkür ederim. // Sağ olun, bir poşet yeter.`], [``, ``], [`
    kaça = Почём, за сколько ; Bu kaça?
    avro = Евро ; elli avro
    dolar = Доллар
    kuruş = Куруш (сотая часть лиры) ; elli kuruş
    gram = Грамм ; yüz gram
    yüzde = Процент (стоит перед числом) ; yüzde on
    kasa = Касса
    fiş = Чек
    SIM kart = Сим-карта
    bankamatik = Банкомат
    döviz bürosu = Обменник, пункт обмена валюты
    ücretsiz = Бесплатный, бесплатно
    bedava = Даром, бесплатно (разговорное)
    kiralık = Сдаётся (внаём), в аренду ; kiralık daire`, `
    Bu SIM kart kaça? = Почём эта сим-карта? // Bu SIM kart kaç lira? // Bu SIM kart ne kadar?
    Elli avro mu, elli dolar mı? = Пятьдесят евро или пятьдесят долларов? // Elli dolar mı, elli avro mu?
    Toplam yirmi lira elli kuruş. = Всего двадцать лир пятьдесят курушей.
    İki yüz gram beyaz peynir, lütfen. = Двести граммов белого сыра, пожалуйста.
    İkinci katta yüzde on indirim var. = На втором этаже скидка десять процентов.
    Affedersiniz, kasa kaçıncı katta? = Извините, на каком этаже касса? // Pardon, kasa kaçıncı katta?
    Fiş poşette, para cüzdanda. = Чек в пакете, а деньги в кошельке. // Para cüzdanda, fiş poşette.
    İlk gün ücretsiz, ikinci gün yüz lira. = Первый день бесплатно, второй день — сто лир. // İlk gün bedava, ikinci gün yüz lira. // Birinci gün ücretsiz, ikinci gün yüz lira.
    İkinci kahve bedava mı? Çok iyi! = Второй кофе бесплатно? Очень хорошо! // İkinci kahve ücretsiz mi? Çok iyi!
    Bankamatik zemin katta mı? = Банкомат на нижнем этаже?
    Döviz bürosu şu sokakta, son dükkân. = Обменник вон на той улице, последняя лавка.
    Üçüncü katta kiralık bir daire var. = На третьем этаже сдаётся квартира. // Üçüncü katta kiralık daire var.`]],
  t07: [[`
    öğle yemeği = Обед ; öğle yemeği yemek
    akşam yemeği = Ужин
    araba kullanmak = Водить машину
    fabrika = Завод, фабрика ; fabrikada çalışmak
    ağlamak = Плакать
    gülümsemek = Улыбаться
    bağırmak = Кричать
    şarkı söylemek = Петь
    kahve yapmak = Варить, делать кофе
    not almak = Записывать, делать заметки
    staj yapmak = Проходить практику, стажировку`, `
    Şimdi ofiste öğle yemeği yiyoruz. = Сейчас мы обедаем в офисе. // Biz şimdi ofiste öğle yemeği yiyoruz.
    Akşam yemeği hazır, herkes masada. = Ужин готов, все за столом.
    Babam çok iyi araba kullanıyor. = Мой папа очень хорошо водит машину.
    Kemal Bey bir fabrikada çalışıyor. = Кемаль-бей работает на заводе. // Kemal Bey fabrikada çalışıyor.
    Çocuklar bahçede bağırıyor, bebek ağlıyor. = Дети кричат в саду, малыш плачет. // Çocuklar bahçede bağırıyorlar, bebek ağlıyor.
    Bu fotoğrafta herkes gülümsüyor. = На этой фотографии все улыбаются. // Herkes bu fotoğrafta gülümsüyor.
    Elif mutfakta şarkı söylüyor. = Элиф поёт на кухне.
    Ben kahve yapıyorum, sen bekliyorsun. = Я варю кофе, а ты ждёшь. // Ben kahve pişiriyorum, sen bekliyorsun.
    Derste çok not alıyorum. = На уроке я много записываю.
    Seda bir otelde staj yapıyor. = Седа проходит практику в отеле. // Seda otelde staj yapıyor.`], [`
    niye = Почему, зачем (разговорное)
    pek = Очень; с отрицанием «не очень» ; pek iyi değil
    bile = Даже (стоит после слова) ; akşamları bile
    özellikle = Особенно
    gerek yok = Не нужно, незачем
    spor = Спорт
    sigara içmek = Курить
    bira = Пиво
    şarap = Вино
    vejetaryen = Вегетарианец, вегетарианка`, `
    Niye kahvaltı etmiyorsun, hasta mısın? = Почему ты не завтракаешь, ты болеешь? // Neden kahvaltı etmiyorsun, hasta mısın? // Niye kahvaltı yapmıyorsun, hasta mısın? // Neden kahvaltı yapmıyorsun, hasta mısın?
    Bu telefon pek iyi çalışmıyor. = Этот телефон не очень хорошо работает.
    Elif akşamları bile çalışıyor. = Элиф работает даже по вечерам.
    Çok çalışıyorum, özellikle sabahları. = Я много работаю, особенно по утрам. // Özellikle sabahları çok çalışıyorum.
    Gerek yok, evde bekliyoruz. = Не нужно, мы ждём дома.
    Televizyonda her akşam spor var. = По телевизору каждый вечер спорт. // Her akşam televizyonda spor var.
    Ben sigara içmiyorum, ya siz? = Я не курю, а вы?
    Şarap içmiyorum ama arada sırada bira içiyorum. = Вино я не пью, но время от времени пью пиво. // Arada sırada bira içiyorum ama şarap içmiyorum.
    Et yemiyorum, ben vejetaryenim. = Я не ем мясо, я вегетарианка. // Ben vejetaryenim, et yemiyorum.`], [`
    nadiren = Редко
    tıraş olmak = Бриться
    diş fırçalamak = Чистить зубы
    ev işi = Домашние дела, работа по дому ; ev işi yapmak`, `
    Nadiren televizyon izliyorum, genellikle okuyorum. = Я редко смотрю телевизор, обычно читаю. // Nadiren televizyon izliyorum, genellikle kitap okuyorum. // Televizyonu nadiren izliyorum, genellikle okuyorum.
    Babam her sabah tıraş oluyor. = Мой папа бреется каждое утро. // Her sabah babam tıraş oluyor.
    Sabah ve akşam diş fırçalıyorum. = Я чищу зубы утром и вечером. // Sabah akşam diş fırçalıyorum. // Sabah ve akşam dişlerimi fırçalıyorum. // Sabah akşam dişlerimi fırçalıyorum. // Dişlerimi sabah ve akşam fırçalıyorum.
    Ayşe ev işi yapıyor ve radyo dinliyor. = Айше занимается домашними делами и слушает радио. // Ayşe ev işi yapıyor, radyo dinliyor. // Ayşe radyo dinliyor ve ev işi yapıyor.`]],
  t08: [[`
    uçmak = Летать, лететь ; İstanbul'a uçmak
    geri dönmek = Возвращаться обратно
    içeri = Внутрь ; içeri girmek
    şehir merkezi = Центр города
    hiçbir yere = Никуда (с отрицанием)
    neye = Чему, на что ; Neye bakıyorsun?
    buna = Этому, на это
    dolmuş = Долмуш, маршрутка
    minibüs = Микроавтобус
    berber = Мужской парикмахер, мужская парикмахерская
    güvenmek = Доверять (кому) ; Elif'e güveniyorum.
    inanmak = Верить (кому, чему) ; Buna inanıyorum.
    Polonya = Польша
    Ukrayna = Украина`, `
    Yarın sabah İstanbul'a uçuyorum. = Завтра утром я лечу в Стамбул.
    Yarın Minsk'e geri dönüyorum. = Завтра я возвращаюсь обратно в Минск. // Minsk'e yarın geri dönüyorum.
    Siz içeri girmiyor musunuz? = А вы не заходите внутрь? // İçeri girmiyor musunuz siz?
    Affedersiniz, burası şehir merkezi mi? = Извините, это центр города? // Pardon, burası şehir merkezi mi? // Affedersiniz, şehir merkezi burası mı?
    Bu akşam hiçbir yere gitmiyoruz. = Сегодня вечером мы никуда не идём. // Hiçbir yere gitmiyoruz bu akşam.
    Neye bakıyorsun, denize mi? = На что ты смотришь, на море?
    Hayır, ben buna inanmıyorum. = Нет, я этому не верю.
    Bu dolmuş nereye gidiyor? = Куда едет эта маршрутка?
    Minibüse değil, otobüse biniyoruz. = Мы садимся не в микроавтобус, а в автобус. // Otobüse biniyoruz, minibüse değil.
    Babam yarın berbere gidiyor. = Мой папа завтра идёт в мужскую парикмахерскую. // Yarın babam berbere gidiyor.
    Elif'e güveniyorum, o iyi bir avukat. = Я доверяю Элиф, она хороший адвокат.
    Polonya'ya mı, Ukrayna'ya mı gidiyorsunuz? = Вы едете в Польшу или в Украину? // Ukrayna'ya mı, Polonya'ya mı gidiyorsunuz? // Polonya'ya mı gidiyorsunuz, Ukrayna'ya mı?`], [`
    neyle = Чем, на чём ; Neyle gidiyoruz?
    bundan = От этого, из этого
    feribot = Паром (с машинами)
    motosiklet = Мотоцикл
    Litvanya = Литва
    inek = Корова
    hediyelik eşya = Сувениры
    evden çalışmak = Работать из дома, удалённо`, `
    Adaya neyle gidiyoruz, feribotla mı? = На чём мы едем на остров, на автомобильном пароме? // Biz adaya neyle gidiyoruz, feribotla mı?
    Bundan hiç hoşlanmıyorum. = Мне это совсем не нравится. (глагол hoşlanmak)
    Burak işe motosikletle gidiyor. = Бурак ездит на работу на мотоцикле. // Burak motosikletle işe gidiyor.
    Bu otobüs Litvanya'dan geliyor. = Этот автобус едет из Литвы.
    Köyde yaşıyor ama ineklerden korkuyor. = Он живёт в деревне, но боится коров. // Köyde yaşıyor ama inekten korkuyor.
    Pazardan hediyelik eşya alıyoruz. = Мы покупаем на рынке сувениры. // Biz pazardan hediyelik eşya alıyoruz. // Pazarda hediyelik eşya alıyoruz.
    Ofise gitmiyorum, evden çalışıyorum. = Я не езжу в офис, я работаю из дома. // Evden çalışıyorum, ofise gitmiyorum.`], [`
    benden = От меня, у меня (просить); чем я
    senden = От тебя, у тебя (просить); чем ты
    sizden = От вас, у вас (просить); чем вы
    cevap vermek = Отвечать (кому, на что) ; soruya cevap vermek
    öğretmek = Учить (кого-то), преподавать ; bana Türkçe öğretiyor`, `
    Ali benden yardım istiyor. = Али просит у меня помощи.
    Senden mesaj bekliyorum. = Я жду от тебя сообщения. // Senden bir mesaj bekliyorum.
    Bu hediye sizden mi? = Этот подарок от вас?
    Öğretmen sorulara cevap veriyor. = Учитель отвечает на вопросы.
    Olga bize İngilizce öğretiyor. = Ольга учит нас английскому.`]],
  t10: [[`
    anne baba = Родители ; anne babam
    büyükanne = Бабушка (любая)
    büyükbaba = Дедушка (то же, что dede)
    kayınvalide = Свекровь, тёща
    kayınpeder = Свёкор, тесть
    ikiz = Близнец ; ikizler
    nazik = Любезный, деликатный
    iyi kalpli = Добрый, с добрым сердцем
    karakter = Характер
    alışkanlık = Привычка
    memleket = Родные края, родина
    Belarusça = Белорусский язык, по-белорусски
    Lehçe = Польский язык, по-польски`, `
    Anne babam köyde yaşıyor. = Мои родители живут в деревне. // Annem babam köyde yaşıyor. // Annemle babam köyde yaşıyor. // Anne babam köyde oturuyor.
    Büyükannem Lehçe biliyor, ben bilmiyorum. = Моя бабушка знает польский, а я не знаю. // Babaannem Lehçe biliyor, ben bilmiyorum. // Anneannem Lehçe biliyor, ben bilmiyorum.
    Büyükbabam evde Belarusça konuşuyor. = Мой дедушка дома говорит по-белорусски. // Dedem evde Belarusça konuşuyor.
    Kayınvalidem çok nazik biri. = Моя свекровь — очень деликатный человек. // Kayınvalidem çok nazik bir insan. // Kayınvalidem çok nazik.
    Kayınpederim emekli bir doktor. = Мой свёкор — врач на пенсии. // Kayınpederim emekli doktor.
    İkizlerimiz beş yaşında. = Нашим близнецам пять лет.
    Eşiniz çok iyi kalpli biri. = Ваш супруг — очень добрый человек. // Eşiniz çok iyi kalpli bir insan. // Eşiniz çok iyi kalpli.
    Eşim sakin ama karakteri güçlü. = Мой муж спокойный, но характер у него сильный. // Kocam sakin ama karakteri güçlü.
    Kahve benim sabah alışkanlığım. = Кофе — моя утренняя привычка.
    Sizin memleketiniz neresi? = А где ваши родные края? // Memleketiniz neresi?`], [`
    nişanlı = Помолвлен, помолвлена; жених, невеста ; nişanlım
    boşanmış = Разведён, разведена
    hamile = Беременная
    tek çocuk = Единственный ребёнок
    erkek arkadaş = Парень, молодой человек (в отношениях) ; erkek arkadaşım
    kız arkadaş = Девушка (в отношениях) ; kız arkadaşım
    çocukluk arkadaşı = Друг детства ; çocukluk arkadaşım
    dost = Близкий друг ; gerçek dost
    arkadaşlık = Дружба
    aşk = Любовь (романтическая)
    evcil hayvan = Домашнее животное
    işsiz = Безработный
    ortak = Партнёр, компаньон (в деле); общий
    deneyim = Опыт (работы, жизни)
    hak = Право ; hakkım, hakkınız
    dert = Беда, горе, забота ; derdim, derdin
    vakit geçirmek = Проводить время`, `
    Ablam nişanlı, nişanlısı İzmirli. = Моя старшая сестра помолвлена, её жених из Измира.
    Kuzenim boşanmış, iki çocuğu var. = Мой двоюродный брат разведён, у него двое детей.
    Kız kardeşim hamile, çok mutluyuz. = Моя младшая сестра беременна, мы очень счастливы.
    Ben tek çocuğum, kardeşim yok. = Я единственный ребёнок, у меня нет ни братьев, ни сестёр.
    Olga'nın erkek arkadaşı var mı? = У Ольги есть парень? // Olga'nın sevgilisi var mı?
    Burak'ın kız arkadaşı çok neşeli. = Девушка Бурака очень весёлая. // Burak'ın sevgilisi çok neşeli.
    Murat benim çocukluk arkadaşım. = Мурат — мой друг детства.
    Bu aşk değil, arkadaşlık. = Это не любовь, а дружба.
    Senin gerçek bir dostun var mı? = У тебя есть настоящий близкий друг? // Gerçek bir dostun var mı?
    Evcil hayvanınız var mı? = У вас есть домашнее животное?
    Murat işsiz değil, evden çalışıyor. = Мурат не безработный, он работает из дома.
    Şirkette iki ortağım var. = В компании у меня два партнёра. // Benim şirkette iki ortağım var.
    Bu işte deneyiminiz var mı? = У вас есть опыт в этом деле?
    Buna hakkınız yok! = У вас нет на это права! // Sizin buna hakkınız yok!
    Bir derdin mi var, niye ağlıyorsun? = У тебя какая-то беда, почему ты плачешь? // Bir derdin mi var, neden ağlıyorsun? // Bir derdin var mı, niye ağlıyorsun? // Bir derdin var mı, neden ağlıyorsun?
    Hafta sonu ailemle vakit geçiriyorum. = В выходные я провожу время с семьёй. // Hafta sonu ailemle birlikte vakit geçiriyorum. // Hafta sonu ailemle zaman geçiriyorum.`], [`
    bunun = Этого, у этого (чей?) ; bunun fiyatı
    kıvırcık = Кудрявый ; kıvırcık saç
    sakal = Борода
    bıyık = Усы
    kaş = Бровь ; kaşları
    dudak = Губа ; dudakları
    gri = Серый
    turuncu = Оранжевый
    seyahat acentesi = Турагентство
    doğum yeri = Место рождения
    araba anahtarı = Ключ от машины
    kadınlar tuvaleti = Женский туалет
    erkekler tuvaleti = Мужской туалет`, `
    Bunun fiyatı ne kadar? = Какая у этого цена? // Bunun fiyatı ne? // Bunun fiyatı kaç lira?
    Bebeğin saçları kıvırcık, gözleri mavi. = У малыша кудрявые волосы и голубые глаза. // Bebeğin saçı kıvırcık, gözleri mavi.
    Dedemin bıyığı var ama sakalı yok. = У моего дедушки есть усы, но нет бороды. // Dedemin bıyığı var, sakalı yok. // Büyükbabamın bıyığı var ama sakalı yok.
    Kızın kaşları siyah, dudakları kırmızı. = У девушки чёрные брови и красные губы. // Kızın dudakları kırmızı, kaşları siyah.
    Arabanın rengi gri mi, siyah mı? = Цвет машины серый или чёрный? // Arabanın rengi siyah mı, gri mi? // Araba gri mi, siyah mı?
    Bu çiçeğin rengi turuncu. = Цвет этого цветка оранжевый. // Bu çiçek turuncu.
    Ben bir seyahat acentesinde çalışıyorum. = Я работаю в турагентстве. // Seyahat acentesinde çalışıyorum.
    Annenizin doğum yeri neresi? = Где место рождения вашей мамы?
    Araba anahtarı babamın cebinde. = Ключ от машины в кармане у моего папы. // Arabanın anahtarı babamın cebinde.
    Burası erkekler tuvaleti, kadınlar tuvaleti orada. = Здесь мужской туалет, а женский туалет там.`]],
  t12: [[`
    şunu = Вон то (что? винительный падеж)
    tüm = Все, весь (то же, что bütün) ; tüm pencereler
    hiçbir = Ни один, никакой (с отрицанием) ; hiçbir elbise
    kot pantolon = Джинсы
    spor ayakkabı = Кроссовки (по словарю spor ayakkabısı)
    çıkarmak = Снимать (одежду); доставать, выносить
    seçmek = Выбирать
    iade etmek = Возвращать, сдавать (товар)
    taşımak = Нести, носить (груз)
    kaldırmak = Поднимать, убирать
    saymak = Считать ; para saymak
    çöp = Мусор
    kilitlemek = Запирать (на ключ)
    asmak = Вешать ; duvara asmak
    silmek = Вытирать; удалять (файл, фото)
    tamir etmek = Чинить
    bulaşık makinesi = Посудомоечная машина
    deterjan = Стиральный порошок, моющее средство
    kargo = Посылка; служба доставки
    uygulama = Приложение (в телефоне)
    indirmek = Скачивать; спускать
    kaydetmek = Сохранять, записывать (номер, файл)
    internet sitesi = Сайт`, `
    Affedersiniz, şunu görmek istiyorum. = Извините, я хочу посмотреть вон то. // Pardon, şunu görmek istiyorum. // Affedersiniz, şuna bakmak istiyorum.
    Elif tüm pencereleri kapatıyor. = Элиф закрывает все окна. // Elif bütün pencereleri kapatıyor.
    Hiçbir elbiseyi beğenmiyor. = Ей не нравится ни одно платье.
    Bu kot pantolonu beğeniyorum ama pahalı. = Эти джинсы мне нравятся, но они дорогие. // Bu kot pantolonu beğeniyorum ama çok pahalı.
    Yeni spor ayakkabılarımı arıyorum. = Я ищу свои новые кроссовки. // Yeni spor ayakkabımı arıyorum.
    Kapıda ayakkabılarımı çıkarıyorum. = У двери я снимаю обувь. // Ayakkabılarımı kapıda çıkarıyorum. // Kapıda ayakkabımı çıkarıyorum.
    Hediyeyi birlikte seçelim mi? = Выберем подарок вместе? // Hediyeyi beraber seçelim mi? // Birlikte hediye seçelim mi?
    Bu gömleği iade etmek istiyorum. = Я хочу вернуть эту рубашку.
    Bavulunuzu ben taşıyayım. = Давайте я понесу ваш чемодан. // Ben bavulunuzu taşıyayım.
    Boş tabakları kaldırayım mı? = Убрать пустые тарелки? // Boş tabakları toplayayım mı?
    Parayı sayıyorum, bir dakika! = Я считаю деньги, минутку! // Bir dakika, parayı sayıyorum!
    Çöpü çıkarayım mı? = Мне вынести мусор? // Çöpü ben çıkarayım mı?
    Gece kapıyı kilitliyor musunuz? = Вы запираете дверь на ночь? // Kapıyı gece kilitliyor musunuz? // Geceleri kapıyı kilitliyor musunuz?
    Resmi bu duvara asalım mı? = Повесим картину на эту стену? // Bu resmi duvara asalım mı?
    Eski fotoğrafları silmek istemiyorum. = Я не хочу удалять старые фотографии.
    Babam eski radyoyu tamir ediyor. = Мой папа чинит старое радио.
    Bulaşık makinesini akşam açıyoruz. = Посудомоечную машину мы включаем вечером. // Akşam bulaşık makinesini açıyoruz.
    Hangi deterjanı kullanıyorsun? = Каким стиральным порошком ты пользуешься?
    Kargoyu komşudan alıyorum. = Я забираю посылку у соседа. // Kargoyu komşumdan alıyorum.
    Bu uygulamayı telefonuma indiriyorum. = Я скачиваю это приложение на свой телефон. // Telefonuma bu uygulamayı indiriyorum.
    Numaranı telefona kaydediyorum. = Я записываю твой номер в телефон. // Numaranı telefonuma kaydediyorum. // Telefon numaranı kaydediyorum.
    Bu internet sitesini her gün açıyorum. = Я открываю этот сайт каждый день. // Her gün bu internet sitesini açıyorum.`], [`
    kendi = Свой, собственный ; kendi evim
    merak etmek = Беспокоиться (о ком); интересоваться ; Seni merak ediyorum.
    göstermek = Показывать
    tutmak = Держать; ловить; болеть (за команду) ; takım tutmak
    futbol = Футбол
    takım = Команда
    açıklamak = Объяснять
    anlam = Значение, смысл ; kelimenin anlamı
    çeviri = Перевод (текст)
    çevirmek = Переводить; поворачивать ; Türkçeye çevirmek
    uyandırmak = Будить
    tanıştırmak = Знакомить (кого-то с кем-то)
    desteklemek = Поддерживать
    tebrik etmek = Поздравлять (с успехом)
    mutlu etmek = Радовать, делать счастливым
    üzmek = Огорчать
    rahatsız etmek = Беспокоить, мешать
    kıskanmak = Ревновать, завидовать
    affetmek = Прощать`, `
    Kendi evimi çok özlüyorum. = Я очень скучаю по собственному дому.
    Seni çok merak ediyoruz. = Мы очень о тебе беспокоимся.
    Size yolu göstereyim mi? = Показать вам дорогу? // Yolu size göstereyim mi?
    Çantanı tutayım mı? = Подержать твою сумку? // Çantanı ben tutayım mı?
    Futbolu sevmiyorum ama bu takımı tutuyorum. = Футбол я не люблю, но за эту команду болею.
    Size her şeyi açıklamak istiyorum. = Я хочу вам всё объяснить. // Her şeyi size açıklamak istiyorum. // Size her şeyi anlatmak istiyorum.
    Bu kelimenin anlamını bilmiyorum. = Я не знаю значения этого слова.
    Bu çeviriyi pek beğenmiyorum. = Этот перевод мне не очень нравится.
    Mektubu Türkçeye çeviriyorum. = Я перевожу письмо на турецкий.
    Kedi beni her sabah uyandırıyor. = Кошка будит меня каждое утро. // Kedi her sabah beni uyandırıyor. // Her sabah kedi beni uyandırıyor.
    Sizi eşimle tanıştırayım. = Давайте я познакомлю вас с моим мужем. // Sizi kocamla tanıştırayım.
    Ailem beni her zaman destekliyor. = Моя семья всегда меня поддерживает. // Ailem her zaman beni destekliyor.
    Herkes Elif'i tebrik ediyor. = Все поздравляют Элиф.
    Küçük hediyeler onu mutlu ediyor. = Маленькие подарки её радуют. // Onu küçük hediyeler mutlu ediyor.
    Bu haber beni çok üzüyor. = Эта новость меня очень огорчает.
    Sizi rahatsız etmek istemiyorum. = Я не хочу вас беспокоить.
    Burak küçük kardeşini kıskanıyor. = Бурак завидует своему младшему брату. // Burak erkek kardeşini kıskanıyor. // Burak küçük erkek kardeşini kıskanıyor.
    Onu affediyor musun? = Ты его прощаешь?`], [`
    tarif = Рецепт (блюда)
    malzeme = Ингредиенты; материал ; malzemeler
    un = Мука
    salça = Томатная паста
    karabiber = Чёрный перец
    zeytinyağı = Оливковое масло
    kıyma = Фарш
    fasulye = Фасоль
    nohut = Нут
    ıspanak = Шпинат
    ekşi = Кислый
    soymak = Чистить (овощи, фрукты)
    haşlamak = Отваривать
    kızartmak = Жарить (в масле)
    dökmek = Лить, наливать; проливать
    pişmek = Вариться, печься, готовиться (о еде)
    kokmak = Пахнуть ; güzel kokmak`, `
    Annemin tarifini arıyorum. = Я ищу мамин рецепт.
    Önce tüm malzemeleri masaya koyuyorum. = Сначала я кладу на стол все ингредиенты. // Önce bütün malzemeleri masaya koyuyorum. // Önce masaya tüm malzemeleri koyuyorum. // Önce masaya bütün malzemeleri koyuyorum.
    Unu ve tuzu karıştırıyoruz. = Мы смешиваем муку и соль. // Unla tuzu karıştırıyoruz. // Tuzu ve unu karıştırıyoruz. // Un ve tuzu karıştırıyoruz.
    Soğanı kesiyorum, salçayı ekliyorum. = Я режу лук, добавляю томатную пасту. // Soğanı doğruyorum, salçayı ekliyorum. // Soğanı kesiyorum ve salçayı ekliyorum.
    Ete biraz karabiber ekliyorum. = Я добавляю в мясо немного чёрного перца. // Ete biraz karabiber koyuyorum.
    Tavaya biraz zeytinyağı döküyorum. = Я наливаю на сковороду немного оливкового масла. // Tavaya biraz zeytinyağı koyuyorum.
    Marketten yarım kilo kıyma alıyorum. = Я покупаю в магазине полкило фарша.
    Önce fasulyeyi yıkıyorum, sonra haşlıyorum. = Сначала я мою фасоль, потом отвариваю. // Fasulyeyi önce yıkıyorum, sonra haşlıyorum.
    Nohut pişiyor, çok güzel kokuyor. = Нут варится, очень вкусно пахнет.
    Ispanağı yoğurtla yiyoruz. = Шпинат мы едим с йогуртом. // Biz ıspanağı yoğurtla yiyoruz. // Ispanağı yoğurtlu yiyoruz.
    Çorba çok ekşi, limon koymuyorum. = Суп очень кислый, лимон я не кладу. // Çorba çok ekşi, limon eklemiyorum.
    Patatesleri soyuyorum ve haşlıyorum. = Я чищу картофель и отвариваю. // Patatesi soyuyorum ve haşlıyorum. // Patatesleri soyuyor ve haşlıyorum.
    Patlıcanları zeytinyağında kızartıyorum. = Баклажаны я жарю на оливковом масле.`]],
  t13: [[`
    yarım = Половина; о времени: половина первого ; yarım ekmek, saat yarım
    buçuk = С половиной (после числа) ; saat dört buçuk
    zaman = Время
    şu an = Сейчас, в данный момент
    birazdan = Скоро, через несколько минут
    bu gece = Сегодня ночью
    akşamüstü = Под вечер, ближе к вечеру
    gece yarısı = Полночь, в полночь
    sabaha karşı = Под утро
    erkenden = Рано, пораньше ; erkenden yatmak
    gün boyu = Весь день, целый день
    saatlerce = Часами, по много часов
    saat başı = Каждый час, в начале часа
    tam zamanında = Точно вовремя
    takvim = Календарь
    çalar saat = Будильник (часы)
    alarm kurmak = Ставить будильник (в телефоне)
    zil = Звонок ; Zil çalıyor.
    pil = Батарейка
    ekran = Экран
    kalkış = Отправление, вылет
    varış = Прибытие`, `
    Saat kaç? Dört buçuk. = Который час? Половина пятого. // Saat kaç? Saat dört buçuk.
    Saat yarım, herkes yemekte. = Половина первого, все на обеде. // Saat yarım, herkes öğle yemeğinde.
    Bugün hiç zamanım yok. = Сегодня у меня совсем нет времени. // Bugün hiç vaktim yok.
    Şu an ofiste değilim. = В данный момент я не в офисе. // Şu anda ofiste değilim. // Şimdi ofiste değilim.
    Birazdan eve gidiyoruz. = Через несколько минут мы едем домой. // Birazdan eve dönüyoruz. // Birkaç dakika sonra eve gidiyoruz.
    Bu gece çok yıldız var. = Сегодня ночью много звёзд.
    Akşamüstü kahve içelim mi? = Выпьем кофе под вечер? // Akşamüstü bir kahve içelim mi?
    Gece yarısı, çocuklar hâlâ uyumuyor. = Полночь, а дети всё ещё не спят. // Saat gece yarısı, çocuklar hâlâ uyumuyor.
    Uçak sabaha karşı kalkıyor. = Самолёт вылетает под утро.
    Hasan Bey sabah erkenden kalkıyor. = Хасан-бей встаёт рано утром. // Hasan Bey erkenden kalkıyor. // Hasan Bey sabah erken kalkıyor.
    Gün boyu bilgisayara bakıyorum. = Я весь день смотрю в компьютер. // Bütün gün bilgisayara bakıyorum.
    Telefonda saatlerce konuşuyorlar. = Они часами говорят по телефону. // Saatlerce telefonda konuşuyorlar.
    Otobüs saat başı geliyor. = Автобус приходит каждый час, в начале часа.
    Tren tam zamanında geliyor. = Поезд приходит точно вовремя.
    Takvime bakayım, bir dakika. = Посмотрю в календарь, минутку. // Bir dakika, takvime bakayım.
    Çalar saatim yine çalışmıyor. = Мой будильник опять не работает.
    Her akşam alarm kuruyorum. = Каждый вечер я ставлю будильник. // Her akşam alarmı kuruyorum.
    Zil çalıyor, ders başlıyor. = Звенит звонок, начинается урок.
    Saat çalışmıyor, pili yok. = Часы не работают, в них нет батарейки. // Saat çalışmıyor, pil yok.
    Ekrana bakıyorum, trenimiz yok. = Я смотрю на экран, нашего поезда нет.
    Kalkış dokuz kırk, varış on bir on. = Отправление в девять сорок, прибытие в одиннадцать десять. // Kalkış dokuz kırkta, varış on bir onda.`], [`
    görüşmek = Видеться, встречаться; созваниваться
    görüşme = Встреча, переговоры, созвон
    iş görüşmesi = Собеседование
    buluşma yeri = Место встречи
    ertelemek = Переносить, откладывать ; yarına ertelemek
    ajanda = Ежедневник
    mesai = Рабочее время, рабочий день
    çalışma saatleri = Часы работы
    yirmi dört saat = Сутки; круглосуточно ; yirmi dört saat açık
    ders programı = Расписание занятий
    temel = Основной, базовый ; temel Türkçe
    çevrim içi = Онлайн
    konferans = Конференция
    başlangıç = Начало ; dersin başlangıcı
    sergi = Выставка
    gösteri = Представление, шоу
    seans = Сеанс (в кино)
    terminal = Терминал
    peron = Платформа, перрон
    aktarma = Пересадка
    tek yön = В одну сторону (о билете)
    gidiş dönüş = Туда и обратно (о билете)`, `
    Yarın saat onda görüşelim mi? = Увидимся завтра в десять? // Yarın onda görüşelim mi? // Yarın saat onda buluşalım mı?
    Müdürle görüşme saat kaçta? = Во сколько встреча с директором? // Müdürle görüşme kaçta? // Müdürle toplantı saat kaçta?
    İş görüşmesi dokuzda, ofiste. = Собеседование в девять, в офисе. // İş görüşmesi saat dokuzda, ofiste.
    Buluşma yeri neresi, iskele mi? = Где место встречи, на пристани? // Buluşma yeri nerede, iskelede mi?
    Toplantıyı yarına erteleyelim mi? = Перенесём совещание на завтра?
    Ajandama bakıyorum, beşte randevum var. = Я смотрю в ежедневник: в пять у меня встреча. // Ajandama bakıyorum, saat beşte randevum var.
    Mesai altıda bitiyor, sonra boşum. = Рабочий день заканчивается в шесть, потом я свободна. // Mesai saat altıda bitiyor, sonra boşum.
    Müzenin çalışma saatleri ne? = Какие часы работы у музея? // Müzenin çalışma saatleri nasıl?
    Bu eczane yirmi dört saat açık. = Эта аптека открыта круглосуточно.
    Ders programı telefonumda var. = Расписание занятий есть у меня в телефоне. // Ders programı telefonumda.
    Temel Türkçe kursu yedide başlıyor. = Базовый курс турецкого начинается в семь. // Temel Türkçe kursu saat yedide başlıyor.
    Bugün dersimiz çevrim içi. = Сегодня наш урок онлайн.
    Konferans İngilizce, altı buçukta bitiyor. = Конференция на английском, заканчивается в половине седьмого. // Konferans İngilizce, saat altı buçukta bitiyor.
    Dersin başlangıcı sabah onda. = Начало урока в десять утра. // Dersin başlangıcı sabah saat onda.
    Sergi kaçta kapanıyor? = Во сколько закрывается выставка? // Sergi saat kaçta kapanıyor?
    Gösteri sekizi çeyrek geçe başlıyor. = Представление начинается в четверть девятого. // Gösteri saat sekizi çeyrek geçe başlıyor.
    Son seans gece on birde. = Последний сеанс в одиннадцать вечера. // Son seans akşam on birde. // Son seans gece saat on birde.
    Otobüs terminale dokuza on kala varıyor. = Автобус прибывает на терминал без десяти девять. // Otobüs dokuza on kala terminale varıyor.
    Tren beşte üçüncü perondan kalkıyor. = Поезд отправляется в пять с третьей платформы. // Tren saat beşte üçüncü perondan kalkıyor. // Tren üçüncü perondan beşte kalkıyor.
    Aktarma nerede, Ankara'da mı? = Где пересадка, в Анкаре?
    Tek yön mü, gidiş dönüş mü? = В одну сторону или туда и обратно? // Gidiş dönüş mü, tek yön mü?`], [`
    kaçırmak = Опоздать на (автобус, самолёт), упустить ; treni kaçırmak
    Acelem var = Я спешу
    yola çıkmak = Отправляться в путь, выезжать
    yolda = В пути, по дороге ; Yoldayım.
    yavaş yavaş = Потихоньку, постепенно
    önceden = Заранее
    süre = Срок, продолжительность
    gecikme = Задержка, опоздание
    kahve molası = Перерыв на кофе
    en az = Как минимум, не меньше
    en fazla = Самое большее, не больше
    en geç = Самое позднее, не позже
    ondan = От него, от неё; чем он ; ondan sonra
    bizden = От нас; чем мы ; bizden önce
    onlardan = От них; чем они ; onlardan sonra`, `
    Acele edelim, treni kaçırmak istemiyorum. = Давай поторопимся, я не хочу опоздать на поезд.
    Kusura bakmayın, acelem var. = Извините, я спешу. // Affedersiniz, acelem var. // Özür dilerim, acelem var.
    Sabah erkenden yola çıkıyoruz. = Мы выезжаем рано утром. // Sabah erken yola çıkıyoruz.
    Yoldayım, on dakika sonra oradayım. = Я в пути, через десять минут буду там.
    Yavaş yavaş eve gidelim. = Давай потихоньку пойдём домой. // Yavaş yavaş eve dönelim.
    Biletleri önceden alalım. = Давай купим билеты заранее.
    Sınavın süresi iki saat. = Продолжительность экзамена — два часа. // Sınav süresi iki saat.
    Trende iki saat gecikme var. = У поезда задержка два часа. // Trenin iki saat gecikmesi var.
    Kahve molası en fazla on beş dakika. = Перерыв на кофе — самое большее пятнадцать минут.
    Yol en az üç saat sürüyor. = Дорога занимает как минимум три часа.
    En geç sekizde evdeyim. = Самое позднее в восемь я дома. // En geç saat sekizde evdeyim.
    Elif her sabah bizden önce kalkıyor. = Элиф каждое утро встаёт раньше нас. // Her sabah Elif bizden önce kalkıyor.
    Ben ondan sonra duş alıyorum. = Я принимаю душ после него.
    Onlardan yarım saat sonra çıkıyoruz. = Мы выходим через полчаса после них. // Biz onlardan yarım saat sonra çıkıyoruz.`]],
  t14: [[`
    Günlerden ne? = Какой день недели? ; Bugün günlerden ne?
    bu hafta = На этой неделе
    haftaya = На следующей неделе, через неделю ; haftaya salı
    öbür gün = Послезавтра
    yakında = Скоро, в ближайшие дни
    hafta başı = Начало недели ; hafta başında
    hafta sonları = По выходным
    cumaları = По пятницам
    haftada bir = Раз в неделю
    ayda bir = Раз в месяц
    izin günü = Выходной (по графику), отгул
    izinli = В отпуске, в отгуле
    son gün = Последний день
    etkinlik = Мероприятие
    randevu almak = Записываться на приём
    temizlik yapmak = Делать уборку
    misafirliğe gitmek = Ходить в гости`, `
    Bugün günlerden ne, salı mı? = Какой сегодня день недели, вторник? // Bugün hangi gün, salı mı?
    Bu hafta her akşam meşgulüm. = На этой неделе я занята каждый вечер. // Ben bu hafta her akşam meşgulüm.
    Haftaya salı günü buluşalım. = Давай встретимся во вторник на следующей неделе. // Gelecek hafta salı günü buluşalım. // Haftaya salı buluşalım. // Gelecek salı buluşalım.
    Öbür gün İzmir'e gidiyoruz. = Послезавтра мы едем в Измир. // İzmir'e öbür gün gidiyoruz.
    Yakında Türkiye'ye gidiyorum. = Скоро я еду в Турцию.
    Hafta başında herkes çok yoğun. = В начале недели все очень заняты. // Hafta başında herkes çok meşgul.
    Hafta sonları ne yapıyorsunuz? = Что вы делаете по выходным?
    Cumaları dükkân geç açılıyor. = По пятницам лавка открывается поздно. // Dükkân cumaları geç açılıyor. // Her cuma dükkân geç açılıyor.
    Haftada bir anneme gidiyorum. = Раз в неделю я езжу к маме. // Anneme haftada bir gidiyorum. // Haftada bir kez anneme gidiyorum.
    Ayda bir tiyatroya gidiyoruz. = Раз в месяц мы ходим в театр. // Tiyatroya ayda bir gidiyoruz.
    İzin günüm perşembe. = Мой выходной в четверг.
    Ayşe izinli, pazartesi dönüyor. = Айше в отпуске, возвращается в понедельник. // Ayşe tatilde, pazartesi dönüyor.
    Yarın son gün, unutmayalım! = Завтра последний день, давай не забудем!
    Cumartesi günü büyük bir etkinlik var. = В субботу большое мероприятие. // Cumartesi büyük bir etkinlik var.
    Çarşambaya doktordan randevu alıyorum. = Я записываюсь к врачу на среду. // Doktordan çarşambaya randevu alıyorum. // Çarşamba günü için doktordan randevu alıyorum.
    Cumartesi sabahı temizlik yapıyoruz. = В субботу утром мы делаем уборку. // Cumartesi sabah temizlik yapıyoruz.
    Pazar günü misafirliğe gidiyoruz. = В воскресенье мы идём в гости. // Pazar misafirliğe gidiyoruz.`], [`
    bu yıl = В этом году
    yazın = Летом
    kışın = Зимой
    yüzyıl = Век, столетие ; on yedinci yüzyıl
    hava durumu = Прогноз погоды
    derece = Градус ; yirmi derece
    serin = Прохладный, прохладно
    bulutlu = Облачный, облачно
    atkı = Шарф (тёплый)
    eldiven = Перчатки
    oruç = Пост (в Рамазан) ; oruç tutmak
    nişan = Помолвка
    parti = Вечеринка
    davet = Приглашение`, `
    Bu yıl bayram mayısta. = В этом году праздник в мае. // Bu sene bayram mayısta. // Bu yıl bayram mayıs ayında.
    Yazın nereye gitmek istiyorsunuz? = Куда вы хотите поехать летом? // Siz yazın nereye gitmek istiyorsunuz?
    Kışın sana atkı ve eldiven lazım. = Зимой тебе нужны шарф и перчатки. // Sana kışın atkı ve eldiven lazım.
    Yirmi birinci yüzyılda yaşıyoruz! = Мы живём в двадцать первом веке!
    Hava durumuna bakalım, belki yarın yağmur var. = Давай посмотрим прогноз погоды, может быть, завтра дождь. // Hava durumuna bakalım, yarın belki yağmur var. // Hava durumuna bakalım, belki yarın yağmur yağacak.
    Bugün hava otuz derece! = Сегодня тридцать градусов! // Bugün otuz derece! // Hava bugün otuz derece!
    Nisanda hava serin ve bulutlu. = В апреле прохладно и облачно. // Nisan ayında hava serin ve bulutlu. // Hava nisanda serin ve bulutlu.
    Ramazan ayında Hasan Bey oruç tutuyor. = В месяц Рамазан Хасан-бей держит пост. // Hasan Bey Ramazan ayında oruç tutuyor.
    Olga'nın nişanı ne zaman, haziranda mı? = Когда помолвка Ольги, в июне?
    Yılbaşında evde parti yapıyoruz. = На Новый год мы устраиваем дома вечеринку. // Yılbaşı gecesi evde parti yapıyoruz. // Yılbaşında evde parti veriyoruz.
    Davet için çok teşekkürler! = Большое спасибо за приглашение! // Davet için çok teşekkür ederim! // Davetiniz için çok teşekkürler!`], [`
    hedef = Цель
    kesin = Точно, наверняка; точный
    belli değil = Неизвестно, неясно
    tahmin etmek = Предполагать; угадывать
    söz vermek = Обещать
    değişmek = Меняться
    iptal etmek = Отменять
    kiralamak = Брать в аренду, напрокат
    vize = Виза
    mayo = Купальник, плавки
    iç çamaşırı = Нижнее бельё
    güneş kremi = Солнцезащитный крем
    güneşlenmek = Загорать
    para biriktirmek = Копить деньги
    sınava girmek = Сдавать экзамен
    mezun olmak = Окончить (школу, вуз) ; üniversiteden mezun olmak`, `
    Hedefim Türkçe öğrenmek. = Моя цель — выучить турецкий. // Benim hedefim Türkçe öğrenmek.
    Kesin geleceksin, değil mi? = Ты точно придёшь, да? // Mutlaka geleceksin, değil mi? // Sen kesin geleceksin, değil mi?
    Uçak ne zaman kalkacak, belli değil. = Когда вылетит самолёт, неизвестно.
    Tahmin ediyorum, geç gelecekler. = Предполагаю, что они придут поздно. // Geç gelecekler, tahmin ediyorum.
    Söz veriyorum, geç kalmayacağım. = Обещаю, я не опоздаю.
    Yarın hava değişecek, serin olacak. = Завтра погода изменится, будет прохладно. // Hava yarın değişecek, serin olacak.
    Toplantıyı iptal edecekler mi? = Они отменят совещание?
    Antalya'da araba kiralayacağız. = В Анталье мы возьмём машину напрокат. // Antalya'da bir araba kiralayacağız.
    Türkiye için vize lazım olacak mı? = Для Турции нужна будет виза? // Türkiye'ye vize lazım olacak mı?
    Bavula mayo ve güneş kremi koyacağım. = Я положу в чемодан купальник и солнцезащитный крем. // Bavula güneş kremi ve mayo koyacağım. // Bavula mayomu ve güneş kremimi koyacağım.
    İç çamaşırını da unutmayacağım. = Нижнее бельё я тоже не забуду. // İç çamaşırlarımı da unutmayacağım.
    Tatilde her gün güneşleneceğim. = В отпуске я каждый день буду загорать.
    Tatil için para biriktiriyoruz. = Мы копим деньги на отпуск. // Tatile para biriktiriyoruz.
    Haziranda iki sınava gireceğim. = В июне я буду сдавать два экзамена. // Haziran ayında iki sınava gireceğim.
    Seda bu yıl üniversiteden mezun olacak. = В этом году Седа окончит университет. // Bu yıl Seda üniversiteden mezun olacak.`]],
  t15: [[`
    dün akşam = Вчера вечером
    bu sabah = Сегодня утром
    az önce = Только что
    evvelsi gün = Позавчера
    geçen hafta = На прошлой неделе
    geçen yıl = В прошлом году
    acıkmak = Проголодаться
    susamak = Захотеть пить
    üşümek = Мёрзнуть, замёрзнуть
    sevinmek = Радоваться, обрадоваться (чему) ; buna sevinmek
    üzülmek = Расстраиваться, огорчаться (из-за чего) ; buna üzülmek
    şaşırmak = Удивляться (чему) ; buna şaşırmak
    âşık olmak = Влюбиться (в кого) ; ona âşık olmak
    teşekkür etmek = Благодарить (по-турецки «кому») ; Murat'a teşekkür etmek
    bozulmak = Ломаться, портиться
    vurmak = Ударить, бить ; topa vurmak
    kan = Кровь
    tırnak = Ноготь
    aptal = Глупый (о человеке обидно) ; aptal bir soru`, `
    Dün akşam komik bir film izledik. = Вчера вечером мы смотрели смешной фильм. // Biz dün akşam komik bir film izledik.
    Bu sabah otobüsü kaçırdım. = Сегодня утром я опоздала на автобус. // Bu sabah otobüse geç kaldım.
    Az önce Murat aradı. = Только что звонил Мурат. // Murat az önce aradı. // Az önce Murat telefon etti.
    Evvelsi gün arabamız bozuldu. = Позавчера у нас сломалась машина. // Arabamız evvelsi gün bozuldu. // Önceki gün arabamız bozuldu. // Evvelki gün arabamız bozuldu.
    Geçen hafta eski bir arkadaşımı gördüm. = На прошлой неделе я видела старую подругу. // Geçen hafta eski arkadaşımı gördüm.
    Geçen yıl Türkiye'ye iki kez gittim. = В прошлом году я ездила в Турцию два раза. // Geçen yıl iki kez Türkiye'ye gittim. // Geçen sene Türkiye'ye iki kez gittim. // Geçen yıl Türkiye'ye iki defa gittim.
    Acıktım ve susadım, kafeye girelim. = Я проголодалась и хочу пить, давай зайдём в кафе. // Acıktım, susadım, kafeye girelim.
    Denizden çıktım ve çok üşüdüm. = Я вышла из моря и очень замёрзла. // Denizden çıktım, çok üşüdüm.
    Mesajını okudum ve çok sevindim. = Я прочитала твоё сообщение и очень обрадовалась. // Mesajını okudum, çok sevindim.
    Annem bu habere çok üzüldü. = Моя мама очень расстроилась из-за этой новости. // Bu habere annem çok üzüldü.
    Fiyatı gördüm ve çok şaşırdım. = Я увидела цену и очень удивилась. // Fiyatı gördüm, çok şaşırdım.
    Ona ilk gün âşık oldum. = Я влюбилась в него в первый день. // İlk gün ona âşık oldum.
    Herkes rehbere teşekkür etti. = Все поблагодарили гида.
    Ali topa vurdu ve camı kırdı. = Али ударил по мячу и разбил стекло. // Ali topa vurdu, camı kırdı.
    Çocuk düştü, dizinden kan geldi. = Ребёнок упал, из колена пошла кровь. // Çocuk düştü, dizi kanadı. // Çocuk düştü ve dizinden kan geldi.
    Bavulu taşıdım, tırnağımı kırdım. = Я несла чемодан и сломала ноготь. // Bavulu taşıdım ve tırnağımı kırdım.
    Ben aptal değilim, her şeyi anladım! = Я не глупая, я всё поняла!`], [`
    henüz = Ещё (не), пока (не) ; henüz gelmedi
    demek = Говорить, сказать; значить ; Ne dedin?
    özür dilemek = Просить прощения, извиняться
    kabul etmek = Соглашаться, принимать
    kavga etmek = Ссориться, драться
    barışmak = Мириться
    evlenme teklifi = Предложение руки и сердца
    kaza = Авария, несчастный случай
    deprem = Землетрясение
    hastalanmak = Заболеть
    ıslanmak = Промокнуть
    kum = Песок
    hatıra = Вещь на память; воспоминание`, `
    Henüz kahvaltı yapmadık. = Мы ещё не завтракали. // Daha kahvaltı yapmadık. // Henüz kahvaltı etmedik. // Biz henüz kahvaltı yapmadık.
    Ne dediniz? Anlamadım. = Что вы сказали? Я не поняла.
    Murat geç geldi ama özür dilemedi. = Мурат пришёл поздно, но не извинился.
    Olga evlenme teklifini kabul etti mi? = Ольга приняла предложение руки и сердца?
    Kavga ettiler ama hemen barıştılar. = Они поссорились, но сразу помирились.
    Yolda bir kaza mı oldu? = На дороге случилась авария? // Yolda kaza mı oldu? // Yolda kaza oldu mu? // Yolda bir kaza oldu mu?
    Dün gece depremi hissettin mi? = Ты почувствовал вчера ночью землетрясение? // Depremi dün gece hissettin mi?
    Burak hastalandı, işe gelmedi. = Бурак заболел и не пришёл на работу. // Burak hastalandı ve işe gelmedi.
    Yağmur yağdı ama biz ıslanmadık. = Шёл дождь, но мы не промокли. // Yağmur yağdı ama ıslanmadık.
    Plajdan geldik, her yerde kum var. = Мы пришли с пляжа, везде песок.
    İstanbul'dan hatıra almadın mı? = Ты ничего не купила на память в Стамбуле? // İstanbul'dan hiç hatıra almadın mı?`], [`
    festival = Фестиваль
    unutulmaz = Незабываемый
    macera = Приключение`, `
    Kapadokya gezisi unutulmazdı. = Экскурсия в Каппадокию была незабываемой. // Kapadokya turu unutulmazdı.
    Bu gezi gerçek bir maceraydı. = Эта поездка была настоящим приключением. // Bu seyahat gerçek bir maceraydı.`]],
  t16: [[``, ``], [`
    sağa = Направо ; sağa dönmek
    sola = Налево ; sola dönmek
    altında = Под (чем-то) ; köprünün altında
    şöyle = Вот так, вот таким образом
    itmek = Толкать
    dokunmak = Трогать, касаться (чего) ; resme dokunmak
    karşıya geçmek = Переходить на другую сторону
    yaya geçidi = Пешеходный переход
    kaldırım = Тротуар
    kavşak = Перекрёсток
    tabela = Указатель, вывеска`, `
    Kavşakta sağa değil, sola dönün. = На перекрёстке поверните не направо, а налево. // Kavşaktan sağa değil, sola dönün.
    Köprünün altında beni bekle. = Жди меня под мостом. // Beni köprünün altında bekle.
    Şöyle yapın: önce itin, sonra çekin. = Сделайте вот так: сначала толкните, потом потяните.
    Müzede heykellere dokunmayın. = В музее не трогайте статуи. // Müzede heykellere dokunmayınız.
    Yaya geçidinden karşıya geçin. = Перейдите на другую сторону по пешеходному переходу. // Karşıya yaya geçidinden geçin.
    Kaldırımda bekleyin, yola çıkmayın. = Ждите на тротуаре, не выходите на дорогу. // Kaldırımda bekleyin, yola inmeyin.
    Tabelaya bak, Taksim sağda. = Посмотри на указатель, Таксим справа.`], [`
    yakınlarda = Поблизости, рядом
    kısa yol = Короткий путь
    adım = Шаг (не путать с adım «моё имя») ; yüz adım
    tarif etmek = Объяснять дорогу; описывать ; yolu tarif etmek
    gişe = Билетная касса, окошко
    büfe = Киоск, ларёк
    benzin istasyonu = Заправка
    belediye = Мэрия, муниципалитет`, `
    Yakınlarda bir benzin istasyonu var mı? = Поблизости есть заправка? // Yakınlarda benzin istasyonu var mı? // Buralarda bir benzin istasyonu var mı?
    Bu kısa yol, beş dakika sürüyor. = Это короткий путь, он занимает пять минут. // Kısa yol bu, beş dakika sürüyor.
    Otel meydandan yüz adım ileride. = Отель в ста шагах от площади. // Otel meydandan yüz adım uzakta.
    Yaşlı bir adam bize yolu tarif etti. = Пожилой мужчина объяснил нам дорогу. // Bize yolu yaşlı bir adam tarif etti. // Yaşlı bir adam yolu bize tarif etti.
    Gişe nerede, iskelenin yanında mı? = Где билетная касса, рядом с пристанью?
    Büfeden su alıp geliyorum. = Я куплю воды в киоске и приду. // Büfeden su alıp geleceğim.
    Belediyeyi geçip sola dönün. = Пройдите мэрию и поверните налево. // Belediyeyi geçin ve sola dönün.`]],
  t17: [[`
    ağrı = Боль ; baş ağrısı
    öksürük = Кашель
    nezle = Насморк, лёгкая простуда ; Nezleyim.
    mide bulantısı = Тошнота
    cilt = Кожа (человека) ; cildim
    kemik = Кость`, `
    Bu ağrı ne zamandır var? = Как давно у вас эта боль? // Bu ağrı ne zamandan beri var? // Bu ağrınız ne zamandır var? // Bu ağrınız ne zamandır var? // Bu ağrınız ne zamandan beri var? // Bu ağrı ne zamandan beri var? // Ne zamandan beri bu ağrınız var? // Ne zamandır bu ağrınız var?
    Öksürüğüm var ama ateşim yok. = У меня кашель, но температуры нет. // Öksürüğüm var, ateşim yok.
    Üç gündür nezleyim. = У меня уже три дня насморк. // Ben üç gündür nezleyim.
    Mide bulantınız var mı? = Тошнота у вас есть? // Mideniz bulanıyor mu?
    Cildim çok kuru, özellikle kışın. = У меня очень сухая кожа, особенно зимой. // Cildim özellikle kışın çok kuru.
    Bütün kemiklerim ağrıyor, yaşlandım! = У меня болят все кости, я постарела! // Tüm kemiklerim ağrıyor, yaşlandım!`], [`
    alerji = Аллергия ; alerjim var
    ishal = Понос
    kusmak = О рвоте: рвать, вырвать (kustum «меня вырвало»)
    yara = Рана
    yara bandı = Пластырь
    yanık = Ожог
    krem = Крем, мазь`, `
    Fındığa alerjim var. = У меня аллергия на фундук. // Benim fındığa alerjim var.
    İshal için bir ilaç var mı? = Есть лекарство от поноса? // İshal için ilaç var mı?
    Çocuk iki kez kustu, doktora gitmeliyiz. = Ребёнка вырвало два раза, нам надо к врачу. // Çocuk iki defa kustu, doktora gitmeliyiz. // Çocuk iki kez kustu, doktora gitmemiz lazım.
    Yarayı yıkamalısın, yara bandı bende var. = Тебе надо промыть рану, пластырь у меня есть. // Yarayı yıkaman lazım, yara bandı bende var.
    Yanık için bu kremi kullanmalısınız. = От ожога вам надо использовать этот крем. // Yanık için bu kremi kullanmanız lazım.`], [``, ``]],
  t18: [[`
    form = Анкета, бланк ; formu doldurmak
    doldurmak = Заполнять, наполнять
    imzalamak = Подписывать
    bilgi = Информация, знание ; bilgi almak
    konaklama = Проживание (в отеле)
    ücret = Плата, стоимость услуги ; konaklama ücreti
    nakit = Наличные, наличными ; nakit ödemek
    fatura = Счёт (за услуги, свет, телефон), счёт-фактура
    depozito = Залог, депозит
    her şey dahil = Всё включено
    tam pansiyon = Полный пансион
    yarım pansiyon = Полупансион
    beş yıldızlı = Пятизвёздочный
    deniz manzaralı = С видом на море
    çift kişilik yatak = Двуспальная кровать
    ek yatak = Дополнительная кровать
    oda servisi = Обслуживание номеров
    saç kurutma makinesi = Фен
    geç çıkış = Поздний выезд`, `
    Bu formu doldurup imzalayabilir misiniz? = Вы можете заполнить и подписать эту анкету? // Bu formu doldurabilir ve imzalayabilir misiniz?
    Oda hakkında bilgi alabilir miyim? = Могу я получить информацию о номере?
    Konaklama ücretini nakit ödeyebilir miyim? = Могу я оплатить проживание наличными? // Konaklamayı nakit ödeyebilir miyim?
    Faturayı e-postayla gönderebilir misiniz? = Вы можете прислать счёт по электронной почте? // Faturayı e-posta ile gönderebilir misiniz?
    Depozito ne kadar, iade ediyor musunuz? = Сколько составляет залог, вы его возвращаете? // Depozito kaç lira, iade ediyor musunuz?
    Otel her şey dahil mi, yarım pansiyon mu? = В отеле всё включено или полупансион? // Oteliniz her şey dahil mi, yarım pansiyon mu? // Otelde her şey dahil mi, yarım pansiyon mu?
    Tam pansiyon ne kadar daha pahalı? = На сколько дороже полный пансион?
    Burası beş yıldızlı bir otel. = Это пятизвёздочный отель. // Bu beş yıldızlı bir otel.
    Deniz manzaralı bir oda istiyoruz. = Мы хотим номер с видом на море. // Biz deniz manzaralı bir oda istiyoruz.
    Odada çift kişilik yatak var mı? = В номере есть двуспальная кровать? // Odada çift kişilik bir yatak var mı?
    Odaya bir ek yatak koyabilir misiniz? = Вы можете поставить в номер дополнительную кровать? // Odaya ek yatak koyabilir misiniz?
    Oda servisi gece de çalışıyor mu? = Обслуживание номеров работает и ночью?
    Saç kurutma makinesi banyoda, dolapta. = Фен в ванной, в шкафу.
    Geç çıkış yapabilir miyiz? = Можно нам оформить поздний выезд?`], [`
    porsiyon = Порция ; bir porsiyon
    meze = Закуска (холодная, к столу)
    ızgara = На гриле; гриль ; ızgara balık
    ana yemek = Основное блюдо
    günün çorbası = Суп дня
    döner = Дёнер
    lahmacun = Лахмаджун, тонкая лепёшка с фаршем
    pide = Пиде, лепёшка с начинкой
    lokum = Лукум
    acısız = Неострый ; acısız döner
    sade = Без сахара (о кофе); простой, без добавок
    veya = Или (то же, что ya da)
    peçete = Салфетка
    paket yapmak = Упаковать, завернуть с собой
    doymak = Наесться
    tavsiye etmek = Советовать, рекомендовать`, `
    Ben bir porsiyon döner alırım. = Я возьму порцию дёнера. // Ben bir porsiyon döner alayım. // Ben bir porsiyon döner alacağım.
    Önce meze, sonra ızgara balık alalım. = Давайте возьмём сначала закуски, потом рыбу на гриле. // Önce meze, sonra balık ızgara alalım.
    Ana yemek için ne tavsiye edersiniz? = Что вы посоветуете на основное блюдо? // Ana yemek olarak ne tavsiye edersiniz?
    Günün çorbası ne, mercimek mi? = Какой суп дня, чечевичный? // Günün çorbası mercimek mi?
    Pide mi istersiniz, lahmacun mu? = Вы хотите пиде или лахмаджун? // Pide mi, lahmacun mu istersiniz? // Pide mi istiyorsunuz, lahmacun mu?
    Lahmacun acısız olabilir mi? = Можно лахмаджун неострый? // Lahmacunu acısız alabilir miyim?
    Kahveyi sade içerim, siz nasıl içersiniz? = Я пью кофе без сахара, а вы как пьёте? // Ben kahveyi sade içerim, siz nasıl içersiniz? // Ben kahveyi şekersiz içerim, siz nasıl içersiniz?
    Kahvenin yanında lokum ister misiniz? = Хотите лукум к кофе?
    Çay veya kahve içer misiniz? = Выпьете чаю или кофе? // Çay ya da kahve içer misiniz?
    Bize peçete getirebilir misiniz? = Вы можете принести нам салфетки? // Bize peçete getirir misiniz?
    Çok lezzetliydi ama doydum. = Было очень вкусно, но я наелась. // Çok güzeldi ama doydum.
    Bunu paket yapabilir misiniz? = Вы можете завернуть это с собой? // Bunu paket yapar mısınız?`], [`
    biniş kartı = Посадочный талон
    el bagajı = Ручная кладь
    gümrük = Таможня
    güvenlik = Охрана, безопасность
    para bozdurmak = Обменять, разменять деньги
    sigorta = Страховка
    ehliyet = Водительские права
    ambulans = Машина скорой помощи
    kilit = Замок (дверной)
    musluk = Кран
    tavan = Потолок`, `
    Biniş kartımı telefonumda bulamıyorum. = Я не могу найти в телефоне свой посадочный талон. // Telefonumda biniş kartımı bulamıyorum.
    El bagajınız çok ağır, alamayız. = Ваша ручная кладь очень тяжёлая, мы не можем её взять. // El bagajınız çok ağır, onu alamayız.
    Gümrükte iki saat bekledik. = Мы ждали на таможне два часа. // İki saat gümrükte bekledik.
    Güvenlik bizi içeri almadı. = Охрана не пустила нас внутрь. // Güvenlik bizi içeri bırakmadı.
    Para bozdurmam lazım, döviz bürosu nerede? = Мне нужно обменять деньги, где обменник? // Para bozdurmalıyım, döviz bürosu nerede?
    Sigortam bunu öder mi? = Моя страховка это оплатит? // Sigortam bunu ödeyecek mi? // Benim sigortam bunu öder mi?
    Ehliyetimi otelde unuttum. = Я забыла водительские права в отеле. // Otelde ehliyetimi unuttum.
    Ambulans çağırabilir misiniz, lütfen? = Вы можете вызвать скорую, пожалуйста? // Lütfen ambulans çağırabilir misiniz? // Bir ambulans çağırabilir misiniz, lütfen?
    Kilit bozuk, kapıyı açamıyorum. = Замок сломан, я не могу открыть дверь. // Kilit bozuldu, kapıyı açamıyorum.
    Musluk kapanmıyor, birini gönderebilir misiniz? = Кран не закрывается, вы можете кого-нибудь прислать?
    Tavandan su akıyor, odamı değiştirebilir misiniz? = С потолка течёт вода, вы можете поменять мне номер?`]]
};
const isRule = s => s.k === 'rule' && !s.plain && !s.opt && !/^(Bölüm|Чтение|Турецкие заметки|Как говорят турки)/.test(s.t), LONG = /^Длинные фразы/, PHR = /^(Фразы занятия|Фразы с новыми словами)$/;
const T0 = new Set(['T', 'R', 'P']), bankOf = g => g.split('.').slice(0, 2).join('.'), uniq = a => [...new Set(a)];
const tok = s => norm(s).split(/[ ']+/).filter(x => x.length > 1), stem = w => w.replace(/(mak|mek)$/, ''), soft = w => w.replace(/k$/, 'ğ').replace(/ç$/, 'c').replace(/p$/, 'b').replace(/t$/, 'd');
const uses = (w, T) => { const l = tok(w); return !!l.length && l.every(x => [stem(x), soft(stem(x))].some(m => T.some(t => t.startsWith(m) && t.length - m.length <= 8))); };

/* правила: чего не хватало для новых упражнений. Отметка о прочитанном не сбрасывается */
const more = (id, l, t, src) => { const s = TH[id].les[l].s[at(id, l, t)], m = s.html.indexOf('<div class="spr">'), h = md8(src); s.html = m < 0 ? s.html + '\n' + h : s.html.slice(0, m) + h + '\n' + s.html.slice(m); };
more('t01', 1, 'Правило: как вас зовут и откуда вы', `
  # «Я из…» во всех лицах
  Сначала к городу присоединяется *-lı*, потом показатель лица. Гласная в обоих зависит от предыдущей.
  | Лицо | *Minsk* | *Ankara* | *İstanbul*
  | ben | *Minskliyim* | *Ankaralıyım* | *İstanbulluyum*
  | sen | *Minsklisin* | *Ankaralısın* | *İstanbullusun*
  | o | *Minskli* | *Ankaralı* | *İstanbullu*
  | siz | *Minsklisiniz* | *Ankaralısınız* | *İstanbullusunuz*
`);
more('t01', 2, 'Правило: как дела и что сказать в ответ', `
  # Те же показатели у других слов
  | Лицо | *iyi* | *yorgun*
  | ben | *iyiyim* | *yorgunum*
  | sen | *iyisin* | *yorgunsun*
  | o | *iyi* | *yorgun*
  | siz | *iyisiniz* | *yorgunsunuz*
`);

/* новые слова: свои порции до 14 карточек, чтобы не менять уже пройденные */
const newW = {};
Object.entries(W10).forEach(([id, a]) => a.forEach(([w, f], l) => {
  const list = w.trim() ? E.words(w) : []; newW[id + l] = [];
  if (list.length) { const m = Math.ceil(list.length / 14), size = Math.ceil(list.length / m); for (let i = 0; i < m; i++) newW[id + l].push({ k: 'words', t: m > 1 ? `Ещё слова, часть ${i + 1} из ${m}` : 'Ещё слова', key: `${l}.w10${'abcdef'[i]}`, list: list.slice(i * size, (i + 1) * size) }); }
  if (f.trim()) E.bank(id, '', { ['w' + l]: { S: f } });
}));

/* упражнения */
Object.entries(TH).forEach(([id, T]) => T.les.slice(0, -1).forEach((L, l) => {
  const r = (R10[id] || [])[l], iR = L.s.findIndex(isRule); if (!r || iR < 0) return;
  let last = iR; L.s.forEach((s, i) => { if (isRule(s) && i - last < 3) last = i; });   // два правила подряд: упражнения после обоих
  const g = { a: [], b: [], c: [] }, bank = (n, k, h, src) => { E.bank(id, '', { [n]: k === 'S' ? { S: src } : { T: [h, src] } }); return n; }, add = (p, s) => g[p].push(...E.gens(id, s));
  (r.a || []).forEach(([h, src], i) => add('a', bank(`ra${l}${i || ''}`, 'T', h, src)));
  (r.e || []).forEach(([h, src], i) => add('a', bank(`re${l}${i || ''}`, 'T', h, src)));
  (r.b || []).forEach(([, src], i) => add('b', bank(`rb${l}${i || ''}`, 'S', '', src) + ':lem,fix,tr'));
  (r.c || []).forEach(([, src], i) => add('c', bank(`rc${l}${i || ''}`, 'S', '', src) + ':tr,ear'));
  (r.d || []).forEach(([h, src], i) => add('c', bank(`rd${l}${i || ''}`, 'T', h, src)));
  /* прежние упражнения занятия на то же правило: с темы 7 вливаются целиком, раньше — только «Тренажёр» сразу после правила */
  const late = Object.keys(TH).indexOf(id) > 5;
  L.s = L.s.filter((s, i) => {
    if (s.k !== 'drill' || s.img || s.split || i < last || LONG.test(s.t) || PHR.test(s.t) || !(late || /^Тренажёр/.test(s.t))) return true;
    s.gens.forEach(x => { const p = x.split('.'), b = p.length > 1 && B[p[0]][p[1]]; if (!b) return g.a.push(x); if (T0.has(b.k)) return g[p[1] === 'f' ? 'a' : 'c'].push(x); g[/^(gap|lem|spot|fix|mean)$/.test(p[2]) ? 'b' : 'c'].push(x); });
    return false; });
  /* прежние упражнения меньше чем на 10 заданий: предложения — к фразам занятия, остальное — в отработку. Если им нужны слова, которые идут позже, остаются на месте */
  const small = [], sizeG = gs => uniq(gs.filter(x => x.includes('.')).map(bankOf)).reduce((a, b) => { const [x, n] = b.split('.'); return a + B[x][n].l.length; }, 0);
  const iF = L.s.findIndex((s, i) => i > last && ((s.k === 'words' && /главы/.test(s.t)) || /^Bölüm/.test(s.t))), afterW = L.s.slice(iF < 0 ? L.s.length : iF).flatMap(s => s.list || []);
  L.s = L.s.filter((s, i) => { if (s.k !== 'drill' || s.img || s.split || PHR.test(s.t) || i < last || !s.gens.every(x => x.includes('.')) || sizeG(s.gens) >= 10) return true;
    const bs = uniq(s.gens.map(bankOf)).map(b => { const [x, n] = b.split('.'); return B[x][n]; }), n = bs.flatMap(G => G.l).filter(y => { const t = tok([y.full, y.q, ...[].concat(y.a || [])].filter(Boolean).join(' ')); return afterW.some(w => uses(w[0], t)); }).length;
    if (n > 1) return true; if (bs.every(G => G.k === 'S')) small.push(...s.gens); else g.c.push(...s.gens); return false; });
  const st = [['a', r.a || !r.e ? 'Отработка: формы' : 'Отработка: реплики'], ['b', 'Отработка: в предложении'], ['c', 'Отработка: скажите сами']].filter(([p]) => g[p].length).map(([p, t]) => ({ k: 'drill', t, n: NQ, gens: uniq(g[p]), rl: 1, key: `${l}.r10${p}` }));
  /* фразы с новыми словами и фразы занятия — одно упражнение */
  const ph = L.s.filter(s => s.k === 'drill' && PHR.test(s.t)), pg = uniq([...ph.flatMap(s => s.gens), ...small, ...(B[id]['w' + l] ? E.gens(id, `w${l}:tr,ord,ear`) : [])]);
  L.s = L.s.filter(s => !ph.includes(s));
  const size = sizeG(pg), pn = size > 24 ? 2 : 1;
  const F = pg.length ? Array.from({ length: pn }, (_, i) => ({ k: 'drill', t: pn > 1 ? `Фразы занятия, часть ${i + 1}` : 'Фразы занятия', n: Math.min(NQ, Math.floor(size / pn)), gens: pg, key: `${l}.f10${i ? 'b' : ''}` })) : [];
  const W = newW[id + l] || [], at = L.s.indexOf(L.s.filter(isRule).find((s, i, a) => i === a.length - 1 || L.s.indexOf(a[i + 1]) - L.s.indexOf(s) > 2)) + 1;
  // правило → формы → слова → в предложении → слова → скажите сами → фразы
  const seq = []; st.forEach((s, i) => { seq.push(s); if (i < st.length - 1 && W[i]) seq.push(W[i]); }); seq.push(...W.slice(Math.max(0, st.length - 1)));
  L.s.splice(at, 0, ...seq);
  /* фразы — после всех слов занятия, но до главы */
  const ch = L.s.findIndex((s, i) => i > at && ((s.k === 'words' && /главы|диалога/.test(s.t)) || /^Bölüm/.test(s.t))), lw = L.s.map((s, i) => s.k === 'words' && i < (ch < 0 ? 1e3 : ch) ? i : -1).reduce((a, b) => Math.max(a, b), -1);
  L.s.splice(Math.max(at + seq.length, lw + 1), 0, ...F);
}));
/* проверка темы спрашивает и новое */
Object.entries(TH).forEach(([id, T]) => { const s = T.les[T.les.length - 1].s[0], b = B[id] || {}; [0, 1, 2].forEach(l => { if (b['rb' + l]) s.gens.push(`${id}.rb${l}.lem`); if (b['rc' + l]) s.gens.push(`${id}.rc${l}.tr`); if (b['rd' + l]) s.gens.push(`${id}.rd${l}.T`); }); s.gens = uniq(s.gens); });

/* названия, которые в курсе стоят только первым словом фразы: в плитках остаются с заглавной */
K.proper = 'Seda|Ayla|Hans|Türkiyeliyim|Türkiyeli|Türkler|Eyfel|Sivas|Erzurum|Avusturya|Kore|Koreli|Nijerya|Suriye|Kenya|Gana|Arnavutluk|Arnavut|Gürcü|Makedonya|Filistin|Kazakistan|Bulgar|Pakistan|Brezilya|Portekiz|Ürdün|Norveç|Irak|Kırgızistan|Fas|Ermenistan|Tokyo|Atina|Seul|Tahran|Amman|Arjantin|Azerbaycan|Peru|Uruguay|Türkmenistan|Danimarka|İsviçre|Arnavutça|Gürcüce|Makedonca|Kazakça|Bulgarca|Felemenkçe|Urduca|Portekizce|Kırgızca|Korece|Ermenice|Almanyalıyım|Japonyalıyım|Nijeryalıyım|Berlin|Arap|Bulgaristan|ABD|Amerikalı|Hollanda|İran|İtalyanca|Ramazan|Kurban|Cumhuriyet|Zafer|Uludağ|Anneler|Babalar|Sevgililer|Öğretmenler|Ayasofya|Ege|Marmara|Pamukkale|Çin|Tophane|Van|Moda|Dolmabahçe|Beşiktaş|Şişli|Beyazıt|Fatih|Yerebatan|Everest|Nil|Pisa|Özgürlük|Alaska'.split('|');

K._fin9();

/* вернувшиеся в занятия слова больше не «дополнительные» */
Object.values(TH).forEach(T => { const has = new Set(T.words.map(w => norm(w[0]))); T.extra = (T.extra || []).filter(w => !has.has(norm(w[0]))); });
/* слово нужно раньше, чем стоит его карточка: карточка переезжает в занятие, где слово встретилось впервые */
const LIFT = { t02: { 1: 'sözlük' }, t03: { 0: 'turist' }, t07: { 1: 'park|sevmek' }, t08: { 0: 'gemi|oynamak' }, t11: { 0: 'yabancı' }, t12: { 1: 'hissetmek' }, t15: { 0: 'merdiven' }, t18: { 0: 'bırakmak' } };
Object.entries(LIFT).forEach(([id, o]) => Object.entries(o).forEach(([l, ws]) => ws.split('|').forEach(w => {
  let c = null; Object.values(TH).forEach(T => T.les.forEach(L => L.s.forEach(s => { if (!s.list) return; const f = s.list.find(x => x[0] === w); if (f) { c = c || f; s.list = s.list.filter(x => x !== f); } })));
  if (!c) return console.warn('нет карточки: ' + w); const L = TH[id].les[l], W = L.s.filter(s => s.k === 'words' && !/глав|диалог/i.test(s.t)), t = W.sort((a, b) => a.list.length - b.list.length)[0]; t.list = [...t.list, c];
})));
{ const W = TH.t06.les[1].s.filter(s => s.k === 'words' && !/глав|диалог/i.test(s.t)).sort((a, b) => a.list.length - b.list.length)[0]; W.list = [...W.list, ...E.words('haklı = Прав, права ; haklısın')]; }
{ const S = TH.t05.les[1].s, i = S.findIndex(s => s.t === 'Цены'), j = S.findIndex(s => /главы/.test(s.t)); if (i > 0 && j > i) S.splice(j, 0, ...S.splice(i, 1)); }
{ const W = TH.t4.les[1].s.filter(s => s.k === 'words' && !/глав|диалог/i.test(s.t))[0]; W.list = [...W.list, ...E.words('projektör = Проектор')]; }
/* длинный список одной порцией: делится пополам, между половинами встанет правило или упражнение */
Object.values(TH).forEach(T => T.les.slice(0, -1).forEach((L, l) => { for (let i = 0; i < L.s.length; i++) { const s = L.s[i]; if (s.k !== 'words' || s.opt || s.list.length <= 22) continue; const h = Math.ceil(s.list.length / 2); L.s.splice(i + 1, 0, { ...s, t: s.t + ', ещё', list: s.list.slice(h), key: `${l}.half${i}` }); s.list = s.list.slice(0, h); i++; } }));
/* тема 4: «Тренажёр форм» повторял «Отработку: формы», «Фразы» — «Фразы занятия» */
{ const L = TH.t4.les[0], a = L.s.find(s => s.rl && /формы/.test(s.t)), b = L.s.find(s => s.t === 'Тренажёр форм'), c = L.s.find(s => s.t === 'Фразы' && !s.opt); a.gens = uniq([...a.gens, ...b.gens]); L.s = L.s.filter(s => s !== b); c.opt = 1; c.t = 'Ещё фразы: где это';
  const f = L.s.find(s => s.k === 'form' && s.t === 'Таблица форм'); f.head = f.head.map(h => /^Фраза/.test(h) ? 'Где Зейнеп? Целая фраза' : h); }
/* тема 1: «Что сказать?» сразу после того, как показано, когда что говорить */
{ const S = TH.t01.les[0].s, i = S.findIndex(s => s.t === 'Что сказать?'), j = S.findIndex(s => s.t === 'Когда что говорить'); if (i > j && j >= 0) S.splice(j + 1, 0, ...S.splice(i, 1)); }
{ const y = TH.t15.les[2].s.find(s => s.k === 'say').items.find(x => x.ru === 'Ещё не ели.'); if (y) y.ru = 'Вы ещё не ели.'; }
/* диалоги: ответ не должен стоять в соседней реплике */
{ const dlg = (id, l, t) => TH[id].les[l].s.find(s => s.k === 'dlg' && s.t === t);
  const a = dlg('t01', 0, 'Диалог: утро после приезда').lines; [a[0], a[1]] = [['', 'Утро. Вы спускаетесь в холл. Поздоровайтесь с Хасаном.', a[1][2]], ['Hasan', 'Merhaba, Murat Bey! Buyurun!']]; a.splice(2, 1);
  const b = dlg('t01', 1, 'Диалог: вечер в гостиной').lines, i = b.findIndex(x => x[1] === 'İyi günler, görüşürüz!'); b[i][1] = 'İyi günler!';
  /* «Ситуации» повторяли «Что сказать?» из того же занятия */
  const L = TH.t01.les[0]; L.s = L.s.filter(s => s.t !== 'Ситуации'); }
/* карточки раньше упражнений. Если отработке нужны слова порции, которая стоит ниже, порция поднимается к ней целиком;
   из слов главы поднимаются только те, что нужны (Hanna: «слова учить карточками до упражнений») */
Object.entries(TH).forEach(([id, T]) => T.les.slice(0, -1).forEach((L, l) => {
  const chap = s => /глав|диалог/i.test(s.t), textOf = y => tok([y.full, y.q, ...[].concat(y.a || []).slice(0, 1)].filter(Boolean).join(' '));
  const itemsOf = s => uniq(s.gens.filter(x => x.includes('.')).map(bankOf)).flatMap(b => { const [x, n] = b.split('.'); return B[x][n].l; }).map(textOf);
  L.s.filter(s => s.k === 'drill' && !s.img && !s.opt && (s.rl || /^Фразы занятия/.test(s.t))).forEach(D => {
    const items = itemsOf(D), i0 = () => L.s.indexOf(D), was = new Set(L.s.slice(0, i0()).flatMap(x => x.list || []).map(w => w[0]));
    for (let k = 0; k < 9; k++) {
      const later = L.s.slice(i0()).filter(s => s.k === 'words').map(W => ({ W, need: W.list.filter(w => !was.has(w[0]) && items.some(t => uses(w[0], t))) })).filter(x => x.need.length).map(x => ({ ...x, n: items.filter(t => x.need.some(w => uses(w[0], t))).length })).sort((a, b) => b.n - a.n);
      const late = items.filter(t => later.some(x => x.need.some(w => uses(w[0], t)))).length, rest = items.length - late;
      // хватает фраз на уже показанных словах — лишнее уйдёт в «Фразы занятия», карточки остаются на своих местах
      if (!late || (D.rl ? rest >= NQ && rest / items.length >= .5 : late < 2)) break;
      const { W, need } = later[0]; if (!chap(W)) { L.s.splice(L.s.indexOf(W), 1); L.s.splice(i0(), 0, W); W.list.forEach(w => was.add(w[0])); continue; }
      const prev = L.s.slice(0, i0()).reverse().find(s => s.k === 'words' && /^\d\.w10/.test(s.key) && s.list.length + need.length <= 16);
      if (prev) prev.list = [...prev.list, ...need]; else L.s.splice(i0(), 0, { k: 'words', t: 'Ещё слова', key: `${l}.w10${'ghijk'[L.s.filter(s => /^\d\.w10[g-k]$/.test(s.key || '')).length]}`, list: need });
      W.list = W.list.filter(w => !need.includes(w)); need.forEach(w => was.add(w[0])); if (!W.list.length) L.s.splice(L.s.indexOf(W), 1);
    }
  });
  /* больше 30 карточек подряд до правила — правило встаёт между порциями */
  { const iR = L.s.findIndex(isRule), pre = L.s.slice(0, Math.max(0, iR)); if (pre.length > 1 && pre.every(s => s.k === 'words') && pre.reduce((a, s) => a + s.list.length, 0) > 30) { const [R] = L.s.splice(iR, 1); L.s.splice(iR - 1, 0, R); } }
  /* правило стоит первым: порции карточек, поднятые выше него, не нужны */
  const w = L.s.filter(s => /^Ещё слова/.test(s.t)); w.forEach((s, i) => { s.t = w.length > 1 ? `Ещё слова, часть ${i + 1} из ${w.length}` : 'Ещё слова'; });
}));
/* между порциями карточек — короткое упражнение на уже показанных словах: больше 30 карточек подряд не бывает (приёмка 27.12) */
Object.entries(TH).forEach(([id, T]) => T.les.slice(0, -1).forEach((L, l) => {
  const S = () => L.s.filter(s => !s.opt), txt = y => tok([y.full, y.ru ? '' : y.q].filter(Boolean).join(' '));
  for (let turn = 0; turn < 3; turn++) {
    let run = [], hit = null; for (const s of S()) { if (s.k === 'words') { run.push(s); if (run.length > 1 && run.reduce((a, x) => a + x.list.length, 0) > 30) { hit = run; break; } } else if (s.k !== 'rule') run = []; }
    if (!hit) break;
    const last = hit[hit.length - 1], i = L.s.indexOf(last), before = L.s.slice(0, i), fresh = hit.slice(0, -1).flatMap(s => s.list), was = new Set(before.flatMap(s => s.list || []).map(w => w[0])), later = L.s.slice(i).flatMap(s => s.list || []).filter(w => !was.has(w[0]));
    // формы можно отработать и на показанных словах: упражнение встаёт перед последней порцией, а фразы с её словами уйдут во «Фразы занятия»
    const D = L.s.slice(i + 1).find(s => !s.opt && s.k !== 'rule' && s.k !== 'words');
    if (D && D.rl && L.s.slice(0, i).some(isRule) && !L.s.slice(i + 1, L.s.indexOf(D)).some(s => s.k === 'rule')) {
      const its = uniq(D.gens.filter(x => x.includes('.')).map(bankOf)).map(b => { const [x, n] = b.split('.'); return B[x][n].l; }), fit = l => l.filter(y => { const t = tok([y.full, y.q, ...[].concat(y.a || [])].filter(Boolean).join(' ')); return !later.some(w => uses(w[0], t)); }).length, ok = its.reduce((a, l) => a + fit(l), 0), half = its.every(l => fit(l) >= l.length * .4), gen = D.gens.filter(x => !x.includes('.')).length;
      if (half && ok + gen * 12 >= NQ) { L.s.splice(L.s.indexOf(D), 1); L.s.splice(i, 0, D); continue; }
    }
    const src = uniq(L.s.slice(i).filter(s => s.k === 'drill' && !s.img && !s.opt).sort((a, b) => (/^Фразы занятия/.test(a.t) ? 1 : 0) - (/^Фразы занятия/.test(b.t) ? 1 : 0)).flatMap(s => s.gens).filter(g => g.includes('.')).map(bankOf)).map(b => { const [x, n] = b.split('.'); return B[x][n]; }).filter(G => G.k === 'S');
    const seen = new Set(), pool = src.flatMap(G => G.l).filter(y => { const t = txt(y); if (!y.full || !y.ru || seen.has(norm(y.full)) || t.length < 2 || later.some(w => uses(w[0], t)) || !fresh.some(w => uses(w[0], t))) return false; seen.add(norm(y.full)); return true; });
    if (pool.length < 6) { console.warn(`мало фраз для разминки: ${id} ${l + 1}, ${pool.length}`); break; }
    const n = `mw${l}${turn || ''}`; B[id][n] = { k: 'S', l: pool.slice(0, 14), hint: '' }; L.s.splice(i, 0, { k: 'drill', t: 'Новые слова во фразах', n: Math.min(10, pool.length), gens: E.gens(id, `${n}:ord,ear`), key: `${l}.${n}` });
  }
}));
/* в отработке правила не должно быть слов занятия, которых ещё не показали: такие фразы переходят в «Фразы занятия», они стоят после всех слов */
Object.entries(TH).forEach(([id, T]) => T.les.slice(0, -1).forEach((L, l) => {
  const D = L.s.filter(s => s.rl), end = L.s.find(s => /^Фразы занятия/.test(s.t)) || D[D.length - 1]; if (!D.length) return; const all = L.s.map(s => s.list || []), total = gs => uniq(gs.filter(x => x.includes('.')).map(bankOf)).reduce((a, b) => { const [x, n] = b.split('.'); return a + B[x][n].l.length; }, gs.filter(x => !x.includes('.')).length * 12);
  const lateOf = (s, keep) => { const i0 = L.s.indexOf(s), was = new Set(all.slice(0, i0).flat().map(w => w[0])), later = all.slice(i0).flat().filter(w => !was.has(w[0])); return later.length ? y => { const t = tok([y.full, y.q, ...[].concat(y.a || [])].filter(Boolean).join(' ')); return later.some(w => uses(w[0], t)); } : null; };
  const lateF = end.rl ? null : lateOf(end); L.more = [];
  D.filter(s => s !== end).forEach(s => { const late = lateOf(s); if (!late) return;
    uniq(s.gens.filter(g => g.includes('.')).map(bankOf)).forEach(b => { const [x, n] = b.split('.'), G = B[x][n], bad = new Set(G.l.filter(late));
      if (!bad.size || total(s.gens) - bad.size < NQ) return; B[x][n] = { ...G, l: G.l.filter(y => !bad.has(y)), all: G.all || G.l };
      // после слов занятия — во «Фразы занятия»; если нужно слово главы — в проверку темы и в «Ещё 15 заданий»
      [[[...bad].filter(y => !lateF || !lateF(y)), 'x', end.gens], [[...bad].filter(y => lateF && lateF(y)), 'z', L.more]].forEach(([l2, c, to]) => { if (!l2.length) return; const nx = n + c + l + s.key.slice(-1); B[x][nx] = { ...G, l: l2 }; s.gens.filter(g => bankOf(g) === b).forEach(g => to.push(g.replace(b + '.', x + '.' + nx + '.'))); }); }); });
  // отдельные фразы со словами главы стоят раньше её карточек — тоже в проверку темы
  if (lateF) uniq(end.gens.filter(g => g.includes('.')).map(bankOf)).forEach(b => { const [x, n] = b.split('.'), G = B[x][n], bad = G.l.filter(lateF); if (!bad.length || total(end.gens) - bad.length < 10) return;
    B[x][n] = { ...G, l: G.l.filter(y => !bad.includes(y)), all: G.all || G.l }; const nx = n + 'y' + l; B[x][nx] = { ...G, l: bad }; end.gens.filter(g => bankOf(g) === b).forEach(g => L.more.push(g.replace(b + '.', x + '.' + nx + '.'))); });
  end.gens = uniq(end.gens); { const F = L.s.filter(s => /^Фразы занятия/.test(s.t)); F.forEach(s => { s.gens = end.gens; s.n = Math.min(NQ, Math.floor(total(end.gens) / F.length)); }); } T.les[T.les.length - 1].s[0].gens.push(...L.more);
}));

/* «Отработка: формы» с одним условием на все 15 заданий: каждая четвёртая форма спрашивается на слух */
Object.entries(TH).forEach(([id, T]) => T.les.slice(0, -1).forEach((L, l) => { const s = L.s.find(x => x.rl && /формы|реплики/.test(x.t)); if (!s) return;
  const bs = uniq(s.gens.filter(g => g.includes('.')).map(bankOf)); if (bs.length !== 1) return; const [x, n] = bs[0].split('.'), G = B[x][n]; if (G.k !== 'T' || G.l.length < 15) return;
  const ear = G.l.filter((y, i) => i % 4 === 2 && y.ru && y.a[0].length > 3 && !/[()…]/.test(y.a[0])); if (ear.length < 3) return;
  B[x][n] = { ...G, l: G.l.filter(y => !ear.includes(y)), all: G.all || G.l }; B[x][n + 'u'] = { k: 'S', l: ear.map(y => ({ full: y.a[0], ru: y.ru, alt: y.a.slice(1), g: [], key: 'u' + y.a[0] })), hint: '' }; s.gens.push(...E.gens(x, n + 'u:ear')); }));
/* «На слух» после главы: четыре вопроса по главе и ещё шесть фраз занятия */
Object.entries(TH).forEach(([id, T]) => T.les.slice(0, -1).forEach((L, l) => { const s = L.s.find(x => x.k === 'ear'); if (!s || s.items.length > 8) return;
  const l1 = uniq([`rc${l}`, `w${l}`, `s${l}`]).flatMap(n => (B[id][n] || { l: [] }).l).filter(y => y.full && y.ru && !/[()«]/.test(y.ru) && y.full.split(' ').length > 2 && y.full.length < 60 && !s.items.some(i => i[0] === y.full)), step = Math.max(1, Math.floor(l1.length / 6));
  const take = l1.filter((_, i) => i % step === 0).slice(0, 6); s.items = [...s.items, ...take.map((y, i) => { const qm = z => /\?$/.test(z.ru) === /\?$/.test(y.ru) ? 0 : 1, o = l1.filter(z => z !== y && z.ru !== y.ru).sort((a, b) => qm(a) - qm(b) || Math.abs(a.ru.length - y.ru.length) - Math.abs(b.ru.length - y.ru.length)); return [y.full, 'Что вы услышали?', [y.ru, o[i % 3].ru, o[3 + i % 2].ru]]; })]; }));

/* другие верные ответы к прежним упражнениям, диалогам и бытовым фразам, уточнённые русские условия.
   [банк, прежний первый ответ, [ещё варианты]] или [банк, прежний русский текст, новый русский текст] */
const ALT10 = [
  ["t01.pc0","İyi akşamlar",["Merhaba","Merhaba, hoş geldiniz","Hoş geldiniz, iyi akşamlar"]],
  ["t01.pc0","Hoş bulduk",["Hoş bulduk, teşekkürler","Teşekkürler, hoş bulduk"]],
  ["t01.pc0","Çok yaşa",["Çok yaşa, Murat abi","Çok yaşa, abi","Çok yaşayın"]],
  ["t01.pc0","Sen de gör",["Sen de gör, Ali","Teşekkürler, sen de gör","Hep beraber"]],
  ["t01.pc0","Buyurun",["Buyurun, çayınız","Çay, buyurun","Buyurun, afiyet olsun","Afiyet olsun"]],
  ["t01.pc0","Teşekkür ederim",["Çok teşekkür ederim","Çok sağ olun","Teşekkür ederim, Nermin Hanım","Sağ olun, Nermin Hanım"]],
  ["t01.pc0","İyi geceler",["Herkese iyi geceler","Hepinize iyi geceler","İyi uykular","İyi geceler, iyi uykular"]],
  ["t01.z","Hoşça kal!",["Hoşça kalın!","Görüşürüz!"]],
  ["t01.z","Hoş geldiniz!",["Hoş geldin!"]],
  ["t01.z","Rica ederim.",["Bir şey değil.","Önemli değil."]],
  ["t01.z","Hayır, teşekkürler.",["Hayır, sağ ol.","Hayır, sağ olun.","Yok, teşekkürler."]],
  ["t01.iph0","Görüşmek üzere, Ayşe!",["Görüşürüz, Ayşe!","Ayşe, görüşmek üzere!","Ayşe, görüşürüz!"]],
  ["t01.iph0","Teşekkür ederim, Murat.",["Sağ olun, Murat.","Murat, teşekkür ederim.","Murat, sağ ol."]],
  ["t01.iph0","İyi yolculuklar! Görüşmek üzere!",["İyi yolculuklar! Görüşürüz!"]],
  ["t01.iph0","Affedersiniz, merhaba!",["Affedersiniz, iyi günler!","Merhaba, affedersiniz!"]],
  ["t01.iph0","Tebrikler, Elif! Bol şanslar!",["Tebrikler, Elif! İyi şanslar!","Elif, tebrikler! Bol şanslar!","Tebrik ederim, Elif! Bol şanslar!"]],
  ["t01.k","Ben Minskliyim. Ya siz?",["Minskliyim. Siz nerelisiniz?","Minskliyim. Peki siz?","Minskliyim. Peki ya siz?","Minskliyim. Siz?"]],
  ["t01.k","Merhaba, ben Olga. Belarusluyum.",["İyi günler, ben Olga. Belarusluyum.","Merhaba, adım Olga. Belarusluyum."]],
  ["t01.k","Murat nereli? İzmirli.",["Murat nereli? O İzmirli."]],
  ["t01.pc1","Adı Hasan",["Hasan Bey","Bu Hasan","O Hasan","Adı Hasan Bey","Bu Hasan Bey","İsmi Hasan"]],
  ["t01.pc1","Adı Nermin",["Nermin Hanım","Bu Nermin","O Nermin","Adı Nermin Hanım","Bu Nermin Hanım","İsmi Nermin"]],
  ["t01.pc1","Adı Ayşe",["Ayşe Hanım","Bu Ayşe","O Ayşe","İsmi Ayşe"]],
  ["t01.pc1","Adı Ali",["Bu Ali","O Ali","İsmi Ali"]],
  ["t01.pc1","Adı Elif",["Elif Hanım","Bu Elif","O Elif","İsmi Elif"]],
  ["t01.pc1","Adın ne",["Merhaba, adın ne","Adın nedir","İsmin ne","Merhaba, ismin ne","İsmin nedir"]],
  ["t01.pc1","Adınız ne",["Merhaba, adınız ne","İyi günler, adınız ne","Adınız nedir","İsminiz ne","Merhaba, isminiz ne","İsminiz nedir"]],
  ["t01.n","Adım Murat.",["İsmim Murat."]],
  ["t01.n","Adın ne?",["Adın nedir?","İsmin ne?","İsmin nedir?"]],
  ["t01.n","Adınız ne?",["Adınız nedir?","İsminiz ne?","İsminiz nedir?"]],
  ["t01.n","Adı Elif.",["İsmi Elif.","Onun ismi Elif."]],
  ["t01.n","Merhaba, ben Ayşe.",["İyi günler, ben Ayşe."]],
  ["t01.n","O kim?",["Kim o?"]],
  ["t01.n","Adı ne?",["Adı nedir?","Onun adı nedir?","İsmi ne?","Onun ismi ne?"]],
  ["t01.iph1","Benim adım Murat.",["Benim ismim Murat."]],
  ["t01.iph1","Sizin adınız ne?",["Sizin isminiz ne?","Adınız nedir?","İsminiz nedir?"]],
  ["t01.iph1","Merhaba, Ayşe Hanım!",["İyi günler, Ayşe Hanım!","Ayşe Hanım, merhaba!"]],
  ["t01.iph1","Günaydın, Murat Bey!",["Murat Bey, günaydın!"]],
  ["t01.iph1","Adı Elif, soyadı Aksoy.",["Onun adı Elif, soyadı Aksoy.","İsmi Elif, soyadı Aksoy.","Onun ismi Elif, soyadı Aksoy."]],
  ["t01.iph1","Teşekkürler, öğretmenim!",["Sağ olun, öğretmenim!","Öğretmenim, teşekkürler!","Teşekkürler, hocam!"]],
  ["t01.f","Anlamıyorum",["Pardon, anlamıyorum","Özür dilerim, anlamıyorum","Hiç anlamıyorum","Hiçbir şey anlamıyorum","Anlamadım","Pardon, anlamadım","Hiçbir şey anlamadım","Lütfen daha yavaş","Yavaş, lütfen","Tekrar eder misiniz"]],
  ["t01.f","Tekrar eder misiniz?",["Lütfen tekrar eder misiniz?","Pardon, tekrar eder misiniz?","Tekrar edin, lütfen.","Lütfen tekrar edin.","Tekrar, lütfen.","Bir daha, lütfen.","Tekrar söyler misiniz?","Bir daha söyler misiniz?"]],
  ["t01.f","Daha yavaş, lütfen",["Lütfen daha yavaş","Lütfen yavaş","Biraz daha yavaş, lütfen","Lütfen biraz daha yavaş","Biraz yavaş, lütfen","Daha yavaş konuşun, lütfen","Lütfen daha yavaş konuşun","Yavaş konuşun, lütfen","Lütfen yavaş konuşun","Daha yavaş konuşur musunuz?","Biraz yavaş konuşur musunuz?"]],
  ["t01.f","Simit ne demek?",["Simit ne?","Simit nedir?","Bu ne demek?","Bu kelime ne demek?","Pardon, simit ne demek?"]],
  ["t01.f","Türkçesi ne?",["Türkçesi nedir?","Bunun Türkçesi nedir?","Bu nedir?","Bunun adı ne?","Pardon, bu ne?","Buna Türkçe ne denir?"]],
  ["t01.f","Hesap, lütfen",["Lütfen hesap","Hesabı, lütfen","Pardon, hesap lütfen","Hesabı alabilir miyim?","Hesabı alabilir miyim, lütfen?","Hesabı getirir misiniz?","Hesap ne kadar?"]],
  ["t01.f","Ne kadar?",["Kaç lira?","Bu kaç lira?","Kaç para?","Bu kaç para?","Bu çanta ne kadar?","Bu çanta kaç lira?","Çanta ne kadar?","Fiyatı ne kadar?","Pardon, bu ne kadar?","Merhaba, bu ne kadar?"]],
  ["t01.f","Özür dilerim",["Çok pardon","Kusura bakmayın","Pardon, özür dilerim"]],
  ["t01.f","Affedersiniz",["Merhaba","İyi günler","Affedersiniz, merhaba","Merhaba, affedersiniz","İyi günler, affedersiniz","Bakar mısınız","Affedersiniz, bakar mısınız"]],
  ["t01.f","İstemiyorum, teşekkürler",["İstemiyorum","Hayır, istemiyorum","Teşekkürler","İstemiyorum, sağ olun","Sağ olun, istemiyorum","Hayır, sağ olun","Hayır, istemiyorum, teşekkürler","Hayır, teşekkürler, istemiyorum","Yok, teşekkürler","Yok, sağ olun","Teşekkürler, hayır","Gerek yok, teşekkürler"]],
  ["t01.f","Tuvalet nerede?",["Merhaba, tuvalet nerede?","Tuvalet var mı?","Burada tuvalet var mı?","Affedersiniz, tuvalet var mı?","Tuvaletiniz nerede?","Lavabo nerede?","Affedersiniz, lavabo nerede?"]],
  ["t01.f","Mutlu yıllar!",["Elif, mutlu yıllar!","Doğum günün kutlu olsun!","Doğum günün kutlu olsun, Elif!","İyi ki doğdun!","İyi ki doğdun, Elif!","Nice yıllara!","Nice mutlu yıllara!"]],
  ["t01.pc2","Kolay gelsin",["Kolay gelsin, Hasan Bey","Merhaba, kolay gelsin"]],
  ["t01.pc2","Geçmiş olsun",["Geçmiş olsun, Hasan Bey","Çok geçmiş olsun"]],
  ["t01.pc2","Elinize sağlık",["Elinize sağlık, Nermin Hanım","Ellerinize sağlık","Ellerinize sağlık, Nermin Hanım","Eline sağlık","Elinize sağlık, çok lezzetli","Elinize sağlık, çok güzel"]],
  ["t01.pc2","Afiyet olsun",["Afiyet olsun, Mehmet Bey","Buyurun, afiyet olsun"]],
  ["t01.pc2","Hoşça kal",["Görüşürüz, dede","Hoşça kalın","Hoşça kal, görüşürüz","İyi günler","İyi günler, dede","Görüşmek üzere","Dede, hoşça kal","Dede, görüşürüz"]],
  ["t01.pc2","Güle güle",["Güle güle, Ali","İyi dersler, Ali","İyi dersler! Güle güle","Görüşürüz","Görüşürüz, Ali"]],
  ["t01.pc2","Nasılsınız",["Nasılsınız, Mehmet Bey","Mehmet Bey, nasılsınız","Merhaba Mehmet Bey, nasılsınız","Günaydın Mehmet Bey, nasılsınız","İyi günler, nasılsınız","İyi misiniz"]],
  ["t01.pc2","İyiyim, teşekkürler",["İyiyim, sağ olun","Sağ olun, iyiyim","Ben de iyiyim, teşekkürler","Teşekkürler, ben de iyiyim","Çok iyiyim, teşekkürler","Teşekkürler, çok iyiyim","İyi, teşekkürler"]],
  ["t01.h","Nasılsın, Ali?",["Ali, nasılsın?","Ne haber, Ali?","Ali, ne haber?"]],
  ["t01.h","Çok iyiyim, teşekkürler.",["Teşekkürler, çok iyiyim.","Çok iyiyim, sağ ol.","Çok iyiyim, sağ olun.","Sağ olun, çok iyiyim.","Çok iyi, teşekkürler."]],
  ["t01.h","Biraz yorgunum.",["Biraz yoruldum."]],
  ["t01.h","Fena değil, ya sen?",["Fena değil, sen nasılsın?","Fena değil, peki sen?","Fena değil, sen?","Fena değilim, ya sen?"]],
  ["t01.h","İyiyim, ya siz?",["İyiyim, siz nasılsınız?","İyiyim, peki siz?","İyiyim, siz?","İyi, ya siz?"]],
  ["t01.iph2","Selam Murat, ne haber?",["Selam Murat, nasılsın?","Murat, selam, ne haber?","Murat, selam, nasılsın?"]],
  ["t01.iph2","Ne var ne yok? İyilik sağlık.",["Ne haber? İyilik sağlık.","Ne var ne yok? İyilik.","Ne haber? İyilik.","Ne var ne yok? Her şey yolunda."]],
  ["t01.iph2","Nasılsın? Eh işte.",["Nasılsınız? Eh işte.","Ne haber? Eh işte.","Nasılsın? Şöyle böyle."]],
  ["t01.iph2","Bu aralar nasılsın?",["Nasılsın bu aralar?","Son zamanlarda nasılsın?"]],
  ["t01.iph2","Bu aralar çok yorgunum.",["Bu aralar çok yoruluyorum.","Son zamanlarda çok yorgunum.","Son zamanlarda çok yoruluyorum.","Çok yorgunum bu aralar."]],
  ["диалог Диалог: утро после приезда","Günaydın",["Günaydın, Hasan Bey"]],
  ["диалог Диалог: утро после приезда","Teşekkürler",["Çok teşekkür ederim","Çok sağ olun","Teşekkürler, Hasan Bey","Teşekkür ederim, Hasan Bey","Sağ olun, Hasan Bey"]],
  ["диалог Диалог: утро после приезда","Hoşça kal",["Hoşça kalın, Hasan Bey","Görüşürüz, Hasan Bey","İyi günler, Hasan Bey","Hoşça kalın, görüşürüz","Hoşça kal, görüşürüz"]],
  ["диалог Диалог: вечер в гостиной","Adım Seda",["Merhaba, ben Seda","Merhaba, adım Seda","Merhaba, benim adım Seda","İsmim Seda","Benim ismim Seda"]],
  ["диалог Диалог: вечер в гостиной","Ben de memnun oldum",["Ben de çok memnun oldum","Ben de memnun oldum, Murat Bey","Ben de memnun oldum, Murat"]],
  ["диалог Диалог: вечер в гостиной","Görüşürüz",["Görüşmek üzere","Görüşürüz, iyi günler","Görüşürüz, Murat Bey","Görüşürüz, Murat","İyi günler, görüşmek üzere"]],
  ["диалог Диалог: встреча у двери","Teşekkürler, iyiyim. Ya siz",["Teşekkür ederim, iyiyim. Siz nasılsınız","İyiyim, teşekkür ederim. Siz nasılsınız","Sağ olun, iyiyim. Ya siz","İyiyim, sağ olun. Ya siz","Sağ olun, iyiyim. Siz nasılsınız","İyiyim, sağ olun. Siz nasılsınız","Teşekkürler, iyiyim. Peki siz","İyiyim, teşekkürler. Peki siz","Teşekkür ederim, iyiyim. Peki siz","İyiyim, teşekkür ederim. Peki siz","Teşekkürler, ben iyiyim. Ya siz","Ben iyiyim, teşekkürler. Ya siz","Günaydın! İyiyim, teşekkürler. Ya siz","Günaydın! Teşekkürler, iyiyim. Ya siz","Günaydın! Teşekkür ederim, iyiyim. Ya siz","Günaydın! İyiyim, teşekkür ederim. Ya siz"]],
  ["диалог Диалог: встреча у двери","Adım Orhan. Ya siz",["Benim adım Orhan. Adınız ne","Ben Orhan. Sizin adınız ne","Ben Orhan. Adınız ne","Adım Orhan. Ya sizin","Benim adım Orhan. Ya sizin","Adım Orhan. Ya sizin adınız ne","Benim adım Orhan. Ya sizin adınız ne","Adım Orhan. Peki siz","Benim adım Orhan. Peki siz","Ben Orhan. Peki siz","Adım Orhan. Peki sizin adınız ne","İsmim Orhan. Ya siz","Benim ismim Orhan. Ya siz"]],
  ["диалог Диалог: встреча у двери","Ben de memnun oldum",["Ben de çok memnun oldum","Ben de memnun oldum, Elif Hanım","Ben de memnun oldum, Elif"]],
  ["t02.pc0","çay",["Bu çay","sıcak çay","Çay var"]],
  ["t02.pc0","süt",["Bu süt","bir bardak süt","sıcak süt"]],
  ["t02.pc0","ekmek",["Bu ekmek"]],
  ["t02.pc0","Nermin",["Bu Nermin","Bu Nermin Hanım","Nermin öğretmen","Öğretmen"]],
  ["t02.pc0","Murat",["Bu Murat","Bu Murat Bey"]],
  ["t02.pc0","Pamuk",["Bu Pamuk","bir kedi","Bu kedi","beyaz kedi","Kedi Pamuk"]],
  ["t02.m","Merhaba, çocuklar!",["Çocuklar, merhaba!","İyi günler, çocuklar!"]],
  ["t02.m","Günaydın, arkadaşlar!",["Arkadaşlar, günaydın!"]],
  ["t02.m","Kitaplar eski, ama iyi.",["Kitaplar eski, ama güzel."]],
  ["t02.m","Çok kitap ve çok defter var.",["Çok kitap var ve çok defter var.","Çok kitap var, çok defter var.","Birçok kitap ve defter var.","Birçok kitap ve birçok defter var."]],
  ["t02.m","İyi akşamlar, arkadaşlar!",["Arkadaşlar, iyi akşamlar!"]],
  ["t02.pc1","kitaplar",["eski kitaplar"]],
  ["t02.pc1","sözlük",["bir sözlük","büyük sözlük","büyük bir sözlük","Bu sözlük"]],
  ["t02.pc1","masa",["bir masa","büyük bir masa","Bu masa"]],
  ["t02.pc1","kedi",["bir kedi","Bu kedi","beyaz kedi","Bu Pamuk"]],
  ["t02.c","Bir sütlü kahve, lütfen.",["Lütfen bir sütlü kahve.","Lütfen sütlü kahve.","Sütlü bir kahve, lütfen.","Bir tane sütlü kahve, lütfen."]],
  ["t02.c","Bir limonlu çay, lütfen.",["Lütfen bir limonlu çay.","Lütfen limonlu çay.","Limonlu bir çay, lütfen.","Bir tane limonlu çay, lütfen."]],
  ["t02.c","Bir etli çorba, lütfen.",["Lütfen bir etli çorba.","Lütfen etli çorba.","Etli bir çorba, lütfen.","Bir tane etli çorba, lütfen."]],
  ["t02.c","Bir peynirli ekmek, lütfen.",["Lütfen bir peynirli ekmek.","Lütfen peynirli ekmek.","Peynirli bir ekmek, lütfen.","Bir tane peynirli ekmek, lütfen."]],
  ["t02.iph2","Üzümlü ekmek",["Kuru üzümlü ekmek"]],
  ["t02.pc2","ballı ekmek",["bir ballı ekmek"]],
  ["t02.pc2","limonlu çay",["Lütfen limonlu çay","Lütfen bir limonlu çay","limonlu bir çay, lütfen","limonlu çay istiyorum","bir limonlu çay istiyorum"]],
  ["t02.pc2","sütlü kahve",["sütlü kahve, lütfen","sütlü bir kahve","lütfen bir sütlü kahve","lütfen sütlü kahve"]],
  ["t02.pc2","peynir",["Bu peynir","Bu beyaz peynir"]],
  ["t02.pc2","zeytin",["Bu zeytin","siyah ve yeşil zeytin"]],
  ["t02.pc2","tuz",["Bu tuz","tuzla"]],
  ["t02.pc2","Afiyet olsun",["Herkese afiyet olsun","Hepinize afiyet olsun","Buyurun, afiyet olsun"]],
  ["диалог Диалог: кофе для Мурата","Günaydın. Hayır, bir kahve lütfen",["Günaydın. Hayır, lütfen bir kahve","Günaydın. Hayır, lütfen kahve","Günaydın. Yok, bir kahve lütfen","Günaydın. Yok, kahve lütfen","Günaydın, Hasan Bey. Hayır, kahve lütfen","Günaydın. Hayır, teşekkürler, bir kahve lütfen","Günaydın. Hayır, teşekkürler, kahve lütfen","Günaydın. Hayır, kahve istiyorum","Günaydın. Hayır, ben kahve istiyorum","Günaydın. Hayır, bir kahve istiyorum","Günaydın. Hayır, çay değil, kahve lütfen"]],
  ["диалог Диалог: кофе для Мурата","Evet, sütlü",["Evet, sütlü kahve","Evet, sütlü kahve lütfen","Evet, lütfen sütlü","Evet, sütlü olsun"]],
  ["диалог Диалог: кофе для Мурата","Hayır, teşekkürler",["Hayır, şekersiz","Hayır, şekersiz lütfen","Hayır, çok teşekkürler","Yok, teşekkürler","Yok, teşekkür ederim","Yok, sağ olun"]],
  ["диалог Диалог: кофе для Мурата","Teşekkürler",["Çok teşekkür ederim","Çok sağ olun","Teşekkürler, Hasan Bey","Teşekkür ederim, Hasan Bey","Sağ olun, Hasan Bey"]],
  ["t03.bur","Burası neresi?",["Neresi burası?","Burası ne?"]],
  ["t03.bur","Burası pansiyon değil, ev.",["Burası bir pansiyon değil, ev.","Burası pansiyon değil, bir ev.","Burası bir pansiyon değil, bir ev.","Burası ev, pansiyon değil."]],
  ["t03.bur","Burası çok güzel!",["Çok güzel burası!"]],
  ["t03.bur","Orası müze değil, pansiyon.",["Orası bir müze değil, pansiyon.","Orası müze değil, bir pansiyon.","Orası bir müze değil, bir pansiyon.","Orası pansiyon, müze değil."]],
  ["t03.q","Bu ne?",["Bu nedir?","Ne bu?"]],
  ["t03.q","Bu kim?",["Kim bu?","Bu kimdir?"]],
  ["t03.q","Şu ne?",["Şu nedir?","O nedir?"]],
  ["t03.q","O kim?",["Kim o?","O kimdir?"]],
  ["t03.a","Bu ne?",["Bu nedir?","Ne bu?"]],
  ["t03.a","Bu kim?",["Kim bu?","Bu kimdir?"]],
  ["t03.a","Şu telefon.",["Şu bir telefon.","O bir telefon."]],
  ["t03.a","Bu anahtar.",["Bu bir anahtar."]],
  ["t03.a","Emre garson.",["Emre bir garson."]],
  ["t03.a","Zeynep öğrenci.",["Zeynep bir öğrenci."]],
  ["t03.a","Bu bilgisayar.",["Bu bir bilgisayar."]],
  ["t03.pc0","Bu Hasan",["Hasan Bey","O Hasan","O Hasan Bey","Bu Hasan dede","Dede","Bu dede","Bu kaptan","Kaptan","Bu kaptan Hasan"]],
  ["t03.pc0","Bu ne",["O ne","Şu ne","Bu nedir","Ne bu","O nedir"]],
  ["t03.pc0","Bu kim",["O kim","Kim bu","Kim o","Bu kimdir","Bu adam kim"]],
  ["t03.pc0","Bu telefon",["O telefon","O bir telefon","Bir telefon","Bu eski bir telefon","Eski bir telefon","Eski telefon"]],
  ["t03.pc0","Bu postacı",["Bu bir postacı","O bir postacı","Bir postacı"]],
  ["t03.pc0","Bu öğretmen",["O öğretmen","O bir öğretmen","Bir öğretmen","Nermin bir öğretmen","Nermin Hanım öğretmen","Nermin Hanım bir öğretmen"]],
  ["t03.x","Hayır, kapı değil, pencere.",["Hayır, bu bir kapı değil, pencere.","Hayır, bu kapı değil, bu pencere.","Hayır, kapı değil, bu pencere."]],
  ["t03.x","Hayır, kalem değil, anahtar.",["Hayır, bu bir kalem değil, anahtar.","Hayır, bu kalem değil, bu anahtar.","Hayır, kalem değil, bu anahtar."]],
  ["t03.x","Hayır, doktor değil, turist.",["Hayır, o doktor değil, turist.","Hayır, doktor değil, o turist.","Hayır, Selin doktor değil, o turist.","Hayır, Selin doktor değil, o bir turist."]],
  ["t03.x","Hayır, garson değil, öğrenci.",["Hayır, o garson değil, öğrenci.","Hayır, garson değil, o öğrenci.","Hayır, Ali garson değil, o öğrenci.","Hayır, Ali garson değil, o bir öğrenci."]],
  ["t03.x","Hayır, köpek değil, kedi.",["Hayır, bu bir köpek değil, kedi.","Hayır, bu köpek değil, bu kedi.","Hayır, köpek değil, bu kedi."]],
  ["t03.m","Bu anahtar mı?",["Bu bir anahtar mı?"]],
  ["t03.m","Bu telefon mu?",["Bu bir telefon mu?"]],
  ["t03.m","Bu çanta mı?",["Bu bir çanta mı?"]],
  ["t03.d","Bu kapı değil, pencere.",["Bu bir kapı değil, pencere.","Bu kapı değil, bir pencere.","Bu kapı değil, bu pencere.","Kapı değil, pencere.","Bu pencere, kapı değil."]],
  ["t03.d","Bu lamba mı?",["Bu bir lamba mı?"]],
  ["t03.d","Doğru mu?",["Bu doğru mu?"]],
  ["t03.d","Hayır, bu fotoğraf değil.",["Hayır, bu bir fotoğraf değil."]],
  ["t03.d","Nermin garson değil, öğretmen.",["Nermin garson değil, o öğretmen.","Nermin öğretmen, garson değil."]],
  ["t03.pc1","Hayır, bu Ali değil",["Bu Ali değil","Bu Elif","Hayır, Elif","Bu Ali değil, Elif","Bu Ali değil, bu Elif","Hayır, bu Ali değil, bu Elif","Ali değil, Elif","Hayır, o Ali değil","Hayır, o Elif","Hayır, o Ali değil, Elif"]],
  ["t03.pc1","Bu Elif mi",["Elif mi","O Elif mi","Bu kız Elif mi","Elif mi bu","Bu Elif, değil mi"]],
  ["t03.pc1","Bu kapı",["O kapı","Bir kapı","O bir kapı","Yeşil kapı","Yeşil bir kapı","Bu yeşil bir kapı"]],
  ["t03.pc1","Bu pencere değil",["Pencere değil","Pencere değil, kapı","Hayır, bu kapı","Hayır, bu bir kapı","Bu bir pencere değil","Hayır, bu bir pencere değil","Bu pencere değil, bu kapı","Hayır, bu pencere değil, bu kapı","Hayır, o pencere değil","Hayır, o pencere değil, kapı","Bu kapı, pencere değil"]],
  ["t03.pc1","Bu fotoğraf mı",["Fotoğraf mı","O fotoğraf mı","O bir fotoğraf mı","Elif, bu fotoğraf mı","Bu fotoğraf mı, Elif"]],
  ["t03.alt","Çay mı, kahve mi?",["Çay ya da kahve?","Çay veya kahve?"]],
  ["t03.alt","Hangi çanta güzel?",["Çantaların hangisi güzel?","Çantalardan hangisi güzel?"]],
  ["t03.alt","Hangi kitap pahalı, bu mu, şu mu?",["Hangi kitap pahalı, bu mu, o mu?","Hangi kitap pahalı, bu mu, yoksa o mu?"]],
  ["t03.o","Bu yanlış.",["Bu doğru değil."]],
  ["t03.e","Bu yeni bir ev.",["Burası yeni bir ev."]],
  ["t03.big","Bu yeni bir telefon değil, eski ama çok güzel.",["Bu yeni bir telefon değil, o eski ama çok güzel.","Bu yeni bir telefon değil, bu eski ama çok güzel.","Bu telefon yeni değil, eski ama çok güzel.","Bu yeni bir telefon değil, eski bir telefon ama çok güzel."]],
  ["t03.big","Bu araba büyük ve pahalı, şu araba küçük ve ucuz.",["Bu araba büyük ve pahalı, diğeri küçük ve ucuz.","Bu araba büyük ve pahalı, o küçük ve ucuz.","Bu araba büyük ve pahalı, şu küçük ve ucuz.","Bu araba büyük ve pahalı ama şu araba küçük ve ucuz.","Bu araba büyük ve pahalı ama o araba küçük ve ucuz."]],
  ["t03.big","Bu kim? Bu Nermin Hanım, o doktor değil, öğretmen.",["Kim bu? Bu Nermin Hanım, o doktor değil, öğretmen.","Bu kim? Nermin Hanım, o doktor değil, öğretmen.","Bu kim? Bu Nermin Hanım, o doktor değil, o öğretmen.","Bu kim? Bu Nermin Hanım, o bir doktor değil, öğretmen.","Bu kim? Bu Nermin Hanım, o bir doktor değil, bir öğretmen."]],
  ["t03.big","Bu çanta güzel mi? Evet, ama çok pahalı.",["Bu çanta güzel mi? Evet, güzel ama çok pahalı."]],
  ["t03.big","Şu pencere değil, büyük bir kapı.",["O pencere değil, büyük bir kapı.","Şu bir pencere değil, büyük bir kapı.","O bir pencere değil, büyük bir kapı.","Şu büyük bir kapı, pencere değil."]],
  ["t03.iph2","Bu önemli değil.",["Önemli değil."]],
  ["t03.pc2","eski radyo",["Bu eski radyo","Bu eski bir radyo","Radyo eski","Bu radyo eski","O eski bir radyo"]],
  ["t03.pc2","Bu yeni bir lamba",["O yeni bir lamba","O yeni","Bu yeni","O lamba yeni"]],
  ["t03.pc2","Bu eşyalar eski",["Onlar eski","Hepsi eski","Eski eşya","Onlar eski eşyalar","O eşyalar eski"]],
  ["t03.pc2","Radyo pahalı mı",["Pahalı mı","Bu pahalı mı","Bu eski radyo pahalı mı","O radyo pahalı mı","Radyo çok pahalı mı"]],
  ["t03.pc2","Eski ama güzel",["Ama güzel","Ama çok güzel","Evet, ama güzel","Evet, ama çok güzel","Evet, eski ama güzel","Evet, eski ama çok güzel","Radyo eski ama çok güzel","Radyo güzel","Radyo çok güzel","Hayır, radyo güzel","Hayır, çok güzel","Bu radyo güzel","Bu radyo çok güzel","Bu radyo eski ama güzel","Bu radyo eski ama çok güzel"]],
  ["диалог Диалог: Али проверяет Мурата","Bu çanta",["O çanta","O bir çanta","Bir çanta"]],
  ["диалог Диалог: Али проверяет Мурата","O telefon",["Şu bir telefon","Bir telefon"]],
  ["диалог Диалог: Али проверяет Мурата","Bu Nermin. Nermin öğretmen",["O Nermin. O öğretmen","O Nermin. O bir öğretmen","O Nermin. Nermin bir öğretmen","Bu Nermin. Öğretmen","Bu Nermin Hanım. Nermin Hanım öğretmen","Bu Nermin Hanım. Nermin öğretmen","Bu Nermin Hanım. O bir öğretmen","Bu Nermin Hanım. Nermin Hanım bir öğretmen","Nermin. Nermin öğretmen","Nermin. O öğretmen"]],
  ["диалог Диалог: старые фото","Hayır, bu kapı değil, pencere",["Hayır, bu kapı değil, bu pencere","Hayır, kapı değil, bu pencere","Hayır, bu bir kapı değil, pencere","Hayır, bu kapı değil, bir pencere","Hayır, bu pencere, kapı değil","Hayır, o kapı değil, o pencere"]],
  ["диалог Диалог: старые фото","Hayır, garson değil. O turist",["Hayır, o garson değil. O bir turist","Hayır, o garson değil. Turist","Hayır, bu garson değil. O turist","Hayır, bu garson değil. O bir turist","Hayır, bu garson değil. Bu turist","Hayır, bu garson değil. Turist","Hayır, garson değil. Bu turist","Hayır, garson değil. Bu bir turist","Hayır, garson değil. Bir turist"]],
  ["диалог Диалог: старые фото","Evet, doğru",["Evet, bu doğru","Evet, çok doğru","Evet, öyle"]],
  ["t4.iph0","Kütüphane nerede?",["Nerede kütüphane?"]],
  ["t4.iph0","Burası neresi? Burası kütüphane.",["Burası neresi? Kütüphane.","Burası neresi? Burası bir kütüphane.","Burası ne? Burası kütüphane.","Neresi burası? Burası kütüphane."]],
  ["t4.iph0","Murat salonda.",["Murat oturma odasında."]],
  ["t4.pc0","Gözlük nerede",["Gözlüğüm nerede","Gözlükler nerede","Nerede gözlük","Nerede gözlüğüm"]],
  ["t4.pc0","Koridorda",["Duvarda","Askıda","Şemsiye duvarda","Şemsiye askıda","Kapının yanında","Şemsiye kapının yanında"]],
  ["t4.pc0","Dolapta",["O dolapta","Kedi mutfakta, dolapta","Dosyada","Pamuk dosyada","Kedi dosyada","Dolapta, dosyada"]],
  ["t4.pc0","dosya",["Bu dosya","bir dosya","Bu rezervasyon dosyası"]],
  ["t4.pc0","Mutfakta",["Nermin Hanım mutfakta"]],
  ["t4.pc0","telefon",["Bu telefon","bir telefon","Bu cep telefonu"]],
  ["t4.v","Mutfakta tabak var mı?",["Mutfakta bir tabak var mı?"]],
  ["t4.v","Otelde lokanta yok mu?",["Otelde restoran yok mu?"]],
  ["t4.v","Burada klima var.",["Burada bir klima var."]],
  ["t4.v","Yatakta bir yastık var.",["Yatakta bir tane yastık var."]],
  ["t4.iph1","Salonda kanepe yok.",["Oturma odasında kanepe yok."]],
  ["t4.iph1","Odada perde var mı?",["Odada perdeler var mı?"]],
  ["t4.iph1","Televizyonda ne var?",["Ne var televizyonda?"]],
  ["t4.pc1","Odada yatak var",["Bu odada yatak var","Bu odada bir yatak var","Odada büyük bir yatak var","Yatak var","Bir yatak var"]],
  ["t4.pc1","Odada ayna var",["Bu odada ayna var","Bu odada bir ayna var","Duvarda ayna var","Duvarda bir ayna var","Ayna var","Bir ayna var"]],
  ["t4.pc1","Klima var mı",["Bu odada klima var mı","Burada klima var mı","Odada bir klima var mı"]],
  ["t4.pc1","Yok",["Maalesef yok","Burada televizyon yok","Hayır, burada televizyon yok","Bu odada televizyon yok","Hayır, bu odada televizyon yok","Maalesef televizyon yok"]],
  ["t4.pc1","Yatakta",["O yatakta","Beyaz kedi yatakta","Kedi Pamuk yatakta"]],
  ["t4.pc1","anahtar",["Bu anahtar","oda anahtarı","odanın anahtarı"]],
  ["t4.pc1","Manzara çok güzel",["Bu manzara çok güzel","Çok güzel bir manzara","Çok güzel manzara"]],
  ["t4.x","Hayır, masada değil, çantada.",["Hayır, o masada değil, çantada.","Hayır, kitap masada değil, o çantada.","Hayır, çantada, masada değil."]],
  ["t4.x","Hayır, evde değil, ofiste.",["Hayır, o evde değil, ofiste.","Hayır, Murat evde değil, o ofiste.","Hayır, ofiste, evde değil."]],
  ["t4.x","Hayır, bende değil, Elif'te.",["Hayır, o bende değil, Elif'te.","Hayır, bende değil, o Elif'te.","Hayır, anahtar bende değil, o Elif'te.","Hayır, Elif'te, bende değil."]],
  ["t4.x","Hayır, duvarda değil, rafta.",["Hayır, o duvarda değil, rafta.","Hayır, saat duvarda değil, o rafta.","Hayır, rafta, duvarda değil."]],
  ["t4.x","Hayır, dolapta değil, dosyada.",["Hayır, o dolapta değil, dosyada.","Hayır, bilet dolapta değil, o dosyada.","Hayır, dosyada, dolapta değil."]],
  ["t4.k","Kitap masada değil, çantada.",["Kitap çantada, masada değil.","Kitap masada değil, o çantada."]],
  ["t4.k","Elif şimdi orada.",["Elif şu anda orada.","Elif şu an orada."]],
  ["t4.big","Masada bir bardak var ama tabak yok, tabak mutfakta.",["Masada bir bardak var ama tabak yok, o mutfakta.","Masada bardak var ama tabak yok, o mutfakta."]],
  ["t4.big","Anahtar bende değil, Elif'te, Elif şimdi ofiste.",["Anahtar bende değil, Elif'te, o şimdi ofiste.","Anahtar bende değil, Elif'te, şimdi Elif ofiste.","Anahtar bende değil, Elif'te, Elif şu anda ofiste.","Anahtar bende değil, o Elif'te, Elif şimdi ofiste."]],
  ["t4.big","Büyük bir odada iki yatak ve küçük bir masa var.",["Büyük bir odada iki tane yatak ve küçük bir masa var.","Büyük odada iki tane yatak ve küçük bir masa var.","Büyük odada iki yatak ve küçük masa var.","Büyük bir odada iki yatak ve bir küçük masa var.","Büyük odada iki yatak ve bir küçük masa var."]],
  ["t4.big","Otelde klima var mı? Hayır, yok, ama televizyon var.",["Otelde klima var mı? Hayır, klima yok ama televizyon var.","Otelde klima var mı? Klima yok ama televizyon var.","Otelde klima var mı? Hayır, yok ama bir televizyon var.","Otelde klima var mı? Hayır ama bir televizyon var."]],
  ["t4.big","Üst katta kafe yok, kafe alt katta.",["Üst katta kafe yok, o alt katta.","Üst katta kafe yok, alt katta kafe var.","Üst katta kafe yok, alt katta var."]],
  ["t4.iph2","Cüzdan kimde?",["Kimde cüzdan?"]],
  ["t4.iph2","Sende cep telefonu var mı?",["Cep telefonun var mı?","Sende bir cep telefonu var mı?"]],
  ["t4.iph2","Tuvalet nerede?",["Nerede tuvalet?","Lavabo nerede?"]],
  ["t4.iph2","Cüzdan cepte değil, çantada.",["Cüzdan çantada, cepte değil.","Cüzdan cepte değil, o çantada."]],
  ["t4.pc2","Mehmet Bey'de",["Mehmet'te","Anahtar Mehmet'te","Onda","Anahtar onda","Bakkalda","Anahtar bakkalda"]],
  ["t4.pc2","Anahtar bende",["Anahtar burada","İşte anahtar","Bende anahtar var","Bakın, anahtar bende","Anahtarınız bende","Anahtarınız burada"]],
  ["t4.pc2","Bende para yok",["Param yok","Hiç param yok","Bende hiç para yok","Hiç para yok","Cebimde para yok","Cepte para yok","Maalesef bende para yok","Maalesef param yok"]],
  ["t4.pc2","Anahtar bende değil",["Bende yok","Anahtarım yok","Anahtarım bende değil","Anahtar bende yok","Eyvah, anahtar yok","Eyvah, anahtar bende değil","Anahtar nerede","Çantada anahtar yok","Anahtar çantada yok"]],
  ["t4.pc2","Sokakta",["Dışarıda","Onlar dışarıda","Sokaktalar","Onlar sokaktalar","Dışarıdalar","Evde değil, sokakta","Onlar evde değil, sokakta","Ayşe, Murat ve Hasan sokakta"]],
  ["t4.pc2","Çok teşekkürler",["Sağ olun","Çok sağ olun","Teşekkürler, Mehmet Bey","Çok teşekkürler, Mehmet Bey"]],
  ["диалог Диалог: Элиф ищет Мурата","Mutfakta",["Murat Bey mutfakta","O şimdi mutfakta","Şimdi mutfakta","Merhaba! Mutfakta","Merhaba! O mutfakta","Merhaba! Murat mutfakta"]],
  ["диалог Диалог: Элиф ищет Мурата","Dosya dolapta",["O dolapta"]],
  ["диалог Диалог: Элиф ищет Мурата","Anahtar masada. Ayşe nerede",["Anahtar masada. Ayşe Hanım nerede","Anahtar masada. Nerede Ayşe","Anahtar masada. Ya Ayşe nerede","Masada. Ya Ayşe nerede","Anahtar masada. Ya Ayşe","Anahtar masada. Peki Ayşe Hanım nerede","O masada. Ayşe nerede","O masada. Peki Ayşe nerede"]],
  ["диалог Диалог: Элиф ищет Мурата","Teşekkürler",["Sağ olun","Çok sağ ol","Çok sağ olun","Teşekkürler, Elif","Teşekkür ederim, Elif","Sağ ol, Elif"]],
  ["диалог Диалог: Селин заселяется","Hoş bulduk",["Hoş bulduk, teşekkürler","Hoş bulduk, teşekkür ederim","Teşekkürler, hoş bulduk","Teşekkür ederim, hoş bulduk","Hoş bulduk, merhaba","Merhaba, hoş bulduk"]],
  ["диалог Диалог: Селин заселяется","Teşekkürler. Odada klima var mı",["Teşekkürler. Klima var mı","Teşekkür ederim. Klima var mı","Teşekkürler. Bu odada klima var mı","Teşekkür ederim. Bu odada klima var mı","Teşekkürler. Odada bir klima var mı","Teşekkürler. Odamda klima var mı","Teşekkürler. Burada klima var mı","Çok teşekkürler. Odada klima var mı","Çok teşekkür ederim. Odada klima var mı","Sağ ol. Odada klima var mı","Sağ olun. Klima var mı"]],
  ["диалог Диалог: Селин заселяется","Pansiyonda lokanta var mı",["Pansiyonda bir lokanta var mı","Pansiyonda bir restoran var mı","Peki, pansiyonda lokanta var mı","Peki, pansiyonda restoran var mı","Bu pansiyonda lokanta var mı","Bu pansiyonda restoran var mı","Lokanta var mı","Restoran var mı","Peki, burada lokanta var mı","Peki, burada restoran var mı"]],
  ["диалог Диалог: Селин заселяется","Kafe nerede",["Peki, kafe nerede","Bu kafe nerede","O kafe nerede"]],
  ["диалог Диалог: снова ключ!","Hayır, bende değil. Anahtar Ayşe'de",["Hayır, anahtar bende değil. Anahtar Ayşe'de","Hayır, bende değil. O Ayşe'de","Hayır, o bende değil. Anahtar Ayşe'de","Bende değil. Ayşe'de","Yok, bende değil. Anahtar Ayşe'de","Hayır, bende yok. Anahtar Ayşe'de","Hayır, bende değil. Anahtar Ayşe Hanım'da","Hayır, bende değil. Ayşe Hanım'da"]],
  ["диалог Диалог: снова ключ!","Evde değil, bahçede",["Evde değil, o bahçede","Ayşe evde değil, o bahçede","Hayır, evde değil, o bahçede","Evde yok, bahçede","Hayır, evde yok, bahçede","O bahçede, evde değil","Ayşe Hanım evde değil, bahçede"]],
  ["диалог Диалог: снова ключ!","Çantada telefon ve para var",["Çantada bir telefon ve para var","Bir telefon ve para var","Çantada telefon var, para var","Çantada para ve bir telefon var","Telefon var, para var"]],
  ["диалог Диалог: снова ключ!","Şemsiye bende",["O bende"]],
  ["t05.s","Evde kaç kişi var?",["Kaç kişi evde?"]],
  ["t05.iph0","İki artı üç beş.",["İki artı üç beş eder.","İki artı üç eşittir beş."]],
  ["t05.iph0","On iki eksi dört sekiz.",["On iki eksi dört sekiz eder.","On iki eksi dört eşittir sekiz."]],
  ["t05.iph0","Masada birkaç kitap var.",["Masada birkaç tane kitap var."]],
  ["t05.pc0","İki",["İki kişi var","İki misafir var","Kapıda iki kişi var","Kapıda iki misafir var"]],
  ["t05.pc0","Altı",["Altı kişi var","Burada altı kişi var","Resimde altı kişi var"]],
  ["t05.pc0","Bir",["Bir tane var"]],
  ["t05.pc0","Kaç tabak",["Masada kaç tabak var","Burada kaç tabak var","Tabak kaç tane","Kaç tane tabak var burada"]],
  ["t05.pc0","Kaç kişi",["Kaç kişisiniz","Kaç misafir","Kaç misafir var","Kaç yeni misafir var","Burada kaç kişi var","Kaç kişi geldi"]],
  ["t05.mes","İki bardak çay, lütfen.",["Lütfen iki bardak çay."]],
  ["t05.mes","Bir şişe su ne kadar?",["Bir şişe su kaç para?","Bir şişe suyun fiyatı ne kadar?"]],
  ["t05.mes","Üç kilo elma, lütfen.",["Lütfen üç kilo elma.","Üç kilogram elma, lütfen."]],
  ["t05.mes","Masada dört bardak var.",["Masada dört tane bardak var."]],
  ["t05.mes","Bu iki büyük çanta kaç lira?",["Bu iki büyük çanta kaç para?"]],
  ["t05.mes","Yarım kilo peynir ve bir ekmek, lütfen.",["Lütfen yarım kilo peynir ve bir ekmek.","Yarım kilo peynir ve bir tane ekmek, lütfen.","Yarım kilo peynir, bir ekmek, lütfen."]],
  ["t05.c","Bu çanta yüz lira.",["Bu çantanın fiyatı yüz lira."]],
  ["t05.c","Elma kaç lira?",["Elmalar kaç lira?","Elma ne kadar?","Elmalar ne kadar?","Elma kaç para?","Elmanın kilosu kaç lira?","Elmanın fiyatı kaç lira?"]],
  ["t05.c","Bir kilo peynir, lütfen.",["Lütfen bir kilo peynir.","Bir kilogram peynir, lütfen."]],
  ["t05.c","İki şişe su, lütfen.",["Lütfen iki şişe su."]],
  ["t05.c","Kahve seksen lira.",["Kahvenin fiyatı seksen lira."]],
  ["t05.c","Bu telefon yirmi bin lira.",["Bu telefonun fiyatı yirmi bin lira."]],
  ["t05.c","Yarım kilo et, lütfen.",["Lütfen yarım kilo et."]],
  ["t05.c","İki buçuk kilo elma, lütfen.",["Lütfen iki buçuk kilo elma.","İki buçuk kilogram elma, lütfen."]],
  ["t05.c","Bu gözlük ne kadar?",["Bu gözlük kaç para?","Bu gözlükler ne kadar?","Bu gözlükler kaç lira?","Bu gözlüğün fiyatı ne kadar?"]],
  ["t05.c","Toplam ne kadar?",["Toplam kaç lira?","Hepsi ne kadar?","Hepsi kaç lira?","Toplam kaç para?","Toplamı ne kadar?"]],
  ["t05.c","Çok pahalı, indirim var mı?",["Bu çok pahalı, indirim var mı?","Çok pahalı, indirim yok mu?","Çok pahalı, indirim yapıyor musunuz?","Çok pahalı, indirim yapar mısınız?"]],
  ["t05.iph1","Bir kilo peynir ne kadar?",["Bir kilo peynir kaç lira?","Bir kilo peynir kaç para?","Bir kilogram peynir ne kadar?","Peynirin kilosu ne kadar?","Peynirin kilosu kaç lira?"]],
  ["t05.iph1","Hepsi ne kadar? İki yüz lira.",["Hepsi kaç lira? İki yüz lira.","Toplam ne kadar? İki yüz lira.","Toplam kaç lira? İki yüz lira.","Hepsi birlikte ne kadar? İki yüz lira."]],
  ["t05.iph1","Bir litre süt otuz lira.",["Sütün litresi otuz lira."]],
  ["t05.iph1","Bozuk para yok.",["Bozuk param yok.","Bende bozuk para yok.","Bozuğum yok.","Bozukluk yok."]],
  ["t05.pc1","Domates ne kadar",["Domatesler ne kadar","Domatesler kaç lira","Bu domates ne kadar","Bu domatesler ne kadar","Domatesin kilosu ne kadar","Domatesin kilosu kaç lira","Bir kilo domates ne kadar","Bir kilo domates kaç lira","Domatesin fiyatı ne kadar"]],
  ["t05.pc1","peynir",["Bu peynir","Bu beyaz peynir"]],
  ["t05.pc1","zeytin",["Bu zeytin"]],
  ["t05.pc1","Pahalı",["O çok pahalı","Çok fazla","Bu çok fazla","Hayır, çok pahalı","Olmaz, çok pahalı","Domates çok pahalı","Peynir çok pahalı"]],
  ["t05.pc1","İndirim var mı",["İndirim yok mu","İndirim yapar mısınız","İndirim yapıyor musunuz","Biraz indirim yapar mısınız","Biraz indirim var mı","İndirim, lütfen"]],
  ["t05.pc1","Yarım kilo peynir, lütfen",["Lütfen yarım kilo peynir","Yarım kilo beyaz peynir","Lütfen yarım kilo beyaz peynir","Yarım kilo peynir istiyorum","Yarım kilo peynir alabilir miyim","Yarım kilo peynir verir misiniz","Bana yarım kilo peynir, lütfen"]],
  ["t05.pc1","Hepsi ne kadar",["Hepsi kaç lira","Hepsi kaç para","Toplam kaç para","Toplamı ne kadar","Hepsi birlikte ne kadar","Hepsi toplam ne kadar"]],
  ["t05.r","Binada beş kat var.",["Bina beş katlı."]],
  ["t05.r","Son sayfa nerede?",["Sonuncu sayfa nerede?"]],
  ["t05.r","Banka birinci sokakta.",["Banka ilk sokakta."]],
  ["t05.r","Asansör yok, daire altıncı katta.",["Asansör yok ama daire altıncı katta.","Asansör yok, daire ise altıncı katta."]],
  ["t05.big","Yedinci katta dört oda ve iki büyük dolap var.",["Yedinci katta dört oda ve iki tane büyük dolap var.","Yedinci katta dört tane oda ve iki tane büyük dolap var.","Yedinci katta dört oda var ve iki büyük dolap var."]],
  ["t05.big","Bu eski lamba bin beş yüz lira, çok pahalı!",["Bu eski lamba bin beş yüz lira, bu çok pahalı!","Bu eski lambanın fiyatı bin beş yüz lira, çok pahalı!"]],
  ["t05.big","İki şişe su ve yarım kilo peynir, lütfen, toplam ne kadar?",["İki şişe su ve yarım kilo peynir, lütfen, toplam kaç lira?","İki şişe su ve yarım kilo peynir, lütfen, hepsi ne kadar?","İki şişe su ve yarım kilo peynir, lütfen, hepsi kaç lira?","Lütfen iki şişe su ve yarım kilo peynir, toplam ne kadar?","Lütfen iki şişe su ve yarım kilo peynir, hepsi ne kadar?"]],
  ["t05.big","Binada asansör yok ama daire altıncı katta.",["Binada asansör yok ve daire altıncı katta.","Binada asansör yok, daire ise altıncı katta."]],
  ["t05.big","Üçüncü sınıfta kaç öğrenci var? Yirmi sekiz.",["Üçüncü sınıfta kaç öğrenci var? Yirmi sekiz öğrenci.","Üçüncü sınıfta kaç öğrenci var? Yirmi sekiz öğrenci var."]],
  ["t05.big","İkinci sokakta küçük bir kafe var, kahve orada altmış lira.",["İkinci sokakta küçük bir kafe var ve orada kahve altmış lira.","İkinci sokakta küçük bir kafe var ve kahve orada altmış lira."]],
  ["t05.big","Bu kaçıncı ders? On birinci ders.",["Bu kaçıncı ders? On birinci.","Bu kaçıncı ders? Bu on birinci ders."]],
  ["t05.iph2","Bu bahçeli bir ev.",["Burası bahçeli bir ev."]],
  ["t05.pc2","üçüncü katta",["Üçüncü kattalar","Onlar üçüncü katta"]],
  ["t05.pc2","birinci katta",["ilk katta","Odam birinci katta","Saniye Hanım'ın odası birinci katta"]],
  ["t05.pc2","çay",["Bu çay","iki tane çay","iki bardak çay var"]],
  ["t05.pc2","Asansör var mı",["Burada asansör var mı","Bu binada asansör var mı","Bu evde asansör var mı","Pansiyonda asansör var mı","Asansör yok mu","Affedersiniz, asansör var mı"]],
  ["t05.pc2","Maalesef yok",["Hayır, maalesef yok","Hayır, maalesef asansör yok","Burada asansör yok","Maalesef burada asansör yok","Binada asansör yok","Maalesef binada asansör yok","Evde asansör yok","Asansörümüz yok","Maalesef asansörümüz yok"]],
  ["t05.pc2","Oda kaçıncı katta",["Kaçıncı katta","Odam kaçıncı katta","Odamız kaçıncı katta","Oda hangi katta","Odam hangi katta","Odamız hangi katta"]],
  ["диалог Диалог: Нермин и фрукты","Merhaba. Elma kaç lira",["Merhaba. Elmalar kaç lira","Merhaba. Elmalar ne kadar","İyi günler. Elmalar kaç lira","İyi günler. Elmalar ne kadar","Merhaba. Elmanın kilosu kaç lira","Merhaba. Elmanın kilosu ne kadar","İyi günler. Elmanın kilosu kaç lira","İyi günler. Elmanın kilosu ne kadar","Merhaba. Bir kilo elma kaç lira","Merhaba. Bir kilo elma ne kadar","Merhaba. Elma kaç para","Merhaba. Elmalar kaç para","Merhaba. Bu elma ne kadar","Merhaba. Bu elmalar ne kadar"]],
  ["диалог Диалог: Нермин и фрукты","Bir buçuk kilo elma, lütfen",["Bir buçuk kilo, lütfen","Bir buçuk kilo elma istiyorum","Bir buçuk kilo elma istiyorum, lütfen","Bir buçuk kilo elma alabilir miyim","Bir buçuk kilo elma verir misiniz","Tamam, bir buçuk kilo elma, lütfen","Bana bir buçuk kilo elma, lütfen"]],
  ["диалог Диалог: Нермин и фрукты","Yarım kilo peynir, lütfen. Toplam ne kadar",["Yarım kilo peynir, lütfen. Hepsi ne kadar","Yarım kilo peynir, lütfen. Hepsi kaç lira","Yarım kilo peynir, lütfen. Toplam kaç para","Yarım kilo peynir, lütfen. Ne kadar toplam","Lütfen yarım kilo peynir. Toplam ne kadar","Lütfen yarım kilo peynir. Toplam kaç lira","Lütfen yarım kilo peynir. Hepsi ne kadar","Yarım kilo beyaz peynir, lütfen. Toplam ne kadar","Yarım kilo peynir istiyorum. Toplam ne kadar","Yarım kilo peynir istiyorum. Hepsi ne kadar"]],
  ["диалог Диалог: Нермин и фрукты","Çok pahalı! İndirim var mı",["Bu çok pahalı! İndirim var mı","Bu çok pahalı! Bir indirim var mı","Çok pahalı! İndirim yok mu","Çok pahalı! Biraz indirim var mı","Çok pahalı! İndirim yapar mısınız","Çok pahalı! Biraz indirim yapar mısınız","Çok pahalı! İndirim yapıyor musunuz"]],
  ["t06.iph0","Sen kimsin?",["Kimsin sen?"]],
  ["t06.iph0","Ayla ev hanımı.",["Ayla ev kadını."]],
  ["t06.iph0","Patron şimdi ofiste.",["Müdür şimdi ofiste.","Patron şu anda ofiste.","Patron şu an ofiste."]],
  ["t06.pc0","Aşçı",["Bu aşçı","Kemal Bey aşçı"]],
  ["t06.pc0","Dört kişiyiz",["Dört kişi","Dört","Toplam dört kişiyiz"]],
  ["t06.pc0","Öğretmenim",["Nermin öğretmenim","Nermin öğretmen","Hocam"]],
  ["t06.raz","Ben doktorum, sen de mühendissin.",["Ben doktorum, sen mühendissin.","Ben doktorum, sen ise mühendissin.","Ben doktorum ama sen mühendissin."]],
  ["t06.n","Murat evli değil, bekâr.",["Murat evli değil, bekar.","Murat evli değil, o bekâr.","Murat evli değil, o bekar."]],
  ["t06.n","Onlar meşgul değil.",["Onlar yoğun değil.","Onlar yoğun değiller."]],
  ["t06.sit","Kızgın mısın",["Elif, kızgın mısın","Kızgın mısın, Elif","Elif, sinirli misin","Bana kızgın mısın","Öfkeli misin","Kızdın mı","Bana kızdın mı","Kızıyor musun"]],
  ["t06.sit","Yorgun musun",["Murat, yorgun musun","Yorgun musun, Murat","Çok yorgun musun","Yoruldun mu","Murat, yoruldun mu"]],
  ["t06.sit","Çok yoğunum",["Bugün çok yoğunum","Bugün çok meşgulüm","Yoğunum","Meşgulüm","Çok işim var","Bugün çok işim var","İşim çok","Maalesef çok yoğunum","Maalesef çok meşgulüm","Maalesef çok işim var","Çünkü çok yoğunum","Çünkü çok işim var","Müsait değilim","Maalesef müsait değilim","Bugün müsait değilim"]],
  ["t06.sit","Tokum",["Hayır, tokum","Artık tokum","Teşekkürler, tokum","Tokum, teşekkürler","Hayır, teşekkürler, tokum","Aç değilim","Teşekkürler, aç değilim","Doydum","Teşekkürler, doydum","Karnım tok","Elinize sağlık, tokum"]],
  ["t06.sit","Aç mısınız",["Ayşe Hanım, aç mısınız","Aç mısınız, Ayşe Hanım","Karnınız aç mı","Acıktınız mı"]],
  ["t06.sit","Hazır mısınız",["Hepiniz hazır mısınız","Herkes hazır mı","Misafirler hazır mı","Artık hazır mısınız"]],
  ["t06.sit","Hayır, hasta değilim, yorgunum",["Hayır, sadece yorgunum","Hayır, hasta değilim, sadece yorgunum","Hasta değilim, sadece yorgunum","Hayır, hasta değilim ama yorgunum","Hasta değilim ama yorgunum","Hayır, hasta değilim, çok yorgunum","Hayır, hasta değilim, biraz yorgunum","Hayır, çok yorgunum","Hayır, biraz yorgunum","Hayır, iyiyim ama yorgunum","Hayır, iyiyim, sadece yorgunum","İyiyim ama yorgunum"]],
  ["t06.m","Yorgun musun?",["Yoruldun mu?"]],
  ["t06.m","Meşgul müsün?",["Yoğun musun?"]],
  ["t06.q","Hayır, hasta değil.",["Hayır, o hasta değil."]],
  ["t06.iph1","Siz yarın müsait misiniz?",["Yarın boş musunuz?","Yarın vaktiniz var mı?","Yarın zamanınız var mı?"]],
  ["t06.iph1","Elif bugün çok sinirli.",["Elif bugün çok gergin."]],
  ["t06.iph1","Uykum var.",["Uyumak istiyorum."]],
  ["t06.pc1","Tokum",["Doydum","Artık doydum","Çok tokum","Teşekkürler, tokum","Karnım tok"]],
  ["t06.pc1","Mutluyum",["Bugün mutluyum","Bugün çok mutluyum","Şimdi mutluyum","Şimdi çok mutluyum","Artık mutluyum"]],
  ["t06.pc1","Sen de açsın",["Murat, sen de açsın","Sen de açsın, Murat"]],
  ["t06.pc1","Aç değilim",["Hiç aç değilim","Aç değilim, tokum","Hayır, aç değilim, tokum"]],
  ["t06.pc1","çorba",["Bu çorba","Çorba var"]],
  ["t06.pc1","Yorgun musun",["Yorgun musun, Ali","Yorgun değil misin","Ali, yorgun değil misin","Yoruldun mu","Ali, yoruldun mu"]],
  ["t06.d","Ayşe nasıl biri?",["Ayşe nasıl bir insan?"]],
  ["t06.d","Murat uzun boylu.",["Murat'ın boyu uzun.","Murat uzun."]],
  ["t06.d","Ali kibar biri.",["Ali nazik biri.","Ali nazik bir insan."]],
  ["t06.d","Elif uzun saçlı, esmer.",["Elif uzun saçlı ve esmer.","Elif'in saçları uzun, o esmer.","Elif'in saçları uzun, esmer.","Elif uzun saçlı, o esmer."]],
  ["t06.d","Kedi hem tembel hem komik.",["Kedi hem tembel hem de komik."]],
  ["t06.d","Murat şişman değil, zayıf.",["Murat şişman değil, o zayıf."]],
  ["t06.d","Komşu sessiz bir insan.",["Komşu sakin bir insan.","Komşu sakin biri."]],
  ["t06.kto","Hasan",["Kaptan Hasan","Hasan kaptan","Hasan dede","Dede"]],
  ["t06.kto","Mehmet Bey",["Bakkal Mehmet","Bakkal Mehmet Bey"]],
  ["t06.kto","Derya",["Derya Hanım"]],
  ["t06.kto","Pamuk",["Kedi","Kedi Pamuk"]],
  ["t06.kto","Nermin",["Nermin öğretmen","Anneanne"]],
  ["t06.kto","Murat",["Murat abi"]],
  ["t06.big","Ben mühendis değilim, gazeteciyim, Elif de avukat.",["Ben mühendis değilim, gazeteciyim, Elif avukat.","Ben mühendis değilim, gazeteciyim, Elif ise avukat.","Ben mühendis değil, gazeteciyim, Elif avukat.","Ben mühendis değil, gazeteciyim, Elif ise avukat."]],
  ["t06.big","Yorgun musunuz? Hayır, yorgun değiliz ama çok açız.",["Yoruldunuz mu? Hayır, yorulmadık ama çok açız."]],
  ["t06.big","Komşu kısa boylu, sarışın ve çok neşeli bir insan.",["Komşu kısa boylu, sarışın ve çok neşeli biri.","Komşu kısa boylu, sarışın, çok neşeli bir insan.","Komşu kısa boylu, sarışın, çok neşeli biri."]],
  ["t06.big","Sen tembel değilsin, biraz yorgunsun.",["Sen tembel değilsin, sadece biraz yorgunsun.","Sen tembel değilsin, biraz yoruldun."]],
  ["t06.big","Genç ve çalışkanız ama bugün hazır değiliz.",["Genciz ve çalışkanız ama bugün hazır değiliz."]],
  ["t06.big","Hem uzun boylu hem uzun saçlı, o kim?",["Hem uzun boylu hem uzun saçlı, kim o?","Hem uzun boylu hem de uzun saçlı, kim o?","Hem uzun boylu hem uzun saçlı, kim bu?","Hem uzun boylu hem de uzun saçlı, kim bu?"]],
  ["t06.iph2","Murat hem akıllı hem de yakışıklı.",["Murat hem zeki hem de yakışıklı.","Murat hem zeki hem yakışıklı."]],
  ["t06.iph2","Murat uzun boylu, Mehmet Bey kısa boylu.",["Murat uzun, Mehmet Bey kısa.","Murat uzun boylu, Mehmet Bey de kısa boylu.","Murat uzun boylu, Mehmet Bey ise kısa boylu.","Murat uzun boylu ama Mehmet Bey kısa boylu."]],
  ["t06.iph2","Derya kızıl saçlı.",["Derya'nın saçları kızıl.","Derya'nın saçı kızıl.","Derya'nın kızıl saçları var."]],
  ["t06.pc2","kızıl saçlı",["O kızıl saçlı"]],
  ["t06.pc2","uzun saçlı",["O uzun saçlı"]],
  ["t06.pc2","Ben yaşlı değilim",["Ben gencim","Hayır, ben gencim","Ben yaşlı değilim, gencim","Hayır, ben yaşlı değilim, gencim","Ben yaşlı değilim, dincim","Ben hâlâ gencim"]],
  ["t06.pc2","Ben geveze değilim",["Ben konuşkanım","Ben geveze değilim, konuşkanım","Hayır, ben geveze değilim, konuşkanım"]],
  ["t06.pc2","yaramaz",["O yaramaz","O çok yaramaz","Yaramaz bir çocuk","Ali yaramaz bir çocuk","Ali çok yaramaz bir çocuk"]],
  ["t06.pc2","tembel",["O tembel","O çok tembel","Tembel kedi","Kedi tembel","Kedi çok tembel"]],
  ["диалог Диалог: анкета гостьи","Hoş bulduk! Adım Derya",["Teşekkür ederim! Adım Derya","Teşekkür ederim! Benim adım Derya","Teşekkürler! Ben Derya","Teşekkür ederim! Ben Derya","Sağ olun! Adım Derya","Sağ olun! Benim adım Derya","Sağ olun! Ben Derya","Hoş bulduk, teşekkürler! Adım Derya","Hoş bulduk, teşekkürler! Benim adım Derya","Hoş bulduk, teşekkürler! Ben Derya","Teşekkürler, hoş bulduk! Adım Derya","Teşekkürler, hoş bulduk! Benim adım Derya","Teşekkürler! İsmim Derya","Hoş bulduk! İsmim Derya"]],
  ["диалог Диалог: анкета гостьи","Hemşireyim",["Ben bir hemşireyim","Mesleğim hemşire","Mesleğim hemşirelik","Ben de memnun oldum. Hemşireyim","Ben de memnun oldum. Ben hemşireyim"]],
  ["диалог Диалог: анкета гостьи","Hayır, o aşçı",["Hayır, o bir aşçı","Hayır, o hemşire değil, aşçı","Hayır, hemşire değil, aşçı","Hayır, Kemal Bey hemşire değil, aşçı","Hayır, Kemal bir aşçı","Hayır, Kemal Bey bir aşçı"]],
  ["диалог Диалог: анкета гостьи","Dört kişiyiz. Sınıf arkadaşıyız",["Biz dört kişiyiz. Biz sınıf arkadaşıyız","Dört kişiyiz. Sınıf arkadaşlarıyız","Dört kişiyiz. Biz sınıf arkadaşlarıyız","Biz dört kişiyiz. Sınıf arkadaşlarıyız","Biz dört kişiyiz. Biz sınıf arkadaşlarıyız","Dört kişiyiz. Hepimiz sınıf arkadaşıyız","Dört kişi. Sınıf arkadaşıyız"]],
  ["t07.a","Ben şimdi çalışıyorum.",["Şu an çalışıyorum.","Şu anda çalışıyorum."]],
  ["t07.a","Murat televizyon izliyor.",["Murat televizyon seyrediyor.","Murat televizyona bakıyor."]],
  ["t07.a","Siz çok güzel konuşuyorsunuz.",["Siz çok iyi konuşuyorsunuz."]],
  ["t07.a","Geliyorum, bekle!",["Geliyorum, bekleyin!","Bekle, geliyorum!","Bekleyin, geliyorum!"]],
  ["t07.iph0","Ders çalışıyorum.",["Ders yapıyorum.","Çalışıyorum."]],
  ["t07.iph0","Murat telefonda konuşuyor.",["Murat telefonla konuşuyor."]],
  ["t07.iph0","Biz kahve içiyoruz ve sohbet ediyoruz.",["Biz kahve içiyor ve sohbet ediyoruz.","Biz kahve içip sohbet ediyoruz.","Biz kahve içiyoruz, sohbet ediyoruz."]],
  ["t07.iph0","Ben Moskova'da yaşıyorum.",["Ben Moskova'da oturuyorum."]],
  ["t07.iph0","Çocuklar televizyon seyrediyor.",["Çocuklar televizyon seyrediyorlar.","Çocuklar televizyon izliyorlar.","Çocuklar televizyona bakıyor.","Çocuklar televizyona bakıyorlar."]],
  ["t07.s0","Ayşe telefonda konuşuyor.",["Ayşe telefonla konuşuyor."]],
  ["t07.s0","Murat İstanbul'da yaşıyor ve kitap yazıyor.",["Murat İstanbul'da oturuyor ve kitap yazıyor.","Murat İstanbul'da yaşıyor, kitap yazıyor."]],
  ["t07.s0","Ali ders çalışıyor, Pamuk uyuyor.",["Ali ödev yapıyor, Pamuk uyuyor.","Ali ödevini yapıyor, Pamuk uyuyor.","Ali ders çalışıyor, Pamuk da uyuyor."]],
  ["t07.s0","Misafirler salonda bekliyor.",["Misafirler oturma odasında bekliyor.","Misafirler oturma odasında bekliyorlar."]],
  ["t07.s0","Kahve içiyoruz ve sohbet ediyoruz.",["Kahve içiyor ve sohbet ediyoruz.","Kahve içip sohbet ediyoruz.","Kahve içiyoruz, sohbet ediyoruz."]],
  ["t07.n","Biz televizyon izlemiyoruz.",["Biz televizyon seyretmiyoruz."]],
  ["t07.n","Onlar gelmiyor.",["Onlar gelmeyecek.","Onlar gelmeyecekler."]],
  ["t07.iph1","Bu akşam ne yapıyorsun?",["Ne yapıyorsun bu akşam?"]],
  ["t07.iph1","Murat akşamları dolaşıyor.",["Akşamları Murat dolaşıyor.","Murat akşamları geziyor.","Murat akşamları yürüyor.","Murat akşamları yürüyüş yapıyor."]],
  ["t07.iph1","Elif hiçbir zaman kahvaltı etmiyor.",["Elif hiçbir zaman kahvaltı yapmıyor.","Elif hiç kahvaltı etmiyor.","Elif hiç kahvaltı yapmıyor.","Elif asla kahvaltı etmiyor.","Elif asla kahvaltı yapmıyor."]],
  ["t07.iph1","Arada sırada film izliyoruz.",["Arada sırada film seyrediyoruz.","Ara sıra film izliyoruz.","Zaman zaman film izliyoruz."]],
  ["t07.iph1","Sabahları bol bol su içiyorum.",["Sabahları çok su içiyorum."]],
  ["t07.q","Elif geliyor mu?",["Elif gelecek mi?"]],
  ["t07.q","Sabah kahvaltı ediyor musunuz?",["Sabahları kahvaltı yapıyor musunuz?"]],
  ["t07.q","Neden gülüyorsun?",["Niye gülüyorsun?","Niçin gülüyorsun?"]],
  ["t07.s1","Her sabah parkta koşuyorum.",["Parkta her sabah koşuyorum."]],
  ["t07.s1","Ali sabahları süt içmiyor.",["Sabahları Ali süt içmiyor.","Ali sabah süt içmiyor."]],
  ["t07.s1","Neden gülüyorsun?",["Niye gülüyorsun?","Niçin gülüyorsun?"]],
  ["t07.s1","Aslında kahve sevmiyorum.",["Aslında kahveden hoşlanmıyorum.","Ben kahve sevmiyorum aslında.","Kahveyi aslında sevmiyorum."]],
  ["t07.s1","Zaten biliyorum!",["Bunu zaten biliyorum!"]],
  ["t07.s1","Hiçbir zaman kahvaltı etmiyor musun?",["Hiçbir zaman kahvaltı yapmıyor musun?","Hiç kahvaltı etmiyor musun?","Hiç kahvaltı yapmıyor musun?"]],
  ["t07.s1","Akşamları film izliyoruz.",["Akşamları film seyrediyoruz."]],
  ["t07.s1","Murat çok çalışıyor, hatta gece uyumuyor.",["Murat çok çalışıyor, hatta gece bile uyumuyor.","Murat çok çalışıyor, hatta geceleri uyumuyor.","Murat çok çalışıyor, hatta geceleri bile uyumuyor.","Murat çok çalışıyor, gece bile uyumuyor.","Murat çok çalışıyor, geceleri bile uyumuyor."]],
  ["t07.i","Arkadaşlarla film izliyoruz.",["Arkadaşlarla film seyrediyoruz.","Arkadaşlarımla film izliyoruz.","Arkadaşlarımızla film izliyoruz.","Filmi arkadaşlarla izliyoruz."]],
  ["t07.i","Ben Elif'le çalışıyorum.",["Ben Elif'le birlikte çalışıyorum.","Ben Elif'le beraber çalışıyorum."]],
  ["t07.i","Murat arabayla geliyor.",["Murat arabayla gidiyor.","Murat araba ile gidiyor."]],
  ["t07.i","Önce duş alıyorum, sonra kahvaltı ediyorum.",["Önce duş yapıyorum, sonra kahvaltı ediyorum.","Önce duş yapıyorum, sonra kahvaltı yapıyorum.","İlk önce duş alıyorum, sonra kahvaltı ediyorum.","İlk önce duş alıyorum, sonra kahvaltı yapıyorum."]],
  ["t07.i","Akşam yemek pişiriyoruz.",["Akşam yemek hazırlıyoruz."]],
  ["t07.i","Ayşe genellikle evde çalışıyor.",["Ayşe genelde evde çalışıyor."]],
  ["t07.iph2","Sabah erken uyanıyorum.",["Sabahları erken uyanıyorum."]],
  ["t07.iph2","Ayşe kahvaltı hazırlıyor.",["Ayşe kahvaltıyı hazırlıyor."]],
  ["t07.iph2","Elif her zaman geç yatıyor.",["Elif hep geç yatıyor.","Elif daima geç yatıyor."]],
  ["t07.s2","Pansiyonda her gün temizlik yapıyoruz.",["Her gün pansiyonda temizlik yapıyoruz.","Pansiyonu her gün temizliyoruz.","Her gün pansiyonu temizliyoruz."]],
  ["t07.s2","Annem kahvaltı hazırlıyor, Ali hazırlanıyor.",["Anne kahvaltı hazırlıyor, Ali hazırlanıyor.","Annem kahvaltıyı hazırlıyor, Ali hazırlanıyor.","Annem kahvaltı hazırlıyor, Ali de hazırlanıyor."]],
  ["t07.s2","Hasan Bey bulaşık yıkıyor.",["Hasan Bey bulaşıkları yıkıyor.","Hasan Bey bulaşığı yıkıyor."]],
  ["t07.s2","Bazen parkta yürüyorum.",["Bazen parkta dolaşıyorum.","Bazen parkta yürüyüş yapıyorum."]],
  ["t07.s2","Önce alışveriş yapıyoruz, sonra yemek pişiriyoruz.",["Önce alışverişe gidiyoruz, sonra yemek pişiriyoruz.","Önce alışverişe gidiyoruz, sonra yemek yapıyoruz.","Önce alışverişe çıkıyoruz, sonra yemek pişiriyoruz.","Önce alışverişe çıkıyoruz, sonra yemek yapıyoruz.","Önce alışveriş yapıyoruz, sonra yemek hazırlıyoruz."]],
  ["t07.s2","Akşam çok yoruluyorum.",["Akşama doğru çok yoruluyorum."]],
  ["t07.s2","Elif her zaman geç yatıyor.",["Elif hep geç yatıyor.","Elif daima geç yatıyor."]],
  ["t07.s2","Hayat çok güzel!",["Hayat güzel!","Hayat harika!"]],
  ["t07.big","Her sabah erken kalkıyorum, duş alıyorum ve kahvaltı ediyorum.",["Her sabah erken kalkıyor, duş alıyor ve kahvaltı ediyorum.","Her sabah erken kalkıyor, duş alıyor ve kahvaltı yapıyorum.","Her sabah erken kalkıyorum, duş yapıyorum ve kahvaltı ediyorum.","Her sabah erken kalkıyorum, duş yapıyorum ve kahvaltı yapıyorum.","Her sabah erken kalkıyorum, duş alıyorum, kahvaltı ediyorum.","Her sabah erken kalkıyorum, duş alıyorum, kahvaltı yapıyorum."]],
  ["t07.big","Bugün çalışmıyoruz, evde film izliyor ve çay içiyoruz.",["Bugün çalışmıyoruz, evde film izliyoruz, çay içiyoruz.","Bugün çalışmıyoruz, evde film izleyip çay içiyoruz.","Bugün çalışmıyoruz, evde film seyrediyoruz ve çay içiyoruz.","Bugün çalışmıyoruz, evde film seyrediyor ve çay içiyoruz."]],
  ["t07.big","Neden uyumuyorsun? Çünkü kitap okuyorum.",["Niye uyumuyorsun? Çünkü kitap okuyorum.","Niçin uyumuyorsun? Çünkü kitap okuyorum."]],
  ["t07.big","Elif'le konuşmuyor musun? Hayır, Murat'la konuşuyorum.",["Elif ile konuşmuyor musun? Hayır, Murat ile konuşuyorum."]],
  ["t07.big","Akşam genellikle yemek pişirmiyorum, lokantada yiyorum.",["Akşamları genellikle yemek pişirmiyorum, lokantada yiyorum.","Akşamları genellikle yemek yapmıyorum, lokantada yiyorum.","Akşam genellikle yemek pişirmiyorum, restoranda yiyorum.","Akşam genellikle yemek yapmıyorum, restoranda yiyorum.","Akşamları genellikle yemek pişirmiyorum, restoranda yiyorum.","Akşamları genellikle yemek yapmıyorum, restoranda yiyorum."]],
  ["t07.big","Çocuklar okulda ne yapıyor? Müzik dinliyor ve dans ediyorlar.",["Çocuklar okulda ne yapıyorlar? Müzik dinliyorlar ve dans ediyorlar.","Çocuklar okulda ne yapıyor? Müzik dinliyorlar, dans ediyorlar.","Okulda çocuklar ne yapıyor? Müzik dinliyor ve dans ediyorlar.","Okulda çocuklar ne yapıyor? Müzik dinliyorlar ve dans ediyorlar."]],
  ["t07.big","Hiç televizyon izlemiyorlar ama her gün spor yapıyorlar.",["Hiç televizyon seyretmiyorlar ama her gün spor yapıyorlar."]],
  ["t08.a","Biz pazara gidiyoruz.",["Biz çarşıya gidiyoruz."]],
  ["t08.a","Turistler otobüse biniyor.",["Turistler otobüse biniyorlar."]],
  ["t08.a","Buraya geliyor musunuz?",["Buraya mı geliyorsunuz?"]],
  ["t08.iph0","Çocuklar okula gidiyor.",["Çocuklar okula gidiyorlar."]],
  ["t08.iph0","Murat her sabah işe gidiyor.",["Her sabah Murat işe gidiyor."]],
  ["t08.iph0","Biz şimdi dışarı çıkıyoruz.",["Biz şimdi dışarıya çıkıyoruz.","Biz şimdi sokağa çıkıyoruz."]],
  ["t08.s0","Yarın sahile gidiyoruz.",["Yarın deniz kıyısına gidiyoruz.","Yarın denizin kenarına gidiyoruz."]],
  ["t08.s0","Ali okula girmiyor, kapıda bekliyor.",["Ali okula girmiyor, o kapıda bekliyor.","Ali okula girmiyor, kapının önünde bekliyor."]],
  ["t08.s0","Akşam eve otobüsle dönüyorum.",["Akşam eve otobüs ile dönüyorum.","Akşam otobüs ile eve dönüyorum."]],
  ["t08.s0","Hastaneye gidiyorum, arkadaşım orada.",["Hastaneye gidiyorum, orada arkadaşım var."]],
  ["t08.s0","Antalya'ya gidiyoruz, deniz çok güzel!",["Antalya'ya gidiyoruz, orada deniz çok güzel!","Antalya'ya gidiyoruz, deniz orada çok güzel!","Antalya'ya gidiyoruz, orada deniz harika!","Antalya'ya gidiyoruz, oranın denizi çok güzel!"]],
  ["t08.s0","Bu akşam dışarı çıkıyoruz.",["Bu akşam gezmeye gidiyoruz.","Bu akşam gezmeye çıkıyoruz.","Bu akşam yürüyüşe çıkıyoruz.","Bu akşam yürüyüşe gidiyoruz."]],
  ["t08.b","Nereden geliyorsunuz?",["Nereden geldiniz?"]],
  ["t08.b","Elif metrodan iniyor.",["Elif metrodan çıkıyor."]],
  ["t08.b","Marketten süt alıyorum.",["Bakkaldan süt alıyorum.","Süt marketten alıyorum.","Marketten süt satın alıyorum."]],
  ["t08.b","Evden işe kadar yürüyorum.",["Evden işe yürüyerek gidiyorum.","Evden işe kadar yürüyerek gidiyorum."]],
  ["t08.iph1","Kiminle geliyorsun?",["Kiminle gidiyorsun?","Kimle geliyorsun?","Kimle gidiyorsun?"]],
  ["t08.iph1","Ben seninle geliyorum.",["Ben seninle gidiyorum."]],
  ["t08.iph1","Elif bisikletle geliyor.",["Elif bisikletle gidiyor.","Elif bisiklete biniyor.","Elif bisiklet sürüyor."]],
  ["t08.iph1","Otobüs Bursa'ya varıyor.",["Otobüs Bursa'ya geliyor.","Otobüs Bursa'ya ulaşıyor."]],
  ["t08.s1","Uçak havalimanına varıyor.",["Uçak havalimanına geliyor.","Uçak havaalanına geliyor."]],
  ["t08.s1","Köpeklerden korkuyorum.",["Köpekten korkuyorum."]],
  ["t08.s1","Bu filmden hoşlanmıyorum.",["Bu filmi sevmiyorum.","Bu filmi beğenmiyorum.","Bu film hoşuma gitmiyor."]],
  ["t08.g","Anneme telefon ediyorum.",["Annemi arıyorum.","Anneme telefon açıyorum."]],
  ["t08.g","Bize hediye veriyorlar.",["Onlar bize hediye veriyor.","Onlar bize hediye veriyorlar."]],
  ["t08.iph2","Neden bana kızıyorsun?",["Bana neden kızıyorsun?","Niye bana kızıyorsun?","Bana niye kızıyorsun?","Niçin bana kızıyorsun?","Neden bana kızgınsın?","Bana neden kızgınsın?"]],
  ["t08.iph2","Lütfen, oturun!",["Oturun, lütfen!","Buyurun, oturun!"]],
  ["t08.iph2","Onlara e-posta yazıyorum.",["Onlara mail yazıyorum."]],
  ["t08.s2","Sana yalan söylemiyorum.",["Seni kandırmıyorum."]],
  ["t08.s2","Anneme mesaj yazıyorum.",["Anneme mesaj atıyorum."]],
  ["t08.s2","Kimseden borç istemiyorum.",["Kimseden borç para istemiyorum."]],
  ["t08.s2","Hasan Bey bize bir şey anlatıyor.",["Hasan Bey bize bir şeyler anlatıyor."]],
  ["t08.s2","Merak etme, sana yardım ediyoruz!",["Endişelenme, sana yardım ediyoruz!"]],
  ["t08.s2","Boş ver, önemli değil.",["Boş ver, bu önemli değil.","Boş ver, önemi yok.","Takma kafana, önemli değil."]],
  ["t08.s2","Kusura bakmayın, biraz geç geliyorum.",["Affedersiniz, biraz geç geliyorum.","Özür dilerim, biraz geç geliyorum.","Kusura bakmayın, biraz gecikiyorum."]],
  ["t08.big","Evden erken çıkıyorum, metroya biniyorum ve son durakta iniyorum.",["Evden erken çıkıyorum, metroya biniyorum, son durakta iniyorum.","Evden erken çıkıyor, metroya biniyor ve son durakta iniyorum.","Evden erken çıkıyorum, metroya biniyorum ve son istasyonda iniyorum."]],
  ["t08.big","Murat işten eve dönmüyor, arkadaşlarla denize gidiyor.",["Murat işten eve dönmüyor, arkadaşlarıyla denize gidiyor.","Murat işten eve dönmüyor, o arkadaşlarla denize gidiyor.","Murat işten eve dönmüyor, o arkadaşlarıyla denize gidiyor.","Murat işten eve dönmüyor, denize arkadaşlarla gidiyor."]],
  ["t08.big","Sana bir şey soruyorum, neden bana bakmıyorsun?",["Sana bir şey soruyorum, bana neden bakmıyorsun?","Sana bir şey soruyorum, niye bana bakmıyorsun?","Sana bir şey soruyorum, bana niye bakmıyorsun?"]],
  ["t08.big","Havalimanından şehre kadar taksiyle gidiyoruz, çünkü otobüs yok.",["Havaalanından şehre kadar taksiyle gidiyoruz, çünkü otobüs yok.","Havalimanından şehre taksiyle gidiyoruz, çünkü otobüs yok.","Havaalanından şehre taksiyle gidiyoruz, çünkü otobüs yok.","Havalimanından şehre kadar taksi ile gidiyoruz, çünkü otobüs yok."]],
  ["t08.big","Elif köpeklerden korkuyor, bu parka hiç gelmiyor.",["Elif köpeklerden korkuyor, o bu parka hiç gelmiyor.","Elif köpeklerden korkuyor, bu parka hiçbir zaman gelmiyor.","Elif köpeklerden korkuyor, hiçbir zaman bu parka gelmiyor.","Elif köpeklerden korkuyor, bu parka asla gelmiyor."]],
  ["t08.big","Marketten ekmek alıyorum, sonra anneme telefon ediyorum.",["Marketten ekmek alıyorum, sonra annemi arıyorum.","Marketten ekmek alıyorum, sonra anneme telefon açıyorum.","Bakkaldan ekmek alıyorum, sonra anneme telefon ediyorum.","Bakkaldan ekmek alıyorum, sonra annemi arıyorum."]],
  ["t08.big","Yarın İzmir'den İstanbul'a trenle mi dönüyorsunuz?",["Yarın İzmir'den İstanbul'a tren ile mi dönüyorsunuz?","Yarın trenle mi İzmir'den İstanbul'a dönüyorsunuz?"]],
  ["диалог Диалог: в автобусе","Havalimanından geliyorum. Sen nereye gidiyorsun",["Havaalanından geliyorum. Sen nereye gidiyorsun","Havaalanından geliyorum. Ya sen","Havaalanından geliyorum. Ya sen nereye gidiyorsun","Ben havalimanından geliyorum. Sen nereye gidiyorsun","Ben havaalanından geliyorum. Sen nereye gidiyorsun","Ben havalimanından geliyorum. Ya sen","Ben havaalanından geliyorum. Ya sen","Havalimanından geliyorum. Peki sen nereye gidiyorsun","Havaalanından geliyorum. Peki sen nereye gidiyorsun","Havalimanından geliyorum. Peki sen","Havaalanından geliyorum. Peki sen","Havalimanından geliyorum. Nereye gidiyorsun","Havaalanından geliyorum. Nereye gidiyorsun","Havalimanından geliyorum. Sen nereye","Havaalanından geliyorum. Sen nereye","Merhaba! Havalimanından geliyorum. Sen nereye gidiyorsun","Merhaba! Havaalanından geliyorum. Sen nereye gidiyorsun"]],
  ["диалог Диалог: в автобусе","Genellikle metroyla gidiyorum",["Genellikle metro ile gidiyorum","Genelde metroyla gidiyorum","Ben genelde metroyla gidiyorum","Genellikle metroya biniyorum","Ben genellikle metroya biniyorum","Genelde metroya biniyorum","Ben genelde metroya biniyorum","Genellikle metroyu kullanıyorum","Ben genellikle metroyu kullanıyorum"]],
  ["диалог Диалог: в автобусе","Son durakta iniyorum",["En son durakta iniyorum","Ben en son durakta iniyorum"]],
  ["t09.a","Elif Türkçe öğrenmek istiyor.",["Elif Türkçeyi öğrenmek istiyor.","Elif Türkçe çalışmak istiyor."]],
  ["t09.a","Bir şey yemek istiyor musunuz?",["Bir şeyler yemek istiyor musunuz?","Bir şey yemek ister misiniz?","Bir şeyler yemek ister misiniz?"]],
  ["t09.a","Murat müze gezmek istiyor.",["Murat müzeleri gezmek istiyor.","Murat müzelere gitmek istiyor."]],
  ["t09.a","Bir kahve istiyorum, lütfen.",["Lütfen bir kahve istiyorum."]],
  ["t09.a","Tatilde seyahat etmek istiyorum.",["Tatilde seyahate çıkmak istiyorum."]],
  ["t09.iph0","Kapadokya'ya gitmek istiyorum.",["Kapadokya'ya seyahat etmek istiyorum."]],
  ["t09.iph0","Ben resim yapmak istiyorum.",["Ben resim çizmek istiyorum."]],
  ["t09.s0","Deniz kenarında oturmak istiyorum.",["Denizin kenarında oturmak istiyorum.","Deniz kıyısında oturmak istiyorum.","Sahilde oturmak istiyorum."]],
  ["t09.s0","Hobin ne?",["Hobin nedir?","Hobilerin ne?","Hobilerin neler?"]],
  ["t09.s0","Hafta sonu gezmek istiyoruz.",["Hafta sonu dolaşmak istiyoruz.","Hafta sonu yürüyüş yapmak istiyoruz."]],
  ["t09.s0","Evde çok sıkılıyorum, dışarı çıkmak istiyorum.",["Evde çok sıkılıyorum, dışarıya çıkmak istiyorum.","Evde çok sıkılıyorum, sokağa çıkmak istiyorum.","Evde canım çok sıkılıyor, dışarı çıkmak istiyorum."]],
  ["t09.s0","Çay tercih ediyorum.",["Çay tercih ederim.","Çayı tercih ederim."]],
  ["t09.s0","Ali bilgisayar oyunu oynamak istiyor.",["Ali bilgisayar oyunları oynamak istiyor.","Ali bilgisayarda oyun oynamak istiyor.","Ali bilgisayarda oynamak istiyor."]],
  ["t09.s0","İki bilet almak istiyorum.",["İki tane bilet almak istiyorum.","İki bilet satın almak istiyorum."]],
  ["t09.m","Bu ayakkabı kaç numara?",["Bu ayakkabılar kaç numara?","Bu ayakkabının numarası kaç?","Bu ayakkabının numarası ne?"]],
  ["t09.m","Hangi renk istiyorsunuz?",["Hangi rengi istiyorsunuz?","Hangi renk istersiniz?","Ne renk istersiniz?"]],
  ["t09.m","Bana siyah bir pantolon lazım.",["Siyah bir pantolon lazım.","Bana siyah bir pantolon gerek.","Siyah bir pantolona ihtiyacım var."]],
  ["t09.m","Bu ceket bana büyük.",["Bu ceket bana büyük geliyor.","Bu ceket benim için büyük."]],
  ["t09.m","Daha ucuz bir elbise var mı?",["Daha ucuz bir elbiseniz var mı?","Daha uygun bir elbise var mı?"]],
  ["t09.m","Başka renk var mı?",["Başka renkler var mı?","Başka rengi var mı?","Başka renginiz var mı?","Farklı bir renk var mı?"]],
  ["t09.m","Kaç beden giyiyorsunuz?",["Hangi beden giyiyorsunuz?","Hangi bedeni giyiyorsunuz?","Bedeniniz kaç?"]],
  ["t09.m","Bana beyaz bir kazak lazım.",["Beyaz bir kazak lazım.","Bana beyaz bir kazak gerek.","Beyaz bir kazağa ihtiyacım var."]],
  ["t09.m","Elif yeşil bir elbise giyiyor.",["Elif'in üstünde yeşil bir elbise var.","Elif'in üzerinde yeşil bir elbise var."]],
  ["t09.iph1","Kaç beden giyiyorsunuz?",["Kaç numara giyiyorsunuz?","Hangi beden giyiyorsunuz?","Hangi bedeni giyiyorsunuz?","Bedeniniz kaç?"]],
  ["t09.iph1","Başka renk var mı?",["Başka renkler var mı?","Başka rengi var mı?","Başka renginiz var mı?","Farklı bir renk var mı?"]],
  ["t09.s1","Bana yeni bir mont lazım.",["Yeni bir mont lazım.","Bana yeni bir ceket lazım.","Bana yeni bir mont gerek.","Yeni bir monta ihtiyacım var."]],
  ["t09.s1","Diğer şapka daha ucuz.",["Öteki şapka daha ucuz."]],
  ["t09.s1","Kredi kartı geçiyor mu?",["Kart geçiyor mu?","Kart kabul ediyor musunuz?","Kart alıyor musunuz?","Kredi kartı alıyor musunuz?","Kartla ödeyebilir miyim?"]],
  ["t09.s1","Kaç beden giyiyorsunuz?",["Kaç numara giyiyorsunuz?","Hangi beden giyiyorsunuz?","Hangi bedeni giyiyorsunuz?","Bedeniniz kaç?"]],
  ["t09.s1","Başka renk var mı?",["Başka renkler var mı?","Başka renginiz var mı?","Farklı bir renk var mı?"]],
  ["t09.s1","Fiyat uygun, iki tişört alıyorum.",["Fiyat uygun, iki tane tişört alıyorum.","Fiyatı uygun, iki tane tişört alıyorum.","Fiyat iyi, iki tişört alıyorum."]],
  ["t09.s1","Çarşıda herkes pazarlık yapıyor.",["Pazarda herkes pazarlık yapıyor.","Çarşıda herkes pazarlık ediyor.","Pazarda herkes pazarlık ediyor."]],
  ["t09.s1","Buyurun, para üstü.",["Buyurun, para üstünüz.","Buyurun, paranızın üstü.","İşte para üstünüz.","Para üstünüz, buyurun.","Para üstü, buyurun."]],
  ["t09.p","Hadi çay içelim!",["Haydi çay içelim!","Çay içelim!"]],
  ["t09.p","Burada oturalım.",["Buraya oturalım.","Hadi buraya oturalım.","Hadi burada oturalım."]],
  ["t09.p","Akşam birlikte yemek yiyelim.",["Hadi akşam birlikte yemek yiyelim.","Hadi akşam beraber yemek yiyelim.","Akşam yemeğini birlikte yiyelim.","Akşam yemeğini beraber yiyelim."]],
  ["t09.p","Bir taksi alalım mı?",["Taksiye binelim mi?","Taksi tutalım mı?"]],
  ["t09.p","Ben kahve yapayım.",["Kahveyi ben yapayım.","Hadi ben kahve yapayım."]],
  ["t09.p","Yarın müzeye gitmeyelim.",["Hadi yarın müzeye gitmeyelim."]],
  ["t09.p","Ben sana yardım edeyim.",["Hadi ben sana yardım edeyim."]],
  ["t09.p","Parkta yürüyelim mi?",["Parkta dolaşalım mı?","Parkta gezelim mi?","Parkta yürüyüş yapalım mı?"]],
  ["t09.iph2","Hadi, bu akşam sinemaya gidelim!",["Haydi, bu akşam sinemaya gidelim!","Bu akşam sinemaya gidelim!"]],
  ["t09.iph2","Beraber konsere gidelim mi?",["Konsere beraber gidelim mi?","Konsere birlikte gidelim mi?"]],
  ["t09.iph2","Maalesef bu akşam olmaz, başka sefere!",["Maalesef bu akşam olmuyor, başka sefere!","Maalesef bu akşam olmaz, başka zaman!","Maalesef bu akşam olmaz, bir dahaki sefere!","Maalesef bu akşam mümkün değil, başka sefere!"]],
  ["t09.iph2","Öğrenci indirimi var mı?",["Öğrenciler için indirim var mı?","Öğrencilere indirim var mı?"]],
  ["t09.iph2","Peki, haydi gidelim!",["Peki, gidelim!","Tamam, gidelim!","Tamam, hadi gidelim!","Tamam, haydi gidelim!"]],
  ["t09.s2","Hadi dans edelim ve eğlenelim!",["Haydi dans edelim ve eğlenelim!","Dans edelim ve eğlenelim!","Hadi dans edip eğlenelim!"]],
  ["t09.s2","İstersen evde dizi izleyelim.",["İstersen evde dizi seyredelim.","İstiyorsan evde dizi izleyelim.","İstersen hadi evde dizi izleyelim."]],
  ["t09.s2","Komedi mi, yoksa futbol maçı mı? Fark etmez.",["Komedi mi, futbol maçı mı? Fark etmez.","Komedi mi, yoksa futbol maçı mı? Bana fark etmez."]],
  ["t09.s2","Mükemmel! Ben bilet alayım.",["Harika! Ben bilet alayım.","Harika! Biletleri ben alayım.","Çok güzel! Ben bilet alayım.","Çok iyi! Ben bilet alayım."]],
  ["t09.s2","Acaba müze açık mı?",["Müze açık mı acaba?"]],
  ["t09.s2","Maalesef boş zaman yok.",["Maalesef boş vakit yok.","Maalesef boş vaktim yok."]],
  ["t09.s2","Belki yarın, bu akşam çok yorgunum.",["Belki yarın, çünkü bu akşam çok yorgunum.","Belki yarın, bu akşam çok yoruldum."]],
  ["t09.s2","Hadi alışverişe çıkalım!",["Haydi alışverişe çıkalım!","Haydi alışverişe gidelim!","Alışverişe çıkalım!","Alışverişe gidelim!","Hadi alışveriş yapalım!"]],
  ["t09.big","Bana siyah bir pantolon lazım ama bu çok pahalı, daha ucuz var mı?",["Bana siyah bir pantolon lazım ama bu çok pahalı, daha ucuzu var mı?","Bana siyah bir pantolon lazım ama bu çok pahalı, daha ucuz bir pantolon var mı?","Bana siyah bir pantolon lazım ama bu pantolon çok pahalı, daha ucuz var mı?","Siyah bir pantolona ihtiyacım var ama bu çok pahalı, daha ucuz var mı?","Bana siyah bir pantolon lazım ama bunlar çok pahalı, daha ucuz var mı?"]],
  ["t09.big","Hafta sonu evde oturmayalım, birlikte müzeye gidelim!",["Hadi hafta sonu evde oturmayalım, birlikte müzeye gidelim!","Hafta sonu evde oturmayalım, hadi birlikte müzeye gidelim!","Hafta sonu evde oturmayalım, müzeye birlikte gidelim!","Hafta sonu evde oturmayalım, müzeye beraber gidelim!","Hafta sonu evde kalmayalım, birlikte müzeye gidelim!","Hafta sonu evde kalmayalım, beraber müzeye gidelim!"]],
  ["t09.big","Hangi elbise daha güzel, kırmızı mı, mavi mi?",["Hangi elbise daha güzel, kırmızı mı, yoksa mavi mi?","Hangi elbise daha güzel, kırmızı olan mı, mavi olan mı?"]],
  ["t09.big","Ne yemek istiyorsun? Hadi pazardan peynir ve domates alalım!",["Ne yemek istiyorsun? Pazardan peynir ve domates alalım!","Ne yemek istiyorsun? Haydi pazardan peynir ve domates alalım!","Ne yemek istiyorsun? Hadi çarşıdan peynir ve domates alalım!"]],
  ["t09.big","Ben çay yapayım, sonra birlikte parka gidelim.",["Ben çay yapayım, sonra parka birlikte gidelim.","Ben çay yapayım, sonra parka beraber gidelim.","Hadi ben çay yapayım, sonra birlikte parka gidelim.","Hadi ben çay yapayım, sonra beraber parka gidelim.","Ben çay yapayım, sonra da birlikte parka gidelim."]],
  ["диалог Диалог: магазин","Merhaba. Bana beyaz bir gömlek lazım",["İyi günler. Bana beyaz gömlek lazım","İyi günler. Beyaz bir gömlek istiyorum","Merhaba. Beyaz gömlek istiyorum","Merhaba. Bana bir beyaz gömlek lazım","Merhaba. Beyaz bir gömlek lazım","İyi günler. Beyaz bir gömlek lazım","Merhaba. Bana beyaz bir gömlek gerek","Merhaba. Beyaz bir gömleğe ihtiyacım var","İyi günler. Beyaz bir gömleğe ihtiyacım var","Merhaba. Beyaz bir gömlek arıyorum","İyi günler. Beyaz bir gömlek arıyorum","Merhaba. Beyaz bir gömlek almak istiyorum","Hoş bulduk. Bana beyaz bir gömlek lazım","Hoş bulduk. Beyaz bir gömlek istiyorum"]],
  ["диалог Диалог: магазин","Kırk. Başka renk var mı",["40. Başka renk var mı","40 beden. Başka renk var mı","Kırk beden. Başka bir renk var mı","Kırk. Başka rengi var mı","Kırk beden. Başka rengi var mı","Kırk. Başka renkler var mı","Kırk beden. Başka renkler var mı","Kırk. Başka renginiz var mı","Kırk. Farklı bir renk var mı","Kırk giyiyorum. Başka renk var mı","Kırk beden giyiyorum. Başka renk var mı"]],
  ["диалог Диалог: магазин","Mavi çok güzel. Ne kadar",["Mavisi çok güzel. Ne kadar","Mavisi çok güzel. Kaç lira","Mavi olan çok güzel. Ne kadar","Mavi olan çok güzel. Kaç lira","Mavi çok güzel. Bu ne kadar","Mavi çok güzel. O ne kadar","Mavi çok güzel. Fiyatı ne kadar","Mavi çok güzel. Kaç para","Mavi gömlek çok güzel. Fiyatı ne kadar","Mavi gömlek çok güzel. Kaç para","Mavisi çok güzel. Fiyatı ne kadar"]],
  ["диалог Диалог: магазин","Daha ucuz var mı",["Daha ucuzu var mı","Daha ucuz bir şey var mı","Daha ucuz bir tane var mı","Daha ucuz bir gömleğiniz var mı","Daha uygun bir gömlek var mı","Daha uygun var mı","Biraz daha ucuz var mı","Daha ucuz yok mu","Çok pahalı. Daha ucuz var mı"]],
  ["диалог Диалог: планы на вечер","Hiçbir şey yapmak istemiyorum, yorgunum",["Merhaba! Hiçbir şey yapmak istemiyorum, yorgunum","Hiçbir şey yapmak istemiyorum, çok yorgunum","Ben hiçbir şey yapmak istemiyorum, yorgunum","Hiçbir şey yapmak istemiyorum, çünkü ben yorgunum","Bir şey yapmak istemiyorum, ben yorgunum","Hiçbir şey yapmak istemiyorum, yoruldum","Hiçbir şey yapmak istemiyorum, çünkü yoruldum"]],
  ["диалог Диалог: планы на вечер","Maalesef sinemadan hoşlanmıyorum. Konsere gidelim mi",["Maalesef sinema sevmiyorum. Konsere gidelim mi","Maalesef sinemayı sevmiyorum. Konsere gidelim mi","Maalesef ben sinema sevmiyorum. Konsere gidelim mi","Maalesef ben sinemayı sevmiyorum. Konsere gidelim mi","Maalesef sinemadan hoşlanmıyorum. Hadi konsere gidelim","Maalesef sinema sevmiyorum. Hadi konsere gidelim","Maalesef sinemayı sevmiyorum. Hadi konsere gidelim","Maalesef sinemadan hoşlanmıyorum. Peki konsere gidelim mi"]],
  ["диалог Диалог: планы на вечер","Hayır, taksiyle gidelim",["Hayır, taksi ile gidelim","Hayır, hadi taksiyle gidelim","Hayır, haydi taksiyle gidelim","Hayır, hadi taksiye binelim","Hayır, taksi tutalım","Yok, taksiyle gidelim","Hayır, metroyla değil, taksiyle gidelim"]],
  ["t10.a","Kardeşim mühendis.",["Erkek kardeşim mühendis.","Abim mühendis.","Ağabeyim mühendis."]],
  ["t10.a","Senin çantan masada.",["Çantan masanın üstünde."]],
  ["t10.a","Telefonum nerede?",["Cep telefonum nerede?"]],
  ["t10.a","Onun eşi avukat.",["Karısı avukat.","Onun karısı avukat."]],
  ["t10.iph0","Kız kardeşim on yaşında.",["Kardeşim on yaşında.","Kardeşim 10 yaşında.","Kız kardeşim 10 yaşında."]],
  ["t10.iph0","Ağabeyim mühendis.",["Abim mühendis."]],
  ["t10.iph0","Senin telefon numaran kaç?",["Telefon numaran ne?","Telefon numaran nedir?","Numaran kaç?"]],
  ["t10.iph0","Onun mesleği ne?",["Mesleği ne?","Ne iş yapıyor?","O ne iş yapıyor?","Mesleği nedir?","Onun mesleği nedir?"]],
  ["t10.iph0","Kaç yaşındasın?",["Yaşın kaç?"]],
  ["t10.iph0","Onların evi büyük.",["Evleri büyük.","Onların evleri büyük."]],
  ["t10.s0","Babaannem köyde yaşıyor.",["Babaannem köyde oturuyor."]],
  ["t10.s0","Halam öğretmen, teyzem doktor.",["Halam öğretmen, teyzem ise doktor.","Halam öğretmen, teyzem de doktor.","Halam öğretmen ve teyzem doktor."]],
  ["t10.s0","Telefon numaranız kaç?",["Telefon numaranız ne?","Telefon numaranız nedir?","Numaranız kaç?"]],
  ["t10.s0","İsmin çok güzel!",["Çok güzel bir ismin var!","Çok güzel bir adın var!","İsmin ne kadar güzel!","Adın ne kadar güzel!","Ne güzel ismin var!","Ne güzel adın var!"]],
  ["t10.s0","Kız kardeşim yirmi beş yaşında.",["Kardeşim yirmi beş yaşında.","Kardeşim 25 yaşında.","Kız kardeşim 25 yaşında."]],
  ["t10.s0","Ailemiz çok büyük.",["Çok büyük bir ailemiz var.","Ailemiz çok kalabalık.","Çok kalabalık bir ailemiz var.","Biz çok büyük bir aileyiz."]],
  ["t10.v","İki kardeşim var.",["İki erkek kardeşim var.","İki küçük kardeşim var.","İki tane kardeşim var.","İki tane erkek kardeşim var."]],
  ["t10.v","Kedimiz yok, köpeğimiz var.",["Kedimiz yok ama köpeğimiz var."]],
  ["t10.v","Kaç çocuğunuz var?",["Kaç tane çocuğunuz var?"]],
  ["t10.v","Vaktim yok.",["Zamanım yok."]],
  ["t10.v","Murat'ın büyük bir bahçesi var.",["Murat'ın bahçesi büyük."]],
  ["t10.v","Dedemin üç torunu var.",["Dedemin üç tane torunu var.","Büyükbabamın üç torunu var."]],
  ["t10.iph1","Kaç kardeşsiniz?",["Ailenizde kaç çocuk var?"]],
  ["t10.iph1","Bugün çok işim var.",["Bugün işim çok."]],
  ["t10.iph1","Murat yalnız yaşıyor.",["Murat tek başına yaşıyor."]],
  ["t10.iph1","Hiç kimse yok.",["Kimse yok."]],
  ["t10.y","Kaç yaşındasın?",["Yaşın kaç?"]],
  ["t10.y","Otuz iki yaşındayım.",["32 yaşındayım.","Yaşım otuz iki.","Yaşım 32."]],
  ["t10.y","Babam altmış yaşında.",["Babam 60 yaşında."]],
  ["t10.y","Kızınız kaç yaşında?",["Kızınızın yaşı kaç?"]],
  ["t10.y","Yeğenim beş yaşında.",["Yeğenim 5 yaşında.","Erkek yeğenim beş yaşında."]],
  ["t10.s1","Üç kuzenim var.",["Üç tane kuzenim var."]],
  ["t10.s1","Sevgilin var mı?",["Erkek arkadaşın var mı?"]],
  ["t10.s1","Yengem çok neşeli biri.",["Yengem çok neşeli.","Yengem çok neşeli bir kadın.","Yengem çok neşeli birisi."]],
  ["t10.s1","Sana ihtiyacım var.",["Bana lazımsın."]],
  ["t10.s1","Vaktim yok, çok işim var.",["Vaktim yok, işim çok.","Zamanım yok, işim çok.","Vakit yok, çok işim var.","Zaman yok, çok işim var.","Vaktim yok, bir sürü işim var.","Zamanım yok, bir sürü işim var."]],
  ["t10.s1","Kaç yeğenin var?",["Kaç tane yeğenin var?"]],
  ["t10.s1","Ev arkadaşım yok, yalnız yaşıyorum.",["Ev arkadaşım yok, tek başıma yaşıyorum."]],
  ["t10.s1","Burada hiç kimse yok.",["Kimse yok burada.","Hiç kimse yok burada."]],
  ["t10.iph2","Ders kitabı masada.",["Ders kitabı masanın üstünde."]],
  ["t10.iph2","Doğum günün kutlu olsun!",["Doğum gününüz kutlu olsun!","Mutlu yıllar!","İyi ki doğdun!"]],
  ["t10.iph2","Murat'ın güneş gözlüğü nerede?",["Murat'ın güneş gözlükleri nerede?"]],
  ["t10.g","Bu kimin çantası?",["Bu çanta kimin?","Kimin bu çanta?"]],
  ["t10.g","Çocuğun ismi ne?",["Çocuğun ismi nedir?","Çocuğun adı nedir?"]],
  ["t10.g","Ablamın eşi aşçı.",["Ablamın kocası aşçı.","Eniştem aşçı."]],
  ["t10.g","Elif'in doğum günü yarın.",["Yarın Elif'in doğum günü.","Yarın Elif'in doğum günü var."]],
  ["t10.g","Teyzemin evinde oturuyorum.",["Teyzemin evinde yaşıyorum.","Teyzemin evinde kalıyorum."]],
  ["t10.g","Arkadaşımın arabasıyla gidiyoruz.",["Arkadaşımın arabası ile gidiyoruz."]],
  ["t10.s2","Babamın arabasının rengi mavi.",["Babamın arabası mavi renk.","Babamın arabası mavi."]],
  ["t10.s2","Gelin ve damat çok mutlu.",["Damat ve gelin çok mutlu.","Gelinle damat çok mutlu.","Damatla gelin çok mutlu.","Gelin ile damat çok mutlu."]],
  ["t10.s2","Bütün akrabalar düğünde.",["Tüm akrabalar düğünde.","Tüm akrabalarımız düğünde.","Akrabaların hepsi düğünde.","Akrabalarımızın hepsi düğünde."]],
  ["t10.s2","Bu kol saati kimin?",["Bu kimin kol saati?","Kimin bu kol saati?"]],
  ["t10.s2","Bir mercimek çorbası, bir meyve suyu, lütfen.",["Bir mercimek çorbası, bir de meyve suyu, lütfen."]],
  ["t10.s2","Çalışma masan çok dağınık!",["Çalışma masan ne kadar dağınık!","Çalışma masan çok karışık!"]],
  ["t10.s2","Doğum günün kutlu olsun!",["İyi ki doğdun!"]],
  ["t10.s2","Yarın teyzemin kızının düğünü var.",["Teyzemin kızının düğünü yarın.","Yarın teyzemin kızının düğünü."]],
  ["t10.big","Ablamın iki oğlu var ama kızı yok.",["Ablamın iki oğlu var, kızı yok.","Ablamın iki tane oğlu var ama kızı yok."]],
  ["t10.big","Arkadaşımın annesi hastanede çalışıyor, o çok iyi bir doktor.",["Arkadaşımın annesi hastanede çalışıyor, çok iyi doktor."]],
  ["t10.big","Dedemin evinde büyük bir bahçe ve üç köpek var.",["Dedemin evinde büyük bir bahçe var ve üç köpek var.","Dedemin evinde büyük bir bahçe ve üç tane köpek var."]],
  ["t10.big","Kardeşin kaç yaşında ve ne iş yapıyor?",["Erkek kardeşin kaç yaşında, ne iş yapıyor?","Abin kaç yaşında, ne iş yapıyor?","Ağabeyin kaç yaşında, ne iş yapıyor?","Kardeşin kaç yaşında ve mesleği ne?","Erkek kardeşin kaç yaşında ve mesleği ne?"]],
  ["t10.big","Kemal'in arabası yok, eşinin arabasıyla işe gidiyor.",["Kemal'in arabası yok, karısının arabasıyla işe gidiyor.","Kemal'in arabası yok, o eşinin arabasıyla işe gidiyor.","Kemal'in arabası yok, o karısının arabasıyla işe gidiyor.","Kemal'in arabası yok, işe eşinin arabasıyla gidiyor.","Kemal'in arabası yok, işe karısının arabasıyla gidiyor.","Kemal'in arabası yok, o işe eşinin arabasıyla gidiyor.","Kemal'in arabası yok, o işe karısının arabasıyla gidiyor."]],
  ["t10.big","Yarın anneannemin doğum günü, ona hediye almak istiyoruz.",["Babaannemin doğum günü yarın, ona hediye almak istiyoruz.","Yarın anneannemin doğum günü var, ona hediye almak istiyoruz.","Yarın babaannemin doğum günü var, ona hediye almak istiyoruz."]],
  ["t10.big","Bu kimin telefonu, senin mi, kardeşinin mi?",["Bu kimin telefonu, senin mi erkek kardeşinin mi?","Bu kimin telefonu, senin mi yoksa kardeşinin mi?","Bu kimin telefonu, senin mi yoksa erkek kardeşinin mi?","Bu telefon kimin, senin mi kardeşinin mi?","Bu telefon kimin, senin mi erkek kardeşinin mi?","Bu telefon kimin, senin mi yoksa kardeşinin mi?","Bu telefon kimin, senin mi yoksa erkek kardeşinin mi?"]],
  ["диалог Диалог: о семье","Evet, bir kızım var",["Evet, evliyim. Kızım var"]],
  ["диалог Диалог: о семье","Yedi yaşında. Senin çocuğun var mı",["Yedi yaşında. Senin çocukların var mı","Yedi yaşında. Ya senin çocuğun var mı","Yedi yaşında. Senin de çocuğun var mı","Yedi yaşında. Peki senin çocuğun var mı","Kızım yedi yaşında. Senin çocukların var mı","Kızım yedi yaşında. Ya senin çocuğun var mı","Kızım yedi yaşında. Senin de çocuğun var mı","Kızım yedi yaşında. Peki senin çocuğun var mı","O yedi yaşında. Senin çocukların var mı","O yedi yaşında. Ya senin çocuğun var mı","O yedi yaşında. Senin de çocuğun var mı","O yedi yaşında. Peki senin çocuğun var mı","7 yaşında. Senin çocuğun var mı"]],
  ["диалог Диалог: о семье","Kaç kardeşin var",["Kaç tane kardeşin var","Kaç kardeşsiniz"]],
  ["t11.a","Siz nerelisiniz?",["Memleketiniz neresi?"]],
  ["t11.a","Ben Belarusluyum.",["Belarus vatandaşıyım."]],
  ["t11.a","Eşim Alman.",["Kocam Alman."]],
  ["t11.a","Biz Fransa'dan geliyoruz.",["Fransa'dan geldik."]],
  ["t11.a","Ankara Türkiye'nin başkenti.",["Türkiye'nin başkenti Ankara.","Ankara Türkiye'nin başkentidir."]],
  ["t11.a","Hangi ülkede oturuyorsunuz?",["Hangi ülkede yaşıyorsunuz?"]],
  ["t11.s0","Hans Alman, Yuki Japon.",["Hans Alman, Yuki ise Japon.","Hans Alman, Yuki de Japon.","Hans Alman ve Yuki Japon."]],
  ["t11.s0","Olga Moskovalı değil, Minskli.",["Olga Moskovalı değil, o Minskli."]],
  ["t11.s0","Yarın Gürcistan'a gidiyoruz.",["Yarın Gürcistan'a gideceğiz."]],
  ["t11.s0","Dünyada kaç ülke var?",["Dünyada kaç tane ülke var?"]],
  ["t11.s0","Amerikalı bir misafirimiz var.",["Amerika'dan bir misafirimiz var."]],
  ["t11.s0","Siz yerli misiniz, yabancı mısınız?",["Yerli misiniz, yabancı mı?","Yerli misiniz, yoksa yabancı mı?","Yerli mi, yabancı mısınız?","Yerli mi, yoksa yabancı mısınız?","Buralı mısınız, yabancı mısınız?","Buralı mısınız, yoksa yabancı mısınız?"]],
  ["t11.s0","Londra İngiltere'nin başkenti.",["İngiltere'nin başkenti Londra.","Londra İngiltere'nin başkentidir."]],
  ["t11.l","Biraz Türkçe konuşuyorum.",["Türkçe biraz konuşuyorum.","Biraz Türkçe konuşabiliyorum.","Biraz Türkçe biliyorum."]],
  ["t11.l","Rusça anlıyor musun?",["Rusçayı anlıyor musun?"]],
  ["t11.l","Lütfen yavaş konuşun.",["Lütfen yavaş konuşur musunuz?"]],
  ["t11.l","Türkçe çok zor değil.",["Türkçe o kadar zor değil.","Türkçe pek zor değil."]],
  ["t11.l","Bu kelime ne demek?",["Bu kelimenin anlamı ne?","Bu kelime ne anlama geliyor?"]],
  ["t11.l","Anlamıyorum, tekrar eder misiniz?",["Anlamıyorum, tekrar edebilir misiniz?","Anlamıyorum, tekrar eder misiniz lütfen?","Anlamıyorum, bir daha söyler misiniz?","Anlamadım, tekrar eder misiniz?","Anlamadım, tekrar edebilir misiniz?","Anlamadım, tekrar eder misiniz lütfen?","Anlamadım, bir daha söyler misiniz?","Anlamıyorum, lütfen tekrar edin.","Anlamadım, lütfen tekrar edin."]],
  ["t11.iph1","Ana diliniz ne? Rusça.",["Ana diliniz nedir? Rusça."]],
  ["t11.iph1","Bir soru sorabilir miyim?",["Size bir soru sorabilir miyim?","Bir şey sorabilir miyim?","Size bir şey sorabilir miyim?"]],
  ["t11.iph1","Tekrar edebilir misiniz?",["Tekrar eder misiniz?","Tekrar edin, lütfen.","Tekrar eder misiniz, lütfen?","Tekrar edebilir misiniz, lütfen?","Bir daha söyler misiniz?"]],
  ["t11.iph1","Türkçe kolay değil, ama çok faydalı.",["Türkçe kolay değil, ama çok yararlı."]],
  ["t11.s1","Pencereyi açabilir miyim? Elbette!",["Pencereyi açabilir miyim? Tabii ki!","Camı açabilir miyim? Elbette!","Camı açabilir miyim? Tabii!","Camı açabilir miyim? Tabii ki!"]],
  ["t11.s1","Hintçe öğreniyorum, biraz da Farsça.",["Hintçe ve biraz Farsça öğreniyorum.","Hintçe ve biraz da Farsça öğreniyorum.","Hintçe öğreniyorum ve biraz Farsça."]],
  ["t11.s1","Ali yüksek sesle okuyor.",["Ali sesli okuyor."]],
  ["t11.s1","Dışarı çıkmak için izin alıyoruz.",["Dışarı çıkmak için izin istiyoruz."]],
  ["t11.s1","Bu kelime ne demek?",["Bu kelimenin anlamı ne?","Bu kelime ne anlama geliyor?"]],
  ["t11.s1","Yavaş konuşuyorum, çünkü yeni öğreniyorum.",["Yavaş konuşuyorum, çünkü daha yeni öğreniyorum.","Yavaş konuşuyorum, çünkü henüz öğreniyorum."]],
  ["t11.z","Neden Türkçe öğreniyorsun?",["Türkçeyi neden öğreniyorsun?"]],
  ["t11.z","Çünkü işim için lazım.",["Çünkü iş için lazım.","Çünkü iş için gerekli.","Çünkü işim için gerekli."]],
  ["t11.z","Annem için çiçek alıyorum.",["Annem için çiçekler alıyorum."]],
  ["t11.z","Üniversitede okumak için sınav var.",["Üniversitede okumak için sınav lazım.","Üniversitede okumak için sınav gerekli.","Üniversitede okumak için sınav gerek.","Üniversitede okumak için sınava girmek lazım.","Üniversitede okumak için sınava girmek gerek."]],
  ["t11.z","Film izlemek için İngilizce öğreniyorum.",["Film seyretmek için İngilizce öğreniyorum.","Filmleri izlemek için İngilizce öğreniyorum.","İngilizceyi film izlemek için öğreniyorum."]],
  ["t11.z","Hava kötü, bu yüzden evdeyiz.",["Hava kötü, bu nedenle evdeyiz.","Hava kötü, o yüzden evdeyiz.","Hava kötü, onun için evdeyiz.","Hava kötü, bunun için evdeyiz."]],
  ["t11.iph2","Sence Türkçe zor mu?",["Türkçe sence zor mu?","Sana göre Türkçe zor mu?"]],
  ["t11.iph2","Bence bu iyi bir fikir.",["Bu bence iyi bir fikir.","Bana göre bu iyi bir fikir.","Bence iyi fikir.","Bence bu güzel bir fikir."]],
  ["t11.iph2","Galiba yarın sınav var.",["Sanırım yarın sınav var.","Yarın sınav var galiba.","Yarın sınav var sanırım."]],
  ["t11.iph2","Hepimiz yurtta kalıyoruz.",["Hepimiz yurtta yaşıyoruz.","Hepimiz öğrenci yurdunda kalıyoruz."]],
  ["t11.s2","Sanırım Elif ofiste.",["Elif galiba ofiste.","Elif sanırım ofiste.","Elif ofiste galiba.","Elif ofiste sanırım."]],
  ["t11.s2","Ne hakkında konuşuyorsunuz?",["Ne konuşuyorsunuz?","Neyi konuşuyorsunuz?","Neden bahsediyorsunuz?"]],
  ["t11.s2","Bana göre bu soru zor.",["Bu soru bence zor.","Bu soru bana göre zor.","Bence bu zor bir soru.","Bana göre bu zor bir soru."]],
  ["t11.s2","Ben de öyle düşünüyorum.",["Ben de böyle düşünüyorum.","Bence de öyle.","Bence de.","Ben de aynı fikirdeyim."]],
  ["t11.s2","Ali ilkokulda, matematik seviyor.",["Ali ilkokulda, o matematiği seviyor.","Ali ilkokulda, o matematik seviyor.","Ali ilkokulda okuyor, matematiği seviyor.","Ali ilkokulda okuyor, matematik seviyor.","Ali ilkokula gidiyor, matematiği seviyor.","Ali ilkokula gidiyor, matematik seviyor."]],
  ["t11.s2","Öğrencilerin çoğu yabancı.",["Çoğu öğrenci yabancı."]],
  ["t11.s2","Hava kötü, bu yüzden evdeyiz.",["Hava kötü, o yüzden evdeyiz.","Hava kötü, onun için evdeyiz.","Hava kötü, bunun için evdeyiz."]],
  ["t11.big","Eşim Alman, bu yüzden evde hem Almanca hem Rusça konuşuyoruz.",["Eşim Alman, bu yüzden evde hem Almanca hem de Rusça konuşuyoruz.","Eşim Alman, bu nedenle evde hem Almanca hem Rusça konuşuyoruz.","Eşim Alman, bu nedenle evde hem Almanca hem de Rusça konuşuyoruz.","Eşim Alman, o yüzden evde hem Almanca hem Rusça konuşuyoruz.","Eşim Alman, o yüzden evde hem Almanca hem de Rusça konuşuyoruz.","Kocam Alman, bu yüzden evde hem Almanca hem Rusça konuşuyoruz.","Kocam Alman, bu yüzden evde hem Almanca hem de Rusça konuşuyoruz.","Kocam Alman, bu nedenle evde hem Almanca hem Rusça konuşuyoruz.","Kocam Alman, bu nedenle evde hem Almanca hem de Rusça konuşuyoruz.","Kocam Alman, o yüzden evde hem Almanca hem Rusça konuşuyoruz.","Kocam Alman, o yüzden evde hem Almanca hem de Rusça konuşuyoruz."]],
  ["t11.big","İngilizce biliyorum ama Fransızca hiç anlamıyorum.",["İngilizce biliyorum ama Fransızcayı hiç anlamıyorum.","İngilizce biliyorum ama hiç Fransızca anlamıyorum.","İngilizceyi biliyorum ama Fransızca hiç anlamıyorum.","İngilizceyi biliyorum ama Fransızcayı hiç anlamıyorum.","İngilizceyi biliyorum ama hiç Fransızca anlamıyorum."]],
  ["t11.big","Türk arkadaşlarımla konuşmak için her gün Türkçe öğreniyorum.",["Türk arkadaşlarımla konuşmak için her gün Türkçe çalışıyorum.","Türk arkadaşlarla konuşmak için her gün Türkçe öğreniyorum.","Türk arkadaşlarla konuşmak için her gün Türkçe çalışıyorum.","Her gün Türk arkadaşlarımla konuşmak için Türkçe öğreniyorum."]],
  ["t11.big","Nerelisiniz ve şimdi hangi ülkede oturuyorsunuz?",["Nerelisiniz ve şimdi hangi ülkede yaşıyorsunuz?","Nerelisiniz ve şu anda hangi ülkede oturuyorsunuz?","Nerelisiniz ve şu anda hangi ülkede yaşıyorsunuz?","Nerelisiniz ve şu an hangi ülkede oturuyorsunuz?","Nerelisiniz ve şu an hangi ülkede yaşıyorsunuz?"]],
  ["t11.big","Bence bu dil zor değil, sadece yeni kelime çok.",["Bence bu dil zor değil, sadece yeni kelimeler çok.","Bence bu dil zor değil, sadece çok yeni kelime var.","Bence bu dil zor değil, sadece bir sürü yeni kelime var.","Bu dil bence zor değil, sadece yeni kelime çok.","Bu dil bence zor değil, sadece yeni kelimeler çok.","Bu dil bence zor değil, sadece çok yeni kelime var.","Bu dil bence zor değil, sadece bir sürü yeni kelime var.","Bana göre bu dil zor değil, sadece yeni kelime çok.","Bana göre bu dil zor değil, sadece yeni kelimeler çok.","Bana göre bu dil zor değil, sadece çok yeni kelime var.","Bana göre bu dil zor değil, sadece bir sürü yeni kelime var."]],
  ["t11.big","Neden yavaş konuşuyorsun? Çünkü o Türkçe bilmiyor.",["Neden yavaş konuşuyorsun? Çünkü Türkçe bilmiyor."]],
  ["диалог Диалог: в поезде","Evet, biraz. Lütfen yavaş konuşun",["Evet, biraz. Lütfen yavaş konuşur musunuz","Evet, biraz. Lütfen daha yavaş konuşun","Evet, biraz biliyorum. Lütfen yavaş konuşur musunuz","Evet, biraz biliyorum. Lütfen daha yavaş konuşun","Evet, biraz konuşuyorum. Lütfen yavaş konuşun","Evet, biraz konuşuyorum. Lütfen yavaş konuşur musunuz","Evet, biraz konuşuyorum. Lütfen daha yavaş konuşun"]],
  ["диалог Диалог: в поезде","Minskliyim. Rusça biliyor musunuz",["Ben Minskliyim. Rusça biliyor musunuz","Ben Minskliyim. Rusça konuşuyor musunuz","Ben Minskliyim. Siz Rusça konuşuyor musunuz","Minsk'ten geliyorum. Rusça biliyor musunuz","Minsk'ten geliyorum. Rusça konuşuyor musunuz"]],
  ["диалог Диалог: в поезде","«Sadece» ne demek",["«Sadece» ne anlama geliyor","«Sadece» kelimesi ne demek","«Sadece» nedir"]],
  ["t12.a","Murat anahtarı arıyor.",["Murat anahtarını arıyor."]],
  ["t12.a","Kitabı okuyorum, çok güzel.",["Bu kitabı okuyorum, çok iyi.","Bu kitabı okuyorum, o çok güzel.","Bu kitabı okuyorum, o çok iyi.","Kitabı okuyorum, çok iyi."]],
  ["t12.a","Elif pencereyi kapatıyor.",["Elif camı kapatıyor."]],
  ["t12.a","Çocukları okuldan alıyorum.",["Çocuklarımı okuldan alıyorum."]],
  ["t12.a","Bu adamı tanıyor musun?",["Bu kişiyi tanıyor musun?","Bu insanı tanıyor musun?"]],
  ["t12.a","Gözlüğümü arıyorum, nerede?",["Gözlüğümü arıyorum, o nerede?","Gözlüklerimi arıyorum, nerede?","Gözlüklerimi arıyorum, neredeler?"]],
  ["t12.a","Ayşe arabayı temizliyor.",["Ayşe arabasını yıkıyor.","Ayşe arabasını temizliyor."]],
  ["t12.iph0","Her sabah yatağımı topluyorum.",["Her sabah yatağımı yapıyorum.","Her sabah yatağımı düzeltiyorum.","Yatağımı her sabah topluyorum.","Her sabah yatağı topluyorum.","Her sabah yatağımı toplarım.","Her sabah yatağımı yaparım."]],
  ["t12.iph0","Elif odasını temizliyor.",["Elif odasını topluyor.","Elif kendi odasını temizliyor.","Elif kendi odasını topluyor."]],
  ["t12.iph0","Neyi arıyorsun? Anahtarı.",["Neyi arıyorsun? Anahtarımı.","Ne arıyorsun? Anahtarımı."]],
  ["t12.i","Kahveyi içiyorum, çok sıcak!",["Bu kahveyi içiyorum, çok sıcak!","Bu kahveyi içiyorum, o çok sıcak!","Kahveyi içiyorum, o çok sıcak!"]],
  ["t12.i","Bu evi çok beğeniyorum.",["Bu ev çok hoşuma gidiyor.","Bu evi çok seviyorum."]],
  ["t12.i","Taksi bekliyor musunuz?",["Taksi mi bekliyorsunuz?"]],
  ["t12.i","Hangi filmi izliyorsunuz?",["Hangi filmi seyrediyorsunuz?"]],
  ["t12.i","Her sabah kahve içiyorum.",["Her sabah kahve içerim."]],
  ["t12.s0","Sesi açalım, ben bu şarkıyı çok seviyorum!",["Sesi biraz açalım, bu şarkıyı çok seviyorum!"]],
  ["t12.s0","Sabah yatağımı topluyorum.",["Sabah yatağımı yapıyorum.","Sabah yatağımı düzeltiyorum.","Sabahları yatağımı topluyorum.","Sabahları yatağımı yapıyorum.","Sabahları yatağımı düzeltiyorum.","Sabahları yatağımı toplarım."]],
  ["t12.s0","Ekmeği paylaşıyoruz.",["Ekmeği herkesle paylaşıyoruz.","Ekmeği hep birlikte paylaşıyoruz."]],
  ["t12.s0","Bu adamı tanıyor musun?",["O adamı tanıyor musun?"]],
  ["t12.ken","Kendine iyi bak!",["Kendine dikkat et!"]],
  ["t12.ken","Kahveyi kendim yapıyorum.",["Kahvemi kendim yapıyorum."]],
  ["t12.ken","Hepsini alıyorum.",["Her şeyi alıyorum.","Hepsini alayım."]],
  ["t12.ken","Elif hep geç geliyor.",["Elif her zaman geç geliyor.","Elif daima geç geliyor.","Elif sürekli geç geliyor.","Elif hep geç gelir.","Elif her zaman geç gelir."]],
  ["t12.ken","Kendi odamı seviyorum.",["Odamı seviyorum."]],
  ["t12.iph1","Kendinize iyi bakın!",["Kendinize dikkat edin!"]],
  ["t12.iph1","Bu akşam bizi ziyaret ediyor.",["O bu akşam bizi ziyaret ediyor.","Bu akşam o bizi ziyaret ediyor.","Bu akşam bizi ziyaret edecek.","O bu akşam bizi ziyaret edecek.","Bu akşam bizi ziyarete geliyor."]],
  ["t12.iph1","Kendime bir hediye alıyorum.",["Kendim için hediye alıyorum."]],
  ["t12.p","Bunu istiyorum.",["Şunu istiyorum."]],
  ["t12.p","Annem bizi yemeğe davet ediyor.",["Annem bizi öğle yemeğine davet ediyor.","Annem bizi öğle yemeğine çağırıyor.","Annem bizi yemeğe çağırıyor."]],
  ["t12.p","Murat arkadaşını arıyor.",["Murat arkadaşına telefon ediyor."]],
  ["t12.p","Hep her şeyi unutuyorsun!",["Her zaman her şeyi unutuyorsun!","Sürekli her şeyi unutuyorsun!","Her şeyi her zaman unutuyorsun!","Her şeyi sürekli unutuyorsun!"]],
  ["t12.s1","Sizi akşam yemeğine davet ediyorum.",["Sizi akşam yemeğine çağırıyorum."]],
  ["t12.s1","Seni çok özlüyorum.",["Seni çok özledim."]],
  ["t12.s1","Herkes onu seviyor.",["Onu herkes seviyor."]],
  ["t12.s1","Yemeği kendimiz yapıyoruz.",["Yemeği kendimiz pişiriyoruz.","Yemeği kendimiz hazırlıyoruz."]],
  ["t12.s1","Yarın teyzemi ziyaret ediyoruz.",["Yarın teyzemi ziyaret edeceğiz.","Yarın teyzemizi ziyaret ediyoruz.","Yarın teyzemizi ziyaret edeceğiz.","Yarın halamı ziyaret ediyoruz.","Yarın halamı ziyaret edeceğiz."]],
  ["t12.s1","Hangisini alıyorsunuz?",["Hangisini alacaksınız?","Onlardan hangisini alıyorsunuz?","Bunlardan hangisini alıyorsunuz?"]],
  ["t12.u","Seni özlüyorum.",["Seni özledim."]],
  ["t12.u","Otobüsü bekliyoruz.",["Otobüsümüzü bekliyoruz."]],
  ["t12.u","Öğretmeni dinliyorlar.",["Onlar öğretmeni dinliyor."]],
  ["t12.u","Öğretmene soruyorlar.",["Onlar öğretmene soruyor."]],
  ["t12.iph2","Soğanı kesiyorum.",["Soğan kesiyorum.","Soğan doğruyorum."]],
  ["t12.iph2","Şeker yerine bal koyuyorum.",["Şekerin yerine bal koyuyorum."]],
  ["t12.iph2","Bazıları biber sevmiyor.",["Bazıları biberi sevmiyor.","Bazı insanlar biber sevmiyor.","Bazı insanlar biberi sevmiyor."]],
  ["t12.s2","Önce pirinci yıkıyorum.",["İlk önce pirinci yıkıyorum."]],
  ["t12.s2","Soğanı ve domatesi doğruyoruz.",["Soğanı ve domatesleri doğruyoruz.","Soğanı ve domatesleri kesiyoruz.","Soğan ve domates doğruyoruz.","Soğan ve domates kesiyoruz.","Soğanları ve domatesleri doğruyoruz.","Soğanları ve domatesleri kesiyoruz."]],
  ["t12.s2","Suyu kaynatıyorum, tuz ekliyorum.",["Suyu kaynatıyorum, tuz koyuyorum.","Su kaynatıyorum, tuz ekliyorum.","Su kaynatıyorum, tuz koyuyorum.","Suyu kaynatıp tuz ekliyorum."]],
  ["t12.s2","Sebzeleri tencereye koyuyoruz.",["Tencereye sebzeleri koyuyoruz.","Tencereye sebze koyuyoruz."]],
  ["t12.s2","Çayıma şeker koymuyorum.",["Çaya şeker atmıyorum.","Çayıma şeker atmıyorum."]],
  ["t12.s2","Bazı misafirler et yemiyor.",["Bazı misafirler et yemiyorlar.","Bazı misafirler et yemez.","Misafirlerin bazıları et yemiyor."]],
  ["t12.s2","Et yerine sebze alıyorum.",["Etin yerine sebze alıyorum."]],
  ["t12.big","Anahtarımı arıyorum, onu hep mutfakta unutuyorum.",["Anahtarımı arıyorum, hep mutfakta unutuyorum.","Anahtarımı arıyorum, her zaman mutfakta unutuyorum.","Anahtarımı arıyorum, onu her zaman mutfakta unutuyorum.","Anahtarımı arıyorum, her zaman onu mutfakta unutuyorum."]],
  ["t12.big","Bu şarkıyı seviyorum ama kelimelerini anlamıyorum.",["Bu şarkıyı seviyorum ama sözlerini anlamıyorum.","Bu şarkıyı seviyorum ama onun kelimelerini anlamıyorum.","Bu şarkıyı seviyorum ama onun sözlerini anlamıyorum.","Bu şarkıyı seviyorum ama kelimeleri anlamıyorum.","Bu şarkıyı seviyorum ama sözleri anlamıyorum."]],
  ["t12.big","Seni çok özlüyorum, yarın bizi ziyaret etmek istiyor musun?",["Seni çok özlüyorum, yarın bizi ziyaret etmek ister misin?","Seni çok özlüyorum, yarın bize gelmek istiyor musun?","Seni çok özlüyorum, yarın bize gelmek ister misin?","Seni çok özledim, yarın bizi ziyaret etmek istiyor musun?","Seni çok özledim, yarın bizi ziyaret etmek ister misin?","Seni çok özledim, yarın bize gelmek istiyor musun?","Seni çok özledim, yarın bize gelmek ister misin?"]],
  ["t12.big","Annem beni bekliyor, ona yardım ediyorum, soğanı doğruyorum.",["Annem beni bekliyor, ona yardım ediyorum, soğanı kesiyorum.","Annem beni bekliyor, ona yardım ediyorum, soğan doğruyorum.","Annem beni bekliyor, ona yardım ediyorum, soğan kesiyorum."]],
  ["t12.big","Hangi filmi izliyorsunuz? Yeni bir film izliyoruz.",["Hangi filmi seyrediyorsunuz? Yeni film seyrediyoruz."]],
  ["t12.big","Bu adamı tanımıyorum ama kardeşini tanıyorum.",["Bu adamı tanımıyorum ama erkek kardeşini tanıyorum.","Bu adamı tanımıyorum ama abisini tanıyorum.","Bu adamı tanımıyorum ama onun kardeşini tanıyorum.","Bu adamı tanımıyorum ama onun erkek kardeşini tanıyorum.","Bu adamı tanımıyorum ama onun abisini tanıyorum."]],
  ["t12.big","Pencereyi kapatalım, televizyonu açalım.",["Camı kapatalım, televizyonu açalım.","Hadi pencereyi kapatalım, televizyonu açalım.","Hadi camı kapatalım, televizyonu açalım.","Pencereyi kapatıp televizyonu açalım."]],
  ["t13.a","Saat kaç?",["Şimdi saat kaç?","Saat kaç şimdi?"]],
  ["t13.a","Saat tam sekiz.",["Şimdi saat tam sekiz.","Şu an saat tam sekiz.","Şu anda saat tam sekiz.","Tam sekiz.","Şimdi tam sekiz."]],
  ["t13.a","Saat beşi on geçiyor.",["Beşi on geçiyor."]],
  ["t13.a","Saat beşe on var.",["Beşe on var."]],
  ["t13.a","Saat üçe çeyrek var.",["Üçe çeyrek var.","Üçe on beş var.","Saat üçe on beş var."]],
  ["t13.a","Saat dokuzu çeyrek geçiyor.",["Dokuzu çeyrek geçiyor.","Dokuzu on beş geçiyor.","Saat dokuzu on beş geçiyor."]],
  ["t13.a","Saat iki buçuk.",["İki buçuk."]],
  ["t13.a","Saat yarım.",["On iki buçuk.","Saat on iki buçuk."]],
  ["t13.a","Saat dördü yirmi geçiyor.",["Dördü yirmi geçiyor."]],
  ["t13.a","Saat yediye beş var.",["Yediye beş var."]],
  ["t13.a","Saat altıya beş var.",["Altıya beş var."]],
  ["t13.a","Saat onu yirmi beş geçiyor.",["Onu yirmi beş geçiyor."]],
  ["t13.iph0","Saat kaç? Saat dokuz.",["Saat kaç? Dokuz.","Şimdi saat kaç? Saat dokuz.","Şimdi saat kaç? Dokuz."]],
  ["t13.iph0","Saat iki buçuk.",["İki buçuk."]],
  ["t13.iph0","Beşi beş geçiyor.",["Saat beşi beş geçiyor."]],
  ["t13.iph0","Dörde çeyrek var.",["Saat dörde çeyrek var.","Dörde on beş var.","Saat dörde on beş var."]],
  ["t13.t","Saat yedi",["Yedi","Tam yedi"]],
  ["t13.t","Saat yedi buçuk",["Yedi buçuk"]],
  ["t13.t","Saat yediyi on geçiyor",["Yediyi on geçiyor"]],
  ["t13.t","Saat sekize on var",["Sekize on var"]],
  ["t13.t","Saat üçü çeyrek geçiyor",["Üçü çeyrek geçiyor","Üçü on beş geçiyor","Saat üçü on beş geçiyor"]],
  ["t13.t","Saat dörde çeyrek var",["Dörde çeyrek var","Dörde on beş var","Saat dörde on beş var"]],
  ["t13.t","Saat yarım",["Yarım","On iki buçuk"]],
  ["t13.t","Saat biri yirmi geçiyor",["Biri yirmi geçiyor"]],
  ["t13.t","Saat ikiye beş var",["İkiye beş var"]],
  ["t13.t","Saat dokuzu beş geçiyor",["Dokuzu beş geçiyor"]],
  ["t13.t","Saat on bire yirmi var",["On bire yirmi var"]],
  ["t13.s0","Saat dörde çeyrek var.",["Şimdi dörde çeyrek var.","Şimdi saat dörde çeyrek var.","Şu an dörde çeyrek var.","Şu an saat dörde çeyrek var.","Şu anda dörde çeyrek var.","Şu anda saat dörde çeyrek var.","Dörde on beş var.","Saat dörde on beş var.","Şimdi saat dörde on beş var."]],
  ["t13.s0","Saat altıyı yirmi geçiyor.",["Şimdi altıyı yirmi geçiyor.","Şimdi saat altıyı yirmi geçiyor.","Şu an altıyı yirmi geçiyor.","Şu an saat altıyı yirmi geçiyor.","Şu anda altıyı yirmi geçiyor.","Şu anda saat altıyı yirmi geçiyor."]],
  ["t13.s0","Saat yarım, hâlâ uyuyorsun!",["Saat on iki buçuk, hâlâ uyuyorsun!","Saat yarım ve hâlâ uyuyorsun!","Saat yarım ama hâlâ uyuyorsun!","Saat on iki buçuk ve hâlâ uyuyorsun!","Saat on iki buçuk ama hâlâ uyuyorsun!"]],
  ["t13.s0","Şimdi saat kaç?",["Şu an saat kaç?","Şu anda saat kaç?","Saat kaç şimdi?"]],
  ["t13.s0","Beşe on var, hadi!",["Beşe on var, hadi gidelim!","Beşe on var, haydi!","Beşe on var, haydi gidelim!","Beşe on var, gidelim!","Saat beşe on var, hadi gidelim!","Saat beşe on var, haydi!","Saat beşe on var, haydi gidelim!","Saat beşe on var, gidelim!"]],
  ["t13.s0","Saat tam beş.",["Tam beş.","Tam saat beş."]],
  ["t13.k","Film saat kaçta başlıyor?",["Film kaçta başlıyor?","Kaçta başlıyor film?","Saat kaçta başlıyor film?","Kaçta film başlıyor?","Saat kaçta film başlıyor?"]],
  ["t13.k","Tren beşi on geçe kalkıyor.",["Tren beşi on geçe hareket ediyor.","Tren saat beşi on geçe hareket ediyor."]],
  ["t13.k","Uçak üçe çeyrek kala kalkıyor.",["Uçak üçe on beş kala kalkıyor.","Uçak saat üçe on beş kala kalkıyor."]],
  ["t13.k","Banka saat kaçta açılıyor?",["Banka kaçta açılıyor?","Kaçta açılıyor banka?","Saat kaçta açılıyor banka?","Kaçta banka açılıyor?","Saat kaçta banka açılıyor?"]],
  ["t13.k","Doktorla randevum onda.",["Onda doktor randevum var.","Saat onda doktor randevum var.","Doktor randevum onda.","Doktor randevum saat onda.","Doktorla onda randevum var.","Doktorla saat onda randevum var."]],
  ["t13.k","Yedide buluşalım mı?",["Yedide buluşuyor muyuz?","Saat yedide buluşuyor muyuz?"]],
  ["t13.k","Ders dokuzda başlıyor.",["Ders dokuzda başlar.","Ders saat dokuzda başlar."]],
  ["t13.iph1","Ders saat kaçta başlıyor?",["Ders kaçta başlıyor?","Kaçta başlıyor ders?","Saat kaçta başlıyor ders?","Kaçta ders başlıyor?","Saat kaçta ders başlıyor?"]],
  ["t13.iph1","Market saat dokuzda açılıyor.",["Market dokuzda açılıyor.","Mağaza dokuzda açılıyor.","Mağaza saat dokuzda açılıyor.","Dükkân dokuzda açılıyor.","Dükkân saat dokuzda açılıyor."]],
  ["t13.iph1","Buluşma saat üçte, tamam mı?",["Buluşma üçte, tamam mı?","Buluşma üçte, anlaştık mı?","Buluşma saat üçte, anlaştık mı?","Üçte buluşuyoruz, tamam mı?","Üçte buluşuyoruz, anlaştık mı?","Saat üçte buluşuyoruz, tamam mı?","Saat üçte buluşuyoruz, anlaştık mı?"]],
  ["t13.s1","Toplantı dokuza çeyrek kala başlıyor.",["Toplantı saat dokuza çeyrek kala başlıyor.","Toplantı dokuza on beş kala başlıyor."]],
  ["t13.s1","Ders yediyi on geçe bitiyor.",["Ders saat yediyi on geçe bitiyor."]],
  ["t13.s1","O zaman altıda kafede buluşalım.",["O zaman kafede altıda buluşalım.","O zaman kafede saat altıda buluşalım.","Altıda kafede buluşalım o zaman.","Saat altıda kafede buluşalım o zaman."]],
  ["t13.s1","Tam üç buçukta geliyorum.",["Tam üç buçukta geleceğim.","Tam üç buçukta gelirim.","Saat tam üç buçukta geleceğim.","Saat tam üç buçukta gelirim.","Tam saat üç buçukta geliyorum.","Tam saat üç buçukta geleceğim.","Tam saat üç buçukta gelirim."]],
  ["t13.s1","Yarın saat onda randevum var.",["Randevum yarın onda.","Randevum yarın saat onda."]],
  ["t13.s1","Bu akşamın programı ne?",["Bu akşamın programı nedir?","Bu akşam için program ne?","Bu akşam program ne?","Bu akşamki program ne?"]],
  ["t13.s1","Banka şimdi açık mı, kapalı mı?",["Banka şimdi açık mı yoksa kapalı mı?","Banka şu an açık mı, kapalı mı?","Banka şu an açık mı yoksa kapalı mı?","Banka şu anda açık mı, kapalı mı?","Banka şu anda açık mı yoksa kapalı mı?"]],
  ["t13.u","Dokuzdan altıya kadar çalışıyorum.",["Saat dokuzdan altıya kadar çalışıyorum.","Saat dokuzdan saat altıya kadar çalışıyorum.","Dokuzdan altıya kadar çalışırım."]],
  ["t13.u","Dersten sonra kahve içelim.",["Hadi dersten sonra kahve içelim."]],
  ["t13.u","Yemekten önce ellerimizi yıkıyoruz.",["Yemek yemeden önce ellerimizi yıkıyoruz.","Ellerimizi yemekten önce yıkıyoruz.","Yemekten önce ellerimizi yıkarız."]],
  ["t13.u","Acele edelim, geç kalıyoruz!",["Acele edelim, gecikiyoruz!","Hadi acele edelim, geç kalıyoruz!","Hadi acele edelim, gecikiyoruz!"]],
  ["t13.u","İşe hep geç kalıyorsun.",["İşe her zaman geç kalıyorsun.","İşe sürekli geç kalıyorsun.","Her zaman işe geç kalıyorsun.","Sürekli işe geç kalıyorsun.","İşe hep geç kalırsın.","İşe her zaman geç kalırsın."]],
  ["t13.u","İki dakika bekleyelim.",["Hadi iki dakika bekleyelim.","Haydi iki dakika bekleyelim."]],
  ["t13.iph2","Yemekten önce çay içmiyorum.",["Yemek yemeden önce çay içmiyorum.","Yemekten önce çay içmem."]],
  ["t13.iph2","Çabuk, geç kalıyoruz!",["Çabuk ol, geç kalıyoruz!","Çabuk olun, geç kalıyoruz!","Acele et, geç kalıyoruz!","Acele edin, geç kalıyoruz!","Acele edelim, geç kalıyoruz!","Daha hızlı, geç kalıyoruz!","Daha çabuk, geç kalıyoruz!","Hadi, geç kalıyoruz!","Haydi, geç kalıyoruz!","Çabuk, gecikiyoruz!"]],
  ["t13.iph2","Murat çok dakik, hiç geç kalmıyor.",["Murat çok dakik, hiç geç kalmaz.","Murat çok dakik, hiçbir zaman geç kalmıyor.","Murat çok dakik, hiçbir zaman geç kalmaz.","Murat çok dakik, asla geç kalmıyor.","Murat çok dakik, asla geç kalmaz.","Murat çok dakik, o hiç geç kalmıyor.","Murat çok dakik, o hiç geç kalmaz.","Murat çok dakik, o hiçbir zaman geç kalmıyor.","Murat çok dakik, o hiçbir zaman geç kalmaz.","Murat çok dakik, o asla geç kalmıyor.","Murat çok dakik, o asla geç kalmaz."]],
  ["t13.iph2","Sabahtan akşama kadar çalışıyorum.",["Sabahtan akşama kadar çalışırım."]],
  ["t13.iph2","İşten sonra spor yapıyorum.",["İşten sonra spor yaparım."]],
  ["t13.s2","Acele edelim, geç kalıyoruz!",["Çabuk, geç kalıyoruz!","Çabuk ol, geç kalıyoruz!","Çabuk olun, geç kalıyoruz!","Acele et, geç kalıyoruz!","Acele edin, geç kalıyoruz!","Daha hızlı, geç kalıyoruz!","Daha çabuk, geç kalıyoruz!","Hadi, geç kalıyoruz!","Haydi, geç kalıyoruz!","Acele edelim, gecikiyoruz!"]],
  ["t13.s2","Vapura yetişmek istiyorum.",["Feribota yetişmek istiyorum."]],
  ["t13.s2","Öğleden sonra evdeyim.",["Öğle yemeğinden sonra evdeyim.","Yemekten sonra evdeyim.","Öğleden sonra evde olacağım."]],
  ["t13.s2","On dakika mola verelim, sonra devam edelim.",["On dakika mola verelim, sonra devam ederiz.","On dakika mola verelim ve sonra devam edelim.","On dakika mola verelim ve sonra devam ederiz.","On dakikalık mola verelim, sonra devam edelim.","On dakikalık mola verelim, sonra devam ederiz.","On dakikalık mola verelim ve sonra devam edelim.","On dakikalık mola verelim ve sonra devam ederiz."]],
  ["t13.s2","Minsk'le İstanbul arasında saat farkı yok.",["Minsk ile İstanbul arasında saat farkı yok.","Minsk ve İstanbul arasında saat farkı yok."]],
  ["t13.s2","Tur yaklaşık iki saat sürüyor.",["Gezi yaklaşık iki saat sürüyor.","Tur iki saat kadar sürüyor.","Gezi iki saat kadar sürüyor."]],
  ["t13.s2","Gündüz çalışıyorum, akşam dinleniyorum.",["Gündüzleri çalışıyorum, akşamları dinleniyorum.","Gündüz çalışıyorum ve akşam dinleniyorum."]],
  ["t13.s2","Okuldan önce kahvaltı ediyoruz.",["Okula gitmeden önce kahvaltı ediyoruz.","Okula gitmeden önce kahvaltı yapıyoruz.","Okuldan önce kahvaltı ederiz.","Okuldan önce kahvaltı yaparız."]],
  ["t13.s2","İşten sonra hemen eve dönüyorum.",["İşten sonra hemen eve gidiyorum.","İşten sonra hemen eve geliyorum.","İşten sonra eve hemen dönüyorum.","İşten sonra hemen eve dönerim.","İşten sonra hemen eve giderim."]],
  ["t13.big","Toplantı ona çeyrek kala başlıyor, yarım saat önce buluşalım.",["Toplantı ona çeyrek kala başlıyor, yarım saat erken buluşalım.","Toplantı ona çeyrek kala başlıyor, hadi yarım saat önce buluşalım.","Toplantı ona çeyrek kala başlıyor, hadi yarım saat erken buluşalım.","Toplantı saat ona çeyrek kala başlıyor, yarım saat önce buluşalım.","Toplantı saat ona çeyrek kala başlıyor, yarım saat erken buluşalım.","Toplantı saat ona çeyrek kala başlıyor, hadi yarım saat önce buluşalım.","Toplantı saat ona çeyrek kala başlıyor, hadi yarım saat erken buluşalım."]],
  ["t13.big","Otobüs yediyi yirmi geçe kalkıyor, ona yetişmek için acele ediyoruz.",["Otobüs yediyi yirmi geçe kalkıyor, otobüse yetişmek için acele ediyoruz.","Otobüs saat yediyi yirmi geçe kalkıyor, ona yetişmek için acele ediyoruz.","Otobüs saat yediyi yirmi geçe kalkıyor, otobüse yetişmek için acele ediyoruz."]],
  ["t13.big","Müze dokuzda açılıyor ve beş buçukta kapanıyor, geç kalmayalım.",["Müze dokuzda açılıyor, beş buçukta kapanıyor, hadi geç kalmayalım.","Müze dokuzda açılıyor, saat beş buçukta kapanıyor, geç kalmayalım.","Müze dokuzda açılıyor, saat beş buçukta kapanıyor, hadi geç kalmayalım.","Müze saat dokuzda açılıyor, beş buçukta kapanıyor, geç kalmayalım.","Müze saat dokuzda açılıyor, beş buçukta kapanıyor, hadi geç kalmayalım.","Müze saat dokuzda açılıyor, saat beş buçukta kapanıyor, geç kalmayalım.","Müze saat dokuzda açılıyor, saat beş buçukta kapanıyor, hadi geç kalmayalım."]],
  ["t13.big","Dersten sonra iki saat kitap okuyorum, sonra yemek yiyorum.",["Dersten sonra iki saat okuyorum, sonra yemek yiyorum.","Dersten sonra iki saat okuyorum, daha sonra yemek yiyorum.","Dersten sonra iki saat okuyorum ve sonra yemek yiyorum.","Dersten sonra iki saat okuyorum ve daha sonra yemek yiyorum.","Dersten sonra iki saat kitap okuyorum, daha sonra yemek yiyorum.","Dersten sonra iki saat kitap okuyorum ve sonra yemek yiyorum.","Dersten sonra iki saat kitap okuyorum ve daha sonra yemek yiyorum."]],
  ["t13.big","Film kaçta bitiyor? On bir buçukta, çünkü üç saat sürüyor.",["Film kaçta bitiyor? On bir buçukta, çünkü o üç saat sürüyor.","Film kaçta bitiyor? On bir buçukta, çünkü film üç saat sürüyor.","Film kaçta bitiyor? Saat on bir buçukta, çünkü üç saat sürüyor.","Film kaçta bitiyor? Saat on bir buçukta, çünkü o üç saat sürüyor.","Film kaçta bitiyor? Saat on bir buçukta, çünkü film üç saat sürüyor.","Film saat kaçta bitiyor? On bir buçukta, çünkü üç saat sürüyor.","Film saat kaçta bitiyor? On bir buçukta, çünkü o üç saat sürüyor.","Film saat kaçta bitiyor? On bir buçukta, çünkü film üç saat sürüyor.","Film saat kaçta bitiyor? Saat on bir buçukta, çünkü üç saat sürüyor.","Film saat kaçta bitiyor? Saat on bir buçukta, çünkü o üç saat sürüyor.","Film saat kaçta bitiyor? Saat on bir buçukta, çünkü film üç saat sürüyor."]],
  ["t13.big","Saat kaç? Sekize beş var, hemen çıkalım!",["Saat kaç? Sekize beş var, hemen çıkıyoruz!","Saat kaç? Sekize beş var, hadi hemen çıkalım!","Saat kaç? Sekize beş var, hadi hemen çıkıyoruz!","Saat kaç? Saat sekize beş var, hemen çıkalım!","Saat kaç? Saat sekize beş var, hemen çıkıyoruz!","Saat kaç? Saat sekize beş var, hadi hemen çıkalım!","Saat kaç? Saat sekize beş var, hadi hemen çıkıyoruz!"]],
  ["t13.big","Sabah altıdan akşam dokuza kadar çalışıyor, bu yüzden hep yorgun.",["Sabah altıdan akşam dokuza kadar çalışıyor, bu yüzden her zaman yorgun.","Sabah altıdan akşam dokuza kadar çalışıyor, bu nedenle hep yorgun.","Sabah altıdan akşam dokuza kadar çalışıyor, bu nedenle her zaman yorgun.","Sabah altıdan akşam dokuza kadar çalışıyor, o yüzden hep yorgun.","Sabah altıdan akşam dokuza kadar çalışıyor, o yüzden her zaman yorgun."]],
  ["диалог Диалог: договариваемся о встрече","Olur! Film kaçta başlıyor",["Gidelim! Film kaçta başlıyor","Tamam! Film kaçta başlıyor","Hadi! Film kaçta başlıyor","Hadi! Film saat kaçta başlıyor","Hadi gidelim! Film kaçta başlıyor","Hadi gidelim! Film saat kaçta başlıyor","Evet! Film kaçta başlıyor","Evet! Film saat kaçta başlıyor","Evet, gidelim! Film kaçta başlıyor","Evet, gidelim! Film saat kaçta başlıyor","Tamam, gidelim! Film kaçta başlıyor","Tamam, gidelim! Film saat kaçta başlıyor","Olur, gidelim! Film kaçta başlıyor","Olur, gidelim! Film saat kaçta başlıyor"]],
  ["диалог Диалог: договариваемся о встрече","Maalesef altı buçuğa kadar çalışıyorum",["Ne yazık ki altı buçuğa kadar çalışıyorum","Ne yazık ki saat altı buçuğa kadar çalışıyorum","Üzgünüm, altı buçuğa kadar çalışıyorum","Üzgünüm, saat altı buçuğa kadar çalışıyorum"]],
  ["диалог Диалог: договариваемся о встрече","Tamam, yedide durakta buluşalım",["Tamam, yedide durakta buluşuruz","Tamam, saat yedide durakta buluşuruz","Tamam, durakta yedide buluşalım","Tamam, durakta yedide buluşuruz","Tamam, durakta saat yedide buluşalım","Tamam, durakta saat yedide buluşuruz","Olur, yedide durakta buluşalım","Olur, yedide durakta buluşuruz","Olur, saat yedide durakta buluşalım","Olur, saat yedide durakta buluşuruz","Olur, durakta yedide buluşalım","Olur, durakta yedide buluşuruz","Olur, durakta saat yedide buluşalım","Olur, durakta saat yedide buluşuruz"]],
  ["t14.a","Bugün günlerden ne?",["Bugün ne günü?","Bugün günlerden hangisi?"]],
  ["t14.a","Cuma günü müzeye gidiyoruz.",["Cuma günü müzeye gideceğiz.","Cuma müzeye gidiyoruz.","Cuma müzeye gideceğiz.","Müzeye cuma günü gidiyoruz."]],
  ["t14.a","Pazartesileri spor yapıyorum.",["Pazartesi günleri spor yapıyorum.","Pazartesileri spor yaparım.","Pazartesi günleri spor yaparım.","Her pazartesi spor yaparım."]],
  ["t14.a","Hafta içi çalışıyorum.",["Hafta içinde çalışıyorum.","Hafta içi çalışırım."]],
  ["t14.a","Bu hafta çok meşgulüm.",["Bu hafta çok yoğunum.","Bu hafta çok işim var."]],
  ["t14.a","Gelecek hafta İzmir'e gidiyorum.",["Gelecek hafta İzmir'e gideceğim.","Haftaya İzmir'e gideceğim.","Önümüzdeki hafta İzmir'e gidiyorum.","Önümüzdeki hafta İzmir'e gideceğim."]],
  ["t14.a","Yarın boş musun?",["Yarın müsait misin?","Yarın vaktin var mı?"]],
  ["t14.a","Salıdan perşembeye kadar Ankara'dayım.",["Salıdan perşembeye kadar Ankara'da olacağım.","Salı gününden perşembe gününe kadar Ankara'dayım.","Salı gününden perşembe gününe kadar Ankara'da olacağım."]],
  ["t14.a","Her cumartesi pazara gidiyoruz.",["Her cumartesi günü pazara gidiyoruz.","Cumartesi günleri pazara gidiyoruz.","Her cumartesi pazara gideriz.","Cumartesileri pazara gideriz."]],
  ["t14.iph0","Her hafta sinemaya gidiyoruz.",["Her hafta sinemaya gideriz."]],
  ["t14.iph0","Her ay İzmir'e gidiyorum.",["Her ay İzmir'e giderim."]],
  ["t14.iph0","Boş vaktin var mı?",["Boş zamanın var mı?","Vaktin var mı?","Zamanın var mı?"]],
  ["t14.iph0","Gelecek ay tatil var.",["Önümüzdeki ay tatil var.","Gelecek ay tatilim var.","Tatil gelecek ay."]],
  ["t14.s0","Cuma akşamı boş vaktin var mı?",["Cuma akşamı vaktin var mı?","Cuma akşamı zamanın var mı?","Cuma akşamı boş musun?","Cuma akşamı müsait misin?"]],
  ["t14.s0","Gelecek hafta çok yoğunum.",["Gelecek hafta çok meşgulüm.","Gelecek hafta çok yoğun olacağım.","Gelecek hafta çok meşgul olacağım.","Haftaya çok yoğunum.","Haftaya çok meşgulüm.","Haftaya çok yoğun olacağım.","Haftaya çok meşgul olacağım.","Önümüzdeki hafta çok yoğunum.","Önümüzdeki hafta çok meşgulüm.","Önümüzdeki hafta çok yoğun olacağım.","Önümüzdeki hafta çok meşgul olacağım."]],
  ["t14.s0","Pazardan perşembeye kadar tatildeyiz.",["Pazardan perşembeye kadar tatilde olacağız.","Pazardan perşembeye kadar izindeyiz.","Pazardan perşembeye kadar tatilimiz var."]],
  ["t14.s0","Haftada iki gün spor yapıyorum.",["Haftada iki gün spor yaparım.","Haftada iki kez spor yaparım.","Haftada iki defa spor yapıyorum.","Haftada iki defa spor yaparım.","Haftada iki kere spor yapıyorum.","Haftada iki kere spor yaparım."]],
  ["t14.s0","Hafta içi erken kalkıyorum.",["Hafta içi erken kalkarım.","Hafta içinde erken kalkıyorum.","Hafta içinde erken kalkarım."]],
  ["t14.s0","Cumartesi ne planın var?",["Cumartesi planın ne?","Cumartesi planların ne?","Cumartesi planların neler?","Cumartesi günü planın ne?","Cumartesi günü planların ne?","Cumartesi günü planların neler?","Cumartesi için ne planın var?","Cumartesi için planların ne?","Cumartesi için planların neler?","Cumartesi günü için ne planın var?","Cumartesi günü için planın ne?","Cumartesi günü için planların ne?","Cumartesi günü için planların neler?"]],
  ["t14.s0","Her ay anneanneme gidiyorum.",["Her ay anneanneme giderim.","Her ay anneannemi ziyaret ediyorum."]],
  ["t14.s0","Çarşamba günü müze kapalı.",["Çarşamba müze kapalı.","Müze çarşamba kapalı."]],
  ["t14.e","Doğum günüm ağustosta.",["Doğum günüm ağustos ayında.","Ağustosta doğum günüm var."]],
  ["t14.e","Yazın denize gidiyoruz.",["Yazın denize gideriz.","Yazları denize gidiyoruz.","Yazları denize gideriz."]],
  ["t14.e","Kışın burada çok kar var.",["Kışın burada çok kar oluyor.","Kışın burada çok kar olur.","Kışın burada çok kar yağıyor.","Kışın burada çok kar yağar.","Burada kışın çok kar var.","Burada kışın çok kar oluyor.","Burada kışın çok kar olur.","Burada kışın çok kar yağıyor.","Burada kışın çok kar yağar."]],
  ["t14.e","Okul eylülde başlıyor.",["Okul eylülde başlar.","Okul eylül ayında başlıyor.","Okullar eylülde başlıyor.","Okullar eylül ayında başlıyor.","Eylülde okul başlıyor.","Eylülde okullar başlıyor."]],
  ["t14.e","Bugün ayın kaçı?",["Bugünün tarihi ne?","Bugün tarih ne?","Bugün hangi tarih?","Bugün ayın kaçındayız?"]],
  ["t14.e","Bugün on beş Mart.",["Bugün Mart'ın on beşi."]],
  ["t14.e","Uçak yedi Haziran'da kalkıyor.",["Uçak yedi Haziran'da kalkacak.","Yedi Haziran'da uçak kalkıyor.","Uçak haziranın yedisinde kalkıyor."]],
  ["t14.e","İlkbaharda çiçekler açıyor.",["İlkbaharda çiçekler açar.","Baharda çiçekler açıyor.","Baharda çiçekler açar."]],
  ["t14.e","Bayramda ailemizi ziyaret ediyoruz.",["Bayramda ailemizi ziyaret ederiz.","Bayramda akrabalarımızı ziyaret ediyoruz.","Bayramda akrabalarımızı ziyaret ederiz.","Bayramda akrabaları ziyaret ediyoruz.","Bayramda akrabaları ziyaret ederiz."]],
  ["t14.e","Aralıktan marta kadar kış.",["Aralıktan marta kadar kış var."]],
  ["t14.s1","Doğum tarihiniz ne?",["Doğum tarihiniz nedir?"]],
  ["t14.s1","Yılbaşında ailemle birlikteyim.",["Yılbaşında ailemle beraberim.","Yılbaşında ailemle birlikte olacağım.","Yeni yılda ailemle birlikteyim.","Yeni yılda ailemleyim.","Yeni yılda ailemle beraberim.","Yeni yılda ailemle birlikte olacağım.","Yılbaşı gecesi ailemle birlikteyim.","Yılbaşı gecesi ailemleyim.","Yılbaşı gecesi ailemle beraberim.","Yılbaşı gecesi ailemle birlikte olacağım."]],
  ["t14.s1","Kışın İstanbul'da kar yağıyor mu?",["Kışın İstanbul'da kar yağar mı?","Kışın İstanbul'a kar yağar mı?","İstanbul'da kışın kar yağıyor mu?","İstanbul'da kışın kar yağar mı?","İstanbul'a kışın kar yağıyor mu?","İstanbul'a kışın kar yağar mı?"]],
  ["t14.s1","Cumhuriyet Bayramı yirmi dokuz Ekim'de.",["Cumhuriyet Bayramı yirmi dokuz Ekim."]],
  ["t14.s1","Ramazan Bayramı üç gün sürüyor.",["Ramazan Bayramı üç gün sürer."]],
  ["t14.s1","Bayramda bankalar kapalı, çünkü resmî tatil.",["Bayramda bankalar kapalı, çünkü tatil.","Bayramda bankalar kapalı, çünkü bu resmi tatil.","Bayramda bankalar kapalı, çünkü resmi tatil günü.","Bayramlarda bankalar kapalı, çünkü resmi tatil.","Bayramlarda bankalar kapalı, çünkü tatil.","Bayramlarda bankalar kapalı, çünkü bu resmi tatil.","Bayramlarda bankalar kapalı, çünkü resmi tatil günü."]],
  ["t14.s1","Yaz tatilinde denize gidiyoruz.",["Yaz tatilinde denize gideceğiz.","Yaz tatilinde denize gideriz."]],
  ["t14.s1","İyi seneler!",["Yeni yılınız kutlu olsun!","Yeni yılın kutlu olsun!","Mutlu seneler!"]],
  ["t14.b","Yazın seyahat edeceğiz.",["Bu yaz seyahat edeceğiz."]],
  ["t14.b","Kuzenim gelecek ay evlenecek.",["Kuzenim önümüzdeki ay evlenecek."]],
  ["t14.b","Hava güzel olacak.",["Hava iyi olacak."]],
  ["t14.b","Yeni eve ne zaman taşınacaksınız?",["Ne zaman yeni eve taşınacaksınız?","Ne zaman yeni evinize taşınacaksınız?","Yeni evinize ne zaman taşınacaksınız?"]],
  ["t14.b","Sana her şeyi anlatacağım.",["Her şeyi sana anlatacağım.","Sana her şeyi söyleyeceğim."]],
  ["t14.iph2","Yarın tatile çıkacağız.",["Yarın tatile çıkıyoruz.","Yarın izne çıkacağız.","Yarın izne çıkıyoruz.","Yarın tatile gideceğiz."]],
  ["t14.iph2","Pazar günü piknik yapacağız.",["Pazar piknik yapacağız.","Pazar günü pikniğe gideceğiz.","Pazar pikniğe gideceğiz."]],
  ["t14.iph2","İnşallah yarın hava güzel olacak.",["İnşallah yarın hava güzel olur.","İnşallah yarın hava iyi olacak.","İnşallah yarın hava iyi olur.","Yarın hava güzel olacak inşallah.","Yarın hava güzel olur inşallah.","Yarın hava iyi olacak inşallah.","Yarın hava iyi olur inşallah."]],
  ["t14.iph2","Elif bir kek yapacak.",["Elif kek pişirecek."]],
  ["t14.s2","Yarın otele rezervasyon yapacağım.",["Yarın otelde rezervasyon yapacağım.","Yarın otelde rezervasyon yaptıracağım.","Yarın otel rezervasyonu yapacağım.","Yarın otel rezervasyonu yaptıracağım.","Yarın otelde yer ayırtacağım.","Yarın otelden yer ayırtacağım."]],
  ["t14.s2","Bavulumu bu akşam hazırlayacağım.",["Bavulumu bu akşam toplayacağım.","Bu akşam bavulumu toplayacağım.","Valizimi bu akşam hazırlayacağım.","Valizimi bu akşam toplayacağım.","Bu akşam valizimi hazırlayacağım.","Bu akşam valizimi toplayacağım."]],
  ["t14.s2","Mutlaka geleceğim!",["Kesinlikle geleceğim!"]],
  ["t14.s2","Sonraki durakta ineceğiz.",["Gelecek durakta ineceğiz."]],
  ["t14.s2","Bana yardım edecek misin?",["Bana yardım eder misin?"]],
  ["t14.s2","Yazın yeni bir eve taşınacağız.",["Bu yaz yeni eve taşınacağız."]],
  ["t14.s2","Umarım hava güzel olacak.",["Umarım hava güzel olur.","Umarım hava iyi olacak.","Umarım hava iyi olur.","İnşallah hava güzel olur.","İnşallah hava iyi olacak.","İnşallah hava iyi olur."]],
  ["t14.s2","Pazar günü piknik yapacağız.",["Pazar günü pikniğe gideceğiz.","Pazar pikniğe gideceğiz."]],
  ["t14.big","Cuma akşamı arkadaşlarımla buluşacağım, hafta sonu evde kalacağım.",["Cuma akşamı arkadaşlarımla buluşacağım, ama hafta sonu evde kalacağım.","Cuma akşamı arkadaşlarımla buluşacağım ve hafta sonu evde kalacağım.","Cuma akşamı arkadaşlarımla buluşacağım, hafta sonu ise evde kalacağım."]],
  ["t14.big","Yazın denize gitmeyeceğiz, çünkü yeni eve taşınacağız.",["Bu yaz denize gitmeyeceğiz, çünkü yeni eve taşınacağız."]],
  ["t14.big","Doğum günün hangi ayda ve onu nerede kutlayacaksın?",["Doğum günün hangi ayda, nerede kutlayacaksın?"]],
  ["t14.big","On beş Eylül'de dersler başlayacak, her salı Türkçe öğreneceğiz.",["On beş Eylül'de dersler başlayacak, her salı günü Türkçe öğreneceğiz.","On beş Eylül'de dersler başlayacak, salıları Türkçe öğreneceğiz.","Dersler on beş Eylül'de başlayacak, her salı Türkçe öğreneceğiz.","Dersler on beş Eylül'de başlayacak, her salı günü Türkçe öğreneceğiz.","Dersler on beş Eylül'de başlayacak, salıları Türkçe öğreneceğiz."]],
  ["t14.big","Gelecek hafta hava kötü olacak, bu yüzden müzeye gideceğiz.",["Gelecek hafta hava kötü olacak, bu nedenle müzeye gideceğiz.","Gelecek hafta hava kötü olacak, o yüzden müzeye gideceğiz.","Haftaya hava kötü olacak, bu yüzden müzeye gideceğiz.","Haftaya hava kötü olacak, bu nedenle müzeye gideceğiz.","Haftaya hava kötü olacak, o yüzden müzeye gideceğiz.","Önümüzdeki hafta hava kötü olacak, bu yüzden müzeye gideceğiz.","Önümüzdeki hafta hava kötü olacak, bu nedenle müzeye gideceğiz.","Önümüzdeki hafta hava kötü olacak, o yüzden müzeye gideceğiz."]],
  ["t14.big","Kardeşim ilkbaharda evlenecek, düğüne gelecek misin?",["Kardeşim ilkbaharda evlenecek, düğününe gelecek misin?","Kardeşim baharda evlenecek, düğüne gelecek misin?","Kardeşim baharda evlenecek, düğününe gelecek misin?","Erkek kardeşim ilkbaharda evlenecek, düğüne gelecek misin?","Erkek kardeşim ilkbaharda evlenecek, düğününe gelecek misin?","Erkek kardeşim baharda evlenecek, düğüne gelecek misin?","Erkek kardeşim baharda evlenecek, düğününe gelecek misin?","Abim ilkbaharda evlenecek, düğüne gelecek misin?","Abim ilkbaharda evlenecek, düğününe gelecek misin?","Abim baharda evlenecek, düğüne gelecek misin?","Abim baharda evlenecek, düğününe gelecek misin?","Ağabeyim ilkbaharda evlenecek, düğüne gelecek misin?","Ağabeyim ilkbaharda evlenecek, düğününe gelecek misin?","Ağabeyim baharda evlenecek, düğüne gelecek misin?","Ağabeyim baharda evlenecek, düğününe gelecek misin?"]],
  ["t14.big","Yarın seni aramayacağım, çünkü bütün gün toplantım var.",["Yarın seni aramayacağım, çünkü bütün gün toplantım olacak.","Yarın seni aramayacağım, çünkü bütün gün toplantıda olacağım.","Yarın seni aramayacağım, çünkü tüm gün toplantım var.","Yarın seni aramayacağım, çünkü tüm gün toplantım olacak.","Yarın seni aramayacağım, çünkü tüm gün toplantıda olacağım.","Yarın sana telefon etmeyeceğim, çünkü bütün gün toplantım var.","Yarın sana telefon etmeyeceğim, çünkü bütün gün toplantım olacak.","Yarın sana telefon etmeyeceğim, çünkü bütün gün toplantıda olacağım.","Yarın sana telefon etmeyeceğim, çünkü tüm gün toplantım var.","Yarın sana telefon etmeyeceğim, çünkü tüm gün toplantım olacak.","Yarın sana telefon etmeyeceğim, çünkü tüm gün toplantıda olacağım."]],
  ["t15.a","Elif yeni bir araba aldı.",["Elif yeni araba satın aldı."]],
  ["t15.a","Sabah kahvaltı ettim.",["Bu sabah kahvaltı ettim.","Bu sabah kahvaltı yaptım."]],
  ["t15.a","Geçen hafta Ankara'dan döndük.",["Geçen hafta Ankara'dan geldik."]],
  ["t15.a","Murat bana çiçek verdi.",["Murat bana çiçek hediye etti.","Murat bana çiçekler verdi.","Murat bana çiçekler hediye etti."]],
  ["t15.a","Çocuk bardağı kırdı.",["Çocuk bir bardak kırdı."]],
  ["t15.a","İki yıl önce evlendik.",["İki sene önce evlendik."]],
  ["t15.a","Dersten sonra eve geldiler.",["Onlar dersten sonra eve geldi.","Onlar dersten sonra eve geldiler.","Dersten sonra onlar eve geldi.","Dersten sonra onlar eve geldiler."]],
  ["t15.p","Çalıştılar.",["Onlar çalıştı."]],
  ["t15.s0","Anahtarımı kaybettim.",["Anahtarı kaybettim."]],
  ["t15.s0","Dedem merdivenden düştü.",["Büyükbabam merdivenden düştü."]],
  ["t15.s0","Nerede doğdunuz?",["Doğum yeriniz neresi?"]],
  ["t15.s0","Minsk'te doğdum, şimdi İstanbul'da yaşıyorum.",["Minsk'te doğdum, şimdi İstanbul'da oturuyorum.","Minsk'te doğdum, şu an İstanbul'da yaşıyorum.","Minsk'te doğdum, şu an İstanbul'da oturuyorum.","Minsk'te doğdum, şu anda İstanbul'da yaşıyorum.","Minsk'te doğdum, şu anda İstanbul'da oturuyorum.","Minsk'te doğdum, ama şimdi İstanbul'da yaşıyorum.","Minsk'te doğdum, ama şimdi İstanbul'da oturuyorum.","Minsk'te doğdum, ama şu an İstanbul'da yaşıyorum.","Minsk'te doğdum, ama şu an İstanbul'da oturuyorum.","Minsk'te doğdum, ama şu anda İstanbul'da yaşıyorum.","Minsk'te doğdum, ama şu anda İstanbul'da oturuyorum.","Minsk'te doğdum ve şimdi İstanbul'da yaşıyorum.","Minsk'te doğdum ve şimdi İstanbul'da oturuyorum.","Minsk'te doğdum ve şu an İstanbul'da yaşıyorum.","Minsk'te doğdum ve şu an İstanbul'da oturuyorum.","Minsk'te doğdum ve şu anda İstanbul'da yaşıyorum.","Minsk'te doğdum ve şu anda İstanbul'da oturuyorum."]],
  ["t15.s0","Geçen hafta arabamızı sattık.",["Arabamızı geçen hafta sattık.","Geçen hafta arabayı sattık."]],
  ["t15.s0","Balayında Kapadokya'ya gittiler.",["Onlar balayında Kapadokya'ya gitti.","Onlar balayında Kapadokya'ya gittiler.","Balayı için Kapadokya'ya gittiler."]],
  ["t15.s0","Kedimiz iki yıl önce öldü.",["İki yıl önce kedimiz öldü.","İki sene önce kedimiz öldü.","Kedimiz iki sene önce öldü."]],
  ["t15.n","Hiçbir şey anlamadık.",["Bir şey anlamadık."]],
  ["t15.n","Elif seni aramadı mı?",["Elif sana telefon etmedi mi?"]],
  ["t15.n","Yemek yedin mi?",["Yedin mi?","Bir şey yedin mi?","Bir şeyler yedin mi?"]],
  ["t15.n","Hiç Türkiye'ye gittin mi?",["Türkiye'ye hiç gittin mi?","Hiç Türkiye'ye geldin mi?","Hiç Türkiye'de bulundun mu?","Daha önce Türkiye'ye gittin mi?","Daha önce hiç Türkiye'ye gittin mi?"]],
  ["t15.n","Tatilde yağmur yağmadı.",["Tatilde yağmur yoktu."]],
  ["t15.n","Anahtarını buldun mu?",["Anahtarı buldun mu?"]],
  ["t15.n","Bu filmi beğenmedim.",["Bu film hoşuma gitmedi.","Bu filmi sevmedim."]],
  ["t15.x","Hayır, aramadı.",["Hayır, o aramadı."]],
  ["t15.iph1","Elif mumları üfledi ve dilek diledi.",["Elif mumları üfledi ve dilek tuttu.","Elif mumları üfleyip dilek diledi.","Elif mumları üfleyip dilek tuttu."]],
  ["t15.iph1","Arkadaşlar ona sürpriz yaptı.",["Arkadaşları ona sürpriz yaptı.","Arkadaşları ona sürpriz yaptılar."]],
  ["t15.iph1","Murat bana çiçek gönderdi.",["Murat bana çiçekler gönderdi.","Murat bana çiçekler yolladı."]],
  ["t15.iph1","İlk defa Türk kahvesi içtim.",["İlk kez Türk kahvesi içtim.","Türk kahvesini ilk defa içtim.","Türk kahvesini ilk kez içtim."]],
  ["t15.iph1","Pastayı kim kesti?",["Kim pastayı kesti?"]],
  ["t15.iph1","Bütün aile bir araya geldi.",["Tüm aile bir araya geldi.","Bütün aile toplandı.","Tüm aile toplandı."]],
  ["t15.s1","Daha önce Türkiye'ye gittin mi?",["Daha önce Türkiye'de bulundun mu?","Türkiye'ye daha önce gittin mi?","Türkiye'ye daha önce geldin mi?","Daha önce hiç Türkiye'ye gittin mi?","Daha önce hiç Türkiye'ye geldin mi?"]],
  ["t15.s1","Ona hediye almadım.",["Ona hediye satın almadım."]],
  ["t15.s1","Elif'e ne hediye verdiniz?",["Elif'e hangi hediyeyi verdiniz?","Elif'e ne hediye ettiniz?","Elif'e nasıl bir hediye verdiniz?"]],
  ["t15.s1","Yeniden başlayalım mı?",["Tekrar başlayalım mı?","En baştan başlayalım mı?","Yeni baştan başlayalım mı?"]],
  ["t15.s1","Dün hiç yağmur yağmadı.",["Dün yağmur hiç yağmadı.","Dün hiç yağmur yoktu."]],
  ["t15.s1","Hâlâ gelmedi mi?",["Daha gelmedi mi?","Henüz gelmedi mi?","O hala gelmedi mi?"]],
  ["t15.s1","İlk defa fotoğraf çektim.",["İlk kez fotoğraf çektim."]],
  ["t15.mad","Yatmadan önce kitap okuyorum.",["Yatmadan önce kitap okurum.","Uyumadan önce kitap okuyorum.","Uyumadan önce kitap okurum."]],
  ["t15.mad","Duş aldıktan sonra kahvaltı ettim.",["Duş aldıktan sonra kahvaltı yaptım.","Duştan sonra kahvaltı ettim.","Duştan sonra kahvaltı yaptım.","Duş alıp kahvaltı ettim.","Duş alıp kahvaltı yaptım."]],
  ["t15.mad","Film bittikten sonra eve gittik.",["Film bittikten sonra eve döndük."]],
  ["t15.mad","Yemekten sonra çay içtik.",["Yemek yedikten sonra çay içtik."]],
  ["t15.iph2","Yatmadan önce kitap okuyorum.",["Yatmadan önce kitap okurum.","Uyumadan önce kitap okuyorum.","Uyumadan önce kitap okurum."]],
  ["t15.iph2","Bu gelenek çok ilginç.",["Bu çok ilginç bir gelenek."]],
  ["t15.i","Film çok güzeldi.",["Film çok iyiydi."]],
  ["t15.i","Otelde klima yoktu.",["Otelin kliması yoktu."]],
  ["t15.i","Plajda çok insan vardı.",["Plajda çok kişi vardı.","Plajda bir sürü insan vardı.","Sahilde çok insan vardı.","Sahilde çok kişi vardı.","Sahilde bir sürü insan vardı.","Plaj çok kalabalıktı."]],
  ["t15.i","Tatil nasıldı?",["Tatil nasıl geçti?","Tatilin nasıldı?","Tatilin nasıl geçti?","Tatiliniz nasıldı?","Tatiliniz nasıl geçti?"]],
  ["t15.i","Yemekler lezzetliydi.",["Yemek lezzetliydi.","Yemek güzeldi.","Yemekler güzeldi."]],
  ["t15.s2","Hava yağmurluydu ama gezi zevkliydi.",["Hava yağmurluydu ama gezi güzeldi.","Hava yağmurluydu ama gezi güzel geçti.","Hava yağmurluydu ama gezi iyi geçti.","Hava yağmurluydu ama gezi eğlenceliydi.","Hava yağmurluydu ama gezimiz zevkliydi.","Hava yağmurluydu ama gezimiz güzeldi.","Hava yağmurluydu ama gezimiz güzel geçti.","Hava yağmurluydu ama gezimiz iyi geçti.","Hava yağmurluydu ama gezimiz eğlenceliydi."]],
  ["t15.s2","Otel berbattı, hiç uyumadık.",["Otel berbattı, hiç uyuyamadık.","Otel korkunçtu, hiç uyumadık.","Otel korkunçtu, hiç uyuyamadık.","Otel çok kötüydü, hiç uyumadık.","Otel çok kötüydü, hiç uyuyamadık."]],
  ["t15.s2","Şansımız vardı, hava güneşliydi.",["Şansımız vardı, güneş vardı.","Şanslıydık, hava güneşliydi.","Şanslıydık, güneş vardı."]],
  ["t15.s2","Yemek fena değildi.",["Yemekler fena değildi."]],
  ["t15.s2","Nehir çok soğuktu, girmedim.",["Nehir çok soğuktu, suya girmedim.","Nehir çok soğuktu, nehre girmedim."]],
  ["t15.s2","Akşam sahilde ateş yaktık.",["Akşam plajda ateş yaktık.","Akşam kıyıda ateş yaktık.","Akşam deniz kenarında ateş yaktık."]],
  ["t15.s2","Dün toplantıya katıldın mı?",["Dün toplantıda mıydın?","Dünkü toplantıda mıydın?","Dün toplantıda var mıydın?","Dün toplantıya gittin mi?","Dün toplantıya geldin mi?","Dünkü toplantıya katıldın mı?"]],
  ["t15.s2","Eski mektupları saklıyorum.",["Eski mektuplarımı saklıyorum."]],
  ["t15.s2","Film çok sıkıcıydı, uyudum.",["Film çok sıkıcıydı, uyuyakaldım.","Film çok sıkıcıydı ve uyudum.","Film çok sıkıcıydı ve uyuyakaldım."]],
  ["t15.big","Dün çok yorgundum, bu yüzden erken yattım.",["Dün çok yorgundum, bu nedenle erken yattım.","Dün çok yorgundum, o yüzden erken yattım.","Dün çok yorgundum, onun için erken yattım.","Dün çok yoruldum, bu yüzden erken yattım.","Dün çok yoruldum, bu nedenle erken yattım.","Dün çok yoruldum, o yüzden erken yattım.","Dün çok yoruldum, onun için erken yattım.","Dün çok yorgundum, bu yüzden erken uyudum.","Dün çok yoruldum, bu yüzden erken uyudum."]],
  ["t15.big","Tatilde her gün yağmur yağdı ama otelimiz harikaydı.",["Tatilde her gün yağmur yağdı ama otelimiz çok güzeldi.","Tatilde her gün yağmur yağdı ama otelimiz mükemmeldi.","Tatilde her gün yağmur yağdı ama otelimiz muhteşemdi."]],
  ["t15.big","Seni iki saat önce aradım, neden telefonu açmadın?",["Seni iki saat önce aradım, neden telefona cevap vermedin?","İki saat önce seni aradım, neden telefonu açmadın?","İki saat önce seni aradım, neden telefona cevap vermedin?","Sana iki saat önce telefon ettim, neden telefonu açmadın?","Sana iki saat önce telefon ettim, neden telefona cevap vermedin?","İki saat önce sana telefon ettim, neden telefonu açmadın?","İki saat önce sana telefon ettim, neden telefona cevap vermedin?"]],
  ["t15.big","Geçen yıl İzmir'e gittik, orada arkadaşlarımızın evinde kaldık.",["Geçen yıl İzmir'e gittik, arkadaşlarımızın evinde kaldık.","Geçen sene İzmir'e gittik, arkadaşlarımızın evinde kaldık.","Geçen sene İzmir'e gittik, orada arkadaşlarımızın evinde kaldık."]],
  ["t15.big","Film sıkıcıydı, erken çıktık ve kahve içtik.",["Film sıkıcıydı, erken çıkıp kahve içtik.","Film sıkıcıydı, bu yüzden erken çıktık ve kahve içtik."]],
  ["t15.big","Kitabını okudum, çok beğendim ve kardeşime verdim.",["Kitabını okudum, çok beğendim ve erkek kardeşime verdim.","Kitabını okudum, çok beğendim ve onu kardeşime verdim.","Kitabını okudum, çok beğendim ve onu erkek kardeşime verdim.","Kitabını okudum, onu çok beğendim ve kardeşime verdim.","Kitabını okudum, onu çok beğendim ve erkek kardeşime verdim.","Kitabını okudum, onu çok beğendim ve onu kardeşime verdim.","Kitabını okudum, onu çok beğendim ve onu erkek kardeşime verdim.","Kitabını okudum, çok hoşuma gitti ve kardeşime verdim.","Kitabını okudum, çok hoşuma gitti ve erkek kardeşime verdim.","Kitabını okudum, çok hoşuma gitti ve onu kardeşime verdim.","Kitabını okudum, çok hoşuma gitti ve onu erkek kardeşime verdim."]],
  ["t16.t","masanın üstünde",["masanın üzerinde"]],
  ["t16.a","Telefon kitabın üstünde.",["Telefon kitabın üzerinde."]],
  ["t16.a","Anahtar çantanın içinde.",["Anahtar çantada."]],
  ["t16.a","Postane bankayla eczanenin arasında.",["Postane banka ve eczanenin arasında.","Postane banka ve eczane arasında."]],
  ["t16.a","Evimizin yakınında bir park var.",["Evimizin yanında park var.","Evimize yakın bir park var."]],
  ["t16.iph0","Kuyumcu Kapalıçarşı'nın içinde.",["Kuyumcu Kapalıçarşı'da."]],
  ["t16.iph0","Manav kasapla fırının arasında.",["Manav kasapla fırın arasında.","Manav kasap ile fırının arasında.","Manav kasap ile fırın arasında.","Manav kasap ve fırının arasında.","Manav kasap ve fırın arasında."]],
  ["t16.iph0","Ayasofya Sultanahmet'te bulunuyor.",["Ayasofya Sultanahmet'te."]],
  ["t16.s0","Bizim semtte güzel bir park var.",["Bizim mahallede güzel park var.","Mahallemizde güzel park var."]],
  ["t16.s0","Spor salonu apartmanın arkasında.",["Spor salonu evin arkasında.","Spor salonu binanın arkasında."]],
  ["t16.s0","Yandaki bina okul.",["Yan bina okul."]],
  ["t16.s0","Karşıdaki bakkal açık mı?",["Karşıdaki mağaza açık mı?","Karşıdaki dükkân açık mı?"]],
  ["t16.s0","Gölün kenarında yürüyüş yaptık.",["Gölün kenarında yürüdük.","Gölün kenarında dolaştık.","Göl kenarında yürüdük.","Göl kenarında dolaştık.","Göl boyunca yürüyüş yaptık.","Göl boyunca yürüdük.","Göl boyunca dolaştık."]],
  ["t16.s0","Eczane fırınla pastanenin arasında.",["Eczane fırınla pastane arasında.","Eczane fırın ile pastane arasında.","Eczane fırın ve pastanenin arasında.","Eczane fırın ve pastane arasında."]],
  ["t16.s0","Sarayın çevresinde çok ağaç var.",["Sarayın çevresinde birçok ağaç var.","Sarayın çevresinde bir sürü ağaç var.","Sarayın etrafında birçok ağaç var.","Sarayın etrafında bir sürü ağaç var."]],
  ["t16.m","Bu caddeden düz gidin.",["Bu cadde boyunca düz gidin.","Bu caddede düz gidin."]],
  ["t16.m","Köprüyü geçin, sonra sola dönün.",["Köprüyü geçin ve sonra sola dönün.","Köprüden geçin, sonra sola dönün.","Köprüden geçin ve sonra sola dönün.","Köprüyü geçip sola dönün.","Köprüden geçip sola dönün.","Köprüyü geçtikten sonra sola dönün."]],
  ["t16.m","Buraya gel, Ali!",["Ali, buraya gel!","Ali, gel buraya!","Gel buraya, Ali!"]],
  ["t16.m","Lütfen burada bekleyin.",["Lütfen burada bekler misiniz?"]],
  ["t16.m","Kapıyı açma, hava çok soğuk!",["Kapıyı açma, çok soğuk!","Kapıyı açma, dışarısı çok soğuk!"]],
  ["t16.m","Trafik ışığından sonra sağa dönün.",["Trafik ışıklarından sonra sağa dönün.","Işıklardan sonra sağa dönün."]],
  ["t16.m","Köşede durun, lütfen.",["Köşede durur musunuz, lütfen?"]],
  ["t16.iph1","Postane bankanın sağında.",["Postane bankanın sağ tarafında."]],
  ["t16.iph1","Doğu Anadolu kışın çok karlı.",["Kışın Doğu Anadolu çok karlı.","Doğu Anadolu kışın çok karlı oluyor.","Doğu Anadolu kışın çok karlı olur."]],
  ["t16.iph1","Bu saatte trafik çok yoğun.",["Bu saatlerde trafik çok yoğun.","Bu saatte çok trafik var.","Bu saatlerde çok trafik var."]],
  ["t16.s1","Dikkat! Araba geliyor!",["Dikkat et! Araba geliyor!","Dikkat edin! Araba geliyor!","Dikkatli ol! Araba geliyor!","Dikkatli olun! Araba geliyor!"]],
  ["t16.s1","Buradan aşağı inin, sonra sola dönün.",["Buradan aşağı inin ve sonra sola dönün.","Buradan aşağıya inin, sonra sola dönün.","Buradan aşağıya inin ve sonra sola dönün.","Aşağı inin ve sonra sola dönün.","Aşağıya inin, sonra sola dönün.","Aşağıya inin ve sonra sola dönün.","Buradan aşağı inip sola dönün.","Buradan aşağıya inip sola dönün."]],
  ["t16.s1","Geri dön, yanlış yoldasın!",["Geri dön, yanlış yola gidiyorsun!","Geri dön, yanlış yöne gidiyorsun!","Geri dön, yanlış gidiyorsun!"]],
  ["t16.s1","Yukarı çıkma, burada bekle!",["Yukarıya çıkma, burada bekle!"]],
  ["t16.s1","Eczane okulun solunda.",["Eczane okulun sol tarafında."]],
  ["t16.s1","Trafik ışığında durun.",["Trafik ışıklarında durun.","Işıklarda durun.","Trafik ışığının yanında durun.","Trafik ışığının önünde durun."]],
  ["t16.s1","Bu bölgede hava ılık, doğa çok güzel.",["Bu bölgede hava sıcak, doğa çok güzel."]],
  ["t16.s1","İstanbul'un bir tarafı Avrupa'da, bir tarafı Asya'da.",["İstanbul'un bir tarafı Avrupa'da, diğer tarafı Asya'da.","İstanbul'un bir tarafı Avrupa'da, öbür tarafı Asya'da.","İstanbul'un bir kısmı Avrupa'da, bir kısmı Asya'da.","İstanbul'un bir kısmı Avrupa'da, diğer kısmı Asya'da.","İstanbul'un bir yakası Avrupa'da, bir yakası Asya'da.","İstanbul'un bir yakası Avrupa'da, diğer yakası Asya'da."]],
  ["t16.n","Affedersiniz, istasyon nerede?",["Affedersiniz, tren istasyonu nerede?","Özür dilerim, istasyon nerede?","Özür dilerim, tren istasyonu nerede?"]],
  ["t16.n","Müzeye nasıl gidebilirim?",["Müzeye nasıl giderim?","Müzeye nasıl gidilir?"]],
  ["t16.n","Buradan uzak mı?",["Bu buradan uzak mı?","O buradan uzak mı?","Orası buradan uzak mı?","Uzak mı buradan?","Buraya uzak mı?"]],
  ["t16.n","Hayır, yürüyerek beş dakika.",["Hayır, beş dakika yürüyerek.","Hayır, yürüyerek beş dakika sürer.","Hayır, yürüyerek beş dakika sürüyor."]],
  ["t16.n","Köşeden dönüp düz gidin.",["Köşeden dönün ve düz gidin.","Köşeden dönün, sonra düz gidin.","Köşeyi dönüp düz gidin.","Köşeyi dönün ve düz gidin.","Köşeyi dönün, sonra düz gidin.","Köşede dönüp düz gidin.","Köşede dönün ve düz gidin.","Köşede dönün, sonra düz gidin."]],
  ["t16.n","Önce metroya binip Taksim'de inin.",["Önce metroya binin ve Taksim'de inin.","Önce metroya binin ve sonra Taksim'de inin.","Önce metroya binip sonra Taksim'de inin.","İlk önce metroya binip Taksim'de inin.","İlk önce metroya binin ve Taksim'de inin.","İlk önce metroya binin, sonra Taksim'de inin.","İlk önce metroya binin ve sonra Taksim'de inin.","İlk önce metroya binip sonra Taksim'de inin."]],
  ["t16.n","İskeleden vapura binin.",["İskeleden feribota binin.","İskelede feribota binin.","Vapura iskeleden binin.","Vapura iskelede binin."]],
  ["t16.n","Bu tramvay meydana gidiyor mu?",["Bu tramvay meydana gider mi?","Bu tramvay meydana kadar gidiyor mu?","Bu tramvay meydana kadar gider mi?"]],
  ["t16.n","Hangi durakta inmem lazım?",["Hangi durakta inmem gerek?","Hangi durakta inmem gerekiyor?","Hangi durakta inmeliyim?","Hangi durakta ineceğim?","Hangi durakta ineyim?","Hangi durakta iniyorum?"]],
  ["t16.n","Burada eczane var mı?",["Buralarda eczane var mı?"]],
  ["t16.iph2","Kadıköy'e nasıl gidebilirim?",["Kadıköy'e nasıl giderim?","Kadıköy'e nasıl gidilir?","Kadıköy'e nasıl ulaşabilirim?"]],
  ["t16.iph2","Eminönü'nde vapura binin.",["Vapura Eminönü'nde binin.","Eminönü'nden vapura binin."]],
  ["t16.iph2","Üsküdar Anadolu yakasında.",["Üsküdar Asya yakasında."]],
  ["t16.iph2","Kabataş'ta inmem lazım.",["Kabataş'ta inmem gerek.","Kabataş'ta inmem gerekiyor.","Kabataş'ta inmeliyim."]],
  ["t16.s2","Markete uğrayıp eve geliyorum.",["Markete uğrayıp eve geleceğim.","Markete uğrayıp eve gelirim.","Markete gidip eve geliyorum.","Markete gidip eve geleceğim.","Markete gidip eve gelirim.","Markete uğrayacağım ve eve geleceğim."]],
  ["t16.s2","Vapura binip karşıya geçelim.",["Vapura binip karşı tarafa geçelim.","Vapura binip karşı kıyıya geçelim.","Vapura binelim ve karşıya geçelim.","Vapura binelim ve karşı tarafa geçelim.","Vapura binelim ve karşı kıyıya geçelim.","Feribota binip karşıya geçelim.","Feribota binip karşı tarafa geçelim.","Feribota binip karşı kıyıya geçelim.","Feribota binelim ve karşıya geçelim.","Feribota binelim ve karşı tarafa geçelim.","Feribota binelim ve karşı kıyıya geçelim."]],
  ["t16.s2","Yürüyerek gitmek mümkün mü?",["Oraya yürüyerek gitmek mümkün mü?","Yürüyerek gidebilir miyim?","Yürüyerek gidebilir miyiz?","Yürüyerek gidilir mi?","Yürüyerek gidilebilir mi?","Oraya yürüyerek gidebilir miyim?","Oraya yürüyerek gidebilir miyiz?","Oraya yürüyerek gidilir mi?","Oraya yürüyerek gidilebilir mi?"]],
  ["t16.s2","Kahvaltı edip işe gittim.",["Kahvaltı ettim, işe gittim.","Kahvaltı yaptım, işe gittim.","Kahvaltı ettikten sonra işe gittim.","Kahvaltı yaptıktan sonra işe gittim."]],
  ["t16.s2","Köprüyü geçip sağa dönün.",["Köprüyü geçin ve sağa dönün.","Köprüyü geçin, sonra sağa dönün.","Köprüden geçip sağa dönün.","Köprüden geçin ve sağa dönün.","Köprüden geçin, sonra sağa dönün."]],
  ["t16.s2","Harita çok karışık, anlamıyorum.",["Harita çok karışık, onu anlamıyorum.","Harita çok karışık, anlayamıyorum.","Harita çok karışık, hiçbir şey anlamıyorum."]],
  ["t16.big","Köprüyü geçin, trafik ışığından sola dönün, eczane bankanın karşısında.",["Köprüyü geçin, trafik ışığında sola dönün, eczane bankanın karşısında.","Köprüyü geçin, trafik ışıklarından sola dönün, eczane bankanın karşısında.","Köprüyü geçin, trafik ışıklarında sola dönün, eczane bankanın karşısında.","Köprüyü geçin, ışıklardan sola dönün, eczane bankanın karşısında.","Köprüden geçin, trafik ışığından sola dönün, eczane bankanın karşısında.","Köprüden geçin, trafik ışığında sola dönün, eczane bankanın karşısında.","Köprüden geçin, trafik ışıklarından sola dönün, eczane bankanın karşısında.","Köprüden geçin, trafik ışıklarında sola dönün, eczane bankanın karşısında.","Köprüden geçin, ışıklardan sola dönün, eczane bankanın karşısında."]],
  ["t16.big","Taksiye binme, müze çok yakın, yürüyerek gidelim.",["Taksiye binme, müze çok yakın, yürüyelim.","Taksiye binme, müze çok yakın, hadi yürüyerek gidelim.","Taksiye binme, müze çok yakın, hadi yürüyelim."]],
  ["t16.big","Evimizin arkasında eski bir cami, önünde küçük bir park var.",["Evimizin arkasında eski bir cami var, önünde küçük park var.","Evimizin arkasında eski bir cami ve önünde küçük park var.","Evimizin arkasında eski bir cami var ve önünde küçük park var.","Evimizin arkasında eski bir cami, önünde ise küçük park var.","Evimizin arkasında eski bir cami var, önünde ise küçük park var."]],
  ["t16.big","Buradan düz gidip köşeden sağa dönün, otel solda.",["Buradan düz gidip köşeden sağa dönün, otel sol tarafta.","Buradan düz gidip köşede sağa dönün, otel solda.","Buradan düz gidip köşede sağa dönün, otel sol tarafta.","Buradan düz gidin ve köşeden sağa dönün, otel solda.","Buradan düz gidin ve köşeden sağa dönün, otel sol tarafta.","Buradan düz gidin ve köşede sağa dönün, otel solda.","Buradan düz gidin ve köşede sağa dönün, otel sol tarafta.","Buradan düz gidin, sonra köşeden sağa dönün, otel solda.","Buradan düz gidin, sonra köşeden sağa dönün, otel sol tarafta.","Buradan düz gidin, sonra köşede sağa dönün, otel solda.","Buradan düz gidin, sonra köşede sağa dönün, otel sol tarafta."]],
  ["t16.big","Affedersiniz, bu tramvay meydandan geçiyor mu?",["Affedersiniz, bu tramvay meydandan geçer mi?","Özür dilerim, bu tramvay meydandan geçiyor mu?"]],
  ["t16.big","Beni caminin önünde bekle, on dakika sonra geleceğim.",["Beni caminin önünde bekle, on dakika sonra gelirim.","Beni caminin önünde bekle, on dakika sonra geliyorum.","Beni caminin önünde bekle, on dakikaya geleceğim.","Beni caminin önünde bekle, on dakikaya gelirim.","Beni caminin önünde bekle, on dakikaya geliyorum."]],
  ["t16.big","Vapurdan inip postanenin yanında arkadaşımızı bekledik.",["Vapurdan inip arkadaşımızı postanenin yanında bekledik.","Vapurdan indik ve postanenin yanında arkadaşımızı bekledik.","Vapurdan indik ve arkadaşımızı postanenin yanında bekledik.","Vapurdan indikten sonra postanenin yanında arkadaşımızı bekledik.","Vapurdan indikten sonra arkadaşımızı postanenin yanında bekledik."]],
  ["диалог Диалог: где музей?","Evet, teşekkürler. Müzeye nasıl gidebilirim",["Evet, teşekkürler. Müzeye nasıl giderim","Evet, teşekkürler. Müzeye nasıl gidilir","Evet, sağ olun. Müzeye nasıl gidebilirim","Evet, sağ olun. Müzeye nasıl giderim","Evet, sağ olun. Müzeye nasıl gidilir","Evet, sağ olun. Müze nerede","Evet, lütfen. Müzeye nasıl gidebilirim","Evet, lütfen. Müzeye nasıl giderim","Evet, lütfen. Müzeye nasıl gidilir","Evet, lütfen. Müze nerede"]],
  ["диалог Диалог: где музей?","Uzak mı",["Bu uzak mı","O uzak mı","Orası uzak mı","Çok uzak mı","Müze buradan uzak mı","Orası buradan uzak mı","Buraya uzak mı"]],
  ["диалог Диалог: где музей?","Hangi durakta inmem lazım",["Hangi durakta inmem gerek","Hangi durakta inmem gerekiyor","Hangi durakta inmeliyim","Hangi durakta ineyim","Nerede inmem gerek","Nerede inmem gerekiyor","Nerede inmeliyim","Nerede ineceğim","Nerede ineyim","Nerede iniyorum"]],
  ["t17.a","Kendimi iyi hissetmiyorum.",["Kendimi pek iyi hissetmiyorum.","İyi hissetmiyorum."]],
  ["t17.a","Boğazın mı ağrıyor?",["Boğazın ağrıyor mu?"]],
  ["t17.a","Geçmiş olsun!",["Çabuk iyileşin!","Acil şifalar!"]],
  ["t17.a","Nereniz ağrıyor?",["Nereniz acıyor?"]],
  ["t17.iph0","Ne zamandan beri ateşin var?",["Ne zamandır ateşin var?","Ateşin ne zamandan beri var?","Ateşin ne zamandır var?"]],
  ["t17.iph0","Omzum ve boynum ağrıyor.",["Boynum ve omzum ağrıyor.","Omzumla boynum ağrıyor.","Omuzum ve boynum ağrıyor."]],
  ["t17.s0","Kolum ve bacağım ağrıyor.",["Kolum ve ayağım ağrıyor.","Elim ve bacağım ağrıyor.","Elim ve ayağım ağrıyor.","Kolumla bacağım ağrıyor."]],
  ["t17.s0","Midem ağrıyor, hiçbir şey yemek istemiyorum.",["Midem ağrıyor, bir şey yemek istemiyorum.","Midem ağrıyor, canım hiçbir şey istemiyor."]],
  ["t17.s0","Ne zamandır boynun ağrıyor?",["Boynun ne zamandır ağrıyor?","Boynun ne zamandan beri ağrıyor?"]],
  ["t17.s0","İki yıldır Türkçe öğreniyorum.",["İki senedir Türkçe öğreniyorum.","İki yıldan beri Türkçe öğreniyorum.","İki seneden beri Türkçe öğreniyorum.","Türkçeyi iki yıldır öğreniyorum."]],
  ["t17.s0","Sizi iyi duymuyorum.",["Sizi iyi duyamıyorum.","Sizi zor duyuyorum."]],
  ["t17.s0","Ağzınızı açın, lütfen.",["Ağzınızı açar mısınız, lütfen?"]],
  ["t17.s0","Alnın çok sıcak, ateşin var mı?",["Alnın sıcak, ateşin var mı?","Alnın sıcak, ateşin mi var?","Alnın çok sıcak, ateşin mi var?"]],
  ["t17.s0","Kendimi iyi hissetmiyorum, sanırım gribim.",["Kendimi iyi hissetmiyorum, sanırım grip oldum.","Kendimi iyi hissetmiyorum, sanırım grip oluyorum.","Kendimi iyi hissetmiyorum, galiba gribim.","Kendimi iyi hissetmiyorum, galiba grip oldum.","Kendimi iyi hissetmiyorum, galiba grip oluyorum.","Kendimi kötü hissediyorum, sanırım gribim.","Kendimi kötü hissediyorum, sanırım grip oldum.","Kendimi kötü hissediyorum, sanırım grip oluyorum.","Kendimi kötü hissediyorum, galiba gribim.","Kendimi kötü hissediyorum, galiba grip oldum.","Kendimi kötü hissediyorum, galiba grip oluyorum."]],
  ["t17.m","Doktora gitmelisin.",["Doktora gitmen gerek.","Doktora gitmen gerekiyor.","Doktora gitmen gerekir."]],
  ["t17.m","Bu ilacı günde iki kez içmelisiniz.",["Bu ilacı günde iki kez içmeniz gerek.","Bu ilacı günde iki kez içmeniz gerekiyor.","Bu ilacı günde iki defa içmeniz lazım.","Bu ilacı günde iki defa içmeniz gerek.","Bu ilacı günde iki defa içmeniz gerekiyor.","Bu ilacı günde iki kere içmelisiniz.","Bu ilacı günde iki kere içmeniz lazım.","Bu ilacı günde iki kere içmeniz gerek.","Bu ilacı günde iki kere içmeniz gerekiyor.","Bu ilacı günde iki kez almalısınız.","Bu ilacı günde iki kez kullanmalısınız."]],
  ["t17.m","Çok su içmeliyim.",["Çok su içmem gerek.","Çok su içmem gerekiyor.","Bol su içmeliyim.","Bol su içmem lazım.","Bol su içmem gerek.","Bol su içmem gerekiyor.","Bol bol su içmeliyim.","Bol bol su içmem lazım.","Bol bol su içmem gerek.","Bol bol su içmem gerekiyor."]],
  ["t17.m","Bugün dinlenmelisin.",["Bugün dinlenmen gerek.","Bugün dinlenmen gerekiyor.","Bugün dinlenmen gerekir."]],
  ["t17.m","Sigara içmemelisin.",["Sigara içmemen lazım.","Sigara içmemen gerek.","Sigara içmemen gerekiyor.","Sigara içemezsin."]],
  ["t17.m","Soğuk su içmemelisiniz.",["Soğuk su içmemeniz lazım.","Soğuk su içmemeniz gerek.","Soğuk su içmemeniz gerekiyor."]],
  ["t17.m","Murat bugün evde kalmalı.",["Murat'ın bugün evde kalması gerek.","Murat'ın bugün evde kalması gerekiyor.","Murat'ın bugün evde kalması gerekir."]],
  ["t17.m","Ne yapmalıyım?",["Ne yapmam lazım?","Ne yapmam gerek?","Ne yapmam gerekiyor?","Ne yapayım?"]],
  ["t17.m","İlacı yemekten sonra içmelisiniz.",["İlacı yemekten sonra içmeniz gerek.","İlacı yemekten sonra içmeniz gerekiyor.","İlacı yemeklerden sonra içmelisiniz.","İlacı yemeklerden sonra içmeniz lazım.","İlacı yemeklerden sonra içmeniz gerek.","İlacı yemeklerden sonra içmeniz gerekiyor.","İlacı yemekten sonra almalısınız.","İlacı tok karnına içmelisiniz."]],
  ["t17.iph1","Şikâyetiniz nedir?",["Şikâyetiniz ne?","Neyiniz var?"]],
  ["t17.iph1","Kendimi iyi hissetmiyorum.",["Kendimi kötü hissediyorum.","Kendimi pek iyi hissetmiyorum.","İyi hissetmiyorum."]],
  ["t17.iph1","Bu ilacı günde üç defa içmelisin.",["Bu ilacı günde üç defa içmen lazım.","Bu ilacı günde üç defa içmen gerek.","Bu ilacı günde üç defa içmen gerekiyor.","Bu ilacı günde üç kez içmen lazım.","Bu ilacı günde üç kez içmen gerek.","Bu ilacı günde üç kez içmen gerekiyor.","Bu ilacı günde üç kere içmelisin.","Bu ilacı günde üç kere içmen lazım.","Bu ilacı günde üç kere içmen gerek.","Bu ilacı günde üç kere içmen gerekiyor."]],
  ["t17.iph1","İlacı yemeklerden sonra içmelisin.",["İlacı yemeklerden sonra içmen lazım.","İlacı yemeklerden sonra içmen gerek.","İlacı yemeklerden sonra içmen gerekiyor.","İlacı yemekten sonra içmelisin.","İlacı yemekten sonra içmen lazım.","İlacı yemekten sonra içmen gerek.","İlacı yemekten sonra içmen gerekiyor.","İlacı tok karnına içmelisin."]],
  ["t17.iph1","Bol bol su içmelisin.",["Bol bol su içmen lazım.","Bol bol su içmen gerek.","Bol bol su içmen gerekiyor.","Bol su içmelisin.","Bol su içmen lazım.","Bol su içmen gerek.","Bol su içmen gerekiyor.","Çok su içmelisin.","Çok su içmen lazım.","Çok su içmen gerek.","Çok su içmen gerekiyor."]],
  ["t17.iph1","Kendine iyi bak!",["Kendine dikkat et!"]],
  ["t17.s1","Burada sigara içmek yasak.",["Burada sigara içilmez.","Burada sigara yasak.","Sigara içmek burada yasak."]],
  ["t17.s1","Sağlığınıza dikkat etmelisiniz.",["Sağlığınıza dikkat etmeniz lazım.","Sağlığınıza dikkat etmeniz gerek.","Sağlığınıza dikkat etmeniz gerekiyor."]],
  ["t17.s1","İki gündür çok halsizim.",["İki gündür halsizim.","İki günden beri halsizim.","İki günden beri çok halsizim."]],
  ["t17.s1","Bir ağrı kesici alabilir miyim?",["Ağrı kesici verir misiniz?","Ağrı kesici verebilir misiniz?","Bana ağrı kesici verir misiniz?","Bana ağrı kesici verebilir misiniz?"]],
  ["t17.s1","Bu hapı tok karnına içmelisiniz.",["Bu hapı tok karnına içmeniz lazım.","Bu hapı tok karnına içmeniz gerek.","Bu hapı tok karnına almalısınız.","Bu hapı yemekten sonra içmelisiniz.","Bu hapı yemekten sonra içmeniz lazım.","Bu hapı yemekten sonra içmeniz gerek.","Bu hapı yemekten sonra almalısınız.","Bu hapı yemeklerden sonra içmelisiniz.","Bu hapı yemeklerden sonra içmeniz lazım.","Bu hapı yemeklerden sonra içmeniz gerek.","Bu hapı yemeklerden sonra almalısınız.","Bu tableti tok karnına içmelisiniz.","Bu tableti yemekten sonra içmelisiniz."]],
  ["t17.s1","İğne olmak istemiyorum!",["İğne istemiyorum!"]],
  ["t17.s1","Çabuk iyileş!",["Bir an önce iyileş!","Geçmiş olsun!"]],
  ["t17.s1","Dişçiye gitmem lazım.",["Dişçiye gitmem gerekiyor.","Diş doktoruna gitmem lazım.","Diş doktoruna gitmem gerek.","Diş doktoruna gitmem gerekiyor.","Diş doktoruna gitmeliyim.","Diş hekimine gitmem lazım.","Diş hekimine gitmem gerek.","Diş hekimine gitmem gerekiyor.","Diş hekimine gitmeliyim."]],
  ["t17.s1","Bu şurubu günde üç defa iç.",["Bu şurubu günde üç kere iç."]],
  ["t17.c","Türkiye'nin en büyük şehri İstanbul.",["İstanbul Türkiye'nin en büyük şehri.","İstanbul Türkiye'nin en büyük şehridir."]],
  ["t17.c","Elif ablası kadar uzun boylu.",["Elif ablasıyla aynı boyda.","Elif ablası ile aynı boyda.","Elif ablası kadar uzun.","Elif kız kardeşi kadar uzun boylu.","Elif kardeşi kadar uzun boylu.","Elif kız kardeşiyle aynı boyda.","Elif kardeşiyle aynı boyda."]],
  ["t17.c","Sen benden daha gençsin.",["Benden küçüksün."]],
  ["t17.c","Bugün dünden daha iyiyim.",["Bugün düne göre daha iyiyim.","Bugün kendimi dünden daha iyi hissediyorum."]],
  ["t17.c","En lezzetli yemek hangisi?",["En lezzetli yemek ne?"]],
  ["t17.c","Bu bavul seninkinden daha ağır.",["Bu bavul senin bavulundan ağır.","Bu valiz seninkinden ağır.","Bu valiz senin bavulundan ağır."]],
  ["t17.iph2","Ali benden dört yaş küçük.",["Ali benden dört yaş daha küçük.","Ali benden dört yaş genç.","Ali benden dört yaş daha genç."]],
  ["t17.iph2","Benim telefonum eski, seninki yeni.",["Benim telefonum eski, senin telefonun yeni.","Benim telefonum eski, seninki ise yeni.","Benim telefonum eski, ama seninki yeni.","Benim telefonum eski, ama senin telefonun yeni.","Benim telefonum eski, ama seninki ise yeni."]],
  ["t17.s2","Senin çantan ağır, benimki hafif.",["Senin çantan ağır, benim çantam hafif.","Senin çantan ağır, benimki ise hafif.","Senin çantan ağır, ama benimki hafif.","Senin çantan ağır, ama benim çantam hafif.","Senin çantan ağır, ama benimki ise hafif."]],
  ["t17.s2","Masadaki telefon senin mi?",["Masanın üstündeki telefon senin mi?","Masadaki telefon seninki mi?","Masadaki senin telefonun mu?"]],
  ["t17.s2","Aynı otelde kalıyoruz.",["Aynı oteldeyiz."]],
  ["t17.s2","Elif herkesten daha çok çalışıyor.",["Elif herkesten daha fazla çalışıyor.","Elif en çok çalışıyor.","En çok Elif çalışıyor."]],
  ["t17.s2","Bugünkü hava dünkünden daha güzel.",["Bugünkü hava dünkünden daha iyi.","Bugün hava dünden daha güzel.","Bugün hava dünden daha iyi.","Bugün hava dünkünden daha güzel.","Bugün hava dünkünden daha iyi.","Bugünkü hava dünkü havadan daha güzel.","Bugünkü hava dünkü havadan daha iyi."]],
  ["t17.s2","En iyi arkadaşım benden dört yaş küçük.",["En iyi arkadaşım benden dört yaş daha küçük.","En iyi arkadaşım benden dört yaş genç.","En iyi arkadaşım benden dört yaş daha genç."]],
  ["t17.s2","Bu iki kelime çok farklı.",["Bu iki kelime çok değişik.","Bu iki kelime birbirinden çok farklı."]],
  ["t17.big","Üç gündür başım ağrıyor, doktora gitmem lazım.",["Üç gündür başım ağrıyor, doktora gitmem gerek.","Üç gündür başım ağrıyor, doktora gitmem gerekiyor.","Üç günden beri başım ağrıyor, doktora gitmem lazım.","Üç günden beri başım ağrıyor, doktora gitmeliyim.","Üç günden beri başım ağrıyor, doktora gitmem gerek.","Üç günden beri başım ağrıyor, doktora gitmem gerekiyor.","Başım üç gündür ağrıyor, doktora gitmem lazım.","Başım üç gündür ağrıyor, doktora gitmeliyim."]],
  ["t17.big","Bu ilaç daha pahalı ama ondan daha iyi değil.",["Bu ilaç daha pahalı ama o ilaçtan daha iyi değil.","Bu ilaç daha pahalı ama diğerinden daha iyi değil."]],
  ["t17.big","Kardeşim benden iki yaş küçük ama benim kadar uzun boylu.",["Kardeşim benden iki yaş küçük ama benimle aynı boyda.","Kardeşim benden iki yaş daha küçük ama benim kadar uzun boylu.","Kardeşim benden iki yaş daha küçük ama benimle aynı boyda.","Erkek kardeşim benden iki yaş küçük ama benim kadar uzun boylu.","Erkek kardeşim benden iki yaş küçük ama benimle aynı boyda.","Erkek kardeşim benden iki yaş daha küçük ama benim kadar uzun boylu.","Erkek kardeşim benden iki yaş daha küçük ama benimle aynı boyda."]],
  ["t17.big","Dün ateşim vardı, bugün daha iyiyim ama çok öksürüyorum.",["Dün ateşim vardı, bugün kendimi daha iyi hissediyorum ama çok öksürüyorum.","Dün ateşim vardı, ama bugün daha iyiyim ama çok öksürüyorum.","Dün ateşim vardı, ama bugün kendimi daha iyi hissediyorum ama çok öksürüyorum."]],
  ["t17.big","Sigara içmemelisin ve her gün bir saat yürümelisin.",["Sigara içmemelisin, her gün bir saat yürüyüş yapmalısın.","Sigara içmemen ve her gün bir saat yürümen lazım.","Sigara içmemen ve her gün bir saat yürümen gerek."]],
  ["t17.big","Türkiye'nin en güzel şehri hangisi? Bence İzmir.",["Türkiye'nin en güzel şehri hangisi? Bana göre İzmir.","Türkiye'nin en güzel şehri neresi? Bence İzmir.","Türkiye'nin en güzel şehri neresi? Bana göre İzmir.","Türkiye'de en güzel şehir hangisi? Bence İzmir.","Türkiye'de en güzel şehir hangisi? Bana göre İzmir.","Türkiye'de en güzel şehir neresi? Bence İzmir.","Türkiye'de en güzel şehir neresi? Bana göre İzmir."]],
  ["t17.big","Karnı ağrıyor, çünkü çok tatlı yedi.",["Karnı ağrıyor, çünkü çok fazla tatlı yedi.","Karnı ağrıyor, çünkü o çok tatlı yedi.","Karnı ağrıyor, çünkü o çok fazla tatlı yedi.","Onun karnı ağrıyor, çünkü çok tatlı yedi.","Onun karnı ağrıyor, çünkü çok fazla tatlı yedi.","Onun karnı ağrıyor, çünkü o çok tatlı yedi.","Onun karnı ağrıyor, çünkü o çok fazla tatlı yedi.","Midesi ağrıyor, çünkü çok tatlı yedi.","Midesi ağrıyor, çünkü çok fazla tatlı yedi.","Midesi ağrıyor, çünkü o çok tatlı yedi.","Midesi ağrıyor, çünkü o çok fazla tatlı yedi."]],
  ["диалог Диалог: в аптеке","Merhaba. Boğazım ağrıyor ve öksürüyorum",["Merhabalar. Boğazım ağrıyor, öksürüyorum","İyi akşamlar. Boğazım ağrıyor, öksürüyorum"]],
  ["диалог Диалог: в аптеке","Hayır, ateşim yok",["Yok","Yok, ateşim yok","Hayır, ateş yok"]],
  ["диалог Диалог: в аптеке","Yemekten önce mi, yemekten sonra mı",["Yemekten önce mi, yemeklerden sonra mı","Yemekten önce mi yoksa yemekten sonra mı","Yemekten önce mi yoksa yemeklerden sonra mı","Yemekten önce mi yoksa sonra mı","Yemeklerden önce mi, yemekten sonra mı","Yemeklerden önce mi, yemeklerden sonra mı","Yemeklerden önce mi, sonra mı","Yemeklerden önce mi yoksa yemekten sonra mı","Yemeklerden önce mi yoksa yemeklerden sonra mı","Yemeklerden önce mi yoksa sonra mı","Aç karnına mı, tok karnına mı","Aç karnına mı yoksa tok karnına mı"]],
  ["диалог Диалог: в аптеке","Teşekkürler. Bu ne kadar",["Teşekkürler. Kaç lira","Teşekkürler. Bunun fiyatı ne","Sağ olun. Bu ne kadar","Sağ olun. Ne kadar","Sağ olun. Bu kaç lira","Sağ olun. Kaç lira","Sağ olun. Bunun fiyatı ne"]],
  ["t18.a","Pasaportunuzu alabilir miyim?",["Pasaportunuzu görebilir miyim?","Pasaportunuza bakabilir miyim?"]],
  ["t18.a","Burada fotoğraf çekebilir miyim?",["Burada fotoğraf çekebilir miyiz?","Burada fotoğraf çekmek mümkün mü?"]],
  ["t18.a","Bana yardım edebilir misiniz?",["Yardım edebilir misiniz?","Yardım eder misiniz?","Yardımcı olabilir misiniz?","Bana yardım eder misiniz?","Bana yardımcı olabilir misiniz?"]],
  ["t18.a","Hesabı alabilir miyim, lütfen?",["Hesabı alabilir miyim?","Hesabı alabilir miyiz?","Lütfen hesabı alabilir miyiz?","Hesabı getirir misiniz, lütfen?","Hesabı getirebilir misiniz, lütfen?"]],
  ["t18.a","Bavulu odaya getirebilir misiniz?",["Bavulu odaya götürebilir misiniz?","Bavulu odaya getirir misiniz?","Bavulu odama getirebilir misiniz?","Bavulu odama götürebilir misiniz?","Bavulu odama getirir misiniz?","Bavulumu odaya getirebilir misiniz?","Bavulumu odaya götürebilir misiniz?","Bavulumu odaya getirir misiniz?","Bavulumu odama getirebilir misiniz?","Bavulumu odama götürebilir misiniz?","Bavulumu odama getirir misiniz?","Valizi odaya getirebilir misiniz?","Valizi odaya götürebilir misiniz?","Valizi odaya getirir misiniz?","Valizi odama getirebilir misiniz?","Valizi odama götürebilir misiniz?","Valizi odama getirir misiniz?","Valizimi odaya getirebilir misiniz?","Valizimi odaya götürebilir misiniz?","Valizimi odaya getirir misiniz?","Valizimi odama getirebilir misiniz?","Valizimi odama götürebilir misiniz?","Valizimi odama getirir misiniz?"]],
  ["t18.a","Bir havlu daha alabilir miyim?",["Bir havlu daha alabilir miyiz?","Bir havlu daha verebilir misiniz?","Bir havlu daha verir misiniz?","Bir havlu daha getirebilir misiniz?","Bir havlu daha getirir misiniz?","Bir tane daha havlu alabilir miyim?","Bir havlu daha rica edebilir miyim?"]],
  ["t18.a","Kartla ödeyebilir miyim?",["Kredi kartıyla ödeyebilir miyim?","Kart ile ödeyebilir miyim?","Kartla ödeyebilir miyiz?","Kartla ödeme yapabilir miyim?"]],
  ["t18.a","Biraz yavaş konuşabilir misiniz?",["Daha yavaş konuşabilir misiniz?","Biraz yavaş konuşur musunuz?","Biraz daha yavaş konuşur musunuz?","Daha yavaş konuşur musunuz?"]],
  ["t18.a","Kahvaltıyı kaçta yapabiliriz?",["Kahvaltıyı saat kaçta yapabiliriz?","Saat kaçta kahvaltı yapabiliriz?","Saat kaçta kahvaltı edebiliriz?","Kaçta kahvaltı yapabiliriz?","Kaçta kahvaltı edebiliriz?"]],
  ["t18.iph0","Oda numaranız kaç?",["Oda numaranız ne?","Oda numaranız nedir?","Odanızın numarası kaç?","Kaç numaralı odada kalıyorsunuz?"]],
  ["t18.iph0","Buyurun, anahtarlarınız.",["Anahtarlarınız, buyurun.","Buyurun, anahtarlarınız burada.","İşte anahtarlarınız."]],
  ["t18.iph0","Havuz saat kaçta açılıyor?",["Havuz kaçta açılıyor?","Kaçta açılıyor havuz?","Saat kaçta açılıyor havuz?","Kaçta havuz açılıyor?","Saat kaçta havuz açılıyor?"]],
  ["t18.o","İki kişilik bir oda istiyorum.",["Çift kişilik oda istiyorum."]],
  ["t18.o","Kahvaltı dahil mi?",["Kahvaltı fiyata dahil mi?","Fiyata kahvaltı dahil mi?"]],
  ["t18.o","Oda deniz manzaralı mı?",["Bu oda deniz manzaralı mı?","Deniz manzaralı oda mı?","Odanın deniz manzarası var mı?","Deniz manzaralı oda var mı?"]],
  ["t18.o","Üç gece kalacağız.",["Üç gece kalıyoruz."]],
  ["t18.o","İnternet şifresi ne?",["İnternet şifresi nedir?","İnternetin şifresi nedir?","Wi-Fi şifresi ne?","Wi-Fi şifresi nedir?"]],
  ["t18.o","Çıkış saat kaçta?",["Çıkış kaçta?","Çıkış saati kaç?","Çıkış saati kaçta?","Çıkış saati ne?","Kaçta çıkış yapmamız lazım?","Kaçta çıkış yapmamız gerekiyor?","Saat kaçta çıkış yapmamız lazım?","Saat kaçta çıkış yapmamız gerekiyor?"]],
  ["t18.o","Odamız temiz değil.",["Odamız temizlenmedi.","Odamızı temizlemediler."]],
  ["t18.s0","Oda numaranız üç yüz on iki.",["Odanızın numarası üç yüz on iki."]],
  ["t18.s0","Adresinizi yazabilir misiniz?",["Adresinizi yazar mısınız?"]],
  ["t18.s0","Rezervasyonumu kontrol edebilir misiniz?",["Rezervasyonumu kontrol eder misiniz?","Rezervasyonuma bakabilir misiniz?","Rezervasyonuma bakar mısınız?"]],
  ["t18.s0","Giriş saat kaçta?",["Giriş kaçta?","Giriş saati kaç?","Giriş saati kaçta?","Giriş saati ne?"]],
  ["t18.s0","Buraya oturabilir miyim?",["Burada oturabilir miyim?"]],
  ["t18.s0","Bavulumu burada bırakabilir miyim?",["Bavulu burada bırakabilir miyim?","Bavulu buraya bırakabilir miyim?","Valizimi burada bırakabilir miyim?","Valizimi buraya bırakabilir miyim?","Valizi burada bırakabilir miyim?","Valizi buraya bırakabilir miyim?","Burada bavulumu bırakabilir miyim?","Buraya bavulumu bırakabilir miyim?"]],
  ["t18.s0","Kahvaltı fiyata dahil mi?",["Fiyata kahvaltı dahil mi?"]],
  ["t18.s0","Temiz bir havlu alabilir miyim?",["Temiz bir havlu verebilir misiniz?","Temiz bir havlu verir misiniz?","Temiz bir havlu getirebilir misiniz?","Temiz bir havlu getirir misiniz?","Bana temiz bir havlu verebilir misiniz?","Bana temiz bir havlu verir misiniz?","Bana temiz bir havlu getirebilir misiniz?","Bana temiz bir havlu getirir misiniz?"]],
  ["t18.s0","Havuz akşam kaça kadar açık?",["Havuz akşam saat kaça kadar açık?","Havuz akşamları kaça kadar açık?","Havuz akşamları saat kaça kadar açık?","Havuz kaça kadar açık?"]],
  ["t18.g","Ne alırsınız?",["Ne alacaksınız?","Ne istersiniz?","Ne istiyorsunuz?","Ne sipariş edeceksiniz?","Ne sipariş edersiniz?","Ne arzu edersiniz?"]],
  ["t18.g","Ben balık ve salata alırım.",["Balık ve salata alacağım.","Balık ve salata alayım.","Balık ve salata alıyorum.","Balık ve salata istiyorum.","Balıkla salata alırım."]],
  ["t18.g","Çay ister misiniz?",["Biraz çay ister misiniz?","Çay içer misiniz?","Çay alır mısınız?"]],
  ["t18.g","Kahvenizi nasıl içersiniz?",["Kahvenizi nasıl içiyorsunuz?","Kahveyi nasıl içersiniz?","Kahveyi nasıl içiyorsunuz?","Nasıl kahve içersiniz?","Nasıl kahve içiyorsunuz?","Kahveniz nasıl olsun?"]],
  ["t18.g","Hesap lütfen!",["Hesabı alabilir miyim?","Hesabı alabilir miyiz?","Hesabı lütfen!","Hesabı alalım lütfen!"]],
  ["t18.g","Yemekte et var mı? Ben et yemiyorum.",["Yemekte et var mı? Ben et yemem.","Bu yemekte et var mı? Ben et yemiyorum.","Bu yemekte et var mı? Ben et yemem.","Yemeğin içinde et var mı? Ben et yemiyorum.","Yemeğin içinde et var mı? Ben et yemem.","Bunun içinde et var mı? Ben et yemiyorum.","Bunun içinde et var mı? Ben et yemem."]],
  ["t18.g","Bir çatal daha, lütfen.",["Bir çatal daha alabilir miyim?","Bir çatal daha alabilir miyim, lütfen?","Bir tane daha çatal, lütfen.","Bir çatal daha verir misiniz?","Bir çatal daha verir misiniz, lütfen?","Bir çatal daha getirir misiniz?","Bir çatal daha getirir misiniz, lütfen?"]],
  ["t18.g","Pencere kenarında bir masa var mı?",["Cam kenarında masa var mı?","Pencerenin yanında masa var mı?","Pencere yanında masa var mı?"]],
  ["t18.g","Tatlı istemem, teşekkürler.",["Teşekkürler, tatlı istemiyorum.","Teşekkürler, tatlı istemem.","Tatlı almayacağım, teşekkürler.","Tatlı almayayım, teşekkürler."]],
  ["t18.g","Ellerinize sağlık!",["Elinize sağlık!"]],
  ["t18.iph1","İki kişiyiz, masa var mı?",["İki kişiyiz, boş masa var mı?","İki kişiyiz, yer var mı?","İki kişiyiz, boş yer var mı?","İki kişiyiz, masanız var mı?"]],
  ["t18.iph1","Başka bir siparişiniz var mı?",["Başka bir şey var mı?","Başka bir şey ister misiniz?","Başka bir şey istiyor musunuz?","Başka bir şey alır mısınız?","Başka bir isteğiniz var mı?"]],
  ["t18.iph1","Bugün ben ısmarlıyorum!",["Bugün benden!","Bugün hesap benden!"]],
  ["t18.iph1","Akşam balık restoranına gidelim!",["Akşam balık lokantasına gidelim!","Akşam balıkçıya gidelim!","Bu akşam balık restoranına gidelim!","Bu akşam balık lokantasına gidelim!","Bu akşam balıkçıya gidelim!","Hadi akşam balık restoranına gidelim!","Hadi akşam balık lokantasına gidelim!","Hadi akşam balıkçıya gidelim!"]],
  ["t18.s1","İçecek ne alırsınız?",["İçecek ne alacaksınız?","Ne içeceksiniz?","Ne içmek istersiniz?","Ne içmek istiyorsunuz?","İçecek olarak ne alırsınız?"]],
  ["t18.s1","Bir bıçak daha alabilir miyim?",["Bir bıçak daha alabilir miyiz?","Bir bıçak daha verebilir misiniz?","Bir bıçak daha verir misiniz?","Bir bıçak daha getirebilir misiniz?","Bir bıçak daha getirir misiniz?","Bir tane daha bıçak alabilir miyim?"]],
  ["t18.s1","Bugün ben ısmarlıyorum.",["Bugün benden.","Bugün hesap benden."]],
  ["t18.s1","Et yemem, balık yerim.",["Et yemem, ama balık yerim.","Et yemiyorum, balık yiyorum.","Et yemiyorum, ama balık yiyorum."]],
  ["t18.s1","Yarın seni ararım.",["Yarın seni arayacağım.","Yarın sana telefon ederim.","Yarın sana telefon edeceğim."]],
  ["t18.s1","Bir çay daha içer misiniz?",["Biraz daha çay içer misiniz?","Daha çay içer misiniz?","Bir çay daha ister misiniz?","Bir çay daha alır mısınız?","Biraz daha çay ister misiniz?","Biraz daha çay alır mısınız?"]],
  ["t18.s1","Hesabı alabilir miyiz?",["Hesabı getirir misiniz?","Hesabı getirebilir misiniz?","Hesabı alabilir miyiz, lütfen?"]],
  ["t18.s1","Menüyü alabilir miyim?",["Menüyü görebilir miyim?","Menüyü verir misiniz?","Menüyü getirir misiniz?","Menüyü verebilir misiniz?","Menüyü getirebilir misiniz?","Bana menüyü verir misiniz?","Bana menüyü getirir misiniz?","Bana menüyü verebilir misiniz?","Bana menüyü getirebilir misiniz?"]],
  ["t18.n","Odayı bulamıyorum.",["Odamı bulamıyorum."]],
  ["t18.n","İnternete bağlanamıyoruz.",["İnternete giremiyoruz."]],
  ["t18.n","Klima çalışmıyor.",["Klima bozuk."]],
  ["t18.n","Bavulum kayıp.",["Bavulum kayboldu.","Valizim kayıp.","Valizim kayboldu.","Valizim yok."]],
  ["t18.n","Duş bozuk, su yok.",["Duş bozuldu, su yok.","Duş çalışmıyor, su yok.","Duş kırık, su yok."]],
  ["t18.iph2","Oda çok havasız, pencere açılmıyor.",["Oda çok havasız, cam açılmıyor.","Oda çok havasız ve pencere açılmıyor.","Oda çok havasız ve cam açılmıyor.","Odamız çok havasız, pencere açılmıyor.","Odamız çok havasız, cam açılmıyor.","Odamız çok havasız ve pencere açılmıyor.","Odamız çok havasız ve cam açılmıyor."]],
  ["t18.iph2","Şoför bizi havaalanında karşılayacak.",["Şoför bizi havalimanında karşılayacak.","Bizi havaalanında şoför karşılayacak.","Bizi havalimanında şoför karşılayacak."]],
  ["t18.iph2","Şoför bizi otele götürdü.",["Şoför bizi otele getirdi.","Şoför bizi otele bıraktı."]],
  ["t18.iph2","Gece çok gürültü var.",["Gece çok gürültü oluyor.","Geceleri çok gürültü var.","Geceleri çok gürültü oluyor.","Gece çok gürültülü.","Geceleri çok gürültülü."]],
  ["t18.iph2","Lütfen bavulu resepsiyonda bırakın.",["Lütfen bavulu resepsiyona bırakın.","Lütfen bavulunuzu resepsiyonda bırakın.","Lütfen bavulunuzu resepsiyona bırakın.","Lütfen valizi resepsiyonda bırakın.","Lütfen valizi resepsiyona bırakın.","Lütfen valizinizi resepsiyonda bırakın.","Lütfen valizinizi resepsiyona bırakın."]],
  ["t18.iph2","Çilingir çağırabilir misiniz?",["Çilingir çağırır mısınız?"]],
  ["t18.e","Uçağımız iki saat gecikti.",["Uçağımız iki saat rötar yaptı.","Uçağımız iki saat geç kaldı."]],
  ["t18.e","Transferi bekliyoruz, şoför nerede?",["Transfer bekliyoruz, şoför nerede?"]],
  ["t18.e","Bizi havalimanından kim alacak?",["Bizi havaalanından kim alacak?","Bizi kim havalimanından alacak?","Bizi kim havaalanından alacak?","Kim bizi havalimanından alacak?","Kim bizi havaalanından alacak?"]],
  ["t18.e","Odamızı değiştirebilir misiniz?",["Odamızı değiştirir misiniz?","Bize başka bir oda verebilir misiniz?","Bize başka bir oda verir misiniz?"]],
  ["t18.e","Bagajımı kaybettim.",["Bagajım kayboldu.","Bavulumu kaybettim.","Valizimi kaybettim."]],
  ["t18.e","Bir sorun var, yardım edebilir misiniz?",["Bir sorun var, bana yardım edebilir misiniz?","Bir sorun var, yardım eder misiniz?","Bir sorun var, yardımcı olabilir misiniz?","Bir problem var, yardım edebilir misiniz?","Bir problem var, bana yardım edebilir misiniz?","Bir problem var, yardım eder misiniz?","Bir problem var, yardımcı olabilir misiniz?","Bir sorunum var, yardım edebilir misiniz?","Bir sorunum var, bana yardım edebilir misiniz?","Bir sorunum var, yardım eder misiniz?","Bir sorunum var, yardımcı olabilir misiniz?","Bir problemim var, yardım edebilir misiniz?","Bir problemim var, bana yardım edebilir misiniz?","Bir problemim var, yardım eder misiniz?","Bir problemim var, yardımcı olabilir misiniz?"]],
  ["t18.e","Uçuşumuz kaçta?",["Uçağımız kaçta?","Uçağımız saat kaçta?","Uçağımız kaçta kalkıyor?","Uçağımız saat kaçta kalkıyor?"]],
  ["t18.e","Polisi arayabilir misiniz?",["Polisi arar mısınız?","Polise telefon edebilir misiniz?","Polise telefon eder misiniz?","Polis çağırabilir misiniz?","Polis çağırır mısınız?","Polisi çağırabilir misiniz?","Polisi çağırır mısınız?"]],
  ["t18.s2","Yolculuk nasıl geçti?",["Yolculuk nasıldı?","Yolculuğun nasıl geçti?","Yolculuğun nasıldı?","Yolculuğunuz nasıldı?","Gezi nasıl geçti?","Gezi nasıldı?","Gezin nasıl geçti?","Gezin nasıldı?","Geziniz nasıl geçti?","Geziniz nasıldı?","Seyahat nasıl geçti?","Seyahat nasıldı?","Seyahatin nasıl geçti?","Seyahatin nasıldı?","Seyahatiniz nasıl geçti?","Seyahatiniz nasıldı?"]],
  ["t18.s2","Özür dilerim, dün gelemedim.",["Kusura bakma, dün gelemedim.","Kusura bakmayın, dün gelemedim.","Affedersiniz, dün gelemedim.","Affedersin, dün gelemedim.","Üzgünüm, dün gelemedim.","Dün gelemedim, özür dilerim."]],
  ["t18.s2","Odadaki lamba kırık.",["Odamdaki lamba kırık.","Odamızdaki lamba kırık."]],
  ["t18.s2","Kapıyı açamıyorum, yardım edebilir misiniz?",["Kapıyı açamıyorum, bana yardım edebilir misiniz?","Kapıyı açamıyorum, yardım eder misiniz?","Kapıyı açamıyorum, bana yardım eder misiniz?","Kapıyı açamıyorum, yardımcı olabilir misiniz?"]],
  ["t18.s2","Bagajım kayıp, ne yapmalıyım?",["Bagajım kayıp, ne yapmam lazım?","Bagajım kayıp, ne yapmam gerek?","Bagajım kayıp, ne yapayım?","Bagajım kayboldu, ne yapmalıyım?","Bagajım kayboldu, ne yapmam lazım?","Bagajım kayboldu, ne yapmam gerek?","Bagajım kayboldu, ne yapayım?"]],
  ["t18.s2","Bu gece hiç uyuyamadım, çok gürültü vardı.",["Bu gece hiç uyuyamadım, çok gürültülüydü.","Bu gece hiç uyumadım, çok gürültü vardı.","Bu gece hiç uyumadım, çok gürültülüydü.","Dün gece hiç uyuyamadım, çok gürültü vardı.","Dün gece hiç uyuyamadım, çok gürültülüydü.","Dün gece hiç uyumadım, çok gürültü vardı.","Dün gece hiç uyumadım, çok gürültülüydü."]],
  ["t18.s2","Odamı değiştirmek istiyorum.",["Odayı değiştirmek istiyorum.","Başka bir oda istiyorum."]],
  ["t18.s2","Yavaş konuşun, anlayamıyorum.",["Daha yavaş konuşun, anlamıyorum.","Daha yavaş konuşun, anlayamıyorum.","Biraz daha yavaş konuşun, anlamıyorum.","Biraz daha yavaş konuşun, anlayamıyorum.","Lütfen daha yavaş konuşun, anlamıyorum.","Lütfen daha yavaş konuşun, anlayamıyorum."]],
  ["t18.s2","İnternete bağlanamıyorum.",["İnternete giremiyorum."]],
  ["t18.big","Odamızda klima çalışmıyor, bize başka bir oda verebilir misiniz?",["Odamızda klima çalışmıyor, başka bir oda verebilir misiniz?","Odamızda klima çalışmıyor, başka bir oda verir misiniz?","Odamızda klima çalışmıyor, bize başka bir oda verir misiniz?","Odamızdaki klima çalışmıyor, başka bir oda verebilir misiniz?","Odamızdaki klima çalışmıyor, başka bir oda verir misiniz?","Odamızdaki klima çalışmıyor, bize başka bir oda verebilir misiniz?","Odamızdaki klima çalışmıyor, bize başka bir oda verir misiniz?","Odamızın kliması çalışmıyor, başka bir oda verebilir misiniz?","Odamızın kliması çalışmıyor, başka bir oda verir misiniz?","Odamızın kliması çalışmıyor, bize başka bir oda verebilir misiniz?","Odamızın kliması çalışmıyor, bize başka bir oda verir misiniz?"]],
  ["t18.big","Bavulumu bulamıyorum, uçağım iki saat önce geldi.",["Bavulumu bulamıyorum, uçağım iki saat önce indi.","Valizimi bulamıyorum, uçağım iki saat önce geldi.","Valizimi bulamıyorum, uçağım iki saat önce indi."]],
  ["t18.big","Pencere kenarında bir masa istiyoruz, dört kişiyiz.",["Cam kenarında masa istiyoruz, dört kişiyiz.","Pencerenin yanında masa istiyoruz, dört kişiyiz."]],
  ["t18.big","Ben et yemiyorum, etsiz bir yemek var mı?",["Ben et yemiyorum, etsiz bir şey var mı?","Ben et yemem, etsiz bir yemek var mı?","Ben et yemem, etsiz bir şey var mı?"]],
  ["t18.big","Dün rezervasyon yaptım ama adımı bulamıyorlar.",["Dün rezervasyon yaptırdım ama adımı bulamıyorlar.","Dün rezervasyon yaptırdım ama ismimi bulamıyorlar."]],
  ["t18.big","Yarın sabah altıda havalimanına gitmemiz lazım, bize taksi bulabilir misiniz?",["Yarın sabah altıda havalimanına gitmemiz lazım, bize taksi çağırabilir misiniz?","Yarın sabah altıda havalimanına gitmemiz gerek, bize taksi bulabilir misiniz?","Yarın sabah altıda havalimanına gitmemiz gerek, bize taksi çağırabilir misiniz?","Yarın sabah altıda havalimanına gitmemiz gerekiyor, bize taksi bulabilir misiniz?","Yarın sabah altıda havalimanına gitmemiz gerekiyor, bize taksi çağırabilir misiniz?","Yarın sabah altıda havalimanına gitmeliyiz, bize taksi bulabilir misiniz?","Yarın sabah altıda havalimanına gitmeliyiz, bize taksi çağırabilir misiniz?","Yarın sabah altıda havaalanına gitmemiz lazım, bize taksi bulabilir misiniz?","Yarın sabah altıda havaalanına gitmemiz lazım, bize taksi çağırabilir misiniz?","Yarın sabah altıda havaalanına gitmemiz gerek, bize taksi bulabilir misiniz?","Yarın sabah altıda havaalanına gitmemiz gerek, bize taksi çağırabilir misiniz?","Yarın sabah altıda havaalanına gitmemiz gerekiyor, bize taksi bulabilir misiniz?","Yarın sabah altıda havaalanına gitmemiz gerekiyor, bize taksi çağırabilir misiniz?","Yarın sabah altıda havaalanına gitmeliyiz, bize taksi bulabilir misiniz?","Yarın sabah altıda havaalanına gitmeliyiz, bize taksi çağırabilir misiniz?"]],
  ["t18.big","Yemek çok lezzetliydi, ellerinize sağlık, hesabı alabilir miyiz?",["Yemek çok lezzetliydi, ellerinize sağlık, hesabı alabilir miyim?","Yemek çok lezzetliydi, elinize sağlık, hesabı alabilir miyiz?","Yemek çok lezzetliydi, elinize sağlık, hesabı alabilir miyim?","Yemek çok güzeldi, ellerinize sağlık, hesabı alabilir miyiz?","Yemek çok güzeldi, ellerinize sağlık, hesabı alabilir miyim?","Yemek çok güzeldi, elinize sağlık, hesabı alabilir miyiz?","Yemek çok güzeldi, elinize sağlık, hesabı alabilir miyim?"]],
  ["диалог Диалог: заселение","Merhaba. Rezervasyonum var",["Merhaba. Bir rezervasyonum var","Hoş bulduk. Bir rezervasyonum var","İyi günler. Bir rezervasyonum var","Merhabalar. Rezervasyonum var","Merhabalar. Bir rezervasyonum var","İyi akşamlar. Rezervasyonum var","İyi akşamlar. Bir rezervasyonum var"]],
  ["диалог Диалог: заселение","Tabii, buyurun. Kahvaltı dahil mi",["Tabii, buyurun. Kahvaltı fiyata dahil mi","Buyurun. Kahvaltı fiyata dahil mi","Tabii ki, buyurun. Kahvaltı dahil mi","Tabii ki, buyurun. Kahvaltı fiyata dahil mi","Elbette, buyurun. Kahvaltı dahil mi","Elbette, buyurun. Kahvaltı fiyata dahil mi","Tabii. Kahvaltı dahil mi","Tabii. Kahvaltı fiyata dahil mi"]],
  ["диалог Диалог: заселение","İnternet şifresi ne",["İnternet şifresi nedir","İnternetin şifresi nedir","Wi-Fi şifresi ne","Wi-Fi şifresi nedir"]],
  ["диалог Диалог: заселение","Bir havlu daha alabilir miyim",["Bir havlu daha alabilir miyiz","Bir havlu daha verebilir misiniz","Bir havlu daha verir misiniz","Bir havlu daha getirebilir misiniz","Bir tane daha havlu alabilir miyim"]],
  ["диалог Диалог: где мой чемодан","Evet, bavulumu bulamıyorum",["Evet, valizimi bulamıyorum","Evet, var. Bavulumu bulamıyorum","Bavulumu bulamıyorum"]],
  ["диалог Диалог: где мой чемодан","Minsk'ten geldim, uçak gecikti",["Minsk'ten geldim, uçak rötar yaptı","Minsk'ten geldim, uçağım gecikti","Minsk'ten geldim, uçağım rötar yaptı","Minsk'ten geldim, uçağımız gecikti","Minsk'ten geldim, uçağımız rötar yaptı","Minsk'ten geliyorum, uçak gecikti","Minsk'ten geliyorum, uçak rötar yaptı","Minsk'ten geliyorum, uçağım gecikti","Minsk'ten geliyorum, uçağım rötar yaptı","Minsk'ten geliyorum, uçağımız gecikti","Minsk'ten geliyorum, uçağımız rötar yaptı","Minsk uçağıyla geldim, uçak rötar yaptı","Minsk uçağıyla geldim, uçağım gecikti","Minsk uçağıyla geldim, uçağım rötar yaptı","Minsk uçağıyla geldim, uçağımız gecikti","Minsk uçağıyla geldim, uçağımız rötar yaptı","Minsk'ten geldim uçak geç kaldı","Minsk'ten geldim ama uçak gecikti","Minsk'ten geldim ama uçak geç kaldı","Minsk'ten geldim ve uçak gecikti","Minsk'ten geldim ve uçak geç kaldı"]],
  ["диалог Диалог: где мой чемодан","Büyük ve mavi. Bana yardım edebilir misiniz",["Büyük ve mavi. Bana yardım eder misiniz","Büyük ve mavi. Yardım eder misiniz","Büyük ve mavi. Bana yardımcı olabilir misiniz","Büyük ve mavi. Yardımcı olabilir misiniz","Büyük mavi bir bavul. Bana yardım edebilir misiniz","Büyük mavi bir bavul. Yardım edebilir misiniz","Büyük mavi bir bavul. Bana yardım eder misiniz","Büyük mavi bir bavul. Yardım eder misiniz","Büyük mavi bir bavul. Bana yardımcı olabilir misiniz","Büyük mavi bir bavul. Yardımcı olabilir misiniz","Bavulum büyük ve mavi. Bana yardım edebilir misiniz","Bavulum büyük ve mavi. Yardım edebilir misiniz","Bavulum büyük ve mavi. Bana yardım eder misiniz","Bavulum büyük ve mavi. Yardım eder misiniz","Bavulum büyük ve mavi. Bana yardımcı olabilir misiniz","Bavulum büyük ve mavi. Yardımcı olabilir misiniz"]],
  ["t17.s0","Ağzınızı açın, lütfen.",["Ağzınızı açar mısınız?","Lütfen ağzınızı açar mısınız?"]],
  ["фразы","Merhaba",["Merhabalar"]],
  ["фразы","Selam",["Selamlar"]],
  ["фразы","Nasılsınız?",["İyi misiniz?","Nasıl gidiyor?"]],
  ["фразы","İyiyim, teşekkürler. Siz nasılsınız?",["İyiyim, teşekkürler. Ya siz?","İyiyim, teşekkürler. Ya siz nasılsınız?","Teşekkürler, iyiyim. Siz nasılsınız?","Teşekkürler, iyiyim. Ya siz?","Teşekkürler, iyiyim. Ya siz nasılsınız?","İyiyim, sağ olun. Siz nasılsınız?","İyiyim, sağ olun. Ya siz?","İyiyim, sağ olun. Ya siz nasılsınız?"]],
  ["фразы","Ne haber?",["Ne var ne yok?","Naber?","Nasıl gidiyor?"]],
  ["фразы","Fena değil",["Hiç fena değil","İdare eder","Kötü değil"]],
  ["фразы","Hoşça kalın",["Hoşça kal","Görüşmek üzere","Allahaısmarladık"]],
  ["фразы","Kendinize iyi bakın",["Kendinize dikkat edin"]],
  ["фразы","Herkese selam söyleyin",["Herkese selam","Herkese selamlar","Herkese benden selam söyleyin"]],
  ["фразы","Çok teşekkürler",["Çok sağ olun","Çok sağ ol"]],
  ["фразы","Sağ olun",["Çok sağ olun"]],
  ["фразы","Bir şey değil",["Önemli değil"]],
  ["фразы","Affedersiniz",["Bakar mısınız"]],
  ["фразы","Pardon",["Affedersiniz","Özür dilerim"]],
  ["фразы","Özür dilerim",["Çok özür dilerim","Özür diliyorum","Affedersiniz"]],
  ["фразы","Geç kaldım, özür dilerim",["Özür dilerim, geç kaldım","Özür dilerim, geciktim","Affedersiniz, geç kaldım","Affedersiniz, geciktim","Affedersin, geç kaldım","Affedersin, geciktim","Kusura bakmayın, geç kaldım","Kusura bakmayın, geciktim","Kusura bakma, geç kaldım","Kusura bakma, geciktim","Geç kaldım, affedersiniz","Geç kaldım, kusura bakmayın","Geciktim, özür dilerim","Geç kaldığım için özür dilerim"]],
  ["фразы","Bir soru sorabilir miyim?",["Size bir soru sorabilir miyim?","Bir şey sorabilir miyim?","Size bir şey sorabilir miyim?"]],
  ["фразы","Geçebilir miyim?",["Buradan geçebilir miyim?","İzin verir misiniz?"]],
  ["фразы","Buraya oturabilir miyim?",["Burada oturabilir miyim?","Oturabilir miyim?"]],
  ["фразы","Zahmet etmeyin",["Hiç zahmet etmeyin","Zahmet olmasın"]],
  ["фразы","Anlamıyorum",["Anlamadım"]],
  ["фразы","Tekrar eder misiniz?",["Tekrar edebilir misiniz?","Tekrar edin, lütfen.","Tekrar eder misiniz, lütfen?","Tekrar edebilir misiniz, lütfen?","Bir daha söyler misiniz?","Tekrar söyler misiniz?","Tekrarlar mısınız?"]],
  ["фразы","Daha yavaş, lütfen",["Lütfen biraz daha yavaş","Lütfen biraz yavaş","Lütfen yavaş","Daha yavaş konuşun, lütfen","Lütfen yavaş konuşun","Yavaş konuşur musunuz","Yavaş konuşur musunuz, lütfen","Daha yavaş konuşur musunuz","Daha yavaş konuşur musunuz, lütfen","Biraz yavaş konuşur musunuz","Biraz yavaş konuşur musunuz, lütfen","Biraz daha yavaş konuşur musunuz","Biraz daha yavaş konuşur musunuz, lütfen","Daha yavaş konuşabilir misiniz"]],
  ["фразы","Ne dediniz?",["Ne söylediniz?","Efendim?"]],
  ["фразы","Ne demek?",["Bu ne demek?","Bu ne anlama geliyor?","Anlamı ne?","Bunun anlamı ne?"]],
  ["фразы","Türkçesi ne?",["Bunun Türkçesi ne?","Bu nasıl denir?","Bu nasıl deniyor?","Bu Türkçe nasıl denir?","Bu Türkçe nasıl deniyor?","Türkçe nasıl denir?","Türkçe nasıl deniyor?","Türkçede nasıl denir?","Türkçede nasıl deniyor?","Buna Türkçe ne denir?","Buna Türkçe ne deniyor?","Buna Türkçede ne denir?","Buna Türkçede ne deniyor?","Türkçe nasıl söylenir?","Bu Türkçe nasıl söylenir?","Türkçesi nedir?","Bunun Türkçesi nedir?"]],
  ["фразы","Bu nasıl okunuyor?",["Bu nasıl okunur?","Nasıl okunuyor?","Nasıl okunur?"]],
  ["фразы","Buraya yazar mısınız?",["Buraya yazın, lütfen.","Buraya yazabilir misiniz?","Buraya yazar mısınız, lütfen?"]],
  ["фразы","Bu kelimeyi bilmiyorum",["Bu sözcüğü bilmiyorum"]],
  ["фразы","Bilmiyorum",["Bilmem"]],
  ["фразы","Biraz Türkçe biliyorum",["Türkçe biraz biliyorum","Türkçeyi biraz biliyorum","Biraz Türkçe konuşuyorum","Biraz Türkçe konuşabiliyorum"]],
  ["фразы","Türkçe öğreniyorum",["Türkçe çalışıyorum"]],
  ["фразы","İngilizce biliyor musunuz?",["İngilizce konuşuyor musunuz?","İngilizce konuşabiliyor musunuz?"]],
  ["фразы","Rusça bilen var mı?",["Rusça bilen biri var mı?","Rusça konuşan var mı?","Rusça konuşan biri var mı?","Burada Rusça bilen var mı?","Burada Rusça konuşan var mı?","Kim Rusça biliyor?","Kim Rusça konuşuyor?"]],
  ["фразы","Telefondan göstereyim",["Telefonda göstereyim","Telefonumda göstereyim","Telefonumdan göstereyim","Size telefondan göstereyim","Size telefonda göstereyim"]],
  ["фразы","Şimdi anladım",["Tamam, şimdi anladım","Tamam, anladım"]],
  ["фразы","Sizin adınız ne?",["Adınız nedir?","İsminiz ne?","İsminiz nedir?"]],
  ["фразы","Adım Anna",["İsmim Anna","Ben Anna"]],
  ["фразы","Memnun oldum",["Çok memnun oldum","Tanıştığıma memnun oldum","Tanıştığımıza memnun oldum"]],
  ["фразы","Belarusluyum",["Belarus'tan geliyorum","Belarus'tanım"]],
  ["фразы","Minskliyim",["Minsk'ten geliyorum","Minsk'tenim"]],
  ["фразы","Mesleğiniz ne?",["Mesleğiniz nedir?","Ne iş yapıyorsunuz?","Ne iş yaparsınız?"]],
  ["фразы","Turizmde çalışıyorum",["Turizm sektöründe çalışıyorum","Turizm alanında çalışıyorum"]],
  ["фразы","Tatile geldim",["Tatil için geldim","Buraya tatile geldim","Buraya tatil için geldim","Tatil yapmaya geldim"]],
  ["фразы","İş için geldim",["Buraya iş için geldim","İş gezisine geldim","İş seyahatindeyim"]],
  ["фразы","İstanbul'a ilk defa geliyorum",["İstanbul'a ilk defa geldim","İstanbul'a ilk kez geliyorum","İstanbul'a ilk kez geldim","İlk defa İstanbul'a geliyorum","İlk defa İstanbul'a geldim","İlk kez İstanbul'a geliyorum","İlk kez İstanbul'a geldim"]],
  ["фразы","Çocuğunuz var mı?",["Çocuklarınız var mı?"]],
  ["фразы","Evet, bir kızım var",["Evet, bir tane kızım var"]],
  ["фразы","Bana sen diyebilirsiniz",["Bana sen deyin","Bana sen diye hitap edebilirsiniz","Benimle sen diye konuşabilirsiniz"]],
  ["фразы","Ayakkabılarımı çıkarayım mı?",["Ayakkabıları çıkarayım mı?","Ayakkabımı çıkarayım mı?","Ayakkabılarımı çıkarmam lazım mı?","Ayakkabılarımı çıkarmam gerekiyor mu?","Ayakkabılarımı çıkarmalı mıyım?"]],
  ["фразы","Size küçük bir hediye getirdim",["Sizin için küçük bir hediye getirdim","Size ufak bir hediye getirdim"]],
  ["фразы","Eviniz çok güzel",["Çok güzel bir eviniz var","Ne güzel eviniz var"]],
  ["фразы","Yardım edeyim mi?",["Size yardım edeyim mi?","Yardımcı olayım mı?","Size yardımcı olayım mı?","Yardım edebilir miyim?","Size yardım edebilir miyim?","Yardım ister misiniz?"]],
  ["фразы","Çok lezzetli!",["Çok lezzetli olmuş!","Çok güzel!","Çok güzel olmuş!","Çok lezzetliydi!"]],
  ["фразы","Tarifini alabilir miyim?",["Tarifi alabilir miyim?","Yemeğin tarifini alabilir miyim?","Bu yemeğin tarifini alabilir miyim?","Tarifini verir misiniz?","Tarifi verir misiniz?","Bana tarifini verir misiniz?","Bana tarifi verir misiniz?","Tarifini yazar mısınız?"]],
  ["фразы","Doydum, teşekkürler",["Teşekkürler, doydum","Tokum, teşekkürler","Teşekkürler, tokum"]],
  ["фразы","Elinize sağlık",["Ellerinize sağlık"]],
  ["фразы","Geç oldu, ben kalkayım artık",["Geç oldu, kalkayım","Geç oldu, gideyim","Geç oldu, gideyim artık","Geç oldu, artık kalkayım","Geç oldu, artık gideyim","Çok geç oldu, kalkayım","Çok geç oldu, gideyim","Çok geç oldu, kalkayım artık","Çok geç oldu, gideyim artık","Çok geç oldu, artık kalkayım","Çok geç oldu, artık gideyim","Artık geç oldu, kalkayım","Artık geç oldu, gideyim"]],
  ["фразы","Her şey için teşekkürler",["Teşekkürler her şey için","Her şey için çok teşekkür ederim","Her şey için sağ olun"]],
  ["фразы","Biz de sizi bekleriz",["Biz de sizi bekliyoruz","Siz de bize gelin","Bize de gelin","Bize de bekleriz","Şimdi siz bize gelin"]],
  ["фразы","İki kişiyiz, masa var mı?",["İki kişiyiz, boş masa var mı?","İki kişiyiz, yer var mı?","İki kişiyiz, boş yer var mı?","İki kişiyiz, masanız var mı?"]],
  ["фразы","Akşam için masa ayırtmak istiyorum",["Bu akşam için masa ayırtmak istiyorum","Akşama masa ayırtmak istiyorum","Akşam için masa rezerve etmek istiyorum","Akşam için rezervasyon yapmak istiyorum","Akşam için rezervasyon yaptırmak istiyorum","Bu akşam için rezervasyon yapmak istiyorum","Bu akşam için rezervasyon yaptırmak istiyorum"]],
  ["фразы","Menüyü alabilir miyiz?",["Menüyü alabilir miyim?","Menü lütfen.","Menüyü görebilir miyiz?","Menüye bakabilir miyiz?","Menüyü verir misiniz?","Menüyü getirir misiniz?","Menüyü verebilir misiniz?","Menüyü getirebilir misiniz?","Bize menüyü verir misiniz?","Bize menüyü getirir misiniz?","Bize menüyü verebilir misiniz?","Bize menüyü getirebilir misiniz?"]],
  ["фразы","Ne tavsiye edersiniz?",["Ne önerirsiniz?","Ne öneriyorsunuz?","Ne tavsiye ediyorsunuz?","Bize ne tavsiye edersiniz?","Bize ne önerirsiniz?","Bana ne tavsiye edersiniz?","Bana ne önerirsiniz?"]],
  ["фразы","Bunun içinde ne var?",["İçinde ne var?","İçinde neler var?","Bunun içinde neler var?","Bu yemekte ne var?","Bu yemeğin içinde ne var?"]],
  ["фразы","Ben et yemiyorum",["Et yemem"]],
  ["фразы","Acı olmasın, lütfen",["Lütfen çok acı olmasın","Acısız olsun, lütfen","Acısız, lütfen"]],
  ["фразы","Orta şekerli bir Türk kahvesi, lütfen",["Lütfen bir orta şekerli Türk kahvesi","Bir Türk kahvesi, orta şekerli, lütfen","Bir orta kahve, lütfen"]],
  ["фразы","Bir çatal daha, lütfen",["Bir çatal daha alabilir miyim","Bir çatal daha alabilir miyim, lütfen","Bir tane daha çatal, lütfen","Bir çatal daha verir misiniz","Bir çatal daha getirir misiniz","Bir çatal daha verebilir misiniz","Bir çatal daha getirebilir misiniz"]],
  ["фразы","Biz bunu sipariş etmedik",["Biz bunu istemedik","Biz böyle bir şey sipariş etmedik"]],
  ["фразы","Tuvalet nerede?",["Tuvaletler nerede?","Lavabo nerede?"]],
  ["фразы","Hesap, lütfen",["Hesabı lütfen","Hesabı alabilir miyim","Hesabı alabilir miyiz","Lütfen hesabı alabilir miyim","Lütfen hesabı alabilir miyiz","Hesabı getirir misiniz","Hesabı getirir misiniz, lütfen"]],
  ["фразы","Hesapta bir yanlışlık var",["Hesapta hata var","Hesapta yanlış var","Hesap yanlış"]],
  ["фразы","Üstü kalsın",["Üstü sizde kalsın","Para üstü kalsın","Para üstü gerekmez","Para üstü lazım değil"]],
  ["фразы","Hayırlı işler",["İyi işler","Bol kazançlar"]],
  ["фразы","Kilosu ne kadar?",["Kilosu kaç lira?","Kilosu kaça?","Kilosu kaç para?","Bir kilo ne kadar?","Bir kilo kaç lira?","Bunun kilosu ne kadar?","Bunun kilosu kaç lira?"]],
  ["фразы","Tadına bakabilir miyim?",["Bunun tadına bakabilir miyim?","Tadabilir miyim?","Deneyebilir miyim?","Bunu deneyebilir miyim?"]],
  ["фразы","Bu peynir taze mi?",["Peynir taze mi?"]],
  ["фразы","Bir buçuk kilo elma, lütfen",["1,5 kilo elma, lütfen","Bir buçuk kilo elma istiyorum","Bir buçuk kilo elma alabilir miyim","Bir buçuk kilo elma verir misiniz"]],
  ["фразы","Bundan yarım kilo alayım",["Bundan yarım kilo alıyorum","Bundan yarım kilo alacağım","Bundan yarım kilo istiyorum","Bundan yarım kilo alabilir miyim","Bundan yarım kilo verir misiniz","Bundan yarım kilo, lütfen","Yarım kilo bundan alayım","Yarım kilo bundan alıyorum","Yarım kilo bundan alacağım"]],
  ["фразы","Biraz daha koyar mısınız?",["Biraz daha koyun, lütfen.","Biraz daha koyar mısınız, lütfen?","Biraz daha koyabilir misiniz?","Biraz daha, lütfen."]],
  ["фразы","Bu kadar yeter",["Yeter","Bu yeter","Bu kadar yeterli","Yeterli"]],
  ["фразы","Hepsi ne kadar?",["Hepsi kaç lira?","Toplam ne kadar?","Toplam kaç lira?","Hepsi birlikte ne kadar?","Hepsi beraber ne kadar?","Hepsi toplam ne kadar?","Hepsi ne kadar tutuyor?","Hepsi ne kadar tuttu?","Hepsi ne kadar ediyor?"]],
  ["фразы","Çok pahalı!",["Bu çok pahalı!","Ne kadar pahalı!"]],
  ["фразы","Biraz indirim yapar mısınız?",["Biraz indirim yapabilir misiniz?","İndirim yapar mısınız?","İndirim yapabilir misiniz?","Küçük bir indirim yapar mısınız?","Küçük bir indirim yapabilir misiniz?","Biraz indirim olur mu?"]],
  ["фразы","İki tane alırsam ne kadar olur?",["İki tane alırsam ne kadar tutar?","İki tane alırsam ne kadar eder?","İki tane alırsam kaç lira olur?","İki tane alırsam kaç lira tutar?","İki tane alırsam kaç lira eder?","Eğer iki tane alırsam ne kadar olur?","Eğer iki tane alırsam ne kadar tutar?","Eğer iki tane alırsam ne kadar eder?","Eğer iki tane alırsam kaç lira olur?","Eğer iki tane alırsam kaç lira tutar?","Eğer iki tane alırsam kaç lira eder?","Peki iki tane alırsam ne kadar?","Peki iki tane alırsam ne kadar olur?","İki tane alırsam ne kadar?"]],
  ["фразы","Poşet istemiyorum",["Poşet lazım değil","Poşet gerekmez","Poşet gerekmiyor","Poşet istemem","Poşete gerek yok","Torba istemiyorum"]],
  ["фразы","Vazgeçtim, kalsın",["Vazgeçtim, istemiyorum","Vazgeçtim, gerek yok","Vazgeçtim, lazım değil","Fikrimi değiştirdim, istemiyorum","Fikrimi değiştirdim, kalsın","Fikrimi değiştirdim, gerek yok"]],
  ["фразы","İstemiyorum, teşekkürler",["Teşekkürler, istemiyorum","Teşekkürler, istemem","Hayır, istemiyorum, teşekkürler","Hayır, teşekkürler","İstemem, teşekkürler"]],
  ["фразы","Sadece bakıyorum, teşekkürler",["Teşekkürler, sadece bakıyorum","Yalnızca bakıyorum, teşekkürler","Sadece bakıyorum, sağ olun"]],
  ["фразы","Bana beyaz bir gömlek lazım",["Beyaz bir gömlek lazım","Beyaz bir gömleğe ihtiyacım var","Beyaz bir gömlek istiyorum","Beyaz bir gömlek arıyorum"]],
  ["фразы","Bunu deneyebilir miyim?",["Deneyebilir miyim?","Şunu deneyebilir miyim?","Bunu giyebilir miyim?"]],
  ["фразы","Kabin nerede?",["Deneme kabini nerede?","Soyunma kabini nerede?","Giyinme kabini nerede?","Kabinler nerede?","Deneme kabinleri nerede?"]],
  ["фразы","Bu bana küçük geldi",["Bana küçük geldi","Bana küçük geliyor","Bu bana küçük geliyor","Bu bana küçük","Bu bana dar"]],
  ["фразы","Bir beden büyüğü var mı?",["Bunun bir beden büyüğü var mı?","Daha büyüğü var mı?","Bunun daha büyüğü var mı?","Daha büyük beden var mı?","Bir büyük beden var mı?","Bir beden daha büyük var mı?","Bir numara büyüğü var mı?"]],
  ["фразы","Başka renk var mı?",["Başka rengi var mı?","Başka renkler var mı?","Başka renkleri var mı?","Bunun başka rengi var mı?","Bunun başka renkleri var mı?","Farklı renk var mı?"]],
  ["фразы","Bu pamuklu mu?",["Pamuklu mu?","Bu pamuk mu?","Bu pamuktan mı?"]],
  ["фразы","Bu ne kadar?",["Ne kadar?","Kaç lira?","Bu kaç lira?","Bu kaça?","Bu kaç para?","Bunun fiyatı ne?","Bunun fiyatı ne kadar?","Bunun fiyatı nedir?","Fiyatı ne?","Fiyatı ne kadar?","Fiyatı nedir?","Bu ne kadar tutuyor?"]],
  ["фразы","Bu indirimde mi?",["İndirimde mi?","İndirimli mi?","Bu indirimli mi?","Bunda indirim var mı?","Buna indirim var mı?"]],
  ["фразы","Daha ucuz var mı?",["Daha ucuzu var mı?","Daha ucuz bir şey var mı?","Daha ucuz bir tane var mı?"]],
  ["фразы","Biraz düşüneyim",["Düşüneyim","Biraz daha düşüneyim","Düşüneceğim","Biraz düşüneceğim","Biraz daha düşüneceğim","Biraz düşünmem lazım","Biraz daha düşünmem lazım"]],
  ["фразы","Bunu alıyorum",["Bunu alacağım","Bunu alayım"]],
  ["фразы","Bu adrese gitmek istiyorum",["Bu adrese gitmem lazım","Bu adrese gitmem gerek","Bu adrese gitmem gerekiyor","Bu adrese gideceğim","Bu adrese gidiyorum","Bu adrese, lütfen","Bana bu adres lazım"]],
  ["фразы","Taksimetreyi açar mısınız?",["Taksimetreyi açın, lütfen.","Lütfen taksimetreyi açar mısınız.","Taksimetreyi açabilir misiniz?"]],
  ["фразы","Havalimanına ne kadar tutar?",["Havalimanına ne kadar tutuyor?","Havalimanına ne kadar olur?","Havalimanına ne kadar eder?","Havalimanına kaç lira tutar?","Havalimanına kaç lira tutuyor?","Havalimanına kaç lira olur?","Havalimanına kaç lira eder?","Havaalanına ne kadar tutar?","Havaalanına ne kadar tutuyor?","Havaalanına ne kadar olur?","Havaalanına ne kadar eder?","Havaalanına kaç lira tutar?","Havaalanına kaç lira tutuyor?","Havaalanına kaç lira olur?","Havaalanına kaç lira eder?","Havalimanına kadar ne kadar tutar?","Havalimanına kadar kaç lira tutar?","Havaalanına kadar ne kadar tutar?","Havaalanına kadar kaç lira tutar?","Havalimanına ne kadar?","Havalimanına kaç lira?","Havaalanına ne kadar?","Havaalanına kaç lira?"]],
  ["фразы","Acelem var",["Acele ediyorum"]],
  ["фразы","Köşede durun, lütfen",["Köşede durur musunuz","Lütfen köşede durur musunuz","Köşede durabilir misiniz"]],
  ["фразы","Müsait bir yerde inecek var",["Müsait bir yerde, lütfen","Müsait bir yerde inebilir miyim","Müsait bir yerde durur musunuz","Müsait bir yerde durabilir misiniz","İnecek var"]],
  ["фразы","Bu otobüs Taksim'e gidiyor mu?",["Bu otobüs Taksim'e gider mi?","Bu otobüs Taksim'e kadar gidiyor mu?","Bu otobüs Taksim'e kadar gider mi?"]],
  ["фразы","Hangi durakta inmem lazım?",["Hangi durakta inmem gerek?","Hangi durakta inmem gerekiyor?","Hangi durakta inmeliyim?","Hangi durakta ineceğim?","Hangi durakta ineyim?","Hangi durakta iniyorum?","Nerede inmem lazım?","Nerede inmem gerek?","Nerede inmem gerekiyor?","Nerede inmeliyim?","Nerede ineceğim?","Nerede ineyim?","Nerede iniyorum?"]],
  ["фразы","İki bilet, lütfen",["İki tane bilet, lütfen","İki bilet alabilir miyim","İki bilet istiyorum","İki bilet verir misiniz"]],
  ["фразы","Gidiş dönüş ne kadar?",["Gidiş dönüş kaç lira?","Gidiş geliş ne kadar?","Gidiş geliş kaç lira?","Gidiş dönüş bilet ne kadar?","Gidiş dönüş bilet kaç lira?","Gidiş dönüş bileti ne kadar?","Gidiş dönüş bileti kaç lira?"]],
  ["фразы","Bir sonraki vapur kaçta?",["Bir sonraki vapur saat kaçta?","Bir sonraki vapur ne zaman?","Bir sonraki feribot kaçta?","Bir sonraki feribot saat kaçta?","Bir sonraki feribot ne zaman?","Gelecek vapur kaçta?","Gelecek vapur saat kaçta?","Gelecek vapur ne zaman?","Gelecek feribot kaçta?","Gelecek feribot saat kaçta?","Gelecek feribot ne zaman?","Bir sonraki vapur kaçta kalkıyor?","Bir sonraki vapur saat kaçta kalkıyor?"]],
  ["фразы","Kartımı nerede doldurabilirim?",["Kartımı nereden doldurabilirim?","Kartı nerede doldurabilirim?","Kartı nereden doldurabilirim?","İstanbulkart'ı nerede doldurabilirim?","İstanbulkartımı nerede doldurabilirim?","Kartıma nerede para yükleyebilirim?","Kartıma nereden para yükleyebilirim?","Karta nerede para yükleyebilirim?","Karta nereden para yükleyebilirim?"]],
  ["фразы","Burası boş mu?",["Boş mu?","Bu yer boş mu?","Burası müsait mi?"]],
  ["фразы","Müzeye nasıl gidebilirim?",["Müzeye nasıl giderim?","Müzeye nasıl gidilir?","Müzeye nasıl gidebiliriz?","Müzeye nasıl ulaşabilirim?"]],
  ["фразы","En yakın eczane nerede?",["Buraya en yakın eczane nerede?"]],
  ["фразы","Buralarda bankamatik var mı?",["Buralarda ATM var mı?","Burada bankamatik var mı?","Burada ATM var mı?","Yakında bankamatik var mı?","Yakında ATM var mı?","Yakınlarda bankamatik var mı?","Yakınlarda ATM var mı?","Bu civarda bankamatik var mı?","Bu civarda ATM var mı?"]],
  ["фразы","Burası neresi?",["Bu yer neresi?","Burası nasıl bir yer?","Bu neresi?"]],
  ["фразы","Buradan uzak mı?",["Uzak mı?","Bu buradan uzak mı?","O buradan uzak mı?","Orası buradan uzak mı?","Buraya uzak mı?","Uzak mı buradan?"]],
  ["фразы","Yürüyerek gidilir mi?",["Yürüyerek gidebilir miyim?","Yürüyerek gidebilir miyiz?","Yürüyerek gidilebilir mi?","Oraya yürüyerek gidilir mi?","Oraya yürüyerek gidebilir miyim?","Oraya yürüyerek gidebilir miyiz?","Oraya yürüyerek gidilebilir mi?","Yürüyerek gitmek mümkün mü?"]],
  ["фразы","Kaç dakika sürer?",["Kaç dakika sürüyor?","Kaç dakika sürecek?","Bu kaç dakika sürer?","Bu kaç dakika sürüyor?","Bu kaç dakika sürecek?","Ne kadar sürer?","Ne kadar sürüyor?"]],
  ["фразы","Haritada gösterir misiniz?",["Haritada gösterebilir misiniz?","Bana haritada gösterir misiniz?","Bana haritada gösterebilir misiniz?","Haritada gösterir misiniz, lütfen?","Haritadan gösterir misiniz?"]],
  ["фразы","Sağda mı, solda mı?",["Sağda mı, yoksa solda mı?","Sağ tarafta mı, sol tarafta mı?","Sağ tarafta mı, yoksa sol tarafta mı?","Sağ mı, sol mu?"]],
  ["фразы","Doğru yolda mıyım?",["Doğru gidiyor muyum?","Doğru mu gidiyorum?","Doğru yoldan mı gidiyorum?","Doğru yöne mi gidiyorum?"]],
  ["фразы","Kayboldum",["Yolumu kaybettim"]],
  ["фразы","Burada fotoğraf çekebilir miyim?",["Burada fotoğraf çekebilir miyiz?","Burada fotoğraf çekmek mümkün mü?"]],
  ["фразы","Rezervasyonum var",["Rezervasyon yaptım","Rezervasyon yaptırdım"]],
  ["фразы","Boş odanız var mı?",["Boş oda var mı?","Boş odalar var mı?","Boş odalarınız var mı?","Sizde boş oda var mı?","Otelde boş oda var mı?","Müsait oda var mı?","Müsait odanız var mı?"]],
  ["фразы","Kahvaltı dahil mi?",["Kahvaltı fiyata dahil mi?","Fiyata kahvaltı dahil mi?"]],
  ["фразы","Kahvaltı saat kaçta?",["Kahvaltı kaçta?","Kahvaltı kaçta başlıyor?","Kahvaltı saat kaçta başlıyor?","Kahvaltı ne zaman?"]],
  ["фразы","İnternet şifresi ne?",["İnternet şifresi nedir?","İnternetin şifresi ne?","İnternetin şifresi nedir?","Wi-Fi şifresi ne?","Wi-Fi şifresi nedir?"]],
  ["фразы","Bir havlu daha alabilir miyim?",["Bir havlu daha alabilir miyiz?","Bir havlu daha verebilir misiniz?","Bir havlu daha verir misiniz?","Bir havlu daha getirebilir misiniz?","Bir havlu daha getirir misiniz?","Bir tane daha havlu alabilir miyim?","Bir havlu daha rica edebilir miyim?","Bir havlu daha, lütfen."]],
  ["фразы","Klima çalışmıyor",["Klima bozuk"]],
  ["фразы","Sıcak su yok",["Sıcak su gelmiyor","Sıcak su akmıyor"]],
  ["фразы","Odamı değiştirebilir misiniz?",["Odamı değiştirir misiniz?","Bana başka bir oda verebilir misiniz?","Bana başka bir oda verir misiniz?"]],
  ["фразы","Anahtarı odada unuttum",["Anahtarı odada bıraktım","Anahtarı odamda unuttum","Anahtarı odamda bıraktım","Anahtarımı odada unuttum","Anahtarımı odada bıraktım","Anahtarımı odamda unuttum","Anahtarımı odamda bıraktım","Anahtar odada kaldı","Anahtarım odada kaldı"]],
  ["фразы","Odayı temizler misiniz?",["Odayı temizleyin, lütfen.","Odamı temizler misiniz?","Odamızı temizler misiniz?","Odayı temizleyebilir misiniz?","Odamı temizleyebilir misiniz?","Odayı temizler misiniz, lütfen?","Odayı toplar mısınız?"]],
  ["фразы","Çıkış saat kaçta?",["Çıkış kaçta?","Çıkış saati kaç?","Çıkış saati kaçta?","Çıkış saati ne?","Odayı kaçta boşaltmam lazım?","Odayı kaçta boşaltmamız lazım?","Odayı kaçta boşaltmam gerekiyor?","Odayı kaçta boşaltmamız gerekiyor?","Odayı kaçta boşaltmalıyım?","Odayı kaçta boşaltmalıyız?","Odayı saat kaçta boşaltmam lazım?","Odayı saat kaçta boşaltmamız lazım?","Odayı saat kaçta boşaltmam gerekiyor?","Odayı saat kaçta boşaltmamız gerekiyor?","Odayı saat kaçta boşaltmalıyım?","Odayı saat kaçta boşaltmalıyız?","Kaçta çıkış yapmamız lazım?","Kaçta çıkış yapmamız gerekiyor?","Saat kaçta çıkış yapmamız lazım?","Saat kaçta çıkış yapmamız gerekiyor?"]],
  ["фразы","Bavulumu burada bırakabilir miyim?",["Bavulumu buraya bırakabilir miyim?","Bavulu burada bırakabilir miyim?","Bavulu buraya bırakabilir miyim?","Valizimi burada bırakabilir miyim?","Valizimi buraya bırakabilir miyim?","Valizi burada bırakabilir miyim?","Valizi buraya bırakabilir miyim?","Burada bavulumu bırakabilir miyim?","Buraya bavulumu bırakabilir miyim?"]],
  ["фразы","Bize taksi çağırır mısınız?",["Taksi çağırır mısınız?","Taksi çağırabilir misiniz?","Bize taksi çağırabilir misiniz?"]],
  ["фразы","Minsk uçuşu için check-in nerede?",["Minsk uçuşu için check-in nerede yapılıyor?","Minsk uçuşu için kayıt nerede?","Minsk uçuşu için kayıt nerede yapılıyor?","Minsk uçağı için check-in nerede?","Minsk uçağı için check-in nerede yapılıyor?","Minsk uçağı için kayıt nerede?","Minsk uçağı için kayıt nerede yapılıyor?"]],
  ["фразы","Cam kenarı olsun, lütfen",["Cam kenarı, lütfen","Pencere kenarı, lütfen","Pencere kenarı olsun, lütfen","Cam kenarında bir yer, lütfen","Cam kenarında bir koltuk, lütfen","Cam kenarı bir yer, lütfen","Cam kenarı bir koltuk, lütfen","Pencere kenarında bir yer, lütfen","Pencere kenarında bir koltuk, lütfen","Pencere kenarı bir yer, lütfen","Pencere kenarı bir koltuk, lütfen","Cam kenarında yer istiyorum","Cam kenarı yer istiyorum","Pencere kenarında yer istiyorum","Pencere kenarı yer istiyorum"]],
  ["фразы","Bu el bagajı",["Bu el bagajım"]],
  ["фразы","Uçağa hangi kapıdan biniliyor?",["Uçağa hangi kapıdan binilir?","Uçağa hangi kapıdan biniyoruz?","Uçağa hangi kapıdan bineceğiz?","Uçağa hangi kapıdan bineceğim?","Hangi kapıdan biniliyor?","Hangi kapıdan biniyoruz?","Hangi kapıdan uçağa biniliyor?","Hangi kapıdan uçağa biniyoruz?","Biniş hangi kapıdan?","Biniş kapısı kaç?","Biniş kapısı hangisi?"]],
  ["фразы","Uçuş ne kadar gecikecek?",["Uçuş ne kadar gecikiyor?","Uçak ne kadar gecikecek?","Uçak ne kadar gecikiyor?","Uçağımız ne kadar gecikecek?","Uçağımız ne kadar gecikiyor?","Uçuş kaç saat gecikecek?","Uçak kaç saat gecikecek?"]],
  ["фразы","Turist olarak geldim",["Ben turistim","Buraya turist olarak geldim"]],
  ["фразы","On gün kalacağım",["On gün kalıyorum","Burada on gün kalacağım","On gün burada kalacağım","On günlüğüne geldim"]],
  ["фразы","Bu otelde kalacağım",["Bu otelde kalıyorum","Şu otelde kalacağım"]],
  ["фразы","Dönüş biletim burada",["İşte dönüş biletim","Bu dönüş biletim","Buyurun dönüş biletim","Dönüş biletim, buyurun"]],
  ["фразы","Bavulum gelmedi",["Valizim gelmedi","Bagajım gelmedi"]],
  ["фразы","Minsk'ten geldim, uçak gecikti",["Minsk'ten geldim, uçak rötar yaptı","Minsk'ten geldim, uçağım gecikti","Minsk'ten geldim, uçağım rötar yaptı","Minsk'ten geldim, uçağımız gecikti","Minsk'ten geldim, uçağımız rötar yaptı","Minsk'ten geliyorum, uçak gecikti","Minsk'ten geliyorum, uçak rötar yaptı","Minsk'ten geliyorum, uçağım gecikti","Minsk'ten geliyorum, uçağım rötar yaptı","Minsk'ten geliyorum, uçağımız gecikti","Minsk'ten geliyorum, uçağımız rötar yaptı","Minsk uçağıyla geldim, uçak gecikti","Minsk uçağıyla geldim, uçak rötar yaptı","Minsk uçağıyla geldim, uçağım gecikti","Minsk uçağıyla geldim, uçağım rötar yaptı","Minsk uçağıyla geldim, uçağımız gecikti","Minsk uçağıyla geldim, uçağımız rötar yaptı","Minsk'ten geldim uçak geç kaldı","Minsk'ten geldim ama uçak gecikti","Minsk'ten geldim ama uçak geç kaldı","Minsk'ten geldim ve uçak gecikti","Minsk'ten geldim ve uçak geç kaldı"]],
  ["фразы","Kayıp bagaj bürosu nerede?",["Kayıp bagaj ofisi nerede?","Kayıp bagaj servisi nerede?","Kayıp eşya bürosu nerede?"]],
  ["фразы","Şehir merkezine otobüs var mı?",["Merkeze otobüs var mı?","Şehir merkezine giden otobüs var mı?","Şehir merkezine kadar otobüs var mı?","Şehir merkezine otobüs gidiyor mu?"]],
  ["фразы","Kendimi iyi hissetmiyorum",["Kendimi kötü hissediyorum","Kendimi pek iyi hissetmiyorum","İyi hissetmiyorum"]],
  ["фразы","Başım ağrıyor",["Baş ağrım var"]],
  ["фразы","Boğazım ağrıyor ve öksürüyorum",["Boğazım ağrıyor ve öksürüğüm var"]],
  ["фразы","Ateşim var",["Ateşim çıktı"]],
  ["фразы","Midem bulanıyor",["Mide bulantım var"]],
  ["фразы","İshal oldum",["İshalim","İshalim var"]],
  ["фразы","Güneşte yandım",["Güneşten yandım","Güneş yanığım var"]],
  ["фразы","Antibiyotiğe alerjim var",["Antibiyotiklere alerjim var","Antibiyotik alerjim var"]],
  ["фразы","Ağrı kesici var mı?",["Ağrı kesiciniz var mı?","Sizde ağrı kesici var mı?"]],
  ["фразы","Reçetesiz alabilir miyim?",["Bunu reçetesiz alabilir miyim?","Reçete olmadan alabilir miyim?","Bunu reçete olmadan alabilir miyim?","Reçetesiz satılıyor mu?","Reçetesiz alınır mı?"]],
  ["фразы","Bu ilacı nasıl kullanacağım?",["Bu ilacı nasıl içeceğim?","Bu ilacı nasıl kullanmalıyım?","Bu ilacı nasıl içmeliyim?","Bu ilacı nasıl almalıyım?","Bu ilacı nasıl kullanmam lazım?","Bu ilacı nasıl içmem lazım?","Bu ilacı nasıl kullanıyorum?","Bu ilaç nasıl kullanılıyor?","Bu ilaç nasıl kullanılır?","Bu ilaç nasıl içilir?","Bu ilaç nasıl alınır?"]],
  ["фразы","Seyahat sigortam var",["Seyahat sağlık sigortam var"]],
  ["фразы","İmdat!",["Yardım!","Yardım edin!"]],
  ["фразы","Yardım edin!",["Bana yardım edin!","Lütfen yardım edin!","İmdat!","Yardım!"]],
  ["фразы","Ambulans çağırın!",["Ambulansı arayın!","Lütfen ambulans çağırın!"]],
  ["фразы","Polisi arayabilir misiniz?",["Polisi arar mısınız?","Polise telefon edebilir misiniz?","Polise telefon eder misiniz?","Polis çağırabilir misiniz?","Polis çağırır mısınız?","Polisi çağırabilir misiniz?","Polisi çağırır mısınız?"]],
  ["фразы","Yangın var!",["Yangın!"]],
  ["фразы","Kaza oldu",["Kaza var","Trafik kazası oldu"]],
  ["фразы","Yaralı var",["Yaralılar var"]],
  ["фразы","Cüzdanımı çaldılar",["Cüzdanım çalındı"]],
  ["фразы","Pasaportumu kaybettim",["Pasaportum kayboldu","Pasaportum kayıp"]],
  ["фразы","Konsolosluğu aramak istiyorum",["Konsolosluğa telefon etmek istiyorum"]],
  ["фразы","Bana dokunmayın!",["Dokunmayın bana!","Dokunmayın!"]],
  ["фразы","Beni rahat bırakın!",["Rahat bırakın beni!","Beni yalnız bırakın!"]],
  ["фразы","Murat Bey'le görüşebilir miyim?",["Murat Bey'le konuşabilir miyim?","Murat Bey ile görüşebilir miyim?","Murat Bey ile konuşabilir miyim?"]],
  ["фразы","Sizi duyamıyorum",["Sizi duymuyorum","Sesiniz gelmiyor"]],
  ["фразы","Sesiniz kesiliyor",["Sesiniz kesik kesik geliyor","Sesiniz gidip geliyor"]],
  ["фразы","Sizi sonra arayayım",["Sizi sonra ararım","Sizi sonra arayacağım","Sizi daha sonra arayayım","Sizi daha sonra ararım","Sizi daha sonra arayacağım","Sonra sizi arayayım","Sonra sizi ararım","Sonra sizi arayacağım","Daha sonra sizi arayayım","Daha sonra sizi ararım","Daha sonra sizi arayacağım"]],
  ["фразы","Bana mesaj atar mısınız?",["Mesaj atar mısınız?","Mesaj yazar mısınız?","Mesaj gönderir misiniz?","Bana mesaj yazar mısınız?","Bana mesaj gönderir misiniz?"]],
  ["фразы","Konum atar mısınız?",["Konum gönderir misiniz?","Konumunuzu atar mısınız?","Konumunuzu gönderir misiniz?","Bana konum atar mısınız?","Bana konum gönderir misiniz?","Bana konumunuzu atar mısınız?","Bana konumunuzu gönderir misiniz?","Konum atabilir misiniz?","Konum gönderebilir misiniz?"]],
  ["фразы","Şarjım bitti",["Telefonumun şarjı bitti","Telefonun şarjı bitti"]],
  ["фразы","Şarj aletiniz var mı?",["Şarj aleti var mı?","Sizde şarj aleti var mı?","Şarj cihazınız var mı?"]],
  ["фразы","Wi-Fi var mı?",["Burada Wi-Fi var mı?","Kablosuz internet var mı?","İnternet var mı?"]],
  ["фразы","İnternet çekmiyor",["İnternet çalışmıyor","İnternet yok"]],
  ["фразы","Turist hattı almak istiyorum",["Turist sim kartı almak istiyorum","Turist sim kart almak istiyorum"]],
  ["фразы","Para bozdurmak istiyorum",["Döviz bozdurmak istiyorum","Para değiştirmek istiyorum"]],
  ["фразы","Dolar bugün kaç lira?",["Dolar bugün ne kadar?","Dolar bugün kaç?","Bugün dolar kuru ne kadar?","Bugün dolar kuru kaç?"]],
  ["фразы","Komisyon alıyor musunuz?",["Komisyon alır mısınız?","Komisyon var mı?"]],
  ["фразы","İki yüz lira bozar mısınız?",["İki yüz lira bozabilir misiniz?","İki yüz lirayı bozar mısınız?","İki yüz lirayı bozabilir misiniz?"]],
  ["фразы","Kartla ödeyebilir miyim?",["Kredi kartıyla ödeyebilir miyim?","Kart ile ödeyebilir miyim?","Kartla ödeyebilir miyiz?","Kartla ödeme yapabilir miyim?"]],
  ["фразы","Nakit ödersem indirim olur mu?",["Nakit ödersem indirim var mı?","Nakit ödersem indirim yapar mısınız?","Peki nakit ödersem indirim olur mu?","Peki nakit ödersem indirim var mı?","Peki nakit ödersem indirim yapar mısınız?","Nakit olursa indirim olur mu?","Nakit olursa indirim var mı?"]],
  ["фразы","Fiş alabilir miyim?",["Fişi alabilir miyim?","Fişimi alabilir miyim?","Fiş verir misiniz?","Fiş, lütfen."]],
  ["фразы","Para üstü eksik",["Paranın üstü eksik"]],
  ["фразы","Ayrı ayrı ödeyeceğiz",["Ayrı ödeyeceğiz","Ayrı ödüyoruz","Ayrı ayrı ödüyoruz","Herkes kendi hesabını ödeyecek","Herkes kendi hesabını ödüyor"]],
  ["фразы","Ben ısmarlıyorum",["Benden","Hesap benden"]],
  ["фразы","Kartım çalışmıyor",["Kartım geçmiyor"]],
  ["фразы","Şifremi unuttum",["Pin kodumu unuttum","Kart şifremi unuttum","Kartımın şifresini unuttum"]],
  ["фразы","Bankamatik kartımı yuttu",["ATM kartımı yuttu","Kartımı bankamatik yuttu"]],
  ["фразы","Yarın müsait misiniz?",["Yarın boş musunuz?","Yarın vaktiniz var mı?","Yarın zamanınız var mı?"]],
  ["фразы","Nerede buluşalım?",["Nerede buluşuyoruz?","Nerede buluşacağız?","Nerede görüşelim?"]],
  ["фразы","Tamam, yedide durakta buluşalım",["Tamam, yedide durakta buluşuruz","Tamam, saat yedide durakta buluşalım","Tamam, saat yedide durakta buluşuruz","Tamam, durakta yedide buluşalım","Tamam, durakta yedide buluşuruz","Tamam, durakta saat yedide buluşalım","Tamam, durakta saat yedide buluşuruz","Olur, yedide durakta buluşalım","Olur, yedide durakta buluşuruz","Olur, saat yedide durakta buluşalım","Olur, saat yedide durakta buluşuruz","Olur, durakta yedide buluşalım","Olur, durakta yedide buluşuruz","Olur, durakta saat yedide buluşalım","Olur, durakta saat yedide buluşuruz"]],
  ["фразы","Bana uyar",["Bana uyuyor","Bana uygun","Benim için uygun","Uygun"]],
  ["фразы","Bugün olmaz, yarın olur mu?",["Bugün olmaz ama yarın olur mu?","Bugün olmaz, peki yarın olur mu?","Bugün olmuyor, yarın olur mu?","Bugün olmuyor ama yarın olur mu?","Bugün olmuyor, peki yarın olur mu?","Bugün müsait değilim, yarın olur mu?","Bugün olmaz, yarın mümkün mü?"]],
  ["фразы","Başka sefer inşallah",["Başka zaman inşallah","Başka sefere inşallah","Bir dahaki sefere inşallah","İnşallah başka sefer","İnşallah başka zaman","İnşallah bir dahaki sefere","Başka sefer","Başka zaman","Başka sefere","Belki başka sefer","Belki başka zaman"]],
  ["фразы","Yoldayım, geliyorum",["Geliyorum, yoldayım","Şimdi yoldayım, geliyorum","Şu an yoldayım, geliyorum","Zaten yoldayım, geliyorum"]],
  ["фразы","Beş dakika gecikeceğim",["Beş dakika gecikiyorum","Beş dakika geç kalacağım","Beş dakika geç geleceğim"]],
  ["фразы","Ben geldim, siz neredesiniz?",["Ben geldim, peki siz neredesiniz?","Ben geldim, ya siz neredesiniz?","Ben buradayım, siz neredesiniz?","Ben buradayım, peki siz neredesiniz?","Ben buradayım, ya siz neredesiniz?"]],
  ["фразы","Randevu almak istiyorum",["Randevu istiyorum"]],
  ["фразы","Randevumu iptal etmek istiyorum",["Randevuyu iptal etmek istiyorum"]],
  ["фразы","Çok güzel!",["Ne güzel!","Ne kadar güzel!","Harika!","Mükemmel!"]],
  ["фразы","Harika!",["Çok güzel!","Mükemmel!","Muhteşem!","Şahane!","Süper!"]],
  ["фразы","Gerçekten mi?",["Sahi mi?","Cidden mi?","Doğru mu?","Öyle mi?"]],
  ["фразы","İnanmıyorum!",["İnanamıyorum!","Olamaz!","Yok artık!"]],
  ["фразы","Vay!",["Vay be!","Vay canına!"]],
  ["фразы","Eyvah!",["Hay Allah!"]],
  ["фразы","Ne yazık!",["Çok yazık!","Yazık!","Ne yazık ki!"]],
  ["фразы","Çok üzüldüm",["Sizin için çok üzüldüm","Çok üzgünüm"]],
  ["фразы","Haklısınız",["Doğru söylüyorsunuz"]],
  ["фразы","Bence de",["Bence de öyle","Ben de öyle düşünüyorum","Ben de böyle düşünüyorum","Ben de aynı fikirdeyim"]],
  ["фразы","Olabilir",["Belki","Mümkün","Belki de"]],
  ["фразы","Çok komik!",["Ne komik!","Ne kadar komik!"]],
  ["фразы","Beğenmedim",["Hoşuma gitmedi","Bunu beğenmedim","Bu hoşuma gitmedi","Sevmedim"]],
  ["фразы","Canım sıkılıyor",["Sıkılıyorum","Sıkıldım","Canım sıkıldı"]],
  ["фразы","Bıktım artık!",["Artık bıktım!","Bıktım!","Bundan bıktım!","Bundan bıktım artık!","Yeter artık!"]],
  ["фразы","Tebrikler",["Tebrik ederim","Sizi tebrik ederim","Seni tebrik ederim","Kutlarım"]],
  ["фразы","Bol şanslar",["İyi şanslar","Başarılar"]],
  ["фразы","İyi yolculuklar",["İyi seyahatler","Hayırlı yolculuklar"]],
  ["фразы","Doğum günün kutlu olsun",["Doğum gününüz kutlu olsun","İyi ki doğdun","İyi ki doğdunuz","Mutlu yıllar"]],
  ["фразы","Nice yıllara",["Nice mutlu yıllara","Nice senelere"]],
  ["фразы","Mutlu yıllar",["İyi yıllar","Mutlu seneler"]],
  ["фразы","Bayramınız kutlu olsun",["Bayramın kutlu olsun","İyi bayramlar","Mutlu bayramlar","Hayırlı bayramlar","Bayramınız mübarek olsun"]],
  ["фразы","Bir ömür boyu mutluluklar",["Size ömür boyu mutluluklar","Bir ömür boyu mutluluklar dilerim"]],
  ["фразы","Güle güle kullanın",["İyi günlerde kullanın"]],
  ["фразы","Başınız sağ olsun",["Başın sağ olsun"]],
  ["фразы","Bugün hava çok güzel",["Bugün hava harika","Bugün çok güzel bir hava var"]],
  ["фразы","Çok sıcak, değil mi?",["Hava çok sıcak, değil mi?","Bugün çok sıcak, değil mi?","Ne kadar sıcak, değil mi?"]],
  ["фразы","Yarın hava nasıl olacak?",["Yarın hava nasıl?"]],
  ["фразы","Galiba yağmur yağacak",["Sanırım yağmur yağacak","Herhalde yağmur yağacak","Yağmur yağacak galiba","Yağmur yağacak sanırım","Yağmur yağacak gibi"]],
  ["фразы","Üşüdüm",["Üşüyorum","Dondum"]],
  ["фразы","Bizde şimdi kar var",["Bizde şu an kar var","Bizde şu anda kar var","Bizde şimdi kar yağıyor","Bizde şu an kar yağıyor","Bizde şu anda kar yağıyor"]],
  ["фразы","Manzara çok güzel!",["Çok güzel bir manzara!","Ne güzel manzara!","Manzara harika!"]],
  ["фразы","Kedinin adı ne?",["Kedinin adı nedir?","Kedinin ismi ne?","Kedinin ismi nedir?","Kedinizin adı ne?","Kedinizin adı nedir?","Kedinizin ismi ne?","Kedinizin ismi nedir?"]],
  ["фразы","Buralı mısınız?",["Yerli misiniz?"]],
  ["фразы","Buralarda gezilecek ne var?",["Burada gezilecek ne var?","Burada gezilecek neler var?","Burada görülecek ne var?","Burada görülecek neler var?","Buralarda gezilecek neler var?","Buralarda görülecek ne var?","Buralarda görülecek neler var?","Burada gezilecek nereler var?","Burada nereyi gezmeliyim?","Burada nereleri gezmeliyim?","Burada ne görmeliyim?","Buralarda gezilecek nereler var?","Buralarda nereyi gezmeliyim?","Buralarda nereleri gezmeliyim?","Buralarda ne görmeliyim?"]],
  ["фразы","Fotoğrafımızı çeker misiniz?",["Fotoğrafımızı çekebilir misiniz?","Bizi çeker misiniz?","Bizi çekebilir misiniz?","Resmimizi çeker misiniz?"]],
  ["фразы","Hafta sonu ne yapıyorsunuz?",["Hafta sonu ne yapacaksınız?","Hafta sonları ne yapıyorsunuz?","Hafta sonları ne yaparsınız?"]],
  ["фразы","Sizinle konuşmak çok güzeldi",["Sizinle konuşmak çok keyifliydi","Sizinle konuşmak çok hoştu","Sizinle konuşmak çok zevkliydi","Sizinle sohbet etmek çok güzeldi","Sizinle sohbet etmek çok keyifliydi","Sizinle konuştuğuma memnun oldum","Sizinle konuştuğuma çok memnun oldum"]],
  ["t02.iph2","Морковный суп","Суп с морковью"],
  ["t03.bur","Это кухня.","Это кухня. (вы стоите в ней)"],
  ["t03.bur","Это не пансион, а дом.","Это не пансион, а дом. (вы стоите внутри)"],
  ["t03.q","Что вон там?","Что это вон там?"],
  ["t03.a","Вон то телефон.","Вон то — телефон."],
  ["t07.iph0","Я занимаюсь.","Я занимаюсь. (учу уроки)"],
  ["t09.a","Мы не хотим жить в отеле.","Мы не хотим останавливаться в отеле."],
  ["t09.big","В отпуске я не хочу жить в отеле, я хочу поехать в деревню.","В отпуске я не хочу останавливаться в отеле, я хочу поехать в деревню."],
  ["t10.v","У меня два брата.","У меня два брата. (младших)"],
  ["t17.s0","Давно у тебя болит шея?","С каких пор у тебя болит шея?"],
  ["t17.iph1","Это лекарство нужно пить три раза в день.","Это лекарство тебе нужно пить три раза в день."],
  ["t17.iph1","Лекарство нужно пить после еды.","Лекарство тебе нужно пить после еды."],
  ["t17.s1","Эту таблетку нужно пить после еды.","Эту таблетку вам нужно пить после еды."],
  ["t18.g","Какой кофе вы пьёте?","Как вы пьёте кофе? (с сахаром или без)"]
];
{ const lost = K._altLost = [], S0 = s => String(s || '').normalize('NFC').trim(), plus = (l, a) => a.forEach(x => { if (!l.includes(x)) l.push(x); });
  ALT10.forEach(([b, was, add]) => { const ru = typeof add === 'string'; let n = 0;
    if (b === 'фразы') K.phr.forEach(g => [...g.you, ...g.they].forEach(w => { if (S0(w[ru ? 1 : 0]) !== was) return; n++; if (ru) w[1] = add; else { if (!Array.isArray(w[2])) w[2] = []; plus(w[2], add); } }));
    else if (b.startsWith('диалог ')) Object.values(TH).forEach(T => T.les.forEach(L => L.s.forEach(s => { if (s.k !== 'dlg' || s.t !== b.slice(7)) return; s.lines.forEach(x => { if (x[0] || S0(ru ? x[1] : x[2][0]) !== was) return; n++; if (ru) x[1] = add; else plus(x[2], add); }); })));
    else { const [id, nm] = b.split('.'), go = G => { let k = 0; (G ? G.l : []).forEach(y => { if (ru) { if (S0(y.ru) === was) { y.ru = add; k++; } else if (S0(y.q) === was) { y.q = add; k++; } return; } if (y.full && S0(y.full) === was) { plus(y.alt, add); k++; } else if (!y.full && y.a && S0([].concat(y.a)[0]) === was) { if (!Array.isArray(y.a)) y.a = [y.a]; plus(y.a, add); k++; } }); return k; };
      n = go((B[id] || {})[nm]); if (!n) Object.values(B[id] || {}).forEach(G => { n += go(G); }); }
    if (!n) lost.push(b + ': ' + was); }); }
})();
