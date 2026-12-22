# ЛингвоБобрик, курс турецкого: промпты для картинок в ChatGPT

## Как работать

1. **Сначала лист персонажей (промпт 0).** Удачный вариант сохраните и прикрепляйте к каждой сцене, иначе Элиф и Мурат будут каждый раз разными.
2. **Перед каждым промптом сцены** вставляйте блок «Общий стиль». Если продолжаете в том же чате, добавьте: «Same style and the same characters as the reference sheet».
3. **Ученика на картинках нет.** Каждая сцена показана его глазами: персонажи смотрят и обращаются прямо к зрителю. Так картинка подходит и для «я устал», и для «я устала», а ощущение, что разговаривают с тобой, сильнее.
4. **Формат.** Сцены горизонтальные 1536×1024, по одной на тему. Имя файла указано в заголовке.
5. **Надписей нет.** ChatGPT пишет по-турецки с ошибками, поэтому на вывесках, ценниках и меню только условные значки. Если текст всё же появился: «Remove all text and letters, change nothing else».
6. **Отсекайте клише:** фески, танец живота, ковры-самолёты, верблюды в Стамбуле, «восточные» дворцы вместо обычной улицы. Нужна современная живая Турция.

---

## Общий стиль (вставлять перед каждым промптом)

```
Style lock: warm hand-drawn book illustration for a language-learning app, the same visual family as a friendly cartoon beaver mascot: slightly uneven black ink contours, clean smooth matte marker colour fills, gentle humour, readable at phone size. Palette: warm cream, terracotta, turquoise, tulip red, olive green, sea blue. No watercolour bleed, no paper grain, no photorealism, no 3D render, no gloss, no anime.
Setting lock: present-day Istanbul, Turkey, realistic everyday modern life: tulip-shaped tea glasses on small saucers, simit bread, ferries on the Bosphorus, trams, apartment blocks with bay windows, cats on the street. People dressed in ordinary modern clothes. No fezzes, belly dancers, flying carpets, camels or fairy-tale palaces.
Viewpoint lock: the scene is seen through the eyes of the learner, who is NOT shown (at most their hands at the bottom edge holding a phone, a cup or a passport). The characters look at and talk directly to the viewer.
Composition lock: one clear scene, characters large and easy to recognise, uncluttered background. Absolutely no text, letters, numbers, captions, speech bubbles or watermarks anywhere; signs, menus and price tags show only simple pictograms or blank shapes.
```

---

## 0. Лист персонажей: `tr-characters.png` (1536×1024)

```
Character reference sheet: four characters standing side by side, full figure, front view, plain warm cream background, same scale, no text or labels.
1) ELIF, 30, a lawyer in Istanbul: confident and friendly, long dark-brown wavy hair, warm brown eyes, small gold hoop earrings, smart turquoise blouse, dark trousers, a leather bag over her shoulder, phone in hand.
2) MURAT, 32, a journalist: tall, slightly untidy, short black hair, stubble, round glasses, big easy smile; denim jacket over a striped T-shirt, a canvas messenger bag with a notebook sticking out.
3) AYŞE, 38, Elif's colleague and a mother: kind, a bit tired but always laughing, shoulder-length chestnut hair under a loosely tied colourful headscarf, olive cardigan, long skirt, comfortable shoes, a tote bag with a thermos.
4) ALİ, 8, Ayşe's son: curious, big eyes, missing front tooth, messy hair, red hoodie, school backpack, always pointing at things and asking "what is this?".
```

---

## Сцены по темам (1536×1024)

### `tr-t01.png`: Знакомство и приветствия
```
Use the attached character sheet. The entrance of Ayşe's cosy apartment: Ayşe opens the door wide and welcomes the viewer with open arms; behind her, Ali peeks out curiously, and Murat steps forward offering a handshake towards the viewer. Slippers lined up by the door (Turkish custom), a bowl of sweets on a small table, a tea tray on the way. Warm, welcoming.
```

### `tr-t02.png`: Звуки и гармония гласных (диалог «в кафе»)
```
A small modern Istanbul café with a window onto a tram street. A friendly young waiter with an apron leans towards the viewer with a notepad, asking about the order; on the counter: tea in tulip glasses, Turkish coffee in small cups, a milk jug, simit and pastries. The viewer's hand rests on the table near a menu with only pictogram shapes.
```

### `tr-t03.png`: Это что и кто
```
Use the attached character sheet. At Ayşe's kitchen table Ali holds up everyday objects one by one towards the viewer, asking what they are: a bag, a phone, a key, a book, an apple; the objects are spread on the table. Elif sits next to him holding up a printed photo for the viewer to guess. Playful, clear, each object easy to recognise.
```

### `tr-t4.png`: Где что находится (офис, отель, ключ)
```
Use the attached character sheet. A bright open-plan law office. Elif stands in the doorway asking where things are; the viewer sees: a cupboard with a folder on the shelf, a small kitchen corner where Murat is making tea, a desk with a key on it, a plant in the window, a cat sleeping under a chair. Lots of clear spatial relations: on, under, in, next to.
```

### `tr-t05.png`: Числа и цены (диалог «на рынке»)
```
A colourful weekly street market (pazar) in an Istanbul neighbourhood. A cheerful middle-aged vendor with a moustache and a cap holds out a paper bag of red apples to the viewer and weighs them on a scale; heaps of tomatoes, cucumbers, peppers, oranges, cherries and figs, price cards showing only blank shapes, people with shopping trolleys in the background.
```

### `tr-t06.png`: Кто я и какой (диалог «на конференции»)
```
Use the attached character sheet. A coffee break at a business conference in a modern hotel hall. Elif, holding a coffee cup and a name badge with no readable text, introduces herself to the viewer with a handshake; Murat beside her holds his notebook and recorder like a journalist. Other guests chat in the background around high tables.
```

### `tr-t07.png`: Мой день: настоящее время
```
Use the attached character sheet. A "day in the life" composition in one image, divided into four soft panels without borders or numbers: Murat wakes up and drinks tea at the window with a view of the Bosphorus; he rides the ferry with a simit, feeding seagulls; he works at a laptop in a busy newsroom; in the evening he cooks and reads at home with a cat on his lap.
```

### `tr-t08.png`: Куда и откуда (диалог «в автобусе»)
```
Use the attached character sheet. Inside a crowded Istanbul city bus in the morning. Ayşe, holding the handrail, turns to the viewer and asks where they are coming from; through the window: the airport road, a tram, a mosque silhouette on the skyline. The viewer's hand holds a travel card near the validator.
```

### `tr-t09.png`: Желания и покупки (магазин, планы на вечер)
```
Use the attached character sheet. A small clothing shop. A shop assistant holds up a white shirt and a blue shirt towards the viewer; shelves with folded shirts in many colours. Through the shop window Murat waves at the viewer from the street, holding two cinema tickets with no text, inviting them out tonight.
```

### `tr-t10.png`: Семья: мой, твой, его (диалог «о семье»)
```
Use the attached character sheet. Ayşe's living room. Ayşe sits on the sofa showing the viewer a family photo album; on the open pages: her husband, Ali, a baby daughter, grandparents. Ali leans over the album pointing at himself in a photo. On the wall more framed family photos; tea glasses on the coffee table.
```

### `tr-t11.png`: Страны и языки (диалог «в поезде»)
```
A comfortable intercity train compartment, Turkish countryside passing by the window. A friendly older passenger with grey hair and a newspaper folded on his lap (no readable text) leans towards the viewer, curious where they are from. On the table between them: a paper map with only outlines, a phrasebook with a blank cover, two tea glasses.
```

### `tr-t12.png`: Кого и что: винительный падеж
```
Use the attached character sheet. In a big supermarket, Elif and Murat are shopping with a basket; Elif reads a shopping list (blank lines only) and points at products — she is choosing THE specific melon, Murat holds up a specific loaf of bread and a bottle of olive oil to show the viewer. Clear, specific objects.
```

### `tr-t13.png`: Часы и время (договариваемся о встрече)
```
Use the attached character sheet. A street in front of an old cinema with a big round clock on the facade (hands at a quarter to eight, no numbers needed). Elif, looking at her phone, suggests a time to the viewer; next to the entrance, a poster with only a pictogram of a film reel. Evening lights, street cat on the steps.
```

### `tr-t14.png`: Дни, месяцы, планы
```
Use the attached character sheet. Murat and Ayşe stand at a big wall planner in the office, sticking colourful sticky notes with pictograms (plane, cake, ferry, stethoscope) onto days of the week and months — no words or numbers. Through the window, the seasons are hinted by a tree with half spring blossom, half autumn leaves.
```

### `tr-t15.png`: Что было вчера: прошедшее время
```
Use the attached character sheet. The morning after a party: Murat, sleepy, tells the viewer about yesterday, gesturing; around him, the evidence: balloons on the floor, a birthday cake with a missing slice, a guitar, a stack of plates, confetti on the cat. Ali sneaks the last piece of cake in the background.
```

### `tr-t16.png`: Как пройти (диалог «где музей?»)
```
A sunny Istanbul square with an old mosque on one side and a museum building opposite. A helpful local young woman with a backpack points the way to the viewer: straight along the street, then left at the corner. A simit seller's red cart, pigeons, a tram line, signposts with only arrow shapes.
```

### `tr-t17.png`: Здоровье и сравнение (диалог «в аптеке»)
```
A clean modern pharmacy (eczane) with a green cross sign without letters. A caring pharmacist in a white coat leans over the counter towards the viewer, holding two boxes of medicine to compare, a thermometer and a pack of throat lozenges nearby. The viewer's hand holds a tissue. Shelves with neat boxes in different colours.
```

### `tr-t18.png`: Поездка: отель, трансфер, кафе
```
Use the attached character sheet. Split scene in one image: on the left, the arrivals hall of Istanbul airport where an airline officer at the lost luggage desk asks the viewer about the flight while an empty baggage carousel turns; on the right, a boutique hotel reception where a smiling receptionist hands the viewer a key card, and outside the window Elif waves next to a transfer minibus. Light, hopeful.
```
