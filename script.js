
const app = document.getElementById("app");

let view = "opening";
let spread = 0;

const TOTAL_SPREADS = 2;

const asset = (path) => new URL(path, document.baseURI).href;

// Try alternate filename extensions if an image fails to load.
// GitHub Pages treats uppercase and lowercase filenames differently.
function imageWithFallback(path, alt, alternatives = []) {
  const candidates = [path, ...alternatives];
  const candidateList = JSON.stringify(candidates);

  return `
    <img
      src="${asset(path)}"
      alt="${alt}"
      data-image-candidates='${candidateList}'
      class="page-image"
    >
  `;
}

function attachImageFallbacks() {
  document.querySelectorAll("img[data-image-candidates]").forEach((img) => {
    img.addEventListener("error", function () {
      const candidates = JSON.parse(this.dataset.imageCandidates);
      let currentIndex = Number(this.dataset.fallbackIndex || 0);

      currentIndex++;

      if (currentIndex < candidates.length) {
        this.dataset.fallbackIndex = currentIndex;
        this.src = asset(candidates[currentIndex]);
      } else {
        console.error("Could not load image:", candidates);
      }
    });
  });
}

function firSprig() {
  return `
    <div class="fir-sprig" aria-hidden="true">
      <span>✦</span>
    </div>
  `;
}

function photoGallery(images, alt = "A special memory") {
  return `
    <div class="photo-gallery">
      ${images.map((image) => `
        <img
          src="${asset(image)}"
          alt="${alt}"
          class="gallery-image"
        >
      `).join("")}
    </div>
  `;
}

function sugarCube() {
  return `
    <button class="sugar-cube" id="openCard" aria-label="Open your Christmas card">
      <span class="cube-text">OPEN ME</span>
    </button>
  `;
}

// =========================================
// PAGE 1 — CHRISTMAS LETTER
// =========================================

function christmasLetter() {
  return `
    <section class="letter-page">
      ${firSprig()}

      <div class="page-content">
        <p class="eyebrow">A LITTLE CHRISTMAS SURPRISE</p>

        <h1>Merry Christmas, my love.</h1>

        <p>
          I hope this Christmas brings you as much warmth and happiness
          as you bring into my life. I'm so grateful for all the little
          moments we've shared and for the memories still waiting for us.
        </p>

        <p>
          Meeting you changed my life, I really didn't think I would find
          my match. I wasn't even looking for it. Out of all the people in
          that godforsaken city, I met you. I got to know you and experience
          what it's like to have someone who means everything to me.
          I'm so grateful I met you, I really wouldn't want it any other way.
        </p>

        ${imageWithFallback(
          "images/front-1.JPG",
          "My baby ❤️",
          ["images/front-1.jpg", "images/front-1.jpeg", "images/front-1.HEIC"]
        )}

        <p class="image-caption">My baby ❤️</p>
      </div>
    </section>
  `;
}

// =========================================
// PAGE 2 — OUR MEMORIES
// =========================================

function timelinePage() {
  const memories = [
    {
      date: "The beginning",
      title: "June 26th / September 29th at 10:20pm",
      description:
        "when we first met / when you asked me to be my girlfriend, i was shocked and i remember thinking: holy shit i cant believe this is happening right now.",
      images: ["images/aMelMelMel.jpg"]
    },
    {
      date: "October 9,10,11th",
      title: "Our first date",
      description:
        "I wasn't sure whether I 'loved' you at first, but this date proved otherwise, I loved you so so much.",
      images: ["images/timeline-1.JPG", "images/10-10.JPG"]
    },
    {
      date: "Our daily facetime calls",
      title: "My favorite memory",
      description:
        "The best part of my day, it makes long distance seem like nothing. You make my life better everyday, plus we photograph so well <3",
      images: ["images/timeline-4.JPG", "images/timeline-4-2.JPG"]
    }
  ];

  return `
    <section class="timeline-page">
      <div class="page-content">
        <p class="eyebrow">A FEW OF MY FAVOURITE MOMENTS</p>
        <h2>Our little timeline</h2>

        <div class="timeline">
          ${memories.map((memory) => `
            <article class="timeline-item">
              <p class="timeline-date">${memory.date}</p>
              <h3>${memory.title}</h3>
              <p>${memory.description}</p>

              ${photoGallery(memory.images, memory.title)}
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

// =========================================
// PAGE 3 — LITTLE REMINDERS
// =========================================

function reminderPage() {
  const reminders = [
    "You are so, so loved. You are worthy of love even on your hardest days.",
    "You never have to earn my affection.",
    "I accept all the things that I cannot change. There's nothing about you that you need to change to earn my love",
    "I don't have to have everything figured out.",
    "I treat myself with compassion, even a fraction of the tenderness I see you with.",
    "You never EVER have to face everything alone. I will keep choosing you."
  ];

  return `
    <section class="reminder-page">
      <div class="page-content">
        <p class="eyebrow">A LITTLE SOMETHING TO REMEMBER</p>

        <h2>Some reminders for you</h2>

        <div class="reminder-list">
          ${reminders.map((reminder) => `
            <p class="reminder-item">${reminder}</p>
          `).join("")}
        </div>

        ${imageWithFallback(
          "images/reminder-2.JPG",
          "A little reminder for you",
          [
            "images/reminder-2.jpg",
            "images/reminder-2.jpeg",
            "images/reminder-2.HEIC",
            "images/reminder-2.heic"
          ]
        )}
      </div>
    </section>
  `;
}

// =========================================
// PAGE 4 — ONE LAST THING
// =========================================

function voiceMessagePage() {
  return `
    <section class="voice-message-page">
      <div class="page-content">
        <p class="eyebrow">JUST FOR YOU</p>

        <h2>One Last Thing...</h2>

        <p>
          I picked out a song that’s been stuck in my head for a while now.
          Maybe it’s a sign, or maybe I just wanted to share a little piece
          of it with you. Either way, I hope you enjoy it. ❤️
        </p>

        ${imageWithFallback(
          "images/reminder.jpg",
          "A little something for you",
          [
            "images/reminder.JPG",
            "images/reminder.jpeg",
            "images/reminder.HEIC",
            "images/reminder.heic"
          ]
        )}

        <div class="spotify-card">
          <iframe
            src="https://open.spotify.com/embed/track/3jdP60owJ6h0qseocVMu4E?utm_source=generator"
            width="100%"
            height="152"
            frameborder="0"
            allowfullscreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Spotify song player">
          </iframe>

          <a
            class="spotify-link"
            href="https://open.spotify.com/track/3jdP60owJ6h0qseocVMu4E"
            target="_blank"
            rel="noopener noreferrer">
            Listen on Spotify ↗
          </a>
        </div>

        <div class="audio-card">
          <p class="audio-title">A message from me to you</p>

          <audio controls preload="metadata">
            <source src="${asset("voice-message.mp3")}" type="audio/mpeg">
            Your browser does not support audio playback.
          </audio>
        </div>

        <p class="closing-message">All my love, always.</p>
      </div>
    </section>
  `;
}

// =========================================
// PAGE RENDERING
// =========================================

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

// =========================================
// OPENING SCREEN
// =========================================

function openingScreen() {
  return `
    <main class="opening-screen" id="opening">
      <div class="opening-content">
        <p class="eyebrow">A CHRISTMAS SURPRISE</p>
        <h1>For my favourite person</h1>
        <p class="opening-subtitle">Something little, made with love.</p>
        ${sugarCube()}
      </div>
    </main>
  `;
}

// =========================================
// BOOK / TWO-PAGE SPREAD
// =========================================

function readerScreen() {
  const leftPage = spread === 0 ? 1 : 3;
  const rightPage = spread === 0 ? 2 : 4;

  return `
    <main class="reader-screen" id="reader">

      <button
        class="turn-control previous"
        id="prevPage"
        aria-label="Previous spread"
        ${spread === 0 ? "disabled" : ""}
      >
        ‹
      </button>

      <div class="book-frame">
        <div class="book-spread">

          <article class="book-page">
            <div class="book-page-content">
              ${renderPage(leftPage)}
            </div>
          </article>

          <article class="book-page">
            <div class="book-page-content">
              ${renderPage(rightPage)}
            </div>
          </article>

        </div>
      </div>

      <button
        class="turn-control next"
        id="nextPage"
        aria-label="Next spread"
        ${spread === TOTAL_SPREADS - 1 ? "disabled" : ""}
      >
        ›
      </button>

      <button class="back-to-opening" id="backToOpening">
        Back to the beginning
      </button>

    </main>
  `;
}

// =========================================
// RENDER
// =========================================

function render() {
  if (view === "opening") {
    app.innerHTML = openingScreen();

    document.getElementById("openCard").addEventListener("click", () => {
      view = "reader";
      spread = 0;
      render();
    });

    return;
  }

  app.innerHTML = readerScreen();

  // Attach image fallback handling after rendering the pages.
  attachImageFallbacks();

  const nextButton = document.getElementById("nextPage");
  const previousButton = document.getElementById("prevPage");
  const backButton = document.getElementById("backToOpening");

  nextButton.addEventListener("click", nextSpread);
  previousButton.addEventListener("click", previousSpread);

  backButton.addEventListener("click", () => {
    view = "opening";
    spread = 0;
    render();
  });
}

// =========================================
// SPREAD NAVIGATION
// =========================================

function nextSpread() {
  if (spread < TOTAL_SPREADS - 1) {
    spread++;
    render();
  }
}

function previousSpread() {
  if (spread > 0) {
    spread--;
    render();
  }
}

// =========================================
// KEYBOARD NAVIGATION
// =========================================

document.addEventListener("keydown", (event) => {
  if (view !== "reader") return;

  if (event.key === "ArrowRight") {
    nextSpread();
  }

  if (event.key === "ArrowLeft") {
    previousSpread();
  }

  if (event.key === "Escape") {
    view = "opening";
    spread = 0;
    render();
  }
});

// Start the website.
render();
