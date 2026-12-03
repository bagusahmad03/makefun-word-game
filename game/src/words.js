// The secret-word pools, one list per level length. These are only the words
// the game can hide; a player's guess may be any letters of the right length,
// because after a drift the hidden word is usually not a dictionary word.

export const WORDS_4 = [
  'ABLE', 'ACID', 'AGED', 'ALSO', 'AREA', 'ARMY', 'AWAY', 'BABY', 'BACK', 'BALL',
  'BAND', 'BANK', 'BASE', 'BATH', 'BEAR', 'BEAT', 'BEER', 'BELL', 'BELT', 'BEST',
  'BIRD', 'BLOW', 'BLUE', 'BOAT', 'BODY', 'BOLD', 'BOLT', 'BOND', 'BONE', 'BOOK',
  'BORN', 'BOSS', 'BOWL', 'BURN', 'BUSH', 'BUSY', 'CAKE', 'CALL', 'CALM', 'CAMP',
  'CARD', 'CARE', 'CART', 'CASE', 'CASH', 'CAST', 'CAVE', 'CELL', 'CHAT', 'CHEF',
  'CHIP', 'CITY', 'CLAP', 'CLAW', 'CLAY', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE',
  'COLD', 'COME', 'COOK', 'COOL', 'COPE', 'COPY', 'CORD', 'CORE', 'CORK', 'CORN',
  'COST', 'COZY', 'CRAB', 'CREW', 'CROP', 'CROW', 'CUBE', 'CURE', 'CURL', 'CUTE',
  'DALE', 'DAME', 'DAMP', 'DARE', 'DARK', 'DART', 'DASH', 'DATA', 'DATE', 'DAWN',
  'DEAD', 'DEAF', 'DEAL', 'DEAN', 'DEAR', 'DEBT', 'DECK', 'DEED', 'DEEP', 'DEER',
  'DEMO', 'DENT', 'DESK', 'DIAL', 'DICE', 'DIET', 'DIME', 'DINE', 'DIRT', 'DISH',
  'DISK', 'DIVE', 'DOCK', 'DOLL', 'DOME', 'DONE', 'DOOM', 'DOOR', 'DOSE', 'DOVE',
  'DOWN', 'DOZE', 'DRAG', 'DRAW', 'DRIP', 'DROP', 'DRUM', 'DUAL', 'DUCK', 'DUCT',
  'DUDE', 'DUEL', 'DUET', 'DUKE', 'DULL', 'DUMB', 'DUMP', 'DUNE', 'DUSK', 'DUST',
  'DUTY', 'EACH', 'EARL', 'EARN', 'EASE', 'EAST', 'EASY', 'ECHO', 'EDGE', 'EDIT',
  'ELSE', 'EMIT', 'EPIC', 'EVEN', 'EVER', 'EVIL', 'EXAM', 'EXIT', 'EYES', 'FACE',
  'FACT', 'FADE', 'FAIR', 'FAKE', 'FALL', 'FAME', 'FANG', 'FARM', 'FAST', 'FATE',
  'FAWN', 'FEAR', 'FEAT', 'FEED', 'FEEL', 'FEET', 'FELL', 'FELT', 'FERN', 'FEUD',
  'FILE', 'FILL', 'FILM', 'FIND', 'FINE', 'FIRE', 'FIRM', 'FISH', 'FIST', 'FIVE',
  'FLAG', 'FLAP', 'FLAT', 'FLAW', 'FLEA', 'FLED', 'FLEE', 'FLEX', 'FLIP', 'FLOW',
];

export const WORDS_5 = [
  'ABOUT', 'ABOVE', 'ABUSE', 'ACTOR', 'ACUTE', 'ADMIT', 'ADOPT', 'ADORE', 'ADULT', 'AFTER',
  'AGAIN', 'AGENT', 'AGILE', 'AGREE', 'AHEAD', 'AIMED', 'AISLE', 'ALARM', 'ALBUM', 'ALERT',
  'ALGAE', 'ALIAS', 'ALIBI', 'ALIEN', 'ALIGN', 'ALIKE', 'ALIVE', 'ALLEY', 'ALLOT', 'ALLOW',
  'ALLOY', 'ALONE', 'ALONG', 'ALOUD', 'ALPHA', 'ALTAR', 'ALTER', 'AMASS', 'AMAZE', 'AMBER',
  'AMBLE', 'AMEND', 'AMIGO', 'AMINE', 'AMINO', 'AMISS', 'AMONG', 'AMOUR', 'AMPLE', 'AMUSE',
  'ANGEL', 'ANGER', 'ANGLE', 'ANGRY', 'ANGST', 'ANIME', 'ANION', 'ANISE', 'ANKLE', 'ANNEX',
  'ANNOY', 'ANNUL', 'ANODE', 'ANVIL', 'AORTA', 'APACE', 'APART', 'APPLE', 'APPLY', 'APRON',
  'APTLY', 'ARBOR', 'ARDOR', 'AREAS', 'ARENA', 'ARGUE', 'ARISE', 'ARMED', 'ARMOR', 'AROMA',
  'AROSE', 'ARRAY', 'ARROW', 'ARSON', 'ARTSY', 'ASCOT', 'ASHEN', 'ASHES', 'ASIDE', 'ASKEW',
  'ASSET', 'ASSAY', 'ASTIR', 'ASTRA', 'ATLAS', 'ATOLL', 'AUDIO', 'ATOMS', 'ATONE', 'ATRES',
];

export const WORDS_6 = [
  'ABROAD', 'ABRUPT', 'ABSENT', 'ABSORB', 'ABSURD', 'ACCENT', 'ACCEPT', 'ACCESS', 'ACCORD', 'ACCUSE',
  'ACORNS', 'ACQUIT', 'ACROSS', 'ACTING', 'ACTION', 'ACTIVE', 'ACTORS', 'ACTUAL', 'ADAPTS', 'ADDICT',
  'ADDING', 'ADEPTS', 'ADHERE', 'ADJUST', 'ADMIRE', 'ADMITS', 'ADOPTS', 'ADULTS', 'ADVENT', 'ADVERB',
  'ADVICE', 'ADVISE', 'AERIAL', 'AFFAIR', 'AFFECT', 'AFFORD', 'AFRAID', 'AFRESH', 'ALIGHT', 'AGATES',
  'AGENCY', 'AGENDA', 'AGENTS', 'AGHAST', 'AGILER', 'ALMOND', 'ALMOST', 'ALPACA', 'ALPINE', 'ALTERS',
  'ALWAYS', 'AILING', 'AIMING', 'AIRING', 'AIRWAY', 'AISLES', 'AMAZED', 'AMAZES', 'ALBUMS', 'AMBERS',
];

const POOLS = { 4: WORDS_4, 5: WORDS_5, 6: WORDS_6 };

/** Pick one secret word of the given length using the seeded random source. */
export function pickWord(length, random) {
  const pool = POOLS[length] || WORDS_4;
  return pool[Math.floor(random() * pool.length)];
}
