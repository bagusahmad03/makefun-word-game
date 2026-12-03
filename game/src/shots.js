// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward through the controller (typing and submitting guesses), so
// the frame is one a player could reach, and the same seed always stages the
// same frame. The staging player reads the current secret to script its
// guesses; a human player never sees it.

/** A guess that is close to the secret but never equal to it. */
function nearMiss(secret, salt) {
  const letters = secret.split('');
  const at = salt % letters.length;
  letters[at] = letters[at] === 'Z' ? 'A' : String.fromCharCode(letters[at].charCodeAt(0) + 1);
  const guess = letters.join('');
  return guess === secret ? nearMiss(secret, salt + 1) : guess;
}

function stageStart(controller, hud) {
  controller.startRun();
  hud.showHowto();
}

function stagePlay(controller, hud) {
  hud.hideHowto();
  controller.startRun();
  // Two judged guesses, so the board shows colours, a drifted target, and a
  // keyboard that has learned some letters; then a third guess half typed.
  controller.submitWord(nearMiss(controller.getState().secret, 0));
  controller.submitWord(nearMiss(controller.getState().secret, 1));
  const next = controller.getState().secret;
  controller.typeLetter(next[0]);
  controller.typeLetter(next[1]);
}

function stageEnd(controller, hud) {
  hud.hideHowto();
  controller.startRun();
  // Win levels 1 and 2 with one near miss each, then level 3 with two, so
  // the final-grade panel closes the run.
  for (let level = 0; level < 2; level += 1) {
    controller.submitWord(nearMiss(controller.getState().secret, level));
    controller.submitWord(controller.getState().secret);
    hud.hideRoundEnd();
    controller.startLevel(level + 1);
  }
  controller.submitWord(nearMiss(controller.getState().secret, 0));
  controller.submitWord(nearMiss(controller.getState().secret, 1));
  controller.submitWord(controller.getState().secret);
}

/** Stage the named scene (start, play or end; any other name is start). */
export function stageShot(name, controller, hud) {
  if (name === 'play') stagePlay(controller, hud);
  else if (name === 'end') stageEnd(controller, hud);
  else stageStart(controller, hud);
}
