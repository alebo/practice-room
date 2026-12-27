export const quiz = {
  "id": "german-grade-8-2027-01-001-subject-and-object-clauses",
  "version": 2,
  "shuffleQuestions": false,
  "language": "de",
  "title": "Subjekt- und Objektsätze am Text untersuchen und umformen",
  "subtitle": "Lies den gemeinsamen Reisebericht über jeder Frage: Prüfe die Sätze auf Subjekt- und Objektsätze, wandle Subjektsätze in Hauptsätze um und formuliere umständliche Nominalgruppen zu Satzgefügen um.",
  "label": "Deutsch · Klasse 8 · Übung 1",
  "passage": {
    "title": "Im Nachtzug: Rätsel um Wagen 4",
    "text": "In Hamburg stiegen wir am Freitagabend in einen Nachtzug nach Basel ein.\n1. Kurz nach der Abfahrt teilte der Zugchef über Lautsprecher mit, dass Wagen 4 leider komplett fehlte.\n2. Warum niemand den fehlenden Wagen schon am Bahnsteig bemerkt hatte, blieb uns allen rätselhaft.\n3. Im Speisewagen erwähnte eine Schaffnerin dann eine kurzfristige Gleisänderung und ein falsches Rangiermanöver.\n4. Die auf ein freies Abteil Hoffenden wurden im engen Gang jedoch enttäuscht.\n5. Später berichtete der Zugchef den Reisenden von einer gründlichen Suche nach dem Schlafwagen.\n6. Offenbar rollte der Wagen, den man versehentlich falsch angekuppelt hatte, gerade Richtung Kopenhagen.\n7. Wann unser Gepäck aus Dänemark zurückkehrt, stand in dieser Nacht noch nicht fest.\n8. Die im kalten Flur Wartenden erhielten gegen Mitternacht heißen Tee und eine Decke.\n9. Am Morgen versprach eine Bahnsprecherin allen Betroffenen die kostenlose Nachsendung der Koffer.\n10. Ob die Bahn auch den vollen Fahrpreis erstattet, erfahren wir erst nächste Woche."
  },
  "questions": [
    {
      "id": "ger2701-001-2c-scan-sentences-1-to-5",
      "type": "mcq",
      "topic": "Text auf Subjekt- und Objektsätze prüfen (2c)",
      "skills": [
        "subordinate.identify-subject-and-object-clauses"
      ],
      "prompt": "Prüfe die Sätze 1 bis 5 des Textes: Welche dieser fünf Sätze enthalten einen Subjektsatz oder einen Objektsatz?",
      "options": [
        {
          "id": "s1",
          "text": "Satz 1"
        },
        {
          "id": "s2",
          "text": "Satz 2"
        },
        {
          "id": "s3",
          "text": "Satz 3"
        },
        {
          "id": "s4",
          "text": "Satz 4"
        },
        {
          "id": "s5",
          "text": "Satz 5"
        }
      ],
      "correct": [
        "s1",
        "s2"
      ],
      "explanation": "Satz 1 enthält einen nachgestellten Objektsatz („…, dass Wagen 4 leider komplett fehlte“) und Satz 2 einen vorangestellten Subjektsatz („Warum niemand den fehlenden Wagen schon am Bahnsteig bemerkt hatte, …“). Die Sätze 3, 4 und 5 besitzen jeweils nur ein einziges gebeugtes Verb („erwähnte“, „wurden“, „berichtete“) und sind einfache Hauptsätze ohne Nebensatz."
    },
    {
      "id": "ger2701-001-2c-exclude-relative-clause-s6",
      "type": "mcq",
      "topic": "Subjekt-/Objektsätze abgrenzen (2c)",
      "skills": [
        "subordinate.identify-subject-and-object-clauses",
        "subordinate.relative-vs-argument-clause"
      ],
      "prompt": "Satz 6 enthält ebenfalls einen eingeschobenen Nebensatz („…, den man versehentlich falsch angekuppelt hatte, …“). Warum gehört dieser Nebensatz weder zu den Subjektsätzen noch zu den Objektsätzen?",
      "options": [
        {
          "id": "a",
          "text": "Weil er kein eigenes Satzglied (Subjekt oder Objekt) des Hauptsatzes bildet, sondern als Relativsatz / Attributsatz das vorausgehende Bezugswort „Wagen“ näher erklärt."
        },
        {
          "id": "b",
          "text": "Weil eingeschobene Nebensätze zwischen zwei Kommas im Deutschen grundsätzlich keine Gliedsätze oder Attributsätze sein können."
        },
        {
          "id": "c",
          "text": "Weil er kein gebeugtes Verb enthält und deshalb eine satzwertige Partizipgruppe ist."
        },
        {
          "id": "d",
          "text": "Weil er den Grund für die Fahrt nach Kopenhagen angibt und daher ein Kausalsatz ist."
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Subjekt des Hauptsatzes in Satz 6 ist bereits „der Wagen“ (Wer oder was rollte Richtung Kopenhagen?). Der mit dem Relativpronomen „den“ eingeleitete Nebensatz erklärt lediglich das Bezugswort „Wagen“ näher und übernimmt damit die Funktion eines Attributs (Relativsatz / Attributsatz)."
    },
    {
      "id": "ger2701-001-2c-fronted-object-clause-s10",
      "type": "mcq",
      "topic": "Nebensatzart mit Frageprobe prüfen (2c)",
      "skills": [
        "subordinate.identify-subject-and-object-clauses",
        "subordinate.question-probe"
      ],
      "prompt": "Prüfe Satz 10 des Textes mithilfe der Frageprobe: Um welche Nebensatzart handelt es sich bei dem vorangestellten Nebensatz („Ob die Bahn auch den vollen Fahrpreis erstattet, …“) und warum?",
      "options": [
        {
          "id": "a",
          "text": "Es ist ein Objektsatz, denn „wir“ ist bereits das Subjekt des Hauptsatzes, und der Nebensatz antwortet auf die Frage: „Wen oder was (bzw. Was) erfahren wir erst nächste Woche?“"
        },
        {
          "id": "b",
          "text": "Es ist ein Subjektsatz, weil jeder Nebensatz, der am Satzanfang vor dem Hauptsatz steht, automatisch die Rolle des Subjekts übernimmt."
        },
        {
          "id": "c",
          "text": "Es ist ein Konditionalsatz, weil das Einleitewort „ob“ eine Bedingung für die Erstattung des Fahrpreises nennt."
        },
        {
          "id": "d",
          "text": "Es ist ein Temporalsatz, weil im Hauptsatz der Zeitpunkt „erst nächste Woche“ genannt wird."
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Die Stellung am Satzanfang entscheidet nicht über die Satzart. Im Hauptsatz „erfahren wir erst nächste Woche“ bildet „wir“ das Subjekt (Wer oder was erfährt es? → wir). Der vorangestellte Nebensatz beantwortet die Objektfrage „Wen oder was / Was erfahren wir erst nächste Woche?“ und ist deshalb ein Objektsatz."
    },
    {
      "id": "ger2701-001-2b-subject-clause-to-main-s7",
      "type": "mcq",
      "topic": "Subjektsatz zum Hauptsatz umformen (2b)",
      "skills": [
        "subordinate.subject-clause-to-noun-phrase"
      ],
      "prompt": "Wandle Satz 7 des Textes zu einem einfachen Hauptsatz (ohne Nebensatz) um, ohne die Bedeutung zu verändern. Welche Variante erfüllt diese Aufgabe?",
      "options": [
        {
          "id": "a",
          "text": "„Der Zeitpunkt für die Rückkehr unseres Gepäcks aus Dänemark stand in dieser Nacht noch nicht fest.“"
        },
        {
          "id": "b",
          "text": "„In dieser Nacht stand noch nicht fest, wann unser Gepäck aus Dänemark zurückkehrt.“"
        },
        {
          "id": "c",
          "text": "„Weil unser Gepäck aus Dänemark zurückkehrt, stand der Zeitpunkt in dieser Nacht noch nicht fest.“"
        },
        {
          "id": "d",
          "text": "„Unser Gepäck kehrte in dieser Nacht pünktlich aus Dänemark zurück.“"
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Nur „Der Zeitpunkt für die Rückkehr unseres Gepäcks aus Dänemark stand in dieser Nacht noch nicht fest.“ kommt ohne Nebensatz und ohne Komma aus (nur ein gebeugtes Verb: „stand“). Die Variante „In dieser Nacht stand noch nicht fest, wann …“ verschiebt den Subjektsatz lediglich ans Satzende und bleibt ein Satzgefüge."
    },
    {
      "id": "ger2701-001-2b-compare-subject-formation",
      "type": "mcq",
      "topic": "Bildung des Subjekts vergleichen (2b)",
      "skills": [
        "subordinate.subject-clause-to-noun-phrase",
        "subordinate.question-probe"
      ],
      "prompt": "Vergleiche Satz 2 (Satzgefüge) und Satz 4 (einfacher Hauptsatz) im Text: Wie wird das Subjekt in beiden Sätzen jeweils gebildet?",
      "options": [
        {
          "id": "a",
          "text": "In beiden Sätzen antwortet das Subjekt auf „Wer oder was …?“: In Satz 2 übernimmt ein ganzer Nebensatz (Subjektsatz mit gebeugtem Verb „hatte“) die Rolle des Subjekts, in Satz 4 eine Nominalgruppe („Die auf ein freies Abteil Hoffenden“) ohne eigenes gebeugtes Verb."
        },
        {
          "id": "b",
          "text": "Nur Satz 4 besitzt ein Subjekt; Satz 2 hat kein Subjekt, weil der erste Teilsatz mit dem Fragewort „Warum“ beginnt."
        },
        {
          "id": "c",
          "text": "In Satz 2 ist „niemand“ das Subjekt des Hauptsatzes „blieb uns allen rätselhaft“, während in Satz 4 „im engen Gang“ das Subjekt bildet."
        },
        {
          "id": "d",
          "text": "Sowohl Satz 2 als auch Satz 4 bilden ihr Subjekt mithilfe eines Nebensatzes; in Satz 4 wurde lediglich das Komma weggelassen."
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "In Satz 2 antwortet der gesamte Nebensatz „Warum niemand den fehlenden Wagen schon am Bahnsteig bemerkt hatte“ auf die Frage „Wer oder was blieb uns allen rätselhaft?“ (Subjektsatz; „niemand“ ist nur das Subjekt innerhalb des Nebensatzes). In Satz 4 antwortet die Nominalgruppe „Die auf ein freies Abteil Hoffenden“ auf „Wer oder was wurde enttäuscht?“."
    },
    {
      "id": "ger2701-001-3a-accusative-to-object-clause-s3",
      "type": "mcq",
      "topic": "Zu Satzgefüge mit Objektsatz umformen (3a)",
      "skills": [
        "subordinate.noun-phrase-to-object-clause"
      ],
      "prompt": "Wandle Satz 3 des Textes in ein Satzgefüge mit einem Objektsatz um (beginnend mit: „Im Speisewagen erwähnte eine Schaffnerin dann, dass …“). Welche Formulierung ist grammatisch und inhaltlich richtig?",
      "options": [
        {
          "id": "a",
          "text": "„Im Speisewagen erwähnte eine Schaffnerin dann, dass sich das Gleis kurzfristig geändert hatte und falsch rangiert worden war.“"
        },
        {
          "id": "b",
          "text": "„Im Speisewagen erwähnte eine Schaffnerin dann, dass sich das Gleis hatte kurzfristig geändert und es war falsch rangiert worden.“"
        },
        {
          "id": "c",
          "text": "„Im Speisewagen erwähnte eine Schaffnerin dann, weil sich das Gleis kurzfristig geändert hatte und falsch rangiert worden war.“"
        },
        {
          "id": "d",
          "text": "„Im Speisewagen erwähnte eine Schaffnerin dann sich das Gleis kurzfristig geändert zu haben.“"
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Die beiden nominalen Akkusativobjekte aus Satz 3 werden in einen mit Komma abgetrennten „dass“-Objektsatz überführt (Frageprobe: „Wen oder was / Was erwähnte eine Schaffnerin dann?“). In beiden Teilen des Nebensatzes stehen die gebeugten Verben („hatte“, „war“) korrekt am Ende."
    },
    {
      "id": "ger2701-001-3b-participle-to-subject-clause-s4",
      "type": "mcq",
      "topic": "Zu Satzgefüge mit Subjektsatz umformen (3b)",
      "skills": [
        "subordinate.noun-phrase-to-subject-clause"
      ],
      "prompt": "Formuliere Satz 4 des Textes mithilfe eines Subjektsatzes mit „Wer …“ in ein Satzgefüge um. Welche Variante ist grammatisch korrekt?",
      "options": [
        {
          "id": "a",
          "text": "„Wer auf ein freies Abteil hoffte, wurde im engen Gang jedoch enttäuscht.“"
        },
        {
          "id": "b",
          "text": "„Wer auf ein freies Abteil hofften, wurden im engen Gang jedoch enttäuscht.“"
        },
        {
          "id": "c",
          "text": "„Wer auf ein freies Abteil hoffte, wurden im engen Gang jedoch enttäuscht.“"
        },
        {
          "id": "d",
          "text": "„Die Fahrgäste, die auf ein freies Abteil hofften, wurden im engen Gang jedoch enttäuscht.“"
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Das verallgemeinernde Pronomen „Wer“ verlangt die 3. Person Singular – sowohl im Subjektsatz („hoffte“) als auch im Hauptsatz („wurde“). Die Variante „Die Fahrgäste, die …“ bildet dagegen einen Relativsatz zum Bezugswort „Fahrgäste“ und keinen Subjektsatz."
    },
    {
      "id": "ger2701-001-3a-3b-style-comparison",
      "type": "mcq",
      "topic": "Wirkung der Umformungen vergleichen (3a/3b)",
      "skills": [
        "subordinate.style-nominal-vs-clause"
      ],
      "prompt": "Vergleiche die Hauptsätze mit dichten Nominalgruppen im Text (Sätze 3, 4, 5, 8 und 9) mit ihrer Umformung in Satzgefüge aus Haupt- und Nebensatz: Welche Beurteilung trifft zu?",
      "options": [
        {
          "id": "a",
          "text": "Nominalgruppen bündeln Informationen kurz in einem einzigen Hauptsatz, wirken bei Häufung aber schnell steif und unpersönlich; Satzgefüge mit Subjekt- und Objektsätzen sind etwas länger, machen Handlungen durch gebeugte Verben aber lebendiger und leichter verständlich."
        },
        {
          "id": "b",
          "text": "Satzgefüge mit Subjekt- und Objektsätzen sind im Deutschen grundsätzlich kürzer als Nominalgruppen, dürfen aber nur in mündlichen Gesprächen verwendet werden."
        },
        {
          "id": "c",
          "text": "Zwischen Nominalgruppen und Satzgefügen besteht weder im Satzbau noch in der Stilwirkung irgendein Unterschied."
        },
        {
          "id": "d",
          "text": "Hauptsätze mit Nominalgruppen sind grammatisch fehlerhaft und müssen in jedem Text durch Nebensätze ersetzt werden."
        }
      ],
      "correct": [
        "a"
      ],
      "explanation": "Beide Bauformen sind grammatisch korrekt und haben eigene Stärken: Nominalgruppen verdichten Informationen platzsparend (etwa in amtlichen Hinweisen), wirken in Erzähl- und Berichtstexten aber oft schwerfällig. Satzgefüge mit Subjekt- und Objektsätzen lösen die Nomen in Verben auf und klingen flüssiger."
    },
    {
      "id": "ger2701-001-frq-2c-prove-with-question-probes",
      "type": "frq",
      "topic": "Sätze mit Frageprobe nachweisen (2c)",
      "skills": [
        "subordinate.identify-subject-and-object-clauses",
        "subordinate.question-probe"
      ],
      "prompt": "Prüfe die Sätze 1, 2, 7 und 9 des Textes:\n\nGib für jeden dieser vier Sätze an, ob er einen Subjektsatz, einen Objektsatz oder gar keinen Nebensatz enthält. Formuliere zu jedem gefundenen Subjekt- oder Objektsatz die passende vollständige Frageprobe als ganzen Fragesatz."
    },
    {
      "id": "ger2701-001-frq-2b-rewrite-and-compare-s2",
      "type": "frq",
      "topic": "Subjektsatz → Hauptsatz & Vergleich (2b)",
      "skills": [
        "subordinate.subject-clause-to-noun-phrase",
        "subordinate.question-probe"
      ],
      "prompt": "Bearbeite Satz 2 des Textes:\n\na) Wandle Satz 2 zu einem einfachen Hauptsatz (ohne Nebensatz) um, ohne die Bedeutung zu verändern.\n\nb) Vergleiche beide Varianten: Formuliere die gemeinsame Frageprobe nach dem Subjekt und erkläre, wie das Subjekt im ursprünglichen Satz 2 und in deinem neuen Hauptsatz jeweils gebildet wird."
    },
    {
      "id": "ger2701-001-frq-3a-rewrite-s5-and-s9",
      "type": "frq",
      "topic": "Zu Satzgefügen mit Objektsätzen umformen (3a)",
      "skills": [
        "subordinate.noun-phrase-to-object-clause"
      ],
      "prompt": "Die Sätze 5 und 9 des Textes wirken durch ihre Nominalgruppen etwas umständlich. Wandle beide Sätze jeweils in ein Satzgefüge mit einem Objektsatz um. Schreibe jeweils den vollständigen Satz auf und achte auf Kommasetzung sowie Verbendstellung.\n\na) Satz 5 (z. B.: „Später berichtete der Zugchef den Reisenden, dass …“)\n\nb) Satz 9 (z. B.: „Am Morgen versprach eine Bahnsprecherin allen Betroffenen, dass …“)"
    },
    {
      "id": "ger2701-001-frq-3b-rewrite-s8",
      "type": "frq",
      "topic": "Zu Satzgefüge mit Subjektsatz umformen (3b)",
      "skills": [
        "subordinate.noun-phrase-to-subject-clause"
      ],
      "prompt": "Bearbeite Satz 8 des Textes:\n\na) Formuliere Satz 8 mithilfe eines Subjektsatzes (beginnend mit „Wer …“) in ein Satzgefüge um. Achte auf Kommasetzung und Verbendstellung.\n\nb) Erkläre kurz, warum sich bei dieser Umformung auch die gebeugte Verbform im Hauptsatz („erhielten“) ändern muss."
    }
  ],
  "testId": "german-grade-8-2027-01",
  "canonicalPath": "./tests/german-grade-8-2027-01/001-subject-and-object-clauses/"
};
