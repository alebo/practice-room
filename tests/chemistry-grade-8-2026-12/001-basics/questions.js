export const quiz = {
  "id": "chemistry-grade-8-2026-12-001-basics",
  "version": 1,
  "language": "de",
  "title": "Stoffe, Reaktionen und Verbrennung",
  "subtitle": "5 Multiple-Choice-Fragen, 5 Kurzantworten und 5 Lückentexte. Nur Multiple Choice wird automatisch bewertet.",
  "label": "Chemie · Übung 1",
  "questions": [
    {
      "id": "material-and-object",
      "type": "mcq",
      "topic": "Stoffbegriff",
      "skills": [
        "matter.material-and-object"
      ],
      "prompt": "Ein Löffel kann aus Edelstahl, Holz oder Kunststoff bestehen. Welche Aussage verwendet die Begriffe „Gegenstand“ und „Stoff“ richtig?",
      "options": [
        {
          "id": "object",
          "text": "Der Löffel ist der Gegenstand. Edelstahl, Holz und Kunststoff sind mögliche Stoffe, aus denen er bestehen kann."
        },
        {
          "id": "reversed",
          "text": "Der Löffel ist der Stoff. Edelstahl, Holz und Kunststoff sind verschiedene Gegenstände."
        },
        {
          "id": "fabric",
          "text": "Der Löffel ist ein Gegenstand, aber nur gewebtes Material zählt in der Chemie als Stoff."
        },
        {
          "id": "purpose",
          "text": "Jeder Löffel besteht aus demselben Stoff, weil alle Löffel denselben Zweck haben."
        }
      ],
      "correct": [
        "object"
      ],
      "explanation": "Der Gegenstand ist der Löffel. Der Stoff bezeichnet das Material, aus dem er besteht."
    },
    {
      "id": "distinguish-white-powders",
      "type": "mcq",
      "topic": "Stoffeigenschaften",
      "skills": [
        "matter.solubility",
        "matter.identification"
      ],
      "prompt": "Du sollst Kochsalz, Zucker und Mehl unterscheiden. Alle drei Proben sind weiß und geruchlos. Welche Ergebnisse aus zwei Untersuchungen reichen aus, um alle drei zuzuordnen?",
      "options": [
        {
          "id": "appearance",
          "text": "Alle drei Proben sind fest. Auch mit der Lupe sehen sie alle weiß aus."
        },
        {
          "id": "water-and-heat",
          "text": "In Wasser bleibt nur Mehl ungelöst. Von den zwei löslichen Proben karamellisiert beim Erhitzen nur Zucker."
        },
        {
          "id": "water-only",
          "text": "Zucker und Kochsalz lösen sich in Wasser. Nach dem Verdampfen des Wassers bleibt bei beiden ein fester Rückstand."
        },
        {
          "id": "heat-only",
          "text": "Beim Erhitzen bleibt nur Kochsalz unverändert. Für Zucker und Mehl wird jeweils nur „verändert sich“ notiert."
        }
      ],
      "correct": [
        "water-and-heat"
      ],
      "explanation": "Der Wassertest grenzt Mehl von den löslichen Proben ab. Die Karamellisierung unterscheidet Zucker von Kochsalz."
    },
    {
      "id": "testable-hypothesis",
      "type": "mcq",
      "topic": "Hypothesen",
      "skills": [
        "experiments.hypothesis"
      ],
      "prompt": "Welche Aussage ist eine begründete Hypothese, die sich mit einem Versuch überprüfen lässt?",
      "options": [
        {
          "id": "observation",
          "text": "Nach zehn Sekunden war das Glas innen beschlagen."
        },
        {
          "id": "instruction",
          "text": "Halte das Glas kurz über die Kerze und notiere, was passiert."
        },
        {
          "id": "testable",
          "text": "Wenn das Glas kalt ist, beschlägt es über der Kerze schneller als ein warmes Glas, weil Wasserdampf an kaltem Glas leichter kondensiert."
        },
        {
          "id": "preference",
          "text": "Die Kerzenflamme sieht im Dunkeln am schönsten aus."
        }
      ],
      "correct": [
        "testable"
      ],
      "explanation": "Die Aussage begründet eine Vorhersage. Man kann sie prüfen, indem man vergleicht, wann ein kaltes und ein warmes Glas beschlagen."
    },
    {
      "id": "chemical-versus-physical",
      "type": "mcq",
      "topic": "Chemische Reaktion",
      "skills": [
        "reactions.new-substances",
        "reactions.physical-change"
      ],
      "prompt": "Kochsalz löst sich in Wasser und bleibt beim Verdampfen des Wassers wieder als Kochsalz zurück. Ein aufgeschnittener Apfel wird an der Luft braun. Welche Einordnung stimmt?",
      "options": [
        {
          "id": "both-chemical",
          "text": "Beide Vorgänge sind chemische Reaktionen, weil man jeweils eine Veränderung sehen kann."
        },
        {
          "id": "both-physical",
          "text": "Beide Vorgänge sind physikalisch, weil sich jeweils nur das Aussehen ändert."
        },
        {
          "id": "reversed",
          "text": "Beim Lösen des Salzes entsteht ein neuer Stoff. Beim Braunwerden des Apfels entstehen keine neuen Stoffe."
        },
        {
          "id": "salt-physical-apple-chemical",
          "text": "Beim Lösen und Zurückgewinnen des Salzes entsteht kein neuer Stoff. Beim Braunwerden des Apfels entstehen neue Stoffe."
        }
      ],
      "correct": [
        "salt-physical-apple-chemical"
      ],
      "explanation": "Kochsalz bleibt Kochsalz, auch wenn es vorübergehend gelöst ist. Beim Braunwerden des Apfels findet eine Stoffumwandlung statt."
    },
    {
      "id": "candle-blowout",
      "type": "mcq",
      "topic": "Branddreieck",
      "skills": [
        "combustion.fire-triangle",
        "combustion.extinguishing"
      ],
      "prompt": "Eine Kerze erlischt beim kräftigen Auspusten, obwohl frische Luft zur Flamme strömt. Welche Erklärung passt zum Branddreieck?",
      "options": [
        {
          "id": "all-fuel-used",
          "text": "Das gesamte Wachs der Kerze wird beim Auspusten sofort verbraucht."
        },
        {
          "id": "oxygen-removed",
          "text": "Die frische Luft entfernt den gesamten Sauerstoff aus der Umgebung der Kerze."
        },
        {
          "id": "cooling-and-fuel",
          "text": "Der Luftstrom kühlt den Bereich um den Docht ab und trägt Wachsdampf von der Flamme weg."
        },
        {
          "id": "wax-liquid",
          "text": "Durch das Pusten wird mehr Wachs flüssig, und flüssiges Wachs entzieht der Luft den Sauerstoff."
        }
      ],
      "correct": [
        "cooling-and-fuel"
      ],
      "explanation": "Beim Auspusten kann die Temperatur unter die Zündtemperatur sinken. Außerdem trägt der Luftstrom den gasförmigen Brennstoff von der Flamme weg."
    },
    {
      "id": "startup-flame",
      "type": "frq",
      "topic": "Bunsenbrenner",
      "skills": [
        "burner.flame-types"
      ],
      "prompt": "Wie heißt die gelb-orange Flamme, die beim An- und Ausschalten des Bunsenbrenners verwendet wird? Antworte mit dem Fachbegriff."
    },
    {
      "id": "candle-fuel-vapor",
      "type": "frq",
      "topic": "Kerze",
      "skills": [
        "combustion.candle-fuel"
      ],
      "prompt": "Welcher gasförmige Brennstoff verbrennt in der Kerzenflamme? Antworte in wenigen Wörtern."
    },
    {
      "id": "carbon-dioxide-reagent",
      "type": "frq",
      "topic": "Stoffnachweise",
      "skills": [
        "combustion.carbon-dioxide-test"
      ],
      "prompt": "Wie heißt das Nachweismittel, das sich bei Kontakt mit Kohlenstoffdioxid milchig trübt?"
    },
    {
      "id": "observation-term",
      "type": "frq",
      "topic": "Versuchsprotokoll",
      "skills": [
        "experiments.observation-and-interpretation"
      ],
      "prompt": "Im Versuchsprotokoll steht: „Auf der Innenseite des Glases bilden sich kleine Tropfen.“ Wie heißt der Teil des Protokolls, der beschreibt, was man wahrnimmt?"
    },
    {
      "id": "ignition-temperature-term",
      "type": "frq",
      "topic": "Branddreieck",
      "skills": [
        "combustion.fire-triangle"
      ],
      "prompt": "Wie heißt die Mindesttemperatur, die ein Brennstoff erreichen muss, damit er sich entzünden kann?"
    },
    {
      "id": "silver-ring-cloze",
      "type": "frq",
      "topic": "Lückentext · Stoffbegriff",
      "skills": [
        "matter.material-and-object"
      ],
      "prompt": "Ergänze die beiden Lücken in der angegebenen Reihenfolge.\n\nBei einem Ring aus Silber ist der Ring der _____ und das Silber der _____."
    },
    {
      "id": "air-inlet-cloze",
      "type": "frq",
      "topic": "Lückentext · Bunsenbrenner",
      "skills": [
        "burner.air-supply"
      ],
      "prompt": "Ergänze die Lücke.\n\nDamit die blaue, rauschende Flamme entsteht, muss der Luftregler _____ sein."
    },
    {
      "id": "equation-sides-cloze",
      "type": "frq",
      "topic": "Lückentext · Wortgleichung",
      "skills": [
        "reactions.word-equations"
      ],
      "prompt": "Ergänze die beiden Fachbegriffe in der angegebenen Reihenfolge.\n\nDie Ausgangsstoffe links vom Reaktionspfeil heißen _____. Die neu entstandenen Stoffe rechts vom Pfeil heißen _____."
    },
    {
      "id": "butane-equation-cloze",
      "type": "frq",
      "topic": "Lückentext · Verbrennung",
      "skills": [
        "combustion.butane",
        "reactions.word-equations"
      ],
      "prompt": "Ergänze die Wortgleichung für die vollständige Verbrennung von Butan. Gib die fehlenden Stoffnamen von links nach rechts an.\n\nButan + _____ → Wasser + _____"
    },
    {
      "id": "water-test-cloze",
      "type": "frq",
      "topic": "Lückentext · Stoffnachweise",
      "skills": [
        "combustion.water-test"
      ],
      "prompt": "Ergänze die fehlende Farbe.\n\nBei einer positiven Wasserprobe ändert Watesmo-Papier seine Farbe von hellblau zu _____."
    }
  ],
  "testId": "chemistry-grade-8-2026-12",
  "canonicalPath": "./"
};
