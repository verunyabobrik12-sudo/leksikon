# Курс турецкого, сюжет «Пансион Martı»: промпты для картинок в ChatGPT

Сюжет и герои описаны в `story-turkish.md`. Прежний файл `prompts-turkish.md` написан для старой четвёрки героев. Тех картинок не делали, поэтому начинаем с этого файла.

## Как работать

1. **Сначала два листа персонажей (промпты 1 и 2) и фасад пансиона (промпт 3).** Удачные варианты сохраните. К каждой сцене прикрепляйте оба листа персонажей, а к уличным сценам ещё и фасад. Иначе герои и дом будут каждый раз разными.
2. **Перед каждым промптом вставляйте блок «Общий стиль».** Если продолжаете в том же чате, добавьте: «Same style, the same characters and the same house as the reference sheets».
3. **Вид сцен.** В прежнем файле ученик смотрел на героев своими глазами. Здесь иначе: сцены показывают историю со стороны, как в книжке, и герои говорят друг с другом, а не со зрителем.
4. **Формат.** Сцены горизонтальные 1536×1024. Имя файла указано в заголовке.
5. **Надписей нет.** ChatGPT пишет по-турецки с ошибками. Вывеска пансиона — только силуэт чайки, на часах только стрелки. Если текст всё же появился: «Remove all text and letters, change nothing else».
6. **Детали, которые нужно проверить.** Под каждой сценой перечислено, что должно быть видно. По этим деталям я напишу задания «По картинке» и «Опишите картинку». Если чего-то нет, перегенерируйте или скажите мне, тогда я поменяю задания.

Готовые картинки положите в `art/pansion/` с именами из заголовков и напишите мне. После этого сделаю веб-версии, сцены над главами и задания по картинкам.

---

## Общий стиль (вставлять перед каждым промптом)

```
Style lock: warm hand-drawn book illustration for a language-learning app, the same visual family as a friendly cartoon beaver mascot: slightly uneven black ink contours, clean smooth matte marker colour fills, gentle humour, readable at phone size. Palette: warm cream, terracotta, turquoise, tulip red, olive green, sea blue. No watercolour bleed, no paper grain, no photorealism, no 3D render, no gloss, no anime.
Setting lock: present-day Balat, Istanbul: steep cobbled streets, old narrow houses painted in faded colours, wooden bay windows (cumba), the Golden Horn with ferries and seagulls, tulip-shaped tea glasses on small saucers, simit bread, street cats. People in ordinary modern clothes. No fezzes, belly dancers, flying carpets, camels or fairy-tale palaces.
Viewpoint lock: storybook view of the scene from the side, like a page of a picture book; the characters interact with each other, not with the viewer.
Composition lock: one clear scene, characters large and easy to recognise, uncluttered background. Absolutely no text, letters, numbers, captions, speech bubbles or watermarks anywhere; signs show only simple pictograms or blank shapes, clocks show only hands.
```

---

## 1. Лист персонажей: семья Аксой, `tr-family.png` (1536×1024)

```
Character reference sheet: five members of one Turkish family standing side by side, full figure, front view, plain warm cream background, consistent scale, no text or labels.
1) HASAN, 63, retired ferry captain: broad-shouldered, a little stooped, thick white moustache, short grey hair, kind wrinkles around the eyes, sunburnt hands; navy knitted cardigan over a white shirt with rolled sleeves, an old navy captain's cap, a screwdriver in his breast pocket.
2) NERMIN, 59, his wife, retired literature teacher, owner of the guesthouse: neat, upright, short silver bob, reading glasses on a beaded chain, a firm but warm look; plum dress with a cream cardigan, an apron with a small tulip pattern.
3) AYŞE, 36, their elder daughter, runs the guesthouse: kind, a bit tired but always laughing, shoulder-length chestnut hair under a loosely tied colourful headscarf, olive cardigan, long skirt, comfortable shoes, a phone and a pen in hand.
4) ALİ, 8, Ayşe's son: curious, big eyes, missing front tooth, messy dark hair, red hoodie, school backpack, pointing at something.
5) ELİF, 30, the younger daughter, a lawyer: confident, quick, long dark-brown wavy hair, warm brown eyes, small gold hoop earrings, smart turquoise blouse, dark trousers, a laptop bag over her shoulder and a takeaway coffee cup.
```

Что проверить: у Хасана усы и капитанская фуражка, у Нермин очки на цепочке, у Али нет переднего зуба. По этим приметам героев будет легко узнать во всех сценах.

## 2. Лист персонажей: гость, сосед и кошка, `tr-friends.png` (1536×1024)

```
Character reference sheet in the same style and scale as the family sheet: three characters side by side, full figure, front view, plain warm cream background, no text or labels.
1) MURAT, 32, a journalist from Izmir writing a book about Istanbul: tall, slightly untidy, short black hair, stubble, round glasses, big easy smile; denim jacket over a striped T-shirt, a big travel backpack, a notebook and pencil in hand.
2) MEHMET BEY, 55, owner of the small grocery shop across the street: short, round belly, grey stubble, bald on top, cheerful; brown shop apron over a checked shirt, prayer beads (tespih) in one hand, a tea glass in the other.
3) PAMUK, the guesthouse cat: a fluffy white cat with one grey ear and a superior expression, sitting.
```

## 3. Пансион снаружи, `tr-pansion.png` (1536×1024)

```
The front of a small family guesthouse on a steep cobbled street in Balat, Istanbul, morning light. A narrow three-storey old house painted faded turquoise, with a wooden bay window (cumba) on the first floor, white window frames, red geraniums in pots, three stone steps up to a green wooden door, a small hanging signboard showing only a seagull silhouette, no letters. A white cat with one grey ear sleeps on the top step. Across the street, a tiny grocery shop with crates of tomatoes, lemons and bread outside and a low stool by the door. At the bottom of the street, a glimpse of the Golden Horn with a white ferry and seagulls. Neighbouring houses in faded yellow, pink and red. No people. No text anywhere.
```

Что проверить: ровно три этажа, эркер, три ступеньки, чайка на вывеске, бакалея напротив, внизу вода с паромом.

---

## Сцены темы 1

### `tr-b01.png`: Bölüm 1. Gece misafiri (ночной гость)
```
Night, heavy rain. The open green door of the guesthouse, seen from the side so we see both the doorstep and the warm hallway. NERMIN (from the reference sheet) holds the door open with a welcoming smile. MURAT stands on the doorstep, soaking wet, a dripping umbrella in one hand and the big backpack on his shoulders, mid-sneeze with his eyes squeezed shut. In the hallway behind Nermin: HASAN in his cardigan and captain's cap, smiling; ALİ in striped pyjamas peeking from the staircase, pointing at Murat; PAMUK the white cat sniffing Murat's backpack. On a small hall table, a tulip-shaped glass of steaming tea on a saucer. A round wall clock with hands only, showing almost midnight. Warm yellow light inside, blue rain outside.
```
Что видно: дождь, мокрый Мурат с зонтом и рюкзаком, он чихает; Нермин у двери; Хасан и Али в пижаме в прихожей; кошка у рюкзака; стакан чая; часы около полуночи.

### `tr-b02.png`: Bölüm 2. Kayıt (регистрация)
```
Morning sunlight in the small hallway of the guesthouse. A wooden reception desk with a bell, a guest form and a pen, and a board with six hooks and six keys with blank tags behind it. AYŞE (from the reference sheet) stands behind the desk, writing on the form with a friendly smile. MURAT leans on the desk, dry now, in his denim jacket. On the staircase, ELİF hurries down with her laptop bag and takeaway coffee, waving to Ayşe. Behind her, ALİ slides down the banister with his school backpack, grinning, looking at Murat. A potted plant and an old framed photo of a ferry on the wall.
```
Что видно: стойка, звонок, анкета и ручка, доска с шестью ключами; Айше пишет; Мурат у стойки; Элиф с кофе и ноутбуком сбегает по лестнице; Али съезжает по перилам; фото парома на стене.

### `tr-b03.png`: Bölüm 3. Komşular (соседи)
```
Morning on the steep cobbled street in front of the guesthouse (same house as the reference). HASAN kneels on the bottom stone step, fixing it with a hammer, one hand on his lower back as if it hurts. Across the street, MEHMET BEY sits on a low stool outside his tiny grocery shop with a tea glass in his hand, raising it in greeting. NERMIN comes out of the green door carrying a tray with a golden pastry (börek) cut into squares. MURAT stands in the doorway with his notebook, looking surprised. ALİ runs down the street with his school backpack, waving goodbye over his shoulder. PAMUK sits on the windowsill of the bay window, watching everyone. Seagulls in the sky, the Golden Horn at the bottom of the street.
```
Что видно: Хасан чинит ступеньку и держится за спину; Мехмет-бей с чаем на табурете у лавки; Нермин с подносом бёрека; Мурат в дверях с блокнотом; Али бежит в школу и машет; кошка на подоконнике эркера; чайки.

---

## Сцены темы 2

Как и раньше: перед промптом вставить «Общий стиль», прикрепить оба листа персонажей. Новые гости из Анкары, Орхан-бей и Седа-ханым, описаны прямо в промпте сцены `tr-b06`.

### `tr-b04.png`: Bölüm 4. Dikte (диктант)
```
Evening in the cosy hallway-lounge of the guesthouse, warm lamp light. ALİ (from the reference sheet) sits at a small wooden table with an open school notebook, pencil in his fist, tongue out in concentration, frowning at the page. Next to him NERMIN stands upright like a teacher, reading glasses on the tip of her nose, a red pen in one hand and a finger raised, dictating. In an armchair in the background MURAT hides half his face behind an open book and whispers a hint to Ali with a hand at his mouth; Nermin glances at him sternly over her glasses. From the kitchen door HASAN comes in with a tray: two tulip-shaped tea glasses, a glass of milk and a plate of bread. PAMUK the white cat sits on the table and watches the pencil. The notebook shows only wavy scribbles, no readable letters.
```
Что видно: Али пишет в тетради за столом; Нермин в очках с красной ручкой диктует; Мурат в кресле шепчет подсказку и прячется за книгой; Нермин строго смотрит на него; Хасан несёт поднос с чаем, молоком и хлебом; кошка на столе.

### `tr-b05.png`: Bölüm 5. Kitaplar (книги)
```
Saturday morning in guest room No. 5: a small bright room with a bed, a window onto the Golden Horn and a tiny desk already buried under books. In the middle of the floor, a big open cardboard box full of books, notebooks and pens; books stacked in towers around it. PAMUK the white cat lies inside the box on top of the notebooks, looking very pleased with herself. ALİ kneels by the box holding up a framed photograph towards MURAT (the photo shows only small smiling silhouettes by the sea) and grins slyly. MURAT, holding an old thick dictionary, blushes bright red and waves his free hand: "no, no". In the doorway HASAN carries in a big old wooden table on his back, pretending not to listen.
```
Что видно: коробка с книгами, тетрадями и ручками; маленький стол завален книгами; кошка лежит в коробке на тетрадях; Али показывает фото и хитро улыбается; Мурат со старым словарём краснеет и машет рукой; Хасан вносит большой старый стол.

### `tr-b06.png`: Bölüm 6. Kahvaltı (завтрак)
```
Morning sun in the wooden bay window (cumba) of the guesthouse, a breakfast table seen from the side: white cheese, black and green olives, a jar of honey, boiled eggs in a bowl, a salt shaker, a basket of bread, sliced tomatoes and cucumbers, tulip-shaped tea glasses on saucers. HASAN in an apron pours dark red tea from a two-tier Turkish teapot (çaydanlık), shaking his head in mock horror at a lemon slice. New guests from Ankara: ORHAN BEY, about 70, thin, neat grey moustache, glasses, tweed jacket, holding up a slice of lemon with a polite smile; SEDA HANIM, about 68, elegant, short auburn-dyed hair, pearl necklace, a small cup of milky coffee in her hand. MURAT sits with a tea glass, grinning. ALİ with his school backpack reaches across the table for bread with honey. In the kitchen doorway NERMIN watches Hasan with arms crossed and a stern look.
```
Что видно: стол с хлебом, сыром, маслинами, мёдом, яйцами и солью; Хасан разливает чай из двухэтажного чайника и косится на лимон; Орхан-бей с ломтиком лимона; Седа-ханым с чашкой кофе с молоком; Мурат со стаканом чая; Али тянется к хлебу с мёдом; Нермин в дверях кухни скрестила руки.

---

## Сцены темы 3

### `tr-b07.png`: Bölüm 7. Ev turu (экскурсия по дому)
```
Sunday morning in the hallway of the guesthouse. ALİ (from the reference sheet) stands on a wooden chair and proudly points at framed photos on the wall: one shows a white Istanbul ferry with a yellow funnel and HASAN in his captain's cap on deck; another shows NERMIN younger, in front of a school blackboard; a third shows a smiling young man in a sailor's work overall on a ship. MURAT stands next to the chair, holding his notebook, looking where Ali points with amused interest. On a shelf below the photos: an old wooden valve radio and an old rotary telephone. Through the open front door a POSTMAN in a blue uniform with a shoulder bag holds out a small parcel and a pen for signing. PAMUK the white cat sniffs the parcel.
```
Что видно: Али на стуле показывает на фото; фото парома с Хасаном, фото Нермин у доски, фото моряка (Керем); Мурат с блокнотом; старое радио и старый телефон на полке; почтальон в дверях с посылкой и ручкой; кошка нюхает посылку.

### `tr-b08.png`: Bölüm 8. Fotoğraflar (фотографии)
```
Evening, the wooden bay window (cumba) of the guesthouse, warm lamp light, the lights of the Golden Horn outside. ELİF and MURAT sit side by side on the cushioned window seat with a big open family photo album on their knees. Elif laughs and points at a photo of a tiny girl with pigtails in front of the same green door; Murat looks at Elif rather than at the album, smiling shyly. Other photos in the album show only small blurred figures. In the background, through the kitchen doorway, NERMIN peeks at them with a finger on her lips, a dropped spoon on the floor at her feet, and HASAN behind her pretends to read a newspaper.
```
Что видно: Элиф и Мурат с альбомом в эркере; Элиф смеётся и показывает фото девочки с косичками; Мурат смотрит на Элиф; Нермин подглядывает из кухни, у её ног упавшая ложка; Хасан делает вид, что читает газету.

### `tr-b09.png`: Bölüm 9. Eski radyo (старое радио)
```
Daytime in the hallway of the guesthouse. AYŞE, in rubber gloves, packs old things into a big cardboard box by the door: a brass lamp, an old clock, chipped teacups. HASAN holds the old wooden valve radio tightly in his arms like a child, with a stubborn face. MURAT kneels by the radio, turning its knob; small musical notes float out of the speaker. NERMIN stands in the kitchen doorway with a tea towel, frozen, a soft dreamy smile on her face as she hears the song. ALİ looks from his grandfather to his mother, curious. A new modern lamp in its packaging leans against the wall.
```
Что видно: Айше в перчатках собирает старые вещи в коробку; Хасан прижимает к себе старое радио; Мурат крутит ручку, из радио идёт музыка; Нермин в дверях кухни слушает песню и улыбается; Али смотрит на деда и маму; новая лампа в коробке у стены.

---

## Сцены тем 4–6

Как и раньше: перед промптом вставить «Общий стиль», прикрепить оба листа персонажей (для уличных сцен ещё и фасад). Начинать лучше с b14, b16, b17, b18: в них больше всего действия. Остальные по желанию.

### `tr-b10.png`: Bölüm 10. Nerede? (где что)
```
Early morning chaos in the hallway of the guesthouse. HASAN, in his cardigan, looks under a sofa cushion for his glasses, which are clearly sitting on top of his head. AYŞE holds her phone and points towards an umbrella hanging by the front door. ALİ, half-dressed for school, searches a shelf. NERMIN in her tulip apron watches from the kitchen doorway, amused. PAMUK the white cat sleeps inside an open kitchen cupboard, on top of a paper folder.
```
Что видно: очки на голове у Хасана; зонт у двери; Памук спит в кухонном шкафу на папке; Али ищет на полке.

### `tr-b11.png`: Bölüm 11. Yeni misafir (новая гостья)
```
A cosy upstairs guest room in the evening: a bed with two pillows, a wardrobe, a mirror, a big open window with the lights of the Golden Horn. AYŞE holds out a key to a new guest, SELIN: about 30, short curly dark hair, freckles, khaki jacket, big backpack, a camera around her neck. SELIN looks in delight at the bed, where PAMUK the white cat lies stretched out in the very middle like the owner of the room.
```
Что видно: кровать, шкаф, зеркало, большое окно; Айше протягивает ключ; Селин с рюкзаком и фотоаппаратом; Памук посреди кровати.

### `tr-b12.png`: Bölüm 12. Anahtar kimde? (у кого ключ)
```
Evening street in front of MEHMET BEY's tiny grocery shop: crates of lemons and tomatoes, water bottles, a lit window. MEHMET BEY stands on the doorstep in his brown apron, grinning and holding up a room key. SELIN (short curly dark hair, khaki jacket, camera around her neck) claps her hands to her face in relief. Behind her a small search party from the guesthouse: AYŞE, MURAT, and HASAN with a torch. ALİ looks longingly at an ice-cream freezer and shows his empty trouser pockets turned inside out.
```
Что видно: Мехмет-бей поднимает ключ; Селин рада; Айше, Мурат, Хасан; Али у морозильника вывернул пустые карманы.

### `tr-b13.png`: Bölüm 13. Kaç kişi? (сколько нас)
```
Saturday morning at a long breakfast table. NERMIN counts a stack of plates, pointing with one finger. HASAN and ALİ sit side by side, each solemnly holding one ring-shaped simit, disappointed. A big basket of simit in the middle, a bowl with boiled eggs, one egg on every plate. AYŞE stands at the open front door with an apologetic smile: two new guests with suitcases have just arrived. PAMUK sits on a chair at the table like one more guest.
```
Что видно: Нермин считает тарелки; у Хасана и Али по одному симиту; на каждой тарелке яйцо; в дверях двое гостей; Памук на стуле.

### `tr-b14.png`: Bölüm 14. Çarşamba Pazarı (рынок)
```
A crowded Istanbul street market under colourful awnings: piles of tomatoes, olives in big bowls, round white cheeses. A cheese seller with a moustache holds out a small piece of cheese on the tip of a knife to NERMIN, who looks at him sternly with her arms crossed, bargaining. MURAT stands behind her, loaded with two huge shopping bags, counting on his fingers with a worried face. Price tags are blank.
```
Что видно: помидоры, маслины, сыр; продавец даёт попробовать сыр; Нермин торгуется; Мурат с двумя сумками считает на пальцах.

### `tr-b15.png`: Bölüm 15. İkinci kat (второй этаж)
```
The rooftop terrace of the guesthouse at sunset, view over the Golden Horn with ferries and mosque silhouettes. HÜSNÜ BEY, about 70, round, bald, grey moustache, beige vest, out of breath, leans on the railing at the top of the stairs and stares at the view with an open mouth. HASAN stands next to him with two tulip-shaped tea glasses. Down below in the small garden, seen from above, SANİYE HANIM, about 68, in a flowered headscarf, sits comfortably in a chair and waves up to him.
```
Что видно: терраса, Золотой Рог, паромы; Хюсню-бей запыхался; Хасан с двумя чаями; Сание-ханым внизу в саду машет рукой.

### `tr-b16.png`: Bölüm 16. Yeni misafirler (одноклассники)
```
The hallway of the guesthouse in the evening. Four guests in their forties with suitcases stand in a perfect straight line like schoolchildren, suddenly serious: KEMAL, stout, short beard, a chef's knife roll under his arm; DERYA, long red hair, gentle face, a nurse's watch pinned to her cardigan; TUNCAY, thin, glasses, a cardboard tube for drawings on his back; SEVGİ, tall, short black hair, navy pilot's jacket with wings on the chest. Facing them, NERMIN in her tulip apron comes out of the kitchen with her hands on her hips, trying to look strict but smiling. ALİ gazes at Sevgi in awe and holds up a paper aeroplane. Behind the desk AYŞE holds a pile of blank forms.
```
Что видно: четверо стоят по струнке; повар Кемаль, рыжая Дерья, архитектор Тунджай с тубусом, пилот Севги; Нермин руки в боки; Али с бумажным самолётиком; Айше с анкетами.

### `tr-b17.png`: Bölüm 17. Kızgın mısın? (суп)
```
Late evening in the guesthouse kitchen, warm lamp. ELİF in her work clothes sits at the table with a happy, relieved face and a spoon in her hand, an empty soup bowl in front of her. NERMIN puts a full steaming bowl of orange lentil soup with a slice of lemon in front of MURAT, who has raised one finger to object. In front of Murat lies a sheet of paper that is completely blank and a pencil. ALİ in pyjamas peeks in from the stairs. Elif's bag has been thrown on a chair.
```
Что видно: у Элиф пустая тарелка и довольное лицо; Нермин ставит суп Мурату; чистый лист и карандаш; Али в пижаме на лестнице; брошенная сумка.

### `tr-b18.png`: Bölüm 18. Kim bu? (кто это)
```
The rooftop terrace on a warm evening with string lights, tea glasses on a table. ALİ stands on a chair and reads aloud from a small notebook with a mischievous face. MURAT lunges across the table to grab the notebook, blushing bright red. ELİF stands right behind Murat's chair with her arms folded and one eyebrow raised, hiding a smile. HASAN points at himself, offended; MEHMET BEY talks and waves both hands. KEMAL (stout, short beard) and DERYA (long red hair) laugh over an old class photograph showing only small blurred figures. PAMUK the white cat sleeps on the railing side bench with one eye open.
```
Что видно: Али на стуле читает блокнот; Мурат краснеет и тянется к нему; Элиф за его спиной; Хасан обижен; Мехмет-бей машет руками; Кемаль и Дерья со старой фотографией; Памук с одним открытым глазом.
