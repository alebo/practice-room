export const quiz = {
  "id": "chemistry-grade-8-2026-12-002-combustion-and-tests",
  "version": 1,
  "language": "de",
  "title": "Verbrennung und Stoffnachweise",
  "subtitle": "5 Multiple-Choice-Fragen, 5 Kurzantworten und 5 Lückentexte. Nur Multiple Choice wird automatisch bewertet.",
  "label": "Chemie · Übung 2",
  "questions": [
    {
      "id": "candle-under-glass",
      "type": "mcq",
      "topic": "Branddreieck",
      "skills": [
        "combustion.fire-triangle",
        "combustion.extinguishing"
      ],
      "prompt": "Über ein brennendes Teelicht wird im Unterricht ein Glas gestülpt. Die Flamme erlischt nach kurzer Zeit, obwohl noch Wachs da ist. Was erklärt das Erlöschen?",
      "options": [
        {
          "id": "oxygen-supply",
          "text": "Die Flamme verbraucht Sauerstoff. Unter dem Glas kann nicht genug frische Luft nachströmen."
        },
        {
          "id": "fuel-depleted",
          "text": "Der gesamte Brennstoff ist verbraucht, sobald etwas Wachs geschmolzen ist."
        },
        {
          "id": "glass-ignition",
          "text": "Das Glas erreicht seine Zündtemperatur und entzieht dem Wachs die Wärme."
        },
        {
          "id": "wick-stops-melting",
          "text": "Das Glas hält den Docht fest, sodass das Wachs nicht mehr schmelzen kann."
        }
      ],
      "correct": [
        "oxygen-supply"
      ],
      "explanation": "Unter dem Glas steht nur eine begrenzte Menge Luft zur Verfügung. Die Flamme erlischt, sobald der Sauerstoffgehalt zu niedrig ist, um die Verbrennung aufrechtzuerhalten."
    },
    {
      "id": "candle-two-changes",
      "type": "mcq",
      "topic": "Stoffumwandlung",
      "skills": [
        "reactions.new-substances",
        "reactions.physical-change"
      ],
      "prompt": "Beim Brennen einer Kerze wird festes Wachs zunächst flüssig. In der Flamme entstehen unter anderem Wasser und Kohlenstoffdioxid. Welche Einordnung stimmt?",
      "options": [
        {
          "id": "both-chemical",
          "text": "Sowohl das Schmelzen als auch die Verbrennung sind chemische Reaktionen, weil in beiden Fällen Wärme beteiligt ist."
        },
        {
          "id": "melting-physical",
          "text": "Beim Schmelzen ändert sich der Aggregatzustand des Wachses. Bei der Verbrennung entstehen neue Stoffe."
        },
        {
          "id": "both-physical",
          "text": "Beide Vorgänge sind physikalisch, weil die beteiligten Stoffe nur ihren Aggregatzustand ändern."
        },
        {
          "id": "melting-chemical",
          "text": "Beim Schmelzen entsteht ein neuer Stoff. Bei der Verbrennung wird dieser Stoff nur heißer."
        }
      ],
      "correct": [
        "melting-physical"
      ],
      "explanation": "Flüssiges Wachs bleibt Wachs. Bei der Verbrennung entstehen andere Stoffe mit eigenen Eigenschaften."
    },
    {
      "id": "identify-numbered-samples",
      "type": "mcq",
      "topic": "Stoffeigenschaften",
      "skills": [
        "matter.solubility",
        "matter.identification"
      ],
      "prompt": "Drei weiße Proben enthalten je einmal Kochsalz, Zucker und Mehl. Probe 2 bleibt beim Umrühren in Wasser ungelöst. Die Proben 1 und 3 lösen sich. Beim Erhitzen einer trockenen Teilprobe karamellisiert Probe 1. Welche Zuordnung passt?",
      "options": [
        {
          "id": "salt-flour-sugar",
          "text": "1: Kochsalz, 2: Mehl, 3: Zucker"
        },
        {
          "id": "sugar-salt-flour",
          "text": "1: Zucker, 2: Kochsalz, 3: Mehl"
        },
        {
          "id": "sugar-flour-salt",
          "text": "1: Zucker, 2: Mehl, 3: Kochsalz"
        },
        {
          "id": "flour-sugar-salt",
          "text": "1: Mehl, 2: Zucker, 3: Kochsalz"
        }
      ],
      "correct": [
        "sugar-flour-salt"
      ],
      "explanation": "Die geringe Löslichkeit kennzeichnet hier das Mehl. Von den beiden löslichen Proben karamellisiert beim Erhitzen der Zucker."
    },
    {
      "id": "condensation-and-evidence",
      "type": "mcq",
      "topic": "Wassernachweis",
      "skills": [
        "combustion.water-test",
        "experiments.observation-and-interpretation"
      ],
      "prompt": "Über einer Kerze beschlägt ein kaltes Glas. Warum prüft man den Beschlag anschließend mit einem geeigneten Nachweispapier?",
      "options": [
        {
          "id": "quantity",
          "text": "Am Papier kann man ablesen, wie viele Gramm Wasser entstanden sind."
        },
        {
          "id": "oxygen",
          "text": "Das Papier zeigt an, wie viel Sauerstoff beim Brennen verbraucht wurde."
        },
        {
          "id": "temperature",
          "text": "Das Papier zeigt an, welche Temperatur das Glas erreicht hat."
        },
        {
          "id": "identity",
          "text": "Der Beschlag ist eine sichtbare Beobachtung. Der Nachweis prüft, ob der Beschlag Wasser enthält."
        }
      ],
      "correct": [
        "identity"
      ],
      "explanation": "Der Beschlag zeigt, dass sich etwas am Glas niedergeschlagen hat. Die Reaktion des Nachweispapiers liefert einen Hinweis darauf, welcher Stoff vorliegt."
    },
    {
      "id": "testable-powder-hypothesis",
      "type": "mcq",
      "topic": "Hypothesen",
      "skills": [
        "experiments.hypothesis",
        "matter.identification"
      ],
      "prompt": "Eine unbekannte Probe ist weiß und körnig. Du vermutest, dass sie Zucker enthält. Welche Aussage formuliert eine begründete Hypothese, die du im Unterricht überprüfen kannst?",
      "options": [
        {
          "id": "prediction",
          "text": "Wenn die Probe Zucker ist, sollte sie beim Erhitzen karamellisieren. Genau das habe ich bei der Zuckerprobe beobachtet."
        },
        {
          "id": "observation",
          "text": "Die Probe liegt als weißes, körniges Pulver vor."
        },
        {
          "id": "instruction",
          "text": "Vergleiche zuerst die Farbe aller Proben und notiere sie."
        },
        {
          "id": "certainty",
          "text": "Die Probe ist sicher Zucker, weil jedes weiße Pulver Zucker ist."
        }
      ],
      "correct": [
        "prediction"
      ],
      "explanation": "Die Aussage macht eine überprüfbare Vorhersage und begründet sie mit einer früheren Beobachtung."
    },
    {
      "id": "wax-state-at-flame",
      "type": "frq",
      "topic": "Kerze",
      "skills": [
        "combustion.candle-fuel"
      ],
      "prompt": "Das Kerzenwachs schmilzt am Docht. In welchem Aggregatzustand befindet es sich unmittelbar vor seiner Verbrennung in der Flamme? Antworte mit einem Wort."
    },
    {
      "id": "name-carbon-dioxide-test-liquid",
      "type": "frq",
      "topic": "Kohlenstoffdioxidnachweis",
      "skills": [
        "combustion.carbon-dioxide-test"
      ],
      "prompt": "Mit welcher Flüssigkeit prüfst du im Unterricht, ob ein Verbrennungsgas Kohlenstoffdioxid enthält? Nenne das Nachweismittel."
    },
    {
      "id": "describe-positive-carbon-dioxide-test",
      "type": "frq",
      "topic": "Kohlenstoffdioxidnachweis",
      "skills": [
        "combustion.carbon-dioxide-test",
        "experiments.observation-and-interpretation"
      ],
      "prompt": "Die Flüssigkeit für den Kohlenstoffdioxidnachweis ist zu Beginn klar. Wie sieht sie nach einem positiven Nachweis aus? Antworte mit einem oder zwei Wörtern."
    },
    {
      "id": "watesmo-end-color",
      "type": "frq",
      "topic": "Wassernachweis",
      "skills": [
        "combustion.water-test"
      ],
      "prompt": "Ein unbenutzter Streifen Watesmo-Papier ist hellblau. Welche genaue Farbe hat die Stelle, die mit einem Wassertropfen in Berührung kommt?"
    },
    {
      "id": "burner-air-part",
      "type": "frq",
      "topic": "Bunsenbrenner",
      "skills": [
        "burner.air-supply"
      ],
      "prompt": "Wie heißt das Bauteil am Bunsenbrenner, mit dem du die Menge der einströmenden Luft veränderst?"
    },
    {
      "id": "blowout-two-effects",
      "type": "frq",
      "topic": "Lückentext · Branddreieck",
      "skills": [
        "combustion.fire-triangle",
        "combustion.extinguishing",
        "combustion.candle-fuel"
      ],
      "prompt": "Ergänze die beiden Lücken in der angegebenen Reihenfolge.\n\nBeim kräftigen Auspusten führt der Luftstrom Wärme ab. So kann die Temperatur unter die _____ sinken. Außerdem trägt der Luftstrom gasförmigen _____ von der Flamme weg."
    },
    {
      "id": "complete-butane-word-equation",
      "type": "frq",
      "topic": "Lückentext · Butanverbrennung",
      "skills": [
        "combustion.butane",
        "reactions.word-equations"
      ],
      "prompt": "Ergänze die drei Stoffnamen für die vollständige Verbrennung von Butan. Die Reihenfolge der beiden Produkte ist frei.\n\nButan + _____ → _____ + _____"
    },
    {
      "id": "word-equation-signs",
      "type": "frq",
      "topic": "Lückentext · Wortgleichung",
      "skills": [
        "reactions.word-equations"
      ],
      "prompt": "Ergänze die beiden Lücken in der angegebenen Reihenfolge.\n\nZwischen zwei Stoffnamen auf derselben Seite der Wortgleichung steht ein _____. Der _____ zeigt von den Ausgangsstoffen zu den entstehenden Stoffen."
    },
    {
      "id": "luminous-flame-properties",
      "type": "frq",
      "topic": "Lückentext · Bunsenbrenner",
      "skills": [
        "burner.flame-types"
      ],
      "prompt": "Ergänze zuerst die Farbe und dann den Stoff, der sich absetzen kann.\n\nBei geschlossenem Luftregler leuchtet die Flamme _____ und kann an einem Gefäß schwarzen _____ absetzen."
    },
    {
      "id": "interpretation-and-conclusion",
      "type": "frq",
      "topic": "Lückentext · Versuchsprotokoll",
      "skills": [
        "experiments.observation-and-interpretation"
      ],
      "prompt": "Ergänze die beiden Fachbegriffe in der angegebenen Reihenfolge.\n\nDer Abschnitt, in dem wir die Beobachtungen erklären und mit der Hypothese vergleichen, heißt _____. Der abschließende Satz, der festhält, was wir aus dem Versuch gelernt haben, heißt _____."
    }
  ],
  "testId": "chemistry-grade-8-2026-12",
  "canonicalPath": "./"
};
