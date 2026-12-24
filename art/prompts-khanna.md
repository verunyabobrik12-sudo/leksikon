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
