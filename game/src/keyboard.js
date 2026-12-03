// The on-screen keyboard: three QWERTY rows plus wide Enter and Backspace
// keys, clickable with the mouse, coloured by what the guesses have taught
// the player about each letter.

const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

/**
 * Build the keyboard into its element. `onKey` receives 'ENTER', 'BACK', or
 * a single letter A-Z for every click.
 */
export function buildKeyboard(keyboardEl, onKey) {
  keyboardEl.textContent = '';
  for (const letters of ROWS) {
    const row = document.createElement('div');
    row.className = 'key-row';
    for (const letter of letters) {
      const key = document.createElement('button');
      key.type = 'button';
      key.dataset.key = letter;
      if (letter === 'ENTER') {
        key.className = 'key wide';
        key.textContent = 'Enter';
      } else if (letter === 'BACK') {
        key.className = 'key wide';
        key.textContent = '⌫';
        key.setAttribute('aria-label', 'Backspace');
      } else {
        key.className = 'key';
        key.textContent = letter;
      }
      key.addEventListener('click', () => onKey(letter));
      row.appendChild(key);
    }
    keyboardEl.appendChild(row);
  }
}

/** Recolour the letter keys from the best-known state of each letter. */
export function renderKeyboard(keyboardEl, letterStates) {
  const keys = keyboardEl.querySelectorAll('.key');
  for (const key of keys) {
    const letter = key.dataset.key;
    if (letter === 'ENTER' || letter === 'BACK') continue;
    const state = letterStates[letter];
    key.className = 'key' + (state ? ' ' + state : '');
  }
}
