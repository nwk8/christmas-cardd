
const app = document.getElementById("app");

if (!app) throw new Error("Cannot find #app element.");

const asset = (path) => new URL(path, document.baseURI).href;

let view = "opening";
let spread = 0;

const TOTAL_SPREADS = 2;

function firSprig() {
  return `
    <svg class="fir-sprig" viewBox="0 0 180 100" aria-hidden="true">
      <path d="M10 90 Q85 50 170 10" fill="none" stroke="#b69b70" stroke-width="1.5"/>
      ${Array.from({ length: 11 }, (_, i) => {
        const x = 15 + i * 14;
        const y = 85 - i * 7;
        return `
          <path d="M${x} ${y} Q${x - 20} ${y - 18} ${x - 25} ${y - 25}"
            fill="none" stroke="#365847" stroke-width="3" stroke-linecap="round"/>
          <path d="M${x} ${y} Q${x + 15} ${y - 25} ${x + 20} ${y - 30}"
            fill="none" stroke="#365847" stroke-width="3" stroke-linecap="round"/>
          <path d="M${x} ${y} Q${x - 8} ${y + 18} ${x - 18} ${y + 20}"
            fill="none" stroke="#365847" stroke-width="3" stroke-linecap="round"/>
        `;
      }).join("")}
    </svg>
  `;
}

function photoGallery(images) {
  return `
    <div class="photo-gallery ${images.length > 1 ? "photo-gallery--multiple" : ""}">
      ${images.map((img) => `
        <figure class="photo">
          <img src="${asset(img.src)}" alt="${img.alt}" loading="lazy">
          ${img.caption ? `<figcaption>${img.caption}</figcaption>` : ""}
        </figure>
      `).join("")}
    </div>
  `;
}

function sugarCube() {
  return `
    <main class="opening-screen">
      ${firSprig()}
      <div class="opening-content">
        <p class="opening-eyebrow">A little something, made with love</p>

        <button class="sugar-cube" id="openBook" aria-label="Open Christmas letter">
          <span class="cube-face cube-face--top"></span>
          <span class="cube-face cube-face--front">
            <span class="cube-label">OPEN ME</span>
          </span>
          <span class="cube-face cube-face--side"></span>
        </button>

        <p class="opening-instruction">A little surprise for you</p>
      </div>
      ${firSprig()}
    </main>
  `;
}

function christmasLetter() {
  return `
    <article class="page-content letter-page">
      <div class="page-heading">
        <p class="page-eyebrow">December 2026</p>
        <h1>Merry Christmas, my love.</h1>
      </div>

      <div class="letter-body">
        <p>
          I hope this Christmas brings you as much warmth and happiness as you
          bring into my life. I'm so grateful for all the little moments we've
          shared and for the memories still waiting for us.
        </p>

        <p>
          Meeting you changed my life, I really didn't think I would find my
          match. I wasn't even looking for it. Out of all the people in that
          godforsaken city, I met you. I got to know you and
          experience what it's like to have someone who means everything to me.
          I'm so grateful I met you, I really wouldn't want it any other way.
        </p>
      </div>

      ${photoGallery([
        { src: "images/front-1.JPG", alt: "My baby ❤️", caption: "My baby ❤️" }
      ])}
      <span class="page-number">1</span>
    </article>
  `;
}

function timelinePage() {
  return `
    <article class="page-content timeline-page">
      <div class="page-heading">
        <p class="page-eyebrow">The little moments</p>
        <h1>Our story so far!</h1>
      </div>

      <div class="timeline">
        <section class="timeline-entry">
          <p class="timeline-date">THE BEGINNING</p>
          <h2>June 26th / September 29th at 10:20pm</h2>
          <p>
            When we first met / when you asked me to be my girlfriend,
            i was shocked and i remember thinking: holy shit i cant
            believe this is happening right now.
          </p>

          ${photoGallery([
            { src: "images/aMelMelMel.jpg", alt: "The beginning" }
          ])}
        </section>

        <section class="timeline-entry">
          <p class="timeline-date">OCTOBER 9,10,11TH</p>
          <h2>Our first date</h2>
          <p>
            I wasn't sure whether I 'loved' you at first, but this date
            proved otherwise, I loved you so so much.
          </p>

          ${photoGallery([
            { src: "images/timeline-1.JPG", alt: "Our first date" },
            { src: "images/10-10.JPG", alt: "Our first date together" }
          ])}
        </section>

        <section class="timeline-entry">
          <p class="timeline-date">OUR DAILY FACETIME CALLS</p>
          <h2>My favorite memory</h2>
          <p>
            The best part of my day, it makes long distance seem like
            nothing. You make my life better everyday, plus we photograph so well <3
          </p>

          ${photoGallery([
            { src: "images/timeline-4.JPG", alt: "Our FaceTime calls" },
            { src: "images/timeline-4-2.JPG", alt: "Another FaceTime memory" }
          ])}
        </section>
      </div>

      <span class="page-number">2</span>
    </article>
  `;
}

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
    <article class="page-content reminder-page">
      <div class="page-heading">
        <p class="page-eyebrow">For the days you need some affirmations</p>
      </div>

      ${photoGallery([
        { src: "images/reminder-2.JPG", alt: "A little reminder" }
      ])}

      <span class="page-number">3</span>
    </article>
  `;
}

function voiceMessagePage() {
  return `
    <article class="page-content voice-page">
      <div class="page-heading">
        <p class="page-eyebrow">A message from me</p>
        <h1>One Last Thing...</h1>
      </div>

      <p class="voice-intro">
        I picked out a song that’s been stuck in my head for a while now. 
        Maybe it’s a sign, or maybe I just wanted to share a little piece of it with you.
         Either way, I hope you enjoy it. ❤️
      </p>

      ${photoGallery([
        { src: "images/reminder.jpg", alt: "One last thing" }
      ])}

      <div class="spotify-card">
        <iframe
          src="https://open.spotify.com/embed/track/3jdP60owJ6h0qseocVMu4E?utm_source=generator"
          width="100%"
          height="152"
          frameborder="0"
          allowfullscreen=""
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

      <p class="voice-closing">All my love, always.</p>

      <span class="page-number">4</span>
    </article>
  `;
}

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
  const leftPage = spread === 0 ? 1 : 3;
  const rightPage = spread === 0 ? 2 : 4;

  return `
    <main class="reader-screen">
      <div class="book-frame">

        <button
          class="turn-control turn-control--prev"
          id="previousSpread"
          aria-label="Previous pages"
          ${spread === 0 ? "disabled" : ""}
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div class="book-spread">
          <div class="book-page book-page--left">
            <div class="book-page-content">
              ${renderPage(leftPage)}
            </div>
          </div>

          <div class="book-page book-page--right">
            <div class="book-page-content">
              ${renderPage(rightPage)}
            </div>
          </div>
        </div>

        <button
          class="turn-control turn-control--next"
          id="nextSpread"
          aria-label="Next pages"
          ${spread === TOTAL_SPREADS - 1 ? "disabled" : ""}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <div class="reader-footer">
        <span class="spread-label">${spread === 0 ? "I" : "II"}</span>
        <button class="back-to-opening" id="backToOpening">
          Back to opening
        </button>
      </div>
    </main>
  `;
}

function render() {
  app.innerHTML = view === "opening" ? sugarCube() : readerScreen();

  if (view === "opening") {
    document.getElementById("openBook")?.addEventListener("click", () => {
      view = "reader";
      spread = 0;
      render();
    });
  } else {
    document.getElementById("nextSpread")?.addEventListener("click", nextSpread);
    document.getElementById("previousSpread")?.addEventListener("click", previousSpread);

    document.getElementById("backToOpening")?.addEventListener("click", () => {
      view = "opening";
      render();
    });
  }
}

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

document.addEventListener("keydown", (event) => {
  if (view !== "reader") return;

  if (event.key === "ArrowRight") nextSpread();
  if (event.key === "ArrowLeft") previousSpread();
  if (event.key === "Escape") {
    view = "opening";
    render();
  }
});

render();
