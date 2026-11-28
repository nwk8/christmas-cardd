
/* =========================================
   CHRISTMAS CARD — VANILLA JAVASCRIPT
========================================= */

const app = document.getElementById("app");

let view = "opening";
let spread = 0;

const TOTAL_PAGES = 4;

const asset = (path) => path;

/* =========================================
   DECORATIONS
========================================= */

function firSprig(className = "") {
  return `
    <svg class="evergreen-branch ${className}" viewBox="0 0 300 180" aria-hidden="true">
      <g fill="none" stroke="#d9b875" stroke-width="1.5" opacity="0.75">
        <path d="M10 20 Q140 100 290 155"/>
        <path d="M30 30 L10 5 M40 40 L20 10 M55 45 L35 15
                 M70 55 L50 20 M85 65 L65 30 M100 75 L80 35
                 M115 85 L95 40 M130 95 L110 45 M145 105 L125 50
                 M160 115 L140 60 M175 125 L155 70 M190 135 L170 80
                 M205 140 L185 90 M220 145 L200 100 M235 150 L215 110
                 M250 155 L230 115 M265 160 L245 120"/>
      </g>
      <g fill="#315b4a">
        <path d="M10 20 L30 30 L10 5 Z"/>
        <path d="M40 40 L55 45 L20 10 Z"/>
        <path d="M70 55 L85 65 L50 20 Z"/>
        <path d="M100 75 L115 85 L80 35 Z"/>
        <path d="M130 95 L145 105 L110 45 Z"/>
        <path d="M160 115 L175 125 L140 60 Z"/>
        <path d="M190 135 L205 140 L170 80 Z"/>
        <path d="M220 145 L235 150 L200 100 Z"/>
        <path d="M250 155 L265 160 L230 115 Z"/>
      </g>
    </svg>
  `;
}

/* =========================================
   OPENING — SUGAR CUBE
========================================= */

function openingScreen() {
  return `
    <section class="opening-scene">

      <div class="opening-copy">
        <p class="opening-eyebrow">A little something for you</p>
        <h1>A Christmas surprise</h1>
      </div>

      <button class="sugar-cube-button" id="open-letter" aria-label="Open your Christmas letter">
        <span class="sugar-cube">

          <span class="sugar-cube-top"></span>

          <span class="sugar-cube-front">
            <span>OPEN ME</span>
          </span>

          <span class="sugar-cube-side"></span>

        </span>
      </button>

    </section>
  `;
}

/* =========================================
   PAGE 1 — CHRISTMAS LETTER
========================================= */

function christmasLetter() {
  return `
    <section class="greeting">

      <div class="greeting-content">

        <div class="greeting-text">

          <h2 class="letter-heading">Merry Christmas, my love.</h2>

          <p class="greeting-message">
            I wanted to make you something a little special this Christmas.
            Something that you could keep, revisit, and hopefully smile at
            whenever you need a little reminder of how loved you are.
          </p>

        </div>

        <figure class="greeting-image">
          <img src="${asset("images/front.heic")}" alt="A Christmas memory">
        </figure>

      </div>

    </section>
  `;
}

/* =========================================
   PAGE 2 — TIMELINE
========================================= */

function timelinePage() {
  return `
    <section class="timeline-page">

      <div class="timeline-heading">
        <h2>Our story so far!</h2>
      </div>

      <div class="timeline">

        <div class="timeline-item">

          <span class="timeline-marker"></span>

          <div class="timeline-entry">

            <span class="timeline-date">
              June 26th / September 29th at 10:20pm
            </span>

            <h3>The beginning</h3>

            <p>
              Somehow, somewhere along the way, you became someone
              I look forward to every single day.
            </p>

            <figure class="timeline-photo">
              <img src="${asset("images/aMelMelMel.jpg")}" alt="A memory of us">
            </figure>

          </div>

        </div>

        <div class="timeline-item">

          <span class="timeline-marker"></span>

          <div class="timeline-entry">

            <span class="timeline-date">
              October 9, 10, 11th
            </span>

            <h3>Our first date</h3>

            <p>
              One of my favourite memories, and a moment I wish
              I could revisit over and over again.
            </p>

            <figure class="timeline-photo">
              <img src="${asset("images/timeline-1.HEIC")}" alt="Our first date">
            </figure>

          </div>

        </div>

        <div class="timeline-item">

          <span class="timeline-marker"></span>

          <div class="timeline-entry">

            <span class="timeline-date">
              A little piece of everyday life
            </span>

            <h3>A special memory</h3>

            <p>
              Our daily FaceTime calls. Even from miles away,
              you have a way of making things feel a little less distant.
            </p>

            <figure class="timeline-photo">
              <img src="${asset("images/timeline-4.heic")}" alt="A FaceTime memory">
            </figure>

          </div>

        </div>

      </div>

    </section>
  `;
}

/* =========================================
   PAGE 3 — LOVE REMINDERS
========================================= */

function reminderPage() {
  return `
    <section class="placeholder-page">

      <p class="letter-eyebrow">Whenever you need to hear it</p>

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
   PAGE 4 — VOICE MESSAGE
========================================= */

function voiceMessagePage() {
  return `
    <section class="placeholder-page voice-page">

      <h2>One Last Thing...</h2>

      <p>
        I wanted to leave you something special to me.
        So, whenever you miss me, or just want to hear my voice,
        this is here for you.
      </p>

      <div class="voice-player">

        <div class="voice-player-icon">♡</div>

        <p class="voice-player-title">A little message from me</p>

        <audio controls preload="metadata">
          <source src="${asset("voice-message.mp3")}" type="audio/mpeg">
          Your browser does not support audio playback.
        </audio>

      </div>

      <p class="page-closing">All my love, always.</p>

    </section>
  `;
}

/* =========================================
   PAGE COLLECTION
========================================= */

const pages = [
  christmasLetter,
  timelinePage,
  reminderPage,
  voiceMessagePage
];

/* =========================================
   READER
========================================= */

function renderPage(pageNumber) {
  if (pageNumber < 1 || pageNumber > TOTAL_PAGES) {
    return "";
  }

  return pages[pageNumber - 1]();
}

function readerScreen() {
  const leftPage = spread * 2 + 1;
  const rightPage = leftPage + 1;

  const leftContent = renderPage(leftPage);
  const rightContent = rightPage <= TOTAL_PAGES
    ? renderPage(rightPage)
    : "";

  return `
    <section class="reader">

      <div class="reader-topline">
        <span>A little book of memories</span>
        <span>Pages ${leftPage}–${Math.min(rightPage, TOTAL_PAGES)} of ${TOTAL_PAGES}</span>
      </div>

      <div class="book-frame">

        <button
          class="turn-control"
          id="previous-spread"
          aria-label="Previous pages"
          ${spread === 0 ? "disabled" : ""}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>

        <div class="book-spread">

          <article class="book-page book-page--left">
            ${leftContent}
            <span class="page-number">${leftPage}</span>
          </article>

          <article class="book-page book-page--right">
            ${rightContent}
            ${rightContent ? `<span class="page-number">${rightPage}</span>` : ""}
          </article>

        </div>

        <button
          class="turn-control"
          id="next-spread"
          aria-label="Next pages"
          ${spread >= 1 ? "disabled" : ""}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>

      </div>

      <div class="reader-footer">
        <span>Made with love, just for you</span>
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

  const previousButton = document.getElementById("previous-spread");

  if (previousButton) {
    previousButton.addEventListener("click", () => {
      if (spread > 0) {
        spread--;
        renderApp();
      }
    });
  }

  const nextButton = document.getElementById("next-spread");

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      if (spread < 1) {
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

      ${firSprig("evergreen-branch--left")}
      ${firSprig("evergreen-branch--right")}

      <div class="winter-moon"></div>

      ${view === "opening" ? openingScreen() : readerScreen()}

      <div class="scene-caption">
        A little Christmas magic
      </div>

    </main>
  `;

  attachEvents();
}

/* =========================================
   START
========================================= */

renderApp();
