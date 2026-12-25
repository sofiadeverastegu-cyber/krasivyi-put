# Красивый путь

Навигатор по Сербии с заездами в красивые места по пути.

Сборка: `node src/build.mjs <maplibre-gl@5.24.0/dist>`, результат положить в `index.html`.

Данные: OpenStreetMap, OpenFreeMap, Valhalla/FOSSGIS, Transitous, Wikidata, Wikimedia Commons.

## Маршрут по ссылке
`…/krasivyi-put/#r=широта,долгота,название~широта,долгота,название`: начало там, где человек сейчас, остановки по порядку, последняя точка конечная. Открывается обычный маршрут, красивые места открываются кнопкой «Красивые места по пути».

## Любимые места
Код в `src/mine.js` (вставляется в `app.js` при сборке). Места лежат только в браузере человека (IndexedDB). `…/krasivyi-put/#m=…` переносит их ссылкой: «z» + base64url(deflate-raw(JSON)) или «j» + base64url(JSON), строка места `[название, широта, долгота, папка, вид, заметка, id, фото]`; строка с широтой null убирает место с этим id. Чужие личные места в репозиторий не класть.

## Данные рядом с сайтом
- `roads/` — ограничения скорости, светофоры и камеры Сербии. Получено из OpenStreetMap (через Overture Maps 2026-12-16 и Overpass). © участники OpenStreetMap, лицензия [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- `places.json` — места с фотографиями из Викиданных (CC0). Фотографии загружаются с Wikimedia Commons, автор и лицензия указаны на странице файла.
- Шрифты Amatic SC, Balsamiq Sans, Caveat, Pacifico: SIL Open Font License 1.1.
- `voice/` — записанные фразы навигатора (`tools/voice.mjs`). Голоса: русский и английский [RHVoice](https://github.com/RHVoice/RHVoice), португальский RHVoice Letícia-F123 (© Olga Yakovleva, Fernando H. F. Botelho, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)), испанский, французский, немецкий, итальянский SVOX Pico, сербский eSpeak NG.
- Виды камер и ограничения дописывает `tools/cams.py` после `tools/nodes.py`. Где ограничение в OpenStreetMap не указано, стоит 0 и число не показываем.
