
/* =========================================
   CHRISTMAS LETTER WEBSITE
   TWO-SPREAD OPEN BOOK
========================================= */

const app = document.getElementById("app");

if (!app) {
  throw new Error("Cannot find #app in index.html.");
}

const asset = (path) => new URL(path, document.baseURI).href;

let view = "opening";
let spread = 0;

const TOTAL_SPREADS = 2;

/* =========================================
   PHOTO GALLERY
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
   EVERGREEN DECORATIONS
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
    <svg
      class="evergreen-branch ${className}"
      viewBox="0 0 420 310"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15 28C105 73 188 136 410 290"
        stroke="#8b9b70"
        stroke-width="5"
        stroke-linecap="round"
      />
      ${branches}
      <circle cx="106" cy="89" r="6" fill="#a84347"/>
      <circle cx="248" cy="193" r="6" fill="#b94d4d"/>
      <circle cx="327" cy="244" r="5" fill="#d9b875"/>
    </svg>
  `;
}

/* =========================================
   OPENING SCREEN
========================================= */

function sugarCube() {
  return `
    <button
      class="sugar-cube-button"
      id="openSugarCube"
      type="button"
      aria-label="Open me"
    >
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
    <section class="letter-page letter-page--1">
      <div class="page-label">01</div>

      <div class="greeting">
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
              Meeting you changed my life, I really didn't think I
              would find my match. I wasn't even looking for it.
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
            }
          ], "letter-gallery")}

        </div>
      </div>
    </section>
  `;
}

/* =========================================
   PAGE 2 - RELATIONSHIP TIMELINE
========================================= */

function timelinePage() {
  const milestones = [
    {
      date: "THE BEGINNING",
      title: "June 26th / September 29th at 10:20pm",
      description:
        "when we first met / when you asked me to be my girlfriend, i was shocked and i remember thinking: holy shit i cant believe this is happening right now.",
      images: [
        "images/aMelMelMel.jpg"
      ]
    },
    {
      date: "OCTOBER 9,10,11TH",
      title: "Our first date",
      description:
        "I wasn't sure whether I 'loved' you at first, but this date proved otherwise, I loved you so so much.",
      images: [
        "images/timeline-1.JPG",
        "images/10-10.JPG"
      ]
    },
    {
      date: "OUR DAILY FACETIME CALLS",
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
    <section class="letter-page letter-page--2">
      <div class="page-label">02</div>

      <div class="timeline-page">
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
      </div>
    </section>
  `;
}

/* =========================================
   PAGE 3 - AFFIRMATIONS
========================================= */

function reminderPage() {
  return `
    <section class="letter-page letter-page--3">
      <div class="page-label">03</div>

      <div class="reminder-page">
        <h2 class="letter-heading">
          A little reminder for you.
        </h2>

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
            src: "images/reminder.JPG",
            alt: "A little reminder"
          }
        ], "reminder-gallery")}
      </div>
    </section>
  `;
}

/* =========================================
   PAGE 4 - VOICE MESSAGE
========================================= */

function voiceMessagePage() {
  return `
    <section class="letter-page letter-page--4">
      <div class="page-label">04</div>

      <div class="voice-page">
        <h2>One Last Thing...</h2>

        <p>
          I wanted to leave you something special to me.
          It took me weeks to get it right, maybe you just
          want to hear my voice, but regardless i hope
          this brings you some solace.
        </p>

        ${photoGallery([
          {
            src: "images/reminder-2.jpg",
            alt: "A special memory"
          }
        ], "voice-gallery")}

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
              type="audio/mpeg"
            />
            Your browser does not support audio playback.
          </audio>
        </div>

        <span class="page-closing">
          All my love, always.
        </span>
      </div>
    </section>
  `;
}

/* =========================================
   PAGE SELECTION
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
   OPEN BOOK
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
          type="button"
          aria-label="Previous pages"
          ${spread === 0 ? "disabled" : ""}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <div class="book-spread">

          <div class="book-page book-page--left">
            <div class="book-page-content">
              ${renderPage(leftPageNumber)}
            </div>
          </div>

          <div class="book-page book-page--right">
            <div class="book-page-content">
              ${renderPage(rightPageNumber)}
            </div>
          </div>

        </div>

        <button
          class="turn-control turn-control--next"
          id="nextSpread"
          type="button"
          aria-label="Next pages"
          ${spread === TOTAL_SPREADS - 1 ? "disabled" : ""}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

      </div>

      <button
        class="back-to-opening"
        id="backToOpening"
        type="button"
      >
        Back to opening
      </button>

    </main>
  `;
}

/* =========================================
   RENDER APPLICATION
========================================= */

function renderApp() {
  const content = view === "reader"
    ? readerScreen()
    : openingScreen();

  app.innerHTML = `
    <div class="app-shell">
      ${firSprig("evergreen-branch--left")}
      ${firSprig("evergreen-branch--right")}
      ${content}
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
  document
    .getElementById("openSugarCube")
    ?.addEventListener("click", openReader);

  document
    .getElementById("previousSpread")
    ?.addEventListener("click", previousSpread);

  document
    .getElementById("nextSpread")
    ?.addEventListener("click", nextSpread);

  document
    .getElementById("backToOpening")
    ?.addEventListener("click", backToOpening);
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
   START
========================================= */

renderApp();
