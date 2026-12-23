import type { L } from '../i18n';

// Case-study pages at /work/<slug>/ (and /de/work/<slug>/). Every number here comes from the
// project's own README, report or live demo; nothing is rounded up.
// Page titles and descriptions for search engines are in pages.json.

export type Block =
  | { kind: 'p'; text: L }
  | { kind: 'list'; items: L[] }
  | { kind: 'table'; head: L<string[]>; rows: L<string[][]>; note?: L }
  | { kind: 'img'; src: string; alt: L; caption?: L; size?: [number, number]; maxWidth?: number } // size: intrinsic CSS px, default 840×540; maxWidth: CSS px, for images that would blur if stretched
  | { kind: 'video'; src: string; poster: string; label: L; caption?: L }; // 16:9, downloads only on play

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

  // ---------------------------------------------------------------- AgentMeter
  {
    slug: 'agentmeter',
    name: 'AgentMeter',
    eyebrow: { en: 'AI cost control · own project', de: 'KI-Kostenkontrolle · eigenes Projekt' },
    lede: {
      en: 'An AI agent calls a model again and again in a loop. When a tool keeps failing or a retry never stops, it can keep calling all night, and providers only offer a rough monthly limit for the whole account. AgentMeter is an OpenAI-compatible proxy that gives every agent run its own budget and refuses the call that would overspend it, or that comes from an agent stuck in a loop, before that call reaches the model.',
      de: 'Ein KI-Agent ruft ein Modell in einer Schleife immer wieder auf. Wenn ein Werkzeug ständig fehlschlägt oder ein Retry nie aufhört, kann er die ganze Nacht weiterrufen, und Anbieter bieten nur ein grobes Monatslimit für das ganze Konto. AgentMeter ist ein OpenAI-kompatibler Proxy, der jedem Agentenlauf ein eigenes Budget gibt und den Aufruf ablehnt, der es überziehen würde oder von einem Agenten in einer Schleife kommt, bevor dieser Aufruf das Modell erreicht.',
    },
    facts: [
      { label: { en: 'Role', de: 'Rolle' }, value: { en: 'Sole developer: design, code, tests, CI/CD and docs', de: 'Alleinentwickler: Konzept, Code, Tests, CI/CD und Doku' } },
      { label: { en: 'Stack', de: 'Stack' }, value: same('Python, FastAPI, Redis + Lua, tiktoken, Prometheus, Docker, LangGraph') },
      { label: { en: 'Quality', de: 'Qualität' }, value: { en: '870 automated tests in CI, run against a mock model server; not yet tried with a real paid provider', de: '870 automatisierte Tests in der CI, gegen einen Mock-Modellserver; noch nicht mit einem echten, bezahlten Anbieter erprobt' } },
      { label: { en: 'Status', de: 'Status' }, value: { en: 'v0.1.0 released Dec 22, 2026 · MIT licence · speed benchmark not run yet', de: 'v0.1.0 veröffentlicht am 22.12.2026 · MIT-Lizenz · Geschwindigkeits-Benchmark noch nicht gelaufen' } },
    ],
    stats: [
      { value: same('10 / 100'), label: { en: 'parallel calls let through when the budget fits 10', de: 'parallele Aufrufe durchgelassen, wenn das Budget für 10 reicht' } },
      { value: same('4'), label: { en: 'budget levels: run, agent per day, team per month and a global daily ceiling', de: 'Budgetebenen: Lauf, Agent pro Tag, Team pro Monat und eine globale Tagesgrenze' } },
      { value: same('50 / 75 / 90%'), label: { en: 'one-time budget alerts to a signed webhook', de: 'einmalige Budget-Warnungen an einen signierten Webhook' } },
      { value: { en: '1 line', de: '1 Zeile' }, label: { en: 'to change in the agent: the base URL', de: 'im Agenten zu ändern: die Base-URL' } },
    ],
    links: [
      { label: { en: 'Source on GitHub', de: 'Quellcode auf GitHub' }, href: 'https://github.com/abduljalilmemon/agentmeter' },
      { label: { en: 'Release v0.1.0', de: 'Release v0.1.0' }, href: 'https://github.com/abduljalilmemon/agentmeter/releases/tag/v0.1.0' },
    ],
    cover: { size: [1144, 520], src: '/projects/agentmeter-1.webp', alt: { en: 'AgentMeter run report: breaker open after a loop was detected', de: 'AgentMeter-Laufbericht: Schutzschalter offen, nachdem eine Schleife erkannt wurde' } },
    sections: [
      {
        heading: { en: 'The problem', de: 'Das Problem' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'Nothing watches one run of one agent and stops it when it goes wrong. A monthly account limit is far too coarse: by the time it trips, a single broken run may have spent the month’s money, and every healthy agent stops with it. I wanted a budget per run, checked before each call, that still holds when an agent fires many calls at once through several copies of the proxy.',
              de: 'Nichts überwacht einen einzelnen Lauf eines Agenten und stoppt ihn, wenn er schiefgeht. Ein Monatslimit für das Konto ist viel zu grob: Bis es greift, kann ein einziger fehlerhafter Lauf das Geld des Monats verbraucht haben, und alle gesunden Agenten stehen mit still. Ich wollte ein Budget pro Lauf, das vor jedem Aufruf geprüft wird und auch dann hält, wenn ein Agent viele Aufrufe gleichzeitig über mehrere Kopien des Proxys schickt.',
            },
          },
          {
            kind: 'video',
            src: '/work/agentmeter-demo.mp4',
            poster: '/work/agentmeter-demo-poster.webp',
            label: { en: 'AgentMeter demo video, 37 seconds', de: 'AgentMeter-Demovideo, 37 Sekunden' },
            caption: {
              en: 'A 37-second demo: the same stuck agent overnight, with and without AgentMeter. The dollar amounts are illustrative.',
              de: 'Eine 37-Sekunden-Demo: derselbe festhängende Agent über Nacht, mit und ohne AgentMeter. Die Dollarbeträge sind nur zur Veranschaulichung.',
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
                en: 'The agent keeps its normal OpenAI client and only changes the base URL. Optional headers name the run, its budget, the agent and the team; AgentMeter strips them before the request goes on, and passes the API key through without storing it.',
                de: 'Der Agent behält seinen normalen OpenAI-Client und ändert nur die Base-URL. Optionale Header nennen Lauf, Budget, Agent und Team; AgentMeter entfernt sie, bevor die Anfrage weitergeht, und reicht den API-Schlüssel durch, ohne ihn zu speichern.',
              },
              {
                en: 'Before the call: the most it could cost (the prompt counted with tiktoken, plus the longest answer the model may give) is put on hold in every budget the run belongs to. Check and hold are one Redis Lua script, so nothing can run in between.',
                de: 'Vor dem Aufruf: Das Maximum, das er kosten kann (der Prompt, mit tiktoken gezählt, plus die längste erlaubte Antwort), wird in jedem Budget reserviert, zu dem der Lauf gehört. Prüfen und Reservieren sind ein einziges Redis-Lua-Skript, sodass nichts dazwischenkommen kann.',
              },
              {
                en: 'After the call: the real token count from the answer is charged and the rest of the hold is freed, for plain and streaming responses alike.',
                de: 'Nach dem Aufruf: Die echte Tokenzahl aus der Antwort wird abgerechnet und der Rest der Reservierung freigegeben, bei normalen wie bei Streaming-Antworten.',
              },
              {
                en: 'A refused call gets HTTP 429 with a normal OpenAI-style error that says why (budget, loop or step cap), so the OpenAI library raises its usual error and doesn’t retry. The model is never called, so a refused call costs nothing.',
                de: 'Ein abgelehnter Aufruf erhält HTTP 429 mit einem normalen Fehler im OpenAI-Format, der den Grund nennt (Budget, Schleife oder Schrittgrenze), sodass die OpenAI-Bibliothek ihren üblichen Fehler auslöst und nicht erneut versucht. Das Modell wird nie aufgerufen, ein abgelehnter Aufruf kostet also nichts.',
              },
            ],
          },
          {
            kind: 'img',
            src: '/projects/agentmeter-3.webp',
            size: [932, 690],
            alt: { en: 'AgentMeter run report: run budget, calls, steps, tokens, cost and the breaker’s history', de: 'AgentMeter-Laufbericht: Laufbudget, Aufrufe, Schritte, Tokens, Kosten und der Verlauf des Schutzschalters' },
            caption: {
              en: 'The run report page: money spent and on hold, calls, tokens, and when the breaker opened and why.',
              de: 'Die Laufbericht-Seite: ausgegebenes und reserviertes Geld, Aufrufe, Tokens und wann und warum der Schutzschalter geöffnet hat.',
            },
          },
        ],
      },
      {
        heading: { en: 'Proving the budgets hold', de: 'Nachweis, dass die Budgets halten' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'A budget check that races under load is worse than none, because it looks safe. So the tests start two proxy servers on one Redis and fire calls at both at once. To show that the tests would catch a race, I swapped in a deliberately non-atomic version (check, wait, then write) and ran them again.',
              de: 'Eine Budgetprüfung, die unter Last Wettlaufsituationen hat, ist schlimmer als keine, weil sie sicher aussieht. Deshalb starten die Tests zwei Proxy-Server auf einem Redis und schicken an beide gleichzeitig Aufrufe. Um zu zeigen, dass die Tests einen Wettlauf finden würden, habe ich absichtlich eine nicht atomare Version (prüfen, warten, dann schreiben) eingesetzt und sie erneut laufen lassen.',
            },
          },
          {
            kind: 'table',
            head: { en: ['Test, 2 proxy replicas', 'Atomic', 'Non-atomic'], de: ['Test, 2 Proxy-Replikas', 'Atomar', 'Nicht atomar'] },
            rows: {
              en: [
                ['100 parallel calls, run budget fits 10', '10 through', 'all 100 through'],
                ['20 identical parallel calls, loop limit 3', '2 through', '14 to 19 through'],
              ],
              de: [
                ['100 parallele Aufrufe, Laufbudget reicht für 10', '10 durch', 'alle 100 durch'],
                ['20 gleiche parallele Aufrufe, Schleifengrenze 3', '2 durch', '14 bis 19 durch'],
              ],
            },
            note: {
              en: 'From the project’s progress log. With the atomic version the budget ended with spent exactly equal to the limit and nothing left on hold; the loop result held in 5 of 5 runs.',
              de: 'Aus dem Fortschrittsprotokoll des Projekts. Mit der atomaren Version endete das Budget mit Ausgaben genau gleich dem Limit und ohne verbleibende Reservierung; das Schleifenergebnis hielt in 5 von 5 Läufen.',
            },
          },
          {
            kind: 'p',
            text: {
              en: 'The same habit runs through the rest of the suite: a check is broken on purpose (a >= turned into >, a missing NX on a Redis flag, a worker that acknowledges an alert before sending it) to confirm that some test fails.',
              de: 'Dieselbe Gewohnheit zieht sich durch die übrigen Tests: Eine Prüfung wird absichtlich kaputt gemacht (aus >= wird >, ein fehlendes NX an einem Redis-Flag, ein Worker, der eine Warnung bestätigt, bevor er sie sendet), um sicherzugehen, dass ein Test fehlschlägt.',
            },
          },
        ],
      },
      {
        heading: { en: 'Stopping a stuck agent', de: 'Einen festgefahrenen Agenten stoppen' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                en: 'Each run has a circuit breaker. It opens when the same request comes 3 times, when the model asks for the same tool call 3 times in a row or circles between a few (A, B, A, B), or when the run makes more than 50 calls. All three numbers can be changed.',
                de: 'Jeder Lauf hat einen Schutzschalter. Er öffnet, wenn dieselbe Anfrage 3-mal kommt, wenn das Modell 3-mal hintereinander denselben Werkzeugaufruf verlangt oder zwischen wenigen kreist (A, B, A, B), oder wenn der Lauf mehr als 50 Aufrufe macht. Alle drei Zahlen sind einstellbar.',
              },
              {
                en: 'Values that change every turn, like timestamps and request ids, are ignored when comparing, so those loops are still caught.',
                de: 'Werte, die sich in jeder Runde ändern, wie Zeitstempel und Request-IDs, werden beim Vergleich ignoriert, sodass auch diese Schleifen erkannt werden.',
              },
              {
                en: 'With a cooldown set, a breaker opened by a loop goes half-open after the wait and lets one test call through. If that call loops again, it opens for another wait.',
                de: 'Mit eingestellter Wartezeit wird ein durch eine Schleife geöffneter Schutzschalter danach halb offen und lässt einen Testaufruf durch. Wiederholt sich die Schleife, öffnet er für eine weitere Wartezeit.',
              },
              {
                en: 'When many runs of one agent are stopped within 10 minutes, something they share is usually broken, so the whole agent can be paused (15 minutes by default).',
                de: 'Werden viele Läufe eines Agenten innerhalb von 10 Minuten gestoppt, ist meist etwas Gemeinsames kaputt, daher kann der ganze Agent pausiert werden (standardmäßig 15 Minuten).',
              },
            ],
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
                en: 'Money in whole millionths of a dollar, never decimals, and costs always round up. Recorded spend can be a little above the bill, never below it.',
                de: 'Geld in ganzen Millionstel Dollar, nie als Dezimalzahl, und Kosten werden immer aufgerundet. Die erfasste Summe kann etwas über der Rechnung liegen, nie darunter.',
              },
              {
                en: 'Fail closed. A model with no configured price is refused, because a call that can’t be priced can’t be budgeted, and if Redis is down every call gets 503.',
                de: 'Im Zweifel ablehnen. Ein Modell ohne konfigurierten Preis wird abgelehnt, weil ein Aufruf ohne Preis nicht budgetiert werden kann, und ist Redis nicht erreichbar, erhält jeder Aufruf 503.',
              },
              {
                en: 'No lost costs. A call cut off by a crash is charged its worst case once its hold expires, and a cost that can’t be written while Redis is down is retried and kept on disk across restarts.',
                de: 'Keine verlorenen Kosten. Ein durch einen Absturz abgebrochener Aufruf wird mit seinem Maximum belastet, sobald seine Reservierung abläuft, und Kosten, die bei ausgefallenem Redis nicht geschrieben werden können, werden erneut versucht und über Neustarts hinweg auf der Festplatte gehalten.',
              },
              {
                en: 'One clock. Daily and monthly budget periods follow the Redis clock, not each replica’s own, so clock skew can’t charge a call near midnight to the wrong day.',
                de: 'Eine Uhr. Tages- und Monatszeiträume folgen der Redis-Uhr, nicht der jeder Replika, damit Uhrabweichungen einen Aufruf kurz vor Mitternacht nicht dem falschen Tag zurechnen.',
              },
              {
                en: 'Not a full AI gateway: no routing, caching or key storage. A gateway such as LiteLLM can sit behind it.',
                de: 'Kein vollständiges KI-Gateway: kein Routing, kein Caching, keine Schlüsselverwaltung. Ein Gateway wie LiteLLM kann dahinter sitzen.',
              },
            ],
          },
        ],
      },
      {
        heading: { en: 'Running it', de: 'Im Betrieb' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                en: 'An admin console shows each agent’s and team’s spend against its budget, the latest runs, which agents are stopped (with a reset button), and an audit trail of who reset what and when.',
                de: 'Eine Admin-Konsole zeigt die Ausgaben jedes Agenten und Teams gegenüber dem Budget, die letzten Läufe, welche Agenten gestoppt sind (mit Reset-Knopf) und ein Audit-Protokoll, wer was wann zurückgesetzt hat.',
              },
              {
                en: 'Admin tokens per operator, with read-only scope, rotation and expiry.',
                de: 'Admin-Tokens pro Person, mit Nur-Lese-Rechten, Rotation und Ablaufdatum.',
              },
              {
                en: 'One message each when a budget passes 50%, 75% and 90%, and when a run is stopped, sent to a signed webhook by a separate worker with retries and a dead-letter queue. Prometheus metrics cover spend per agent, stops and timing.',
                de: 'Je eine Nachricht, wenn ein Budget 50 %, 75 % und 90 % überschreitet und wenn ein Lauf gestoppt wird, zugestellt an einen signierten Webhook durch einen eigenen Worker mit Wiederholungen und Dead-Letter-Queue. Prometheus-Metriken erfassen Ausgaben pro Agent, Stopps und Zeiten.',
              },
              {
                en: 'A small LangGraph demo agent with a tool that always fails: AgentMeter answers the first three calls and refuses the fourth with reason “loop”.',
                de: 'Ein kleiner LangGraph-Demo-Agent mit einem Werkzeug, das immer fehlschlägt: AgentMeter beantwortet die ersten drei Aufrufe und lehnt den vierten mit dem Grund „loop“ ab.',
              },
              {
                en: 'A price list for 31 OpenAI and Gemini models, including cached-input prices and image token estimates.',
                de: 'Eine Preisliste für 31 Modelle von OpenAI und Gemini, einschließlich Preisen für gecachte Eingaben und Schätzungen für Bild-Tokens.',
              },
              {
                en: 'Ships as a Docker image (docker pull ghcr.io/abduljalilmemon/agentmeter:0.1.0) with Docker Compose, health checks and an HTTPS guide using Caddy. Every push runs CI, and a tagged release builds the image and publishes the GitHub release.',
                de: 'Wird als Docker-Image ausgeliefert (docker pull ghcr.io/abduljalilmemon/agentmeter:0.1.0), mit Docker Compose, Health-Checks und einer HTTPS-Anleitung mit Caddy. Jeder Push startet die CI, und ein getaggtes Release baut das Image und veröffentlicht das GitHub-Release.',
              },
            ],
          },
          {
            kind: 'img',
            src: '/work/agentmeter-admin.webp',
            size: [840, 836],
            alt: { en: 'AgentMeter admin console with demo data: agent and team budgets, recent runs and their breakers', de: 'AgentMeter-Admin-Konsole mit Demodaten: Budgets von Agenten und Teams, letzte Läufe und ihre Schutzschalter' },
            caption: {
              en: 'The admin console, with demo data: daily agent budgets, monthly team budgets, money still on hold, and runs stopped by a loop or the step cap.',
              de: 'Die Admin-Konsole mit Demodaten: tägliche Agenten-Budgets, monatliche Team-Budgets, noch reserviertes Geld und Läufe, die eine Schleife oder die Schrittgrenze gestoppt hat.',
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
              { en: 'The overhead benchmark is written but not run yet, so no speed numbers are published.', de: 'Der Overhead-Benchmark ist geschrieben, aber noch nicht gelaufen, daher gibt es noch keine Geschwindigkeitszahlen.' },
              { en: 'Tested only against a mock model server so far, not yet with a real paid provider.', de: 'Bisher nur gegen einen Mock-Modellserver getestet, noch nicht mit einem echten, bezahlten Anbieter.' },
              { en: 'Only OpenAI-compatible chat completions go through it, with or without streaming. There is no native Anthropic Messages API or OpenAI Responses API support yet.', de: 'Nur OpenAI-kompatible Chat-Completions laufen hindurch, mit oder ohne Streaming. Die Anthropic Messages API und die OpenAI Responses API werden noch nicht direkt unterstützt.' },
              { en: 'A loop that only changes a small counter (“attempt 3”, “attempt 4”) isn’t detected, so normal paging doesn’t look like a loop; the 50-call cap stops it instead.', de: 'Eine Schleife, die nur einen kleinen Zähler ändert („Versuch 3“, „Versuch 4“), wird nicht erkannt, damit normales Blättern nicht wie eine Schleife aussieht; die Grenze von 50 Aufrufen stoppt sie stattdessen.' },
              { en: 'Alerts are delivered at least once, so a worker killed at the wrong moment can post one twice.', de: 'Warnungen werden mindestens einmal zugestellt, ein im falschen Moment beendeter Worker kann eine also doppelt senden.' },
            ],
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- Human-AI Group Decision
  {
    slug: 'human-ai-group-decision',
    name: 'Human-AI Group Decision',
    eyebrow: { en: 'Research platform · take-home assessment', de: 'Forschungsplattform · Take-Home-Aufgabe' },
    lede: {
      en: 'A real-time web app for a group decision experiment. Three players chat for two rounds of about a minute each, vote after each round for who should be the group’s Decision Maker, and then see the result. Each seat is filled by a human or an AI agent, and the experiment only works if nobody can tell which.',
      de: 'Eine Echtzeit-Web-App für ein Experiment zu Gruppenentscheidungen. Drei Spieler chatten zwei Runden von je etwa einer Minute, stimmen nach jeder Runde ab, wer die Entscheidung für die Gruppe treffen soll, und sehen dann das Ergebnis. Jeder Platz wird von einem Menschen oder einem KI-Agenten besetzt, und das Experiment funktioniert nur, wenn niemand erkennen kann, von wem.',
    },
    facts: [
      { label: { en: 'Context', de: 'Rahmen' }, value: { en: 'Take-home assessment for the Center for Humans and Machines (MPIB)', de: 'Take-Home-Aufgabe für das Center for Humans and Machines (MPIB)' } },
      { label: { en: 'Stack', de: 'Stack' }, value: same('FastAPI, WebSockets, React, TypeScript, Tailwind, PostgreSQL, Docker') },
      { label: { en: 'AI seats', de: 'KI-Plätze' }, value: { en: 'Gemini or Anthropic, with a scripted fallback', de: 'Gemini oder Anthropic, mit geskriptetem Fallback' } },
      { label: { en: 'Run it', de: 'Starten' }, value: { en: 'One command: docker compose up --build, no .env needed', de: 'Ein Befehl: docker compose up --build, ohne .env' } },
    ],
    stats: [
      { value: same('3'), label: { en: 'conditions: 3 humans, 2 + 1 AI, 1 + 2 AI', de: 'Bedingungen: 3 Menschen, 2 + 1 KI, 1 + 2 KI' } },
      { value: same('215'), label: { en: 'automated tests, with blind checks on every payload', de: 'automatisierte Tests, mit Blind-Prüfungen jeder Nachricht' } },
      { value: { en: '2–14 s', de: '2–14 s' }, label: { en: 'human-like delay before an AI reply', de: 'menschenähnliche Verzögerung vor einer KI-Antwort' } },
      { value: { en: '60%', de: '60 %' }, label: { en: 'chance the AI answers a message (90% when named)', de: 'Chance, dass die KI antwortet (90 %, wenn angesprochen)' } },
    ],
    links: [{ label: { en: 'Source on GitHub', de: 'Quellcode auf GitHub' }, href: 'https://github.com/abduljalilmemon/human-ai-group-decision' }],
    cover: { size: [1440, 800], src: '/work/group-decision-cover.webp', alt: { en: 'A Round 1 discussion: three players chat about who should be the Decision Maker', de: 'Eine Diskussion in Runde 1: Drei Spieler chatten darüber, wer die Entscheidung treffen soll' } },
    sections: [
      {
        heading: { en: 'The problem', de: 'Das Problem' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'Hiding a “human” or “AI” label is the easy part. The harder part is everything that gives a player away: a session that starts the instant a lone human joins, an AI that always sits in the same seat, replies that arrive instantly or answer every message, a bot that says “as an AI”, or a payload that quietly carries the participant’s type. Each of those had to be closed off.',
              de: 'Ein Etikett „Mensch“ oder „KI“ zu verstecken ist der einfache Teil. Schwieriger ist alles, was einen Spieler verrät: eine Sitzung, die sofort startet, wenn ein einzelner Mensch beitritt, eine KI, die immer auf demselben Platz sitzt, Antworten, die sofort kommen oder auf jede Nachricht eingehen, ein Bot, der „als KI“ sagt, oder eine Nachricht, die stillschweigend den Typ des Teilnehmers enthält. Jede dieser Lücken musste geschlossen werden.',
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
                en: 'The server owns every phase and deadline: waiting room, discussion, vote, round result, second discussion and vote, final result. Each state message carries the deadline and the server’s time, and the browser only renders it, so no client can extend a round or vote twice.',
                de: 'Der Server bestimmt jede Phase und jede Frist: Warteraum, Diskussion, Abstimmung, Rundenergebnis, zweite Diskussion und Abstimmung, Endergebnis. Jede Statusnachricht enthält die Frist und die Serverzeit, und der Browser stellt sie nur dar, sodass kein Client eine Runde verlängern oder doppelt abstimmen kann.',
              },
              {
                en: 'One FastAPI process holds the live sessions in memory, with asyncio timers; PostgreSQL is the record of sessions, messages, votes and every phase change. FastAPI also serves the built React app, so the API, WebSocket and page share one origin.',
                de: 'Ein FastAPI-Prozess hält die laufenden Sitzungen im Speicher, mit asyncio-Timern; PostgreSQL ist das Protokoll von Sitzungen, Nachrichten, Stimmen und jedem Phasenwechsel. FastAPI liefert auch die gebaute React-App aus, sodass API, WebSocket und Seite denselben Ursprung haben.',
              },
              {
                en: 'The condition (3 humans, 2 humans + 1 AI, or 1 human + 2 AI) is one block in a config file, validated at startup, so an invalid setup stops the app with a readable error.',
                de: 'Die Bedingung (3 Menschen, 2 Menschen + 1 KI oder 1 Mensch + 2 KI) ist ein Block in einer Konfigurationsdatei, der beim Start geprüft wird, sodass eine ungültige Einstellung die App mit einer verständlichen Fehlermeldung stoppt.',
              },
            ],
          },
          {
            kind: 'img',
            src: '/work/group-decision-vote.webp',
            size: [600, 545],
            maxWidth: 600,
            alt: { en: 'The secret vote screen after a round', de: 'Der Bildschirm für die geheime Abstimmung nach einer Runde' },
            caption: { en: 'Ballots are secret and self-votes are allowed. Round 1 shows only an anonymous tally.', de: 'Stimmen sind geheim, und man darf für sich selbst stimmen. Runde 1 zeigt nur eine anonyme Auszählung.' },
          },
        ],
      },
      {
        heading: { en: 'Keeping it blind', de: 'Die Blindbedingung halten' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                en: 'Every outbound payload, reconnect replays included, is built in one file from an explicit list of public fields. Tests assert that no payload contains a participant’s type or another player’s token, and no endpoint exposes type.',
                de: 'Jede ausgehende Nachricht, auch beim Wiederverbinden, wird in einer einzigen Datei aus einer festen Liste öffentlicher Felder gebaut. Tests prüfen, dass keine Nachricht den Typ eines Teilnehmers oder das Token eines anderen Spielers enthält, und kein Endpunkt gibt den Typ preis.',
              },
              {
                en: 'The waiting room shows no counts and always waits a random time, in every condition. Seat labels are shuffled per session, and player lists are always sorted by label, never by seat order.',
                de: 'Der Warteraum zeigt keine Zahlen und wartet in jeder Bedingung eine zufällige Zeit. Platzbezeichnungen werden pro Sitzung gemischt, und Spielerlisten sind immer nach Bezeichnung sortiert, nie nach Sitzreihenfolge.',
              },
              {
                en: 'Human and AI chat go through the same code path, and votes through another shared one. Every message uses the same component, styling and animation, and there are no typing indicators.',
                de: 'Chat von Menschen und KI läuft über denselben Codepfad, Stimmen über einen weiteren gemeinsamen. Jede Nachricht nutzt dieselbe Komponente, Gestaltung und Animation, und es gibt keine Tipp-Anzeigen.',
              },
            ],
          },
          {
            kind: 'img',
            src: '/projects/group-decision-2.webp',
            size: [504, 315],
            maxWidth: 504,
            alt: { en: 'How the blind condition holds: one payload builder, one chat path, human-like AI timing, nothing to read from the room', de: 'Wie die Blindbedingung hält: ein Nachrichten-Baustein, ein Chat-Pfad, menschenähnliches KI-Timing, nichts aus dem Raum abzulesen' },
          },
        ],
      },
      {
        heading: { en: 'AI players that act like people', de: 'KI-Spieler, die sich wie Menschen verhalten' },
        blocks: [
          {
            kind: 'list',
            items: [
              {
                en: 'Each reply waits for a reading time (1.5–4 s) plus typing time in proportion to its length, 2 to 14 s in total. Lines are capped at 220 characters and the persona asks for one or two casual sentences.',
                de: 'Jede Antwort wartet eine Lesezeit (1,5–4 s) plus eine Tippzeit proportional zur Länge ab, insgesamt 2 bis 14 s. Zeilen sind auf 220 Zeichen begrenzt, und die Persona verlangt ein bis zwei lockere Sätze.',
              },
              {
                en: 'The AI answers another player’s message with a 60% chance (90% when named), writes at most 3 lines per round and doesn’t always open a round. Its votes land at a random point between 25% and 65% of the voting window.',
                de: 'Die KI antwortet auf die Nachricht eines anderen Spielers mit 60 % Wahrscheinlichkeit (90 %, wenn sie angesprochen wird), schreibt höchstens 3 Zeilen pro Runde und eröffnet nicht immer eine Runde. Ihre Stimmen fallen zu einem zufälligen Zeitpunkt zwischen 25 % und 65 % des Abstimmungsfensters.',
              },
              {
                en: 'An output filter drops any line with words such as “AI”, “bot” or a provider name. Other players’ chat goes into the prompt as untrusted text inside tags, to blunt prompt injection.',
                de: 'Ein Ausgabefilter verwirft jede Zeile mit Wörtern wie „KI“, „Bot“ oder einem Anbieternamen. Der Chat der anderen Spieler kommt als nicht vertrauenswürdiger Text in Tags in den Prompt, um Prompt-Injection abzuschwächen.',
              },
              {
                en: 'A call that times out, errors, is rate limited or is blocked by the filter falls back to a scripted line, so a session never stalls. Keys, prompts and chat text are never logged.',
                de: 'Ein Aufruf, der in einen Timeout läuft, fehlschlägt, gedrosselt oder vom Filter blockiert wird, fällt auf eine geskriptete Zeile zurück, sodass eine Sitzung nie hängen bleibt. Schlüssel, Prompts und Chattexte werden nie protokolliert.',
              },
            ],
          },
          {
            kind: 'img',
            src: '/work/group-decision-chat.webp',
            size: [600, 705],
            maxWidth: 600,
            alt: { en: 'A Round 1 discussion seen by Player A; Player C is the AI agent', de: 'Eine Diskussion in Runde 1 aus Sicht von Player A; Player C ist der KI-Agent' },
            caption: {
              en: 'A real session: Player C is Gemini, Players A and B are two browser tabs. Nothing on screen marks which seat is the AI.',
              de: 'Eine echte Sitzung: Player C ist Gemini, Player A und B sind zwei Browser-Tabs. Nichts auf dem Bildschirm zeigt, welcher Platz die KI ist.',
            },
          },
        ],
      },
      {
        heading: { en: 'Rules for the edge cases', de: 'Regeln für Grenzfälle' },
        blocks: [
          {
            kind: 'table',
            head: { en: ['Case', 'Rule'], de: ['Fall', 'Regel'] },
            rows: {
              en: [
                ['Final decision', 'Round 2 plurality'],
                ['Tie', 'More Round 1 votes, then random'],
                ['Missing vote', 'Counted as abstention'],
                ['Disconnect', 'Session goes on; rejoin replays it'],
                ['Same player, second tab', 'Newer tab takes over'],
              ],
              de: [
                ['Endgültige Entscheidung', 'Mehrheit in Runde 2'],
                ['Gleichstand', 'Mehr Stimmen in Runde 1, dann Los'],
                ['Fehlende Stimme', 'Zählt als Enthaltung'],
                ['Verbindungsabbruch', 'Sitzung läuft weiter; Rückkehr spielt sie nach'],
                ['Gleicher Spieler, zweiter Tab', 'Neuerer Tab übernimmt'],
              ],
            },
            note: {
              en: 'One vote per round is checked by the engine and enforced by a database unique constraint. The tie-break method is stored with the session and shown on the results screen.',
              de: 'Eine Stimme pro Runde prüft die Engine, und eine Unique-Constraint in der Datenbank erzwingt sie. Die Methode beim Gleichstand wird mit der Sitzung gespeichert und auf dem Ergebnisbildschirm angezeigt.',
            },
          },
          {
            kind: 'img',
            src: '/work/group-decision-result.webp',
            size: [560, 714],
            maxWidth: 560,
            alt: { en: 'The final screen: Player B is the Decision Maker, with the vote tallies of both rounds', de: 'Der Endbildschirm: Player B trifft die Entscheidung, mit den Stimmen beider Runden' },
            caption: { en: 'The final screen names the Decision Maker and shows the tallies of both rounds.', de: 'Der Endbildschirm nennt, wer die Entscheidung trifft, und zeigt die Stimmen beider Runden.' },
          },
        ],
      },
      {
        heading: { en: 'How it was built', de: 'Wie es gebaut wurde' },
        blocks: [
          {
            kind: 'p',
            text: {
              en: 'With Claude Code, in ten vertical slices from a written plan, each with its own checks. A blind-condition checklist I wrote as a Claude Code skill ran after every slice that touched payloads, agents, the lobby or the UI, and every prompt was logged automatically by a hook.',
              de: 'Mit Claude Code, in zehn vertikalen Abschnitten nach einem schriftlichen Plan, jeder mit eigenen Prüfungen. Eine Checkliste zur Blindbedingung, die ich als Claude-Code-Skill geschrieben habe, lief nach jedem Abschnitt, der Nachrichten, Agenten, den Warteraum oder die Oberfläche betraf, und jeder Prompt wurde automatisch über einen Hook protokolliert.',
            },
          },
        ],
      },
      {
        heading: { en: 'Limits', de: 'Grenzen' },
        blocks: [
          {
            kind: 'list',
            items: [
              { en: 'Live sessions are in memory in one process, so a server restart ends them.', de: 'Laufende Sitzungen liegen im Speicher eines Prozesses, ein Neustart des Servers beendet sie also.' },
              { en: 'No authentication or rate limits: anyone with the URL can join.', de: 'Keine Authentifizierung und keine Rate-Limits: Jeder mit der URL kann beitreten.' },
              { en: 'The scripted fallback is much less convincing than an LLM agent.', de: 'Der geskriptete Fallback ist deutlich weniger überzeugend als ein LLM-Agent.' },
              { en: 'The strong visual style suits a demo, but could itself influence behaviour in a real study; a plain, neutral theme would be better there.', de: 'Der auffällige Stil passt zu einer Demo, könnte in einer echten Studie aber selbst das Verhalten beeinflussen; dort wäre ein schlichtes, neutrales Design besser.' },
            ],
          },
        ],
      },
    ],
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find(c => c.slug === slug);
