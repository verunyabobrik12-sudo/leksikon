# Курс хинди, сюжет «Кондитерская Кханна»: промпты для картинок в ChatGPT

Сюжет и герои описаны в `story-hindi.md`. Прежний файл `prompts-hindi.md` написан для старой четвёрки героев, по нему картинок не делали, поэтому начинаем с этого файла.

## Как работать

1. **Сначала два листа персонажей (промпты 1 и 2) и лавка снаружи (промпт 3).** Удачные варианты сохраните. К каждой сцене прикрепляйте оба листа, а к уличным сценам ещё и лавку.
2. **Перед каждым промптом вставляйте блок «Общий стиль».** В том же чате добавляйте: «Same style, the same characters and the same shop as the reference sheets».
3. **Вид сцен.** История показана со стороны, как в книжке. Ира теперь героиня сюжета, поэтому её рисуем.
4. **Формат.** Сцены горизонтальные 1536×1024. Имя файла указано в заголовке.
5. **Надписей нет.** Деванагари ChatGPT рисует с ошибками. Вывеска лавки — только рисунок ладду, на доске цен пустые строки. Если буквы появились: «Remove all text and letters, change nothing else».
6. **Боги и обряды.** Изображения Ганеши, Лакшми и Ханумана — маленькие картинки в рамках, как в настоящей лавке. Без карикатуры: это домашние святыни.
7. **Детали, которые нужно проверить**, перечислены под каждой сценой. По ним я напишу задания «По картинке» и «Опишите картинку». Если чего-то нет, перегенерируйте или скажите мне.

Готовые картинки положите в `art/khanna/` с именами из заголовков.

---

## Общий стиль (вставлять перед каждым промптом)

```
Style lock: warm hand-drawn book illustration for a language-learning app, the same visual family as a friendly cartoon beaver mascot: slightly uneven black ink contours, clean smooth matte marker colour fills, gentle humour, readable at phone size. Palette: marigold yellow, saffron, peacock blue, leaf green, rose pink, warm cream. No watercolour bleed, no paper grain, no photorealism, no 3D render, no gloss, no anime.
Setting lock: present-day Old Delhi near Chandni Chowk: narrow crowded lanes, old three-storey buildings with small balconies, tangled electric wires overhead, cycle rickshaws and auto-rickshaws, marigold garlands, brass and clay lamps, chai in small clay cups, street cows. People in ordinary modern clothes: kurtas, salwar kameez, saris, jeans and shirts, a mix as in real life. No snake charmers, elephants, turbans on everyone, staged poverty or fairy-tale palaces.
Viewpoint lock: storybook view of the scene from the side, like a page of a picture book; the characters interact with each other, not with the viewer.
Composition lock: one clear scene, characters large and easy to recognise, uncluttered background. Absolutely no text, letters (neither Devanagari nor Latin), numbers, captions, speech bubbles or watermarks anywhere; signs and price boards show only pictograms or blank lines.
```

---

## 1. Лист персонажей: семья Кханна, `hi-family.png` (1536×1024)

```
Character reference sheet: five members of one North Indian family standing side by side, full figure, front view, plain warm cream background, consistent scale, no text or labels.
1) DADI JI, 88, the grandmother: tiny and bent, mischievous smile, thick round glasses, white hair in a small bun, white cotton sari with a thin blue border, a walking stick, an old brass key hanging on a red thread around her neck.
2) PAPA, SURESH, 60, owner of the sweet shop: plump, cheerful, grey moustache, receding grey hair, a small red tilak mark on the forehead, white kurta-pajama with a cotton apron, a red sacred thread on the wrist, a steel ladle in hand.
3) MAA, SUNITA, 56, the mother, who runs the house and keeps the shop's accounts: warm and bossy, grey hair in a bun, a green cotton sari, a bunch of keys tucked at the waist, a thick account ledger and a pen in her hands.
4) RAJ, 34, the son, a doctor: calm, kind, neatly trimmed beard, short black hair, light blue shirt with rolled sleeves, a stethoscope around his neck, a wristwatch.
5) ANITA, 30, the daughter, a Hindi schoolteacher: lively, expressive hands, long black hair in a braid, small red bindi, silver jhumka earrings, a mustard-yellow kurta with leggings and a printed dupatta, a cloth bag full of exercise books.
```

Что проверить: у Дади-джи ключ на красной нитке и палочка, у папы тилак и фартук, у мамы связка ключей и гроссбух, у Раджа стетоскоп. По этим приметам героев будет легко узнать во всех сценах.

## 2. Лист персонажей: Ира, Рахим-чача и Гаури, `hi-friends.png` (1536×1024)

```
Character reference sheet in the same style and scale as the family sheet: three characters side by side, full figure, front view, plain warm cream background, no text or labels.
1) IRA, 28, a young woman from Belarus who came to Delhi for a year to learn Hindi: friendly, curious, light-brown hair in a ponytail, grey-blue eyes, a few freckles; a long cotton kurta top in peacock blue over jeans, sneakers, a canvas tote bag, a small notebook and pen.
2) RAHIM CHACHA, 65, the master sweet-maker of the shop: thin and wiry, white crocheted cap, short white beard, rimless glasses, white kurta with rolled sleeves, a big perforated ladle for frying jalebi, a kind sly smile.
3) GAURI, a gentle white street cow with soft brown eyes, a small marigold garland around her neck.
```

## 3. Лавка снаружи, `hi-shop.png` (1536×1024)

```
The front of an old family sweet shop in a narrow lane of Old Delhi near Chandni Chowk, late afternoon light. A narrow three-storey old building: on the ground floor the open shop with glass counters full of trays of round yellow laddus, orange spiral jalebis and white and silver sweets; at the entrance a huge iron wok on a gas burner with jalebis frying; above the entrance a signboard with only a painted laddu, no letters. Inside on the back wall, small framed pictures of Ganesha and Lakshmi with a marigold garland and a brass lamp. The two upper floors are the family home: a small balcony with a potted tulsi plant and washing on a line. Tangled electric wires overhead, a cycle rickshaw passing, a white cow with a marigold garland standing at the shop step. No people in the foreground except a blurred passer-by. No text anywhere.
```

Что проверить: огромная сковорода-кадхай с джалеби у входа, витрины, вывеска с одним ладду, картинки Ганеши и Лакшми в глубине, балкон с тулси, провода, корова у ступеньки.

---

## Сцены темы «Лигатуры»

### `hi-a01.png`: अध्याय 1. दिल्ली (приезд)
```
Afternoon in the crowded lane in front of the sweet shop (same shop as the reference). An auto-rickshaw has just stopped; IRA steps out with a big suitcase and her tote bag, looking around in amazement at the wires, the crowd and the signboards (blank). ANITA is already out, laughing and pointing at the shop. GAURI the white cow stands at the shop step, eating a flatbread from a cardboard box. PAPA comes out of the shop wiping his hands on a towel over his shoulder and holds out a round yellow laddu on a leaf to Ira with a broad welcoming smile.
```
Что видно: моторикша, Ира с чемоданом, Анита показывает на лавку, корова ест лепёшку из коробки, папа протягивает ладду на листке, провода над улицей.

### `hi-a02.png`: अध्याय 2. प्रसाद (прасад)
```
Inside the sweet shop. Glass counters with trays of yellow laddus and orange jalebis. At the back, RAHIM CHACHA fries jalebis in a huge iron wok and laughs into his beard. On the wall, an old black-and-white framed photo of a moustached man (the late grandfather) with a marigold garland. DADI JI stands by the counter with a brass tray holding a clay oil lamp and flowers, and with her other hand slyly takes one laddu from a tray. In the doorway, RAJ in his light blue shirt with a stethoscope raises both hands in protest. IRA watches from the side, trying not to laugh. PAPA behind the counter shakes his head with a smile.
```
Что видно: Рахим-чача у сковороды, джалеби, фото деда в гирлянде, Дади-джи с подносом (лампа и цветы) тайком берёт ладду, Радж в дверях протестует, Ира сдерживает смех.

### `hi-a03.png`: अध्याय 3. लाहौर (Лахор)
```
Evening at the shop entrance, warm lamp light, the lane outside blue with dusk and cycle rickshaws passing. PAPA behind the counter weighs laddus on an old brass scale for a customer, a middle-aged man. A young woman with a phone looks at the trays. In front, DADI JI sits on an old wooden chair by the door and holds up an old brass key, looking far away. IRA sits next to her on a low stool, listening closely. In the back, RAHIM CHACHA turns off the fire under the wok.
```
Что видно: папа взвешивает ладду на старых весах, покупатель, девушка с телефоном, Дади-джи на стуле со старым ключом, Ира на табурете слушает, вечер, рикши.

### `hi-a04.png`: अध्याय 4. शिक्षिका (учительница)
```
Morning at the foot of the narrow staircase that leads from the shop up to the family home. ANITA, with her cloth bag full of exercise books, bends down and touches DADI JI's feet with her right hand. DADI JI, leaning on her stick, places her hand on Anita's head in blessing, smiling. IRA stands on the stairs with a cup of chai, watching with curiosity. RAJ leans out of the doorway with his doctor's bag, grinning and teasing his sister. A small framed picture of Ganesha and a marigold garland hang by the stairs.
```
Что видно: Анита касается ног Дади-джи, рука бабушки у Аниты на голове, Ира на лестнице с чаем, Радж в дверях с сумкой дразнит сестру, картинка Ганеши у лестницы.

---

## Сцены темы «Род»

Как и раньше: перед промптом вставить «Общий стиль», прикрепить оба листа персонажей.

### `hi-a05.png`: अध्याय 5. इरा का कमरा (комната Иры)
```
Evening in a small, very clean rooftop room on the third floor of the old house. A big open window shows flat Old Delhi rooftops, colourful kites in the sky and the domes of a large old mosque in the distance at sunset. Inside: a narrow bed with a bright block-printed bedspread, an old dark wooden desk with carved legs, and on it a thick old book wrapped in red cloth. IRA has just put down her suitcase and stands at the window with arms wide open in delight. ANITA, laughing, pushes the old wooden door, which is clearly creaking (small motion lines near the hinge, no text). In the doorway behind them, a glimpse of a narrow steep staircase going down.
```
Что видно: маленькая чистая комната, большое окно, крыши, воздушные змеи и купола за окном, старый стол, старая книга в красной ткани, Ира у окна, Анита открывает скрипучую дверь.

### `hi-a06.png`: अध्याय 6. आँगन (внутренний дворик)
```
Early morning in the small inner courtyard of the house, open to the sky. In the centre, a tulsi (holy basil) bush grows in a square raised brick-and-plaster planter painted white and saffron. DADI JI in a white sari pours water on it from a small copper pot, with a tiny clay lamp burning at its base. IRA, in a kurta, has stretched out her hand towards a tulsi leaf, and DADI JI gently moves her hand away with a kind but firm look. From a kitchen doorway, MAMA leans out holding two steaming glasses of milky tea. Down the stairs runs RAJ in a white doctor's coat with a stethoscope, waving cheerfully. Morning light, pigeons on the parapet.
```
Что видно: тулси на кирпичной тумбе, Дади-джи поливает из медного кувшина, лампадка, Ира тянется к листику и Дади-джи отводит её руку, мама с двумя стаканами чая, Радж в белом халате сбегает по лестнице, голуби.

---

## Сцены тем «Множественное число» и «Послелоги»

Как и раньше: перед промптом вставить «Общий стиль», прикрепить оба листа персонажей. Начинать лучше с a09, a10, a11.

### `hi-a07.png`: अध्याय 7. शीशे की अलमारी (витрина)
```
Inside the crowded sweet shop before Diwali. A long glass counter with trays of yellow laddus, orange jalebis and white diamond-shaped barfis; stacks of big red boxes and small green boxes. IRA in a kurta behind the counter holds out a small box to two schoolgirls in uniform with braids, who are counting coins. RAHIM CHACHA with a tray of broken jalebis looks up at the ceiling, pretending not to notice. PAPA throws up his hands but laughs.
```
Что видно: ладду, джалеби, барфи; большие красные и маленькие зелёные коробки; Ира протягивает коробочку двум девочкам с монетками; Рахим-чача смотрит в потолок; папа смеётся.

### `hi-a08.png`: अध्याय 8. साड़ियाँ (сари)
```
A traditional sari shop: a floor covered with a white mattress, shelves of folded fabrics up to the ceiling. A cheerful shopkeeper unrolls a pink sari with a golden border; red, yellow and blue saris lie around in waves, a black one is put aside. IRA sits on the mattress with a pink sari held to her shoulder and looks at both her hands; ANITA nods with approval. The shopkeeper's helper offers a tray with dozens of pink glass bangles. Next to them a mother with two daughters argues over kurtas.
```
Что видно: розовое сари с золотой каймой; чёрное отложено; Анита кивает; поднос с розовыми браслетами; мама с двумя дочками.

### `hi-a09.png`: अध्याय 9. पहले गणेश जी (сначала Ганеша)
```
The sweet shop before dawn, dark blue light outside. PAPA lights a small clay oil lamp on a little shelf shrine above the counter with small framed pictures of Ganesha and Lakshmi and marigolds; his face glows in the lamp light. IRA stands beside him with her palms together, looking puzzled at an empty leaf in front of the shrine where a sweet should be. On the staircase, DADI JI with her walking stick sneaks away, chewing, one hand behind her back holding a half-eaten yellow laddu. RAHIM CHACHA comes in at the door with two steel milk cans. A cloth bag hangs on the door.
```
Что видно: лампадка перед Ганешей; пустой листок; Дади-джи уходит с ладду за спиной; Рахим-чача с двумя бидонами молока; сумка на двери.

### `hi-a10.png`: अध्याय 10. टोकरी बस में है (корзина и обезьяны)
```
An Old Delhi street in front of the family house. RAJ, sweaty, stands next to his scooter with a big wicker basket of apples and pomegranates on his shoulder and points up. In a large tree by the road sit three cheeky macaques happily eating bananas and dropping the peels. MAA in her green sari holds her head with both hands; IRA covers her mouth, trying not to laugh. In the background a red city bus drives over a bridge.
```
Что видно: Радж со скутером и корзиной; обезьяны на дереве едят бананы; мама схватилась за голову; Ира смеётся; красный автобус на мосту.

### `hi-a11.png`: अध्याय 11. पुराना संदूक (сундук)
```
A quiet room with old furniture, soft afternoon light with dust in the air. An old wooden trunk stands open in the corner; inside, an embroidered cloth, bundles of letters tied with thread and black-and-white photographs. DADI JI sits on a low stool by the trunk, an old photo in her hands, looking far away. IRA kneels next to her. ANITA holds a letter and looks at it, puzzled. RAHIM CHACHA stands by the door with a tray of tea glasses, touched. MAA with a cleaning cloth has stopped working. A branch of marigolds lies on the lid of the trunk. The letters show only wavy lines, no readable text; the photographs show only small blurred figures.
```
Что видно: открытый сундук, письма, старые фотографии; Дади-джи с фото; Ира рядом; Анита с письмом; Рахим-чача с чаем; бархатцы на крышке.

---

## 4. Лист персонажей: Прия, Насима, Ариф и Рохан, `hi-new1.png` (1536×1024)

Нужен до сцен a14 и дальше. Прикрепите к промпту листы `hi-family` и `hi-friends`, чтобы совпали стиль и рост.

```
Character reference sheet in the same style and scale as the attached sheets: four characters side by side, full figure, front view, plain warm cream background, no text or labels.
1) PRIYA, 30, a hospital doctor: confident, quick ironic smile, shoulder-length black wavy hair, small nose stud, a teal kurta with white trousers, a small backpack on one shoulder.
2) NASIMA, 60, Rahim Chacha's wife: short, gentle, lively eyes, a white dupatta over her grey hair, a lilac salwar kameez, thin silver bangles.
3) ARIF, 17, Rahim Chacha's grandson: tall and thin, tousled black hair, first hint of a moustache, a red checked shirt with rolled sleeves, jeans, a shy proud grin.
4) ROHAN, 9, a pupil at Anita's school: small, very mischievous, a missing front tooth, messy black hair, white school shirt, navy shorts, one sock down.
```

Что проверить: у Прии волосы до плеч и бирюзовая курта (у Аниты коса и горчичная), у Насимы белая дупатта, у Рохана нет переднего зуба.

## 5. Лист персонажей: тётя, сардар-джи, пандит и человек из компании, `hi-new2.png` (1536×1024)

```
Character reference sheet in the same style and scale as the attached sheets: four characters side by side, full figure, front view, plain warm cream background, no text or labels.
1) MAUSI, 58, the mother's sister from Gurgaon: plump, elegant and nosy, dyed dark-brown hair in a neat bob, a bright magenta sari, a pearl necklace, a thick cardboard folder under her arm.
2) SARDAR JI, 62, a Sikh neighbour: tall and broad, dark blue turban, long grey beard, light grey shirt, dark trousers, a steel bracelet, a booming friendly laugh.
3) PANDIT JI, 55, the priest of the neighbourhood temple: round face, clean-shaven, a small sandalwood mark on the forehead, white dhoti, a saffron shawl over a white kurta, a cloth-bound almanac in his hands.
4) THE COMPANY MAN, 42: slim, tidy, dark grey business suit, white shirt without a tie, thin-framed glasses, a black leather document case; polite and a little tired, not a villain.
```

Что проверить: у тёти папка, у сардар-джи синий тюрбан и борода, у пандита книга, человек из компании обычный вежливый служащий, а не злодей.

---

## Сцены тем 5–31, главы 12–38

**Что прикреплять.** Перед каждым промптом вставляйте «Общий стиль». К каждой сцене нужны листы `hi-family` и `hi-friends`. Остальное указано под заголовком сцены: `hi-new1`, `hi-new2` или `hi-shop`.

**С чего начать.** Если рисовать всё сразу не хочется, начните с шести главных сцен: a18 (Дивали), a25 (Холи), a28 (Варанаси), a31 (пожар), a35 (свадьба), a38 (прощание).

### `hi-a12.png`: अध्याय 12. दादी जी का एल्बम (альбом Дади-джи)
```
Evening at the family dining table after supper, one warm lamp above. A big heavy old photo album lies open; IRA, ANITA and RAJ lean over it. DADI JI sits at the head of the table and holds out one new colour photograph to Ira: in it a tiny group stands by a tulsi bush. On the open album page: a black-and-white wedding picture of a young woman under a veil and a serious young man, and next to it a picture of a laughing toddler with a round laddu in each hand. PAPA looks out of the kitchen with his ladle, embarrassed. The photographs show only small simple figures, no writing.
```
Что видно: открытый альбом; свадебная фотография; малыш с ладду в обеих руках; Дади-джи протягивает Ире новый снимок; смущённый папа с половником.

### `hi-a13.png`: अध्याय 13. एक सड़क, चार धर्म (одна улица, четыре веры)
```
The community dining hall of a Sikh gurdwara, bright and clean. Everyone sits cross-legged on long mats on the floor in one row and eats from steel trays with dal, rice and flatbreads: IRA and ANITA with covered heads, next to Ira an old Sikh man in a blue turban, opposite them schoolchildren in uniform. A volunteer pours dal from a steel bucket. Everyone's head is covered with a scarf or a turban. Through the wide open door one can see the busy street with temple spires and a mosque minaret in the distance, and GAURI the white cow lying calmly in the middle of the road while rickshaws go round her.
```
Что видно: длинный ряд на полу; подносы с далом, рисом и лепёшками; старик в синем тюрбане; школьники; доброволец с ведром; за дверью Гаури посреди дороги. Проверьте, что головы покрыты у всех.

### `hi-a14.png`: अध्याय 14. रहीम चाचा की गली (переулок Рахима-чачи)
Прикрепить ещё: `hi-new1`, `hi-new2`.
```
Evening in a narrow lane behind the big old mosque of Delhi, its domes above the roofs, warm lanterns. In front of an open green door NASIMA welcomes the guests, one hand raised to her forehead in the adab greeting; IRA answers with the same gesture, a little awkwardly. RAHIM CHACHA stands between them, proud. ANITA smiles beside Ira. In the neighbouring doorway SARDAR JI sits on a stool with a glass of tea and waves. Through the green door one sees a stove with a kettle and on the wall an old framed photograph of two small boys, each with an orange jalebi.
```
Что видно: зелёная дверь; Насима и Ира здороваются жестом «адаб»; сардар-джи на табурете с чаем; за дверью чайник и фотография двух мальчиков с джалеби; купола мечети.

### `hi-a15.png`: अध्याय 15. सौ सवाल (сто вопросов)
```
Early morning on the kitchen floor. DADI JI sits by a brass tray with a small lit oil lamp, marigolds, a little bowl of sandalwood paste and a coil of red thread. With one finger she puts a small sandalwood dot on IRA's forehead. IRA kneels beside her with an open notebook on her lap (blank pages) and has gone still, eyes turned up to the dot. RAJ, buttoning his shirt cuff, laughs in the doorway. Under the table a ginger cat has stopped eating a flatbread and stares at everyone.
```
Что видно: поднос с лампой, цветами, сандалом и красной нитью; Дади-джи ставит точку Ире на лоб; тетрадь; Радж в дверях; кошка под столом с лепёшкой.

### `hi-a16.png`: अध्याय 16. एक सौ एक डिब्बे (сто одна коробка)
Прикрепить ещё: `hi-shop`.
```
Midnight in the closed sweet shop two days before Diwali. Towers of red sweet boxes fill the counter and the floor. ANITA on tiptoe counts the boxes with her finger; IRA, floury and sleepy, sits among the towers holding a handful of coins and looks worried. RAHIM CHACHA with rolled-up sleeves rolls the last yellow laddu; PAPA leans on the counter, exhausted and happy. DADI JI has taken one single box and places it in front of the little wall shrine with the framed picture of Lakshmi and a burning clay lamp. The wall clock has hands but no numbers.
```
Что видно: башни красных коробок; Анита считает; Ира беспокоится; Рахим-чача лепит последний ладду; Дади-джи ставит одну коробку перед Лакшми; полночь на часах.

### `hi-a17.png`: अध्याय 17. पाँच बजे की चाय (чай в пять утра)
Прикрепить ещё: `hi-shop`.
```
Five o'clock in the morning, deep blue light in the lane, one warm lamp inside the shop. PAPA and IRA sit side by side on the shop step, each with a small glass of steaming milky tea, silent and content, not looking at each other. A pot of milk steams on the stove behind them; in the wall shrine a tiny lamp burns. GAURI the white cow stands right in front of them, looking patiently at a flatbread lying on Papa's knee. The lane is empty, a few pigeons.
```
Что видно: пустой переулок до рассвета; папа и Ира на ступеньке с чаем; молоко на плите; лампадка; Гаури ждёт лепёшку.

### `hi-a18.png`: अध्याय 18. दिवाली की रात (ночь Дивали)
Прикрепить ещё: `hi-new1`.
```
Diwali night in the inner courtyard, dark blue sky with a few distant fireworks. Dozens of small clay oil lamps burn on the steps, the parapet and around the tulsi planter. On the floor a large round rangoli of coloured powders, ANITA still kneeling with pink powder in her fingers. In the centre IRA sets a lit lamp on the threshold, and DADI JI bends to her and gently covers Ira's hand with her own. PAPA hands a sparkler to RAJ, who holds it at arm's length, frightened. MAA in her green sari, hands on her hips, is pleased. RAHIM CHACHA and NASIMA come in through the gate with a large dish covered with a cloth.
```
Что видно: лампы повсюду; ранголи; Ира ставит лампу на порог, рука Дади-джи поверх её руки; Радж боится бенгальского огня; Рахим-чача и Насима с блюдом под салфеткой.

### `hi-a19.png`: अध्याय 19. रसोई के नियम (правила кухни)
```
A busy family kitchen seen from inside. IRA stands barefoot, flour on her nose, her hands and the floor, and proudly holds out a plate with two samosas across the threshold. On the other side of the threshold RAJ, in polished black shoes and with his doctor's bag, reaches for the plate. MAA in her green sari, a rolling pin in her hand, points sternly at his shoes. By the door outside, a neat row of slippers. On the stove a pan with sizzling oil and a pot of dal; dough on the table.
```
Что видно: Ира босиком с мукой на носу; тарелка с двумя самосами через порог; Радж в ботинках; мама со скалкой показывает на ботинки; ряд шлёпанцев снаружи.

### `hi-a20.png`: अध्याय 20. राज को क्या पसंद है? (что нравится Раджу?)
Прикрепить ещё: `hi-new2`.
```
Sunday family lunch around a big table full of dishes: okra, spinach, rice, flatbreads, a small bowl of brown gulab jamuns. MAUSI in her magenta sari leans towards MAA and whispers behind her hand while clearly pointing with her eyes at RAJ, who chokes on his plain yellow khichdi. IRA sits wrapped in a shawl and a knitted winter hat with a pompom, holding a hot glass of tea. DADI JI stretches a spoon towards the gulab jamuns; PAPA and ANITA laugh.
```
Что видно: тётя шепчет маме; Радж поперхнулся кхичди; Ира за столом в зимней шапке; Дади-джи тянется к гулаб-джамунам; бамия, шпинат, лепёшки.

### `hi-a21.png`: अध्याय 21. माँ की योजना (мамин план)
Прикрепить ещё: `hi-new2`.
```
A cut-away view of two rooms side by side. On the left, the living room: MAA and MAUSI on the sofa with an open cardboard folder on their knees, one page with a small portrait of a young woman and one with a square astrological diagram without any signs; DADI JI in an armchair looks at a framed photograph of a moustached man with a marigold garland. On the right, behind the door that is slightly ajar, IRA and ANITA stand on tiptoe one above the other and eavesdrop, fingers on their lips. RAJ comes down the corridor towards them with his doctor's bag, suspecting nothing.
```
Что видно: папка с портретом и гороскопом; мама и тётя на диване; Дади-джи смотрит на фото деда; Ира и Анита подслушивают; Радж идёт по коридору.

### `hi-a22.png`: अध्याय 22. छत पर जनवरी (январь на крыше)
Прикрепить ещё: `hi-new1`.
```
A cold bright January morning on a flat Old Delhi rooftop, the sky full of colourful paper kites. RAJ, in a sweater, as excited as a ten-year-old boy, stares up at his red kite, whose string has just been cut and which floats away. IRA in a coat and a knitted hat holds the big wooden spool of string. On the opposite roof ARIF raises both fists in triumph, a black kite high above him. ANITA laughs. DADI JI, wrapped in a woollen shawl, calmly opens a large bag at her feet full of spare kites.
```
Что видно: небо в змеях; улетающий красный змей; чёрный змей Арифа над соседней крышей; Ира с катушкой; у Дади-джи сумка запасных змеев.

### `hi-a23.png`: अध्याय 23. पीला दिन (жёлтый день)
Прикрепить ещё: `hi-new1`.
```
A school courtyard decorated with marigold garlands; everyone wears yellow. A small dignified statue of the goddess Saraswati with a veena and a white swan stands on a decorated table, children's books and pens laid in front of it. On a low stage a girl in a cuckoo costume sings and three boys are dressed as trees, one of the trees has fallen asleep standing. ROHAN in a yellow shirt grins at IRA, who wears a yellow sari that is slightly coming loose, and she holds it with one hand and smiles. At the side ANITA, in yellow, holds a phone to her ear, and her face has turned worried.
```
Что видно: все в жёлтом; Сарасвати с виной и лебедем; книги и ручки перед ней; девочка-кукушка и трое деревьев, одно спит; Ира придерживает сари; встревоженная Анита с телефоном.

### `hi-a24.png`: अध्याय 24. शिवरात्रि की रात (ночь Шиваратри)
```
Three o'clock at night in the courtyard of an old Shiva temple, many small oil lamps, brass bells hanging in a row, a few devotees with brass pots of milk and green bael leaves in the background. On the stone steps sit DADI JI wrapped in a white shawl, IRA, ANITA and MAA. PAPA has just sat down next to his mother, shoulders lowered, tired; DADI JI has turned to him and laid her hand on his. A quiet, tender scene, blue night and golden lamp light.
```
Что видно: колокольчики и лампы; люди с молоком и листьями баэля; семья на ступенях; усталый папа рядом с Дади-джи, её рука на его руке.

### `hi-a25.png`: अध्याय 25. प्रिया और नीला रंग (Прия и синяя краска)
Прикрепить ещё: `hi-new1`.
```
Holi morning in the lane, clouds of pink, green and yellow powder, everyone splashed with colour. Above, on a low first-floor balcony, RAJ in a spotless white kurta has just been hit on the forehead by a blue water balloon: a big blue splash runs down his surprised face. Below, PRIYA, her hand still raised after the throw, covers her mouth with the other hand. ROHAN soaks laughing IRA with a big water gun. PAPA hugs RAHIM CHACHA, both pink with powder. GAURI the cow is completely pink and perfectly calm. MAA stands with an empty tray, looking from Priya to Raj with sudden interest.
```
Что видно: синее пятно на лбу Раджа; Прия прикрывает рот; Рохан с брызгалкой; папа обнимает Рахима-чачу; розовая Гаури; мама с пустым подносом.

### `hi-a26.png`: अध्याय 26. एक चाय और (ещё по одному чаю)
Прикрепить ещё: `hi-new1`.
```
A small plain tea house opposite a hospital, late afternoon. RAJ and PRIYA sit at a tiny table by the window, several empty clay cups between them. PRIYA, amused, pours a third heaped spoon of sugar into her tea; RAJ stares at the spoon in doctor's horror and at the same time blushes to his ears. Through the window one sees a cheerful spring festival procession with a decorated palanquin and marigolds passing by, and, behind a lamp post, MAUSI in her magenta sari peeking at them.
```
Что видно: пустые глиняные чашки; третья ложка сахара; Радж краснеет; за окном процессия с паланкином; тётя подглядывает из-за столба (этого в главе нет, это шутка для описания картинки).

### `hi-a27.png`: अध्याय 27. दादी जी को काशी जाना है (Дади-джи едет в Каши)
```
A hot May evening in Dadi Ji's room, a ceiling fan, bright light behind the curtains. An old suitcase lies open on the bed. RAJ has pulled a sweet box out of it and shows twelve yellow laddus with a reproachful face. DADI JI, leaning on her stick with great dignity, looks innocently at the ceiling. IRA folds a white sari. MAA stands with a long list (only wavy lines) and a pencil; PAPA wipes his forehead with a towel. A strip of pills lies next to the suitcase.
```
Что видно: открытый чемодан; Радж нашёл коробку с двенадцатью ладду; Дади-джи делает вид, что ни при чём; Ира складывает сари; мама со списком; таблетки.

### `hi-a28.png`: अध्याय 28. दुनिया का सबसे पुराना शहर (самый старый город)
```
Sunrise on the Ganges in Varanasi. In a wooden rowing boat with a young oarsman sit DADI JI and IRA. DADI JI has lowered her hand into the golden water and looks far away; IRA beside her keeps silent and holds her by the elbow. On the seat a sweet box with only one single laddu left. On the water float a few tiny leaf bowls with a flame and marigold petals. In the background the famous stone steps rise from the river with old temples and palaces and small figures of people greeting the sun. Calm, wide, golden light. No funeral pyres.
```
Что видно: лодка с гребцом; рука Дади-джи в воде; Ира держит её под локоть; один ладду в коробке; огоньки на воде; ступени и храмы. Костров быть не должно.

### `hi-a29.png`: अध्याय 29. राखी (ракхи)
Прикрепить ещё: `hi-new1`.
```
A rainy August day inside the old sweet shop. Water drips from the ceiling into buckets and pots of different sizes standing all over the floor. In the centre PAPA silently holds out his wrist and NASIMA ties a bright rakhi thread around it, both moved. RAHIM CHACHA stands behind them with a wet black umbrella. By the window with streams of rain RAJ, already with one rakhi on his wrist, offers his hand to IRA, who looks up surprised and happy, a red thread in her fingers. Outside, the lane is flooded and a lost slipper floats by.
```
Что видно: вёдра под каплями; Насима повязывает ракхи папе; Рахим-чача с зонтом; Радж протягивает руку Ире; за окном плывёт шлёпанец.

### `hi-a30.png`: अध्याय 30. मटकी (горшок с простоквашей)
Прикрепить ещё: `hi-new1`.
```
Festival of Janmashtami in the lane. A clay pot decorated with flowers hangs on a rope high between the houses. Below it a cheerful three-level human pyramid: strong neighbours in a ring at the bottom, on the shoulders of a milkman stands RAJ with rolled-up sleeves, on Raj's shoulders ROHAN, who has just broken the pot with a stick: white curd pours over all of them. PRIYA in the crowd laughs and holds a bowl of ice. IRA has Raj's stethoscope around her neck and claps. From a balcony MAA covers her eyes and PAPA throws up his arms; DADI JI laughs in delight.
```
Что видно: горшок на верёвке; пирамида, Радж во втором ряду, Рохан наверху; льётся простокваша; Прия с миской льда; у Иры стетоскоп; мама закрывает глаза.

### `hi-a31.png`: अध्याय 31. आग (пожар)
Прикрепить ещё: `hi-shop`, `hi-new2`.
```
Night in the lane just after a fire has been put out, nobody is badly hurt. The front of the sweet shop is black with soot, the glass counter is broken, the signboard is burnt, thin grey smoke, puddles and buckets everywhere. PAPA sits on the threshold, his head lowered. In the centre RAHIM CHACHA, barefoot, sooty, his hands wrapped in a wet cloth, gives DADI JI an old round brass tray that shines in the lamplight; she takes it with both hands. MAA has her hand on Papa's shoulder. SARDAR JI holds a garden hose, neighbours stand with empty buckets. IRA hugs GAURI's neck. Serious and tender mood, no flames.
```
Что видно: чёрная от копоти лавка, разбитая витрина; папа на пороге; Рахим-чача отдаёт Дади-джи латунное блюдо; сардар-джи со шлангом; соседи с вёдрами; Ира обнимает Гаури. Открытого огня и крови быть не должно.

### `hi-a32.png`: अध्याय 32. नई दीवारें (новые стены)
Прикрепить ещё: `hi-new1`, `hi-new2`.
```
The sweet shop under repair in warm autumn light. A carpenter planes a wooden signboard with a painted laddu and no letters, a mason lays plaster, a painter stands on a ladder. Children bring old black-and-white photographs, and ANITA pins them on a string and compares them with the wall. RAHIM CHACHA, one hand bandaged, sits on a chair like a professor and points at a wok where ARIF is squeezing out a jalebi that looks more like a snake. PRIYA hands out glasses of tea, fresh henna patterns on her palms. PAPA mixes plaster himself, his moustache white with dust.
```
Что видно: плотник, каменщик, маляр; старые фотографии на верёвке; Рахим-чача с повязкой на стуле; Ариф и джалеби-змея; Прия с чаем и мехенди; папа весь в пыли.

### `hi-a33.png`: अध्याय 33. जब रावण जला (когда сгорел Равана)
Прикрепить ещё: `hi-new1`.
```
Dussehra evening on a large field near a red sandstone fort, the last sunset light. In the distance a huge paper effigy of ten-headed Ravana, taller than houses, burns with bright orange flames and sparks; the crowd is seen from behind at a safe distance. In front the whole family in one row, faces lit by the fire: IRA grips RAJ's left hand, PRIYA his right; DADI JI sits on a folding chair; PAPA is not looking at the fire but at his family, counting them on his fingers; MAA, ANITA. In front of them ROHAN in a monkey costume holds his own torn-off tail in his hand.
```
Что видно: горящее чучело Раваны вдали; Ира и Прия держат Раджа за руки; папа считает семью на пальцах; Рохан в костюме обезьяны с оторванным хвостом.

### `hi-a34.png`: अध्याय 34. सगाई (помолвка)
Прикрепить ещё: `hi-new1`, `hi-new2`.
```
The family living room, two families sit opposite each other, a mountain of sweets on a low table between them. In the centre DADI JI feeds PRIYA half of a yellow laddu with a triumphant smile. Next to them RAJ, his hand trembling, tries to put a ring on Priya's finger. PANDIT JI closes his book, smiling; two sheets with square diagrams without any signs lie on his knees. MAUSI clutches her pearl necklace. Priya's parents, a dignified couple in their sixties, the father with glasses and a grey moustache, laugh. IRA stands with a tray of tea glasses.
```
Что видно: гора сладостей; Дади-джи кормит Прию половинкой ладду; Радж с кольцом, рука дрожит; пандит закрывает книгу; тётя волнуется; Ира с подносом чая.

### `hi-a35.png`: अध्याय 35. घोड़े पर डॉक्टर (доктор на лошади)
Прикрепить ещё: `hi-new1`, `hi-new2`.
```
An evening North Indian wedding procession in the lane, strings of lights above. RAJ sits on a decorated white horse, in a cream sherwani and a red turban, his face half hidden behind a curtain of flowers, clinging to the saddle; the horse looks at him suspiciously. In front a small brass band in red uniforms plays. PAPA dances with both hands turning as if rolling laddus; SARDAR JI and MAUSI dance; DADI JI dances with raised arms sitting in a cycle rickshaw. IRA in a pink sari and ANITA in a green one laugh and clap. GAURI with a new garland walks at the end of the procession.
```
Что видно: Радж на белой лошади, лицо за цветами; духовой оркестр; папа танцует, будто лепит ладду; Дади-джи танцует сидя в рикше; Ира в розовом сари; Гаури в гирлянде.

### `hi-a36.png`: अध्याय 36. फिर दिवाली (снова Дивали)
Прикрепить ещё: `hi-shop`, `hi-new1`, `hi-new2`.
```
Early Diwali evening in front of the restored sweet shop: new wooden signboard with a painted laddu and no letters, marigold garlands, clay lamps along the step. ANITA turns an old-looking big key in the door; PAPA stands beside her, his hands empty, proud and with wet eyes. GAURI the cow has already put her head and one front leg through the door before everybody else. ARIF, in a white cap that is a little too big, holds a tray of perfect orange jalebis; RAHIM CHACHA, bareheaded for once, straightens the cap. A long queue of neighbours; at the side the COMPANY MAN waits politely like an ordinary customer. IRA, PRIYA and RAJ, MAA and DADI JI laugh at the cow.
```
Что видно: Анита открывает дверь ключом; Гаури входит первой; Ариф в белой шапочке с джалеби; Рахим-чача без шапочки поправляет её; очередь; человек из компании ждёт как обычный покупатель.

### `hi-a37.png`: अध्याय 37. किताबों की अलमारी (книжный шкаф)
```
Dadi Ji's quiet room in the evening, a lamp with a fabric shade. An old wooden cupboard with glass doors stands open, full of worn books with plain spines without any writing. DADI JI sits in her armchair with closed eyes and listens, smiling; IRA sits on the floor at her feet and reads aloud from an old yellowed book (only wavy lines on the pages). On the small table next to the armchair, lit by the lamp, lie a pair of old iron kitchen tongs. Some pages have yellow turmeric stains.
```
Что видно: шкаф с книгами; Дади-джи слушает с закрытыми глазами; Ира читает вслух у её ног; на столике старые щипцы (они важны для истории, без них картинку перегенерируйте).

### `hi-a38.png`: अध्याय 38. आख़िरी पन्ना (последняя страница)
Прикрепить ещё: `hi-shop`, `hi-new1`, `hi-new2`.
```
Morning farewell in front of the sweet shop. An auto-rickshaw waits with IRA's suitcase tied to it. DADI JI feeds IRA a spoonful of curd with sugar for a good journey. IRA, in her peacock-blue kurta, a red thread on her wrist and an old brass key in her hand, smiles through tears. Around them the whole family and the neighbours: PAPA, MAA with a huge parcel of food, ANITA wiping her eyes, RAJ taking half of the medicines out of a small bag that PRIYA holds, RAHIM CHACHA with NASIMA, ARIF, SARDAR JI, ROHAN waving. GAURI eats her first flatbread at the step. The composition repeats the arrival scene (hi-a01), with the same lane and the same light.
```
Что видно: Дади-джи даёт Ире ложку простокваши; старый ключ у Иры в руке; чемодан на моторикше; мама с огромным свёртком; Радж вынимает половину лекарств; Гаури с лепёшкой. Приложите к промпту готовую `hi-a01`, чтобы сцены перекликались.

## Если что-то не получается

- Герой не похож: «Compare with the reference sheet. Fix only the face, hair and clothes of (имя), keep everything else».
- В сцене слишком много людей (a34, a35, a36, a38): сначала попросите сцену с главными героями, потом «Add in the background: …».
- Появились буквы: «Remove all text and letters, change nothing else».
- Лишние пальцы или руки: «Fix the hands of (имя), change nothing else».
