# Красивый путь

Навигатор по Сербии с заездами в красивые места по пути.

Сборка: `node src/build.mjs <maplibre-gl@5.24.0/dist>`, результат положить в `index.html`.

Данные: OpenStreetMap, OpenFreeMap, Valhalla/FOSSGIS, Transitous, Wikidata, Wikimedia Commons.

## Маршрут по ссылке
`…/krasivyi-put/#r=широта,долгота,название~широта,долгота,название`: начало там, где человек сейчас, остановки по порядку, последняя точка конечная. Красивые места не добавляются сами, а предлагаются списком.

## Данные рядом с сайтом
- `roads/` — ограничения скорости, светофоры и камеры Сербии. Получено из OpenStreetMap (через Overture Maps 2026-12-16 и Overpass). © участники OpenStreetMap, лицензия [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- `places.json` — места с фотографиями из Викиданных (CC0). Фотографии загружаются с Wikimedia Commons, автор и лицензия указаны на странице файла.
- Шрифты Amatic SC, Balsamiq Sans, Caveat, Pacifico: SIL Open Font License 1.1.
