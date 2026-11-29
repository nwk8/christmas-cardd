
/* =========================================
   CHRISTMAS LETTER
   VANILLA JAVASCRIPT VERSION OF App.jsx
========================================= */

const app = document.getElementById("app") || document.getElementById("root");

// GitHub Pages asset paths
const BASE = window.location.pathname.startsWith("/christmas-card/")
  ? "/christmas-card/"
  : "/";

const asset = (path) => `${BASE}${path}`;

// Application state
let view = "opening";
let spread = 0;

const TOTAL_SPREADS = 2;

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
   CHRISTMAS TREE ILLUSTRATION
========================================= */

function winterTree() {
  return `
    <svg class="tree-scene"
      viewBox="0 0 260 300"
      fill="none"
      role="img"
      aria-label="Illustration of a snow-covered Christmas tree">

      <defs>
        <linearGradient id="treeGreen"
          x1="50" y1="20" x2="210" y2="270">
          <stop stop-color="#66866a"/>
          <stop offset="1" stop-color="#183b32"/>
        </linearGradient>

        <linearGradient id="snowWhite"
          x1="80" y1="20" x2="190" y2="230">
          <stop stop-color="#fffdf3"/>
          <stop offset="1" stop-color="#d8e1d5"/>
        </linearGradient>
      </defs>

      <path
        d="M130 31L139 48L157 43L151 61L171 68L153 81L176 91L151 105L183 119L151 134L195 153L150 170L210 195L151 214L222 235H38L109 214L50 195L110 170L66 153L109 134L77 119L108 105L84 91L108 81L89 68L111 61L105 43L124 48Z"
        fill="url(#treeGreen)"
        stroke="#c7d2bc"
        stroke-width="1.5"/>

      <path
        d="M130 31L139 48L157 43L151 61L171 68L153 81L176 91L151 105L183 119L151 134L195 153L150 170L210 195L151 214L222 235H38L109 214L50 195L110 170L66 153L109 134L77 119L108 105L84 91L108 81L89 68L111 61L105 43L124 48Z"
        stroke="url(#snowWhite)"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-dasharray="2 9"/>

      <path d="M119 234H141V264H119Z" fill="#8a5b3e"/>

      <path
        d="M129 8L134 19L146 20L137 28L140 40L129 33L118 40L121 28L112 20L124 19Z"
        fill="#e6c987"
        stroke="#f5e8c9"
        stroke-width="1.5"/>

      <g fill="#d8b875">
        <circle cx="129" cy="78" r="4"/>
        <circle cx="104" cy="119" r="4"/>
        <circle cx="155" cy="145" r="4"/>
        <circle cx="112" cy="179" r="4"/>
        <circle cx="174" cy="200" r="4"/>
      </g>

      <g fill="#a84347">
        <circle cx="145" cy="100" r="5"/>
        <circle cx="128" cy="158" r="5"/>
        <circle cx="92" cy="195" r="5"/>
      </g>

      <g fill="#fffaf0">
        <circle cx="75" cy="87" r="2"/>
        <circle cx="188" cy="128" r="2"/>
        <circle cx="75" cy="177" r="2"/>
        <circle cx="190" cy="214" r="2"/>
      </g>

      <path d="M27 266C78 253 181 253 233 266"
        stroke="#e7e0cb" stroke-width="3" stroke-linecap="round"/>

      <path d="M48 276C102 267 166 267 213 276"
        stroke="#b8c8b8" stroke-width="2" stroke-linecap="round"/>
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

      <div class="opening-copy">
        <span class="opening-eyebrow">
          A little something awaits
        </span>

        <h1>A Christmas surprise</h1>
      </div>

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
            everything to me. I'm so grateful I met you, and I
            wouldn't want it any other way.
          </p>

        </div>

        <figure class="greeting-image">

          <img
            src="${asset("images/front.heic")}"
            alt="My baby ❤️"/>

          <figcaption>My baby ❤️</figcaption>

        </figure>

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
      date: "The beginning",
      title: "June 26th / September 29th at 10:20pm",
      description:
        "when we first met / when you asked me to be my girlfriend, i was shocked and i remember thinking: holy shit i cant believe this is happening right now.",
      image: asset("images/aMelMelMel.jpg")
    },
    {
      date: "October 9,10,11th",
      title: "Our first date",
      description:
        "I wasn't sure whether I 'loved' you at first, but this date proved otherwise, I loved you so so much.",
      image: asset("images/timeline-1.HEIC")
    },
    {
      date: "Our daily facetime calls",
      title: "A special memory",
      description:
        "The best part of my day, it makes long distance seem like nothing. You make my life better everyday",
      image: asset("images/timeline-4.heic")
    }
  ];

  return `
    <section class="timeline-page">

      <div class="timeline-heading">
        <h2>Our story so far!</h2>
      </div>

      <div class="timeline">

        ${milestones.map(milestone => `
          <article class="timeline-item">

            <span class="timeline-marker"></span>

            <div class="timeline-entry">

              <span class="timeline-date">
                ${milestone.date}
              </span>

              <h3>${milestone.title}</h3>

              <p>${milestone.description}</p>

              <figure class="timeline-photo">

                <img
                  src="${milestone.image}"
                  alt="${milestone.title}"/>

              </figure>

            </div>

          </article>
        `).join("")}

      </div>

    </section>
  `;
}

/* =========================================
   PAGE 3 - LOVE REMINDERS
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
   CHRISTMAS BOOK COVER
========================================= */

function coverScreen() {
  return `
    <main class="cover-scene">

      <section class="cover-copy">

        <p class="eyebrow">
          A little something for you
        </p>

        <h1>
          Merry<em>Christmas</em>
        </h1>

        <p>
          For a quiet moment, a warm candle, and someone dear
          (preferably me).
        </p>

        <span class="cover-note">
          Made by yours truly, with love
        </span>

      </section>

      <button
        class="cover-book"
        id="openBook"
        aria-label="Open the Christmas book"
        type="button">

        <div class="cover-art">

          <span class="cover-small">
            A little book of memories
          </span>

          <h2 class="cover-title">
            Merry<br/>Christmas
          </h2>

          ${winterTree()}

          <span class="cover-year">
            Christmas 2026
          </span>

        </div>

      </button>

    </main>
  `;
}

/* =========================================
   BOOK READER - FOUR PAGES / TWO SPREADS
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

function readerScreen() {
  const leftPageNumber = spread * 2 + 1;
  const rightPageNumber = leftPageNumber + 1;

  return `
    <main class="reader">

      <div class="reader-topline">

        <span>A little book of memories</span>

        <span>
          Pages ${leftPageNumber}–${rightPageNumber} of 4
        </span>

      </div>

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

          <div class="book-page book-page--left">

            ${renderPage(leftPageNumber)}

            <span class="page-number">
              ${leftPageNumber}
            </span>

          </div>

          <div class="book-page book-page--right">

            ${renderPage(rightPageNumber)}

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

      <div class="reader-footer">
        <span>Made with love, just for you</span>
      </div>

      <button
        class="back-to-cover"
        id="backToCover"
        type="button">

        Back to cover

      </button>

    </main>
  `;
}

/* =========================================
   MAIN RENDER
========================================= */

function renderApp() {
  const openingClass =
    view === "opening" ? "app-shell--opening" : "";

  let screenContent = "";

  if (view === "opening") {
    screenContent = openingScreen();
  } else if (view === "cover") {
    screenContent = coverScreen();
  } else if (view === "reader") {
    screenContent = readerScreen();
  }

  app.innerHTML = `
    <div class="app-shell ${openingClass}">

      <div class="winter-moon" aria-hidden="true"></div>

      ${firSprig("evergreen-branch--left")}

      ${firSprig("evergreen-branch--right")}

      <span class="scene-caption">
        December 15, 2026
      </span>

      ${screenContent}

    </div>
  `;

  attachEvents();
}

/* =========================================
   NAVIGATION
========================================= */

function openCover() {
  view = "cover";
  spread = 0;
  renderApp();
}

function openReader() {
  view = "reader";
  spread = 0;
  renderApp();
}

function backToCover() {
  view = "cover";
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
    sugarCube.addEventListener("click", openCover);
  }

  const book = document.getElementById("openBook");

  if (book) {
    book.addEventListener("click", openReader);
  }

  const previous = document.getElementById("previousSpread");

  if (previous) {
    previous.addEventListener("click", previousSpread);
  }

  const next = document.getElementById("nextSpread");

  if (next) {
    next.addEventListener("click", nextSpread);
  }

  const back = document.getElementById("backToCover");

  if (back) {
    back.addEventListener("click", backToCover);
  }
}

/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", event => {
  if (view !== "reader") return;

  if (event.key === "ArrowLeft") {
    previousSpread();
  }

  if (event.key === "ArrowRight") {
    nextSpread();
  }

  if (event.key === "Escape") {
    backToCover();
  }
});

/* =========================================
   START APPLICATION
========================================= */

renderApp();
