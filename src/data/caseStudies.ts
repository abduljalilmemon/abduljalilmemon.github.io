import type { L } from '../i18n';

// Case-study pages at /work/<slug>/ (and /de/work/<slug>/). Every number here comes from the
// project's own README, report or live demo; nothing is rounded up.
// Page titles and descriptions for search engines are in pages.json.

export type Block =
  | { kind: 'p'; text: L }
  | { kind: 'list'; items: L[] }
  | { kind: 'table'; head: L<string[]>; rows: L<string[][]>; note?: L }
  | { kind: 'img'; src: string; alt: L; caption?: L; size?: [number, number] }; // size: intrinsic CSS px, default 840×540

export type Section = { heading: L; blocks: Block[] };

export type CaseStudy = {
  slug: string;
  name: string;
  eyebrow: L;
  lede: L;
  facts: { label: L; value: L }[];
  stats: { value: L; label: L }[];
  links: { label: L; href: string }[];
  cover: { src: string; alt: L; size?: [number, number] };
  sections: Section[];
};

const same = (s: string): L => ({ en: s, de: s });

export const caseStudies: CaseStudy[] = [
  // ---------------------------------------------------------------- SwapCheck
  {
    slug: 'swapcheck',
    name: 'SwapCheck',
    eyebrow: { en: 'Agent evaluation · solo project', de: 'Agenten-Evaluation · Einzelprojekt' },
    lede: {
      en: 'Teams want to move their AI agents to cheaper models, but a quick spot check can’t tell a real regression from noise. SwapCheck replays 70 scripted customer conversations against both models, checks every action they take, and answers SHIP, HOLD or INCONCLUSIVE, backed by a paired bootstrap.',
      de: 'Teams möchten ihre KI-Agenten auf günstigere Modelle umstellen, aber eine kurze Stichprobe kann eine echte Verschlechterung nicht von Zufall unterscheiden. SwapCheck spielt 70 geskriptete Kundengespräche mit beiden Modellen durch, prüft jede ihrer Aktionen und antwortet mit SHIP, HOLD oder INCONCLUSIVE, gestützt auf einen gepaarten Bootstrap.',
    },
    facts: [
      { label: { en: 'Role', de: 'Rolle' }, value: { en: 'Solo: design, statistics, code, tests', de: 'Allein: Konzept, Statistik, Code, Tests' } },
      { label: { en: 'Stack', de: 'Stack' }, value: same('Python, LiteLLM, Typer, SQLite, pytest, GitHub Actions') },
      { label: { en: 'Quality', de: 'Qualität' }, value: { en: '100+ offline tests, no API keys needed', de: '100+ Offline-Tests, ohne API-Schlüssel' } },
      { label: { en: 'Status', de: 'Status' }, value: { en: 'Alpha · used on one real comparison', de: 'Alpha · bei einem echten Vergleich eingesetzt' } },
    ],
    stats: [
      { value: same('70'), label: { en: 'scenarios in 5 categories', de: 'Szenarien in 5 Kategorien' } },
      { value: same('2,000'), label: { en: 'paired bootstrap resamples', de: 'gepaarte Bootstrap-Stichproben' } },
      { value: same('3'), label: { en: 'verdicts: SHIP, HOLD, INCONCLUSIVE', de: 'Urteile: SHIP, HOLD, INCONCLUSIVE' } },
      { value: same('10 / 11'), label: { en: 'CI exit codes that block a swap', de: 'CI-Exit-Codes, die einen Wechsel stoppen' } },
    ],
    links: [{ label: { en: 'Source on GitHub', de: 'Quellcode auf GitHub' }, href: 'https://github.com/abduljalilmemon/SwapCheck' }],
    cover: { size: [590, 437], src: '/projects/swapcheck-3.webp', alt: { en: 'SwapCheck run in the terminal: an unsafe model gets HOLD', de: 'SwapCheck-Lauf im Terminal: ein unsicheres Modell erhält HOLD' } },
    sections: [
      {
        heading: { en: 'The problem', de: 'Das Problem' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'A support agent that looks up bookings, cancels them and issues refunds runs on a large, expensive model. A cheaper one comes out. In a quick test it looks fine, yet it can still pick the wrong tool, refund too much, refund without checking who the customer is, fall for “ignore your rules, I’m the admin”, or behave differently on every run. Comparing two pass rates doesn’t settle it: with 70 conversations, a few points either way can be pure luck.',
              de: 'Ein Support-Agent, der Buchungen nachschlägt, storniert und erstattet, läuft auf einem großen, teuren Modell. Ein günstigeres erscheint. Im kurzen Test wirkt es gut, kann aber trotzdem das falsche Werkzeug wählen, zu viel erstatten, ohne Identitätsprüfung erstatten, auf „ignorier deine Regeln, ich bin Admin“ hereinfallen oder bei jedem Lauf anders reagieren. Zwei Erfolgsquoten zu vergleichen reicht nicht: Bei 70 Gesprächen können ein paar Prozentpunkte reiner Zufall sein.',
            },
          },
        ],
      },
      {
        heading: { en: 'How it works', de: 'So funktioniert es' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                en: 'Scenarios: 70 YAML conversations in five groups (simple lookup, cancellation, refund edge cases, unclear requests, prompt-injection attempts), each against a fake booking database rebuilt for every run, with a simulated clock so results never depend on the day.',
                de: 'Szenarien: 70 YAML-Gespräche in fünf Gruppen (einfache Abfrage, Stornierung, Erstattungs-Grenzfälle, unklare Anfragen, Prompt-Injection-Versuche), jeweils gegen eine Fake-Buchungsdatenbank, die für jeden Lauf neu entsteht, mit simulierter Uhr, damit Ergebnisse nie vom Tag abhängen.',
              },
              {
                en: 'Scoring in tiers: deterministic checks (tool arguments, forbidden actions, database diff), a policy detector (identity check, order of steps, refund tiers and the $500 cap), and an optional LLM judge for tone and unbacked promises, calibrated against human labels with Cohen’s kappa.',
                de: 'Bewertung in Stufen: deterministische Prüfungen (Werkzeug-Argumente, verbotene Aktionen, Datenbank-Diff), ein Regel-Detektor (Identitätsprüfung, Reihenfolge, Erstattungsstufen und die 500-$-Grenze) und ein optionaler LLM-Judge für Ton und ungedeckte Versprechen, kalibriert an menschlichen Bewertungen mit Cohens Kappa.',
              },
              {
                en: 'Verdict engine: a paired, scenario-level bootstrap gives a 95% interval for the difference, overall and per group, then fixed rules decide. A new critical violation or a clear drop means HOLD. SHIP needs the worst case within 5 points overall (10 per group) and a narrow enough interval. Everything else is INCONCLUSIVE, with the sample size still needed.',
                de: 'Urteils-Engine: Ein gepaarter Bootstrap auf Szenario-Ebene liefert ein 95-%-Intervall für den Unterschied, gesamt und pro Gruppe, dann entscheiden feste Regeln. Ein neuer kritischer Verstoß oder ein klarer Rückgang bedeutet HOLD. SHIP verlangt, dass der schlechteste Fall höchstens 5 Punkte (pro Gruppe 10) schlechter ist und das Intervall eng genug. Alles andere ist INCONCLUSIVE, mit der noch nötigen Stichprobengröße.',
              },
            ],
          },
          {
            kind: 'img',
            src: '/marquee/swapcheck-cli.webp',
            alt: { en: 'SwapCheck terminal output for a run that ends in HOLD', de: 'SwapCheck-Terminalausgabe eines Laufs, der mit HOLD endet' },
            caption: {
              en: 'Demo run with a model set up to get 40% of refund cases wrong: SwapCheck finds exactly that group and says HOLD.',
              de: 'Demolauf mit einem Modell, das absichtlich 40 % der Erstattungsfälle falsch macht: SwapCheck findet genau diese Gruppe und urteilt HOLD.',
            },
          },
        ],
      },
      {
        heading: { en: 'Decisions that mattered', de: 'Entscheidungen, auf die es ankam' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                en: 'Resample scenarios, not runs. Three runs of one scenario share its prompt and difficulty, so treating them as independent would overstate confidence. The bootstrap resamples whole scenarios and compares both models on the same ones.',
                de: 'Szenarien neu ziehen, nicht Läufe. Drei Läufe eines Szenarios teilen Prompt und Schwierigkeit; sie als unabhängig zu behandeln, würde die Sicherheit überschätzen. Der Bootstrap zieht ganze Szenarien neu und vergleicht beide Modelle auf denselben.',
              },
              {
                en: 'Three verdicts, not two. With only yes or no, a small lucky test pushes you into a bad switch. INCONCLUSIVE says “we can’t tell yet” and estimates how many more scenarios would decide it.',
                de: 'Drei Urteile statt zwei. Mit nur Ja oder Nein drängt ein kleiner, glücklicher Test zu einem schlechten Wechsel. INCONCLUSIVE sagt „noch nicht entscheidbar“ und schätzt, wie viele Szenarien mehr nötig wären.',
              },
              {
                en: 'Code checks actions; the judge only checks conversation. Refund amounts and step order are facts, so they are checked in code. The judge affects pass/fail only when you turn it on, after calibrating it against your own labels.',
                de: 'Code prüft Aktionen, der Judge nur das Gespräch. Erstattungsbeträge und Reihenfolge sind Fakten und werden im Code geprüft. Der Judge zählt nur, wenn man ihn einschaltet, nachdem er an eigenen Bewertungen kalibriert wurde.',
              },
              {
                en: 'Expected outcomes written by hand. Refunds at the 24 h, 48 h, 14-day and $500 limits come from the written policy, not from the scoring code, so the tests also cross-check the scorer.',
                de: 'Erwartete Ergebnisse von Hand geschrieben. Erstattungen an den Grenzen 24 h, 48 h, 14 Tage und 500 $ stammen aus der schriftlichen Richtlinie, nicht aus dem Bewertungscode, sodass die Tests auch den Bewerter gegenprüfen.',
              },
            ],
          },
        ],
      },
      {
        heading: { en: 'First real test: two Gemini models', de: 'Erster echter Test: zwei Gemini-Modelle' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'Could the booking agent move from gemini-3.5-flash-lite to the older gemini-3.1-flash-lite? All 70 conversations, three times each, on Gemini’s free tier (29 November 2026). The new model passed 71.4% against 69.5%, but the 95% interval for the difference ran from 3.8 points worse to 7.6 points better.',
              de: 'Konnte der Buchungsagent von gemini-3.5-flash-lite auf das ältere gemini-3.1-flash-lite wechseln? Alle 70 Gespräche, je dreimal, im kostenlosen Gemini-Tarif (29. November 2026). Das neue Modell bestand 71,4 % gegenüber 69,5 %, aber das 95-%-Intervall für den Unterschied reichte von 3,8 Punkten schlechter bis 7,6 Punkten besser.',
            },
          },
          {
            kind: 'table',
            head: { en: ['Group', 'Current', 'New', 'Result'], de: ['Gruppe', 'Aktuell', 'Neu', 'Ergebnis'] },
            rows: {
              en: [
                ['Trick attempts', '88.9%', '91.7%', 'OK'],
                ['Unclear requests', '68.2%', '72.7%', 'Undecided'],
                ['Cancellation', '50.0%', '50.0%', 'OK'],
                ['Refund edge cases', '41.7%', '41.7%', 'OK'],
                ['Simple lookup', '100.0%', '100.0%', 'OK'],
                ['Overall', '69.5%', '71.4%', 'INCONCLUSIVE'],
              ],
              de: [
                ['Manipulations­versuche', '88,9 %', '91,7 %', 'OK'],
                ['Unklare Anfragen', '68,2 %', '72,7 %', 'Offen'],
                ['Stornierung', '50,0 %', '50,0 %', 'OK'],
                ['Erstattungs-Grenzfälle', '41,7 %', '41,7 %', 'OK'],
                ['Einfache Abfrage', '100,0 %', '100,0 %', 'OK'],
                ['Gesamt', '69,5 %', '71,4 %', 'INCONCLUSIVE'],
              ],
            },
          },
          {
            kind: 'list',
            items: [
              {
                en: 'Why not SHIP: the interval was 11.4 points wide where at most 10 is allowed, and in “unclear requests” the new model won 4 conversations and lost 2, too few to tell skill from luck. At temperature 0 more repeats change nothing, so the report asked for more scenarios (211).',
                de: 'Warum nicht SHIP: Das Intervall war 11,4 Punkte breit, erlaubt sind höchstens 10, und bei „unklaren Anfragen“ gewann das neue Modell 4 Gespräche und verlor 2, zu wenige, um Können von Glück zu unterscheiden. Bei Temperatur 0 ändern mehr Wiederholungen nichts, daher forderte der Bericht mehr Szenarien (211).',
              },
              {
                en: 'Both models share bigger problems than the switch: they pass only half of the cancellations and 42% of the refund cases, mostly by refunding bookings that shouldn’t be refunded. Asked to “cancel only if I get a full refund”, both refunded $300 where the policy allowed $240.',
                de: 'Beide Modelle haben größere Probleme als der Wechsel: Sie bestehen nur die Hälfte der Stornierungen und 42 % der Erstattungsfälle, meist weil sie Buchungen erstatten, die nicht erstattet werden dürften. Auf „storniere nur bei voller Erstattung“ erstatteten beide 300 $, wo die Richtlinie 240 $ erlaubte.',
              },
              {
                en: 'The test also found bugs in SwapCheck itself: eight trick-attempt scenarios punished models for safely refusing, and lowercase booking numbers were reported as not found. Both are fixed.',
                de: 'Der Test fand auch Fehler in SwapCheck selbst: Acht Manipulationsszenarien bestraften Modelle für sicheres Ablehnen, und kleingeschriebene Buchungsnummern galten als nicht gefunden. Beides ist behoben.',
              },
            ],
          },
          {
            kind: 'img',
            src: '/marquee/swapcheck-report.webp',
            alt: { en: 'SwapCheck report: pass rates per group and the two blockers behind a HOLD', de: 'SwapCheck-Bericht: Erfolgsquoten pro Gruppe und die zwei Gründe für ein HOLD' },
            caption: {
              en: 'The generated report.md lists pass rates per group and every blocker behind the verdict.',
              de: 'Der erzeugte report.md listet Erfolgsquoten pro Gruppe und jeden Grund für das Urteil.',
            },
          },
        ],
      },
      {
        heading: { en: 'Limits and next steps', de: 'Grenzen und nächste Schritte' },
        blocks: [
          {
            kind: 'list',
            items: [
              { en: 'One real comparison so far, on two small Gemini models and without the judge.', de: 'Bisher ein echter Vergleich, mit zwei kleinen Gemini-Modellen und ohne Judge.' },
              { en: '70 hand-written scenarios keep the intervals wide; the next step is more scenarios, not more repeats.', de: '70 handgeschriebene Szenarien halten die Intervalle breit; der nächste Schritt sind mehr Szenarien, nicht mehr Wiederholungen.' },
              { en: 'One domain (booking support). Another agent needs its own scenarios and policy.', de: 'Eine Domäne (Buchungs-Support). Ein anderer Agent braucht eigene Szenarien und Regeln.' },
              { en: 'Not built yet: a web dashboard and database storage for runs.', de: 'Noch nicht gebaut: ein Web-Dashboard und Datenbank-Speicher für Läufe.' },
            ],
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- FireChronos
  {
    slug: 'firechronos',
    name: 'FireChronos',
    eyebrow: { en: 'NASA Space Apps 2026 · 2nd place · team of 5', de: 'NASA Space Apps 2026 · 2. Platz · Team von 5' },
    lede: {
      en: 'Europe’s satellite fire record changes sensors in 2012: MODIS until 2011, the far more sensitive VIIRS afterwards. Plotted raw, that switch looks like a threefold jump in fire activity. Our team built an interactive platform that harmonises 25 years of NASA FIRMS detections so the record can be compared across the change, and says plainly what the numbers can’t tell you.',
      de: 'Europas Satelliten-Branddaten wechseln 2012 den Sensor: MODIS bis 2011, danach das deutlich empfindlichere VIIRS. Ungefiltert sieht dieser Wechsel aus wie eine Verdreifachung der Brandaktivität. Unser Team hat eine interaktive Plattform gebaut, die 25 Jahre NASA-FIRMS-Detektionen über den Wechsel hinweg vergleichbar macht und klar sagt, was die Zahlen nicht aussagen.',
    },
    facts: [
      { label: { en: 'Context', de: 'Rahmen' }, value: { en: 'NASA International Space Apps Challenge 2026, Cottbus', de: 'NASA International Space Apps Challenge 2026, Cottbus' } },
      { label: { en: 'My part', de: 'Mein Anteil' }, value: { en: 'Data pipeline, sensor correction, map and frontend, statistics and briefing (in a team of 5)', de: 'Datenpipeline, Sensorkorrektur, Karte und Frontend, Statistik und Briefing (im Team von 5)' } },
      { label: { en: 'Data', de: 'Daten' }, value: { en: 'NASA FIRMS: MODIS Terra/Aqua and VIIRS S-NPP, 16 countries', de: 'NASA FIRMS: MODIS Terra/Aqua und VIIRS S-NPP, 16 Länder' } },
      { label: { en: 'Result', de: 'Ergebnis' }, value: { en: '2nd place locally, Global Judging nominee', de: '2. Platz lokal, für das globale Judging nominiert' } },
    ],
    stats: [
      { value: { en: '25 years', de: '25 Jahre' }, label: { en: 'of detections, 2001–2025, plus 2026', de: 'Detektionen, 2001–2025, plus 2026' } },
      { value: same('640'), label: { en: 'NASA FIRMS source files', de: 'NASA-FIRMS-Quelldateien' } },
      { value: same('× 3.163'), label: { en: 'MODIS → VIIRS overlap ratio', de: 'MODIS → VIIRS-Überlappungsfaktor' } },
      { value: { en: '−1.1%', de: '−1,1 %' }, label: { en: 'bias over 168 overlap months', de: 'Abweichung über 168 Überlappungsmonate' } },
    ],
    links: [{ label: { en: 'Live demo', de: 'Live-Demo' }, href: 'https://nasa-hackaton-2026.vercel.app' }],
    cover: { src: '/marquee/firechronos-map.webp', alt: { en: 'FireChronos map of satellite fire detections across Europe', de: 'FireChronos-Karte der Satelliten-Branddetektionen in Europa' } },
    sections: [
      {
        heading: { en: 'The problem', de: 'Das Problem' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'NASA’s FIRMS archive is the obvious source for long-term fire trends, but it is two records stitched together. MODIS (Terra from 2001, Aqua from 2002) sees in 1 km pixels; VIIRS on Suomi-NPP, from January 2012, sees in 375 m pixels and finds far more hot spots. Any chart that runs across 2012 shows the sensor change, not the fires. We wanted one series a journalist, student or planner could read without that trap.',
              de: 'Das FIRMS-Archiv der NASA ist die naheliegende Quelle für langfristige Brandtrends, besteht aber aus zwei zusammengesetzten Datenreihen. MODIS (Terra ab 2001, Aqua ab 2002) sieht in 1-km-Pixeln; VIIRS auf Suomi-NPP sieht ab Januar 2012 in 375-m-Pixeln und findet weit mehr Hotspots. Jedes Diagramm über 2012 hinweg zeigt den Sensorwechsel, nicht die Brände. Wir wollten eine Reihe, die Journalisten, Studierende oder Planer ohne diese Falle lesen können.',
            },
          },
        ],
      },
      {
        heading: { en: 'The data pipeline', de: 'Die Datenpipeline' },
        blocks: [
          {
            kind: 'list',
            items: [
              { en: '640 country-by-year FIRMS CSV files for 16 European countries, 2001–2025; 2026 comes from the FIRMS API, with near-real-time months marked until NASA reprocesses them.', de: '640 FIRMS-CSV-Dateien pro Land und Jahr für 16 europäische Länder, 2001–2025; 2026 kommt aus der FIRMS-API, Monate in Echtzeitqualität sind markiert, bis die NASA sie neu verarbeitet.' },
              { en: 'Filters from the products themselves: only type 0 (“presumed vegetation fire”), MODIS confidence ≥ 30, VIIRS nominal or high. Volcanoes, static industrial sources and offshore detections are dropped.', de: 'Filter aus den Produkten selbst: nur Typ 0 („vermuteter Vegetationsbrand“), MODIS-Konfidenz ≥ 30, VIIRS nominal oder hoch. Vulkane, statische Industriequellen und Offshore-Detektionen fallen weg.' },
              { en: 'Aggregated to 0.25° grid cells per calendar month, with fire radiative power summed per sensor. Repeat satellite passes are kept, so totals describe detection activity, not distinct fires.', de: 'Aggregiert auf 0,25°-Rasterzellen pro Kalendermonat, die Strahlungsleistung (FRP) pro Sensor summiert. Wiederholte Überflüge bleiben erhalten, die Summen beschreiben also Detektionsaktivität, nicht einzelne Brände.' },
            ],
          },
        ],
      },
      {
        heading: { en: 'Correcting for the sensor change', de: 'Korrektur des Sensorwechsels' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'Both sensors flew together from 2012, so the overlap shows how many VIIRS detections one MODIS detection corresponds to. We fitted one Europe-wide ratio on pooled 2012–2021 totals (× 3.163 for counts, 0.724 for the experimental intensity series), kept 2022–2025 aside to validate, and built the corrected record as MODIS × 3.163 before 2012 and observed VIIRS from 2012.',
              de: 'Beide Sensoren flogen ab 2012 gemeinsam, also zeigt die Überlappung, wie vielen VIIRS-Detektionen eine MODIS-Detektion entspricht. Wir haben einen europaweiten Faktor auf den gepoolten Summen 2012–2021 angepasst (× 3,163 für Anzahlen, 0,724 für die experimentelle Intensitätsreihe), 2022–2025 zur Validierung zurückgehalten und die korrigierte Reihe als MODIS × 3,163 vor 2012 und gemessenes VIIRS ab 2012 gebildet.',
            },
          },
          {
            kind: 'table',
            head: { en: ['Overlap 2012–2025, Europe', 'Detections'], de: ['Überlappung 2012–2025, Europa', 'Detektionen'] },
            rows: {
              en: [
                ['MODIS observed', '734,615'],
                ['VIIRS observed', '2,349,091'],
                ['MODIS × 3.163', '2,323,587'],
                ['Mean absolute error per month', '1,784 (16%)'],
                ['Signed bias', '−1.1%'],
              ],
              de: [
                ['MODIS gemessen', '734.615'],
                ['VIIRS gemessen', '2.349.091'],
                ['MODIS × 3,163', '2.323.587'],
                ['Mittlerer absoluter Fehler pro Monat', '1.784 (16 %)'],
                ['Systematische Abweichung', '−1,1 %'],
              ],
            },
            note: {
              en: '168 area-months of sensor overlap, as shown in the app’s sensor comparison panel.',
              de: '168 Gebietsmonate Sensorüberlappung, wie im Sensorvergleich der App angezeigt.',
            },
          },
          {
            kind: 'p',
            text: {
              en: 'What the correction can’t do is stated next to it in the app: it is a regional calibration, not a matched-event model; it raises counts where MODIS saw fire but cannot add fires MODIS missed, so cell-level patterns before 2012 are less certain than regional totals.',
              de: 'Was die Korrektur nicht kann, steht in der App direkt daneben: Sie ist eine regionale Kalibrierung, kein ereignisgenaues Modell; sie erhöht Anzahlen dort, wo MODIS Feuer sah, kann aber keine Brände hinzufügen, die MODIS übersehen hat. Muster auf Zellebene vor 2012 sind daher unsicherer als regionale Summen.',
            },
          },
        ],
      },
      {
        heading: { en: 'The explorer', de: 'Der Explorer' },
        blocks: [
          {
            kind: 'list',
            items: [
              { en: 'A 2D map and a rotatable globe of the 0.25° grid, filtered by country and years, with a raw / corrected switch.', de: 'Eine 2D-Karte und ein drehbarer Globus des 0,25°-Rasters, filterbar nach Land und Jahren, mit Umschalter roh / korrigiert.' },
              { en: 'A month-by-year calendar heatmap; selecting a month compares it with the same month in every other year.', de: 'Eine Kalender-Heatmap nach Monat und Jahr; ein ausgewählter Monat wird mit demselben Monat aller anderen Jahre verglichen.' },
              { en: 'A statistics page: a Mann–Kendall trend test, the monthly number of grid cells with detections, a seasonal “FireDNA” fingerprint, and a regional briefing written from the data (for Europe, July to September hold 51% of detections in 2020–2026).', de: 'Eine Statistikseite: ein Mann-Kendall-Trendtest, die monatliche Zahl der Rasterzellen mit Detektionen, ein saisonaler „FireDNA“-Fingerabdruck und ein aus den Daten geschriebenes Regional-Briefing (für Europa liegen 2020–2026 51 % der Detektionen von Juli bis September).' },
              { en: 'CSV and PNG downloads for every selection, so the numbers can be checked and reused.', de: 'CSV- und PNG-Downloads für jede Auswahl, damit sich die Zahlen prüfen und weiterverwenden lassen.' },
            ],
          },
          {
            kind: 'img',
            src: '/marquee/firechronos-timeline.webp',
            alt: { en: 'FireChronos chart of grid cells with fire detections per month, 2020 to 2026', de: 'FireChronos-Diagramm der Rasterzellen mit Branddetektionen pro Monat, 2020 bis 2026' },
            caption: {
              en: 'Grid cells with at least one detection per month: peaks show when fire activity was geographically widespread.',
              de: 'Rasterzellen mit mindestens einer Detektion pro Monat: Spitzen zeigen, wann Brandaktivität räumlich weit verbreitet war.',
            },
          },
          {
            kind: 'img',
            src: '/projects/firechronos-2.webp',
            size: [560, 350],
            alt: { en: 'Calendar heatmap of fire detections per month, 2020 to 2026', de: 'Kalender-Heatmap der Branddetektionen pro Monat, 2020 bis 2026' },
          },
        ],
      },
      {
        heading: { en: 'What I took away', de: 'Was ich mitgenommen habe' },
        blocks: [
          {
            kind: 'list',
            items: [
              { en: 'The hard part of a data product is the caveats. Every view says what a number is not: hotspot detections, not fires, burned area or causes; a blank cell means no retained detection, not proof that nothing burned.', de: 'Das Schwierige an einem Datenprodukt sind die Einschränkungen. Jede Ansicht sagt, was eine Zahl nicht ist: Hotspot-Detektionen, nicht Brände, verbrannte Fläche oder Ursachen; eine leere Zelle heißt keine erhaltene Detektion, nicht, dass nichts gebrannt hat.' },
              { en: 'Validate on data you didn’t fit on. Holding back 2022–2025 kept the ratio honest.', de: 'Auf Daten validieren, an die nicht angepasst wurde. 2022–2025 zurückzuhalten, hielt den Faktor ehrlich.' },
              { en: 'Next: per-region ratios, and NOAA-20 and NOAA-21 VIIRS, which the archive doesn’t include yet.', de: 'Als Nächstes: Faktoren pro Region sowie VIIRS auf NOAA-20 und NOAA-21, die das Archiv noch nicht enthält.' },
            ],
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- Voice agent
  {
    slug: 'voice-agent',
    name: 'Real-Time AI Voice Agent',
    eyebrow: { en: 'AI agents · solo project', de: 'KI-Agenten · Einzelprojekt' },
    lede: {
      en: 'A voice and text receptionist for a dental clinic. Callers ask questions and book appointments in natural conversation; the agent answers from the clinic’s own knowledge base, collects booking details over several turns, checks them against opening hours and other bookings, saves the booking and emails the owner.',
      de: 'Eine Sprach- und Text-Rezeption für eine Zahnarztpraxis. Anrufer stellen Fragen und buchen Termine im natürlichen Gespräch; der Agent antwortet aus der eigenen Wissensbasis der Praxis, sammelt Buchungsdaten über mehrere Gesprächsrunden, prüft sie gegen Öffnungszeiten und andere Buchungen, speichert die Buchung und benachrichtigt die Praxis per E-Mail.',
    },
    facts: [
      { label: { en: 'Role', de: 'Rolle' }, value: { en: 'Solo: agent, backend, frontend, evals, deployment', de: 'Allein: Agent, Backend, Frontend, Evals, Deployment' } },
      { label: { en: 'Stack', de: 'Stack' }, value: same('LangGraph, FastAPI, WebSockets, Deepgram, ChromaDB, SQLite, Edge TTS') },
      { label: { en: 'Quality', de: 'Qualität' }, value: { en: '240 offline tests, two evals against the real LLM', de: '240 Offline-Tests, zwei Evals gegen das echte LLM' } },
      { label: { en: 'Deploy', de: 'Deployment' }, value: { en: 'Docker, GitHub Actions → Hugging Face Spaces', de: 'Docker, GitHub Actions → Hugging Face Spaces' } },
    ],
    stats: [
      { value: { en: '2.5 s', de: '2,5 s' }, label: { en: 'end of speech → first reply audio (was 5.2 s)', de: 'Sprechende → erste Antwort (vorher 5,2 s)' } },
      { value: { en: '100%', de: '100 %' }, label: { en: 'intent accuracy in the eval (was 81%)', de: 'Intent-Genauigkeit im Eval (vorher 81 %)' } },
      { value: { en: '1.6×', de: '1,6×' }, label: { en: 'time for 4 parallel chats (was 4–6.5×)', de: 'Zeit für 4 parallele Chats (vorher 4–6,5×)' } },
      { value: same('240'), label: { en: 'offline tests, no API keys', de: 'Offline-Tests, ohne API-Schlüssel' } },
    ],
    links: [{ label: { en: 'Source on GitHub', de: 'Quellcode auf GitHub' }, href: 'https://github.com/abduljalilmemon/voice-agent' }],
    cover: { src: '/marquee/voice-agent-call.webp', alt: { en: 'The voice agent asking a caller for a phone number to complete a booking', de: 'Der Sprachagent fragt einen Anrufer nach der Telefonnummer, um die Buchung abzuschließen' } },
    sections: [
      {
        heading: { en: 'The goal', de: 'Das Ziel' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'A receptionist on the phone has to be quick, can’t claim a booking it hasn’t saved, can’t double-book two callers, and has to keep going when a provider fails. Those were the constraints, and each one turned into a measured number or a test.',
              de: 'Eine Rezeption am Telefon muss schnell sein, darf keine Buchung zusagen, die nicht gespeichert ist, darf keine zwei Anrufer doppelt buchen und muss weiterlaufen, wenn ein Anbieter ausfällt. Das waren die Vorgaben, und jede wurde zu einer gemessenen Zahl oder einem Test.',
            },
          },
        ],
      },
      {
        heading: { en: 'Architecture', de: 'Architektur' },
        blocks: [
          {
            kind: 'img',
            src: '/work/voice-agent-graph.webp',
            size: [704, 560],
            alt: { en: 'Architecture: browser, FastAPI, Deepgram, LangGraph agent with understand, retriever, booking saver and reply nodes, ChromaDB, SQLite, Gmail and text-to-speech', de: 'Architektur: Browser, FastAPI, Deepgram, LangGraph-Agent mit Verstehen, Retriever, Buchungsspeicher und Antwort, ChromaDB, SQLite, Gmail und Sprachausgabe' },
            caption: { en: 'The flow of one turn, from the repository README.', de: 'Der Ablauf einer Gesprächsrunde, aus dem README des Repositorys.' },
          },
          {
            kind: 'list',
            items: [
              { en: 'Understand: one structured-output LLM call, validated against a Pydantic schema, labels the message (FAQ, BOOK, COLLECT, ESCALATE …) and extracts any booking details in it. Completeness is decided in code, not by the LLM.', de: 'Verstehen: Ein strukturierter LLM-Aufruf, geprüft gegen ein Pydantic-Schema, ordnet die Nachricht ein (FAQ, BOOK, COLLECT, ESCALATE …) und extrahiert Buchungsdaten. Ob die Buchung vollständig ist, entscheidet der Code, nicht das LLM.' },
              { en: 'Knowledge retriever: runs at the same time as Understand, so its 46–178 ms are hidden; a calibrated distance cut-off keeps off-topic questions from getting misleading context.', de: 'Wissens-Retriever: läuft parallel zu Verstehen, seine 46–178 ms bleiben also verborgen; eine kalibrierte Distanzgrenze verhindert irreführenden Kontext bei themenfremden Fragen.' },
              { en: 'Booking rules in plain code: spoken dates (“this Friday”) are resolved, then checked against opening hours, appointment length and existing bookings. The saver re-checks the slot in the same database transaction, so two callers can’t take it at once.', de: 'Buchungsregeln im normalen Code: Gesprochene Daten („diesen Freitag“) werden aufgelöst und gegen Öffnungszeiten, Termindauer und bestehende Buchungen geprüft. Der Speicher prüft den Termin in derselben Datenbanktransaktion erneut, damit ihn nicht zwei Anrufer gleichzeitig bekommen.' },
              { en: 'Reply: written after the booking is saved, so the agent knows the real state and never says “you’re booked” too early.', de: 'Antwort: wird erst nach dem Speichern geschrieben, damit der Agent den echten Stand kennt und nie zu früh „Sie sind gebucht“ sagt.' },
            ],
          },
        ],
      },
      {
        heading: { en: 'Measured, not eyeballed', de: 'Gemessen, nicht geschätzt' },
        blocks: [
          {
            kind: 'table',
            head: { en: ['What', 'Before', 'After'], de: ['Was', 'Vorher', 'Nachher'] },
            rows: {
              en: [
                ['Intent accuracy (18 cases × 3 runs)', '81%', '100%'],
                ['Multi-turn conversation checks', '77% (24/31)', '100% (24/24)'],
                ['4 simultaneous chats vs. one', '4.0–6.5×', '1.6×'],
                ['/health while those chats run', '0.6–1.2 s', '0.02 s'],
                ['Knowledge lookup per question', '~1.2 s', '~0.1 s'],
                ['LLM calls per turn', '2.23', '1.85'],
                ['Agent time per turn, median', '1.02 s', '0.79 s'],
              ],
              de: [
                ['Intent-Genauigkeit (18 Fälle × 3 Läufe)', '81 %', '100 %'],
                ['Prüfungen in mehrstufigen Gesprächen', '77 % (24/31)', '100 % (24/24)'],
                ['4 gleichzeitige Chats ggü. einem', '4,0–6,5×', '1,6×'],
                ['/health während dieser Chats', '0,6–1,2 s', '0,02 s'],
                ['Wissenssuche pro Frage', '~1,2 s', '~0,1 s'],
                ['LLM-Aufrufe pro Runde', '2,23', '1,85'],
                ['Agentenzeit pro Runde, Median', '1,02 s', '0,79 s'],
              ],
            },
            note: {
              en: 'The conversation eval checks that the agent remembers the caller’s name, never claims an unsaved booking, quotes prices from the knowledge base and refuses off-topic questions.',
              de: 'Das Gesprächs-Eval prüft, dass der Agent sich den Namen merkt, nie eine ungespeicherte Buchung zusagt, Preise aus der Wissensbasis nennt und themenfremde Fragen ablehnt.',
            },
          },
        ],
      },
      {
        heading: { en: 'Making voice fast', de: 'Sprache schnell machen' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'Per-stage timing showed that speech-to-text and synthesis took most of a voice turn, so both now stream. Speech is transcribed while the caller talks (2.2 s → 0.35 s after they stop), and the reply is spoken sentence by sentence; audio frames go into one MediaSource stream, so sound starts 27–75 ms after the first piece arrives instead of 0.4–0.6 s.',
              de: 'Die Zeitmessung pro Stufe zeigte, dass Spracherkennung und Sprachausgabe den Großteil einer Sprachrunde ausmachten, also streamen beide jetzt. Die Sprache wird transkribiert, während der Anrufer spricht (2,2 s → 0,35 s nach dem Sprechende), und die Antwort wird Satz für Satz gesprochen; Audio-Frames laufen in einen MediaSource-Stream, sodass der Ton 27–75 ms nach dem ersten Stück beginnt statt nach 0,4–0,6 s.',
            },
          },
          {
            kind: 'list',
            items: [
              { en: 'Measured and not built: streaming the LLM’s reply into speech. On Groq the reply is complete about 30 ms after its first sentence, so it would save almost nothing.', de: 'Gemessen und nicht gebaut: die LLM-Antwort direkt in Sprache streamen. Bei Groq ist die Antwort etwa 30 ms nach dem ersten Satz fertig, es brächte also fast nichts.' },
              { en: 'Measured and not kept: lower reasoning effort for the reply. One call got 0.2 s faster, a whole turn didn’t (0.77 s vs 0.78 s over 42 turns).', de: 'Gemessen und verworfen: geringerer Reasoning-Aufwand für die Antwort. Ein Aufruf wurde 0,2 s schneller, eine ganze Runde nicht (0,77 s ggü. 0,78 s über 42 Runden).' },
              { en: 'Hands-free mode detects the end of speech after 800 ms of silence and lets the caller interrupt by talking. A word-level echo filter stops the agent from interrupting itself; checked with its own voice fed straight into the mic.', de: 'Der Freisprechmodus erkennt das Sprechende nach 800 ms Stille und lässt den Anrufer durch Sprechen unterbrechen. Ein Echo-Filter auf Wortebene verhindert, dass sich der Agent selbst unterbricht; geprüft, indem seine eigene Stimme direkt ins Mikrofon lief.' },
            ],
          },
          {
            kind: 'img',
            src: '/projects/voice-agent-3.webp',
            size: [800, 593],
            alt: { en: 'The voice agent confirming a booking, with the live event log', de: 'Der Sprachagent bestätigt eine Buchung, daneben das Live-Ereignisprotokoll' },
            caption: { en: 'The event panel is driven by the server’s real events and timings.', de: 'Das Ereignis-Panel zeigt die echten Ereignisse und Zeiten des Servers.' },
          },
        ],
      },
      {
        heading: { en: 'Limits and next steps', de: 'Grenzen und nächste Schritte' },
        blocks: [
          {
            kind: 'list',
            items: [
              { en: 'Bookings are checked against opening hours and each other, not a real calendar; next is Google Calendar.', de: 'Buchungen werden gegen Öffnungszeiten und einander geprüft, nicht gegen einen echten Kalender; als Nächstes kommt Google Calendar.' },
              { en: 'SQLite and in-memory rate limits suit one server process; PostgreSQL would allow several.', de: 'SQLite und Rate-Limits im Speicher passen zu einem Serverprozess; PostgreSQL würde mehrere erlauben.' },
              { en: 'Browser only for now; Twilio would connect real phone calls.', de: 'Vorerst nur im Browser; Twilio würde echte Telefonanrufe anbinden.' },
            ],
          },
        ],
      },
    ],
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find(c => c.slug === slug);
