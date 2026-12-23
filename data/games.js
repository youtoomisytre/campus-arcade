// Registry of the games on the hub. One entry per game; order = default order on the home page.
// path: where the game's built index.html lives, relative to the hub folder, in DEV (the deploy build rewrites it to g/<id>/index.html).
// saveKey: the game's own localStorage key (read-only for the hub, never written or removed by it).
// side: 'light' keeps the yellow page behind the side art, 'dark' means the play page goes dark for this game.
// tiers: endless-mode score thresholds for bronze, silver, gold, platinum, diamond (filled in from data/tiers/<id>.json).
export const GAMES = [
  { id: 'schnitzel', name: 'Schnitzeltag', tag: 'Slice dich durchs Studium', path: '../../schnitzeltag/dist/index.html', saveKey: 'schnitzeltag.v1', side: 'light', size: 'big' },
  { id: 'turm', name: 'Turmbau zu WU', tag: 'Zehn Gebäude, eine Torte', path: '../turm/dist/index.html', saveKey: 'turm:save', side: 'light' },
  { id: 'putz', name: 'Großputz', tag: 'Der Campus wird sauber', path: '../putz/dist/index.html', saveKey: 'putz:save', side: 'light' },
  { id: 'psst', name: 'PSST!', tag: 'Silent Disco in der Bib', path: '../psst/dist/index.html', saveKey: 'psst:save', side: 'dark', size: 'big' },
  { id: 'tablett', name: 'Tablett!', tag: 'Zwölf Uhr in der Mensa', path: '../tablett/dist/index.html', saveKey: 'tablett:save', side: 'light' },
  { id: 'loch', name: 'Budgetloch', tag: 'Was passt, fällt', path: '../loch/dist/index.html', saveKey: 'loch:save', side: 'light' },
  { id: 'ebene', name: 'Ebene 8', tag: 'Alles normal? Weiter.', path: '../ebene/dist/index.html', saveKey: 'ebene:save', side: 'dark' },
  { id: 'flug', name: 'Flugblatt', tag: 'Der Fünfer fliegt am besten', path: '../flug/dist/index.html', saveKey: 'flug:save', side: 'dark' },
  { id: 'reihe', name: 'Reihe 7', tag: 'Alle wollen sitzen', path: '../reihe/dist/index.html', saveKey: 'reihe:save', side: 'dark' },
  { id: 'sardinen', name: 'U2 Sardinen', tag: 'Da geht noch wer rein', path: '../sardinen/dist/index.html', saveKey: 'sardinen:save.v1', side: 'dark' },
  { id: 'stock', name: '4. Stock', tag: 'Ein Platz in der Bib', path: '../stock/dist/index.html', saveKey: 'stock:save', side: 'dark' },
  { id: 'sparieren', name: 'Sparieren', tag: 'Lunch unter € 4,00', path: '../sparieren/dist/index.html', saveKey: 'sparieren:save', side: 'light' },
  { id: 'karriere', name: 'Karriereleiter', tag: 'Zahlt eh da Papi', path: '../karriere/dist/index.html', saveKey: 'karriere:save', side: 'light', size: 'big' },
  { id: 'rizz', name: 'Rizz-Story', tag: 'Lies ihre Karte', path: '../rizz/dist/index.html', saveKey: 'rizz:save', side: 'light' },
  { id: 'fitcheck', name: 'Fit Check', tag: 'WU Campus Edition', path: '../fitcheck/dist/index.html', saveKey: 'fitcheck:save', side: 'light' },
  { id: 'tigers', name: 'Tigers-Lücke', tag: 'Der Pass muss ankommen', path: '../tigers/dist/index.html', saveKey: 'tigers:save', side: 'dark', size: 'big' },
  { id: 'roentgen', name: 'Ersti-Röntgen', tag: 'Die Semmel bleibt draußen', path: '../roentgen/dist/index.html', saveKey: 'roentgen:save', side: 'dark' },
  { id: 'zehnerweh', name: 'Zehnerweh', tag: 'Mehr oder weniger?', path: '../zehnerweh/dist/index.html', saveKey: 'zehnerweh:save', side: 'light' },
  { id: 'steckdose', name: 'Letzte Steckdose', tag: 'Akku bei 3 %', path: '../steckdose/dist/index.html', saveKey: 'steckdose:save', side: 'dark' },
  { id: 'flipper', name: 'ECTS-Flipper', tag: '180 ECTS mit einer Kugel', path: '../flipper/dist/index.html', saveKey: 'flipper:save', side: 'dark' },
];
// Tiles shown greyed with a lock ("Bald"): games that are planned but not built.
export const SOON = [
  { id: 'soon1', name: 'Wegweiser' },
];
export const SITE = { name: 'CAMPUS ARCADE', lang: 'de' };
