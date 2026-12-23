import { getDeckByID } from "./decks.js";
import { updateDeckCards } from "./api.js";
import { showError } from "./new-deck-view.js";

const textarea = document.querySelector("#new-card-view__text-area-input");
const submitBtn = document.querySelector("#new-card-view__submit-btn");
const submitForm = document.querySelector("#new-card-view-form");

let currentDeckId = null;

/**
 * Sets the deck that the next submitted card will be added to and resets the form.
 *
 * @param {string} deckId - The ID of the target deck.
 */
function setTargetDeck(deckId) {
  currentDeckId = deckId;
  submitForm.reset();
  updateSubmitState();
}

/**
 * Enables or disables the submit button based on whether the textarea has content.
 */
function updateSubmitState() {
  submitBtn.disabled = textarea.value.trim().length < 1;
}

/**
 * Validates and saves the new card, then navigates back to the deck view.
 *
 * @param {SubmitEvent} evt - The form submit event.
 */
function createNewCard(evt) {
  evt.preventDefault();

  const deck = getDeckByID(currentDeckId);
  if (!deck) {
    showError("Deck not found");
    return;
  }

  let card;
  try {
    card = JSON.parse(textarea.value);
  } catch {
    showError("JSON parsing failed");
    return;
  }

  const isValidText = (value) =>
    typeof value === "string" && value.trim().length > 0;
  if (!card || !isValidText(card.question) || !isValidText(card.answer)) {
    showError("card must have a non-empty question and answer");
    return;
  }

  updateDeckCards(deck, [
    ...deck.cards,
    { question: card.question.trim(), answer: card.answer.trim() },
  ])
    .then((updatedDeck) => {
      deck.cards = updatedDeck.cards;
      window.location.hash = "deck-view/" + deck._id;
    })
    .catch((error) => showError(error.message || error));
}

textarea.addEventListener("input", updateSubmitState);
submitForm.addEventListener("submit", createNewCard);
updateSubmitState();

export { setTargetDeck };
