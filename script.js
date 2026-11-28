
/* =========================================
   CHRISTMAS CARD — VANILLA JAVASCRIPT
   No intermediate Christmas cover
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
  let branches = "";

  for (let i = 0; i < 13; i++) {
    const x = 28 + i * 29;
    const y = 36 + i * 19;

    branches += `
      <g stroke-linecap="round">
        <path d="M${x} ${y} l-${20 + i} -28"
          stroke="#496c4e" stroke-width="5"/>
        <path d="M${x + 7} ${y + 5} l${24 + i} -23"
          stroke="#31583f" stroke-width="5"/>
        <path d="M${x + 11} ${y + 9} l-${13 + i} 27"
          stroke="#71865b" stroke-width="4"/>
        <path d="M${x + 16} ${y + 13} l${25 + i} 13"
          stroke="#496c4e" stroke-width="4"/>
      </g>`;
  }

  return `
    <svg class="evergreen-branch ${className}"
      viewBox="0 0 420 310" fill="none" aria-hidden="true">
      <path d="M15 28C105 73 188 136 410 290"
        stroke="#8b9b70" stroke-width="5" stroke-linecap="round"/>
      ${branches}
      <circle cx="106" cy="89" r="6" fill="#a84347"/>
      <circle cx="248" cy="193" r="6" fill="#b94d4d"/>
      <circle cx="327" cy="244" r="5" fill="#d9b875"/>
    </svg>`;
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
            I hope this Christmas brings you as much warmth and happiness as you
            bring into my life. I'm so grateful for all the little moments we've
            shared, and for the memories still waiting for us.
          </p>

          <p class="story-text">
            Meeting you changed my life, I really didn't think I would find my
            match. I wasn't even looking for it. Out of all the people in that
            godforsaken city, I met you. I got to know you, care about you, and
            experience what it's like to have someone who means everything to
            me. I'm so grateful I met you, and I wouldn't want it any other way.
          </p>
        </div>

        <figure class="greeting-image">
          <img src="${asset("images/front.heic")}" alt="My baby ❤️">
          <figcaption>My baby ❤️</figcaption>
        </figure>

      </div>
    </section>`;
}

/* =========================================
   PAGE 2 — RELATIONSHIP TIMELINE
========================================= */

function timelinePage() {
  const milestones = [
    {
      date: "The beginning",
      title: "June 26th / September 29th at 10:20pm",
      description: "when we first met / when you asked me to be my girlfriend, i was shocked and i remember thinking: holy shit i cant believe this is happening right now.",
      image: "images/aMelMelMel.jpg"
    },
    {
      date: "October 9,10,11th",
      title: "Our first date",
      description: "I wasn't sure whether I 'loved' you at first, but this date proved otherwise, I loved you so so much.",
      image: "images/timeline-1.HEIC"
    },
    {
      date: "Our daily facetime calls",
      title: "A special memory",
      description: "The best part of my day, it makes long distance seem like nothing. You make my life better everyday",
      image: "images/timeline-4.heic"
    }
  ];

  return `
    <section class="timeline-page">

      <div class="timeline-heading">
        <h2>Our story so far!</h2>
      </div>

      <div class="timeline">
        ${milestones.map(item => `
          <article class="timeline-item">
            <span class="timeline-marker"></span>

            <div class="timeline-entry">
              <span class="timeline-date">${item.date}</span>
              <h3>${item.title}</h3>
              <p>${item.description}</p>

              <figure class="timeline-photo">
                <img src="${asset(item.image)}" alt="${item.title}">
              </figure>
            </div>
          </article>
        `).join("")}
      </div>

    </section>`;
}

/* =========================================
   PAGE 3 — LOVE REMINDERS
========================================= */

function reminderPage() {
  return `
    <section class="placeholder-page love-page reminder-page">

      <span class="letter-eyebrow">
        For the days you need some affirmations
      </span>

      <div class="love-reminders">
        <p>You are so, so loved.</p>
        <p>You never have to earn my affection.</p>
        <p>I'm happy with you, even in the quiet moments.</p>
        <p>You don't have to have everything figured out.</p>
        <p>I'm grateful that I get to know you.</p>
        <p>You never EVER have to face everything alone.</p>
      </div>

    </section>`;
}

/* =========================================
   PAGE 4 — VOICE MESSAGE
========================================= */

function voiceMessagePage() {
  return `
    <section class="placeholder-page voice-page">

      <h2>One Last Thing...</h2>

      <p>
        I wanted to leave you something special to me. It took me weeks to get
        it right, maybe you just want to hear my voice, but regardless i hope
        this brings you some solace.
      </p>

      <div class="voice-player">
        <div class="voice-player-icon"><span>♫</span></div>

        <p class="voice-player-title">A message from me to you</p>

        <audio controls preload="metadata">
          <source src="${asset("voice-message.mp3")}" type="audio/mpeg">
          Your browser does not support audio playback.
        </audio>
      </div>

      <span class="page-closing">All my love, always.</span>

    </section>`;
}

/* =========================================
   PAGE ROUTING
========================================= */

const pages = [
  christmasLetter,
  timelinePage,
  reminderPage,
  voiceMessagePage
];

function renderPage(pageNumber) {
  const page = pages[pageNumber - 1];
  return page ? page() : "";
}

/* =========================================
   OPENING SCREEN
========================================= */

function sugarCube() {
  return `
    <button class="sugar-cube-button" id="openCube"
      aria-label="Open me" type="button">

      <span class="sugar-cube">
        <span class="sugar-cube-top"></span>
        <span class="sugar-cube-front"><span>OPEN ME</span></span>
        <span class="sugar-cube-side"></span>
      </span>

    </button>`;
}

function openingScreen() {
  return `
    <main class="opening-scene">

      <div class="opening-copy">
        <span class="opening-eyebrow">A little something awaits</span>
        <h1>A Christmas surprise</h1>
      </div>

      ${sugarCube()}

    </main>`;
}

/* =========================================
   BOOK READER — FOUR PAGES / TWO SPREADS
========================================= */

function readerScreen() {
  const leftPage = spread * 2 + 1;
  const rightPage = leftPage + 1;

  return `
    <main class="reader">

      <div class="reader-topline">
        <span>A little book of memories</span>
        <span>Pages ${leftPage}–${rightPage} of ${TOTAL_PAGES}</span>
      </div>

      <div class="book-frame">

        <button
          class="turn-control turn-control--prev"
          id="previousPages"
          ${spread === 0 ? "disabled" : ""}
          aria-label="Previous pages"
          type="button">

          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 18L9 12L15 6"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"/>
          </svg>

        </button>

        <div class="book-spread">

          <article class="book-page book-page--left"
            data-page="${leftPage}">
            ${renderPage(leftPage)}
            <span class="page-number">${leftPage}</span>
          </article>

          <article class="book-page book-page--right"
            data-page="${rightPage}">
            ${renderPage(rightPage)}
            <span class="page-number">${rightPage}</span>
          </article>

        </div>

        <button
          class="turn-control turn-control--next"
          id="nextPages"
          ${spread === 1 ? "disabled" : ""}
          aria-label="Next pages"
          type="button">

          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 18L15 12L9 6"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"/>
          </svg>

        </button>

      </div>

      <div class="reader-footer">
        <span>Made with love, just for you</span>
      </div>

      <button class="back-to-cover" id="backToCover" type="button">
        Back to opening
      </button>

    </main>`;
}

/* =========================================
   EVENT HANDLERS
========================================= */

function attachEvents() {

  // Sugar cube opens the book directly.
  document.getElementById("openCube")?.addEventListener("click", () => {
    spread = 0;
    view = "reader";
    renderApp();
  });

  // Previous spread.
  document.getElementById("previousPages")?.addEventListener("click", () => {
    if (spread > 0) {
      spread--;
      renderApp();
    }
  });

  // Next spread.
  document.getElementById("nextPages")?.addEventListener("click", () => {
    if (spread < 1) {
      spread++;
      renderApp();
    }
  });

  // Return to the opening screen.
  document.getElementById("backToCover")?.addEventListener("click", () => {
    spread = 0;
    view = "opening";
    renderApp();
  });
}

/* =========================================
   APP RENDERING
========================================= */

function renderApp() {
  app.innerHTML = `
    <div class="app-shell ${view === "opening" ? "app-shell--opening" : ""}">

      <div class="winter-moon" aria-hidden="true"></div>

      ${firSprig("evergreen-branch--left")}
      ${firSprig("evergreen-branch--right")}

      <span class="scene-caption">December 15, 2026</span>

      ${view === "opening" ? openingScreen() : ""}
      ${view === "reader" ? readerScreen() : ""}

    </div>`;

  attachEvents();
}

/* =========================================
   START APPLICATION
========================================= */

renderApp();
