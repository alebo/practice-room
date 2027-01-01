export const quiz = {
  "id": "german-grade-8-2027-01-006-participle-i-vs-ii",
  "version": 1,
  "shuffleQuestions": false,
  "language": "de",
  "title": "Partizip I vs. Partizip II: Formen, Kommas & Begründungen",
  "subtitle": "11 gezielte Aufgaben (3 Multiple Choice, 3 Lückentexte, 1 Satzglieder-Aufgabe, 4 freie Schreibaufgaben) rund um Partizip I vs. Partizip II, Kommapflicht vs. (,) und vollständige Begründungen.",
  "label": "Deutsch · Klasse 8 · Übung 6",
  "questions": [
    {
      "id": "ger2701-006-mcq-participle-i-vs-ii-ieren",
      "type": "mcq",
      "topic": "Partizip I vs. Partizip II erkennen (inkl. -iert)",
      "skills": [
        "participle.form-i-and-ii"
      ],
      "prompt": "Welche Zuordnungen von Partizipform und Fachbegriff sind genau richtig? (Achte besonders auf Verben auf „-ieren“ ohne „ge-“!)",
      "options": [
        {
          "id": "a",
          "text": "„frisch lackiert“ → Partizip II (abgeschlossen / passiv)"
        },
        {
          "id": "b",
          "text": "„den Rucksack umklammernd“ → Partizip I (gleichzeitig / aktiv)"
        },
        {
          "id": "c",
          "text": "„sorgfältig sortiert“ → Partizip I (weil kein „ge-“ am Anfang steht)"
        },
        {
          "id": "d",
          "text": "„laut lachend“ → Partizip II (weil es mit „-d“ endet)"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Eselsbrücke: Endung „-d / -nd“ = Partizip I (gleichzeitig, aktiv: umklammernd, lachend). Formen mit „ge-…-t“, „ge-…-en“ oder „-iert“ (ohne „ge-“!) = Partizip II (abgeschlossen, passiv: lackiert, sortiert)."
    },
    {
      "id": "ger2701-006-mcq-active-vs-passive-meaning",
      "type": "mcq",
      "topic": "Partizip I (aktiv) vs. Partizip II (passiv) im Satz",
      "skills": [
        "participle.form-i-and-ii",
        "participle.from-main-clauses"
      ],
      "prompt": "In welchen Sätzen passt die gewählte Partizipform inhaltlich und grammatisch (aktiv/gleichzeitig vs. passiv/abgeschlossen)?",
      "options": [
        {
          "id": "a",
          "text": "„Die laut rufenden Kinder liefen über den Schulhof.“ (Partizip I – sie rufen selbst)"
        },
        {
          "id": "b",
          "text": "„Die schon am Morgen vorbereiteten Tische standen bereit.“ (Partizip II – sie wurden vorbereitet)"
        },
        {
          "id": "c",
          "text": "„Die schon am Morgen vorbereitenden Tische standen bereit.“ (Partizip I)"
        },
        {
          "id": "d",
          "text": "„Von der Kälte frierend, so saß Tom am Ofen.“ (gemeint ist: von der Kälte durchfroren)"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Kinder rufen aktiv und gleichzeitig → Partizip I („rufenden“). Tische wurden vorher vorbereitet (passiv/abgeschlossen) → Partizip II („vorbereiteten“). In (d) wäre „durchfroren“ (Partizip II) richtig, weil die Kälte auf Tom einwirkt."
    },
    {
      "id": "ger2701-006-mcq-three-comma-positions",
      "type": "mcq",
      "topic": "Die drei Kommafälle sicher unterscheiden",
      "skills": [
        "participle.commas",
        "participle.optional-vs-mandatory"
      ],
      "prompt": "Bei welchen Sätzen sind die Kommas um die Partizipgruppe PFLICHT (also kein mögliches Komma (,) und nicht ohne Komma)?",
      "options": [
        {
          "id": "a",
          "text": "„Die Bühne, frisch dekoriert, glänzte im Scheinwerferlicht.“"
        },
        {
          "id": "b",
          "text": "„Von dem langen Weg ermüdet, so tranken wir erst einmal Wasser.“"
        },
        {
          "id": "c",
          "text": "„Die frisch dekorierte Bühne glänzte im Scheinwerferlicht.“"
        },
        {
          "id": "d",
          "text": "„Laut vor sich hin pfeifend(,) räumte Clara ihr Zimmer auf.“"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Pflichtkommas stehen (a) bei einer eingeschobenen Erläuterung zwischen zwei Kommas nach einem Nomen („Die Bühne, …, glänzte …“) und (b) vor dem hinweisenden Wort „so“. In (c) steht die Gruppe zwischen Artikel und Nomen → kein Komma. In (d) steht sie ohne „so“ am Satzanfang → mögliches Komma (,)."
    },
    {
      "id": "ger2701-006-cloze-form-i-vs-ii",
      "type": "cloze",
      "topic": "Partizip I und Partizip II sicher bilden",
      "skills": [
        "participle.form-i-and-ii"
      ],
      "prompt": "Bilde die geforderte Partizipform (1: Partizip I von „winken“; 2: Partizip II von „reparieren“; 3: Partizip I von „umklammern“; 4: Partizip II von „streichen“).",
      "sentence": "1) Ihrem Freund {{blank}}, stieg Mia in den Bus. 2) Das Fahrrad, gestern {{blank}}, fuhr wieder leise. 3) Den Ball fest {{blank}}, lief Noah ins Ziel. 4) Die Tür, erst vor einer Woche {{blank}}, klemmte nicht mehr.",
      "blanks": [
        [
          "winkend"
        ],
        [
          "repariert"
        ],
        [
          "umklammernd"
        ],
        [
          "gestrichen"
        ]
      ]
    },
    {
      "id": "ger2701-006-cloze-roman-numerals-and-comma-type",
      "type": "cloze",
      "topic": "Römische Ziffern (I/II) & Kommaart bestimmen",
      "skills": [
        "participle.form-i-and-ii",
        "participle.optional-vs-mandatory"
      ],
      "prompt": "Ergänze jeweils die römische Ziffer („I“ oder „II“) für die Partizipform (Lücken 1 und 3) sowie „Pflicht“ oder „möglich“ für die Kommaart (Lücken 2 und 4).",
      "sentence": "a) „Die Stühle, frisch lackiert, standen im Hof.“ → Partizip {{blank}}; die beiden Kommas sind {{blank}}.\nb) „Fröhlich summend(,) ging Ben nach Hause.“ → Partizip {{blank}}; das Komma in Klammern (,) ist {{blank}}.",
      "blanks": [
        [
          "II"
        ],
        [
          "Pflicht"
        ],
        [
          "I"
        ],
        [
          "möglich"
        ]
      ]
    },
    {
      "id": "ger2701-006-cloze-exact-justification-verbs",
      "type": "cloze",
      "topic": "Begründungssätze ohne Wortwiederholung",
      "skills": [
        "participle.comma-justification",
        "participle.optional-vs-mandatory"
      ],
      "prompt": "Ergänze die genauen Verben in den beiden Standard-Begründungssätzen (Lücke 1: „erläutert“; Lücke 2: „verweist“ – nicht „hinweist“!).",
      "sentence": "a) Die Kommas sind Pflicht, weil die eingeschobene Partizipgruppe das Nomen „Stühle“ näher {{blank}}.\nb) Das Komma ist Pflicht, weil das hinweisende Wort „so“ auf die Partizipgruppe {{blank}}.",
      "blanks": [
        [
          "erläutert"
        ],
        [
          "verweist"
        ]
      ]
    },
    {
      "id": "ger2701-006-sp-embedded-ieren-participle",
      "type": "sentence-parts",
      "topic": "Eingeschobene Partizip-II-Gruppe (-iert) erkennen",
      "skills": [
        "participle.boundaries",
        "participle.commas",
        "participle.form-i-and-ii"
      ],
      "prompt": "Markiere das Bezugswort (nur das einzelne Nomen ohne Artikel), die eingeschobene Partizipgruppe und das Prädikat.",
      "mode": "free",
      "labels": [
        "Bezugswort",
        "Partizipgruppe",
        "Prädikat"
      ],
      "chunks": [
        [
          "Die",
          null
        ],
        [
          "Halle,",
          0
        ],
        [
          "festlich für das Konzert dekoriert,",
          1
        ],
        [
          "füllte",
          2
        ],
        [
          "sich rasch.",
          null
        ]
      ]
    },
    {
      "id": "ger2701-006-frq-3a-five-sentences",
      "type": "frq",
      "topic": "Partizip I/II, Pflichtkomma vs. (,) & Begründungen",
      "skills": [
        "participle.form-i-and-ii",
        "participle.optional-vs-mandatory",
        "participle.comma-justification",
        "participle.commas"
      ],
      "prompt": "Schreibe alle fünf Sätze ab: Setze Pflichtkommas eindeutig und mögliche Kommas unbedingt in Klammern (,). Bestimme jeweils „Partizip I“ oder „Partizip II“ und begründe jedes Pflichtkomma in einem vollständigen Satz (nutze „erläutert … näher“ bzw. „verweist auf …“).\n\na) Aufmerksam dem Vortrag folgend machte Mia sich Notizen.\nb) Die Fenster frisch poliert glänzten in der Morgensonne.\nc) Von dem Regen überrascht so suchten wir Schutz unter dem Dach.\nd) Jonas den kleinen Welpen vorsichtig tragend betrat die Praxis.\ne) Vom langen Training erschöpft trank Lene ein Glas Wasser."
    },
    {
      "id": "ger2701-006-frq-three-structures-same-verb",
      "type": "frq",
      "topic": "Drei Stellungen: kein Komma, Pflichtkommas, (,)",
      "skills": [
        "participle.form-i-and-ii",
        "participle.optional-vs-mandatory",
        "participle.commas"
      ],
      "prompt": "Schreibe zu jedem Satz die korrekte Zeichensetzung hin, bestimme „Partizip I“ oder „Partizip II“ und gib die Kommaart an („kein Komma“, „Pflichtkommas“ oder „Komma möglich“). Begründe beim Pflichtfall kurz in einem ganzen Satz.\n\na) Die frisch reparierten Fahrräder standen vor dem Tor.\nb) Die Fahrräder frisch repariert standen vor dem Tor.\nc) Mit seinem Fahrrad durch den Park fahrend genoss Tom die Sonne."
    },
    {
      "id": "ger2701-006-frq-build-i-and-ii-from-main-clauses",
      "type": "frq",
      "topic": "Partizip I vs. II aus zwei Hauptsätzen bilden",
      "skills": [
        "participle.form-i-and-ii",
        "participle.from-main-clauses",
        "participle.commas"
      ],
      "prompt": "Füge jeweils ausdrücklich den ZWEITEN Satz als Partizipgruppe in den ersten Satz ein. Gib am Ende an, ob du Partizip I oder Partizip II verwendet hast.\n\na) (vorangestellt, mit (,) und Verb-Zweit!): Jana stand am Fenster. Dabei beobachtete sie den Sturm.\nb) (eingeschoben direkt nach „Karten“, mit zwei Pflichtkommas!): Die Karten lagen in einer Kiste. Sie waren sorgfältig sortiert worden."
    },
    {
      "id": "ger2701-006-frq-spot-and-fix-errors",
      "type": "frq",
      "topic": "Fehlersuche: Partizip I/II, Kommas & Begründungen",
      "skills": [
        "participle.form-i-and-ii",
        "participle.optional-vs-mandatory",
        "participle.comma-justification",
        "participle.commas"
      ],
      "prompt": "In jeder der vier Lösungen steckt mindestens ein Fehler. Schreibe jeweils die korrigierte Version auf (Kommas, Partizip I/II und Begründung)!\n\na) Die Hefte erst gestern kontrolliert(,) lagen auf dem Tisch. – Partizip I – Das Komma ist nicht Pflicht.\nb) Finn, den Ball fest haltend, lief los. – Partizip II – Weil es in der Mitte steht.\nc) Tief in ein Buch vertieft, so vergaß Lea die Zeit. – Partizip II – Das Komma ist Pflicht, weil das hinweisende Wort „so“ auf die Partizipgruppe hinweist.\nd) Laut lachend, Paul rannte über den Hof. – Partizip I"
    }
  ],
  "testId": "german-grade-8-2027-01",
  "canonicalPath": "./tests/german-grade-8-2027-01/006-participle-i-vs-ii/"
};
