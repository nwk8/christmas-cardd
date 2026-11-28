
/* =========================================
   CHRISTMAS CARD — VANILLA JAVASCRIPT
========================================= */

const app = document.getElementById("app");

let view = "opening";
let sectionIndex = 0;
let letterSpread = 0;

const asset = (path) => `./images/${path}`;

/* =========================================
   DECORATIONS
========================================= */

function firSprig(className = "") {
  return `
    <div class="fir-sprig ${className}" aria-hidden="true">
      ❧
    </div>
  `;
}

/* =========================================
   OPENING SCREEN
========================================= */

function openingScreen() {
  return `
    <main class="opening-screen">

      <p>Something just for you</p>

      <h1>A Christmas surprise</h1>

      <button
        class="sugar-cube"
        id="open-card"
        aria-label="Open your Christmas letter"
      >
        <span class="sugar-cube-shape">❄</span>
      </button>

      <button class="open-button" id="open-button">
        OPEN ME
      </button>

    </main>
  `;
}

/* =========================================
   LETTER — FOUR INDIVIDUAL PAGES
========================================= */

const letterPages = [

  // PAGE 1
  `
    <div class="letter-content">
      <h2>My love,</h2>

      <p>
        Your first page of the letter goes here.
        Write your opening thoughts here.
      </p>
    </div>
  `,

  // PAGE 2
  `
    <div class="letter-content">

      <p>
        Your second page of the letter goes here.
        Continue your message here.
      </p>

    </div>
  `,

  // PAGE 3
  `
    <div class="letter-content">

      <p>
        Your third page of the letter goes here.
        Continue your message here.
      </p>

    </div>
  `,

  // PAGE 4
  `
    <div class="letter-content">

      <p>
        Your final page of the letter goes here.
      </p>

      <div class="letter-signature">
        With all my love
      </div>

    </div>
  `
];

/* =========================================
   LETTER SPREAD RENDERING
========================================= */

function letterPage() {
  const leftPage = letterPages[letterSpread * 2];
  const rightPage = letterPages[letterSpread * 2 + 1];

  return `
    <div class="book-spread">

      <section class="book-page book-page--left">
        ${leftPage}
      </section>

      <section class="book-page book-page--right">
        ${rightPage}
      </section>

    </div>
  `;
}

/* =========================================
   TIMELINE
========================================= */

function timelinePage() {
  return `
    <div class="book-spread">

      <section class="book-page book-page--left">
        <div class="timeline-content">

          <h2>Our little memories</h2>

          <img
            src="${asset("aMelMelMel.jpg")}"
            alt="A memory together"
          >

          <p>
            A little moment that means so much to me.
          </p>

        </div>
      </section>

      <section class="book-page book-page--right">
        <div class="timeline-content">

          <img
            src="${asset("timeline-1.HEIC")}"
            alt="Another memory together"
          >

          <p>
            Another memory I will always hold close.
          </p>

          <img
            src="${asset("timeline-4.JPG")}"
            alt="A special memory"
          >

        </div>
      </section>

    </div>
  `;
}

/* =========================================
   LOVE REMINDERS
========================================= */

const reminders = [
  "You are so, so loved.",
  "You never have to earn my affection.",
  "I'm happy with you, even in the quiet moments.",
  "You don't have to have everything figured out.",
  "I'm grateful that I get to know you.",
  "You never EVER have to face everything alone."
];

function remindersPage() {
  return `
    <div class="book-spread">

      <section class="book-page book-page--left">
        <div class="reminders-content">

          <h2>A few things to remember</h2>

          ${reminders.slice(0, 3).map(reminder => `
            <div class="reminder">${reminder}</div>
          `).join("")}

        </div>
      </section>

      <section class="book-page book-page--right">
        <div class="reminders-content">

          ${reminders.slice(3).map(reminder => `
            <div class="reminder">${reminder}</div>
          `).join("")}

        </div>
      </section>

    </div>
  `;
}

/* =========================================
   VOICE MESSAGE
========================================= */

function voiceMessagePage() {
  return `
    <div class="book-spread">

      <section class="book-page book-page--left">
        <div class="voice-content">

          <h2>A little something from me</h2>

          <p>
            I wanted you to have my voice here, too.
          </p>

        </div>
      </section>

      <section class="book-page book-page--right">
        <div class="voice-content">

          <p>
            Whenever you want to hear me, press play.
          </p>

          <audio controls preload="none">
            <source
              src="${asset("voice-message.mp3")}"
              type="audio/mpeg"
            >
            Your browser does not support audio playback.
          </audio>

        </div>
      </section>

    </div>
  `;
}

/* =========================================
   READER SECTIONS
========================================= */

const sections = [
  {
    render: letterPage,
    type: "letter"
  },
  {
    render: timelinePage,
    type: "normal"
  },
  {
    render: remindersPage,
    type: "normal"
  },
  {
    render: voiceMessagePage,
    type: "normal"
  }
];

/* =========================================
   READER NAVIGATION
========================================= */

function renderReader() {
  const currentSection = sections[sectionIndex];

  app.innerHTML = `
    <main class="scene">

      <div class="moon"></div>

      ${firSprig("fir-top-left")}
      ${firSprig("fir-bottom-right")}

      <div class="reader">

        <div class="book-frame">
          ${currentSection.render()}
        </div>

        <nav class="reader-navigation">

          <button
            id="previous-button"
            ${sectionIndex === 0 && letterSpread === 0 ? "disabled" : ""}
          >
            ← PREVIOUS
          </button>

          <button
            id="next-button"
          >
            NEXT →
          </button>

        </nav>

      </div>

      <div class="scene-caption">
        A little winter magic
      </div>

    </main>
  `;

  document
    .getElementById("previous-button")
    .addEventListener("click", previousPage);

  document
    .getElementById("next-button")
    .addEventListener("click", nextPage);
}

/* =========================================
   NEXT
========================================= */

function nextPage() {
  const currentSection = sections[sectionIndex];

  if (currentSection.type === "letter" && letterSpread === 0) {
    letterSpread = 1;
    renderReader();
    return;
  }

  if (sectionIndex < sections.length - 1) {
    sectionIndex++;
    letterSpread = 0;
    renderReader();
  }
}

/* =========================================
   PREVIOUS
========================================= */

function previousPage() {
  const currentSection = sections[sectionIndex];

  if (currentSection.type === "letter" && letterSpread === 1) {
    letterSpread = 0;
    renderReader();
    return;
  }

  if (sectionIndex > 0) {
    sectionIndex--;
    letterSpread = 0;
    renderReader();
  }
}

/* =========================================
   OPEN THE CARD
========================================= */

function openCard() {
  view = "reader";
  sectionIndex = 0;
  letterSpread = 0;

  renderReader();
}

/* =========================================
   INITIAL RENDER
========================================= */

function renderApp() {
  app.innerHTML = `
    <main class="scene">

      <div class="moon"></div>

      ${firSprig("fir-top-left")}
      ${firSprig("fir-bottom-right")}

      ${openingScreen()}

      <div class="scene-caption">
        A little winter magic
      </div>

    </main>
  `;

  document
    .getElementById("open-card")
    .addEventListener("click", openCard);

  document
    .getElementById("open-button")
    .addEventListener("click", openCard);
}

renderApp();
