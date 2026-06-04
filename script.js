const STORAGE_KEYS = {
    language: "dfbDampflokLanguage",
    discovered: "dfbDampflokDiscovered"
  };
  
  const hotspotOrder = [
    "chimney",
    "smokebox",
    "water",
    "steam",
    "tubes",
    "firebox",
    "piston",
    "couplingWheel",
    "drivingWheel"
  ];
  
  const translations = {
    de: {
      appName: "DFB-Entdecker-App",
      title: "Die Dampflokomotive",
      startTitle: "Die Dampflokomotive",
      startSubtitle: "Entdecke, wie eine Dampflok funktioniert",
      introText:
        "Auf dieser interaktiven Führung lernst du die wichtigsten Bauteile einer Dampflokomotive kennen. Tippe auf die Punkte im Bild, lies kurze Erklärungen und teste dein Wissen im Quiz.",
      startButton: "Erkundung starten",
      qrHint: "Scanne den QR-Code am Objekt und öffne diese App direkt auf deinem Smartphone.",
      navStart: "Start",
      navExplore: "Erkunden",
      navQuiz: "Quiz",
      navHelp: "Hilfe",
      exploreTitle: "Erkunden",
      exploreHint: "Tippe auf einen Punkt, um mehr zu erfahren.",
      imageTitle: "Interaktive Grafik der Dampflokomotive",
      progressTitle: "Fortschritt",
      progressText: "Du hast {count} von {total} Teilen entdeckt",
      resetProgress: "Fortschritt zurücksetzen",
      discoveredToast: "Bauteil entdeckt",
      progressResetToast: "Fortschritt zurückgesetzt",
      shortLabel: "Kurz erklärt",
      technicalLabel: "Technisch vertieft",
      nextPart: "Nächster Teil",
      close: "Schliessen",
      partCounter: "Teil {current} von {total}",
      quizTitle: "Quiz",
      quizIntro: "Teste dein Wissen zur Dampflokomotive.",
      questionCounter: "Frage {current} von {total}",
      correct: "Richtig!",
      wrong: "Nicht ganz. Die richtige Antwort ist: {answer}",
      nextQuestion: "Nächste Frage",
      showResult: "Ergebnis anzeigen",
      quizResult: "Du hast {score} von {total} Fragen richtig beantwortet.",
      quizResultGood: "Sehr gut! Du hast die Dampflok schon gut verstanden.",
      quizResultMedium: "Gut gemacht. Schau dir einzelne Bauteile nochmals an.",
      quizResultLow: "Das ist ein Anfang. Entdecke zuerst die Hotspots und versuche es nochmals.",
      restartQuiz: "Quiz wiederholen",
      helpTitle: "Hilfe",
      helpStep1: "Tippe auf die Punkte im Bild.",
      helpStep2: "Lies die kurze Erklärung.",
      helpStep3: "Öffne bei Interesse die technische Erklärung.",
      helpStep4: "Löse danach das Quiz.",
      accessTitle: "Barrierefreiheit",
      accessText: "Die App kann auch mit Tastatur und Screenreader bedient werden.",
      hotspots: {
        chimney: {
          title: "Schornstein",
          short: "Durch den Schornstein steigen Rauch und Abgase nach oben aus der Lokomotive.",
          technical:
            "Der Schornstein unterstützt den Zug der Rauchgase. Dadurch strömen heisse Gase besser durch die Rauchrohre und die Feuerung bleibt kräftig."
        },
        smokebox: {
          title: "Rauchkammer",
          short: "In der Rauchkammer sammeln sich die heissen Rauchgase, bevor sie durch den Schornstein entweichen.",
          technical:
            "Die Rauchkammer liegt vorne am Kessel. Dort treffen die Abgase aus den Rauchrohren zusammen und werden in Richtung Schornstein geleitet."
        },
        water: {
          title: "Wasser",
          short: "Im Kessel befindet sich Wasser. Es wird erhitzt und verwandelt sich in Dampf.",
          technical:
            "Das Wasser umgibt die Heiz- und Rauchrohre. Durch die Wärmeübertragung steigt die Temperatur, bis genügend Wasserdampf entsteht."
        },
        steam: {
          title: "Wasserdampf",
          short: "Der heisse Wasserdampf liefert die Kraft, die später den Kolben bewegt.",
          technical:
            "Dampf steht unter Druck. Dieser Druck wird gezielt zu den Zylindern geleitet und dort in Bewegung umgewandelt."
        },
        tubes: {
          title: "Heiz- und Rauchrohre",
          short: "Heisse Rauchgase strömen durch die Rohre und geben Wärme an das Wasser ab.",
          technical:
            "Die vielen Rohre vergrössern die Heizfläche im Kessel. So kann mehr Wärme an das Wasser übertragen werden."
        },
        firebox: {
          title: "Feuerbüchse",
          short: "In der Feuerbüchse wird Kohle verbrannt. Die Wärme erhitzt das Wasser im Kessel.",
          technical:
            "Die Feuerbüchse erzeugt sehr heisse Rauchgase. Diese strömen durch Heiz- und Rauchrohre und geben ihre Wärme an das Kesselwasser ab."
        },
        piston: {
          title: "Kolben",
          short: "Der Dampf drückt den Kolben hin und her. Daraus entsteht Bewegung.",
          technical:
            "Im Zylinder wirkt Dampfdruck abwechselnd auf beide Seiten des Kolbens. Die geradlinige Bewegung wird über Stangen auf die Räder übertragen."
        },
        couplingWheel: {
          title: "Kuppelrad",
          short: "Das Kuppelrad verbindet mehrere Räder miteinander, damit sie gemeinsam drehen.",
          technical:
            "Kuppelstangen übertragen die Bewegung zwischen den Rädern. Dadurch wird die Antriebskraft besser auf die Schienen verteilt."
        },
        drivingWheel: {
          title: "Antriebsrad",
          short: "Das Antriebsrad bringt die Kraft auf die Schiene und bewegt die Lok vorwärts.",
          technical:
            "Die Kolbenbewegung wird über Treibstangen auf das Antriebsrad übertragen. Durch Haftung zwischen Rad und Schiene entsteht Zugkraft."
        }
      },
      quiz: [
        {
          question: "Wo entsteht die Wärme?",
          answers: ["In der Feuerbüchse", "Im Schornstein", "Im Antriebsrad", "In der Rauchkammer"],
          correctIndex: 0
        },
        {
          question: "Was wird im Kessel erhitzt?",
          answers: ["Sand", "Wasser", "Öl", "Luft"],
          correctIndex: 1
        },
        {
          question: "Was bewegt den Kolben?",
          answers: ["Kalter Wind", "Wasserdampf unter Druck", "Das Kuppelrad allein", "Der Schornstein"],
          correctIndex: 1
        },
        {
          question: "Wofür sind die Treib- und Antriebsräder da?",
          answers: ["Sie speichern Wasser", "Sie erzeugen Rauch", "Sie übertragen Kraft auf die Schienen", "Sie kühlen den Kessel"],
          correctIndex: 2
        }
      ]
    },
  
    fr: {
      appName: "Application découverte DFB",
      title: "La locomotive à vapeur",
      startTitle: "La locomotive à vapeur",
      startSubtitle: "Découvre le fonctionnement d’une locomotive à vapeur",
      introText:
        "Dans cette visite interactive, tu découvres les principales pièces d’une locomotive à vapeur. Touche les points sur l’image, lis les explications courtes et teste tes connaissances avec le quiz.",
      startButton: "Commencer l’exploration",
      qrHint: "Scanne le code QR près de l’objet et ouvre cette application directement sur ton smartphone.",
      navStart: "Accueil",
      navExplore: "Explorer",
      navQuiz: "Quiz",
      navHelp: "Aide",
      exploreTitle: "Explorer",
      exploreHint: "Touche un point pour en savoir plus.",
      imageTitle: "Image interactive de la locomotive à vapeur",
      progressTitle: "Progression",
      progressText: "Tu as découvert {count} sur {total} éléments",
      resetProgress: "Réinitialiser la progression",
      discoveredToast: "Élément découvert",
      progressResetToast: "Progression réinitialisée",
      shortLabel: "Explication courte",
      technicalLabel: "Détail technique",
      nextPart: "Élément suivant",
      close: "Fermer",
      partCounter: "Élément {current} sur {total}",
      quizTitle: "Quiz",
      quizIntro: "Teste tes connaissances sur la locomotive à vapeur.",
      questionCounter: "Question {current} sur {total}",
      correct: "Correct !",
      wrong: "Pas tout à fait. La bonne réponse est : {answer}",
      nextQuestion: "Question suivante",
      showResult: "Afficher le résultat",
      quizResult: "Tu as répondu correctement à {score} sur {total} questions.",
      quizResultGood: "Très bien ! Tu comprends déjà bien la locomotive à vapeur.",
      quizResultMedium: "Bien joué. Regarde encore quelques éléments.",
      quizResultLow: "C’est un début. Découvre d’abord les points interactifs puis réessaie.",
      restartQuiz: "Recommencer le quiz",
      helpTitle: "Aide",
      helpStep1: "Touche les points sur l’image.",
      helpStep2: "Lis l’explication courte.",
      helpStep3: "Ouvre l’explication technique si tu veux en savoir plus.",
      helpStep4: "Résous ensuite le quiz.",
      accessTitle: "Accessibilité",
      accessText: "L’application peut aussi être utilisée avec un clavier et un lecteur d’écran.",
      hotspots: {
        chimney: {
          title: "Cheminée",
          short: "La fumée et les gaz sortent de la locomotive par la cheminée.",
          technical:
            "La cheminée aide à créer le tirage. Les gaz chauds circulent ainsi mieux dans les tubes et le feu reste puissant."
        },
        smokebox: {
          title: "Boîte à fumée",
          short: "Les gaz chauds s’y rassemblent avant de sortir par la cheminée.",
          technical:
            "La boîte à fumée se trouve à l’avant de la chaudière. Les gaz venant des tubes y sont réunis puis dirigés vers la cheminée."
        },
        water: {
          title: "Eau",
          short: "La chaudière contient de l’eau. Elle est chauffée et se transforme en vapeur.",
          technical:
            "L’eau entoure les tubes de chauffage et de fumée. La chaleur est transmise à l’eau jusqu’à la formation de vapeur."
        },
        steam: {
          title: "Vapeur d’eau",
          short: "La vapeur chaude fournit la force qui déplace ensuite le piston.",
          technical:
            "La vapeur est sous pression. Cette pression est conduite vers les cylindres et transformée en mouvement."
        },
        tubes: {
          title: "Tubes de chauffage et de fumée",
          short: "Les gaz chauds passent dans les tubes et transmettent leur chaleur à l’eau.",
          technical:
            "Les nombreux tubes augmentent la surface de chauffe. Ainsi, davantage de chaleur peut être transmise à l’eau."
        },
        firebox: {
          title: "Foyer",
          short: "Dans le foyer, le charbon brûle. La chaleur chauffe l’eau dans la chaudière.",
          technical:
            "Le foyer produit des gaz très chauds. Ils circulent dans les tubes de chauffage et de fumée et transmettent leur chaleur à l’eau."
        },
        piston: {
          title: "Piston",
          short: "La vapeur pousse le piston d’avant en arrière. Cela crée un mouvement.",
          technical:
            "Dans le cylindre, la pression de vapeur agit alternativement sur les deux côtés du piston. Ce mouvement est transmis aux roues par des bielles."
        },
        couplingWheel: {
          title: "Roue accouplée",
          short: "La roue accouplée relie plusieurs roues pour qu’elles tournent ensemble.",
          technical:
            "Les bielles d’accouplement transmettent le mouvement entre les roues. La force motrice est ainsi mieux répartie sur les rails."
        },
        drivingWheel: {
          title: "Roue motrice",
          short: "La roue motrice transmet la force au rail et fait avancer la locomotive.",
          technical:
            "Le mouvement du piston est transmis à la roue motrice par des bielles. L’adhérence entre roue et rail crée la force de traction."
        }
      },
      quiz: [
        {
          question: "Où la chaleur est-elle produite ?",
          answers: ["Dans le foyer", "Dans la cheminée", "Dans la roue motrice", "Dans la boîte à fumée"],
          correctIndex: 0
        },
        {
          question: "Qu’est-ce qui est chauffé dans la chaudière ?",
          answers: ["Du sable", "De l’eau", "De l’huile", "De l’air"],
          correctIndex: 1
        },
        {
          question: "Qu’est-ce qui déplace le piston ?",
          answers: ["Le vent froid", "La vapeur sous pression", "La roue accouplée seule", "La cheminée"],
          correctIndex: 1
        },
        {
          question: "À quoi servent les roues motrices ?",
          answers: ["À stocker l’eau", "À produire de la fumée", "À transmettre la force aux rails", "À refroidir la chaudière"],
          correctIndex: 2
        }
      ]
    }
  };
  
  let currentLanguage = localStorage.getItem(STORAGE_KEYS.language) || "de";
  let discovered = loadDiscovered();
  let activeHotspotId = null;
  let infoMode = "short";
  let lastFocusedElement = null;
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  
  const views = document.querySelectorAll(".view");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const langButtons = document.querySelectorAll(".lang-btn");
  const hotspotButtons = document.querySelectorAll(".hotspot");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const toast = document.getElementById("toast");
  const modal = document.getElementById("infoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const modalModeTitle = document.getElementById("modalModeTitle");
  const modalCounter = document.getElementById("modalCounter");
  const shortModeBtn = document.getElementById("shortModeBtn");
  const techModeBtn = document.getElementById("techModeBtn");
  const nextPartBtn = document.getElementById("nextPartBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const closeModalX = document.getElementById("closeModalX");
  const quizArea = document.getElementById("quizArea");
  const restartQuizBtn = document.getElementById("restartQuizBtn");
  
  document.addEventListener("DOMContentLoaded", init);
  
  function init() {
    applyLanguage();
    updateProgress();
  
    tabButtons.forEach((button) => {
      button.addEventListener("click", () => switchView(button.dataset.view));
    });
  
    langButtons.forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });
  
    hotspotButtons.forEach((button) => {
      button.addEventListener("click", () => openHotspot(button.dataset.id, button));
    });
  
    document.querySelector('[data-action="goExplore"]').addEventListener("click", () => switchView("exploreView"));
    document.querySelector('[data-action="resetProgress"]').addEventListener("click", resetProgress);
  
    shortModeBtn.addEventListener("click", () => setInfoMode("short"));
    techModeBtn.addEventListener("click", () => setInfoMode("technical"));
    nextPartBtn.addEventListener("click", openNextHotspot);
    closeModalBtn.addEventListener("click", closeModal);
    closeModalX.addEventListener("click", closeModal);
  
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  
    document.addEventListener("keydown", handleGlobalKeydown);
    restartQuizBtn.addEventListener("click", restartQuiz);
  
    renderQuiz();
  }
  
  function t(key) {
    return translations[currentLanguage][key];
  }
  
  function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    document.title = `${t("title")} – ${t("appName")}`;
  
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[currentLanguage][key]) {
        element.textContent = translations[currentLanguage][key];
      }
    });
  
    langButtons.forEach((button) => {
      const isActive = button.dataset.lang === currentLanguage;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  
    hotspotButtons.forEach((button, index) => {
      const id = button.dataset.id;
      button.setAttribute("aria-label", `Hotspot ${index + 1}: ${translations[currentLanguage].hotspots[id].title}`);
    });
  
    shortModeBtn.textContent = t("shortLabel");
    techModeBtn.textContent = t("technicalLabel");
    nextPartBtn.textContent = t("nextPart");
    closeModalBtn.textContent = t("close");
    closeModalX.setAttribute("aria-label", t("close"));
  
    updateProgress();
  
    if (activeHotspotId) {
      renderModalContent();
    }
  
    renderQuiz();
  }
  
  function setLanguage(language) {
    if (!translations[language]) return;
    currentLanguage = language;
    localStorage.setItem(STORAGE_KEYS.language, currentLanguage);
    applyLanguage();
  }
  
  function switchView(viewId) {
    views.forEach((view) => {
      view.classList.toggle("active-view", view.id === viewId);
    });
  
    tabButtons.forEach((button) => {
      const isActive = button.dataset.view === viewId;
      button.classList.toggle("active", isActive);
  
      if (isActive) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  
    const activeHeading = document.querySelector(`#${viewId} h2`);
    if (activeHeading) {
      activeHeading.setAttribute("tabindex", "-1");
      activeHeading.focus({ preventScroll: true });
    }
  
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  
  function openHotspot(id, trigger) {
    activeHotspotId = id;
    infoMode = "short";
    lastFocusedElement = trigger || document.querySelector(`[data-id="${id}"]`);
  
    if (!discovered.includes(id)) {
      discovered.push(id);
      saveDiscovered();
      showToast(t("discoveredToast"));
    }
  
    updateProgress();
    updateHotspotStates();
  
    modal.classList.remove("hidden");
    renderModalContent();
  
    setTimeout(() => {
      modalTitle.focus();
    }, 0);
  }
  
  function renderModalContent() {
    const hotspot = translations[currentLanguage].hotspots[activeHotspotId];
    const currentIndex = hotspotOrder.indexOf(activeHotspotId) + 1;
  
    modalTitle.textContent = hotspot.title;
    modalTitle.setAttribute("tabindex", "-1");
    modalCounter.textContent = t("partCounter")
      .replace("{current}", currentIndex)
      .replace("{total}", hotspotOrder.length);
  
    modalModeTitle.textContent = infoMode === "short" ? t("shortLabel") : t("technicalLabel");
    modalText.textContent = infoMode === "short" ? hotspot.short : hotspot.technical;
  
    shortModeBtn.classList.toggle("active", infoMode === "short");
    techModeBtn.classList.toggle("active", infoMode === "technical");
  }
  
  function setInfoMode(mode) {
    infoMode = mode;
    renderModalContent();
  }
  
  function openNextHotspot() {
    const currentIndex = hotspotOrder.indexOf(activeHotspotId);
    const nextIndex = (currentIndex + 1) % hotspotOrder.length;
    const nextId = hotspotOrder[nextIndex];
    const nextButton = document.querySelector(`.hotspot[data-id="${nextId}"]`);
    openHotspot(nextId, nextButton);
  }
  
  function closeModal() {
    modal.classList.add("hidden");
  
    hotspotButtons.forEach((button) => {
      button.classList.remove("active");
    });
  
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }
  
  function handleGlobalKeydown(event) {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  
    if (event.key === "Tab" && !modal.classList.contains("hidden")) {
      trapFocus(event);
    }
  }
  
  function trapFocus(event) {
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
  
    if (!focusableElements.length) return;
  
    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
  
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
  
  function loadDiscovered() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.discovered));
      return Array.isArray(saved) ? saved.filter((id) => hotspotOrder.includes(id)) : [];
    } catch {
      return [];
    }
  }
  
  function saveDiscovered() {
    localStorage.setItem(STORAGE_KEYS.discovered, JSON.stringify(discovered));
  }
  
  function updateProgress() {
    const count = discovered.length;
    const total = hotspotOrder.length;
    const percent = Math.round((count / total) * 100);
  
    progressText.textContent = t("progressText")
      .replace("{count}", count)
      .replace("{total}", total);
  
    progressFill.style.width = `${percent}%`;
    updateHotspotStates();
  }
  
  function updateHotspotStates() {
    hotspotButtons.forEach((button) => {
      const id = button.dataset.id;
      button.classList.toggle("discovered", discovered.includes(id));
      button.classList.toggle("active", id === activeHotspotId && !modal.classList.contains("hidden"));
    });
  }
  
  function resetProgress() {
    discovered = [];
    saveDiscovered();
    activeHotspotId = null;
    updateProgress();
    showToast(t("progressResetToast"));
  }
  
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
  
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 1800);
  }
  
  function renderQuiz() {
    const quiz = translations[currentLanguage].quiz;
  
    if (!quizArea) return;
  
    restartQuizBtn.classList.add("hidden");
  
    const question = quiz[quizIndex];
  
    quizArea.innerHTML = `
      <p class="quiz-meta">${t("questionCounter")
        .replace("{current}", quizIndex + 1)
        .replace("{total}", quiz.length)}</p>
      <h3>${question.question}</h3>
      <div class="answer-grid"></div>
      <p id="quizFeedback" class="feedback" aria-live="polite"></p>
      <button type="button" id="nextQuestionBtn" class="primary-btn hidden"></button>
    `;
  
    const answerGrid = quizArea.querySelector(".answer-grid");
  
    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-btn";
      button.textContent = answer;
      button.addEventListener("click", () => checkAnswer(index));
      answerGrid.appendChild(button);
    });
  
    quizArea.querySelector("#nextQuestionBtn").addEventListener("click", nextQuizStep);
    quizAnswered = false;
  }
  
  function checkAnswer(selectedIndex) {
    if (quizAnswered) return;
  
    quizAnswered = true;
  
    const quiz = translations[currentLanguage].quiz;
    const question = quiz[quizIndex];
    const feedback = document.getElementById("quizFeedback");
    const nextButton = document.getElementById("nextQuestionBtn");
    const answerButtons = quizArea.querySelectorAll(".answer-btn");
  
    answerButtons.forEach((button, index) => {
      button.disabled = true;
  
      if (index === question.correctIndex) {
        button.classList.add("correct");
      }
  
      if (index === selectedIndex && selectedIndex !== question.correctIndex) {
        button.classList.add("wrong");
      }
    });
  
    if (selectedIndex === question.correctIndex) {
      quizScore += 1;
      feedback.textContent = t("correct");
    } else {
      feedback.textContent = t("wrong").replace("{answer}", question.answers[question.correctIndex]);
    }
  
    nextButton.textContent = quizIndex === quiz.length - 1 ? t("showResult") : t("nextQuestion");
    nextButton.classList.remove("hidden");
    nextButton.focus();
  }
  
  function nextQuizStep() {
    const quiz = translations[currentLanguage].quiz;
  
    if (quizIndex < quiz.length - 1) {
      quizIndex += 1;
      renderQuiz();
    } else {
      showQuizResult();
    }
  }
  
  function showQuizResult() {
    const total = translations[currentLanguage].quiz.length;
    let resultMessage = t("quizResultLow");
  
    if (quizScore >= 4) {
      resultMessage = t("quizResultGood");
    } else if (quizScore >= 2) {
      resultMessage = t("quizResultMedium");
    }
  
    quizArea.innerHTML = `
      <h3>${t("quizResult")
        .replace("{score}", quizScore)
        .replace("{total}", total)}</h3>
      <p class="feedback">${resultMessage}</p>
    `;
  
    restartQuizBtn.classList.remove("hidden");
    restartQuizBtn.focus();
  }
  
  function restartQuiz() {
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    renderQuiz();
  }