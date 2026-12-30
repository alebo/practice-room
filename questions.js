export const quiz = {
  "id": "german-grade-8-2027-01-004-mock-classwork",
  "version": 1,
  "shuffleQuestions": false,
  "language": "de",
  "title": "Probe-Klassenarbeit: Nebensätze, Adverbialsätze und Partizipgruppen",
  "subtitle": "14 Prüfungsaufgaben (3 Multiple Choice, 2 Lückentexte, 3 Satzglieder-Aufgaben, 6 freie Schreibaufgaben) in fester Reihenfolge zur gezielten Generalprobe für die 2. Klassenarbeit.",
  "label": "Deutsch · Klasse 8 · Übung 4",
  "questions": [
    {
      "id": "ger2701-004-mcq-mandatory-vs-optional-commas",
      "type": "mcq",
      "topic": "Pflichtkommas vs. mögliches Komma",
      "skills": [
        "participle.commas",
        "participle.optional-vs-mandatory"
      ],
      "prompt": "Bei welchen der folgenden Sätze sind die Kommas um die Partizipgruppe Pflicht (Pflichtkommas)?",
      "options": [
        {
          "id": "a",
          "text": "„Das Heft erst am Abend beschriftet lag auf dem Pult.“"
        },
        {
          "id": "b",
          "text": "„Völlig durchnässt vom Platzregen so erreichte Tim den Bahnhof.“"
        },
        {
          "id": "c",
          "text": "„Fröhlich vor sich hin pfeifend räumte Pia die Küche auf.“"
        },
        {
          "id": "d",
          "text": "„Die frisch gestrichenen Bänke trockneten in der Sonne.“"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Pflichtkommas stehen (a) bei einer eingeschobenen Erläuterung nach einem Nomen („Das Heft, erst am Abend beschriftet, lag …“) und (b) wenn das hinweisende Wort „so“ auf die Partizipgruppe verweist. In (c) ist das Komma nur möglich (,). In (d) steht die Gruppe zwischen Artikel und Nomen – ohne Komma."
    },
    {
      "id": "ger2701-004-mcq-embedded-passive-reduction",
      "type": "mcq",
      "topic": "Passivsatz als eingeschobene Partizip-II-Gruppe",
      "skills": [
        "participle.from-main-clauses",
        "participle.commas"
      ],
      "prompt": "Füge den zweiten Satz als eingeschobene Partizip-II-Gruppe nach „Plakate“ ein: „Die Plakate hingen im Flur. Sie waren am Vortag gedruckt worden.“ Welche Lösung ist genau richtig?",
      "options": [
        {
          "id": "a",
          "text": "„Die Plakate, am Vortag gedruckt, hingen im Flur.“"
        },
        {
          "id": "b",
          "text": "„Die Plakate, am Vortag gedruckt hingen im Flur.“"
        },
        {
          "id": "c",
          "text": "„Die Plakate, am Vortag druckend, hingen im Flur.“"
        },
        {
          "id": "d",
          "text": "„Die Plakate, sie waren am Vortag gedruckt worden, hingen im Flur.“"
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Pronomen („Sie“) und Passiv-Hilfsverben („waren … worden“) fallen weg. Die verbleibende Partizip-II-Gruppe („am Vortag gedruckt“) steht als eingeschobene Erläuterung zwischen zwei Pflichtkommas direkt hinter „Die Plakate“."
    },
    {
      "id": "ger2701-004-mcq-all-adverbial-types",
      "type": "mcq",
      "topic": "Adverbialsatzarten sicher unterscheiden",
      "skills": [
        "adverbial.classify-types",
        "adverbial.question-probe",
        "adverbial.waehrend-dual-role"
      ],
      "prompt": "Bei welchen der folgenden Sätze stimmen Nebensatzart und Frageprobe genau?",
      "options": [
        {
          "id": "a",
          "text": "„Die Gruppe blieb, wo sie vor dem Wind geschützt war.“ → Lokalsatz (Wo …?)"
        },
        {
          "id": "b",
          "text": "„Während Jonas früh aufsteht, schläft seine Schwester gern lange.“ → Adversativsatz (Was passiert im Gegensatz zu …?)"
        },
        {
          "id": "c",
          "text": "„Obwohl der Eintritt teuer war, besuchten wir die Ausstellung.“ → Konsekutivsatz (Mit welcher Folge …?)"
        },
        {
          "id": "d",
          "text": "„Ella stellte den Wecker, damit sie den Bus nicht verpasste.“ → Kausalsatz (Warum …?)"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "„wo“ bildet hier einen Lokalsatz (Ort) und das gegensätzliche „während“ einen Adversativsatz (Gegenüberstellung). „Obwohl“ wäre ein Konzessivsatz (Trotz welcher Umstände?) und „damit“ ein Finalsatz (Wozu / Mit welcher Absicht?)."
    },
    {
      "id": "ger2701-004-cloze-participle-ii-and-spelling",
      "type": "cloze",
      "topic": "Fachbegriff und Partizip-II-Verkürzung",
      "skills": [
        "participle.form-i-and-ii",
        "participle.from-main-clauses"
      ],
      "prompt": "Ergänze die Fachschreibweise (1: Wort „Partizip“, 2: römische Ziffer für Partizip Perfekt) und die verkürzte Partizip-II-Form (3).",
      "sentence": "Im Fachbegriff schreibt man {{blank}} mit zwei „i“ und nutzt römische Ziffern (z. B. Partizip {{blank}} für „geöffnet“). Aus „Sie waren im Flur aufgehängt worden.“ wird die eingeschobene Partizipgruppe „im Flur {{blank}}“.",
      "blanks": [
        [
          "Partizip"
        ],
        [
          "II"
        ],
        [
          "aufgehängt"
        ]
      ]
    },
    {
      "id": "ger2701-004-cloze-relativ-and-conjunctions",
      "type": "cloze",
      "topic": "Relativpronomen, Grund, Folge und Ziel",
      "skills": [
        "relative.identify-pronoun-and-preposition",
        "adverbial.cause-result-purpose"
      ],
      "prompt": "Ergänze Präposition + Relativpronomen (Lücke 1) sowie die passende Konjunktion aus „weil“, „sodass“ und „damit“ (Lücken 2–4).",
      "sentence": "Die Tasche, {{blank}} Leo das Heft steckte, war schwer. Er nahm eine Taschenlampe mit, {{blank}} die Gruppe im Wald den Weg sah. Es regnete stark, {{blank}} das Fest ausfiel. Das Fest fiel aus, {{blank}} es stark regnete.",
      "blanks": [
        [
          "in die"
        ],
        [
          "damit"
        ],
        [
          "sodass"
        ],
        [
          "weil"
        ]
      ]
    },
    {
      "id": "ger2701-004-sp-embedded-participle-bare-noun",
      "type": "sentence-parts",
      "topic": "Eingeschobene Partizipgruppe und Bezugswort",
      "skills": [
        "participle.boundaries",
        "participle.commas"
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
          "Urkunde,",
          0
        ],
        [
          "erst gestern unterschrieben,",
          1
        ],
        [
          "hing",
          2
        ],
        [
          "im Flur.",
          null
        ]
      ]
    },
    {
      "id": "ger2701-004-sp-relative-clause-anatomy",
      "type": "sentence-parts",
      "topic": "Relativsatz: Bezugswort, Präposition, Pronomen",
      "skills": [
        "relative.antecedent",
        "relative.identify-pronoun-and-preposition"
      ],
      "prompt": "Markiere das Bezugswort (nur das einzelne Nomen ohne Artikel), die Präposition und das Relativpronomen.",
      "mode": "free",
      "labels": [
        "Bezugswort",
        "Präposition",
        "Relativpronomen"
      ],
      "chunks": [
        [
          "Das",
          null
        ],
        [
          "Zimmer,",
          0
        ],
        [
          "in",
          1
        ],
        [
          "dem",
          2
        ],
        [
          "wir probten, war sehr hell.",
          null
        ]
      ]
    },
    {
      "id": "ger2701-004-sp-subject-clause-and-split-verb",
      "type": "sentence-parts",
      "topic": "Subjektsatz und Satzklammer",
      "skills": [
        "subordinate.identify-subject-and-object-clauses",
        "grammar.separable-verb-bracket"
      ],
      "prompt": "Markiere den ganzen Subjektsatz, das Akkusativobjekt und das zweiteilige Prädikat im Hauptsatz (nutze „+ Teil“).",
      "mode": "free",
      "labels": [
        "Subjektsatz",
        "Akkusativobjekt",
        "Prädikat"
      ],
      "chunks": [
        [
          "Wer am Wettbewerb teilnimmt,",
          0
        ],
        [
          "gibt",
          2
        ],
        [
          "seinen Bogen",
          1
        ],
        [
          "pünktlich",
          null
        ],
        [
          "ab.",
          2
        ]
      ]
    },
    {
      "id": "ger2701-004-frq-1a-1b-clauses-and-probes",
      "type": "frq",
      "topic": "Teil 1 · Nebensätze erkennen und nachweisen",
      "skills": [
        "subordinate.identify-subject-and-object-clauses",
        "subordinate.question-probe",
        "relative.identify-pronoun-and-preposition",
        "punctuation.subordinate-clauses"
      ],
      "prompt": "a) Schreibe die drei Sätze mit allen fehlenden Kommas ab und benenne jeweils die genaue Nebensatzart.\n1. Wer das Rätsel zuerst löst erhält eine Urkunde.\n2. Nina fragt ob der Chor heute noch probt.\n3. Der Hof auf dem die Räder stehen wird abends abgeschlossen.\n\nb) Formuliere für Satz 1 und Satz 2 jeweils die vollständige Frageprobe als ganzen Fragesatz. Nenne für Satz 3 das Bezugswort (nur das Nomen), die Präposition und das Relativpronomen."
    },
    {
      "id": "ger2701-004-frq-2a-2b-adverbial-transforms",
      "type": "frq",
      "topic": "Teil 2 · Wortgruppe ↔ Adverbialsatz",
      "skills": [
        "adverbial.phrase-to-clause",
        "adverbial.clause-to-phrase",
        "adverbial.question-probe",
        "grammar.tense-consistency"
      ],
      "prompt": "a) Forme die Wortgruppe am Satzanfang tempusgerecht in einen Adverbialsatz mit Vollverb um. Nenne die genaue Nebensatzart und formuliere die vollständige Frageprobe.\nWegen des starken Sturms blieb die Fähre im Hafen.\n\nb) Ersetze den Adverbialsatz durch eine bedeutungsäquivalente Wortgruppe ohne Nebensatz und ohne Komma.\nObwohl der Regen zunahm, spielte die Mannschaft weiter."
    },
    {
      "id": "ger2701-004-frq-2c-combine-nachdem",
      "type": "frq",
      "topic": "Teil 2 · Vorzeitigkeit und Satzklammer",
      "skills": [
        "adverbial.temporal-vorzeitigkeit",
        "grammar.separable-verb-bracket",
        "grammar.tense-consistency"
      ],
      "prompt": "Verbinde die beiden Hauptsätze zu einem Satzgefüge mit „nachdem“ und benenne die genaue Nebensatzart. Achte auf Vorzeitigkeit und das trennbare Verb im Hauptsatz!\n\nDie Vorstellung endete. Danach räumte das Team die Bühne ab."
    },
    {
      "id": "ger2701-004-frq-3a-punctuate-and-justify",
      "type": "frq",
      "topic": "Teil 3 · Partizipgruppen: Kommas und Begründung",
      "skills": [
        "participle.form-i-and-ii",
        "participle.optional-vs-mandatory",
        "participle.comma-justification"
      ],
      "prompt": "Schreibe alle vier Sätze ab: Setze Pflichtkommas eindeutig und mögliche Kommas in Klammern (,). Bestimme jeweils „Partizip I“ oder „Partizip II“ (mit römischen Ziffern) und begründe alle Pflichtkommas in vollständigen Sätzen.\n\na) Tief in Gedanken versunken lief Jana durch den Park.\nb) Das Fahrrad erst letzte Woche repariert rollte wieder leise.\nc) Von dem Lärm erschreckt so hielt Max sich die Ohren zu.\nd) Lene den dicken Ordner fest an sich drückend stieg in die Bahn."
    },
    {
      "id": "ger2701-004-frq-3b-3c-join-second-sentence",
      "type": "frq",
      "topic": "Teil 3 · Zweiten Satz als Partizipgruppe einfügen",
      "skills": [
        "participle.from-main-clauses",
        "participle.commas",
        "grammar.tense-consistency"
      ],
      "prompt": "Füge jeweils ausdrücklich den ZWEITEN Satz als Partizipgruppe in den ersten Satz ein. Achte auf Kommasetzung und Tempus.\n\na) Als vorangestellte Partizip-I-Gruppe: Max wartete am Gate. Dabei las er ein Taschenbuch.\nb) Als eingeschobene Partizip-II-Gruppe direkt nach „Karten“: Die Karten lagen auf dem Tisch. Sie waren schon am Abend verteilt worden."
    },
    {
      "id": "ger2701-004-frq-3b-3c-relative-and-prenominal",
      "type": "frq",
      "topic": "Teil 3 · Relativsatz ↔ Partizipgruppe vor dem Nomen",
      "skills": [
        "participle.from-relative-clause",
        "participle.to-relative-clause",
        "grammar.tense-consistency"
      ],
      "prompt": "Forme die Sätze wie angegeben um. Achte genau auf das Tempus (Präteritum) und die Kommasetzung!\n\na) Relativsatz → vorangestellte Partizipgruppe vor dem Nomen: Die Briefe, die sauber gestapelt wurden, lagen im Regal.\nb) Vorangestellte Partizipgruppe → Relativsatz: Die am Spielfeldrand jubelnden Fans feierten den Sieg."
    }
  ],
  "testId": "german-grade-8-2027-01",
  "canonicalPath": "./tests/german-grade-8-2027-01/004-mock-classwork/"
};
