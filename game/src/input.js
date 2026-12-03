// Physical keyboard input: A-Z types a letter, Enter submits the guess,
// Backspace deletes. While an overlay panel is open the keys are left alone,
// so Enter on a focused button still clicks that button.

export function attachKeyboard(handlers) {
  window.addEventListener('keydown', (event) => {
    if (handlers.isBlocked()) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      handlers.onEnter();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      handlers.onBackspace();
    } else if (/^[a-zA-Z]$/.test(event.key)) {
      handlers.onLetter(event.key.toUpperCase());
    }
  });
}
