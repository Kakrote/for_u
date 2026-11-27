const scene = document.querySelector("#surprise-scene");
const envelopeButton = document.querySelector("#envelope-button");
const letter = document.querySelector("#letter-reveal");
const foldButton = document.querySelector("#fold-letter");
const pageTitle = document.querySelector("#page-title");
const introCopy = document.querySelector("#intro-copy");
const envelopeLabel = envelopeButton.querySelector(".sr-only");

function setLetterOpen(isOpen) {
  scene.classList.toggle("is-open", isOpen);
  envelopeButton.setAttribute("aria-expanded", String(isOpen));
  envelopeButton.disabled = isOpen;
  envelopeLabel.textContent = isOpen ? "Your letter is open" : "Open your letter";
  pageTitle.textContent = isOpen
    ? "A little note, just for you."
    : "Someone left you a little something.";
  introCopy.textContent = isOpen
    ? "Just a little reminder that you’re pretty wonderful."
    : "Tap the envelope to open it.";
  letter.setAttribute("aria-hidden", String(!isOpen));
  letter.inert = !isOpen;

  if (isOpen) {
    foldButton.focus();
  } else {
    envelopeButton.focus();
  }
}

envelopeButton.addEventListener("click", () => setLetterOpen(true));
foldButton.addEventListener("click", () => setLetterOpen(false));
