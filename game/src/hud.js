// The heads-up display: the level, score and drift counters, the message
// line, and the two overlay panels (how to play, and the end of a level).
// It only writes text and toggles visibility; the controller decides what.

export function createHud(els) {
  function updateHud(level, levelCount, score, drifts) {
    els.level.textContent = level + ' / ' + levelCount;
    els.score.textContent = String(score);
    els.drift.textContent = '↻ ' + drifts;
  }

  /** kind is '', 'error', or 'win'; it only picks the message colour. */
  function showMessage(text, kind) {
    els.message.textContent = text;
    els.message.className = 'message' + (kind ? ' ' + kind : '');
  }

  function showHowto() {
    els.howto.classList.remove('hidden');
  }

  function hideHowto() {
    els.howto.classList.add('hidden');
  }

  function isHowtoOpen() {
    return !els.howto.classList.contains('hidden');
  }

  /**
   * Show the end-of-level panel. `nextLabel` is the main button's text:
   * 'Next level' mid-run, or 'Play again' after the final grade.
   */
  function showRoundEnd(title, text, scoreLine, nextLabel) {
    els.roundendTitle.textContent = title;
    els.roundendText.textContent = text;
    els.roundendScore.textContent = scoreLine;
    els.nextBtn.textContent = nextLabel;
    els.roundend.classList.remove('hidden');
  }

  function hideRoundEnd() {
    els.roundend.classList.add('hidden');
  }

  function isRoundEndOpen() {
    return !els.roundend.classList.contains('hidden');
  }

  return {
    updateHud,
    showMessage,
    showHowto,
    hideHowto,
    isHowtoOpen,
    showRoundEnd,
    hideRoundEnd,
    isRoundEndOpen,
  };
}
