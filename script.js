
/* =========================================
   CHRISTMAS LETTER — VANILLA JAVASCRIPT
========================================= */

const app = document.getElementById("app");

let view = "opening";
let spread = 0;

const asset = (path) => `./images/${path}`;

/* =========================================
   DECORATIONS
========================================= */

function firSprig(className = "") {
  return `
    <svg class="evergreen-branch ${className}"
         viewBox="0 0 300 220"
         xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true">
      <g fill="none" stroke="#9aab8a" stroke-width="2"
         stroke-linecap="round">
        <path d="M10 15 Q145 110 285 200"/>
        ${Array.from({ length: 19 }, (_, i) => {
          const x = 15 + i * 14;
          const y = 20 + i * 9;
          return `
            <path d="M${x} ${y} l-25 -20"/>
            <path d="M${x} ${y} l-30 5"/>
            <path d="M${x} ${y} l-15 25"/>
            <path d="M${x} ${y} l20 -25"/>
            <path d="M${x} ${y} l25 5"/>
            <path d="M${x} ${y} l10 25"/>
          `;
        }).join("")}
      </g>
    </svg>
  `;
}

/* =========================================
   OPENING PAGE
========================================= */

function openingScreen() {
  return `
    <section class="opening-scene">
      <div class="opening-copy">
        <p class="opening-eyebrow">Something just for you</p>
        <h1>A Christmas surprise</h1>
      </div>

      <button class="sugar-cube-button" id="open-letter"
              aria-label="Open your Christmas letter">
        <span class="sugar-cube">
          <span class="sugar-cube-top"></span>
          <span class="sugar-cube-side"></span>
          <span class="sugar-cube-front">
            <span>OPEN ME</span>
          </span>
        </span>
      </button>
    </section>
  `;
}

/* =========================================
   LETTER
========================================= */

function letterPage() {
  return `
    <section class="greeting">
      <div class="greeting-content">
        <div class="greeting-text">
          <p class="letter-eyebrow">For my love</p>
          <h2 class="letter-heading">Merry Christmas, my love.</h2>

          <p class="greeting-message">
            Merry Christmas, my love. I wanted to give you something
            that you could keep, something to remind you of how loved
            you are and how grateful I am to have you in my life.
          </p>

          <p class="greeting-message">
            Even from a distance, you have become such a meaningful
            part of my days. I hope this little gift brings you some
            warmth, happiness, and a reminder that I am always
            cheering you on.
          </p>

          <p class="greeting-message">
            I love you. Always.
          </p>
        </div>

        <figure class="greeting-image">
          <img src="${asset("page3.heic")}"
               alt="A memory together"
               onerror="this.onerror=null;this.src='./images/page3.JPG';">
        </figure>
      </div>
    </section>
  `;
}

/* =========================================
   TIMELINE
========================================= */

function timelinePage() {
  return `
    <section class="timeline-page">
      <div class="timeline-heading">
        <p class="letter-eyebrow">Little moments, big feelings</p>
        <h2>Our story</h2>
      </div>

      <div class="timeline">

        <div class="timeline-item">
          <span class="timeline-marker"></span>
          <div class="timeline-entry">
            <span class="timeline-date">June 26th / September 29th, 10:20pm</span>
            <h3>The beginning</h3>
            <p>
              Somewhere along the way, something that started so simply
              became something I treasure so much.
            </p>
            <figure class="timeline-photo">
              <img src="${asset("aMelMelMel.jpg")}"
                   alt="A memory of us">
            </figure>
          </div>
        </div>

        <div class="timeline-item">
          <span class="timeline-marker"></span>
          <div class="timeline-entry">
            <span class="timeline-date">October 9th, 10th and 11th</span>
            <h3>Our first date</h3>
            <p>
              One of the memories I will always hold close.
              I am so glad we got to make it ours.
            </p>
            <figure class="timeline-photo">
              <img src="${asset("timeline-1.HEIC")}"
                   alt="Our first date">
            </figure>
          </div>
        </div>

        <div class="timeline-item">
          <span class="timeline-marker"></span>
          <div class="timeline-entry">
            <span class="timeline-date">Every day</span>
            <h3>Our daily FaceTime calls</h3>
            <p>
              The ordinary moments, the conversations, the laughter
              and the comfort of having you there.
            </p>
            <figure class="timeline-photo">
              <img src="${asset("timeline-4.JPG")}"
                   alt="A memory from our calls">
            </figure>
          </div>
        </div>

      </div>
    </section>
  `;
}

/* =========================================
   LOVE REMINDERS
========================================= */

function remindersPage() {
  return `
    <section class="placeholder-page">
      <p class="letter-eyebrow">Whenever you need them</p>
      <h2 class="letter-heading">Little reminders</h2>

      <div class="love-reminders">
        <p>You are so, so loved.</p>
        <p>You never have to earn my affection.</p>
        <p>I'm happy with you, even in the quiet moments.</p>
        <p>You don't have to have everything figured out.</p>
        <p>I'm grateful that I get to know you.</p>
        <p>You never EVER have to face everything alone.</p>
      </div>
    </section>
  `;
}

/* =========================================
   VOICE MESSAGE
========================================= */

function voiceMessagePage() {
  return `
    <section class="placeholder-page voice-page">
      <p class="letter-eyebrow">A little something extra</p>
      <h2>One Last Thing...</h2>

      <p>
        I wanted to leave you with something you can listen to
        whenever you need a little reminder of me.
      </p>

      <div class="voice-player">
        <div class="voice-player-icon">♡</div>
        <p class="voice-player-title">A voice message for you</p>
        <audio controls preload="metadata">
          <source src="./images/voice-message.mp3" type="audio/mpeg">
          Your browser does not support audio playback.
        </audio>
      </div>

      <p class="page-closing">All my love, always.</p>
    </section>
  `;
}

/* =========================================
   SPREADS
========================================= */

const pages = [
  letterPage(),
  timelinePage(),
  remindersPage(),
  voiceMessagePage()
];

const TOTAL_SPREADS = 2;

function renderSpread() {
  const leftPage = pages[spread * 2];
  const rightPage = pages[spread * 2 + 1];

  return `
    <section class="reader">
      <div class="reader-topline">
        <span>A Christmas letter</span>
        <span>With all my love</span>
      </div>

      <div class="book-frame">

        <button class="turn-control"
                id="previous"
                aria-label="Previous pages"
                ${spread === 0 ? "disabled" : ""}>
          <svg viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>

        <div class="book-spread">

          <article class="book-page book-page--left">
            ${leftPage}
            <span class="page-number">${spread * 2 + 1}</span>
          </article>

          <article class="book-page book-page--right">
            ${rightPage}
            <span class="page-number">${spread * 2 + 2}</span>
          </article>

        </div>

        <button class="turn-control"
                id="next"
                aria-label="Next pages"
                ${spread === TOTAL_SPREADS - 1 ? "disabled" : ""}>
          <svg viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>

      </div>

      <div class="reader-footer">
        <span>Made with love</span>
        <span>${spread + 1} / ${TOTAL_SPREADS}</span>
      </div>
    </section>
  `;
}

/* =========================================
   EVENTS
========================================= */

function attachEvents() {
  const openButton = document.getElementById("open-letter");

  if (openButton) {
    openButton.addEventListener("click", () => {
      view = "reader";
      spread = 0;
      renderApp();
    });
  }

  const previousButton = document.getElementById("previous");

  if (previousButton) {
    previousButton.addEventListener("click", () => {
      if (spread > 0) {
        spread--;
        renderApp();
      }
    });
  }

  const nextButton = document.getElementById("next");

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      if (spread < TOTAL_SPREADS - 1) {
        spread++;
        renderApp();
      }
    });
  }
}

/* =========================================
   RENDER
========================================= */

function renderApp() {
  app.innerHTML = `
    <main class="app-shell">

      <div class="winter-moon"></div>

      ${firSprig("evergreen-branch--left")}
      ${firSprig("evergreen-branch--right")}

      ${
        view === "opening"
          ? openingScreen()
          : renderSpread()
      }

      <p class="scene-caption">A little winter magic</p>

    </main>
  `;

  attachEvents();
}

renderApp();
