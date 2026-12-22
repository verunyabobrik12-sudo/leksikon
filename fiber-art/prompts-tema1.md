# LingvoFiber, тема 1: промпты для картинок в ChatGPT

## Как работать

1. **Сначала лист персонажей (промпт 0).** Сохраните удачный вариант: дальше он идёт опорой для каждой сцены. Без этого ChatGPT от картинки к картинке рисует Квинта и Пуллию разными людьми.
2. **Для каждой сцены** откройте новый чат или продолжайте тот же. Прикрепите лист персонажей и вставьте сначала блок «Общий стиль», затем промпт сцены. Если в одном чате сделано несколько картинок, перед каждой новой пишите: «Same style and the same characters as the reference sheet».
3. **Формат.** Сцены горизонтальные 1536×1024. Карточки слов квадратные 1024×1024 на прозрачном фоне.
4. **Имена файлов** берите из заголовков (например, `la-c01-r1-garden.png`). Готовые картинки пришлите мне, я вставлю их в приложение. Показ картинок в шагах курса я добавлю, когда они будут готовы.
5. **Надписи.** На картинках не должно быть никакого текста: ChatGPT пишет латынь с ошибками. Если надпись всё же появилась, попросите: «Remove all text and letters, change nothing else».
6. **Типичные ошибки ChatGPT,** которые стоит отсекать: тоги на рабах и детях, средневековые замки, помидоры, картофель и стеклянные бутылки (всё это появилось в Европе гораздо позже), мрамор и золото в скромной усадьбе. Если такое появилось, просите переделать с конкретным указанием: «remove the tomatoes».

---

## Общий стиль (вставлять перед каждым промптом)

```
Style lock: warm hand-drawn book illustration for a language-learning app, the same visual family as a friendly cartoon beaver mascot: slightly uneven black ink contours, clean smooth matte marker colour fills, soft limited earthy palette (terracotta, ochre, olive green, warm cream, faded blue), gentle humour, readable at phone size. No watercolour bleed, no paper grain, no photorealism, no 3D render, no gloss, no anime.
Historical lock: small country town of Venusia in Apulia, southern Italy, around 58 BC, late Roman Republic. Accurate everyday Roman life: wool tunics, simple sandals, terracotta pots and amphorae, plastered walls, wooden beams, tiled roofs, olive and fig trees. No togas on slaves, women or children; no medieval or modern objects; no tomatoes, potatoes, maize, citrus, glass bottles, paper books, forks or eyeglasses.
Composition lock: one clear scene, main characters large and easy to recognise, uncluttered background. Absolutely no text, letters, inscriptions, captions, speech bubbles or watermarks anywhere in the image.
```

---

## 0. Лист персонажей: `la-c01-characters.png` (1536×1024)

```
Create a character reference sheet: five characters standing side by side in a row, full figure, front view, on a plain warm cream background, evenly lit, the same scale, a little space between them. No text or name labels.

1) QUINTUS, about 7 years old, son of a freedman: slim lively boy, short dark curly hair, big curious brown eyes, a cheeky smile, slightly sunburnt. Knee-length undyed off-white wool tunic with a narrow belt, simple leather sandals. Around his neck on a cord hangs a small round LEATHER amulet pouch (a "lorum", the leather version of the bulla worn by sons of freedmen), not a gold one.

2) FLACCUS, his father, about 45, a freedman who works as a collector of payments at auctions: medium height, sturdy, short greying dark hair, short neat beard, kind but shrewd eyes, laugh lines. Knee-length brown wool tunic with a belt, a plain dark wool cloak over one shoulder, sandals. In one hand a pair of hinged wooden wax tablets, in the other a bronze stylus tucked behind his ear or held. Modest, not rich: no jewellery except a plain iron ring.

3) PULLIA, the nurse (nutrix), about 55: round, short, energetic woman with strong arms, grey hair pinned up in a simple bun with a few strands escaping, rosy cheeks, expressive eyebrows that make her look stern even when she is kind. Ankle-length faded blue wool tunic, a cream shawl (palla) over her shoulders, an apron-like cloth tied at the waist. Hands on her hips.

4) DAVUS, the household slave, about 25: tall, lanky, a bit clumsy, messy reddish-brown hair, sleepy half-closed eyes and a lazy crooked grin, always looks as if he has just woken up. Short coarse greyish-brown tunic, one shoulder slightly slipping, barefoot, a straw hat hanging on his back.

5) CAPELLA, the family goat: a small young nanny goat, white with a light brown patch over one eye and brown socks, short curved horns, a little beard, a bronze bell on a leather collar, mischievous clever eyes, mouth slightly open as if about to bleat or to steal food.
```

---

## Занятие 2. Глава «Caput I. Venusia»

### `la-c01-r1-venusia.png`: Венузия (заставка к главе и справке «Венузия»)
```
Wide establishing view of the small Roman colonial town of Venusia on a low hill in Apulia, around 58 BC, late afternoon golden light. A stone town wall with a simple gate, terracotta-tiled roofs, a modest temple with a pediment, smoke from kitchen fires. In the far background the broad dark volcanic Mount Vultur with forests. In the foreground, just outside town, a small farmhouse villa with a walled garden, an olive tree and a fig tree; a tiny white goat in the garden. Fields of wheat and vineyards, a dirt road (via) leading to the gate. No characters in close-up; peaceful, warm, inviting.
```

### `la-c01-r1-garden.png`: кто где в усадьбе
```
Use the attached character sheet for exact looks. Cross-section style view of a modest Roman country villa in Venusia, so that we see the garden and the kitchen at the same time, like a dollhouse cutaway.
LEFT, in the garden (hortus): Quintus stands proudly, not timid, beside the goat Capella; under a big fig tree Davus is fast asleep, sitting against the trunk, straw hat over his eyes, a hoe dropped in the grass.
RIGHT, in the kitchen (culina): Pullia stands at a raised masonry hearth with a bronze tripod and a terracotta pot, hanging garlic and onions, a row of amphorae against the wall, a wooden table with a round loaf of bread.
The father is NOT in the scene. Cheerful, clear, every character easy to spot.
```

## Занятие 3. Глава «Caput I (pars altera)»

### `la-c01-r2-goat-kitchen.png`: коза врывается в кухню
```
Use the attached character sheet for exact looks. Comic moment in the kitchen of the villa: the goat Capella has burst into the kitchen through the doorway at full gallop, scattering onions, knocking over a small basket; one bread roll is already in her mouth. Pullia, furious, raises a wooden spoon and shouts (open mouth, eyebrows down) — no speech bubble. In the doorway Quintus is laughing so hard he is holding his belly. Through the window we see Davus still asleep under the fig tree in the garden. Dynamic, funny, clear silhouettes.
```

### `la-c01-r2-father-arrives.png`: Дав «всегда работает, когда отец рядом»
```
Use the attached character sheet for exact looks. Garden of the villa. Flaccus has just come back from town through the garden gate, wax tablets under his arm. Davus, who was obviously asleep a second ago (straw hat still askew, a leaf in his hair, sleepy eyes), is now hoeing the soil with exaggerated energy and a guilty grin. Flaccus looks at him and laughs knowingly. In the background Pullia with arms crossed and Quintus giggling behind her. The goat chews a cabbage leaf. Warm evening light.
```

## Занятие 3. Диалог «На рынке в Венузии»

### `la-c01-forum-market.png`
```
Use the attached character sheet for exact looks. The small forum (market square) of Venusia on a busy market day (nundinae). A row of shops (tabernae): narrow rooms with a wide open front, masonry counters, wooden shutters folded back. 
CENTRE: a fish seller (new character: plump, bald, loud, cheerful man about 50 in a stained tunic and leather apron) behind a counter with fresh river fish in a basket and on fig leaves, holding up a big fish and praising it with a wide gesture. Pullia stands in front of him, haggling: one hand raised in protest, sceptical face, a wicker shopping basket on her arm with a round Roman loaf of bread scored into eight segments.
RIGHT: in the neighbouring wine shop Quintus sits on a stool, swinging his legs, looking at the amphorae of wine with curiosity; the wine seller shakes his finger at him.
BACKGROUND: stalls with apples, figs, cheese, a man weighing goods on a bronze steelyard scale, small bronze coins (asses) on a counter. No writing on the shops.
```

## Занятие 3. Справка «Сын вольноотпущенника»: форум и торги

### `la-c01-auction.png`
```
Use the attached character sheet for exact looks. An auction on the forum of Venusia. A public crier (praeco: thin man with a loud voice, standing on a low wooden platform, arm raised) is selling a fine bronze lamp and a stack of amphorae. Around him a small crowd of townspeople raising hands to bid. To the side, at a small wooden table, Flaccus sits as the collector (coactor): he writes on his wax tablets with a stylus and counts small bronze coins into neat piles, focused and honest-looking. Behind him a stone measuring table with round cavities of different sizes (official standard measures for grain and oil). Busy, sunny, everyday.
```

## Занятие 1. Шаг «Прочитайте вслух: крылатые слова» (по желанию)

### `la-c01-roman-voices.png`
```
A warm, humorous group portrait in the same style: a Roman teacher in a tunic and cloak standing beside a wax tablet on an easel and reading aloud with a big open mouth and raised hand, and five children of different ages in tunics on a wooden bench repeating after him, mouths open in different vowel shapes; one child yawns, one covers his ears, Quintus in the front row is the loudest. Covered portico of a Roman town as the background. No letters on the tablet: draw only unreadable scribbles.
```

---

## Карточки слов (по желанию, 1024×1024, прозрачный фон)

Сначала общий текст, потом одна строка из списка. Каждая карточка — отдельная картинка.

```
Style lock as above. Single object or single figure only, centred, filling about 70% of a square 1024x1024 canvas, genuine transparent background, no ground line, no shadow, no text. Clear silhouette that a learner instantly recognises at small size. Item: ...
```

| Файл | Слово | Что нарисовать (вставить вместо «Item: ...») |
|---|---|---|
| `card-puer.png` | puer | Quintus from the character sheet, full figure, waving |
| `card-puella.png` | puella | a Roman girl about 7 in a long pale-green tunic with a doll made of rags |
| `card-pater.png` | pater | Flaccus from the character sheet, full figure, smiling, wax tablets under arm |
| `card-mater.png` | māter | a Roman mother about 35 in an ankle-length tunic and shawl, carrying a basket of wool |
| `card-filius.png` | fīlius | Flaccus with his hand on Quintus's shoulder, Quintus in focus |
| `card-filia.png` | fīlia | the mother hugging the girl, the girl in focus |
| `card-servus.png` | servus | Davus from the character sheet, carrying a heavy amphora on his shoulder, yawning |
| `card-femina.png` | fēmina | a Roman woman spinning wool with a distaff and spindle |
| `card-nutrix.png` | nūtrīx | Pullia from the character sheet, hands on hips |
| `card-villa.png` | vīlla | a modest Roman farmhouse with tiled roof, walled courtyard and an olive tree |
| `card-hortus.png` | hortus | a small walled vegetable garden with cabbages, beans, a fig tree and a well |
| `card-culina.png` | culīna | a Roman kitchen corner: masonry hearth, bronze tripod, pot, hanging garlic, amphora |
| `card-oppidum.png` | oppidum | a tiny walled hill town with a gate and roofs |
| `card-capella.png` | capella | the goat Capella from the character sheet, full body, bell on collar |
| `card-via.png` | via | a Roman paved road with big polygonal stones and kerbs leading into the distance |
| `card-aqua.png` | aqua | a terracotta water jug pouring clear water into a bronze basin |
| `card-terra.png` | terra | a handful of rich brown earth with a young wheat sprout |
| `card-forum.png` | forum | an open town square with a small temple, a colonnade and market stalls |
| `card-taberna.png` | taberna | a Roman shop front: wide opening, masonry counter with jars, wooden shutters |
| `card-mercator.png` | mercātor | the plump fish seller from the market scene, holding up a fish |
| `card-panis.png` | pānis | a round Roman loaf of bread scored into eight segments, like the loaves found in Pompeii |
| `card-vinum.png` | vīnum | a terracotta amphora and a clay cup of red wine |
| `card-piscis.png` | piscis | a single fresh silver fish on a fig leaf |
| `card-pomum.png` | pōmum | two red-green Roman apples with a leaf |
| `card-pretium.png` | pretium | a small pile of bronze Roman coins (asses) with a Janus head and a ship's prow |
| `card-carus.png` | cārus | a shopkeeper holding a tiny jar while a customer clutches his head in shock at the price (no text, no numbers) |
| `card-vilis.png` | vīlis | a big basket of apples and a customer happily handing over a single small bronze coin |

Глаголы (labōrat, dormit, currit…) удобнее показывать нашими героями. Если захочется и для них отдельные картинки:

| Файл | Слово | Item |
|---|---|---|
| `card-laborat.png` | labōrat | Davus actually working, hoeing the soil, sweating |
| `card-dormit.png` | dormit | Davus asleep against a tree, straw hat over eyes |
| `card-sedet.png` | sedet | Quintus sitting on a low wooden stool |
| `card-cantat.png` | cantat | Quintus singing loudly, eyes closed, hands spread |
| `card-clamat.png` | clāmat | Pullia shouting with hands cupped around her mouth |
| `card-ridet.png` | rīdet | Quintus laughing, holding his belly |
| `card-currit.png` | currit | the goat Capella running at full speed |
| `card-venit.png` | venit | Flaccus walking in through a garden gate, waving hello |
| `card-ambulat.png` | ambulat | Flaccus strolling with his hands behind his back |
| `card-cenat.png` | cēnat | the family reclining and sitting around a low table with bread, eggs, olives and a lamp (evening meal) |
| `card-emit.png` | emit | Pullia putting a fish into her basket and paying with a coin |
| `card-vendit.png` | vendit | the fish seller handing over a fish and taking a coin |
