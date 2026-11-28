
/* =========================================
   DECORATIONS
========================================= */

function FirSprig(className = "") {
  return `
    <svg class="evergreen-branch ${className}" viewBox="0 0 420 310"
      fill="none" aria-hidden="true">
      <path d="M15 28C105 73 188 136 410 290"
        stroke="#8b9b70" stroke-width="5" stroke-linecap="round"/>
      ${Array.from({ length: 12 }, (_, i) => {
        const x = 28 + i * 29;
        const y = 36 + i * 19;
        return `
          <path d="M${x} ${y} l-25 -28 M${x + 7} ${y + 5} l25 -23"
            stroke="#496c4e" stroke-width="5" stroke-linecap="round"/>
        `;
      }).join("")}
      <circle cx="106" cy="89" r="6" fill="#a84347"/>
      <circle cx="248" cy="193" r="6" fill="#b94d4d"/>
      <circle cx="327" cy="244" r="5" fill="#d9b875"/>
    </svg>
  `;
}

/* =========================================
   TITLE PAGE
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

        <p class="title-invitation">A little book of memories awaits.</p>

        <button class="sugar-cube-button" id="openSugarCube"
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
   PAGE 1 - LETTER
========================================= */

function ChristmasLetter() {
  return `
    <section class="greeting">
      <div class="greeting-content">
        <div class="greeting-text">
          <h2 class="letter-heading">Merry Christmas, my love.</h2>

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
        </div>

        <figure class="greeting-image">
          <img src="images/front.heic" alt="My baby ❤️">
          <figcaption>My baby ❤️</figcaption>
        </figure>
      </div>
    </section>
  `;
}

/* =========================================
   PAGE 2 - TIMELINE
========================================= */

function TimelinePage() {
  const milestones = [
    {
      date: "The beginning",
      title: "June 26th / September 29th at 10:20pm",
      description:
        "When we first met / when you asked me to be my girlfriend. I was shocked and I remember thinking: holy shit, I can't believe this is happening right now.",
      image: "images/aMelMelMel.jpg"
    },
    {
      date: "October 9, 10, 11th",
      title: "Our first date",
      description:
        "I wasn't sure whether I loved you at first, but this date proved otherwise. I loved you so, so much.",
      image: "images/timeline-1.HEIC"
    },
    {
      date: "Our daily FaceTime calls",
      title: "A special memory",
      description:
        "The best part of my day. It makes long distance seem like nothing. You make my life better every day.",
      image: "images/timeline-4.JPG"
    }
  ];

  return `
    <section class="timeline-page">
      <h2 class="timeline-heading">Our story so far!</h2>

      <div class="timeline">
        ${milestones.map(item => `
          <article class="timeline-item">
            <span class="timeline-date">${item.date}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <figure class="timeline-photo">
              <img src="${item.image}" alt="${item.title}">
            </figure>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

/* =========================================
   PAGE 3 - REMINDERS
========================================= */

function ReminderPage() {
  return `
    <section class="reminder-page">
      <span class="letter-eyebrow">For the days you need some affirmations</span>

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
        I wanted to leave you something special to me. It took me weeks
        to get it right. Maybe you just want to hear my voice, but
        regardless, I hope this brings you some solace.
      </p>

      <div class="voice-player">
        <div class="voice-player-icon">♫</div>
        <p class="voice-player-title">A message from me to you</p>

        <audio controls preload="metadata">
          <source src="voice-message.mp3" type="audio/mpeg">
          Your browser does not support audio playback.
        </audio>
      </div>

      <span class="page-closing">All my love, always.</span>
    </section>
  `;
}

/* =========================================
   BOOK READER
========================================= */

function Reader() {
  return `
    <main class="reader">

      <header class="reader-topline">
        <h1 class="reader-title">A little book of memories</h1>
        <p class="reader-subtitle">MADE WITH LOVE, JUST FOR YOU</p>
        <span id="pageRange">Pages 1–2 of 4</span>
      </header>

      <div class="book-frame">
        <button class="turn-control" id="previousSpread"
          disabled type="button" aria-label="Previous pages">
          ‹
        </button>

        <div class="book-spread">
          <div class="book-page" id="leftPage">
            ${ChristmasLetter()}
            <span class="page-number">1</span>
          </div>

          <div class="book-page" id="rightPage">
            ${TimelinePage()}
            <span class="page-number">2</span>
          </div>
        </div>

        <button class="turn-control" id="nextSpread"
          type="button" aria-label="Next pages">
          ›
        </button>
      </div>

      <footer class="reader-footer">
        Made with love, just for you
      </footer>

      <button class="back-to-cover" id="backToTitle" type="button">
        Back to title
      </button>
    </main>
  `;
}

/* =========================================
   APP STATE
========================================= */

const app = document.getElementById("app");

let currentView = "title";
let currentSpread = 0;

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
      ${currentView === "reader" ? Reader() : ""}
    </div>
  `;

  attachEvents();
}

/* =========================================
   NAVIGATION
========================================= */

function openLetter() {
  currentView = "reader";
  currentSpread = 0;
  renderApp();
}

function backToTitle() {
  currentView = "title";
  currentSpread = 0;
  renderApp();
}

function changeSpread(direction) {
  currentSpread = Math.max(0, Math.min(1, currentSpread + direction));
  updateSpread();
}

/* =========================================
   UPDATE PAGES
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
   EVENTS
========================================= */

function attachEvents() {
  document.getElementById("openSugarCube")
    ?.addEventListener("click", openLetter);

  document.getElementById("backToTitle")
    ?.addEventListener("click", backToTitle);

  document.getElementById("previousSpread")
    ?.addEventListener("click", () => changeSpread(-1));

  document.getElementById("nextSpread")
    ?.addEventListener("click", () => changeSpread(1));
}

document.addEventListener("keydown", event => {
  if (currentView !== "reader") return;

  if (event.key === "ArrowLeft") changeSpread(-1);
  if (event.key === "ArrowRight") changeSpread(1);
  if (event.key === "Escape") backToTitle();
});

/* START */
renderApp();
