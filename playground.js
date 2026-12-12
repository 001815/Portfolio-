/* =====================================================
   JAVASCRIPT CODE LAB
   - Real code execution inside a sandboxed Web Worker
   - Visible + hidden test cases, console capture, timeout
   - Hints, solutions, saved drafts and progress
   - Fully bilingual (EN / FR), follows the site language
   ===================================================== */
(() => {
  "use strict";

  /* ---------- Helpers ---------- */
  const lang = () => ((document.documentElement.lang || "en").toLowerCase().startsWith("fr") ? "fr" : "en");
  const pick = (v) => (v && typeof v === "object" ? (v[lang()] ?? v.en) : v);

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* storage unavailable */ } }
  };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  /* ---------- Interface strings ---------- */
  const STR = {
    eyebrow: { en: "VADEN JONG · CODE LAB", fr: "VADEN JONG · LABO DE CODE" },
    title: { en: "JavaScript Code Lab", fr: "Laboratoire de code JavaScript" },
    close: { en: "Close", fr: "Fermer" },
    challenges: { en: "Challenges", fr: "Défis" },
    progress: { en: "{n} / {total} solved", fr: "{n} / {total} résolus" },
    easy: { en: "Easy", fr: "Facile" },
    medium: { en: "Medium", fr: "Moyen" },
    solved: { en: "Solved", fr: "Résolu" },
    yourCode: { en: "Your code", fr: "Votre code" },
    run: { en: "Run tests", fr: "Lancer les tests" },
    running: { en: "Running…", fr: "Exécution…" },
    reset: { en: "Reset code", fr: "Réinitialiser" },
    hint: { en: "Hint", fr: "Indice" },
    noMoreHints: { en: "No more hints", fr: "Plus d’indices" },
    showSolution: { en: "Show solution", fr: "Voir la solution" },
    hideSolution: { en: "Hide solution", fr: "Masquer la solution" },
    confirmSolution: { en: "Click again to reveal", fr: "Cliquez à nouveau pour afficher" },
    confirmReset: { en: "Click again to confirm", fr: "Cliquez à nouveau pour confirmer" },
    resetProgress: { en: "Reset progress", fr: "Réinitialiser la progression" },
    solutionTitle: { en: "Reference solution", fr: "Solution de référence" },
    results: { en: "Test results", fr: "Résultats des tests" },
    emptyResults: { en: "Press “Run tests” (Ctrl + Enter) to check your code.", fr: "Appuyez sur « Lancer les tests » (Ctrl + Entrée) pour vérifier votre code." },
    allPassed: { en: "All {n} tests passed — challenge solved!", fr: "Les {n} tests sont réussis — défi résolu !" },
    somePassed: { en: "{p} of {n} tests passed. Keep going!", fr: "{p} tests sur {n} réussis. Continuez !" },
    next: { en: "Next challenge →", fr: "Défi suivant →" },
    finished: { en: "You have completed every challenge. Well done!", fr: "Vous avez terminé tous les défis. Bravo !" },
    input: { en: "Call", fr: "Appel" },
    expected: { en: "Expected", fr: "Attendu" },
    received: { en: "Received", fr: "Obtenu" },
    hiddenTest: { en: "Hidden test", fr: "Test caché" },
    hiddenFail: { en: "This hidden test failed. Try other inputs such as empty values or negatives.", fr: "Ce test caché a échoué. Essayez d’autres entrées (valeurs vides, négatifs…)." },
    timeout: { en: "Time limit exceeded. Check your code for an infinite loop.", fr: "Temps dépassé. Vérifiez qu’il n’y a pas de boucle infinie." },
    missing: { en: "Could not find a function named {fn}. Keep the function name unchanged.", fr: "Impossible de trouver une fonction nommée {fn}. Gardez ce nom de fonction." },
    errorPrefix: { en: "Your code has an error: {msg}", fr: "Votre code contient une erreur : {msg}" },
    unsupported: { en: "Your browser cannot run the sandbox (Web Workers are unavailable).", fr: "Votre navigateur ne peut pas exécuter le bac à sable (Web Workers indisponibles)." },
    thrown: { en: "Threw an error: {msg}", fr: "Erreur levée : {msg}" },
    consoleTitle: { en: "Console output", fr: "Sortie console" },
    consoleEmpty: { en: "Nothing printed. Use console.log() to debug your code.", fr: "Rien d’affiché. Utilisez console.log() pour déboguer votre code." },
    runtime: { en: "Ran in {ms} ms", fr: "Exécuté en {ms} ms" },
    footer: { en: "Your code runs in your browser inside an isolated worker. Nothing is sent anywhere.", fr: "Votre code s’exécute dans votre navigateur, dans un worker isolé. Rien n’est envoyé ailleurs." },
    shortcuts: { en: "Ctrl + Enter to run · Tab to indent · Esc to leave the editor", fr: "Ctrl + Entrée pour lancer · Tab pour indenter · Échap pour quitter l’éditeur" }
  };

  const s = (key, vars) => {
    let text = pick(STR[key]) || key;
    if (vars) text = text.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
    return text;
  };

  /* ---------- Challenges ---------- */
  const fizz = (n) => Array.from({ length: n }, (_, i) => {
    const x = i + 1;
    return x % 15 === 0 ? "FizzBuzz" : x % 3 === 0 ? "Fizz" : x % 5 === 0 ? "Buzz" : String(x);
  });

  const CHALLENGES = [
    {
      id: "add", level: "easy", fn: "add", params: "a, b",
      title: { en: "Add two numbers", fr: "Additionner deux nombres" },
      prompt: { en: "Return the sum of the two numbers a and b.", fr: "Renvoyez la somme des deux nombres a et b." },
      hints: [
        { en: "Use the + operator.", fr: "Utilisez l’opérateur +." },
        { en: "The body is one line: return a + b;", fr: "Le corps tient en une ligne : return a + b;" }
      ],
      solution: "function add(a, b) {\n  return a + b;\n}",
      tests: [[[3, 4], 7], [[-2, 5], 3], [[0, 0], 0], [[1.5, 2.5], 4], [[100, 250], 350, true]]
    },
    {
      id: "reverse", level: "easy", fn: "reverseString", params: "value",
      title: { en: "Reverse a string", fr: "Inverser une chaîne" },
      prompt: { en: "Return the text written backwards. reverseString(\"hello\") must return \"olleh\".", fr: "Renvoyez le texte écrit à l’envers. reverseString(\"hello\") doit renvoyer \"olleh\"." },
      hints: [
        { en: "Strings have no reverse(), but arrays do. Try split(\"\").", fr: "Les chaînes n’ont pas de reverse(), mais les tableaux oui. Essayez split(\"\")." },
        { en: "Chain three methods: split(\"\"), reverse(), join(\"\").", fr: "Enchaînez trois méthodes : split(\"\"), reverse(), join(\"\")." }
      ],
      solution: "function reverseString(value) {\n  return value.split(\"\").reverse().join(\"\");\n}",
      tests: [[["hello"], "olleh"], [[""], ""], [["a"], "a"], [["JavaScript"], "tpircSavaJ"], [["racecar!"], "!racecar", true]]
    },
    {
      id: "even", level: "easy", fn: "isEven", params: "number",
      title: { en: "Check an even number", fr: "Vérifier un nombre pair" },
      prompt: { en: "Return true if the number is even, otherwise false. Zero and negative numbers count too.", fr: "Renvoyez true si le nombre est pair, sinon false. Zéro et les nombres négatifs comptent aussi." },
      hints: [
        { en: "The remainder operator % gives the rest of a division.", fr: "L’opérateur reste % donne le reste d’une division." },
        { en: "An even number has a remainder of 0 when divided by 2.", fr: "Un nombre pair a un reste de 0 quand on le divise par 2." }
      ],
      solution: "function isEven(number) {\n  return number % 2 === 0;\n}",
      tests: [[[8], true], [[5], false], [[0], true], [[-4], true], [[-7], false, true]]
    },
    {
      id: "max", level: "easy", fn: "maxOfArray", params: "numbers",
      title: { en: "Largest number", fr: "Plus grand nombre" },
      prompt: { en: "Return the largest number in a non-empty array.", fr: "Renvoyez le plus grand nombre d’un tableau non vide." },
      hints: [
        { en: "Start with the first element as your current maximum, then loop through the rest.", fr: "Prenez le premier élément comme maximum, puis parcourez le reste." },
        { en: "Math.max(...numbers) also works.", fr: "Math.max(...numbers) fonctionne aussi." }
      ],
      solution: "function maxOfArray(numbers) {\n  return Math.max(...numbers);\n}",
      tests: [[[[3, 9, 2]], 9], [[[-5, -1, -8]], -1], [[[7]], 7], [[[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], 10], [[[0, 0.5, 0.25]], 0.5, true]]
    },
    {
      id: "vowels", level: "easy", fn: "countVowels", params: "text",
      title: { en: "Count the vowels", fr: "Compter les voyelles" },
      prompt: { en: "Return how many vowels (a, e, i, o, u) the text contains, in upper or lower case.", fr: "Renvoyez le nombre de voyelles (a, e, i, o, u) du texte, en majuscules ou minuscules." },
      hints: [
        { en: "Convert the text to lower case first so you only compare one case.", fr: "Passez d’abord le texte en minuscules pour ne comparer qu’une casse." },
        { en: "Loop over the characters and check each one with \"aeiou\".includes(char).", fr: "Parcourez les caractères et testez chacun avec \"aeiou\".includes(char)." }
      ],
      solution: "function countVowels(text) {\n  let count = 0;\n  for (const char of text.toLowerCase()) {\n    if (\"aeiou\".includes(char)) count++;\n  }\n  return count;\n}",
      tests: [[["hello"], 2], [["XYZ"], 0], [["Education"], 5], [[""], 0], [["AEIOU aeiou"], 10, true]]
    },
    {
      id: "palindrome", level: "medium", fn: "isPalindrome", params: "text",
      title: { en: "Palindrome check", fr: "Vérifier un palindrome" },
      prompt: { en: "Return true if the text reads the same forwards and backwards. Ignore case, spaces and punctuation.", fr: "Renvoyez true si le texte se lit pareil à l’endroit et à l’envers. Ignorez la casse, les espaces et la ponctuation." },
      hints: [
        { en: "Clean the text first: lower case, and keep only letters and digits (a regular expression helps).", fr: "Nettoyez d’abord le texte : minuscules, et ne gardez que lettres et chiffres (une expression régulière aide)." },
        { en: "Then compare the cleaned text with its reversed version.", fr: "Comparez ensuite le texte nettoyé avec sa version inversée." }
      ],
      solution: "function isPalindrome(text) {\n  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, \"\");\n  return clean === clean.split(\"\").reverse().join(\"\");\n}",
      tests: [[["racecar"], true], [["hello"], false], [["A man, a plan, a canal: Panama"], true], [[""], true], [["ab"], false], [["No lemon, no melon"], true, true]]
    },
    {
      id: "fizzbuzz", level: "medium", fn: "fizzBuzz", params: "n",
      title: { en: "FizzBuzz", fr: "FizzBuzz" },
      prompt: { en: "Return an array of strings from 1 to n. Use \"Fizz\" for multiples of 3, \"Buzz\" for multiples of 5 and \"FizzBuzz\" for multiples of both. Other numbers become strings.", fr: "Renvoyez un tableau de chaînes de 1 à n. Utilisez \"Fizz\" pour les multiples de 3, \"Buzz\" pour les multiples de 5 et \"FizzBuzz\" pour les deux. Les autres nombres deviennent des chaînes." },
      hints: [
        { en: "Check the multiples of both 3 and 5 first, otherwise 15 would only give \"Fizz\".", fr: "Testez d’abord les multiples de 3 et de 5, sinon 15 ne donnerait que \"Fizz\"." },
        { en: "Build the result with a for loop and result.push(...). Convert numbers with String(i).", fr: "Construisez le résultat avec une boucle for et result.push(...). Convertissez avec String(i)." }
      ],
      solution: "function fizzBuzz(n) {\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) result.push(\"FizzBuzz\");\n    else if (i % 3 === 0) result.push(\"Fizz\");\n    else if (i % 5 === 0) result.push(\"Buzz\");\n    else result.push(String(i));\n  }\n  return result;\n}",
      tests: [[[5], fizz(5)], [[15], fizz(15)], [[1], ["1"]], [[30], fizz(30)], [[0], [], true]]
    },
    {
      id: "factorial", level: "medium", fn: "factorial", params: "n",
      title: { en: "Factorial", fr: "Factorielle" },
      prompt: { en: "Return n! (n × (n−1) × … × 1). The factorial of 0 is 1.", fr: "Renvoyez n! (n × (n−1) × … × 1). La factorielle de 0 vaut 1." },
      hints: [
        { en: "Handle the base case first: when n is 0 or 1, return 1.", fr: "Traitez d’abord le cas de base : si n vaut 0 ou 1, renvoyez 1." },
        { en: "Either multiply in a loop, or return n * factorial(n - 1).", fr: "Multipliez dans une boucle, ou renvoyez n * factorial(n - 1)." }
      ],
      solution: "function factorial(n) {\n  let result = 1;\n  for (let i = 2; i <= n; i++) {\n    result *= i;\n  }\n  return result;\n}",
      tests: [[[0], 1], [[1], 1], [[5], 120], [[10], 3628800], [[7], 5040, true]]
    },
    {
      id: "unique", level: "medium", fn: "removeDuplicates", params: "items",
      title: { en: "Remove duplicates", fr: "Supprimer les doublons" },
      prompt: { en: "Return a new array without duplicates, keeping the order of first appearance.", fr: "Renvoyez un nouveau tableau sans doublons, en gardant l’ordre de première apparition." },
      hints: [
        { en: "A Set only keeps unique values.", fr: "Un Set ne garde que des valeurs uniques." },
        { en: "Turn the Set back into an array with [...new Set(items)].", fr: "Retransformez le Set en tableau avec [...new Set(items)]." }
      ],
      solution: "function removeDuplicates(items) {\n  return [...new Set(items)];\n}",
      tests: [[[[1, 2, 2, 3, 1]], [1, 2, 3]], [[["a", "b", "a"]], ["a", "b"]], [[[]], []], [[[4, 3, 2, 1]], [4, 3, 2, 1]], [[[5, 5, 5]], [5], true]]
    },
    {
      id: "anagram", level: "medium", fn: "isAnagram", params: "first, second",
      title: { en: "Anagram check", fr: "Vérifier un anagramme" },
      prompt: { en: "Return true if both texts use exactly the same letters. Ignore case and spaces.", fr: "Renvoyez true si les deux textes utilisent exactement les mêmes lettres. Ignorez la casse et les espaces." },
      hints: [
        { en: "Normalise both texts: lower case and no spaces.", fr: "Normalisez les deux textes : minuscules et sans espaces." },
        { en: "Sort the letters of each text and compare the two results.", fr: "Triez les lettres de chaque texte et comparez les deux résultats." }
      ],
      solution: "function isAnagram(first, second) {\n  const normalise = (text) =>\n    text.toLowerCase().replace(/\\s/g, \"\").split(\"\").sort().join(\"\");\n  return normalise(first) === normalise(second);\n}",
      tests: [[["listen", "silent"], true], [["hello", "world"], false], [["Dormitory", "Dirty room"], true], [["abc", "ab"], false], [["Astronomer", "Moon starer"], true, true]]
    }
  ];

  CHALLENGES.forEach((c) => {
    c.starter = "function " + c.fn + "(" + c.params + ") {\n  // Write your code here\n\n}";
  });

  /* ---------- Sandbox (runs inside a Web Worker) ---------- */
  function workerMain() {
    self.onmessage = (e) => {
      const { code, fn, tests } = e.data;
      const logs = [];
      let size = 0;
      const show = (v) => {
        if (typeof v === "string") return v;
        try {
          const j = JSON.stringify(v);
          return j === undefined ? String(v) : j;
        } catch (err) { return String(v); }
      };
      const logger = (prefix) => (...args) => {
        if (logs.length >= 200 || size > 8000) return;
        const line = (prefix ? prefix + " " : "") + args.map(show).join(" ");
        size += line.length;
        logs.push(line);
      };
      const fakeConsole = { log: logger(""), info: logger(""), warn: logger("[warn]"), error: logger("[error]") };

      let f;
      try {
        f = new Function("console", code + "\n;return (typeof " + fn + " === 'function') ? " + fn + " : undefined;")(fakeConsole);
      } catch (err) {
        self.postMessage({ type: "compile", message: String((err && err.message) || err), logs });
        return;
      }
      if (typeof f !== "function") {
        self.postMessage({ type: "missing", logs });
        return;
      }

      const results = [];
      for (const t of tests) {
        const start = performance.now();
        try {
          const got = f(...JSON.parse(JSON.stringify(t.args)));
          const json = JSON.stringify(got);
          const gotText = json === undefined ? String(got) : json;
          const ok = JSON.stringify(got) === JSON.stringify(t.expected);
          results.push({ ok, got: gotText, ms: performance.now() - start });
        } catch (err) {
          results.push({ ok: false, error: String((err && err.message) || err), ms: performance.now() - start });
        }
      }
      self.postMessage({ type: "done", results, logs });
    };
  }

  /* ---------- Module state ---------- */
  const SOLVED_KEY = "pg-solved";
  const DRAFT_KEY = (id) => "pg-draft-" + id;
  const TIMEOUT_MS = 2500;

  let built = false;
  let modal, editor, gutter, resultsBox, consoleBox, runBtn, hintBtn, solBtn, resetBtn, nextHolder;
  let currentIndex = 0;
  let previousFocus = null;
  let running = false;
  let saveTimer = null;
  const lastRun = {};
  const hintsShown = {};
  const solutionVisible = {};
  const armed = new WeakMap();

  const fmt = (v) => {
    const j = JSON.stringify(v);
    return j === undefined ? "undefined" : j;
  };
  const signature = (c, args) => c.fn + "(" + args.map(fmt).join(", ") + ")";

  const solvedSet = () => {
    try { return new Set(JSON.parse(store.get(SOLVED_KEY) || "[]")); } catch (e) { return new Set(); }
  };
  const saveSolved = (set) => store.set(SOLVED_KEY, JSON.stringify([...set]));
  const current = () => CHALLENGES[currentIndex];

  /* Two-click confirmation for destructive / spoiler actions */
  function arm(btn, labelKey, action) {
    if (armed.has(btn)) {
      clearTimeout(armed.get(btn));
      armed.delete(btn);
      delete btn.dataset.armedLabel;
      action();
      return;
    }
    btn.dataset.armedLabel = "1";
    btn.querySelector("span").textContent = s(labelKey);
    armed.set(btn, setTimeout(() => {
      armed.delete(btn);
      delete btn.dataset.armedLabel;
      renderActions();
    }, 3000));
  }

  /* ---------- Build the modal ---------- */
  function build() {
    modal = document.getElementById("playgroundModal");
    modal.innerHTML = `
      <div class="pg-backdrop" data-pg-close></div>
      <div class="pg-panel">
        <div class="pg-header">
          <div class="pg-heading">
            <small data-i="eyebrow"></small>
            <h2 id="pgTitle" tabindex="-1" data-i="title"></h2>
          </div>
          <div class="pg-progress">
            <span id="pgProgressText"></span>
            <div class="pg-bar" aria-hidden="true"><i id="pgBarFill"></i></div>
          </div>
          <button type="button" class="pg-close" data-pg-close data-i-aria="close"><span aria-hidden="true">✕</span></button>
        </div>
        <div class="pg-body">
          <div class="pg-list" role="group" data-i-aria="challenges"><ol id="pgList"></ol></div>
          <section class="pg-main" id="pgMain">
            <div class="pg-info">
              <div class="pg-meta"><span id="pgLevel" class="pg-level"></span><span id="pgSolvedBadge" class="pg-solved-badge" hidden></span></div>
              <h3 id="pgChTitle"></h3>
              <p id="pgChPrompt"></p>
              <code id="pgSignature" class="pg-signature"></code>
            </div>
            <label class="pg-label" for="pgEditor" data-i="yourCode"></label>
            <div class="pg-editor-wrap">
              <pre class="pg-gutter" id="pgGutter" aria-hidden="true">1</pre>
              <textarea id="pgEditor" class="pg-editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" rows="10"></textarea>
            </div>
            <p class="pg-shortcuts" data-i="shortcuts"></p>
            <div class="pg-actions">
              <button type="button" class="btn primary pg-run" id="pgRun"><span></span></button>
              <button type="button" class="btn ghost" id="pgReset"><span></span></button>
              <button type="button" class="btn ghost" id="pgHint"><span></span></button>
              <button type="button" class="btn ghost" id="pgSolution"><span></span></button>
            </div>
            <div id="pgHints" class="pg-hints"></div>
            <div id="pgSolutionBox" class="pg-solution" hidden></div>
            <h4 class="pg-section-title" data-i="results"></h4>
            <div id="pgResults" class="pg-results" role="status" aria-live="polite"></div>
            <div id="pgNext"></div>
            <h4 class="pg-section-title" data-i="consoleTitle"></h4>
            <pre id="pgConsole" class="pg-console"></pre>
            <div class="pg-footer">
              <p data-i="footer"></p>
              <button type="button" class="pg-link" id="pgResetProgress"><span></span></button>
            </div>
          </section>
        </div>
      </div>`;

    editor = modal.querySelector("#pgEditor");
    gutter = modal.querySelector("#pgGutter");
    resultsBox = modal.querySelector("#pgResults");
    consoleBox = modal.querySelector("#pgConsole");
    runBtn = modal.querySelector("#pgRun");
    hintBtn = modal.querySelector("#pgHint");
    solBtn = modal.querySelector("#pgSolution");
    resetBtn = modal.querySelector("#pgReset");
    nextHolder = modal.querySelector("#pgNext");

    modal.addEventListener("click", (e) => { if (e.target.closest("[data-pg-close]")) close(); });
    modal.querySelector("#pgList").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-index]");
      if (b) selectChallenge(Number(b.dataset.index));
    });

    runBtn.addEventListener("click", run);
    resetBtn.addEventListener("click", () => {
      if (editor.value.trim() === current().starter.trim()) return;
      arm(resetBtn, "confirmReset", () => {
        store.del(DRAFT_KEY(current().id));
        loadCode();
        renderActions();
      });
    });
    hintBtn.addEventListener("click", () => {
      const id = current().id;
      hintsShown[id] = Math.min((hintsShown[id] || 0) + 1, current().hints.length);
      renderHints();
      renderActions();
    });
    solBtn.addEventListener("click", () => {
      const id = current().id;
      if (solutionVisible[id]) {
        solutionVisible[id] = false;
        renderSolution();
        renderActions();
        return;
      }
      arm(solBtn, "confirmSolution", () => {
        solutionVisible[id] = true;
        renderSolution();
        renderActions();
      });
    });
    modal.querySelector("#pgResetProgress").addEventListener("click", function () {
      arm(this, "confirmReset", () => {
        store.del(SOLVED_KEY);
        renderProgress();
        renderList();
        renderChallenge();
        renderResults();
        renderStatic();
      });
    });

    editor.addEventListener("input", () => {
      updateGutter();
      clearTimeout(saveTimer);
      const id = current().id;
      saveTimer = setTimeout(() => store.set(DRAFT_KEY(id), editor.value), 300);
    });
    editor.addEventListener("scroll", () => { gutter.scrollTop = editor.scrollTop; });
    editor.addEventListener("keydown", onEditorKey);

    document.addEventListener("keydown", onDocumentKey);

    new MutationObserver(() => { if (built) renderAll(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

    built = true;
  }

  /* ---------- Editor behaviour ---------- */
  function onEditorKey(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      runBtn.focus();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const { selectionStart: a, selectionEnd: b, value } = editor;
      if (e.shiftKey) {
        const lineStart = value.lastIndexOf("\n", a - 1) + 1;
        if (value.slice(lineStart, lineStart + 2) === "  ") {
          editor.value = value.slice(0, lineStart) + value.slice(lineStart + 2);
          editor.selectionStart = Math.max(lineStart, a - 2);
          editor.selectionEnd = Math.max(lineStart, b - 2);
        }
      } else {
        editor.value = value.slice(0, a) + "  " + value.slice(b);
        editor.selectionStart = editor.selectionEnd = a + 2;
      }
      editor.dispatchEvent(new Event("input"));
      return;
    }
    if (e.key === "Enter" && !(e.ctrlKey || e.metaKey)) {
      const { selectionStart: a, selectionEnd: b, value } = editor;
      const lineStart = value.lastIndexOf("\n", a - 1) + 1;
      const indent = (value.slice(lineStart, a).match(/^\s*/) || [""])[0];
      const extra = value[a - 1] === "{" ? "  " : "";
      e.preventDefault();
      const insert = "\n" + indent + extra;
      editor.value = value.slice(0, a) + insert + value.slice(b);
      editor.selectionStart = editor.selectionEnd = a + insert.length;
      editor.dispatchEvent(new Event("input"));
    }
  }

  function onDocumentKey(e) {
    if (modal.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      run();
      return;
    }
    if (e.key === "Tab" && e.target !== editor) {
      const focusable = [...modal.querySelectorAll("button:not([disabled]), textarea, [tabindex='0']")]
        .filter((n) => n.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function updateGutter() {
    const lines = editor.value.split("\n").length;
    let out = "";
    for (let i = 1; i <= lines; i++) out += (i > 1 ? "\n" : "") + i;
    gutter.textContent = out;
    gutter.scrollTop = editor.scrollTop;
  }

  /* ---------- Rendering ---------- */
  function renderStatic() {
    modal.querySelectorAll("[data-i]").forEach((n) => { n.textContent = s(n.dataset.i); });
    modal.querySelectorAll("[data-i-aria]").forEach((n) => { n.setAttribute("aria-label", s(n.dataset.iAria)); });
    const rp = modal.querySelector("#pgResetProgress span");
    if (rp && !armed.has(modal.querySelector("#pgResetProgress"))) rp.textContent = s("resetProgress");
  }

  function renderProgress() {
    const n = CHALLENGES.filter((c) => solvedSet().has(c.id)).length;
    modal.querySelector("#pgProgressText").textContent = s("progress", { n, total: CHALLENGES.length });
    modal.querySelector("#pgBarFill").style.width = (n / CHALLENGES.length) * 100 + "%";
  }

  function renderList() {
    const done = solvedSet();
    const ol = modal.querySelector("#pgList");
    ol.textContent = "";
    CHALLENGES.forEach((c, i) => {
      const li = el("li");
      const b = el("button", "pg-item" + (i === currentIndex ? " is-active" : "") + (done.has(c.id) ? " is-done" : ""));
      b.type = "button";
      b.dataset.index = i;
      if (i === currentIndex) b.setAttribute("aria-current", "true");
      b.appendChild(el("span", "pg-num", String(i + 1).padStart(2, "0")));
      b.appendChild(el("span", "pg-item-title", pick(c.title)));
      b.appendChild(el("span", "pg-lvl pg-lvl-" + c.level, s(c.level)));
      if (done.has(c.id)) {
        const ck = el("span", "pg-check", "✓");
        ck.setAttribute("aria-label", s("solved"));
        b.appendChild(ck);
      }
      li.appendChild(b);
      ol.appendChild(li);
    });
  }

  function renderChallenge() {
    const c = current();
    const level = modal.querySelector("#pgLevel");
    level.textContent = s(c.level);
    level.className = "pg-level pg-lvl-" + c.level;
    const badge = modal.querySelector("#pgSolvedBadge");
    badge.hidden = !solvedSet().has(c.id);
    badge.textContent = "✓ " + s("solved");
    modal.querySelector("#pgChTitle").textContent = (currentIndex + 1) + ". " + pick(c.title);
    modal.querySelector("#pgChPrompt").textContent = pick(c.prompt);
    modal.querySelector("#pgSignature").textContent = "function " + c.fn + "(" + c.params + ")";
  }

  function renderActions() {
    const c = current();
    const shown = hintsShown[c.id] || 0;
    const setLabel = (btn, text) => { btn.querySelector("span").textContent = text; };

    runBtn.disabled = running;
    setLabel(runBtn, running ? s("running") : s("run"));
    if (!resetBtn.dataset.armedLabel) setLabel(resetBtn, s("reset"));
    if (shown >= c.hints.length) {
      hintBtn.disabled = true;
      setLabel(hintBtn, s("noMoreHints"));
    } else {
      hintBtn.disabled = false;
      setLabel(hintBtn, s("hint") + " (" + (shown + 1) + "/" + c.hints.length + ")");
    }
    if (!solBtn.dataset.armedLabel) setLabel(solBtn, solutionVisible[c.id] ? s("hideSolution") : s("showSolution"));
  }

  function renderHints() {
    const c = current();
    const box = modal.querySelector("#pgHints");
    box.textContent = "";
    for (let i = 0; i < (hintsShown[c.id] || 0); i++) {
      const p = el("p", "pg-hint");
      p.appendChild(el("strong", "", s("hint") + " " + (i + 1) + ": "));
      p.appendChild(document.createTextNode(pick(c.hints[i])));
      box.appendChild(p);
    }
  }

  function renderSolution() {
    const c = current();
    const box = modal.querySelector("#pgSolutionBox");
    box.hidden = !solutionVisible[c.id];
    box.textContent = "";
    if (solutionVisible[c.id]) {
      box.appendChild(el("strong", "", s("solutionTitle")));
      box.appendChild(el("pre", "", c.solution));
    }
  }

  function renderResults() {
    const c = current();
    const run = lastRun[c.id];
    resultsBox.textContent = "";
    nextHolder.textContent = "";
    consoleBox.textContent = "";
    consoleBox.classList.remove("has-output");

    if (!run) {
      resultsBox.appendChild(el("p", "pg-empty", s("emptyResults")));
      consoleBox.textContent = s("consoleEmpty");
      return;
    }

    const d = run.data;
    const banner = (cls, text) => resultsBox.appendChild(el("p", "pg-banner " + cls, text));

    if (d.type === "timeout") banner("is-error", s("timeout"));
    else if (d.type === "unsupported") banner("is-error", s("unsupported"));
    else if (d.type === "compile") banner("is-error", s("errorPrefix", { msg: d.message }));
    else if (d.type === "missing") banner("is-error", s("missing", { fn: c.fn }));
    else if (d.type === "done") {
      const total = d.results.length;
      const passed = d.results.filter((r) => r.ok).length;
      const all = passed === total;
      banner(all ? "is-success" : "is-warn", all ? s("allPassed", { n: total }) : s("somePassed", { p: passed, n: total }));

      const list = el("ul", "pg-tests");
      d.results.forEach((r, i) => {
        const [args, expected, hidden] = c.tests[i];
        const li = el("li", "pg-test " + (r.ok ? "is-pass" : "is-fail"));
        const head = el("div", "pg-test-head");
        head.appendChild(el("span", "pg-test-icon", r.ok ? "✓" : "✕"));
        head.appendChild(el("code", "", hidden ? s("hiddenTest") : signature(c, args)));
        li.appendChild(head);
        if (!r.ok) {
          const detail = el("div", "pg-test-detail");
          if (hidden) {
            detail.appendChild(el("span", "", s("hiddenFail")));
          } else if (r.error) {
            detail.appendChild(el("span", "", s("thrown", { msg: r.error })));
          } else {
            const row = (label, value) => {
              const line = el("div", "pg-test-line");
              line.appendChild(el("b", "", label + ": "));
              line.appendChild(el("code", "", value));
              detail.appendChild(line);
            };
            row(s("expected"), fmt(expected));
            row(s("received"), r.got);
          }
          li.appendChild(detail);
        }
        list.appendChild(li);
      });
      resultsBox.appendChild(list);
      resultsBox.appendChild(el("p", "pg-runtime", s("runtime", { ms: run.ms })));

      if (all) {
        const nextIndex = currentIndex + 1;
        if (nextIndex < CHALLENGES.length) {
          const b = el("button", "btn primary pg-next", s("next"));
          b.type = "button";
          b.addEventListener("click", () => selectChallenge(nextIndex));
          nextHolder.appendChild(b);
        } else {
          nextHolder.appendChild(el("p", "pg-banner is-success", s("finished")));
        }
      }
    }

    const logs = (d.logs || []);
    if (logs.length) {
      consoleBox.textContent = logs.join("\n");
      consoleBox.classList.add("has-output");
    } else {
      consoleBox.textContent = s("consoleEmpty");
    }
  }

  function renderAll() {
    renderStatic();
    renderProgress();
    renderList();
    renderChallenge();
    renderActions();
    renderHints();
    renderSolution();
    renderResults();
  }

  /* ---------- Behaviour ---------- */
  function loadCode() {
    const c = current();
    editor.value = store.get(DRAFT_KEY(c.id)) || c.starter;
    updateGutter();
    editor.scrollTop = 0;
  }

  function selectChallenge(index) {
    if (running) return;
    clearTimeout(saveTimer);
    store.set(DRAFT_KEY(current().id), editor.value);
    currentIndex = index;
    loadCode();
    renderAll();
    modal.querySelector("#pgMain").scrollTop = 0;
  }

  function run() {
    if (running || modal.hidden) return;
    const c = current();
    const code = editor.value;
    store.set(DRAFT_KEY(c.id), code);
    running = true;
    renderActions();

    const started = performance.now();
    let finished = false;
    let worker = null;
    let url = null;

    const finish = (data) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      if (worker) worker.terminate();
      if (url) URL.revokeObjectURL(url);
      running = false;
      lastRun[c.id] = { data, ms: Math.max(1, Math.round(performance.now() - started)) };
      if (data.type === "done" && data.results.length && data.results.every((r) => r.ok)) {
        const set = solvedSet();
        if (!set.has(c.id)) { set.add(c.id); saveSolved(set); }
      }
      if (CHALLENGES[currentIndex] === c) renderAll();
      else { renderProgress(); renderList(); renderActions(); }
    };

    const timer = setTimeout(() => finish({ type: "timeout", logs: [] }), TIMEOUT_MS);

    try {
      url = URL.createObjectURL(new Blob(["(" + workerMain.toString() + ")();"], { type: "text/javascript" }));
      worker = new Worker(url);
    } catch (err) {
      finish({ type: "unsupported", logs: [] });
      return;
    }
    worker.onmessage = (e) => finish(e.data);
    worker.onerror = (e) => { if (e.preventDefault) e.preventDefault(); finish({ type: "compile", message: e.message || "Error", logs: [] }); };
    worker.postMessage({
      code,
      fn: c.fn,
      tests: c.tests.map(([args, expected]) => ({ args, expected }))
    });
  }

  function open() {
    if (!built) build();
    previousFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("playground-open");
    loadCode();
    renderAll();
    requestAnimationFrame(() => {
      const t = modal.querySelector("#pgTitle");
      if (t) t.focus();
    });
  }

  function close() {
    store.set(DRAFT_KEY(current().id), editor.value);
    modal.hidden = true;
    document.body.classList.remove("playground-open");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  function init() {
    const openButton = document.getElementById("openPlayground");
    const host = document.getElementById("playgroundModal");
    if (!openButton || !host) return;
    openButton.addEventListener("click", open);
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
    else init();
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { CHALLENGES, workerMain };
  }
})();
