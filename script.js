
const app = document.getElementById("app");

let currentView = "title";

/* =========================================
   DECORATIVE EVERGREEN
========================================= */

function FirSprig(className = "") {
  return `
    <svg class="evergreen-branch ${className}"
      viewBox="0 0 420 310" fill="none" aria-hidden="true">
      <path d="M15 28C105 73 188 136 410 290"
        stroke="#8b9b70" stroke-width="5" stroke-linecap="round"/>
      ${Array.from({ length: 12 }, (_, i) => {
        const x = 28 + i * 29;
        const y = 36 + i * 19;

        return `
          <path d="M${x} ${y} l-25 -28 M${x + 7} ${y + 5} l25 -23"
            stroke="#496c4e" stroke-width="5"
            stroke-linecap="round"/>
        `;
      }).join("")}
      <circle cx="106" cy="89" r="6" fill="#a84347"/>
      <circle cx="248" cy="193" r="6" fill="#b94d4d"/>
      <circle cx="327" cy="244" r="5" fill="#d9b875"/>
    </svg>
  `;
}

/* =========================================
   PAGE 1 - TITLE / OPEN ME
========================================= */

function TitlePage() {
  return `
    <main class="title-page">
      <div class="title-content">

        <p class="title-eyebrow">A little something for you</p>

        <h1 class="title-heading">Merry Christmas</h1>

        <p class="title-description">
          For a quiet moment, a warm candle, and someone dear
          (preferably me).
        </p>

        <p class="title-signature">
          Made by yours truly, with love
        </p>

        <div class="title-divider"></div>

        <p class="title-invitation">
          A little book of memories awaits.
        </p>

        <button class="sugar-cube-button" id="openLetter"
          type="button" aria-label="Open your Christmas letter">
          <span class="sugar-cube">
            <span class="sugar-cube-front">OPEN ME</span>
          </span>
        </button>

        <p class="title-footer">Christmas 2026</p>

      </div>
    </main>
  `;
}

/* =========================================
   PAGE 2 - THE LETTER
========================================= */

function LetterPage() {
  return `
    <main class="letter-page">

      <article class="letter-content">

        <h1 class="letter-heading">
          Merry Christmas, my love.
        </h1>

        <p class="greeting-message">
          I hope this Christmas brings you as much warmth and happiness
          as you bring into my life. I'm so grateful for all the little
          moments we've shared, and for the memories still waiting for us.
        </p>

        <p class="story-text">
          Meeting you changed my life, I really didn't think I would find
          my match. I wasn't even looking for it. Out of all the people
          in that godforsaken city, I met you. I got to know you, care
          about you, and experience what it's like to have someone who
          means everything to me. I'm so grateful I met you, and I
          wouldn't want it any other way.
        </p>

        <figure class="greeting-image">
          <img src="images/front.heic" alt="A special memory">
          <figcaption>My baby ❤️</figcaption>
        </figure>

      </article>

      <button class="back-to-title" id="backToTitle" type="button">
        Back to the beginning
      </button>

    </main>
  `;
}

/* =========================================
   RENDER
========================================= */

function renderApp() {
  app.innerHTML = `
    <div class="app-shell">

      <div class="winter-moon" aria-hidden="true"></div>

      ${FirSprig("evergreen-branch--left")}
      ${FirSprig("evergreen-branch--right")}

      <span class="scene-caption">December 25, 2026</span>

      ${currentView === "title" ? TitlePage() : ""}
      ${currentView === "letter" ? LetterPage() : ""}

    </div>
  `;

  attachEvents();
}

/* =========================================
   NAVIGATION
========================================= */

function openLetter() {
  currentView = "letter";
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function backToTitle() {
  currentView = "title";
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================
   EVENTS
========================================= */

function attachEvents() {
  document.getElementById("openLetter")
    ?.addEventListener("click", openLetter);

  document.getElementById("backToTitle")
    ?.addEventListener("click", backToTitle);
}

/* =========================================
   START
========================================= */

renderApp();
