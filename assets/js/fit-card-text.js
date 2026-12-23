/**
 * Shrinks card text only when needed, keeping the largest fitting font size.
 *
 * @param {HTMLElement} textEl - The card's text element.
 */
export function fitCardText(textEl) {
  textEl.style.removeProperty("font-size");

  if (!textEl.getClientRects().length) {
    return;
  }

  const fits = () =>
    textEl.scrollWidth <= textEl.clientWidth &&
    textEl.scrollHeight <= textEl.clientHeight;

  if (fits()) {
    return;
  }

  let lower = 0;
  let upper = parseFloat(getComputedStyle(textEl).fontSize);

  while (upper - lower > 0.01) {
    const size = (lower + upper) / 2;
    textEl.style.fontSize = `${size}px`;
    if (fits()) {
      lower = size;
    } else {
      upper = size;
    }
  }

  textEl.style.fontSize = `${lower}px`;
}

function fitVisibleCards() {
  document
    .querySelectorAll("#deck-view .card__title, #carousel .carousel__card-text")
    .forEach(fitCardText);
}

window.addEventListener("resize", fitVisibleCards);
document.fonts.addEventListener("loadingdone", fitVisibleCards);
document.fonts.ready.then(fitVisibleCards);
