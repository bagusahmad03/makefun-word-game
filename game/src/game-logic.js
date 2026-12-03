// The pure rules of DRIFTWORD, with no DOM in them: how a guess is judged,
// how the secret word drifts after a guess, and how points and grades are
// counted. Everything here is a plain function of its inputs, so the
// screenshot scenes can play the real rules forward.

import { GRADES, POINTS } from './config.js';

export const TILE_GREEN = 'green';
export const TILE_YELLOW = 'yellow';
export const TILE_GREY = 'grey';

/**
 * The twist: after every guess the secret word drifts, its last letter
 * jumping to the front. APPLE becomes EAPPL, then LEAPP.
 */
export function driftWord(word) {
  if (word.length < 2) return word;
  return word[word.length - 1] + word.slice(0, -1);
}

/**
 * Judge one guess against the secret as it stands before the drift.
 * Returns one tile state per letter: green (right spot), yellow (in the
 * word, wrong spot), grey (not in the word). Repeated letters are handled
 * the fair way: greens claim their letters first, then yellows share what
 * is left, so a letter is never counted more times than it appears.
 */
export function evaluateGuess(guess, secret) {
  const result = new Array(guess.length).fill(TILE_GREY);
  const remaining = {};
  for (let i = 0; i < secret.length; i += 1) {
    if (guess[i] === secret[i]) {
      result[i] = TILE_GREEN;
    } else {
      remaining[secret[i]] = (remaining[secret[i]] || 0) + 1;
    }
  }
  for (let i = 0; i < guess.length; i += 1) {
    if (result[i] === TILE_GREEN) continue;
    if (remaining[guess[i]] > 0) {
      result[i] = TILE_YELLOW;
      remaining[guess[i]] -= 1;
    }
  }
  return result;
}

/** Points for the green tiles of one judged guess. */
export function greenPoints(result) {
  let greens = 0;
  for (const tile of result) if (tile === TILE_GREEN) greens += 1;
  return greens * POINTS.perGreen;
}

/**
 * The bonus for winning a level: 100 points per level number, minus 10 for
 * each guess after the first. Never below zero.
 */
export function winBonus(level, guessesUsed) {
  return Math.max(0, POINTS.winPerLevel * level - POINTS.extraGuessPenalty * (guessesUsed - 1));
}

/** The final grade for a total score: its letter and title from config. */
export function gradeForScore(total) {
  for (const entry of GRADES) {
    if (total >= entry.min) return entry;
  }
  return GRADES[GRADES.length - 1];
}

/**
 * The best known state of one letter across all guesses so far, for the
 * on-screen keyboard: green beats yellow beats grey.
 */
export function betterTileState(current, next) {
  const rank = { grey: 1, yellow: 2, green: 3 };
  if (!current) return next;
  return rank[next] > rank[current] ? next : current;
}
