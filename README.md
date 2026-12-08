# Roosterscenario's Fieldforce

Rekenpagina voor het proefrooster Fieldforce (week 1–26 van 2027, plus de zomer). Je kiest wie er ziek is of verlof heeft, en de pagina laat zien welke dagen onder de minimale bezetting zakken, wie er moet inspringen en wat een extra planner oplevert.

Eerste versie. Alle namen zijn geanonimiseerd (P1 t/m P9). P8 is de langdurig zieke planner, P9 is de planner die de pagina maakt, P7 draait geen nachten.

## Bestanden

| Bestand | Inhoud |
| --- | --- |
| `index.html` | De pagina zelf, één bestand dat zonder internet werkt (alleen het lettertype komt van Google Fonts) |
| `src/page.html` | Opmaak en interactie van de pagina |
| `src/engine.js` | Het rekenmodel: rooster opbouwen, uitval invullen, rustregels, kleuren per dag |
| `data/proefrooster.json` | Het proefrooster per planner, 182 dagen (N, V, L, K = L+C, M = V+C, C, O, R) |
| `data/trap.json` | Op welke trede van de 6-wekentrap elke planner per week staat |
| `build.py` | Zet `src/` en `data/` samen tot `index.html` |

## Aanpassen

1. Wijzig `src/page.html`, `src/engine.js` of `data/proefrooster.json`.
2. Draai `python3 build.py`.
3. Open `index.html` in je browser om te controleren.

## Rekenregels (standaard)

- Elke dag minimaal 1 planner op nacht, vroeg, laat + avondwaak (weekend: nacht en waak).
- Dagplanners (O): minimaal 1, gewenst 2. Een O-dag na een waakdienst begint om 10:00.
- Gaten worden gevuld met eerst een O-dag, dan iemand die vrij is (max. 1 extra dienst per persoon per week).
- 11 uur rust tussen diensten (waakdienst telt mee), max. 7 werkdagen en 5 nachten achter elkaar. P7 draait geen nachten.
- Week 1 = week 1 van 2027. Feestdagen rekenen als weekenddag.
