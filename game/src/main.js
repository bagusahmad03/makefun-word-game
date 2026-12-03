// DRIFTWORD boot and controller: owns the run state (level, score, drifts,
// the secret word as it drifts, and the guesses so far), wires the board,
// keyboard, HUD and input together, and moves the game from the how-to-play
// panel through three levels to the final grade.
//
// ?seed=N deals the same secret words every time. ?shot=start|play|end
// (with &seed=N) stages that scene through the real rules and then sets
// window.__shotReady, so a screenshot shows a frame a player could reach.

import { LEVELS, MAX_TRIES } from './config.js';
import { createRandom } from './random.js';
import { pickWord } from './words.js';
import {
  betterTileState,
  driftWord,
  evaluateGuess,
  gradeForScore,
  greenPoints,
  winBonus,
} from './game-logic.js';
import { buildBoard, renderBoard } from './board.js';
import { buildKeyboard, renderKeyboard } from './keyboard.js';
import { createHud } from './hud.js';
import { attachKeyboard } from './input.js';
import { stageShot } from './shots.js';

function createController(els, hud, random) {
  const state = {
    levelIndex: 0,
    score: 0,
    drifts: 0,
    secretOriginal: '',
    secret: '',
    guesses: [],
    currentGuess: '',
    letterStates: {},
    levelOver: false,
    runOver: false,
  };

  function level() {
    return LEVELS[state.levelIndex];
  }

  function render() {
    renderBoard(els.board, state.guesses, state.currentGuess, state.guesses.length);
    renderKeyboard(els.keyboard, state.letterStates);
    hud.updateHud(level().level, LEVELS.length, state.score, state.drifts);
  }

  function startLevel(index) {
    state.levelIndex = index;
    state.drifts = 0;
    state.secretOriginal = pickWord(level().length, random);
    state.secret = state.secretOriginal;
    state.guesses = [];
    state.currentGuess = '';
    state.letterStates = {};
    state.levelOver = false;
    state.runOver = false;
    buildBoard(els.board, MAX_TRIES, level().length);
    hud.hideRoundEnd();
    hud.showMessage('Level ' + level().level + ': guess the ' + level().length + '-letter word. It drifts after every guess.', '');
    render();
  }

  function startRun() {
    state.score = 0;
    startLevel(0);
  }

  function typeLetter(letter) {
    if (state.levelOver || hud.isHowtoOpen() || hud.isRoundEndOpen()) return;
    if (state.currentGuess.length >= level().length) return;
    state.currentGuess += letter;
    render();
  }

  function backspace() {
    if (state.levelOver || hud.isHowtoOpen() || hud.isRoundEndOpen()) return;
    state.currentGuess = state.currentGuess.slice(0, -1);
    render();
  }

  function endLevel(won, bonus) {
    state.levelOver = true;
    const isLast = state.levelIndex === LEVELS.length - 1;
    state.runOver = isLast;
    const tries = state.guesses.length;
    if (isLast) {
      const grade = gradeForScore(state.score);
      const caught = won
        ? 'You caught the word ' + state.secret + ' in ' + tries + (tries === 1 ? ' guess' : ' guesses') + '.'
        : 'The last word started as ' + state.secretOriginal + ' and drifted to ' + state.secret + '.';
      hud.showRoundEnd(
        'Run complete!',
        caught + ' Final grade: ' + grade.grade + ' — ' + grade.title + '.',
        'Final score: ' + state.score,
        'Play again',
      );
    } else if (won) {
      hud.showRoundEnd(
        'Level ' + level().level + ' complete!',
        'You caught the word ' + state.secret + ' in ' + tries + (tries === 1 ? ' guess' : ' guesses') +
          ', after ' + state.drifts + (state.drifts === 1 ? ' drift' : ' drifts') + '. Win bonus: +' + bonus + '.',
        'Score: ' + state.score,
        'Next level',
      );
    } else {
      hud.showRoundEnd(
        'Out of tries',
        'The word started as ' + state.secretOriginal + ' and drifted to ' + state.secret +
          '. The greens you found still scored.',
        'Score: ' + state.score,
        'Next level',
      );
    }
  }

  function submitGuess() {
    if (state.levelOver || hud.isHowtoOpen() || hud.isRoundEndOpen()) return;
    if (state.currentGuess.length < level().length) {
      hud.showMessage('Not enough letters — the word has ' + level().length + '.', 'error');
      return;
    }
    const guess = state.currentGuess;
    const result = evaluateGuess(guess, state.secret);
    state.guesses.push({ word: guess, result });
    state.score += greenPoints(result);
    for (let i = 0; i < guess.length; i += 1) {
      state.letterStates[guess[i]] = betterTileState(state.letterStates[guess[i]], result[i]);
    }
    state.currentGuess = '';

    if (guess === state.secret) {
      const bonus = winBonus(level().level, state.guesses.length);
      state.score += bonus;
      hud.showMessage('Correct! The word was ' + state.secret + '.', 'win');
      render();
      endLevel(true, bonus);
      return;
    }
    if (state.guesses.length >= MAX_TRIES) {
      hud.showMessage('Out of tries. The word drifted to ' + state.secret + '.', 'error');
      render();
      endLevel(false, 0);
      return;
    }
    state.secret = driftWord(state.secret);
    state.drifts += 1;
    hud.showMessage('Drift! The word moved ↻' + state.drifts + '. Plan one drift ahead.', '');
    render();
  }

  /** Type a whole word and submit it; the screenshot scenes play through this. */
  function submitWord(word) {
    for (const letter of word) typeLetter(letter);
    submitGuess();
  }

  return {
    startRun,
    startLevel,
    typeLetter,
    backspace,
    submitGuess,
    submitWord,
    getState: () => state,
  };
}

function boot() {
  const els = {
    level: document.getElementById('hud-level'),
    score: document.getElementById('hud-score'),
    drift: document.getElementById('hud-drift'),
    message: document.getElementById('message'),
    board: document.getElementById('board'),
    keyboard: document.getElementById('keyboard'),
    howto: document.getElementById('howto'),
    roundend: document.getElementById('roundend'),
    roundendTitle: document.getElementById('roundend-title'),
    roundendText: document.getElementById('roundend-text'),
    roundendScore: document.getElementById('roundend-score'),
    nextBtn: document.getElementById('next-btn'),
  };
  const hud = createHud(els);

  const params = new URLSearchParams(window.location.search);
  const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
  const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
  const controller = createController(els, hud, createRandom(seed));

  buildKeyboard(els.keyboard, (key) => {
    if (key === 'ENTER') controller.submitGuess();
    else if (key === 'BACK') controller.backspace();
    else controller.typeLetter(key);
  });

  attachKeyboard({
    isBlocked: () => hud.isHowtoOpen() || hud.isRoundEndOpen(),
    onLetter: (letter) => controller.typeLetter(letter),
    onEnter: () => controller.submitGuess(),
    onBackspace: () => controller.backspace(),
  });

  document.getElementById('play-btn').addEventListener('click', () => hud.hideHowto());
  document.getElementById('help-btn').addEventListener('click', () => hud.showHowto());
  document.getElementById('restart-btn').addEventListener('click', () => {
    hud.hideRoundEnd();
    controller.startRun();
  });
  els.nextBtn.addEventListener('click', () => {
    const state = controller.getState();
    if (state.runOver) controller.startRun();
    else controller.startLevel(state.levelIndex + 1);
  });

  controller.startRun();

  const shot = params.get('shot');
  if (shot) {
    stageShot(shot, controller, hud);
    let painted = 0;
    function paint() {
      painted += 1;
      if (painted < 2) requestAnimationFrame(paint);
      else window.__shotReady = true;
    }
    requestAnimationFrame(paint);
  }
}

boot();
