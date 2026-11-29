
const opening = document.getElementById("opening");
const letter = document.getElementById("letter");

const openButton = document.getElementById("openCard");
const backButton = document.getElementById("backToOpening");

function openLetter() {
  opening.classList.add("hidden");
  letter.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function returnToOpening() {
  letter.classList.add("hidden");
  opening.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

openButton.addEventListener("click", openLetter);
backButton.addEventListener("click", returnToOpening);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !letter.classList.contains("hidden")) {
    returnToOpening();
  }
});
