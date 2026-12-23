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
