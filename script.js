
/* =========================================
   CHRISTMAS LETTER WEBSITE
========================================= */

const app = document.getElementById("app");

if (!app) {
  throw new Error('Cannot find the #app element in index.html.');
}

const asset = (path) => new URL(path, document.baseURI).href;

let view = "opening";
let spread = 0;

const TOTAL_SPREADS = 2;

/* =========================================
   IMAGE HELPER
========================================= */

function photoGallery(images, className = "") {
  return `
    <div class="photo-gallery ${className}">
      ${images.map((photo) => `
        <figure class="gallery-photo">
          <img
            src="${asset(photo.src)}"
            alt="${photo.alt || "A special memory"}"
            loading="lazy"
          />
          ${photo.caption ? `
            <figcaption>${photo.caption}</figcaption>
          ` : ""}
        </figure>
      `).join("")}
    </div>
  `;
}

/* =========================================
   EVERGREEN DECORATION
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
      </g>
    `;
  }

  return `
    <svg class="evergreen-branch ${className}"
      viewBox="0 0 420 310"
      fill="none"
      aria-hidden="true">

      <path d="M15 28C105 73 188 136 410 290"
        stroke="#8b9b70"
        stroke-width="5"
        stroke-linecap="round"/>

      ${branches}

      <circle cx="106" cy="89" r="6" fill="#a84347"/>
      <circle cx="248" cy="193" r="6" fill="#b94d4d"/>
      <circle cx="327" cy="244" r="5" fill="#d9b875"/>
    </svg>
  `;
}

/* =========================================
   OPENING SCREEN - SUGAR CUBE
========================================= */

function sugarCube() {
  return `
    <button
      class="sugar-cube-button"
      id="openSugarCube"
      aria-label="Open me"
      type="button">

      <span class="sugar-cube">
        <span class="sugar-cube-top"></span>

        <span class="sugar-cube-front">
          <span>OPEN ME</span>
        </span>

        <span class="sugar-cube-side"></span>
      </span>

    </button>
  `;
}

function openingScreen() {
  return `
    <main class="opening-scene">
      ${sugarCube()}
    </main>
  `;
}

/* =========================================
   PAGE 1 - CHRISTMAS LETTER
========================================= */

function christmasLetter() {
  return `
    <section class="greeting">

      <div class="greeting-content">

        <div class="greeting-text">

          <h2 class="letter-heading">
            Merry Christmas, my love.
          </h2>

          <p class="greeting-message">
            I hope this Christmas brings you as much warmth and
            happiness as you bring into my life. I'm so grateful
            for all the little moments we've shared, and for the
            memories still waiting for us.
          </p>

          <p class="story-text">
            Meeting you changed my life, I really didn't think
            I would find my match. I wasn't even looking for it.
            Out of all the people in that godforsaken city, I
            met you. I got to know you, care about you, and
            experience what it's like to have someone who means
            everything to me. I'm so grateful I met you, and
            I wouldn't want it any other way.
          </p>

        </div>

        ${photoGallery([
          {
            src: "images/front-1.JPG",
            alt: "My baby ❤️",
            caption: "My baby ❤️"
          },
          {
            src: "images/page-1.JPG",
            alt: "Another special memory"
          }
        ], "letter-gallery")}

      </div>

    </section>
  `;
}

/* =========================================
   PAGE 2 - TIMELINE
========================================= */

function timelinePage() {
  const milestones = [
    {
      date: "The beginning",
      title: "June 26th / September 29th at 10:20pm",
      description:
        "when we first met / when you asked me to be my girlfriend, i was shocked and i remember thinking: holy shit i cant believe this is happening right now.",
      images: [
        "images/aMelMelMel.jpg",
        "images/10-10.JPG"
      ]
    },
    {
      date: "October 9,10,11th",
      title: "Our first date",
      description:
        "I wasn't sure whether I 'loved' you at first, but this date proved otherwise, I loved you so so much.",
      images: [
        "images/timeline-1.JPG",
        "images/usus.JPG",
        "images/timeline-3.JPG"
      ]
    },
    {
      date: "Our daily facetime calls",
      title: "A special memory",
      description:
        "The best part of my day, it makes long distance seem like nothing. You make my life better everyday",
      images: [
        "images/timeline-4.JPG",
        "images/timeline-4-2.JPG"
      ]
    }
  ];

  return `
    <section class="timeline-page">

      <div class="timeline-heading">
        <h2>Our story so far!</h2>
      </div>

      <div class="timeline">

        ${milestones.map((milestone) => `
          <article class="timeline-item">

            <span class="timeline-marker"></span>

            <div class="timeline-entry">

              <span class="timeline-date">
                ${milestone.date}
              </span>

              <h3>${milestone.title}</h3>

              <p>${milestone.description}</p>

              ${photoGallery(
                milestone.images.map((image) => ({
                  src: image,
                  alt: milestone.title
                })),
                "timeline-gallery"
              )}

            </div>

          </article>
        `).join("")}

      </div>

    </section>
  `;
}

/* =========================================
   PAGE 3 - REMINDERS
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

      ${photoGallery([
        {
          src: "images/page3.JPG",
          alt: "A memory for you"
        },
        {
          src: "images/reminder.JPG",
          alt: "A little reminder"
        },
        {
          src: "images/reminder-2.jpg",
          alt: "Another little reminder"
        }
      ], "reminder-gallery")}

    </section>
  `;
}

/* =========================================
   PAGE 4 - VOICE RECORDING
========================================= */

function voiceMessagePage() {
  return `
    <section class="placeholder-page voice-page">

      <h2>One Last Thing...</h2>

      <p>
        I wanted to leave you something special to me.
        It took me weeks to get it right, maybe you just
        want to hear my voice, but regardless i hope
        this brings you some solace.
      </p>

      <div class="voice-player">

        <div class="voice-player-icon">
          <span>♫</span>
        </div>

        <p class="voice-player-title">
          A message from me to you
        </p>

        <audio controls preload="metadata">
          <source
            src="${asset("voice-message.mp3")}"
            type="audio/mpeg"/>

          Your browser does not support audio playback.
        </audio>

      </div>

      <span class="page-closing">
        All my love, always.
      </span>

    </section>
  `;
}

/* =========================================
   PAGE RENDERING
========================================= */

function renderPage(pageNumber) {
  switch (pageNumber) {
    case 1:
      return christmasLetter();

    case 2:
      return timelinePage();

    case 3:
      return reminderPage();

    case 4:
      return voiceMessagePage();

    default:
      return "";
  }
}

/* =========================================
   OPEN BOOK - TWO SPREADS
========================================= */

function readerScreen() {
  const leftPageNumber = spread * 2 + 1;
  const rightPageNumber = leftPageNumber + 1;

  return `
    <main class="reader">

      <div class="book-frame">

        <button
          class="turn-control turn-control--prev"
          id="previousSpread"
          ${spread === 0 ? "disabled" : ""}
          aria-label="Previous pages"
          type="button">

          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"/>
          </svg>

        </button>

        <div class="book-spread">

          <div
            class="book-page book-page--left"
            style="background-color: #f1e6d3; color: #394a3e;">

            <div class="book-page-content">
              ${renderPage(leftPageNumber)}
            </div>

            <span class="page-number">
              ${leftPageNumber}
            </span>

          </div>

          <div
            class="book-page book-page--right"
            style="background-color: #f1e6d3; color: #394a3e;">

            <div class="book-page-content">
              ${renderPage(rightPageNumber)}
            </div>

            <span class="page-number">
              ${rightPageNumber}
            </span>

          </div>

        </div>

        <button
          class="turn-control turn-control--next"
          id="nextSpread"
          ${spread === TOTAL_SPREADS - 1 ? "disabled" : ""}
          aria-label="Next pages"
          type="button">

          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"/>
          </svg>

        </button>

      </div>

      <button
        class="back-to-cover"
        id="backToOpening"
        type="button">
        Back to opening
      </button>

    </main>
  `;
}

/* =========================================
   MAIN APPLICATION RENDER
========================================= */

function renderApp() {
  const screenContent =
    view === "reader" ? readerScreen() : openingScreen();

  app.innerHTML = `
    <div class="app-shell">

      ${firSprig("evergreen-branch--left")}

      ${firSprig("evergreen-branch--right")}

      ${screenContent}

    </div>
  `;

  attachEvents();
}

/* =========================================
   NAVIGATION
========================================= */

function openReader() {
  view = "reader";
  spread = 0;
  renderApp();
}

function backToOpening() {
  view = "opening";
  spread = 0;
  renderApp();
}

function previousSpread() {
  if (spread > 0) {
    spread--;
    renderApp();
  }
}

function nextSpread() {
  if (spread < TOTAL_SPREADS - 1) {
    spread++;
    renderApp();
  }
}

/* =========================================
   EVENT LISTENERS
========================================= */

function attachEvents() {
  const sugarCube = document.getElementById("openSugarCube");

  if (sugarCube) {
    sugarCube.addEventListener("click", openReader);
  }

  const previous = document.getElementById("previousSpread");

  if (previous) {
    previous.addEventListener("click", previousSpread);
  }

  const next = document.getElementById("nextSpread");

  if (next) {
    next.addEventListener("click", nextSpread);
  }

  const back = document.getElementById("backToOpening");

  if (back) {
    back.addEventListener("click", backToOpening);
  }
}

/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", (event) => {
  if (view !== "reader") return;

  if (event.key === "ArrowLeft") {
    previousSpread();
  }

  if (event.key === "ArrowRight") {
    nextSpread();
  }

  if (event.key === "Escape") {
    backToOpening();
  }
});

/* =========================================
   START WEBSITE
========================================= */

renderApp();
