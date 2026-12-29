export const quiz = {
  "id": "german-grade-8-2027-01-003-participles-and-sentence-parts",
  "version": 1,
  "language": "de",
  "title": "Partizipgruppen, Kommaregeln und Satzglieder",
  "subtitle": "15 gemischte Übungen (4 Multiple Choice, 3 Lückentexte, 4 interaktive Satzglieder-Aufgaben, 4 freie Aufgaben): Partizip I und II, Pflichtkommas vs. mögliches Komma, Umformungen sowie gezielte Wiederholung zu Adversativsatz, Relativsatz und Satzklammer.",
  "label": "Deutsch · Klasse 8 · Übung 3",
  "questions": [
    {
      "id": "ger2701-003-mcq-comma-decision",
      "type": "mcq",
      "topic": "Pflichtkommas bei Partizipgruppen",
      "skills": [
        "participle.commas",
        "participle.optional-vs-mandatory"
      ],
      "prompt": "Bei welchen der folgenden Sätze sind die Kommas um die Partizipgruppe Pflicht (Pflichtkommas)?",
      "options": [
        {
          "id": "a",
          "text": "„Die Urkunde erst gestern gedruckt hing schon im Flur.“"
        },
        {
          "id": "b",
          "text": "„In einen dicken Schal gehüllt so wartete Ben am Bahnhof.“"
        },
        {
          "id": "c",
          "text": "„Laut vor sich hin pfeifend lief Mia über den Schulhof.“"
        },
        {
          "id": "d",
          "text": "„Die sorgfältig verpackten Pakete kamen unbeschädigt an.“"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Pflichtkommas stehen (a) bei einer eingeschobenen Erläuterung zum Nomen („Die Urkunde, erst gestern gedruckt, hing …“) und (b) wenn ein hinweisendes Wort wie „so“ die Partizipgruppe wieder aufnimmt („…, so wartete Ben …“). In (c) ist das Komma nur möglich (,). In (d) steht die Partizipgruppe als Attribut vor dem Nomen – ohne Komma."
    },
    {
      "id": "ger2701-003-mcq-tense-match-relativsatz",
      "type": "mcq",
      "topic": "Partizipgruppe → Relativsatz (Tempus)",
      "skills": [
        "participle.to-relative-clause",
        "grammar.tense-consistency"
      ],
      "prompt": "Forme die vorangestellte Partizipgruppe tempusgerecht in einen Relativsatz um: „Der vor dem Tor wartende Bus fuhr endlich los.“ Welche Variante ist richtig?",
      "options": [
        {
          "id": "a",
          "text": "„Der Bus, der vor dem Tor wartete, fuhr endlich los.“"
        },
        {
          "id": "b",
          "text": "„Der Bus, der vor dem Tor wartet, fuhr endlich los.“"
        },
        {
          "id": "c",
          "text": "„Der Bus der vor dem Tor wartete fuhr endlich los.“"
        },
        {
          "id": "d",
          "text": "„Der Bus, vor dem Tor wartend, fuhr endlich los.“"
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Der Hauptsatz steht im Präteritum („fuhr … los“), daher muss auch das gebeugte Verb im Relativsatz im Präteritum stehen („wartete“, nicht „wartet“). Zudem wird der eingeschobene Relativsatz durch paarige Kommas abgetrennt."
    },
    {
      "id": "ger2701-003-mcq-participle-ii-passive-rewrite",
      "type": "mcq",
      "topic": "Relativsatz → Partizipgruppe vor dem Nomen",
      "skills": [
        "participle.from-relative-clause",
        "participle.commas"
      ],
      "prompt": "Forme den Relativsatz in eine vorangestellte Partizipgruppe vor dem Nomen um: „Die Bücher, die im Keller gelagert wurden, rochen muffig.“",
      "options": [
        {
          "id": "a",
          "text": "„Die im Keller gelagerten Bücher rochen muffig.“"
        },
        {
          "id": "b",
          "text": "„Die, im Keller gelagerten, Bücher rochen muffig.“"
        },
        {
          "id": "c",
          "text": "„Die im Keller lagernden Bücher rochen muffig.“"
        },
        {
          "id": "d",
          "text": "„Die Bücher, die im Keller lagerten, rochen muffig.“"
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Bei der Passivbedeutung („gelagert wurden“) wird das Partizip II („gelagerten“) verwendet. Weil die Gruppe direkt zwischen Artikel und Nomen steht, entfällt jedes Komma."
    },
    {
      "id": "ger2701-003-mcq-set002-adversativ-vs-temporal",
      "type": "mcq",
      "topic": "Adversativsatz vs. Temporalsatz",
      "skills": [
        "adverbial.classify-types",
        "adverbial.waehrend-dual-role",
        "adverbial.cause-result-purpose"
      ],
      "prompt": "Bei welchen Sätzen ist die angegebene Adverbialsatzart genau richtig?",
      "options": [
        {
          "id": "a",
          "text": "„Im Juli war der Strand voll, wohingegen er im Oktober fast leer war.“ → Adversativsatz"
        },
        {
          "id": "b",
          "text": "„Die Straße war vereist, sodass der Bus langsamer fuhr.“ → Konsekutivsatz"
        },
        {
          "id": "c",
          "text": "„Am Samstag spielte unser Team früh, wohingegen es am Sonntag erst abends antrat.“ → Temporalsatz"
        },
        {
          "id": "d",
          "text": "„Während es im Tal regnete, schien auf dem Gipfel die Sonne.“ → Temporalsatz"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "„wohingegen“ und das gegensätzliche „während“ leiten immer einen Adversativsatz ein (Was passiert im Gegensatz dazu?) – auch wenn Zeitangaben wie „Samstag/Sonntag“ oder „Juli/Oktober“ vorkommen. „sodass“ leitet einen Konsekutivsatz (Folge) ein."
    },
    {
      "id": "ger2701-003-cloze-participle-formation",
      "type": "cloze",
      "topic": "Partizip I und Partizip II bilden",
      "skills": [
        "participle.form-i-and-ii"
      ],
      "prompt": "Bilde die passende Partizipform (1: Partizip I von „summen“; 2: Partizip II von „blenden“; 3: gebeugtes Partizip II von „verpacken“ vor dem Nomen).",
      "sentence": "Leise vor sich hin {{blank}}, ging Lena weiter. Von der Sonne {{blank}}, griff Tom zur Brille. Die sorgfältig {{blank}} Kisten kamen sicher an.",
      "blanks": [
        [
          "summend"
        ],
        [
          "geblendet"
        ],
        [
          "verpackten"
        ]
      ]
    },
    {
      "id": "ger2701-003-cloze-comma-rule-justification",
      "type": "cloze",
      "topic": "Pflichtkommas begründen",
      "skills": [
        "participle.comma-justification"
      ],
      "prompt": "Vervollständige die beiden Begründungen für die Pflichtkommas.",
      "sentence": "In „Die Vitrine, erst am Morgen gereinigt, glänzte im Licht.“ sind die Kommas Pflicht, weil die eingeschobene Partizipgruppe das Nomen {{blank}} näher erläutert. In „Fest in eine Decke gewickelt, so saß Noah auf der Bank.“ ist das Komma Pflicht, weil das hinweisende Wort {{blank}} auf die Partizipgruppe verweist.",
      "blanks": [
        [
          "Vitrine"
        ],
        [
          "so"
        ]
      ]
    },
    {
      "id": "ger2701-003-cloze-set002-transforms-and-umlaut",
      "type": "cloze",
      "topic": "Umformungen, Umlaut und Relativpronomen",
      "skills": [
        "adverbial.clause-to-phrase",
        "adverbial.phrase-to-clause",
        "relative.identify-pronoun-and-preposition"
      ],
      "prompt": "Ergänze die fehlenden Wörter (achte auf Genitiv, starke Verbformen mit Umlaut sowie Präposition + Relativpronomen).",
      "sentence": "Obwohl die Sonne schien, blieb es kühl. → Trotz des {{blank}} blieb es kühl. Bei starkem Frost fällt das Spiel aus. → Wenn es stark {{blank}}, {{blank}} das Spiel aus. Das ist die Fähre, {{blank}} wir lange warteten.",
      "blanks": [
        [
          "Sonnenscheins"
        ],
        [
          "friert"
        ],
        [
          "fällt"
        ],
        [
          "auf die"
        ]
      ]
    },
    {
      "id": "ger2701-003-sp-embedded-participle-3a",
      "type": "sentence-parts",
      "topic": "Eingeschobene Partizipgruppe markieren",
      "skills": [
        "participle.boundaries",
        "participle.commas"
      ],
      "prompt": "Markiere das Bezugswort, die eingeschobene Partizipgruppe (mit allen dazugehörigen Wörtern) und das Prädikat.",
      "mode": "free",
      "labels": [
        "Bezugswort",
        "Partizipgruppe",
        "Prädikat"
      ],
      "chunks": [
        [
          "Die Vitrine,",
          0
        ],
        [
          "erst am Morgen gereinigt,",
          1
        ],
        [
          "glänzte",
          2
        ],
        [
          "im Licht.",
          null
        ]
      ]
    },
    {
      "id": "ger2701-003-sp-resumptive-so-3a",
      "type": "sentence-parts",
      "topic": "Partizipgruppe und Signalwort „so“",
      "skills": [
        "participle.boundaries",
        "participle.optional-vs-mandatory"
      ],
      "prompt": "Markiere die ganze Partizipgruppe, das hinweisende Wort und das Subjekt des Hauptsatzes.",
      "mode": "free",
      "labels": [
        "Partizipgruppe",
        "Hinweisendes Wort",
        "Subjekt"
      ],
      "chunks": [
        [
          "Fest in eine Decke gewickelt,",
          0
        ],
        [
          "so",
          1
        ],
        [
          "saß",
          null
        ],
        [
          "Noah",
          2
        ],
        [
          "auf der Bank.",
          null
        ]
      ]
    },
    {
      "id": "ger2701-003-sp-prenominal-and-split-verb",
      "type": "sentence-parts",
      "topic": "Vorangestellte Partizipgruppe und Satzklammer",
      "skills": [
        "participle.boundaries",
        "grammar.separable-verb-bracket"
      ],
      "prompt": "Markiere die vorangestellte Partizipgruppe (ohne Artikel), das Bezugswort und das zweiteilige Prädikat (nutze „+ Teil“ für den zweiten Verbteil).",
      "mode": "free",
      "labels": [
        "Partizipgruppe",
        "Bezugswort",
        "Prädikat"
      ],
      "chunks": [
        [
          "Der",
          null
        ],
        [
          "vor dem Tor wartende",
          0
        ],
        [
          "Bus",
          1
        ],
        [
          "fuhr",
          2
        ],
        [
          "endlich",
          null
        ],
        [
          "los.",
          2
        ]
      ]
    },
    {
      "id": "ger2701-003-sp-set002-temporal-split-verb",
      "type": "sentence-parts",
      "topic": "Temporalsatz und getrenntes Verb im Hauptsatz",
      "skills": [
        "adverbial.temporal-vorzeitigkeit",
        "grammar.separable-verb-bracket"
      ],
      "prompt": "Markiere den ganzen Temporalsatz, das Subjekt des Hauptsatzes und das getrennte Prädikat des Hauptsatzes (nutze „+ Teil“).",
      "mode": "free",
      "labels": [
        "Temporalsatz",
        "Subjekt",
        "Prädikat (Hauptsatz)"
      ],
      "chunks": [
        [
          "Nachdem die Probe geendet hatte,",
          0
        ],
        [
          "räumte",
          2
        ],
        [
          "die Gruppe",
          1
        ],
        [
          "den Saal",
          null
        ],
        [
          "auf.",
          2
        ]
      ]
    },
    {
      "id": "ger2701-003-frq-3a-punctuate-and-justify",
      "type": "frq",
      "topic": "Kommas setzen, Partizip I/II bestimmen und begründen",
      "skills": [
        "participle.form-i-and-ii",
        "participle.optional-vs-mandatory",
        "participle.comma-justification"
      ],
      "prompt": "Schreibe die vier Sätze ab: Setze Pflichtkommas eindeutig und mögliche Kommas in Klammern (,). Bestimme jeweils Partizip I oder Partizip II und begründe alle Pflichtkommas in vollständigen Sätzen.\n\na) Laut vor sich hin singend räumte Clara ihr Zimmer auf.\nb) Die Briefe erst gestern abgestempelt lagen noch im Korb.\nc) Von der Kälte durchfroren so trank Emil heißen Tee.\nd) Maja die schwere Tasche über der Schulter tragend betrat die Halle."
    },
    {
      "id": "ger2701-003-frq-3b-3c-join-with-participle",
      "type": "frq",
      "topic": "Hauptsätze mit Partizipgruppen verbinden",
      "skills": [
        "participle.from-main-clauses",
        "participle.commas",
        "grammar.tense-consistency"
      ],
      "prompt": "Verbinde jeweils die beiden Hauptsätze mithilfe einer Partizipgruppe. Achte auf die Kommasetzung und behalte das Tempus des Hauptsatzes bei.\n\na) Als vorangestellte Partizip-I-Gruppe: Noor saß am Fenster. Dabei skizzierte sie den Bahnhof.\nb) Als eingeschobene Partizip-II-Gruppe nach „Fotos“: Die Fotos hingen schon an der Wand. Sie waren am Morgen aufgehängt worden."
    },
    {
      "id": "ger2701-003-frq-3b-3c-relative-and-prenominal",
      "type": "frq",
      "topic": "Relativsatz ↔ vorangestellte Partizipgruppe",
      "skills": [
        "participle.from-relative-clause",
        "participle.to-relative-clause",
        "grammar.tense-consistency"
      ],
      "prompt": "Forme die Sätze wie angegeben um. Achte genau auf das Tempus (Präteritum) und die Kommasetzung!\n\na) Relativsatz → vorangestellte Partizipgruppe vor dem Nomen: Die Kisten, die sorgfältig beschriftet wurden, standen im Flur.\nb) Vorangestellte Partizipgruppe → Relativsatz: Die noch am Bahnsteig stehenden Fahrgäste winkten dem Zug hinterher."
    },
    {
      "id": "ger2701-003-frq-set002-check",
      "type": "frq",
      "topic": "Sicherheitscheck zu Übung 2",
      "skills": [
        "adverbial.classify-types",
        "adverbial.clause-to-phrase",
        "relative.identify-pronoun-and-preposition"
      ],
      "prompt": "Kurzer Sicherheitscheck zu Übung 2 – beantworte alle Teilaufgaben vollständig (Satzart, Kommas, Punkt am Satzende, Rechtschreibung):\n\na) Schreibe den Satz mit Komma ab und benenne die genaue Nebensatzart: „Am Montag war das Museum leer wohingegen es am Sonntag voll war.“\nb) Forme zu einer Wortgruppe ohne Komma um: „Obwohl es stark schneite, fuhr der Zug pünktlich ab.“\nc) Schreibe den Satz mit Kommas ab und nenne Nebensatzart, Bezugswort, Präposition und Relativpronomen: „Der Raum in dem das Modell steht ist im ersten Stock.“"
    }
  ],
  "testId": "german-grade-8-2027-01",
  "canonicalPath": "./tests/german-grade-8-2027-01/003-participles-and-sentence-parts/"
};
