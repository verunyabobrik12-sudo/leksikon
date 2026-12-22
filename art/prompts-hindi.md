# ЛингвоБобрик, курс хинди: промпты для картинок в ChatGPT

## Как работать

1. **Сначала лист персонажей (промпт 0).** Удачный вариант прикрепляйте к каждой сцене, где есть постоянные герои.
2. **Перед каждым промптом** вставляйте блок «Общий стиль». В том же чате добавляйте: «Same style and the same characters as the reference sheet».
3. **Ученицы на картинках нет:** всё показано её глазами, персонажи обращаются прямо к зрителю. В диалогах курса ученица говорит о себе в женском роде, и так ничто не будет спорить с текстом.
4. **Формат.** Сцены горизонтальные 1536×1024, по одной на тему. Имя файла указано в заголовке.
5. **Надписей нет.** Деванагари ChatGPT рисует неправильно, поэтому вывески, ценники и книги без букв. Если буквы всё же появились: «Remove all text and letters, change nothing else».
6. **Отсекайте клише:** заклинатели змей, слоны посреди города, все мужчины в тюрбанах, нищета как декорация, «сказочные» дворцы вместо обычной улицы. Нужна живая современная Индия: Дели, Джайпур, Агра, обычные семьи и работа.

---

## Общий стиль (вставлять перед каждым промптом)

```
Style lock: warm hand-drawn book illustration for a language-learning app, the same visual family as a friendly cartoon beaver mascot: slightly uneven black ink contours, clean smooth matte marker colour fills, gentle humour, readable at phone size. Palette: marigold yellow, saffron, peacock blue, leaf green, rose pink, warm cream. No watercolour bleed, no paper grain, no photorealism, no 3D render, no gloss, no anime.
Setting lock: present-day North India (mostly Delhi, also Jaipur and Agra), realistic everyday modern life: auto-rickshaws, metro, chai in small clay cups or glasses, fruit stalls, scooters, apartment balconies with plants, ceiling fans. People in ordinary modern clothes: kurtas, salwar kameez, saris, jeans and shirts, a mix as in real life. No snake charmers, elephants in city streets, turbans on everyone, staged poverty or fairy-tale palaces.
Viewpoint lock: the scene is seen through the eyes of the learner, a woman who is NOT shown (at most her hands at the bottom edge holding a phone, a cup, a bag or a ticket). The characters look at and talk directly to the viewer.
Composition lock: one clear scene, characters large and easy to recognise, uncluttered background. Absolutely no text, letters (neither Devanagari nor Latin), numbers, captions, speech bubbles or watermarks anywhere; signs, price tags and book covers show only simple pictograms or blank shapes.
```

---

## 0. Лист персонажей: `hi-characters.png` (1536×1024)

```
Character reference sheet: four characters standing side by side, full figure, front view, plain warm cream background, same scale, no text or labels.
1) ANITA, 30, a Delhi schoolteacher and the learner's best friend: lively, talkative, expressive hands, long black hair in a braid, small red bindi, silver jhumka earrings, a mustard-yellow kurta with leggings and a printed dupatta, a cloth bag full of exercise books, phone in hand.
2) RAJ, 34, Anita's brother, a doctor: calm, kind, neatly trimmed beard, short black hair, light blue shirt with rolled sleeves, a stethoscope around his neck, a wristwatch.
3) MAA, 58, their mother: warm and bossy, grey hair in a bun, reading glasses on a chain, a green cotton sari, a bunch of keys tucked at her waist, always offering food.
4) DADI JI, 80, their grandmother: tiny, mischievous smile, white hair, white cotton sari, a walking stick, a small cloth purse with sweets for children.
```

---

## Сцены по темам (1536×1024)

### `hi-h00.png`: Лигатуры
```
A cosy study corner on a Delhi balcony in the morning: an open lined exercise book with abstract curvy ink strokes that suggest calligraphy practice but contain no real letters, a fountain pen, a cup of chai, a potted tulsi plant, a parrot on the railing watching curiously. The viewer's hand holds the pen. Calm, inviting.
```

### `hi-rod.png`: Род и согласование (диалог «выбираем комнату»)
```
A small guesthouse in Old Delhi. A polite manager in a waistcoat opens the doors of two rooms side by side for the viewer: one small and bright with a tiny window, the other big with a big window and a ceiling fan. Clean white sheets, a brass water jug, a chair.
```

### `hi-mnogo.png`: Множественное число (диалог «в магазине»)
```
A sari shop in a Delhi market. A smiling shopkeeper unfolds many colourful saris on the white mattress counter towards the viewer: a red one, a blue one, a green one, a gold-bordered one; shelves full of folded saris; a row of new shoes in a box nearby. Lots of plurals: many saris, many shoes, many bangles.
```

### `hi-posle.png`: Косвенный падеж и послелоги (диалог «где ключ?»)
```
Use the attached character sheet. Anita's living room in a mild mess: Anita, hands on her head, looks around for a key; the viewer sees a cloth bag on a chair, the key poking out of the bag, a table with books on it, slippers under the table, a cat on the sofa. Clear spatial relations: on, in, under, near.
```

### `hi-gen.png`: Генитив का, की, के (диалог «чей это телефон?»)
```
Use the attached character sheet. At a family dinner table Raj holds up a phone in a pink cover towards the viewer, asking whose it is; around the table different belongings clearly belong to different people: Dadi Ji's glasses, Maa's keys, Anita's exercise books, Raj's stethoscope. Funny, warm.
```

### `hi-sost.png`: Составные послелоги (диалог «где банк?»)
```
A busy Delhi street corner. A middle-aged man with a briefcase stops and asks the viewer the way; the viewer sees the layout: a bank building next to a railway station, a market behind the station, a temple opposite, a tea stall in front of the bank. Auto-rickshaws, a policeman directing traffic, pigeons. Signs with pictograms only.
```

### `hi-svyaz.png`: Связка होना (диалог «звонит подруга»)
```
Use the attached character sheet. Split screen in one image: on the left, Anita on her school break talking happily on the phone, a classroom blackboard with chalk doodles behind her; on the right, the viewer's view of their own phone screen showing Anita's smiling face in a video call (no interface text), a cup of tea and a notebook on the desk.
```

### `hi-vopr.png`: Вопросительные слова (диалог «в гостинице»)
```
A hotel reception in Jaipur with pink sandstone arches. A friendly receptionist leans towards the viewer with a guest register (blank pages) and two room keys with wooden tags, asking how many people; a bell on the desk, a luggage trolley, a doorman in a simple uniform. Questions in the air expressed only by gestures.
```

### `hi-chis.png`: Числа и цены (диалог «на рынке»)
```
A fruit market in the morning. A cheerful fruit seller with a moustache holds out a ripe mango to the viewer; piles of mangoes, bananas, papayas, guavas, pomegranates on a wooden cart, a hanging scale with weights, small paper bags. Price tags are blank shapes. Bright, juicy.
```

### `hi-obyk.png`: Обычный вид (диалог «знакомство»)
```
A train station café in Delhi. A friendly young man named Vikas, in a checked shirt with a laptop bag, sits across the table from the viewer and asks where she lives and what she does; between them, two cups of chai, a plate of samosas, a printed map with outlines only. Through the window, a blue train.
```

### `hi-pov.png`: Повелительное наклонение (диалог «дорога к зоопарку»)
```
A park road in Delhi. A tourist family with a map (outlines only) asks the viewer the way; the viewer points ahead: a small bridge over a canal, and after it a road turning left towards the zoo gate with animal silhouettes (a peacock, a giraffe) above it. Morning joggers, a balloon seller.
```

### `hi-mogu.png`: Глагол सकना (диалог «в музее»)
```
A hall in the National Museum: ancient stone sculptures, glass cases with jewellery. A stern but kind museum guard in uniform raises a hand towards the viewer's camera to say photos are not allowed here, and points to a bench by the window. Pictogram of a crossed-out camera on a little stand.
```

### `hi-ko.png`: Конструкции с को (диалог «покупаем манго»)
```
A small neighbourhood shop with baskets of mangoes of different varieties and sizes. The shopkeeper cuts a slice of mango and offers it to the viewer to taste; the viewer's hand holds a cloth bag. Behind the counter, jars of pickles and spices, a calendar with only a picture of a flower.
```

### `hi-obl.png`: Обладание (диалог «анкета»)
```
A government office with a ceiling fan and stacks of files. A tired but polite officer with glasses fills in a form (blank lines) on his desk and asks the viewer about her children and passport; on the desk: a rubber stamp, a passport with a blank cover, a glass of water, a fan blowing the papers.
```

### `hi-data.png`: Время и даты (диалог «билет на поезд»)
```
The ticket window of New Delhi railway station. A clerk behind the glass talks to the viewer through the small window; on the wall, a big station clock and a departure board made of blank coloured strips; a queue of travellers with suitcases behind. The viewer's hand holds a passport.
```

### `hi-prod.png`: Продолженный вид (диалог «звонок»)
```
Split scene in one image: on the left, a young woman named Neha sits in a crowded city bus talking on the phone, rain streaming down the window; on the right, the viewer's kitchen: a pot on the stove, chopped vegetables, and through the doorway two children playing with blocks on the floor while it rains outside. Everyone is in the middle of doing something.
```

### `hi-sov.png`: Совершенный вид (диалог «где ты была?»)
```
A young man named Ravi in a bright T-shirt sits on the steps of an apartment block and looks at the viewer's travel photos on her phone; around them, souvenirs from Jaipur just unpacked: a blue pottery vase, a puppet, a block-printed scarf, a small model of the Hawa Mahal.
```

### `hi-erg.png`: Эргативная конструкция (диалог «ужин»)
```
Use the attached character sheet. Maa in her kitchen, hands on hips, checks whether the viewer has eaten; on the table: an empty plate with traces of rice and dal, a bowl of vegetable curry, rotis in a basket, a glass of lassi. Dadi Ji in the doorway secretly hands the viewer a sweet.
```

### `hi-sosl.png`: Сослагательное наклонение и будущее (диалог «в воскресенье»)
```
A friendly young woman named Sonia invites the viewer to a Sunday fair (mela): she stands in front of the viewer's door holding a flyer with only pictograms of a Ferris wheel and sweets; behind her in the distance, the colourful fair is being set up: a Ferris wheel, stalls with bangles, a candy-floss seller.
```

### `hi-dolg.png`: Долженствование (диалог «останься»)
```
Late evening at a friend's home. A hospitable young woman named Deepa blocks the doorway with a tray of tea and biscuits, insisting the viewer stay for tea; the viewer's hand holds a handbag and points to a wristwatch. A wall clock shows late, a sleepy cat on the sofa.
```

### `hi-srav.png`: Сравнение (диалог «какой город лучше?»)
```
A young man named Sanjay at a café table compares two postcards in his hands: the sea front of Mumbai and the Red Fort of Delhi; on the table more postcards: the lake palaces of Udaipur, the Taj Mahal. He looks at the viewer with a playful challenge. Postcards show pictures only, no text.
```

### `hi-lag.png`: Глагол लगना (диалог «после поездки»)
```
A young man named Aman with a backpack meets the viewer at a Delhi metro exit after a trip; she holds out a phone showing a photo of desert dunes and camels of Rajasthan. Aman looks impressed; a clock in the station and a long train in the background suggest the long journey.
```

### `hi-mod.png`: Модальные глаголы (диалог «в музее»)
```
The garden of a Mughal-era museum building. A guard stands at the closed carved doors of the second hall, showing it is already closed, and gestures to the garden where photos are allowed; peacocks on the lawn, fountains, late afternoon light.
```

### `hi-sgl.png`: Составные глаголы (диалог «потерянный ключ»)
```
At the door of a flat in the evening, a worried husband (friendly, in a cardigan) pats his own pockets and asks the viewer what happened; the viewer's hand turns her handbag upside down: a wallet, lipstick, tissues, a pen fall out, but no key. A neighbour's child watches from the stairs.
```

### `hi-kauz.png`: Каузатив и пассив (диалог «у портного»)
```
A tiny tailor's shop with an old pedal sewing machine. A friendly elderly tailor with a measuring tape around his neck holds up a piece of bright fabric to the viewer; around him: blouses on hangers, rolls of cloth, scissors, chalk, a half-finished kurta on the table.
```

### `hi-vrem.png`: Придаточные времени и условия (диалог «планы и погода»)
```
A young woman named Neena in hiking clothes stands at the window with a backpack and looks at the sky, asking the viewer about tomorrow's trip to the hills; outside one half of the sky is sunny over green hills, the other half has dark rain clouds. On the sofa, a backup plan: a DVD and a bowl of popcorn.
```

### `hi-ki.png`: Придаточные с कि (диалог «передай, пожалуйста»)
```
An office reception. A polite secretary with a headset and a notepad listens to the viewer and writes a message (only scribbles); behind a glass door, the boss is in a meeting with several people around a table. A potted plant, a water cooler, a wall clock.
```

### `hi-otn.png`: Относительные предложения (диалог «который из них?»)
```
A residential street lined with parked cars. A woman named Reema stands beside the viewer looking at the cars; the viewer points to a blue car parked under a big neem tree with a young man sitting inside and waving. Other cars of different colours, a scooter, a vendor with a cart.
```

### `hi-wala.png`: Суффикс वाला (диалог «у продавца игрушек»)
```
A toy seller's cart at a fair: a cheerful toy seller holds up a green wooden toy and a small one to the viewer; around him other "-wala" sellers: a balloon seller, a chai seller with a kettle, a vegetable seller with a cart, a fruit-chaat seller. Lively, colourful, everyone clearly identified by what they sell.
```

### `hi-chten.png`: Чтение: тексты и пересказ
```
Use the attached character sheet. Evening on the rooftop terrace: Dadi Ji tells a story with expressive hands, Anita and Raj listen, Maa brings chai; an open storybook on the mat with pictures only (a king, a parrot, a river). Kites in the sky, warm sunset over Delhi rooftops, string lights.
```

### `hi-lex.png`: Лексика: персидский и санскритский слои
```
An old library hall where two worlds meet: on the left, a Mughal-style corner with a Persian carpet, a carved jharokha window and a scholar with an inkpot; on the right, an ancient-style corner with palm-leaf manuscripts, a brass lamp and a scholar in white dhoti. In the middle the two scholars shake hands over a table full of books. No readable letters anywhere.
```
