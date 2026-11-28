
/* =========================================
   ASSET PATHS
========================================= */

const asset = (path) => path;

/* =========================================
   EVERGREEN DECORATIONS
========================================= */

function FirSprig(className = "") {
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
      viewBox="0 0 420 310" fill="none" aria-hidden="true">
      <path d="M15 28C105 73 188 136 410 290"
        stroke="#8b9b70" stroke-width="5" stroke-linecap="round"/>
      ${branches}
      <circle cx="106" cy="89" r="6" fill="#a84347"/>
      <circle cx="248" cy="193" r="6" fill="#b94d4d"/>
      <circle cx="327" cy="244" r="5" fill="#d9b875"/>
    </svg>
  `;
}

/* =========================================
   CHRISTMAS TREE
========================================= */

function WinterTree() {
  return `
    <svg class="tree-scene" viewBox="0 0 260 300"
      fill="none" role="img"
      aria-label="Snow-covered Christmas tree">

      <defs>
        <linearGradient id="treeGreen" x1="50" y1="20" x2="210" y2="270">
          <stop stop-color="#66866a"/>
          <stop offset="1" stop-color="#183b32"/>
        </linearGradient>
        <linearGradient id="snowWhite" x1="80" y1="20" x2="190" y2="230">
          <stop stop-color="#fffdf3"/>
          <stop offset="1" stop-color="#d8e1d5"/>
        </linearGradient>
      </defs>

      <path d="M130 31L139 48L157 43L151 61L171 68L153 81L176 91L151 105L183 119L151 134L195 153L150 170L210 195L151 214L222 235H38L109 214L50 195L110 170L66 153L109 134L77 119L108 105L84 91L108 81L89 68L111 61L105 43L124 48Z"
        fill="url(#treeGreen)" stroke="#c7d2bc" stroke-width="1.5"/>

      <path d="M130 31L139 48L157 43L151 61L171 68L153 81L176 91L151 105L183 119L151 134L195 153L150 170L210 195L151 214L222 235H38L109 214L50 195L110 170L66 153L109 134L77 119L108 105L84 91L108 81L89 68L111 61L105 43L124 48Z"
        stroke="url(#snowWhite)" stroke-width="3"
        stroke-linecap="round" stroke-linejoin="round"
        stroke-dasharray="2 9"/>

      <path d="M119 234H141V264H119Z" fill="#8a5b3e"/>

      <path d="M129 8L134 19L146 20L137 28L140 40L129 33L118 40L121 28L112 20L124 19Z"
        fill="#e6c987" stroke="#f5e8c9" stroke-width="1.5"/>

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
   OPENING SUGAR CUBE
========================================= */

function SugarCube() {
  return `
    <button class="sugar-cube-button" id="openSugarCube"
      aria-label="Open me" type="button">
      <span class="sugar-cube">
        <span class="sugar-cube-top"></span>
        <span class="sugar-cube-front"><span>OPEN ME</span></span>
        <span class="sugar-cube-side"></span>
      </span>
    </button>
  `;
}

/* =========================================
   PAGE 1 - CHRISTMAS LETTER
========================================= */

function ChristmasLetter() {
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
    </section>
  `;
}

/* =========================================
   PAGE 2 - RELATIONSHIP TIMELINE
========================================= */

function TimelinePage() {
  const milestones = [
    {
      date: "The beginning",
      title: "June 26th / September 29th at 10:20pm",
      description:
        "when we first met / when you asked me to be my girlfriend, i was shocked and i remember thinking: holy shit i cant believe this is happening right now.",
      image: "images/aMelMelMel.jpg"
    },
    {
      date: "October 9, 10, 11th",
      title: "Our first date",
      description:
        "I wasn't sure whether I 'loved' you at first, but this date proved otherwise, I loved you so so much.",
      image: "images/timeline-1.HEIC"
    },
    {
      date: "Our daily facetime calls",
      title: "A special memory",
      description:
        "The best part of my day, it makes long distance seem like nothing. You make my life better everyday.",
      image: "images/timeline-4.JPG"
    }
  ];

  return `
    <section class="timeline-page">
      <h2 class="timeline-heading">Our story so far!</h2>

      <div class="timeline">
        ${milestones.map((milestone) => `
          <article class="timeline-item">
            <div class="timeline-entry">
              <span class="timeline-date">${milestone.date}</span>
              <h3>${milestone.title}</h3>
              <p>${milestone.description}</p>

              <figure class="timeline-photo">
                <img src="${asset(milestone.image)}"
                  alt="${milestone.title}">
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

function ReminderPage() {
  return `
    <section class="reminder-page">
      <span class="letter-eyebrow">
        For the days you need some affirmations
      </span>

      <h2 class="reminder-heading">A few things to remember...</h2>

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
   PAGE 4 - VOICE MESSAGE
========================================= */

function VoiceMessagePage() {
  return `
    <section class="voice-page">
      <h2 class="voice-heading">One Last Thing...</h2>

      <p class="voice-description">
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
    </section>
  `;
}

/* =========================================
   CHRISTMAS BOOK COVER
========================================= */

function Cover() {
  return `
    <main class="cover-scene">
      <section class="cover-copy">
        <p class="eyebrow">A little something for you</p>

        <h1 class="cover-main-title">
          Merry <em>Christmas</em>
        </h1>

        <p class="cover-description">
          For a quiet moment, a warm candle, and someone dear (preferably me).
        </p>

        <span class="cover-note">Made by yours truly, with love</span>
      </section>

      <button class="cover-book" id="openBook"
        aria-label="Open the Christmas book" type="button">
        <div class="cover-art">
          <span class="cover-small">A little book of memories</span>
          <h2 class="cover-title">Merry<br>Christmas</h2>
          ${WinterTree()}
          <span class="cover-year">Christmas 2026</span>
        </div>
      </button>
    </main>
  `;
}

/* =========================================
   BOOK READER
========================================= */

function Reader() {
  return `
    <main class="reader">

      <header class="reader-topline">
        <h1 class="reader-title">Merry Christmas</h1>
        <p class="reader-subtitle">A LITTLE BOOK OF MEMORIES</p>
        <span id="pageRange">Pages 1–2 of 4</span>
      </header>

      <div class="book-frame">

        <button class="turn-control turn-control--prev"
          id="previousSpread" disabled
          aria-label="Previous pages" type="button">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 18L9 12L15 6"
              stroke="currentColor" stroke-width="1.7"
              stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <div class="book-spread">

          <div class="book-page book-page--left" id="leftPage">
            ${ChristmasLetter()}
            <span class="page-number">1</span>
          </div>

          <div class="book-page book-page--right" id="rightPage">
            ${TimelinePage()}
            <span class="page-number">2</span>
          </div>

        </div>

        <button class="turn-control turn-control--next"
          id="nextSpread" aria-label="Next pages" type="button">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 18L15 12L9 6"
              stroke="currentColor" stroke-width="1.7"
              stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

      </div>

      <footer class="reader-footer">
        <span>Made with love, just for you</span>
      </footer>

      <button class="back-to-cover" id="backToCover" type="button">
        Back to cover
      </button>

    </main>
  `;
}

/* =========================================
   APP STATE
========================================= */

const app = document.getElementById("app");

let currentView = "opening";
let currentSpread = 0;

/* =========================================
   RENDER APP
========================================= */

function renderApp() {
  app.innerHTML = `
    <div class="app-shell ${currentView === "opening" ? "app-shell--opening" : ""}">

      <div class="winter-moon" aria-hidden="true"></div>

      ${FirSprig("evergreen-branch--left")}
      ${FirSprig("evergreen-branch--right")}

      <span class="scene-caption">December 15, 2026</span>

      ${currentView === "opening" ? `
        <main class="opening-scene">
          <div class="opening-copy">
            <span class="opening-eyebrow">A little something awaits</span>
            <h1>A Christmas surprise</h1>
          </div>
          ${SugarCube()}
        </main>
      ` : ""}

      ${currentView === "cover" ? Cover() : ""}
      ${currentView === "reader" ? Reader() : ""}

    </div>
  `;

  attachEvents();
}

/* =========================================
   VIEW NAVIGATION
========================================= */

function openCover() {
  currentView = "cover";
  currentSpread = 0;
  renderApp();
}

function openReader() {
  currentView = "reader";
  currentSpread = 0;
  renderApp();
}

function backToCover() {
  currentView = "cover";
  currentSpread = 0;
  renderApp();
}

function changeSpread(direction) {
  currentSpread = Math.max(0, Math.min(1, currentSpread + direction));
  updateSpread();
}

/* =========================================
   UPDATE BOOK PAGES
========================================= */

function updateSpread() {
  const leftPage = document.getElementById("leftPage");
  const rightPage = document.getElementById("rightPage");
  const pageRange = document.getElementById("pageRange");
  const previous = document.getElementById("previousSpread");
  const next = document.getElementById("nextSpread");

  if (!leftPage || !rightPage) return;

  if (currentSpread === 0) {
    leftPage.innerHTML =
      ChristmasLetter() + '<span class="page-number">1</span>';

    rightPage.innerHTML =
      TimelinePage() + '<span class="page-number">2</span>';
  } else {
    leftPage.innerHTML =
      ReminderPage() + '<span class="page-number">3</span>';

    rightPage.innerHTML =
      VoiceMessagePage() + '<span class="page-number">4</span>';
  }

  leftPage.scrollTop = 0;
  rightPage.scrollTop = 0;

  pageRange.textContent = currentSpread === 0
    ? "Pages 1–2 of 4"
    : "Pages 3–4 of 4";

  previous.disabled = currentSpread === 0;
  next.disabled = currentSpread === 1;
}

/* =========================================
   BUTTON EVENTS
========================================= */

function attachEvents() {
  document.getElementById("openSugarCube")
    ?.addEventListener("click", openCover);

  document.getElementById("openBook")
    ?.addEventListener("click", openReader);

  document.getElementById("backToCover")
    ?.addEventListener("click", backToCover);

  document.getElementById("previousSpread")
    ?.addEventListener("click", () => changeSpread(-1));

  document.getElementById("nextSpread")
    ?.addEventListener("click", () => changeSpread(1));
}

/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", (event) => {
  if (currentView !== "reader") return;

  if (event.key === "ArrowLeft") {
    changeSpread(-1);
  }

  if (event.key === "ArrowRight") {
    changeSpread(1);
  }

  if (event.key === "Escape") {
    backToCover();
  }
});

/* =========================================
   START
========================================= */

renderApp();
