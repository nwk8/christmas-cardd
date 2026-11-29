
const opening = document.getElementById('opening');
const card = document.getElementById('card');
const pageElement = document.getElementById('page');
const pageLabel = document.getElementById('pageLabel');
const pageDots = document.getElementById('pageDots');
const prevButton = document.getElementById('prevPage');
const nextButton = document.getElementById('nextPage');

let currentPage = 0;

const pages = [
  // PAGE 1: LETTER
  `
    <div class="center">
      <p class="small-label">December · With love</p>
      <h2 class="script">To my favourite person</h2>
      <div class="ornament">❦</div>
    </div>

    <img src="images/front.heic" alt="A favourite memory together">

    <div class="letter-text">
      <p>
        Merry Christmas, my love.
      </p>

      <p>
        I wanted to give you something that you could return to,
        something you could open whenever you wanted to be reminded
        of how loved you are.
      </p>

      <p>
        So here's a little piece of my heart, in writing.
      </p>
    </div>

    <div class="ornament">✦</div>
  `,

  // PAGE 2: TIMELINE
  `
    <div class="center">
      <p class="small-label">A collection of moments</p>
      <h2 class="script">Little pieces of us</h2>
    </div>

    <img class="photo" src="images/aMelMelMel.jpg" alt="A memory together">

    <p class="photo-caption">
      One of my favourite memories of us.
    </p>

    <img class="photo" src="images/timeline-1.HEIC" alt="Another memory together">

    <p class="photo-caption">
      A moment I wish I could relive.
    </p>

    <img class="photo" src="images/timeline-4.heic" alt="Another moment together">

    <p class="photo-caption">
      And so many more to come.
    </p>

    <div class="ornament">❦</div>
  `,

  // PAGE 3: REMINDERS
  `
    <div class="center">
      <p class="small-label">For the days you need it</p>
      <h2 class="script">A few reminders</h2>
      <div class="ornament">✦</div>
    </div>

    <div class="letter-text">
      <p>
        You are never too much.
      </p>

      <p>
        You don't have to earn my love.
      </p>

      <p>
        You deserve softness, patience and kindness.
      </p>

      <p>
        I am proud of you, even on the days when you
        don't feel proud of yourself.
      </p>

      <p>
        You make my life a little brighter simply by being in it.
      </p>

      <p>
        I love you in the ordinary moments, too.
      </p>
    </div>

    <div class="ornament">❦</div>

    <div class="center">
      <h2 class="script">Always, always.</h2>
    </div>
  `,

  // PAGE 4: VOICE MESSAGE
  `
    <div class="center">
      <p class="small-label">A little something to listen to</p>
      <h2 class="script">Hear me say it</h2>
      <div class="ornament">♫</div>
    </div>

    <p class="center">
      Whenever you miss me, or simply want to hear my voice,
      this is here for you.
    </p>

    <div class="audio-player">
      <audio controls preload="metadata">
        <source src="voice-message.mp3" type="audio/mpeg">
        Your browser does not support audio playback.
      </audio>
    </div>

    <div class="ornament">❦</div>

    <div class="center">
      <p class="small-label">Until every Christmas to come</p>
      <h2 class="script">I love you.</h2>
    </div>
  `
];

function renderPage() {
  pageElement.innerHTML = pages[currentPage];

  pageLabel.textContent =
    `${String(currentPage + 1).padStart(2, '0')} / ${String(pages.length).padStart(2, '0')}`;

  prevButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage === pages.length - 1;

  pageDots.innerHTML = pages
    .map((_, index) =>
      `<span class="dot ${index === currentPage ? 'active' : ''}"></span>`
    )
    .join('');
}

document.getElementById('openCard').addEventListener('click', () => {
  opening.classList.add('hidden');
  card.classList.remove('hidden');
  currentPage = 0;
  renderPage();
});

document.getElementById('closeCard').addEventListener('click', () => {
  card.classList.add('hidden');
  opening.classList.remove('hidden');
});

prevButton.addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    renderPage();
  }
});

nextButton.addEventListener('click', () => {
  if (currentPage < pages.length - 1) {
    currentPage++;
    renderPage();
  }
});

document.addEventListener('keydown', (event) => {
  if (card.classList.contains('hidden')) return;

  if (event.key === 'ArrowRight' && currentPage < pages.length - 1) {
    currentPage++;
    renderPage();
  }

  if (event.key === 'ArrowLeft' && currentPage > 0) {
    currentPage--;
    renderPage();
  }

  if (event.key === 'Escape') {
    card.classList.add('hidden');
    opening.classList.remove('hidden');
  }
});
