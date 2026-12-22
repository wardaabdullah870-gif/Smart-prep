// src/pickyFilter.js

function has(text, word) {
  return String(text).toLowerCase().includes(word.trim().toLowerCase());
}

// true = the meal is OK to show (it has none of the foods to avoid)
export function isAllowed(meal, avoid = []) {
  return !avoid.some(
    (word) =>
      word &&
      (has(meal.name, word) ||
        (meal.ingredients || []).some((i) => has(i.name, word)))
  );
}

// returns the ingredients the user wants left out, e.g. ["onion"]
export function leaveOutNotes(meal, leaveOut = []) {
  return leaveOut.filter(
    (word) => word && (meal.ingredients || []).some((i) => has(i.name, word))
  );
}