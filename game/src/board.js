// The guess board: building its rows of tiles and painting the letters and
// colours the game state holds. Drawing only; it never decides a rule.

/** Build a fresh board of `rows` guess rows, each `cols` tiles wide. */
export function buildBoard(boardEl, rows, cols) {
  boardEl.textContent = '';
  for (let r = 0; r < rows; r += 1) {
    const row = document.createElement('div');
    row.className = 'board-row';
    for (let c = 0; c < cols; c += 1) {
      const tile = document.createElement('div');
      tile.className = 'tile';
      row.appendChild(tile);
    }
    boardEl.appendChild(row);
  }
}

/**
 * Paint the board from the level state: finished guesses with their tile
 * colours, the row being typed with its letters so far, and the empty rows
 * after it. The tile under the next letter is highlighted.
 */
export function renderBoard(boardEl, guesses, currentGuess, currentRow) {
  const rows = boardEl.children;
  for (let r = 0; r < rows.length; r += 1) {
    const tiles = rows[r].children;
    for (let c = 0; c < tiles.length; c += 1) {
      const tile = tiles[c];
      if (r < guesses.length) {
        tile.textContent = guesses[r].word[c] || '';
        tile.className = 'tile ' + guesses[r].result[c];
      } else if (r === currentRow) {
        const letter = currentGuess[c] || '';
        tile.textContent = letter;
        tile.className = 'tile' + (letter ? ' filled' : '') + (c === currentGuess.length ? ' current' : '');
      } else {
        tile.textContent = '';
        tile.className = 'tile';
      }
    }
  }
}
