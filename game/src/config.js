// Every tuning number for DRIFTWORD in one place: the three levels, the try
// limit, and how points are earned. No DOM and no rules live here, only values
// the rest of the game reads.

/** The run is three levels; each level uses a longer secret word. */
export const LEVELS = [
  { level: 1, length: 4 },
  { level: 2, length: 5 },
  { level: 3, length: 6 },
];

/** Guesses allowed per level before the level is lost. */
export const MAX_TRIES = 6;

/** Points: each green tile, the win bonus per level, and the cost of a slow win. */
export const POINTS = {
  perGreen: 5,
  winPerLevel: 100,
  extraGuessPenalty: 10,
};

/**
 * Final grades by total score, best first. Winning every level on the first
 * guess scores 675; near-miss greens on the way can add a little more, so S
 * starts below that.
 */
export const GRADES = [
  { min: 550, grade: 'S', title: 'Drift Master' },
  { min: 450, grade: 'A', title: 'Word Chaser' },
  { min: 350, grade: 'B', title: 'Steady Guesser' },
  { min: 250, grade: 'C', title: 'Warm Trail' },
  { min: 0, grade: 'D', title: 'Lost in the Drift' },
];
