export const quiz = {
  "id": "german-grade-8-2027-01-005-error-focus",
  "version": 1,
  "shuffleQuestions": false,
  "language": "de",
  "title": "Fehlertraining: Partizipgruppen, Kommas, nachdem & Kasus",
  "subtitle": "12 gezielte Aufgaben (3 Multiple Choice, 3 Lückentexte, 1 Satzglieder-Aufgabe, 5 freie Schreibaufgaben) ausschließlich zu bisherigen Grammatik- und Aufgabenfehlern (ohne Tippfehler).",
  "label": "Deutsch · Klasse 8 · Übung 5",
  "questions": [
    {
      "id": "ger2701-005-mcq-v2-after-fronted-participle",
      "type": "mcq",
      "topic": "Satzbau nach vorangestellter Partizipgruppe",
      "skills": [
        "participle.from-main-clauses",
        "participle.commas"
      ],
      "prompt": "Füge ausdrücklich den ZWEITEN Satz als vorangestellte Partizip-I-Gruppe in den ersten Satz ein: „Hanna saß auf der Bank. Dabei hörte sie ein Hörbuch.“ Welche Lösung ist grammatisch richtig?",
      "options": [
        {
          "id": "a",
          "text": "„Ein Hörbuch hörend(,) saß Hanna auf der Bank.“"
        },
        {
          "id": "b",
          "text": "„Ein Hörbuch hörend, Hanna saß auf der Bank.“"
        },
        {
          "id": "c",
          "text": "„Auf der Bank sitzend(,) hörte Hanna ein Hörbuch.“"
        },
        {
          "id": "d",
          "text": "„Ein Hörbuch gehört(,) saß Hanna auf der Bank.“"
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Die vorangestellte Partizip-I-Gruppe steht im Vorfeld. Deshalb muss das gebeugte Verb des Hauptsatzes direkt nach dem (möglichen) Komma an zweiter Stelle stehen: „Ein Hörbuch hörend(,) saß Hanna …“. Außerdem wird ausdrücklich der zweite Satz („Dabei …“) umgeformt."
    },
    {
      "id": "ger2701-005-mcq-embedded-passive-direction",
      "type": "mcq",
      "topic": "Passiven zweiten Satz als Einschub einfügen",
      "skills": [
        "participle.from-main-clauses",
        "participle.commas"
      ],
      "prompt": "Füge ausdrücklich den ZWEITEN Satz als eingeschobene Partizip-II-Gruppe direkt nach „Pakete“ ein: „Die Pakete standen neben der Tür. Sie waren schon früh geliefert worden.“ Welche Lösung ist genau richtig?",
      "options": [
        {
          "id": "a",
          "text": "„Die Pakete, schon früh geliefert, standen neben der Tür.“"
        },
        {
          "id": "b",
          "text": "„Die neben der Tür gestanden Pakete waren schon früh geliefert worden.“"
        },
        {
          "id": "c",
          "text": "„Die Pakete, schon früh geliefert standen neben der Tür.“"
        },
        {
          "id": "d",
          "text": "„Die Pakete, schon früh liefernd, standen neben der Tür.“"
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Der erste Satz bleibt der Hauptsatz („Die Pakete … standen neben der Tür.“). Vom zweiten Satz fallen Pronomen („Sie“) und Passiv-Hilfsverben („waren … worden“) weg; die Partizip-II-Gruppe „schon früh geliefert“ steht zwischen zwei Pflichtkommas direkt hinter „Pakete“."
    },
    {
      "id": "ger2701-005-mcq-exact-comma-justifications",
      "type": "mcq",
      "topic": "Präzise Komma-Begründungen formulieren",
      "skills": [
        "participle.comma-justification",
        "participle.optional-vs-mandatory"
      ],
      "prompt": "Welche Begründungen für Pflichtkommas sind fachsprachlich genau und vollständig (wie in der Klassenarbeit verlangt)?",
      "options": [
        {
          "id": "a",
          "text": "„Die Kommas sind Pflicht, weil die eingeschobene Partizipgruppe das Nomen ‚Fahrrad‘ näher erläutert.“"
        },
        {
          "id": "b",
          "text": "„Das Komma ist Pflicht, weil das hinweisende Wort ‚so‘ auf die Partizipgruppe verweist.“"
        },
        {
          "id": "c",
          "text": "„Weil die Partizipgruppe in der Mitte steht.“"
        },
        {
          "id": "d",
          "text": "„Hinweiswort ‚so‘.“"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "Eine vollständige Begründung benennt die grammatische Funktion im ganzen Satz: Die eingeschobene Partizipgruppe erläutert das Nomen näher, oder das hinweisende Wort „so“ verweist auf die Partizipgruppe. „In der Mitte steht“ ist zu ungenau, „Hinweiswort ‚so‘“ ist kein vollständiger Satz."
    },
    {
      "id": "ger2701-005-cloze-comma-rule-templates",
      "type": "cloze",
      "topic": "Regelformeln für Pflicht- und mögliche Kommas",
      "skills": [
        "participle.comma-justification",
        "participle.optional-vs-mandatory"
      ],
      "prompt": "Ergänze das Zeichen für mögliche Kommas in Klammern (Lücke 1) sowie die passenden Verben in den Regelformeln (Lücke 2: „erläutert“, Lücke 3: „verweist“).",
      "sentence": "Ein mögliches Komma kennzeichnet man mit {{blank}}. Eine eingeschobene Partizipgruppe steht zwischen zwei Pflichtkommas, weil sie das Nomen näher {{blank}}. Steht nach der Partizipgruppe „so“, ist das Komma Pflicht, weil das hinweisende Wort „so“ auf die Partizipgruppe {{blank}}.",
      "blanks": [
        [
          "(,)"
        ],
        [
          "erläutert",
          "beschreibt"
        ],
        [
          "verweist"
        ]
      ]
    },
    {
      "id": "ger2701-005-cloze-nachdem-vorzeitigkeit",
      "type": "cloze",
      "topic": "Vorzeitigkeit bei „nachdem“",
      "skills": [
        "adverbial.temporal-vorzeitigkeit",
        "grammar.tense-consistency"
      ],
      "prompt": "Ergänze bei beiden Temporalsätzen mit „nachdem“ die vorzeitige Verbform (Lücke 1: Perfekt von „ankommen“ bei Präsens im Hauptsatz; Lücke 2: Plusquamperfekt von „enden“ bei Präteritum im Hauptsatz).",
      "sentence": "Nachdem der Zug endlich {{blank}}, steigen alle Fahrgäste aus. Nachdem die Generalprobe {{blank}}, baute die Crew die Scheinwerfer ab.",
      "blanks": [
        [
          "angekommen ist"
        ],
        [
          "geendet hatte"
        ]
      ]
    },
    {
      "id": "ger2701-005-cloze-case-and-genitive",
      "type": "cloze",
      "topic": "Akkusativ/Dativ im Relativsatz & schwache Genitivendung",
      "skills": [
        "relative.identify-pronoun-and-preposition",
        "adverbial.clause-to-phrase"
      ],
      "prompt": "Ergänze Präposition + Relativpronomen (Lücken 1 und 2; achte auf „Wohin?“ = Akkusativ vs. „Wo?“ = Dativ) sowie das gebeugte Adjektiv im Genitiv nach „des“ (Lücke 3: „stark“, Lücke 4: „heftig“).",
      "sentence": "1) Die Mappe, {{blank}} ich den Zettel steckte, lag auf dem Pult. 2) Das Regal, {{blank}} der Ordner steht, ist sehr hoch. 3) Trotz des {{blank}} Windes fuhren die Fähren. 4) Wegen des {{blank}} Regens fiel das Turnier aus.",
      "blanks": [
        [
          "in die"
        ],
        [
          "in dem"
        ],
        [
          "starken"
        ],
        [
          "heftigen"
        ]
      ]
    },
    {
      "id": "ger2701-005-sp-embedded-participle-structure",
      "type": "sentence-parts",
      "topic": "Eingeschobene Partizip-II-Gruppe erkennen",
      "skills": [
        "participle.boundaries",
        "participle.commas",
        "grammar.separable-verb-bracket"
      ],
      "prompt": "Markiere das Bezugswort (nur das einzelne Nomen ohne Artikel), die eingeschobene Partizipgruppe und das vollständige (zweiteilige) Prädikat.",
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
          "Zettel,",
          0
        ],
        [
          "sorgfältig nach Farben sortiert,",
          1
        ],
        [
          "räumte",
          2
        ],
        [
          "Mia sofort",
          null
        ],
        [
          "ein.",
          2
        ]
      ]
    },
    {
      "id": "ger2701-005-frq-3a-notation-and-justifications",
      "type": "frq",
      "topic": "Kommasetzung (,) vs. Pflichtkommas & vollständige Begründungen",
      "skills": [
        "participle.optional-vs-mandatory",
        "participle.comma-justification",
        "participle.commas"
      ],
      "prompt": "Schreibe alle vier Sätze ab: Setze Pflichtkommas eindeutig und mögliche Kommas unbedingt in Klammern (,). Bestimme jeweils „Partizip I“ oder „Partizip II“ und begründe jedes Pflichtkomma in einem vollständigen Satz (nicht nur als Stichwort!).\n\na) Leise vor sich hin summend deckte Ben den Tisch.\nb) Die Stühle frisch lackiert standen noch im Hof.\nc) Völlig erschöpft vom langen Lauf so legte Mara sich aufs Sofa.\nd) Finn den schweren Rucksack fest umklammernd rannte zur Haltestelle."
    },
    {
      "id": "ger2701-005-frq-3b-fronted-participle-v2",
      "type": "frq",
      "topic": "Zweiten Satz als vorangestellte Partizip-I-Gruppe (Verb-Zweit!)",
      "skills": [
        "participle.from-main-clauses",
        "participle.commas"
      ],
      "prompt": "Füge jeweils ausdrücklich den ZWEITEN Satz als vorangestellte Partizip-I-Gruppe in den ersten Satz ein. Setze das mögliche Komma in Klammern (,), behalte das Tempus (Präteritum) bei und stelle das gebeugte Verb direkt hinter das Komma!\n\na) Paul stand an der Reling. Dabei fotografierte er die Küste.\nb) Nele lief durch die Halle. Dabei suchte sie ihren Koffer."
    },
    {
      "id": "ger2701-005-frq-3c-embedded-passive-participle",
      "type": "frq",
      "topic": "Passiven zweiten Satz als eingeschobene Partizip-II-Gruppe",
      "skills": [
        "participle.from-main-clauses",
        "participle.commas"
      ],
      "prompt": "Füge jeweils ausdrücklich den ZWEITEN Satz als eingeschobene Partizip-II-Gruppe direkt nach dem genannten Nomen ein. Der erste Satz bleibt dein Hauptsatz! Lasse Pronomen („Sie“) und Passiv-Hilfsverben („waren … worden“) weg und setze zwei Pflichtkommas.\n\na) (direkt nach „Tafeln“): Die Tafeln hingen im Foyer. Sie waren erst gestern gestrichen worden.\nb) (direkt nach „Hefte“): Die Hefte lagen auf dem Lehrerpult. Sie waren sorgfältig korrigiert worden."
    },
    {
      "id": "ger2701-005-frq-nachdem-vorzeitigkeit-and-bracket",
      "type": "frq",
      "topic": "„nachdem“ + Plusquamperfekt & trennbares Verb",
      "skills": [
        "adverbial.temporal-vorzeitigkeit",
        "grammar.tense-consistency",
        "grammar.separable-verb-bracket"
      ],
      "prompt": "Verbinde beide Satzpaare jeweils zu einem Satzgefüge mit „nachdem“ und nenne die genaue Nebensatzart. Achte auf die Vorzeitigkeit (Plusquamperfekt im „nachdem“-Satz!) und auf die Satzklammer bei trennbaren Verben im Hauptsatz.\n\na) Der Regen hörte auf. Danach bauten die Helfer die Zelte ab.\nb) Die Gäste verließen den Raum. Direkt danach räumte der Hausmeister die Stühle auf."
    },
    {
      "id": "ger2701-005-frq-clause-phrase-genitive-and-bei",
      "type": "frq",
      "topic": "Adverbialsatz ↔ Wortgruppe (Genitiv-Endung & „Bei“-Satz)",
      "skills": [
        "adverbial.clause-to-phrase",
        "adverbial.phrase-to-clause",
        "adverbial.question-probe",
        "grammar.tense-consistency"
      ],
      "prompt": "a) Ersetze den Adverbialsatz durch eine bedeutungsäquivalente Wortgruppe ohne Nebensatz und ohne Komma. Achte auf die richtige Adjektivendung im Genitiv nach „des“!\nObwohl der Nebel dicht war, landete das Flugzeug pünktlich.\n\nb) Forme die Wortgruppe am Satzanfang tempusgerecht in einen Adverbialsatz mit Vollverb um. Nenne die genaue Nebensatzart und formuliere die vollständige Frageprobe.\nBei starkem Frost bleibt der Teich gesperrt."
    }
  ],
  "testId": "german-grade-8-2027-01",
  "canonicalPath": "./tests/german-grade-8-2027-01/005-error-focus/"
};
