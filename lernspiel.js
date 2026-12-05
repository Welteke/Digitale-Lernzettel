const studyQuestions = [
  {
    chapter: "A", prompt: "Ein Großhändler kauft Standardteile und verkauft sie unverändert weiter. Welche Art von B2B-Kunde ist er?",
    choices: ["Reseller", "Producer", "Government", "Institution"],
    explanation: "Reseller vertreiben Leistungen anderer Unternehmen weiter. Producers verarbeiten eingekaufte Leistungen für ihr eigenes Angebot."
  },
  {
    chapter: "A", prompt: "Was folgt im Marketing Process direkt auf Forecasting?",
    choices: ["Strategic planning", "Analysis", "Operational planning", "Contracting"],
    explanation: "Der Ablauf lautet Analysis → Forecasting → Strategic planning → Operational planning."
  },
  {
    chapter: "A", prompt: "Ordne die Motivation für grüne Innovationen zu.",
    pairs: [["Umweltwirkung und langfristiges Wachstum", "Green idealist"], ["Kundenakzeptanz und öffentliche Sichtbarkeit", "Green marketer"], ["Effizienz und externer Druck", "Green economist"]]
  },
  {
    chapter: "B", prompt: "Eine Assistenz entscheidet, welche Anbieterinformationen das Buying Center erreichen. Welche Rolle übernimmt sie?",
    choices: ["Gatekeeper", "User", "Decider", "Buyer"],
    explanation: "Der Gatekeeper kontrolliert den Informationsfluss. Der Decider trifft die Kaufentscheidung."
  },
  {
    chapter: "B", prompt: "Ein Unternehmen bestellt dieselben Normschrauben erneut beim bekannten Lieferanten. Welche Kaufsituation liegt vor?",
    choices: ["Straight rebuy", "Modified rebuy", "New task", "Need recognition"],
    explanation: "Beim Straight rebuy bleiben Spezifikationen und Lieferant weitgehend gleich."
  },
  {
    chapter: "B", prompt: "Ordne jeden Schritt der passenden Kaufphase zu.",
    pairs: [["Definition of requirements", "Awareness"], ["Evaluation of proposal", "Discovery"], ["Performance evaluation and feedback", "Validation"]]
  },
  {
    chapter: "C", prompt: "Ein Hersteller definiert seinen Markt als „Mobilität“ statt als „Züge“. Welche Marktdefinition nutzt er?",
    choices: ["Benefit-based", "Product-based", "Geography-based", "Cost-based"],
    explanation: "Eine nutzenbezogene Definition geht vom Kundenbedarf aus. „Züge“ bezeichnet dagegen ein konkretes Produkt."
  },
  {
    chapter: "C", prompt: "Ein Anbieter vereinfacht seine Software und bietet erstmals Browserzugriff an. Welche ERRC-Aktion beschreibt den neuen Browserzugriff?",
    choices: ["Create", "Eliminate", "Reduce", "Raise"],
    explanation: "Create führt einen neuen Nutzenfaktor ein. Raise erhöht das Niveau eines vorhandenen Faktors."
  },
  {
    chapter: "C", prompt: "Ordne den Zeitpunkt des Markteintritts zu.",
    pairs: [["Bietet als Erstes eine neue Lösung an", "Pioneer"], ["Folgt kurz darauf mit einer verbesserten Lösung", "Early follower"], ["Wartet auf stabile Marktstrukturen und Nachfrage", "Late follower"]]
  },
  {
    chapter: "D", prompt: "Die Nachfrage steigt um 6 %, nachdem der Preis um 3 % gesunken ist. Wie groß ist die Preiselastizität?",
    choices: ["−2", "2", "−0,5", "0,5"],
    explanation: "Relative Nachfrageänderung geteilt durch relative Preisänderung ergibt 6 % ÷ (−3 %) = −2."
  },
  {
    chapter: "D", prompt: "Ein Anbieter verlangt 80 € pro tatsächlich genutzter Maschinenstunde. Welche Preislogik nutzt er?",
    choices: ["Usage-based pricing", "Outcome-based pricing", "Regional price differentiation", "Cross-price elasticity"],
    explanation: "Der Preis hängt von der Nutzung ab. Bei Outcome-based Pricing würde er vom erzielten Ergebnis abhängen."
  },
  {
    chapter: "D", prompt: "Ordne das Beispiel dem Grad der Preisdifferenzierung zu.",
    pairs: [["Jeder Kunde zahlt genau seine individuelle maximale Zahlungsbereitschaft", "First degree"], ["Kunden wählen selbst eine von mehreren Mengenstaffeln", "Second degree"], ["Kundengruppen zahlen unterschiedliche Preise und können die Gruppe kaum wechseln", "Third degree"]]
  },
  {
    chapter: "E", prompt: "Welche Stufe folgt im Sales Funnel direkt auf Qualified Lead?",
    choices: ["Opportunities", "Lead", "Customer", "Traffic"],
    explanation: "Die Reihenfolge lautet Traffic → Lead → Qualified Lead → Opportunities → Customer."
  },
  {
    chapter: "E", prompt: "Ein Komponentenhersteller spricht Endkunden an, damit diese seine Komponente beim direkten Kunden nachfragen. Welche Strategie ist das?",
    choices: ["Pull strategy", "Push strategy", "Straight rebuy", "Outcome-based pricing"],
    explanation: "Die Nachfrage beim Endkunden wird über den direkten Kunden an den Hersteller weitergegeben."
  },
  {
    chapter: "E", prompt: "Ordne die Beispiele den Faktoren für wirksame Empfehlungen zu.",
    pairs: [["Der Empfänger sucht gerade nach einer Lösung", "Timing"], ["Die Empfehlung ist konkret und fachlich fundiert", "Credibility"], ["Der Empfänger vertraut der empfehlenden Person", "Relationship"]]
  },
  {
    chapter: "F", prompt: "In welchem Schritt des Sales Management Process werden KPIs festgelegt?",
    choices: ["Process", "Control", "Strategy", "Operations"],
    explanation: "Im Schritt Process werden die KPIs festgelegt. Im Schritt Control werden sie überprüft."
  },
  {
    chapter: "F", prompt: "Viele kleine Kunden sind geografisch weit verstreut. Welcher Vertriebskanal passt typischerweise besser?",
    choices: ["Indirekter Vertrieb über Vertriebspartner", "Direkter Vertrieb mit eigenem Außendienst", "Ausschließlich Key Account Management", "Direktvertrieb über eigene Vertriebsniederlassungen"],
    explanation: "Indirekter Vertrieb kann mit geringerem eigenem Aufwand eine größere Zahl verstreuter Kunden erreichen."
  },
  {
    chapter: "F", prompt: "Ordne das Beispiel dem Kanalkonflikt zu.",
    pairs: [["Zwei Händler konkurrieren um denselben Kunden", "Horizontal"], ["Ein Händler gerät mit dem Hersteller aneinander", "Vertical"], ["Eigener Onlineshop und Außendienst konkurrieren um denselben Auftrag", "Multiple"]]
  }
];

const gameSetup = document.querySelector("#game-setup");
const gameTopic = document.querySelector("#game-topic");
const gameRound = document.querySelector("#game-round");
const gameProgress = document.querySelector("#game-progress");
const gameQuestion = document.querySelector("#game-question");
const gameOptions = document.querySelector("#game-options");
const gameFeedback = document.querySelector("#game-feedback");
const gameNext = document.querySelector("#game-next");
let roundQuestions = [];
let questionIndex = 0;
let correctCount = 0;

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function finishQuestion(correct, feedback) {
  if (correct) correctCount++;
  gameFeedback.dataset.result = correct ? "correct" : "incorrect";
  gameFeedback.textContent = feedback;
  gameNext.textContent = questionIndex === roundQuestions.length - 1 ? "Ergebnis anzeigen" : "Weiter";
  gameNext.hidden = false;
  gameNext.focus();
}

function renderChoices(question) {
  const correctAnswer = question.choices[0];
  const buttons = shuffled(question.choices).map((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "game-choice";
    button.textContent = String.fromCharCode(65 + index) + " · " + choice;
    button.addEventListener("click", () => {
      for (const option of buttons) option.disabled = true;
      buttons.find(option => option.dataset.answer === correctAnswer).dataset.result = "correct";
      const correct = choice === correctAnswer;
      if (!correct) button.dataset.result = "incorrect";
      finishQuestion(correct, (correct ? "Richtig. " : "Richtige Antwort: " + correctAnswer + ". ") + question.explanation);
    });
    button.dataset.answer = choice;
    return button;
  });
  gameOptions.append(...buttons);
}

function renderPairs(question) {
  const answers = shuffled([...new Set(question.pairs.map(([, answer]) => answer))]);
  let remaining = question.pairs.length;
  let matches = 0;
  for (const [labelText, answer] of shuffled(question.pairs)) {
    const label = document.createElement("label");
    label.className = "game-pair";
    const select = document.createElement("select");
    const placeholder = new Option("Zuordnen …", "");
    placeholder.disabled = true;
    select.add(placeholder);
    for (const option of answers) select.add(new Option(option, option));
    select.value = "";
    const result = document.createElement("span");
    result.className = "game-pair-result";
    result.setAttribute("aria-live", "polite");
    label.append(labelText, select, result);
    gameOptions.append(label);
    select.addEventListener("change", () => {
      select.disabled = true;
      const correct = select.value === answer;
      label.dataset.result = correct ? "correct" : "incorrect";
      result.textContent = correct ? "Richtig." : "Richtig wäre: " + answer;
      if (correct) matches++;
      remaining--;
      if (!remaining) {
        finishQuestion(matches === question.pairs.length, matches + " von " + question.pairs.length + " Zuordnungen richtig.");
      }
    }, { once: true });
  }
}

function renderGameQuestion() {
  const question = roundQuestions[questionIndex];
  gameProgress.textContent = "Kapitel " + question.chapter + " · " + (questionIndex + 1) + " von " + roundQuestions.length;
  gameQuestion.textContent = question.prompt;
  gameFeedback.textContent = "";
  delete gameFeedback.dataset.result;
  gameOptions.replaceChildren();
  gameNext.hidden = true;
  if (question.pairs) renderPairs(question);
  else renderChoices(question);
  gameQuestion.focus();
}

gameSetup.addEventListener("submit", event => {
  event.preventDefault();
  const chapter = gameTopic.value;
  roundQuestions = chapter
    ? shuffled(studyQuestions.filter(question => question.chapter === chapter))
    : shuffled([
      ...shuffled(studyQuestions.filter(question => question.choices)).slice(0, 6),
      ...shuffled(studyQuestions.filter(question => question.pairs)).slice(0, 2)
    ]);
  questionIndex = 0;
  correctCount = 0;
  gameRound.hidden = false;
  renderGameQuestion();
});

gameNext.addEventListener("click", () => {
  questionIndex++;
  if (questionIndex < roundQuestions.length) {
    renderGameQuestion();
    return;
  }
  gameProgress.textContent = "";
  gameQuestion.textContent = "Runde abgeschlossen";
  gameOptions.replaceChildren();
  delete gameFeedback.dataset.result;
  gameFeedback.textContent = correctCount + " von " + roundQuestions.length + " Aufgaben vollständig richtig.";
  gameNext.hidden = true;
  gameQuestion.focus();
});
