# NusaAngka — Indonesia National Statistics

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dikadavidsatu/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dikadavidsatu/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaAngka presents the national statistics of the Republic of Indonesia in plain language: headline indicators (population 281.6 million, GDP Rp 22,139 trillion, inflation, unemployment, poverty), ten-year charts for growth, inflation, population and poverty, a searchable and sortable explorer for all 38 provinces with a two-province comparison tool, the sector makeup of GDP, trade and labour figures, and a health, schooling and wellbeing table — every figure carrying the office that published it (BPS, Bank Indonesia, the Ministry of Health, BPJS Kesehatan, APJII) and the year it describes. The site is fully static and works offline: no build step, no network requests, all data in its own files.

## How to run / open

Serve the static site locally (Node.js 22 or later):

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `app/index.html` through any static HTTP server with `app/` at its root. Pages: Overview, Population, Economy (switchable chart series), Provinces (search, island-group filter, column sorting, province comparison), Wellbeing, and About & sources — all reached from the top navigation.

To produce the grader hand-in (copies `app/` and `screenshots/` to the output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
