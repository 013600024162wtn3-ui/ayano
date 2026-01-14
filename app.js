const ASSETS = {
  map: "./全体マップ.png",
  shop: "./不動産店内.png",
};

/**
 * @param {{A:number,B:number,C:number}} counts
 */
function decideType(counts) {
  const entries = /** @type {Array<["A"|"B"|"C", number]>} */ (Object.entries(counts));
  entries.sort((a, b) => {
    // max count desc
    if (b[1] !== a[1]) return b[1] - a[1];
    // tie-breaker priority: B > A > C
    const prio = { B: 3, A: 2, C: 1 };
    return prio[b[0]] - prio[a[0]];
  });

  return entries[0][0];
}

function getResultContent(typeLetter) {
  switch (typeLetter) {
    case "B":
      return {
        type: "Bが最多",
        headline: "🌱 持続可能コミュニティ型",
        desc: "人・安全・環境を大切にし、『住み続けられるまち』を支えるタイプ。", 
      };
    case "A":
      return {
        type: "Aが最多",
        headline: "💰 現実重視・生活安定型",
        desc: "今の暮らしを守りながら、無理のない選択をする堅実派。",
      };
    case "C":
    default:
      return {
        type: "Cが最多",
        headline: "🍽 未来創造チャレンジャー型",
        desc: "新しい価値観やまちの可能性を広げる、変化の起点になる存在。",
      };
  }
}

function allAnswered(form) {
  const q1 = form.elements.namedItem("q1");
  const q2 = form.elements.namedItem("q2");
  const q3 = form.elements.namedItem("q3");

  /** @param {RadioNodeList | null} r */
  const picked = (r) => (r && /** @type {any} */ (r).value ? true : false);

  return picked(/** @type {any} */ (q1)) && picked(/** @type {any} */ (q2)) && picked(/** @type {any} */ (q3));
}

function getCounts(form) {
  /** @type {any} */
  const q1 = form.elements.namedItem("q1");
  /** @type {any} */
  const q2 = form.elements.namedItem("q2");
  /** @type {any} */
  const q3 = form.elements.namedItem("q3");

  /** @type {Array<"A"|"B"|"C">} */
  const answers = [q1.value, q2.value, q3.value];

  /** @type {{A:number,B:number,C:number}} */
  const counts = { A: 0, B: 0, C: 0 };
  for (const a of answers) counts[a]++;
  return counts;
}

function setBg(el, key) {
  el.style.backgroundImage = `url(${ASSETS[key]})`;
}

function setProgress(progressBarEl, form) {
  const fields = ["q1", "q2", "q3"];
  let answered = 0;
  for (const name of fields) {
    /** @type {any} */
    const r = form.elements.namedItem(name);
    if (r && r.value) answered++;
  }
  const pct = Math.round((answered / fields.length) * 100);
  progressBarEl.style.width = `${pct}%`;
}

function setView(views, nextKey) {
  for (const [key, el] of Object.entries(views)) {
    el.classList.toggle("is-hidden", key !== nextKey);
  }
}

function main() {
  const stageBg = document.getElementById("stageBg");
  const viewStart = document.getElementById("viewStart");
  const viewQuiz = document.getElementById("viewQuiz");
  const viewResult = document.getElementById("viewResult");
  const btnToShop = document.getElementById("btnToShop");
  const btnReset = document.getElementById("btnReset");
  const btnRestart = document.getElementById("btnRestart");
  const btnBackToQuiz = document.getElementById("btnBackToQuiz");
  const quizForm = document.getElementById("quizForm");
  const progressBar = document.getElementById("progressBar");

  const resultType = document.getElementById("resultType");
  const resultHeadline = document.getElementById("resultHeadline");
  const resultDesc = document.getElementById("resultDesc");
  const chipA = document.getElementById("chipA");
  const chipB = document.getElementById("chipB");
  const chipC = document.getElementById("chipC");
  const resultNote = document.getElementById("resultNote");

  if (
    !stageBg ||
    !viewStart ||
    !viewQuiz ||
    !viewResult ||
    !btnToShop ||
    !btnReset ||
    !btnRestart ||
    !btnBackToQuiz ||
    !quizForm ||
    !progressBar ||
    !resultType ||
    !resultHeadline ||
    !resultDesc ||
    !chipA ||
    !chipB ||
    !chipC ||
    !resultNote
  ) {
    // Required DOM not found
    return;
  }

  const views = { start: viewStart, quiz: viewQuiz, result: viewResult };

  // initial
  setBg(stageBg, "map");
  setView(views, "start");

  const onAnyChange = () => setProgress(progressBar, /** @type {HTMLFormElement} */ (quizForm));
  quizForm.addEventListener("change", onAnyChange);

  btnToShop.addEventListener("click", () => {
    setBg(stageBg, "shop");
    setView(views, "quiz");
    setProgress(progressBar, /** @type {HTMLFormElement} */ (quizForm));
  });

  btnReset.addEventListener("click", () => {
    /** @type {HTMLFormElement} */ (quizForm).reset();
    setProgress(progressBar, /** @type {HTMLFormElement} */ (quizForm));
  });

  btnBackToQuiz.addEventListener("click", () => {
    setBg(stageBg, "shop");
    setView(views, "quiz");
    setProgress(progressBar, /** @type {HTMLFormElement} */ (quizForm));
  });

  btnRestart.addEventListener("click", () => {
    /** @type {HTMLFormElement} */ (quizForm).reset();
    setBg(stageBg, "map");
    setView(views, "start");
  });

  quizForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const form = /** @type {HTMLFormElement} */ (quizForm);
    if (!allAnswered(form)) {
      resultNote.textContent = "3つすべて回答してから結果を見よう。";
      resultNote.style.color = "#b91c1c";
      return;
    }

    const counts = getCounts(form);
    const winner = decideType(counts);
    const content = getResultContent(winner);

    resultType.textContent = content.type;
    resultHeadline.textContent = content.headline;
    resultDesc.textContent = content.desc;

    chipA.textContent = `A: ${counts.A}`;
    chipB.textContent = `B: ${counts.B}`;
    chipC.textContent = `C: ${counts.C}`;

    resultNote.textContent = "同数の場合は、B → A → C の優先で判定しています。";
    resultNote.style.color = "rgba(51, 65, 85, 0.9)";

    setBg(stageBg, "shop");
    setView(views, "result");
  });
}

document.addEventListener("DOMContentLoaded", main);
