const STORAGE_KEYS = {
    language: "dfbDampflokLanguage",
    discovered: "dfbDampflokDiscovered"
  };

  // Robuster Speicher: nutzt localStorage, weicht bei blockiertem
  // Storage (z. B. Privatmodus) auf einen In-Memory-Speicher aus.
  const safeStorage = (() => {
    const memory = {};
    let usable = false;
    try {
      const probe = "__dfb_probe__";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      usable = true;
    } catch {
      usable = false;
    }
    return {
      get(key) {
        try {
          return usable ? window.localStorage.getItem(key) : (memory[key] ?? null);
        } catch {
          return memory[key] ?? null;
        }
      },
      set(key, value) {
        memory[key] = value;
        try {
          if (usable) window.localStorage.setItem(key, value);
        } catch {
          /* bleibt im Memory abgelegt */
        }
      }
    };
  })();
  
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
      startButton: "Erkundung starten",
      qrHint: "Willkommen! Du hast den QR-Code an der Dampflok gescannt.",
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
      scoreLabel: "Punkte",
      streakLabel: "Serie",
      backToExplore: "Weiter erkunden",
      quizPerfect: "Perfekt! Alle Fragen richtig.",
      starsAria: "{score} von {total} Sternen",
      streakBonus: "Serie x{streak}!",
      allDiscoveredToast: "Geschafft – alle Bauteile entdeckt!",
      badgeLabel: "Alle Bauteile entdeckt",
      helpTitle: "Hilfe",
      helpStep1: "Tippe auf die Punkte im Bild.",
      helpStep2: "Lies die kurze Erklärung.",
      helpStep3: "Öffne bei Interesse die technische Erklärung.",
      helpStep4: "Löse danach das Quiz.",
      accessTitle: "Barrierefreiheit",
      accessText: "Die App kann auch mit Tastatur und Screenreader bedient werden.",
      feedbackTitle: "Feedback",
      feedbackRatingLabel: "Wie hat dir die App gefallen?",
      feedbackRatingUp: "Gut",
      feedbackRatingDown: "Nicht so gut",
      feedbackCommentGood: "Was hat dir gefallen?",
      feedbackCommentBad: "Was k\u00f6nnen wir verbessern?",
      feedbackDateLabel: "Besuchsdatum",
      feedbackOptional: "(optional)",
      feedbackDatePlaceholder: "TT.MM.JJJJ",
      feedbackDateHint: "Format: TT.MM.JJJJ",
      feedbackRequiredNote: "Pflichtfeld",
      feedbackSubmit: "Feedback senden",
      feedbackErrorRating: "Bitte w\u00e4hle eine Bewertung.",
      feedbackErrorDate: "Bitte gib das Datum im Format TT.MM.JJJJ ein.",
      feedbackThanks: "Danke f\u00fcr dein Feedback!",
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
        },
        {
          question: "Was passiert mit dem Wasser im heissen Kessel?",
          answers: ["Es gefriert", "Es wird zu Dampf", "Es bleibt kalt", "Es wird zu Kohle"],
          correctIndex: 1
        },
        { question: "Wozu dient der Schornstein?", answers: ["Er erzeugt Zug f\u00fcrs Feuer und f\u00fchrt den Rauch ab", "Er speichert die Kohle", "Er treibt die R\u00e4der an", "Er k\u00fchlt den Dampf"], correctIndex: 0 },
        { question: "Wo wird der Wasservorrat mitgef\u00fchrt?", answers: ["Im Schornstein", "In der Feuerb\u00fcchse", "Im Kolben", "Im Wasserkasten"], correctIndex: 3 },
        { question: "Wozu dienen die Siederohre?", answers: ["Sie transportieren Kohle", "Sie bremsen die Lok", "Sie leiten heisse Rauchgase durchs Wasser und erhitzen es", "Sie machen den Pfeifton"], correctIndex: 2 }
      ]
    },
  
    fr: {
      appName: "Application découverte DFB",
      title: "La locomotive à vapeur",
      startTitle: "La locomotive à vapeur",
      startSubtitle: "Découvre le fonctionnement d’une locomotive à vapeur",
      startButton: "Commencer l’exploration",
      qrHint: "Bienvenue ! Tu as scanné le code QR sur la locomotive.",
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
      scoreLabel: "Points",
      streakLabel: "Série",
      backToExplore: "Continuer l’exploration",
      quizPerfect: "Parfait ! Toutes les réponses sont correctes.",
      starsAria: "{score} étoiles sur {total}",
      streakBonus: "Série x{streak} !",
      allDiscoveredToast: "Bravo – toutes les pièces sont découvertes !",
      badgeLabel: "Toutes les pièces découvertes",
      helpTitle: "Aide",
      helpStep1: "Touche les points sur l’image.",
      helpStep2: "Lis l’explication courte.",
      helpStep3: "Ouvre l’explication technique si tu veux en savoir plus.",
      helpStep4: "Résous ensuite le quiz.",
      accessTitle: "Accessibilité",
      accessText: "L’application peut aussi être utilisée avec un clavier et un lecteur d’écran.",
      feedbackTitle: "Ton avis",
      feedbackRatingLabel: "L\u2019application t\u2019a-t-elle plu ?",
      feedbackRatingUp: "Bien",
      feedbackRatingDown: "Pas vraiment",
      feedbackCommentGood: "Qu\u2019est-ce qui t\u2019a plu ?",
      feedbackCommentBad: "Que pouvons-nous am\u00e9liorer ?",
      feedbackDateLabel: "Date de la visite",
      feedbackOptional: "(facultatif)",
      feedbackDatePlaceholder: "JJ.MM.AAAA",
      feedbackDateHint: "Format : JJ.MM.AAAA",
      feedbackRequiredNote: "Champ obligatoire",
      feedbackSubmit: "Envoyer l\u2019avis",
      feedbackErrorRating: "Choisis une \u00e9valuation.",
      feedbackErrorDate: "Saisis la date au format JJ.MM.AAAA.",
      feedbackThanks: "Merci pour ton retour !",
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
        },
        {
          question: "Qu’arrive-t-il à l’eau dans la chaudière chaude ?",
          answers: ["Elle gèle", "Elle se transforme en vapeur", "Elle reste froide", "Elle devient du charbon"],
          correctIndex: 1
        },
        { question: "\u00c0 quoi sert la chemin\u00e9e ?", answers: ["Elle cr\u00e9e le tirage pour le feu et \u00e9vacue la fum\u00e9e", "Elle stocke le charbon", "Elle entra\u00eene les roues", "Elle refroidit la vapeur"], correctIndex: 0 },
        { question: "O\u00f9 la r\u00e9serve d\u2019eau est-elle transport\u00e9e ?", answers: ["Dans la chemin\u00e9e", "Dans le foyer", "Dans le piston", "Dans la caisse \u00e0 eau"], correctIndex: 3 },
        { question: "\u00c0 quoi servent les tubes \u00e0 fum\u00e9e ?", answers: ["Ils transportent le charbon", "Ils freinent la locomotive", "Ils conduisent les gaz chauds \u00e0 travers l\u2019eau et la chauffent", "Ils produisent le sifflet"], correctIndex: 2 }
      ]
    },
    en: {
      appName: "DFB Explorer App",
      title: "The Steam Locomotive",
      startTitle: "The Steam Locomotive",
      startSubtitle: "Discover how a steam locomotive works",
      startButton: "Start exploring",
      qrHint: "Welcome! You scanned the QR code on the locomotive.",
      navStart: "Home",
      navExplore: "Explore",
      navQuiz: "Quiz",
      navHelp: "Help",
      exploreTitle: "Explore",
      exploreHint: "Tap a point to learn more.",
      imageTitle: "Interactive image of the steam locomotive",
      progressTitle: "Progress",
      progressText: "You have discovered {count} of {total} parts",
      resetProgress: "Reset progress",
      discoveredToast: "Part discovered",
      progressResetToast: "Progress reset",
      shortLabel: "In brief",
      technicalLabel: "Technical detail",
      nextPart: "Next part",
      close: "Close",
      partCounter: "Part {current} of {total}",
      quizTitle: "Quiz",
      quizIntro: "Test your knowledge of the steam locomotive.",
      questionCounter: "Question {current} of {total}",
      correct: "Correct!",
      wrong: "Not quite. The correct answer is: {answer}",
      nextQuestion: "Next question",
      showResult: "Show result",
      quizResult: "You answered {score} of {total} questions correctly.",
      quizResultGood: "Very good! You already understand the steam locomotive well.",
      quizResultMedium: "Well done. Take another look at some of the parts.",
      quizResultLow: "That's a start. Discover the hotspots first and try again.",
      restartQuiz: "Restart quiz",
      scoreLabel: "Points",
      streakLabel: "Streak",
      backToExplore: "Keep exploring",
      quizPerfect: "Perfect! All answers correct.",
      starsAria: "{score} of {total} stars",
      streakBonus: "Streak x{streak}!",
      allDiscoveredToast: "Done \u2013 all parts discovered!",
      badgeLabel: "All parts discovered",
      helpTitle: "Help",
      helpStep1: "Tap the points on the image.",
      helpStep2: "Read the short explanation.",
      helpStep3: "Open the technical explanation if you want to know more.",
      helpStep4: "Then take the quiz.",
      accessTitle: "Accessibility",
      accessText: "The app can also be used with a keyboard and screen reader.",
      feedbackTitle: "Feedback",
      feedbackRatingLabel: "How did you like the app?",
      feedbackRatingUp: "Good",
      feedbackRatingDown: "Not so good",
      feedbackCommentGood: "What did you like?",
      feedbackCommentBad: "What can we improve?",
      feedbackDateLabel: "Date of visit",
      feedbackOptional: "(optional)",
      feedbackDatePlaceholder: "DD.MM.YYYY",
      feedbackDateHint: "Format: DD.MM.YYYY",
      feedbackRequiredNote: "Required field",
      feedbackSubmit: "Send feedback",
      feedbackErrorRating: "Please choose a rating.",
      feedbackErrorDate: "Please enter the date in the format DD.MM.YYYY.",
      feedbackThanks: "Thanks for your feedback!",
      hotspots: {
        chimney: { title: "Chimney", short: "Smoke and exhaust gases leave the locomotive upwards through the chimney.", technical: "The chimney supports the draught of the flue gases. Hot gases flow better through the tubes and the fire stays strong." },
        smokebox: { title: "Smokebox", short: "The hot flue gases gather in the smokebox before they escape through the chimney.", technical: "The smokebox sits at the front of the boiler. Gases from the tubes are collected there and directed towards the chimney." },
        water: { title: "Water", short: "The boiler contains water. It is heated and turns into steam.", technical: "The water surrounds the heating and smoke tubes. Heat transfer raises the temperature until enough steam forms." },
        steam: { title: "Steam", short: "The hot steam provides the force that later moves the piston.", technical: "Steam is under pressure. This pressure is directed to the cylinders and converted into movement there." },
        tubes: { title: "Heating and smoke tubes", short: "Hot flue gases flow through the tubes and give off heat to the water.", technical: "The many tubes increase the heating surface in the boiler, so more heat can be transferred to the water." },
        firebox: { title: "Firebox", short: "Coal is burned in the firebox. The heat warms the water in the boiler.", technical: "The firebox produces very hot flue gases. They flow through the heating and smoke tubes and pass their heat to the boiler water." },
        piston: { title: "Piston", short: "The steam pushes the piston back and forth. This creates movement.", technical: "In the cylinder, steam pressure acts alternately on both sides of the piston. The straight movement is transferred to the wheels via rods." },
        couplingWheel: { title: "Coupled wheel", short: "The coupled wheel links several wheels so they turn together.", technical: "Coupling rods transfer the movement between the wheels, spreading the driving force better onto the rails." },
        drivingWheel: { title: "Driving wheel", short: "The driving wheel brings the force to the rail and moves the locomotive forward.", technical: "The piston movement is transferred to the driving wheel via connecting rods. Grip between wheel and rail creates tractive force." }
      },
      quiz: [
        { question: "Where is the heat produced?", answers: ["In the firebox", "In the chimney", "In the driving wheel", "In the smokebox"], correctIndex: 0 },
        { question: "What is heated in the boiler?", answers: ["Sand", "Water", "Oil", "Air"], correctIndex: 1 },
        { question: "What moves the piston?", answers: ["Cold wind", "Steam under pressure", "The coupled wheel alone", "The chimney"], correctIndex: 1 },
        { question: "What are the driving wheels for?", answers: ["They store water", "They produce smoke", "They transfer force to the rails", "They cool the boiler"], correctIndex: 2 },
        { question: "What happens to the water in the hot boiler?", answers: ["It freezes", "It turns into steam", "It stays cold", "It turns into coal"], correctIndex: 1 },
        { question: "What is the chimney for?", answers: ["It creates draught for the fire and carries away the smoke", "It stores the coal", "It drives the wheels", "It cools the steam"], correctIndex: 0 },
        { question: "Where is the water supply carried?", answers: ["In the chimney", "In the firebox", "In the piston", "In the water tank"], correctIndex: 3 },
        { question: "What are the boiler tubes for?", answers: ["They transport coal", "They brake the locomotive", "They lead hot flue gases through the water and heat it", "They make the whistle sound"], correctIndex: 2 }
      ]
    },
    it: {
      appName: "App scopri DFB",
      title: "La locomotiva a vapore",
      startTitle: "La locomotiva a vapore",
      startSubtitle: "Scopri come funziona una locomotiva a vapore",
      startButton: "Inizia l'esplorazione",
      qrHint: "Benvenuto! Hai scansionato il codice QR sulla locomotiva.",
      navStart: "Inizio",
      navExplore: "Esplora",
      navQuiz: "Quiz",
      navHelp: "Aiuto",
      exploreTitle: "Esplora",
      exploreHint: "Tocca un punto per saperne di pi\u00f9.",
      imageTitle: "Immagine interattiva della locomotiva a vapore",
      progressTitle: "Progresso",
      progressText: "Hai scoperto {count} di {total} parti",
      resetProgress: "Azzera il progresso",
      discoveredToast: "Parte scoperta",
      progressResetToast: "Progresso azzerato",
      shortLabel: "In breve",
      technicalLabel: "Dettaglio tecnico",
      nextPart: "Parte successiva",
      close: "Chiudi",
      partCounter: "Parte {current} di {total}",
      quizTitle: "Quiz",
      quizIntro: "Metti alla prova le tue conoscenze sulla locomotiva a vapore.",
      questionCounter: "Domanda {current} di {total}",
      correct: "Corretto!",
      wrong: "Non proprio. La risposta corretta \u00e8: {answer}",
      nextQuestion: "Domanda successiva",
      showResult: "Mostra il risultato",
      quizResult: "Hai risposto correttamente a {score} di {total} domande.",
      quizResultGood: "Molto bene! Hai gi\u00e0 capito bene la locomotiva a vapore.",
      quizResultMedium: "Ben fatto. Guarda ancora alcune parti.",
      quizResultLow: "\u00c8 un inizio. Scopri prima i punti interattivi e riprova.",
      restartQuiz: "Ripeti il quiz",
      scoreLabel: "Punti",
      streakLabel: "Serie",
      backToExplore: "Continua a esplorare",
      quizPerfect: "Perfetto! Tutte le risposte corrette.",
      starsAria: "{score} stelle su {total}",
      streakBonus: "Serie x{streak}!",
      allDiscoveredToast: "Fatto \u2013 tutte le parti scoperte!",
      badgeLabel: "Tutte le parti scoperte",
      helpTitle: "Aiuto",
      helpStep1: "Tocca i punti sull'immagine.",
      helpStep2: "Leggi la breve spiegazione.",
      helpStep3: "Apri la spiegazione tecnica se vuoi saperne di pi\u00f9.",
      helpStep4: "Poi risolvi il quiz.",
      accessTitle: "Accessibilit\u00e0",
      accessText: "L'app pu\u00f2 essere usata anche con tastiera e screen reader.",
      feedbackTitle: "Il tuo feedback",
      feedbackRatingLabel: "Ti \u00e8 piaciuta l\u2019app?",
      feedbackRatingUp: "S\u00ec",
      feedbackRatingDown: "Non molto",
      feedbackCommentGood: "Cosa ti \u00e8 piaciuto?",
      feedbackCommentBad: "Cosa possiamo migliorare?",
      feedbackDateLabel: "Data della visita",
      feedbackOptional: "(facoltativo)",
      feedbackDatePlaceholder: "GG.MM.AAAA",
      feedbackDateHint: "Formato: GG.MM.AAAA",
      feedbackRequiredNote: "Campo obbligatorio",
      feedbackSubmit: "Invia feedback",
      feedbackErrorRating: "Scegli una valutazione.",
      feedbackErrorDate: "Inserisci la data nel formato GG.MM.AAAA.",
      feedbackThanks: "Grazie per il tuo feedback!",
      hotspots: {
        chimney: { title: "Fumaiolo", short: "Fumo e gas di scarico escono verso l'alto dalla locomotiva attraverso il fumaiolo.", technical: "Il fumaiolo favorisce il tiraggio dei gas. I gas caldi fluiscono meglio nei tubi e il fuoco resta vivo." },
        smokebox: { title: "Camera a fumo", short: "I gas caldi si raccolgono nella camera a fumo prima di uscire dal fumaiolo.", technical: "La camera a fumo si trova davanti alla caldaia. I gas dei tubi vi si raccolgono e vengono diretti verso il fumaiolo." },
        water: { title: "Acqua", short: "Nella caldaia c'\u00e8 acqua. Viene riscaldata e si trasforma in vapore.", technical: "L'acqua circonda i tubi di riscaldamento e del fumo. Il calore aumenta la temperatura fino a formare vapore." },
        steam: { title: "Vapore", short: "Il vapore caldo fornisce la forza che poi muove il pistone.", technical: "Il vapore \u00e8 in pressione. Questa pressione viene condotta ai cilindri e trasformata in movimento." },
        tubes: { title: "Tubi di riscaldamento e del fumo", short: "I gas caldi passano nei tubi e cedono calore all'acqua.", technical: "I numerosi tubi aumentano la superficie di riscaldamento, cos\u00ec si trasferisce pi\u00f9 calore all'acqua." },
        firebox: { title: "Focolare", short: "Nel focolare brucia il carbone. Il calore riscalda l'acqua nella caldaia.", technical: "Il focolare produce gas molto caldi. Passano nei tubi e cedono il loro calore all'acqua della caldaia." },
        piston: { title: "Pistone", short: "Il vapore spinge il pistone avanti e indietro. Cos\u00ec nasce il movimento.", technical: "Nel cilindro la pressione del vapore agisce in modo alternato sui due lati del pistone. Il movimento \u00e8 trasmesso alle ruote tramite le bielle." },
        couplingWheel: { title: "Ruota accoppiata", short: "La ruota accoppiata collega pi\u00f9 ruote in modo che girino insieme.", technical: "Le bielle di accoppiamento trasmettono il movimento tra le ruote, distribuendo meglio la forza sui binari." },
        drivingWheel: { title: "Ruota motrice", short: "La ruota motrice porta la forza sul binario e fa avanzare la locomotiva.", technical: "Il movimento del pistone \u00e8 trasmesso alla ruota motrice tramite le bielle. L'aderenza tra ruota e rotaia crea la forza di trazione." }
      },
      quiz: [
        { question: "Dove viene prodotto il calore?", answers: ["Nel focolare", "Nel fumaiolo", "Nella ruota motrice", "Nella camera a fumo"], correctIndex: 0 },
        { question: "Che cosa viene riscaldato nella caldaia?", answers: ["Sabbia", "Acqua", "Olio", "Aria"], correctIndex: 1 },
        { question: "Che cosa muove il pistone?", answers: ["Vento freddo", "Vapore in pressione", "La ruota accoppiata da sola", "Il fumaiolo"], correctIndex: 1 },
        { question: "A cosa servono le ruote motrici?", answers: ["Immagazzinano acqua", "Producono fumo", "Trasmettono la forza ai binari", "Raffreddano la caldaia"], correctIndex: 2 },
        { question: "Che cosa succede all'acqua nella caldaia calda?", answers: ["Si congela", "Si trasforma in vapore", "Resta fredda", "Diventa carbone"], correctIndex: 1 },
        { question: "A cosa serve il fumaiolo?", answers: ["Crea il tiraggio per il fuoco e porta via il fumo", "Immagazzina il carbone", "Aziona le ruote", "Raffredda il vapore"], correctIndex: 0 },
        { question: "Dove viene trasportata la scorta d\u2019acqua?", answers: ["Nel fumaiolo", "Nel focolare", "Nel pistone", "Nella cassa d\u2019acqua"], correctIndex: 3 },
        { question: "A cosa servono i tubi bollitori?", answers: ["Trasportano il carbone", "Frenano la locomotiva", "Conducono i gas caldi attraverso l\u2019acqua e la riscaldano", "Producono il fischio"], correctIndex: 2 }
      ]
    }
  };
  
  let currentLanguage = safeStorage.get(STORAGE_KEYS.language) || "de";
  let discovered = loadDiscovered();
  let activeHotspotId = null;
  let infoMode = "short";
  let lastFocusedElement = null;
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizStreak = 0;
  let quizBestStreak = 0;
  
  const views = document.querySelectorAll(".view");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const langButtons = document.querySelectorAll(".lang-btn");
  const hotspotButtons = document.querySelectorAll(".hotspot");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.getElementById("progressBar");
  const progressCard = document.querySelector(".progress-card");
  const discoverBadge = document.getElementById("discoverBadge");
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
    initLanguageMenu();
    initFeedbackForm();
  
    renderQuiz();
  }
  
  function initLanguageMenu() {
    const toggle = document.getElementById("langToggle");
    const menu = document.getElementById("langMenu");
    if (!toggle || !menu) return;
  
    function closeMenu() {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      menu.hidden = open;
      toggle.setAttribute("aria-expanded", String(!open));
    });
  
    menu.querySelectorAll(".lang-btn").forEach((button) => {
      button.addEventListener("click", () => {
        closeMenu();
        toggle.focus();
      });
    });
  
    document.addEventListener("click", (event) => {
      if (!toggle.contains(event.target) && !menu.contains(event.target)) {
        closeMenu();
      }
    });
  
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });
  }
  
  function initFeedbackForm() {
    const form = document.getElementById("feedbackForm");
    if (!form) return;
  
    const commentField = document.getElementById("comment");
    const countValue = document.getElementById("commentCountValue");
  
    form.querySelectorAll('input[name="rating"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        document.getElementById("ratingError").hidden = true;
        updateFeedbackCommentLabel();
      });
    });
  
    commentField.addEventListener("input", () => {
      countValue.textContent = String(commentField.value.length);
    });
  
    form.addEventListener("submit", handleFeedbackSubmit);
  }
  
  function updateFeedbackCommentLabel() {
    const checked = document.querySelector('input[name="rating"]:checked');
    const commentBlock = document.getElementById("commentBlock");
    if (!commentBlock) return;
  
    if (checked) {
      commentBlock.hidden = false;
      document.getElementById("commentLabel").textContent =
        checked.value === "up" ? t("feedbackCommentGood") : t("feedbackCommentBad");
    } else {
      commentBlock.hidden = true;
    }
  }
  
  function isValidDate(value) {
    const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value);
    if (!match) return false;
    const day = Number(match[1]);
    const month = Number(match[2]);
    return month >= 1 && month <= 12 && day >= 1 && day <= 31;
  }
  
  function handleFeedbackSubmit(event) {
    event.preventDefault();
  
    const form = event.target;
    const ratingError = document.getElementById("ratingError");
    const dateInput = document.getElementById("visitDate");
    const dateError = document.getElementById("dateError");
    const message = document.getElementById("feedbackMessage");
    let valid = true;
  
    const checked = form.querySelector('input[name="rating"]:checked');
    if (!checked) {
      ratingError.textContent = t("feedbackErrorRating");
      ratingError.hidden = false;
      valid = false;
    } else {
      ratingError.hidden = true;
    }
  
    if (dateInput.value.trim() !== "" && !isValidDate(dateInput.value.trim())) {
      dateError.textContent = t("feedbackErrorDate");
      dateError.hidden = false;
      dateInput.setAttribute("aria-invalid", "true");
      valid = false;
    } else {
      dateError.hidden = true;
      dateInput.removeAttribute("aria-invalid");
    }
  
    if (!valid) return;
  
    // Prototyp: Es werden keine Daten gespeichert oder gesendet.
    form.reset();
    document.getElementById("commentCountValue").textContent = "0";
    updateFeedbackCommentLabel();
    message.textContent = t("feedbackThanks");
    message.hidden = false;
    message.focus();
  }
  
  function t(key) {
    return translations[currentLanguage][key];
  }
  
  function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    const langCurrent = document.getElementById("langCurrent");
    if (langCurrent) langCurrent.textContent = currentLanguage.toUpperCase();
    document.title = `${t("title")} – ${t("appName")}`;
  
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[currentLanguage][key]) {
        element.textContent = translations[currentLanguage][key];
      }
    });
  
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (translations[currentLanguage][key]) {
        element.setAttribute("placeholder", translations[currentLanguage][key]);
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
  
    updateFeedbackCommentLabel();
    renderQuiz();
  }
  
  function setLanguage(language) {
    if (!translations[language]) return;
    currentLanguage = language;
    safeStorage.set(STORAGE_KEYS.language, currentLanguage);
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
      const saved = JSON.parse(safeStorage.get(STORAGE_KEYS.discovered));
      return Array.isArray(saved) ? saved.filter((id) => hotspotOrder.includes(id)) : [];
    } catch {
      return [];
    }
  }
  
  function saveDiscovered() {
    safeStorage.set(STORAGE_KEYS.discovered, JSON.stringify(discovered));
  }
  
  function updateProgress() {
    const count = discovered.length;
    const total = hotspotOrder.length;
    const percent = Math.round((count / total) * 100);
  
    progressText.textContent = t("progressText")
      .replace("{count}", count)
      .replace("{total}", total);
  
    progressFill.style.width = `${percent}%`;
    if (progressBar) progressBar.setAttribute("aria-valuenow", String(percent));

    const complete = count === total && total > 0;
    if (progressCard) progressCard.classList.toggle("complete", complete);
    if (discoverBadge) {
      discoverBadge.textContent = t("badgeLabel");
      discoverBadge.hidden = !complete;
    }
    if (complete && !updateProgress.celebrated) {
      updateProgress.celebrated = true;
      showToast(t("allDiscoveredToast"));
    }
    if (!complete) {
      updateProgress.celebrated = false;
    }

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
    const percent = Math.round((quizIndex / quiz.length) * 100);

    quizArea.innerHTML = `
      <div class="quiz-progress" aria-hidden="true"><div style="width:${percent}%"></div></div>
      <div class="quiz-scoreboard">
        <span class="quiz-meta">${t("questionCounter")
          .replace("{current}", quizIndex + 1)
          .replace("{total}", quiz.length)}</span>
        <span class="quiz-stats">
          <span class="quiz-chip">${t("scoreLabel")}: <strong id="quizScoreValue">${quizScore}</strong></span>
          <span class="quiz-chip quiz-streak" id="quizStreakChip" data-active="${quizStreak > 1}">${t("streakLabel")}: <strong id="quizStreakValue">${quizStreak}</strong></span>
        </span>
      </div>
      <h3 id="quizQuestion" tabindex="-1">${question.question}</h3>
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
      quizStreak += 1;
      quizBestStreak = Math.max(quizBestStreak, quizStreak);

      let message = t("correct");
      if (quizStreak >= 2) {
        message += " " + t("streakBonus").replace("{streak}", quizStreak);
      }
      feedback.textContent = message;
      feedback.classList.add("feedback-correct");
      feedback.classList.remove("feedback-wrong");
      pulseScore();
    } else {
      quizStreak = 0;
      feedback.textContent = t("wrong").replace("{answer}", question.answers[question.correctIndex]);
      feedback.classList.add("feedback-wrong");
      feedback.classList.remove("feedback-correct");
    }

    const scoreValue = document.getElementById("quizScoreValue");
    if (scoreValue) scoreValue.textContent = quizScore;
    const streakValue = document.getElementById("quizStreakValue");
    if (streakValue) streakValue.textContent = quizStreak;
    const streakChip = document.getElementById("quizStreakChip");
    if (streakChip) streakChip.dataset.active = String(quizStreak > 1);

    nextButton.textContent = quizIndex === quiz.length - 1 ? t("showResult") : t("nextQuestion");
    nextButton.classList.remove("hidden");
    nextButton.focus();
  }

  function pulseScore() {
    const scoreValue = document.getElementById("quizScoreValue");
    if (!scoreValue) return;
    scoreValue.classList.remove("score-pulse");
    // Reflow erzwingen, damit die Animation erneut startet
    void scoreValue.offsetWidth;
    scoreValue.classList.add("score-pulse");
  }

  function nextQuizStep() {
    const quiz = translations[currentLanguage].quiz;

    if (quizIndex < quiz.length - 1) {
      quizIndex += 1;
      renderQuiz();
      document.getElementById("quizQuestion")?.focus();
    } else {
      showQuizResult();
    }
  }

  function showQuizResult() {
    const total = translations[currentLanguage].quiz.length;
    const percent = Math.round((quizScore / total) * 100);

    let resultMessage = t("quizResultLow");
    const isPerfect = quizScore === total;
    if (isPerfect) {
      resultMessage = t("quizPerfect");
    } else if (quizScore >= Math.ceil(total * 0.7)) {
      resultMessage = t("quizResultGood");
    } else if (quizScore >= Math.ceil(total * 0.4)) {
      resultMessage = t("quizResultMedium");
    }

    let stars = "";
    for (let i = 0; i < total; i += 1) {
      stars += `<span class="star ${i < quizScore ? "filled" : ""}" aria-hidden="true">${i < quizScore ? "\u2605" : "\u2606"}</span>`;
    }

    quizArea.innerHTML = `
      <div class="quiz-result">
        <div class="result-ring" style="--p:${percent}" role="img" aria-label="${percent}%">
          <span class="result-percent">${percent}%</span>
        </div>
        <p class="star-rating" role="img" aria-label="${t("starsAria")
          .replace("{score}", quizScore)
          .replace("{total}", total)}">${stars}</p>
        <h3>${t("quizResult")
          .replace("{score}", quizScore)
          .replace("{total}", total)}</h3>
        ${isPerfect ? `<img class="perfect-image" src="image/perfect.jpg" alt="${t("quizPerfect")}" loading="lazy" />` : ""}
        <p class="feedback feedback-correct">${resultMessage}</p>
        <button type="button" id="backToExploreBtn" class="secondary-btn">${t("backToExplore")}</button>
      </div>
    `;

    quizArea.querySelector("#backToExploreBtn").addEventListener("click", () => switchView("exploreView"));

    restartQuizBtn.classList.remove("hidden");
    restartQuizBtn.focus();
  }

  function restartQuiz() {
    quizIndex = 0;
    quizScore = 0;
    quizStreak = 0;
    quizAnswered = false;
    renderQuiz();
    document.getElementById("quizQuestion")?.focus();
  }